var Jm=0,uf=1,Km=2;var zo=1,Jc=2,ba=3,Vs=0,Rn=1,xt=2,xr=0,Ma=1,vr=2,hf=3,df=4,Qm=5;var _r=100,eg=101,tg=102,ng=103,ig=104,sg=200,rg=201,ag=202,og=203,ff=204,pf=205,lg=206,cg=207,ug=208,hg=209,dg=210,fg=211,pg=212,mg=213,gg=214,_c=0,yc=1,bc=2,sa=3,Mc=4,Sc=5,Ec=6,Tc=7,mf=0,xg=1,vg=2,ns=0,gf=1,xf=2,vf=3,_f=4,yf=5,bf=6,Mf=7,Qd="attached",_g="detached",Sf=300,As=301,Ws=302,Ho=303,ko=304,hr=1e3,Ji=1001,wc=1002,Zt=1003,Kc=1004;var Ef=1005;var kn=1006,yg=1007;var yr=1008;var Jn=1009,Tf=1010,wf=1011,Sa=1012,Qc=1013,zi=1014,Kn=1015,Hi=1016,eu=1017,tu=1018,br=1020,Af=35902,Rf=35899,Cf=1021,Pf=1022,Ri=1023,Qi=1026,is=1027,nu=1028,iu=1029,qs=1030,su=1031;var ru=1033,Go=33776,Vo=33777,Wo=33778,qo=33779,au=35840,ou=35841,lu=35842,cu=35843,uu=36196,hu=37492,du=37496,fu=37488,pu=37489,$o=37490,mu=37491,gu=37808,xu=37809,vu=37810,_u=37811,yu=37812,bu=37813,Mu=37814,Su=37815,Eu=37816,Tu=37817,wu=37818,Au=37819,Ru=37820,Cu=37821,Pu=36492,Iu=36494,Lu=36495,Du=36283,Nu=36284,Xo=36285,Uu=36286;var mo=2300,Ac=2301,gc=2302,ef=2303,tf=2400,nf=2401,sf=2402;var bg=3200;var Bu=0,Mg=1,Rs="",Ht="srgb",go="srgb-linear",xo="linear",Rt="srgb";var xc=7680;var Sg=519,Eg=512,Tg=513,wg=514,If=515,Ag=516,Rg=517,Lf=518,Df=519,Nf=35044;var Uf="300 es",Ti=2e3,ra=2001;function cy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var uy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uy.Float16Array=Float16Array);function hy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cg(){let n=aa("canvas");return n.style.display="block",n}var lm={},oa=null;function vo(...n){let e="THREE."+n.shift();oa?oa("log",e,...n):console.log(e,...n)}function Pg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=Pg(n);let e="THREE."+n.shift();if(oa)oa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ve(...n){n=Pg(n);let e="THREE."+n.shift();if(oa)oa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ki(...n){let e=n.join(" ");e in lm||(lm[e]=!0,He(...n))}function Ig(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Lg={[_c]:_c,[bc]:Ec,[Mc]:Mc,[sa]:Sc,[yc]:yc,[Ec]:bc,[Tc]:Tc,[Sc]:sa},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Td=Math.PI/180,Rc=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function dy(n,e){return(n%e+e)%e}function wd(n,e,t){return(1-t)*n+t*e}function Ou(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Fu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ng(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],m=r[a+1],v=r[a+2],y=r[a+3];if(h!==y||l!==f||c!==m||u!==v){let p=l*f+c*m+u*v+h*y;p<0&&(f=-f,m=-m,v=-v,y=-y,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),A=Math.sin(_);g=Math.sin(g*_)/A,o=Math.sin(o*_)/A,l=l*g+f*o,c=c*g+m*o,u=u*g+v*o,h=h*g+y*o}else{l=l*g+f*o,c=c*g+m*o,u=u*g+v*o,h=h*g+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+u*h+l*m-c*f,e[t+1]=l*v+u*f+c*h-o*m,e[t+2]=c*v+u*m+o*f-l*h,e[t+3]=u*v-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"YXZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"ZXY":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"ZYX":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"YZX":this._x=f*u*h+c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h-f*m*v;break;case"XZY":this._x=f*u*h-c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h+f*m*v;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ad=new I,cm=new ui,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],v=i[8],y=s[0],p=s[3],g=s[6],_=s[1],A=s[4],E=s[7],C=s[2],T=s[5],x=s[8];return r[0]=a*y+o*_+l*C,r[3]=a*p+o*A+l*T,r[6]=a*g+o*E+l*x,r[1]=c*y+u*_+h*C,r[4]=c*p+u*A+h*T,r[7]=c*g+u*E+h*x,r[2]=f*y+m*_+v*C,r[5]=f*p+m*A+v*T,r[8]=f*g+m*E+v*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,m=c*r-a*l,v=t*h+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rd.makeScale(e,t)),this}rotate(e){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rd.makeRotation(-e)),this}translate(e,t){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rd=new Je,um=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fy(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:um,fromXYZ:hm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:um,fromXYZ:hm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var mt=fy();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fr,Cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fr===void 0&&(Fr=aa("canvas")),Fr.width=e.width,Fr.height=e.height;let s=Fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},py=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=$s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cd(s[a].image)):r.push(Cd(s[a]))}else r=Cd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Cd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var my=0,Pd=new I,Nn=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=kn,a=yr,o=Ri,l=Jn,c=n.DEFAULT_ANISOTROPY,u=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=$s(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pd).x}get height(){return this.source.getSize(Pd).y}get depth(){return this.source.getSize(Pd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Sf;Nn.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],v=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,E=(m+1)/2,C=(g+1)/2,T=(u+f)/4,x=(h+y)/4,b=(v+p)/4;return A>E&&A>C?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=x/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=T/s,r=b/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=x/r,s=b/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-v)*(p-v)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_o=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,h,f,m,v,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,m,v,y,p)}set(e,t,i,s,r,a,o,l,c,u,h,f,m,v,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=m,g[7]=v,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/zr.setFromMatrixColumn(e,0).length(),r=1/zr.setFromMatrixColumn(e,1).length(),a=1/zr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*h,v=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+v*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,m=l*h,v=c*u,y=c*h;t[0]=f+y*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-v,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,m=l*h,v=c*u,y=c*h;t[0]=f-y*o,t[4]=-a*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,m=a*h,v=o*u,y=o*h;t[0]=l*u,t[4]=v*c-m,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=y-f*h,t[8]=v*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+v,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*l,m=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=a*u,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gy,e,xy)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Us.crossVectors(i,oi),Us.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Us.crossVectors(i,oi)),Us.normalize(),Fl.crossVectors(oi,Us),s[0]=Us.x,s[4]=Fl.x,s[8]=oi.x,s[1]=Us.y,s[5]=Fl.y,s[9]=oi.y,s[2]=Us.z,s[6]=Fl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],v=i[2],y=i[6],p=i[10],g=i[14],_=i[3],A=i[7],E=i[11],C=i[15],T=s[0],x=s[4],b=s[8],R=s[12],w=s[1],L=s[5],N=s[9],U=s[13],F=s[2],z=s[6],q=s[10],G=s[14],J=s[3],$=s[7],ee=s[11],Me=s[15];return r[0]=a*T+o*w+l*F+c*J,r[4]=a*x+o*L+l*z+c*$,r[8]=a*b+o*N+l*q+c*ee,r[12]=a*R+o*U+l*G+c*Me,r[1]=u*T+h*w+f*F+m*J,r[5]=u*x+h*L+f*z+m*$,r[9]=u*b+h*N+f*q+m*ee,r[13]=u*R+h*U+f*G+m*Me,r[2]=v*T+y*w+p*F+g*J,r[6]=v*x+y*L+p*z+g*$,r[10]=v*b+y*N+p*q+g*ee,r[14]=v*R+y*U+p*G+g*Me,r[3]=_*T+A*w+E*F+C*J,r[7]=_*x+A*L+E*z+C*$,r[11]=_*b+A*N+E*q+C*ee,r[15]=_*R+A*U+E*G+C*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],v=e[3],y=e[7],p=e[11],g=e[15],_=l*m-c*f,A=o*m-c*h,E=o*f-l*h,C=a*m-c*u,T=a*f-l*u,x=a*h-o*u;return t*(y*_-p*A+g*E)-i*(v*_-p*C+g*T)+s*(v*A-y*C+g*x)-r*(v*E-y*T+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],v=e[12],y=e[13],p=e[14],g=e[15],_=t*o-i*a,A=t*l-s*a,E=t*c-r*a,C=i*l-s*o,T=i*c-r*o,x=s*c-r*l,b=u*y-h*v,R=u*p-f*v,w=u*g-m*v,L=h*p-f*y,N=h*g-m*y,U=f*g-m*p,F=_*U-A*N+E*L+C*w-T*R+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(o*U-l*N+c*L)*z,e[1]=(s*N-i*U-r*L)*z,e[2]=(y*x-p*T+g*C)*z,e[3]=(f*T-h*x-m*C)*z,e[4]=(l*w-a*U-c*R)*z,e[5]=(t*U-s*w+r*R)*z,e[6]=(p*E-v*x-g*A)*z,e[7]=(u*x-f*E+m*A)*z,e[8]=(a*N-o*w+c*b)*z,e[9]=(i*w-t*N-r*b)*z,e[10]=(v*T-y*E+g*_)*z,e[11]=(h*E-u*T-m*_)*z,e[12]=(o*R-a*L-l*b)*z,e[13]=(t*L-i*R+s*b)*z,e[14]=(y*A-v*C-p*_)*z,e[15]=(u*C-h*A+f*_)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,m=r*u,v=r*h,y=a*u,p=a*h,g=o*h,_=l*c,A=l*u,E=l*h,C=i.x,T=i.y,x=i.z;return s[0]=(1-(y+g))*C,s[1]=(m+E)*C,s[2]=(v-A)*C,s[3]=0,s[4]=(m-E)*T,s[5]=(1-(f+g))*T,s[6]=(p+_)*T,s[7]=0,s[8]=(v+A)*x,s[9]=(p-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),l=zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,u=1/o,h=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=h,Di.elements[9]*=h,Di.elements[10]*=h,t.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ti,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===Ti)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ra)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ti,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===Ti)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===ra)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zr=new I,Di=new rt,gy=new I(0,0,0),xy=new I(1,1,1),Us=new I,Fl=new I,oi=new I,dm=new rt,fm=new ui,Oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fm.setFromEuler(this),this.setFromQuaternion(fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vy=0,pm=new I,Hr=new ui,vs=new rt,zl=new I,no=new I,_y=new I,yy=new ui,mm=new I(1,0,0),gm=new I(0,1,0),xm=new I(0,0,1),vm={type:"added"},by={type:"removed"},kr={type:"childadded",child:null},Id={type:"childremoved",child:null},Ld=!0,Dd=!0,wt=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Oi,i=new ui,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Je}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Ld,this.matrixWorldAutoUpdate=Dd,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(mm,e)}rotateY(e){return this.rotateOnAxis(gm,e)}rotateZ(e){return this.rotateOnAxis(xm,e)}translateOnAxis(e,t){return pm.copy(e).applyQuaternion(this.quaternion),this.position.add(pm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mm,e)}translateY(e){return this.translateOnAxis(gm,e)}translateZ(e){return this.translateOnAxis(xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zl.copy(e):zl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(no,zl,this.up):vs.lookAt(zl,no,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(vs),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vm),kr.child=e,this.dispatchEvent(kr),kr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(by),Id.child=e,this.dispatchEvent(Id),Id.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vm),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,_y),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ld}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ld=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dd=e}};wt.DEFAULT_UP=new I(0,1,0);var ke=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},My={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(My)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Nd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=dy(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Nd(a,r,e+1/3),this.g=Nd(a,r,e),this.b=Nd(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Ug[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return mt.workingToColorSpace(Dn.copy(this),e),Math.round(gt(Dn.r*255,0,255))*65536+Math.round(gt(Dn.g*255,0,255))*256+Math.round(gt(Dn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Ht){mt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ar),Ni.s===0&&(Ni.h=ar.h),ar.s===0&&(ar.h=Ni.h);let i=wd(Ni.h,ar.h,t),s=wd(Ni.s,ar.s,t),r=wd(Ni.l,ar.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ae;Ae.NAMES=Ug;var yo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ha=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new I,_s=new I,Ud=new I,ys=new I,Gr=new I,Vr=new I,_m=new I,Bd=new I,Od=new I,Fd=new I,zd=new St,Hd=new St,kd=new St,da=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ui.subVectors(s,t),_s.subVectors(i,t),Ud.subVectors(e,t);let a=Ui.dot(Ui),o=Ui.dot(_s),l=Ui.dot(Ud),c=_s.dot(_s),u=_s.dot(Ud),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return zd.setScalar(0),Hd.setScalar(0),kd.setScalar(0),zd.fromBufferAttribute(e,t),Hd.fromBufferAttribute(e,i),kd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zd,r.x),a.addScaledVector(Hd,r.y),a.addScaledVector(kd,r.z),a}static isFrontFacing(e,t,i,s){return Ui.subVectors(i,t),_s.subVectors(e,t),Ui.cross(_s).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Ui.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Gr.subVectors(s,i),Vr.subVectors(r,i),Bd.subVectors(e,i);let l=Gr.dot(Bd),c=Vr.dot(Bd);if(l<=0&&c<=0)return t.copy(i);Od.subVectors(e,s);let u=Gr.dot(Od),h=Vr.dot(Od);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Gr,a);Fd.subVectors(e,r);let m=Gr.dot(Fd),v=Vr.dot(Fd);if(v>=0&&m<=v)return t.copy(r);let y=m*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Vr,o);let p=u*v-m*h;if(p<=0&&h-u>=0&&m-v>=0)return _m.subVectors(r,s),o=(h-u)/(h-u+(m-v)),t.copy(s).addScaledVector(_m,o);let g=1/(p+y+f);return a=y*g,o=f*g,t.copy(i).addScaledVector(Gr,a).addScaledVector(Vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(io),kl.subVectors(this.max,io),Wr.subVectors(e.a,io),qr.subVectors(e.b,io),$r.subVectors(e.c,io),!Gd(Sy,Wr,qr,$r,kl)))return!1;Bs.subVectors(qr,Wr),Os.subVectors($r,qr),or.subVectors(Wr,$r);let t=[0,-Bs.z,Bs.y,0,-Os.z,Os.y,0,-or.z,or.y,Bs.z,0,-Bs.x,Os.z,0,-Os.x,or.z,0,-or.x,-Bs.y,Bs.x,0,-Os.y,Os.x,0,-or.y,or.x,0];return Gd(t,Wr,qr,$r,kl)?(Gl.crossVectors(Bs,Os),t=[Gl.x,Gl.y,Gl.z],Gd(t,Wr,qr,$r,kl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new I,new I,new I,new I,new I,new I,new I,new I],Bi=new I,Hl=new Un,Wr=new I,qr=new I,$r=new I,Bs=new I,Os=new I,or=new I,io=new I,kl=new I,Gl=new I,lr=new I,Sy=[1,0,0,0,1,0,0,0,1];function Gd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){lr.fromArray(n,r);let o=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),u=i.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var fn=new I,Vl=new Fe,Ey=0,kt=class extends es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ey++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nf,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?Fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ng(e,this.array)}};var bo=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mo=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ty=new Un,so=new I,Vd=new I,Vn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ty.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(Vd)),this.expandByPoint(so.copy(e.center).sub(Vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wy=0,Ei=new rt,Wd=new wt,Xr=new I,li=new Un,ro=new Un,ji=new I,Wl=new I,ql=new I,Jt=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cy(e)?Mo:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Wd.lookAt(e),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Wl.addVectors(this.boundingBox.min,li.min),ql.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Wl),this.boundingBox.expandByPoint(ql)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ro.setFromBufferAttribute(o),this.morphTargetsRelative?(Wl.addVectors(li.min,ro.min),ql.addVectors(li.max,ro.max),li.expandByPoint(Wl),li.expandByPoint(ql)):(li.expandByPoint(ro.min),li.expandByPoint(ro.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ji.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ji));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ji.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(e,c),ji.add(Xr)),s=Math.max(s,i.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;let u=new I,h=new I,f=new I,m=new Fe,v=new Fe,y=new Fe,p=new I,g=new I;function _(R,w,L){c[R]=c[w]=c[L]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,L),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,w),y.fromBufferAttribute(r,L),h.sub(u),f.sub(u),v.sub(m),y.sub(m);let N=1/(v.x*y.y-y.x*v.y);isFinite(N)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(f,-v.y).multiplyScalar(N),g.copy(f).multiplyScalar(v.x).addScaledVector(h,-y.x).multiplyScalar(N),o[R].add(p),o[w].add(p),o[L].add(p),l[R].add(g),l[w].add(g),l[L].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let R=0,w=A.length;R<w;++R){let L=A[R],N=L.start,U=L.count;for(let F=N,z=Math.min(e.count,N+U);F<z;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let E=new I,C=new I,T=new I,x=new I;function b(R){T.fromBufferAttribute(s,R),x.copy(T);let w=o[R];E.copy(w),E.sub(T.multiplyScalar(T.dot(w))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),C.crossVectors(x,w);let N=C.dot(l[R])<0?-1:1;a.setXYZW(R,E.x,E.y,E.z,N)}for(let R=0,w=i.count;R<w;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){let v=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),m=0,v=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let g=0;g<u;g++)f[v++]=c[m++]}return new kt(f,u,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nf,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ym(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ym(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ym(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=$s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Hn=new I,So=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Fu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ng(e,this.data.array)}},qd=new I,Ay=new I,Ry=new Je,ci=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qd.subVectors(i,t).cross(Ay.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(qd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ry.getNormalMatrix(e),s=this.coplanarPoint(qd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cy=0,ts=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Ma,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ff,this.blendDst=pf,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Es=class extends ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yr,ao=new I,jr=new I,Zr=new I,Jr=new Fe,oo=new Fe,Bg=new rt,$l=new I,lo=new I,Xl=new I,bm=new Fe,$d=new Fe,Mm=new Fe,Ts=class extends wt{constructor(e=new Es){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lc(t,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new So(i,3,0,!1)),Yr.setAttribute("uv",new So(i,2,3,!1))}this.geometry=Yr,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),Bg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Zr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Yl($l.set(-.5,-.5,0),Zr,a,jr,s,r),Yl(lo.set(.5,-.5,0),Zr,a,jr,s,r),Yl(Xl.set(.5,.5,0),Zr,a,jr,s,r),bm.set(0,0),$d.set(1,0),Mm.set(1,1);let o=e.ray.intersectTriangle($l,lo,Xl,!1,ao);if(o===null&&(Yl(lo.set(-.5,.5,0),Zr,a,jr,s,r),$d.set(0,1),o=e.ray.intersectTriangle($l,Xl,lo,!1,ao),o===null))return;let l=e.ray.origin.distanceTo(ao);l<e.near||l>e.far||t.push({distance:l,point:ao.clone(),uv:da.getInterpolation(ao,$l,lo,Xl,bm,$d,Mm,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Yl(n,e,t,i,s,r){Jr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(oo.x=r*Jr.x-s*Jr.y,oo.y=s*Jr.x+r*Jr.y):oo.copy(Jr),n.copy(e),n.x+=oo.x,n.y+=oo.y,n.applyMatrix4(Bg)}var Ms=new I,Xd=new I,jl=new I,Zl=new I,dr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xd.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),Zl.copy(this.origin).sub(Xd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jl),o=Zl.dot(this.direction),l=-Zl.dot(jl),c=Zl.lengthSq(),u=Math.abs(1-a*a),h,f,m,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){let y=1/u;h*=y,f*=y,m=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Xd).addScaledVector(jl,f),m}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,m=e.z-a.z,v=t.x-a.x,y=t.y-a.y,p=t.z-a.z,g=i.x-a.x,_=i.y-a.y,A=i.z-a.z,E=Math.abs(l),C=Math.abs(c),T=Math.abs(u),x,b,R,w,L,N,U,F,z,q,G,J;if(E>=C&&E>=T?(R=l,N=h,z=v,J=g,l>=0?(x=c,b=u,w=f,L=m,U=y,F=p,q=_,G=A):(x=u,b=c,w=m,L=f,U=p,F=y,q=A,G=_)):C>=T?(R=c,N=f,z=y,J=_,c>=0?(x=u,b=l,w=m,L=h,U=p,F=v,q=A,G=g):(x=l,b=u,w=h,L=m,U=v,F=p,q=g,G=A)):(R=u,N=m,z=p,J=A,u>=0?(x=l,b=c,w=h,L=f,U=v,F=y,q=g,G=_):(x=c,b=l,w=f,L=h,U=y,F=v,q=_,G=g)),R===0)return null;let $=x/R,ee=b/R,Me=1/R,Ce=w-$*N,dt=L-ee*N,K=U-$*z,Ee=F-ee*z,Ie=q-$*J,Ge=G-ee*J,Te=Ie*Ee-Ge*K,et=Ce*Ge-dt*Ie,hn=K*dt-Ee*Ce;if(s){if(Te<0||et<0||hn<0)return null}else if((Te<0||et<0||hn<0)&&(Te>0||et>0||hn>0))return null;let qe=Te+et+hn;if(qe===0)return null;let Ct=Me*(Te*N+et*z+hn*J);return(qe>0?Ct<0:Ct>0)?null:this.at(Ct/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sm=new rt,cr=new dr,Jl=new Vn,Em=new I,Kl=new I,Ql=new I,ec=new I,Tm=new I,wm=new I,Am=new I,tc=new Fe,nc=new Fe,ic=new Fe,Yd=new St,sc=new St,Rm=new I,rc=new I,se=class extends wt{constructor(e=new Jt,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){sc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Yd.fromBufferAttribute(a[c],t),o?sc.addScaledVector(Yd,h):sc.addScaledVector(Yd.sub(i),h))}i.add(sc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Jl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Jl,Em)===null||cr.origin.distanceToSquared(Em)>(e.far-e.near)**2))&&(Sm.copy(r).invert(),cr.copy(e.ray).applyMatrix4(Sm),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let p=f[v],g=a[p.materialIndex],_=Math.max(p.start,m.start),A=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=_,C=A;E<C;E+=3){let T=o.getX(E),x=o.getX(E+1),b=o.getX(E+2);s=ac(this,g,e,i,c,u,h,T,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=v,g=y;p<g;p+=3){let _=o.getX(p),A=o.getX(p+1),E=o.getX(p+2);s=ac(this,a,e,i,c,u,h,_,A,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let p=f[v],g=a[p.materialIndex],_=Math.max(p.start,m.start),A=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=_,C=A;E<C;E+=3){let T=E,x=E+1,b=E+2;s=ac(this,g,e,i,c,u,h,T,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=v,g=y;p<g;p+=3){let _=p,A=p+1,E=p+2;s=ac(this,a,e,i,c,u,h,_,A,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Py(n,e,t,i,s,r,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Vs,o),l===null)return null;rc.copy(o),rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rc);return c<t.near||c>t.far?null:{distance:c,point:rc.clone(),object:n}}function ac(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Kl),n.getVertexAttribute("position",l,Ql),n.getVertexAttribute("position",c,ec);let u=Py(n,e,t,i,Kl,Ql,ec,Rm);if(u){let h=new I;da.getBarycoord(Rm,Kl,Ql,ec,h),s&&(n.getVertexAttribute("uv",o,tc),n.getVertexAttribute("uv",l,nc),n.getVertexAttribute("uv",c,ic),u.uv=new Fe().addScaledVector(tc,h.x).addScaledVector(nc,h.y).addScaledVector(ic,h.z)),r&&(n.getVertexAttribute("uv1",o,tc),n.getVertexAttribute("uv1",l,nc),n.getVertexAttribute("uv1",c,ic),u.uv1=new Fe().addScaledVector(tc,h.x).addScaledVector(nc,h.y).addScaledVector(ic,h.z)),a&&(n.getVertexAttribute("normal",o,Tm),n.getVertexAttribute("normal",l,wm),n.getVertexAttribute("normal",c,Am),u.normal=new I().addScaledVector(Tm,h.x).addScaledVector(wm,h.y).addScaledVector(Am,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};da.getNormal(Kl,Ql,ec,f.normal),u.face=f,u.barycoord=h}return u}var co=new St,Cm=new St,Pm=new St,Im=new St,uo=new St,oc=new I,jd=new Vn,Lm=new rt,Zd=new dr,Eo=class extends se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qd,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jd.copy(this.boundingSphere),jd.applyMatrix4(s),e.ray.intersectsSphere(jd)!==!1&&(Lm.copy(s).invert(),Zd.copy(e.ray).applyMatrix4(Lm),!(this.boundingBox!==null&&Zd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zd)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(uo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,uo),i.x=uo.x,i.y=uo.y,i.z=uo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_g?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Cm.fromBufferAttribute(s.attributes.skinIndex,e),Pm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(co.copy(t),t.set(0,0,0,0)):(co.set(t.x,t.y,t.z,1),t.set(0,0,0)),co.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Pm.getComponent(r);if(a!==0){let o=Cm.getComponent(r);Im.copy(co).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Im,a)}}return t.isVector4&&(t.w=co.w),t.applyMatrix4(this.bindMatrixInverse)}},fa=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pa=class extends Nn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Zt,u=Zt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dm=new rt,Iy=new rt,To=class n{constructor(e=[],t=[]){this.uuid=$s(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new rt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Iy;Dm.multiplyMatrices(o,t[r]),Dm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new pa(t,e,e,Ri,Kn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(He("Skeleton: No bone found with UUID:",r),a=new fa),this.bones.push(a),this.boneInverses.push(new rt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},wo=class extends kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new rt,Nm=new rt,lc=[],Um=new Un,Ly=new rt,ho=new se,fo=new Vn,hi=class extends se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ly)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),Um.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Um)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),fo.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Nm.multiplyMatrices(i,Kr),ho.matrixWorld=Nm,ho.raycast(e,lc);for(let a=0,o=lc.length;a<o;a++){let l=lc[a];l.instanceId=r,l.object=this,t.push(l)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,nu,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ur=new Vn,Dy=new Fe(.5,.5),cc=new I,zs=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],m=r[7],v=r[8],y=r[9],p=r[10],g=r[11],_=r[12],A=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,m-u,g-v,C-_).normalize(),s[1].setComponents(c+a,m+u,g+v,C+_).normalize(),s[2].setComponents(c+o,m+h,g+y,C+A).normalize(),s[3].setComponents(c-o,m-h,g-y,C-A).normalize(),i)s[4].setComponents(l,f,p,E).normalize(),s[5].setComponents(c-l,m-f,g-p,C-E).normalize();else if(s[4].setComponents(c-l,m-f,g-p,C-E).normalize(),t===Ti)s[5].setComponents(c+l,m+f,g+p,C+E).normalize();else if(t===ra)s[5].setComponents(l,f,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=Dy.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(cc.x=s.normal.x>0?e.max.x:e.min.x,cc.y=s.normal.y>0?e.max.y:e.min.y,cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bm=new rt,Dc=class n{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zs),i[s].setFromProjectionMatrix(Bm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var fr=class extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nc=new I,Uc=new I,Om=new rt,po=new dr,uc=new Vn,Jd=new I,Fm=new I,ma=class extends wt{constructor(e=new Jt,t=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Nc.fromBufferAttribute(t,s-1),Uc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Nc.distanceTo(Uc);e.setAttribute("lineDistance",new Mt(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;Om.copy(s).invert(),po.copy(e.ray).applyMatrix4(Om);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let y=m,p=v-1;y<p;y+=c){let g=u.getX(y),_=u.getX(y+1),A=hc(this,e,po,l,g,_,y);A&&t.push(A)}if(this.isLineLoop){let y=u.getX(v-1),p=u.getX(m),g=hc(this,e,po,l,y,p,v-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let y=m,p=v-1;y<p;y+=c){let g=hc(this,e,po,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=hc(this,e,po,l,v-1,m,v-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Nc.fromBufferAttribute(o,s),Uc.fromBufferAttribute(o,r),t.distanceSqToSegment(Nc,Uc,Jd,Fm)>i)return;Jd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jd);if(!(c<e.near||c>e.far))return{distance:c,point:Fm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var zm=new I,Hm=new I,Ao=class extends ma{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zm.fromBufferAttribute(t,s),Hm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zm.distanceTo(Hm);e.setAttribute("lineDistance",new Mt(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ro=class extends Nn{constructor(e=[],t=As,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wn=class extends Nn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends Nn{constructor(e,t,i=zi,s,r,a,o=Zt,l=Zt,c,u=Qi,h=1){if(u!==Qi&&u!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Co=class extends ws{constructor(e,t=zi,i=As,s,r,a=Zt,o=Zt,l,c=Qi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Po=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ot=class n extends Jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function v(y,p,g,_,A,E,C,T,x,b,R){let w=E/x,L=C/b,N=E/2,U=C/2,F=T/2,z=x+1,q=b+1,G=0,J=0,$=new I;for(let ee=0;ee<q;ee++){let Me=ee*L-U;for(let Ce=0;Ce<z;Ce++){let dt=Ce*w-N;$[y]=dt*_,$[p]=Me*A,$[g]=F,c.push($.x,$.y,$.z),$[y]=0,$[p]=0,$[g]=T>0?1:-1,u.push($.x,$.y,$.z),h.push(Ce/x),h.push(1-ee/b),G+=1}}for(let ee=0;ee<b;ee++)for(let Me=0;Me<x;Me++){let Ce=f+Me+z*ee,dt=f+Me+z*(ee+1),K=f+(Me+1)+z*(ee+1),Ee=f+(Me+1)+z*ee;l.push(Ce,dt,Ee),l.push(dt,K,Ee),J+=6}o.addGroup(m,J,R),m+=J,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var di=class n extends Jt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,u=new Fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let m=i+h/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sn=class n extends Jt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],m=[],v=0,y=[],p=i/2,g=0;_(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function _(){let E=new I,C=new I,T=0,x=(t-e)/i;for(let b=0;b<=r;b++){let R=[],w=b/r,L=w*(t-e)+e;for(let N=0;N<=s;N++){let U=N/s,F=U*l+o,z=Math.sin(F),q=Math.cos(F);C.x=L*z,C.y=-w*i+p,C.z=L*q,h.push(C.x,C.y,C.z),E.set(z,x,q).normalize(),f.push(E.x,E.y,E.z),m.push(U,1-w),R.push(v++)}y.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let w=y[R][b],L=y[R+1][b],N=y[R+1][b+1],U=y[R][b+1];(e>0||R!==0)&&(u.push(w,L,U),T+=3),(t>0||R!==r-1)&&(u.push(L,N,U),T+=3)}c.addGroup(g,T,0),g+=T}function A(E){let C=v,T=new Fe,x=new I,b=0,R=E===!0?e:t,w=E===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*w,0),f.push(0,w,0),m.push(.5,.5),v++;let L=v;for(let N=0;N<=s;N++){let F=N/s*l+o,z=Math.cos(F),q=Math.sin(F);x.x=R*q,x.y=p*w,x.z=R*z,h.push(x.x,x.y,x.z),f.push(0,w,0),T.x=z*.5+.5,T.y=q*.5*w+.5,m.push(T.x,T.y),v++}for(let N=0;N<s;N++){let U=C+N,F=L+N;E===!0?u.push(F,F+1,U):u.push(F+1,F,U),b+=3}c.addGroup(g,b,E===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bc=class n extends Jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new I,E=new I,C=new I;for(let T=0;T<t.length;T+=3)m(t[T+0],A),m(t[T+1],E),m(t[T+2],C),l(A,E,C,_)}function l(_,A,E,C){let T=C+1,x=[];for(let b=0;b<=T;b++){x[b]=[];let R=_.clone().lerp(E,b/T),w=A.clone().lerp(E,b/T),L=T-b;for(let N=0;N<=L;N++)N===0&&b===T?x[b][N]=R:x[b][N]=R.clone().lerp(w,N/L)}for(let b=0;b<T;b++)for(let R=0;R<2*(T-b)-1;R++){let w=Math.floor(R/2);R%2===0?(f(x[b][w+1]),f(x[b+1][w]),f(x[b][w])):(f(x[b][w+1]),f(x[b+1][w+1]),f(x[b+1][w]))}}function c(_){let A=new I;for(let E=0;E<r.length;E+=3)A.x=r[E+0],A.y=r[E+1],A.z=r[E+2],A.normalize().multiplyScalar(_),r[E+0]=A.x,r[E+1]=A.y,r[E+2]=A.z}function u(){let _=new I;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let E=p(_)/2/Math.PI+.5,C=g(_)/Math.PI+.5;a.push(E,1-C)}v(),h()}function h(){for(let _=0;_<a.length;_+=6){let A=a[_+0],E=a[_+2],C=a[_+4],T=Math.max(A,E,C),x=Math.min(A,E,C);T>.9&&x<.1&&(A<.2&&(a[_+0]+=1),E<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,A){let E=_*3;A.x=e[E+0],A.y=e[E+1],A.z=e[E+2]}function v(){let _=new I,A=new I,E=new I,C=new I,T=new Fe,x=new Fe,b=new Fe;for(let R=0,w=0;R<r.length;R+=9,w+=6){_.set(r[R+0],r[R+1],r[R+2]),A.set(r[R+3],r[R+4],r[R+5]),E.set(r[R+6],r[R+7],r[R+8]),T.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),b.set(a[w+4],a[w+5]),C.copy(_).add(A).add(E).divideScalar(3);let L=p(C);y(T,w+0,_,L),y(x,w+2,A,L),y(b,w+4,E,L)}}function y(_,A,E,C){C<0&&_.x===1&&(a[A]=_.x-1),E.x===0&&E.z===0&&(a[A]=C/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var pr=class n extends Bc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Bn=class n extends Jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,m=[],v=[],y=[],p=[];for(let g=0;g<u;g++){let _=g*f-a;for(let A=0;A<c;A++){let E=A*h-r;v.push(E,-_,0),y.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let A=_+c*g,E=_+c*(g+1),C=_+1+c*(g+1),T=_+1+c*g;m.push(A,E,T),m.push(E,C,T)}this.setIndex(m),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Io=class n extends Jt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,m=new I,v=new Fe;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let g=r+p/i*a;m.x=h*Math.cos(g),m.y=h*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,u.push(v.x,v.y)}h+=f}for(let y=0;y<s;y++){let p=y*(i+1);for(let g=0;g<i;g++){let _=g+p,A=_,E=_+i+1,C=_+i+2,T=_+1;o.push(A,E,T),o.push(E,C,T)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fi=class n extends Jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new I,f=new I,m=[],v=[],y=[],p=[];for(let g=0;g<=i;g++){let _=[],A=g/i,E=a+A*o,C=e*Math.cos(E),T=Math.sqrt(e*e-C*C),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t,w=s+R*r;h.x=-T*Math.cos(w),h.y=C,h.z=T*Math.sin(w),v.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(R+x,1-A),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let A=u[g][_+1],E=u[g][_],C=u[g+1][_],T=u[g+1][_+1];(g!==0||a>0)&&m.push(A,E,T),(g!==i-1||l<Math.PI)&&m.push(E,C,T)}this.setIndex(m),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lo=class n extends Jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new I,m=new I,v=new I;for(let y=0;y<=i;y++){let p=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;m.x=(e+t*Math.cos(p))*Math.cos(_),m.y=(e+t*Math.cos(p))*Math.sin(_),m.z=t*Math.sin(p),c.push(m.x,m.y,m.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),v.subVectors(m,f).normalize(),u.push(v.x,v.y,v.z),h.push(g/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,_=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,E=(s+1)*y+p;l.push(g,_,E),l.push(_,A,E)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Mr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(km(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(km(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Mr(n[t]);for(let s in i)e[s]=i[s]}return e}function km(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ny(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Og={clone:Mr,merge:On},Uy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,By=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uy,this.fragmentShader=By,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Ny(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oc=class extends Ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fc=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zc=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function dc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nf:r=e,o=2*t-i;break;case sf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:a=e,l=2*i-t;break;case sf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(i-t)/(s-t),y=v*v,p=y*v,g=-f*p+2*f*y-f*v,_=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*v+1,A=(-1-m)*p+(1.5+m)*y+.5*v,E=m*p-m*y;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+_*a[c+C]+A*a[l+C]+E*a[h+C];return r}},kc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Gc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vc=class extends Hs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(i-t)/(s-t),y=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*v;return r}let f=o*2,m=e-1;for(let v=0;v!==o;++v){let y=a[c+v],p=a[l+v],g=m*f+v*2,_=h[g],A=h[g+1],E=e*f+v*2,C=u[E],T=u[E+1],x=Fy(i,t,_,C,s);r[v]=Fg(x,y,A,T,p)}return r}};function Fg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Oy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Fy(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Fg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Oy(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),dc(e.settings)&&(i.settings={inTangents:Qr(e.settings.inTangents,Array),outTangents:Qr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case gc:t=this.InterpolantFactoryMethodSmooth;break;case ef:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return ef}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;dc(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;dc(this.settings)&&(Vm(this.settings.inTangents,e),Vm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,m=h+i;for(let v=0;v!==i;++v){let y=t[h+v];if(y!==t[f+v]||y!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let m=0;m!==i;++m)t[f+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Vm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ac;var ks=class extends fi{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=mo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Wc.prototype.ValueTypeName="color";var qc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};qc.prototype.ValueTypeName="number";var $c=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},Do=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends fi{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=mo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Xc.prototype.ValueTypeName="vector";var vc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Wm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Wm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Wm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Yc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let m=c[h],v=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ea=new Yc,ga=class{constructor(e){this.manager=e!==void 0?e:Ea,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=new WeakMap,jc=class extends ga{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ea.get(a);h===void 0&&(h=[],ea.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=aa("img");function l(){u(),t&&t(this);let h=ea.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onLoad&&m.onLoad(this)}ea.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),vc.remove(`image:${e}`);let f=ea.get(this)||[];for(let m=0;m<f.length;m++){let v=f[m];v.onError&&v.onError(h)}ea.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var No=class extends ga{constructor(e){super(e)}load(e,t,i,s){let r=new Nn,a=new jc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},xa=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kd=new rt,qm=new I,$m=new I,Uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(qm),$m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ra||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=new I,pc=new ui,Zi=new I,Bo=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,pc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(fc,pc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,Zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new I,Xm=new Fe,Ym=new Fe,An=class extends Bo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rc*2*Math.atan(Math.tan(Td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,Xm,Ym),t.subVectors(Ym,Xm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Td*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rf=class extends Uo{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},mr=class extends xa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Oo=class extends Bo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends Uo{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ta=-90,na=1,ya=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(ta,na,e,t);s.layers=this.layers,this.add(s);let r=new An(ta,na,e,t);r.layers=this.layers,this.add(r);let a=new An(ta,na,e,t);a.layers=this.layers,this.add(a);let o=new An(ta,na,e,t);o.layers=this.layers,this.add(o);let l=new An(ta,na,e,t);l.layers=this.layers,this.add(l);let c=new An(ta,na,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Zc=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Of="\\[\\]\\.:\\/",zy=new RegExp("["+Of+"]","g"),Ff="[^"+Of+"]",Hy="[^"+Of.replace("\\.","")+"]",ky=/((?:WC+[\/:])*)/.source.replace("WC",Ff),Gy=/(WCOD+)?/.source.replace("WCOD",Hy),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),qy=new RegExp("^"+ky+Gy+Vy+Wy+"$"),$y=["material","materials","bones","map"],mc=["__proto__","constructor","prototype"],of=class{constructor(e,t,i){let s=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zy,"")}static parseTrackName(e){let t=qy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$y.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(mc.includes(i)||mc.includes(t.objectIndex)||mc.includes(s)||mc.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=of;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uw=new Float32Array(1);var jm=new rt,gr=class{constructor(e,t,i=0,s=1/0){this.ray=new dr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jm),this}intersectObject(e,t=!0,i=[]){return lf(e,this,i,t),i.sort(Zm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)lf(e[s],this,i,t);return i.sort(Zm),i}};function Zm(n,e){return n.distance-e.distance}function lf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)lf(r[a],e,t,!0)}}var Fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,He("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var cf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function zf(n,e,t,i){let s=Xy(i);switch(t){case Cf:return n*e;case nu:return n*e/s.components*s.byteLength;case iu:return n*e/s.components*s.byteLength;case qs:return n*e*2/s.components*s.byteLength;case su:return n*e*2/s.components*s.byteLength;case Pf:return n*e*3/s.components*s.byteLength;case Ri:return n*e*4/s.components*s.byteLength;case ru:return n*e*4/s.components*s.byteLength;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:case cu:return Math.max(n,16)*Math.max(e,8)/4;case au:case lu:return Math.max(n,8)*Math.max(e,8)/2;case uu:case hu:case fu:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:case $o:case mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pu:case Iu:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Du:case Nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xo:case Uu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xy(n){switch(n){case Jn:case Tf:return{byteLength:1,components:1};case Sa:case wf:case Hi:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case zi:case Qc:case Kn:return{byteLength:4,components:1};case Af:case Rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ax(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jy(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,h),l.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=n.HALF_FLOAT;else if(u instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let m=0;for(let v=1;v<f.length;v++){let y=f[m],p=f[v];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++m,f[m]=p)}f.length=m+1;for(let v=0,y=f.length;v<y;v++){let p=f[v];n.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jy=`#ifdef USE_ALPHAHASH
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
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nb=`#ifdef USE_AOMAP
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
#endif`,ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sb=`#ifdef USE_BATCHING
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
#endif`,rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cb=`#ifdef USE_IRIDESCENCE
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
#endif`,ub=`#ifdef USE_BUMPMAP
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
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_b=`#define PI 3.141592653589793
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
} // validated`,yb=`vec3 transformedNormal = objectNormal;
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
#endif`,bb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ab=`#ifdef USE_ENVMAP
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
#endif`,Rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cb=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bb=`#ifdef USE_GRADIENTMAP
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
}`,Ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kb=`#ifdef USE_ANISOTROPY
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
#endif`,Gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$b=`PhysicalMaterial material;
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
#endif`,Xb=`uniform sampler2D dfgLUT;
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
}`,Yb=`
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
#endif`,jb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rM=`#if defined( USE_POINTS_UV )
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
#endif`,aM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cM=`#if defined( USE_MORPHCOLORS )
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
#endif`,uM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hM=`#ifdef USE_MORPHTARGETS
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
#endif`,dM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vM=`#ifdef USE_NORMALMAP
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
#endif`,_M=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NM=`float getShadowMask() {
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
}`,UM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BM=`#ifdef USE_SKINNING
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
#endif`,OM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FM=`#ifdef USE_SKINNING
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
#endif`,zM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VM=`#ifdef USE_TRANSMISSION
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
#endif`,WM=`#ifdef USE_TRANSMISSION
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZM=`uniform sampler2D t2D;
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
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform float backgroundBlurriness;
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
}`,QM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,d1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,_1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,M1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Zy,alphahash_pars_fragment:Jy,alphamap_fragment:Ky,alphamap_pars_fragment:Qy,alphatest_fragment:eb,alphatest_pars_fragment:tb,aomap_fragment:nb,aomap_pars_fragment:ib,batching_pars_vertex:sb,batching_vertex:rb,begin_vertex:ab,beginnormal_vertex:ob,bsdfs:lb,iridescence_fragment:cb,bumpmap_pars_fragment:ub,clipping_planes_fragment:hb,clipping_planes_pars_fragment:db,clipping_planes_pars_vertex:fb,clipping_planes_vertex:pb,color_fragment:mb,color_pars_fragment:gb,color_pars_vertex:xb,color_vertex:vb,common:_b,defaultnormal_vertex:yb,displacementmap_pars_vertex:bb,displacementmap_vertex:Mb,emissivemap_fragment:Sb,emissivemap_pars_fragment:Eb,colorspace_fragment:Tb,colorspace_pars_fragment:wb,envmap_fragment:Ab,envmap_common_pars_fragment:Rb,envmap_pars_fragment:Cb,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:kb,envmap_vertex:Ib,fog_vertex:Lb,fog_pars_vertex:Db,fog_fragment:Nb,fog_pars_fragment:Ub,gradientmap_pars_fragment:Bb,lightmap_pars_fragment:Ob,lights_lambert_fragment:Fb,lights_lambert_pars_fragment:zb,lights_pars_begin:Hb,lights_toon_fragment:Gb,lights_toon_pars_fragment:Vb,lights_phong_fragment:Wb,lights_phong_pars_fragment:qb,lights_physical_fragment:$b,lights_physical_pars_fragment:Xb,lights_fragment_begin:Yb,lights_fragment_maps:jb,lights_fragment_end:Zb,lightprobes_pars_fragment:Jb,logdepthbuf_fragment:Kb,logdepthbuf_pars_fragment:Qb,logdepthbuf_pars_vertex:eM,logdepthbuf_vertex:tM,map_fragment:nM,map_pars_fragment:iM,map_particle_fragment:sM,map_particle_pars_fragment:rM,metalnessmap_fragment:aM,metalnessmap_pars_fragment:oM,morphinstance_vertex:lM,morphcolor_vertex:cM,morphnormal_vertex:uM,morphtarget_pars_vertex:hM,morphtarget_vertex:dM,normal_fragment_begin:fM,normal_fragment_maps:pM,normal_pars_fragment:mM,normal_pars_vertex:gM,normal_vertex:xM,normalmap_pars_fragment:vM,clearcoat_normal_fragment_begin:_M,clearcoat_normal_fragment_maps:yM,clearcoat_pars_fragment:bM,iridescence_pars_fragment:MM,opaque_fragment:SM,packing:EM,premultiplied_alpha_fragment:TM,project_vertex:wM,dithering_fragment:AM,dithering_pars_fragment:RM,roughnessmap_fragment:CM,roughnessmap_pars_fragment:PM,shadowmap_pars_fragment:IM,shadowmap_pars_vertex:LM,shadowmap_vertex:DM,shadowmask_pars_fragment:NM,skinbase_vertex:UM,skinning_pars_vertex:BM,skinning_vertex:OM,skinnormal_vertex:FM,specularmap_fragment:zM,specularmap_pars_fragment:HM,tonemapping_fragment:kM,tonemapping_pars_fragment:GM,transmission_fragment:VM,transmission_pars_fragment:WM,uv_pars_fragment:qM,uv_pars_vertex:$M,uv_vertex:XM,worldpos_vertex:YM,background_vert:jM,background_frag:ZM,backgroundCube_vert:JM,backgroundCube_frag:KM,cube_vert:QM,cube_frag:e1,depth_vert:t1,depth_frag:n1,distance_vert:i1,distance_frag:s1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:o1,linedashed_frag:l1,meshbasic_vert:c1,meshbasic_frag:u1,meshlambert_vert:h1,meshlambert_frag:d1,meshmatcap_vert:f1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:x1,meshphong_frag:v1,meshphysical_vert:_1,meshphysical_frag:y1,meshtoon_vert:b1,meshtoon_frag:M1,points_vert:S1,points_frag:E1,shadow_vert:T1,shadow_frag:w1,sprite_vert:A1,sprite_frag:R1},Zo=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:xr});r.uniforms.tEquirect.value=t;let a=new se(s,r),o=t.minFilter;return t.minFilter===yr&&(t.minFilter=kn),new ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ku=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ya(1,10,null),this._boxMesh=new se(new ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===As||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gu(n,e,t){return new Zo(n,{minFilter:yr,generateMipmaps:e,type:Hi,colorSpace:go,depthBuffer:t})}function wa(n,e,t){return new Ai({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Rn,blending:xr,depthTest:!1,depthWrite:!1})}function zg(n){return wa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hg(n){return wa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C1=256,kg=256,P1=512,Gf=class{constructor(e){this._cubeMapGenerator=new ku(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ou(6/r),16),C1),o=Math.min(2*a,kg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Gu(a,!1,!1),i.texture.minFilter=kn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=I1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===As||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ou(s),kg),P1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function I1(){return wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},rs={basic:{uniforms:On([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:On([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:On([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:On([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:On([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:On([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:On([Se.points,Se.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:On([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:On([Se.common,Se.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:On([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:On([Se.sprite,Se.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:On([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:On([Se.lights,Se.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};rs.physical={uniforms:On([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var zu={r:0,b:0,g:0},L1=new rt,ox=new Je;ox.set(-1,0,0,0,1,0,0,0,1);function D1(n,e,t,i,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,m=new WeakMap,v=null;function y(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===As||x===Ws||x===Ho||x===ko)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(C):T=e.get(T)}return T}function p(C){let T=C.background,x=m.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(C,x));let b=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==b){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new Gf(n)),x.renderTarget=v.fromTexture(T,b,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(C){let T=!1,x=y(C);x===null?A(a,o):x&&x.isColor&&(A(x,1),T=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(C,T){let x=y(T);x&&x.isCubeTexture?(c===void 0&&(c=new se(new ot(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Mr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ox),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Rt,(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new se(new Bn(2,2),new Ai({name:"BackgroundMaterial",uniforms:Mr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,T){C.getRGB(zu,Bf(n)),t.buffers.color.setClear(zu.r,zu.g,zu.b,T,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:g,addToRenderList:_,dispose:E}}function N1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,N,U,F,z){let q=!1,G=h(L,F,U,N);r!==G&&(r=G,c(r.object)),q=m(L,F,U,z),q&&v(L,F,U,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(L,N,U,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function h(L,N,U,F){let z=F.wireframe===!0,q=i[N.id];q===void 0&&(q={},i[N.id]=q);let G=L.isInstancedMesh===!0?L.id:0,J=q[G];J===void 0&&(J={},q[G]=J);let $=J[U.id];$===void 0&&($={},J[U.id]=$);let ee=$[z];return ee===void 0&&(ee=f(l()),$[z]=ee),ee}function f(L){let N=[],U=[],F=[];for(let z=0;z<t;z++)N[z]=0,U[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:F,object:L,attributes:{},index:null}}function m(L,N,U,F){let z=r.attributes,q=N.attributes,G=0,J=U.getAttributes();for(let $ in J)if(J[$].location>=0){let Me=z[$],Ce=q[$];if(Ce===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),Me===void 0||Me.attribute!==Ce||Ce&&Me.data!==Ce.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function v(L,N,U,F){let z={},q=N.attributes,G=0,J=U.getAttributes();for(let $ in J)if(J[$].location>=0){let Me=q[$];Me===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor));let Ce={};Ce.attribute=Me,Me&&Me.data&&(Ce.data=Me.data),z[$]=Ce,G++}r.attributes=z,r.attributesNum=G,r.index=F}function y(){let L=r.newAttributes;for(let N=0,U=L.length;N<U;N++)L[N]=0}function p(L){g(L,0)}function g(L,N){let U=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;U[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),z[L]!==N&&(n.vertexAttribDivisor(L,N),z[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let U=0,F=N.length;U<F;U++)N[U]!==L[U]&&(n.disableVertexAttribArray(U),N[U]=0)}function A(L,N,U,F,z,q,G){G===!0?n.vertexAttribIPointer(L,N,U,z,q):n.vertexAttribPointer(L,N,U,F,z,q)}function E(L,N,U,F){y();let z=F.attributes,q=U.getAttributes(),G=N.defaultAttributeValues;for(let J in q){let $=q[J];if($.location>=0){let ee=z[J];if(ee===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let Me=ee.normalized,Ce=ee.itemSize,dt=e.get(ee);if(dt===void 0)continue;let K=dt.buffer,Ee=dt.type,Ie=dt.bytesPerElement,Ge=Ee===n.INT||Ee===n.UNSIGNED_INT||ee.gpuType===Qc;if(ee.isInterleavedBufferAttribute){let Te=ee.data,et=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,hn=ee.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let qe=0;qe<$.locationSize;qe++)g($.location+qe,Te.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let qe=0;qe<$.locationSize;qe++)p($.location+qe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let qe=0;qe<$.locationSize;qe++)A($.location+qe,Ce/$.locationSize,Ee,Me,et*Ie,(hn+Ce/$.locationSize*qe)*Ie,Ge)}else{if(ee.isInstancedBufferAttribute){for(let Te=0;Te<$.locationSize;Te++)g($.location+Te,ee.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Te=0;Te<$.locationSize;Te++)p($.location+Te);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Te=0;Te<$.locationSize;Te++)A($.location+Te,Ce/$.locationSize,Ee,Me,Ce*Ie,Ce/$.locationSize*Te*Ie,Ge)}}else if(G!==void 0){let Me=G[J];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv($.location,Me);break;case 3:n.vertexAttrib3fv($.location,Me);break;case 4:n.vertexAttrib4fv($.location,Me);break;default:n.vertexAttrib1fv($.location,Me)}}}}_()}function C(){R();for(let L in i){let N=i[L];for(let U in N){let F=N[U];for(let z in F){let q=F[z];for(let G in q)u(q[G].object),delete q[G];delete F[z]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let U in N){let F=N[U];for(let z in F){let q=F[z];for(let G in q)u(q[G].object),delete q[G];delete F[z]}}delete i[L.id]}function x(L){for(let N in i){let U=i[N];for(let F in U){let z=U[F];if(z[L.id]===void 0)continue;let q=z[L.id];for(let G in q)u(q[G].object),delete q[G];delete z[L.id]}}}function b(L){for(let N in i){let U=i[N],F=L.isInstancedMesh===!0?L.id:0,z=U[F];if(z!==void 0){for(let q in z){let G=z[q];for(let J in G)u(G[J].object),delete G[J];delete z[q]}delete U[F],Object.keys(U).length===0&&delete i[N]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function U1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ri&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Jn&&x!==Kn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:E,maxSamples:C,samples:T}}function O1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ci,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let v=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,A=_*4,E=g.clippingState||null;l.value=E,E=u(v,f,A,m);for(let C=0;C!==A;++C)E[C]=t[C];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,v){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,v!==!0||p===null){let g=m+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,E=m;A!==y;++A,E+=4)a.copy(h[A]).applyMatrix4(_,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Gg=256,F1=3,z1=20,lx=256,cx=16,H1=3,k1=new I,G1=new Ae,Vu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ku(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=k1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(G1));let p=new ya(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=v,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gg,Ou(e))}_fromTexture(e,t){e.mapping===As||e.mapping===Ws?this._setSize(e.image.length===0?Gg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Gu(e,!1,!1),i=Math.log2(e)-F1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V1(),this._integrationMaterial=W1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-H1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function V1(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lx}u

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
	`)}function W1(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cx}},`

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
	`)}function q1(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z1}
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
	`)}function $1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ho||m===ko)if(e.has(f)){let v=e.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let y=new Zo(v.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,v=m===Ho||m===ko,y=m===As||m===Ws;if(v||y){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Vu(n)),p=v?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return v&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Vu(n)),p=v?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,m){return m===Ho?f.mapping=As:m===ko&&(f.mapping=Ws),f}function l(f){let m=0,v=6;for(let y=0;y<v;y++)f[y]!==void 0&&m++;return m===v}function c(f){let m=f.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function X1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ki("WebGLRenderer: "+i+" extension not supported."),s}}}function Y1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(v){let y=v.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function h(v){let y=v.index,p=v.attributes.position,g=0;if(p===void 0)return;let _=y!==null?y.count:p.count-1,A=p.count>=65535?Mo:bo,E=new A(Math.ceil(_/3)*6,1),C=E.array;if(y!==null){let x=y.array;g=y.version;for(let b=0,R=0;b<_;b+=3){let w=x[b+0],L=x[b+1],N=x[b+2];C[R++]=w,C[R++]=L,C[R++]=L,C[R++]=N,C[R++]=N,C[R++]=w}}else{g=p.version;for(let x=0,b=0;x<_;x+=3){let R=x+0,w=x+1,L=x+2;C[b++]=R,C[b++]=w,C[b++]=w,C[b++]=L,C[b++]=L,C[b++]=R}}E.version=g;let T=r.get(v);T&&e.remove(T),r.set(v,E)}function f(v){let y=r.get(v);if(y){let p=v.index;p!==null&&y.version<p.version&&h(v)}else h(v);return r.get(v)}function m(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:m}}function j1(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,h*a,m),t.update(f,i,m))}function u(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,m);let y=0;for(let p=0;p<m;p++)y+=f[p];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Z1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function J1(n,e,t){let i=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;m===!0&&(A=1),v===!0&&(A=2),y===!0&&(A=3);let E=o.attributes.position.count*A,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*C*4*h),x=new _o(T,E,C,h);x.type=Kn,x.needsUpdate=!0;let b=A*4;for(let w=0;w<h;w++){let L=p[w],N=g[w],U=_[w],F=E*C*4*w;for(let z=0;z<L.count;z++){let q=z*b;m===!0&&(s.fromBufferAttribute(L,z),T[F+q+0]=s.x,T[F+q+1]=s.y,T[F+q+2]=s.z,T[F+q+3]=0),v===!0&&(s.fromBufferAttribute(N,z),T[F+q+4]=s.x,T[F+q+5]=s.y,T[F+q+6]=s.z,T[F+q+7]=0),y===!0&&(s.fromBufferAttribute(U,z),T[F+q+8]=s.x,T[F+q+9]=s.y,T[F+q+10]=s.z,T[F+q+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Fe(E,C)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function K1(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Q1={[gf]:"LINEAR_TONE_MAPPING",[xf]:"REINHARD_TONE_MAPPING",[vf]:"CINEON_TONE_MAPPING",[_f]:"ACES_FILMIC_TONE_MAPPING",[bf]:"AGX_TONE_MAPPING",[Mf]:"NEUTRAL_TONE_MAPPING",[yf]:"CUSTOM_TONE_MAPPING"};function eS(n,e,t,i,s,r){let a=new Gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Jt;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let h=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(u,h),m=new Oo(-1,1,1,-1,0,1),v=null,y=null,p=!1,g,_=null,A=[],E=!1,C=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let b=0;b<A.length;b++){let R=A[b];R.setSize&&R.setSize(T,x)}},this.setEffects=function(T){A=T,E=A.length>0&&A[0].isRenderPass===!0;let x=a.width,b=a.height;A.length>0&&o===null&&(o=new Gn(x,b,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(x,b,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&A.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ws(x,b),r===!0&&(c.format=is,c.type=br)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<A.length;w++){let L=A[w];L.setSize&&L.setSize(x,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,x){if(p||T.toneMapping===ns&&A.length===0)return!1;if(_=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return E===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ns,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=g,p=!0;let x=performance.now(),b=(x-C)/1e3;C=x;let R=a,w=o;for(let L=0;L<A.length;L++){let N=A[L];N.enabled!==!1&&(N.render(T,w,R,b),N.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(v!==T.outputColorSpace||y!==T.toneMapping){v=T.outputColorSpace,y=T.toneMapping,h.defines={},mt.getTransfer(v)===Rt&&(h.defines.SRGB_TRANSFER="");let L=Q1[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(_),T.render(f,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ux=new Nn,hx=new ws(1,1),dx=new Co(1),fx=new _o,px=new Ic,mx=new Ro,Vg=[],Wg=[],qg=new Float32Array(16),$g=new Float32Array(9),Xg=new Float32Array(4);function Aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vg[s];if(r===void 0&&(r=new Float32Array(s),Vg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qu(n,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function iS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function sS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function rS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,i))return;Xg.set(i),n.uniformMatrix2fv(this.addr,!1,Xg),vn(t,i)}}function aS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,i))return;$g.set(i),n.uniformMatrix3fv(this.addr,!1,$g),vn(t,i)}}function oS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,i))return;qg.set(i),n.uniformMatrix4fv(this.addr,!1,qg),vn(t,i)}}function lS(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function uS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function hS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function dS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function pS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function mS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function $u(n){return n.version===0&&(n.compareFunction=Df,n.needsUpdate=!0),n}function gS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$u(hx):r=ux,t.setTexture2D(e||r,s)}function xS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||px,s)}function vS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$u(dx):r=mx,t.setTextureCube(e||r,s)}function _S(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fx,s)}function yS(n){switch(n){case 5126:return tS;case 35664:return nS;case 35665:return iS;case 35666:return sS;case 35674:return rS;case 35675:return aS;case 35676:return oS;case 5124:case 35670:return lS;case 35667:case 35671:return cS;case 35668:case 35672:return uS;case 35669:case 35673:return hS;case 5125:return dS;case 36294:return fS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return gS;case 35679:case 36299:case 36307:return xS;case 35680:case 36300:case 36308:case 36293:return vS;case 36289:case 36303:case 36311:case 36292:return _S}}function bS(n,e){n.uniform1fv(this.addr,e)}function MS(n,e){let t=Aa(e,this.size,2);n.uniform2fv(this.addr,t)}function SS(n,e){let t=Aa(e,this.size,3);n.uniform3fv(this.addr,t)}function ES(n,e){let t=Aa(e,this.size,4);n.uniform4fv(this.addr,t)}function TS(n,e){let t=Aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wS(n,e){let t=Aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function AS(n,e){let t=Aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function RS(n,e){n.uniform1iv(this.addr,e)}function CS(n,e){n.uniform2iv(this.addr,e)}function PS(n,e){n.uniform3iv(this.addr,e)}function IS(n,e){n.uniform4iv(this.addr,e)}function LS(n,e){n.uniform1uiv(this.addr,e)}function DS(n,e){n.uniform2uiv(this.addr,e)}function NS(n,e){n.uniform3uiv(this.addr,e)}function US(n,e){n.uniform4uiv(this.addr,e)}function BS(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$u(hx):a=ux;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function OS(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||px,r[a])}function FS(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$u(dx):a=mx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zS(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fx,r[a])}function HS(n){switch(n){case 5126:return bS;case 35664:return MS;case 35665:return SS;case 35666:return ES;case 35674:return TS;case 35675:return wS;case 35676:return AS;case 5124:case 35670:return RS;case 35667:case 35671:return CS;case 35668:case 35672:return PS;case 35669:case 35673:return IS;case 5125:return LS;case 36294:return DS;case 36295:return NS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return BS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return zS}}var Vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yS(t.type)}},Wf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HS(t.type)}},qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Hf=/(\w+)(\])?(\[|\.)?/g;function Yg(n,e){n.seq.push(e),n.map[e.id]=e}function kS(n,e,t){let i=n.name,s=i.length;for(Hf.lastIndex=0;;){let r=Hf.exec(i),a=Hf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yg(t,c===void 0?new Vf(o,n,e):new Wf(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new qf(o),Yg(t,h)),t=h}}}var Ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function jg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var GS=37297,VS=0;function WS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Zg=new Je;function qS(n){mt._getMatrix(Zg,mt.workingColorSpace,n);let e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+WS(n.getShaderSource(e),o)}else return r}function $S(n,e){let t=qS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XS={[gf]:"Linear",[xf]:"Reinhard",[vf]:"Cineon",[_f]:"ACESFilmic",[bf]:"AgX",[Mf]:"Neutral",[yf]:"Custom"};function YS(n,e){let t=XS[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hu=new I;function jS(){mt.getLuminanceCoefficients(Hu);let n=Hu.x.toFixed(4),e=Hu.y.toFixed(4),t=Hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function JS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function KS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jo(n){return n!==""}function Kg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var QS=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(n){return n.replace(QS,eE)}function eE(n,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $f(t)}var tE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(n){return n.replace(tE,nE)}function nE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var iE={[zo]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function sE(n){return iE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rE={[Ws]:"ENVMAP_MODE_REFRACTION"};function aE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oE={[mf]:"ENVMAP_BLENDING_MULTIPLY",[xg]:"ENVMAP_BLENDING_MIX",[vg]:"ENVMAP_BLENDING_ADD"};function lE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oE[n.combine]||"ENVMAP_BLENDING_NONE"}function cE(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=aE(t),h=lE(t),f=ZS(t),m=JS(r),v=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(jo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(y=[tx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[tx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?lt.tonemapping_pars_fragment:"",t.toneMapping!==ns?YS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,$S("linearToOutputTexel",t.outputColorSpace),jS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),a=$f(a),a=Kg(a,t),a=Qg(a,t),o=$f(o),o=Kg(o,t),o=Qg(o,t),a=ex(a),o=ex(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+y+a,A=g+p+o,E=jg(s,s.VERTEX_SHADER,_),C=jg(s,s.FRAGMENT_SHADER,A);s.attachShader(v,E),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(w){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(C)||"",F=L.trim(),z=N.trim(),q=U.trim(),G=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,C);else{let $=Jg(s,E,"vertex"),ee=Jg(s,C,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+$+`
`+ee)}else F!==""?He("WebGLProgram: Program Info Log:",F):(z===""||q==="")&&(J=!1);J&&(w.diagnostics={runnable:G,programLog:F,vertexShader:{log:z,prefix:y},fragmentShader:{log:q,prefix:p}})}s.deleteShader(E),s.deleteShader(C),x=new Ta(s,v),b=KS(s,v)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,GS)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}var uE=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yf(e),t.set(e,i)),i}},Yf=class{constructor(e){this.id=uE++,this.code=e,this.usedTimes=0}};function hE(n){return n===qs||n===$o||n===Xo}function dE(n,e,t,i,s,r){let a=new ca,o=new Xf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,b,R,w,L,N){let U=w.fog,F=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||z,q),J=f[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Me=ee!==void 0?ee.length:0,Ce=0;F.morphAttributes.position!==void 0&&(Ce=1),F.morphAttributes.normal!==void 0&&(Ce=2),F.morphAttributes.color!==void 0&&(Ce=3);let dt,K,Ee,Ie;if(J){let be=rs[J];dt=be.vertexShader,K=be.fragmentShader}else{dt=x.vertexShader,K=x.fragmentShader;let be=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,be,at),Ee=be.id,Ie=at.id}let Ge=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),et=L.isInstancedMesh===!0,hn=L.isBatchedMesh===!0,qe=!!x.map,Ct=!!x.matcap,Wt=!!G,ft=Wt&&G.isPMREMTexture===!0,Tn=!!x.aoMap,tn=!!x.lightMap,yi=!!x.bumpMap&&x.wireframe===!1,qt=!!x.normalMap,Pi=!!x.displacementMap,wn=!!x.emissiveMap,ai=!!x.metalnessMap,bi=!!x.roughnessMap,Mi=x.anisotropy>0,O=x.clearcoat>0,Si=x.diffuseRoughness>0,$t=x.dispersion>0,Xt=x.retroreflectivity>0,de=x.iridescence>0,mn=x.sheen>0,$e=x.transmission>0,Ke=Mi&&!!x.anisotropyMap,P=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,te=Si&&!!x.diffuseRoughnessMap,Q=de&&!!x.iridescenceMap,ue=de&&!!x.iridescenceThicknessMap,fe=mn&&!!x.sheenColorMap,j=mn&&!!x.sheenRoughnessMap,Z=!!x.specularMap,he=!!x.specularColorMap,Pe=!!x.specularIntensityMap,D=$e&&!!x.transmissionMap,X=$e&&!!x.thicknessMap,ne=!!x.gradientMap,ae=!!x.alphaMap,ge=x.alphaTest>0,ye=!!x.alphaHash,Xe=!!x.extensions,ie=ns;x.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ie=n.toneMapping);let st=ft?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ue={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:K,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:hn,batchingColor:hn&&L._colorsTexture!==null,instancing:et,instancingColor:et&&L.instanceColor!==null,instancingMorph:et&&L.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:Ct,envMap:Wt,envMapMode:Wt&&G.mapping,envMapPMREM:ft,envMapMaxLod:ft?st.length-1:null,envMapSize:ft?st[0].width:null,aoMap:Tn,lightMap:tn,bumpMap:yi,normalMap:qt,displacementMap:Pi,emissiveMap:wn,normalMapObjectSpace:qt&&x.normalMapType===Mg,normalMapTangentSpace:qt&&x.normalMapType===Bu,packedNormalMap:qt&&x.normalMapType===Bu&&hE(x.normalMap.format),metalnessMap:ai,roughnessMap:bi,anisotropy:Mi,anisotropyMap:Ke,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Si,diffuseRoughnessMap:te,dispersion:$t,retroreflection:Xt,iridescence:de,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:mn,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:Z,specularColorMap:he,specularIntensityMap:Pe,transmission:$e,transmissionMap:D,thicknessMap:X,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Ma&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ge,alphaHash:ye,combine:x.combine,mapUv:qe&&m(x.map.channel),aoMapUv:Tn&&m(x.aoMap.channel),lightMapUv:tn&&m(x.lightMap.channel),bumpMapUv:yi&&m(x.bumpMap.channel),normalMapUv:qt&&m(x.normalMap.channel),displacementMapUv:Pi&&m(x.displacementMap.channel),emissiveMapUv:wn&&m(x.emissiveMap.channel),metalnessMapUv:ai&&m(x.metalnessMap.channel),roughnessMapUv:bi&&m(x.roughnessMap.channel),anisotropyMapUv:Ke&&m(x.anisotropyMap.channel),clearcoatMapUv:P&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(x.sheenRoughnessMap.channel),specularMapUv:Z&&m(x.specularMap.channel),specularColorMapUv:he&&m(x.specularColorMap.channel),specularIntensityMapUv:Pe&&m(x.specularIntensityMap.channel),transmissionMapUv:D&&m(x.transmissionMap.channel),thicknessMapUv:X&&m(x.thicknessMap.channel),alphaMapUv:ae&&m(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(qt||Mi),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(qe||ae),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:wn&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||hn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=f[x.type],R;if(b){let w=rs[b];R=Og.clone(w.uniforms)}else R=x.uniforms;return R}function A(x,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new cE(n,b,x,s),c.push(R),u.set(b,R)),R}function E(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:T}}function fE(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ix(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,v,y,p,g){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:m,material:v,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:g},n[e]=_):(_.id=f.id,_.object=f,_.geometry=m,_.material=v,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=p,_.group=g),e++,_}function l(f,m,v,y,p,g,_){_.reversedDepth===!0&&(p=-p);let A=o(f,m,v,y,p,g);v.transmission>0?i.push(A):v.transparent===!0?s.push(A):t.push(A)}function c(f,m,v,y,p,g){let _=o(f,m,v,y,p,g);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,m){t.length>1&&t.sort(f||pE),i.length>1&&i.sort(m||nx),s.length>1&&s.sort(m||nx)}function h(){for(let f=e,m=n.length;f<m;f++){let v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function mE(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ix,n.set(i,[a])):s>=r.length?(a=new ix,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ae};break;case"SpotLight":t={position:new I,direction:new I,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function xE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vE=0;function _E(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yE(n){let e=new gE,t=xE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new rt,a=new rt;function o(c){let u=0,h=0,f=0,m=0,v=0,y=0,p=0,g=0,_=0,A=0,E=0,C=0,T=0,x=0,b=0,R=0;c.sort(_E);for(let L=0,N=c.length;L<N;L++){let U=c[L],F=U.color,z=U.intensity,q=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===qs?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=F.r*z,h+=F.g*z,f+=F.b*z;else if(U.isSunLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[v]=ee,i.sunShadowMap[v]=G;let Me=$.getViewportCount();for(let Ce=0;Ce<Me;Ce++)i.sunShadowMatrix[y+Ce]=$.getMatrix(Ce),i.sunShadowCascade[y+Ce]=$._cascadeData[Ce];y+=Me,v++}i.sun[m]=J,m++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.directionalShadow[p]=ee,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=U.shadow.matrix,C++}i.directional[p]=J,p++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(F).multiplyScalar(z),J.distance=q,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[_]=J;let $=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,$.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[_]=$.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.spotShadow[_]=ee,i.spotShadowMap[_]=G,x++}_++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(F).multiplyScalar(z),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[A]=J,A++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let $=U.shadow,ee=t.get(U);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=U.shadow.matrix,T++}i.point[g]=J,g++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(z),J.groundColor.copy(U.groundColor).multiplyScalar(z),i.hemi[E]=J,E++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let w=i.hash;(w.sunLength!==m||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==A||w.hemiLength!==E||w.numSunShadows!==v||w.numDirectionalShadows!==C||w.numPointShadows!==T||w.numSpotShadows!==x||w.numSpotMaps!==b)&&(i.sun.length=m,i.directional.length=p,i.spot.length=_,i.rectArea.length=A,i.point.length=g,i.hemi.length=E,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,w.sunLength=m,w.directionalLength=p,w.pointLength=g,w.spotLength=_,w.rectAreaLength=A,w.hemiLength=E,w.numSunShadows=v,w.numDirectionalShadows=C,w.numPointShadows=T,w.numSpotShadows=x,w.numSpotMaps=b,i.version=vE++)}function l(c,u){let h=0,f=0,m=0,v=0,y=0,p=0,g=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let E=c[_];if(E.isSunLight){let C=i.sun[h];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(E.isSpotLight){let C=i.spot[v];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),v++}else if(E.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),m++}else if(E.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function sx(n){let e=new yE(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bE(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sx(n),e.set(s,[o])):r>=a.length?(o=new sx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ME=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SE=`uniform sampler2D shadow_pass;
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
}`,EE=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],TE=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],rx=new rt,Yo=new I,kf=new I;function wE(n,e,t){let i=new zs,s=new Fe,r=new Fe,a=new St,o=new Fc,l=new zc,c={},u=t.maxTextureSize,h={[Vs]:Rn,[Rn]:Vs,[xt]:xt},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:ME,fragmentShader:SE}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new Jt;v.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new se(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let g=this.type;this.render=function(T,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Jc&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let R=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(xr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=T.length;F<z;F++){let q=T[F],G=q.shadow;if(G===void 0){He("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let J=G.getFrameExtents();s.multiply(J),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,G.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ba){if(q.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Gn(s.x,s.y,{format:qs,type:Hi,minFilter:kn,magFilter:kn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new ws(s.x,s.y,Kn),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=Qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Zt,G.map.depthTexture.magFilter=Zt}else q.isPointLight?(G.map=new Zo(s.x),G.map.depthTexture=new Co(s.x,zi)):(G.map=new Gn(s.x,s.y),G.map.depthTexture=new ws(s.x,s.y,zi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=Qi,this.type===zo?(G.map.depthTexture.compareFunction=$?Lf:If,G.map.depthTexture.minFilter=kn,G.map.depthTexture.magFilter=kn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Zt,G.map.depthTexture.magFilter=Zt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,b);let Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Ce=0;Ce<ee;Ce++){let dt=G.getCamera(Ce);if(q.isPointLight){let K=G.camera,Ee=G.matrix,Ie=q.distance||K.far;Ie!==K.far&&(K.far=Ie,K.updateProjectionMatrix()),Yo.setFromMatrixPosition(q.matrixWorld),K.position.copy(Yo),kf.copy(K.position),kf.add(EE[Ce]),K.up.copy(TE[Ce]),K.lookAt(kf),K.updateMatrixWorld(),Ee.makeTranslation(-Yo.x,-Yo.y,-Yo.z),rx.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(rx,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(G.map),n.clear());let K=G.getViewport(Ce);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}i=G.getFrustum(Ce),E(x,b,dt,q,Me,this.type)}G.isPointLightShadow!==!0&&this.type===ba&&_(G,b),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(R,w,L)};function _(T,x){let b=e.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Gn(s.x,s.y,{format:qs,type:Hi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,b,f,y,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,b,m,y,null)}function A(T,x,b,R){let w=null,L=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=w.uuid,U=x.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let z=F[U];z===void 0&&(z=w.clone(),F[U]=z,x.addEventListener("dispose",C)),w=z}if(w.visible=x.visible,w.wireframe=x.wireframe,R===ba?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:h[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=n.properties.get(w);N.light=b}return w}function E(T,x,b,R,w,L){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===ba)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let F=e.update(T),z=T.material;if(Array.isArray(z)){let q=F.groups;for(let G=0,J=q.length;G<J;G++){let $=q[G],ee=z[$.materialIndex];if(ee&&ee.visible){let Me=A(T,ee,R,L);T.onBeforeShadow(n,T,x,b,F,Me,$),n.renderBufferDirect(b,null,F,Me,T,$),T.onAfterShadow(n,T,x,b,F,Me,$)}}}else if(z.visible){let q=A(T,z,R,L);T.onBeforeShadow(n,T,x,b,F,q,null),n.renderBufferDirect(b,null,F,q,T,null),T.onAfterShadow(n,T,x,b,F,q,null)}}let U=T.children;for(let F=0,z=U.length;F<z;F++)E(U[F],x,b,R,w,L)}function C(T){T.target.removeEventListener("dispose",C);for(let b in c){let R=c[b],w=T.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function AE(n,e){function t(){let D=!1,X=new St,ne=null,ae=new St(0,0,0,0);return{setMask:function(ge){ne!==ge&&!D&&(n.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){D=ge},setClear:function(ge,ye,Xe,ie,st){st===!0&&(ge*=ie,ye*=ie,Xe*=ie),X.set(ge,ye,Xe,ie),ae.equals(X)===!1&&(n.clearColor(ge,ye,Xe,ie),ae.copy(X))},reset:function(){D=!1,ne=null,ae.set(-1,0,0,0)}}}function i(){let D=!1,X=!1,ne=null,ae=null,ge=null;return{setReversed:function(ye){if(X!==ye){let Xe=e.get("EXT_clip_control");ye?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),X=ye;let ie=ge;ge=null,this.setClear(ie)}},getReversed:function(){return X},setTest:function(ye){ye?Te(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!D&&(n.depthMask(ye),ne=ye)},setFunc:function(ye){if(X&&(ye=Lg[ye]),ae!==ye){switch(ye){case _c:n.depthFunc(n.NEVER);break;case yc:n.depthFunc(n.ALWAYS);break;case bc:n.depthFunc(n.LESS);break;case sa:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=ye}},setLocked:function(ye){D=ye},setClear:function(ye){ge!==ye&&(ge=ye,X&&(ye=1-ye),n.clearDepth(ye))},reset:function(){D=!1,ne=null,ae=null,ge=null,X=!1}}}function s(){let D=!1,X=null,ne=null,ae=null,ge=null,ye=null,Xe=null,ie=null,st=null;return{setTest:function(Ue){D||(Ue?Te(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(Ue){X!==Ue&&!D&&(n.stencilMask(Ue),X=Ue)},setFunc:function(Ue,be,at){(ne!==Ue||ae!==be||ge!==at)&&(n.stencilFunc(Ue,be,at),ne=Ue,ae=be,ge=at)},setOp:function(Ue,be,at){(ye!==Ue||Xe!==be||ie!==at)&&(n.stencilOp(Ue,be,at),ye=Ue,Xe=be,ie=at)},setLocked:function(Ue){D=Ue},setClear:function(Ue){st!==Ue&&(n.clearStencil(Ue),st=Ue)},reset:function(){D=!1,X=null,ne=null,ae=null,ge=null,ye=null,Xe=null,ie=null,st=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},m=new WeakMap,v=[],y=null,p=!1,g=null,_=null,A=null,E=null,C=null,T=null,x=null,b=new Ae(0,0,0),R=0,w=!1,L=null,N=null,U=null,F=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),G=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=J>=2);let ee=null,Me={},Ce=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),K=new St().fromArray(Ce),Ee=new St().fromArray(dt);function Ie(D,X,ne,ae){let ge=new Uint8Array(4),ye=n.createTexture();n.bindTexture(D,ye),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<ne;Xe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(X+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ye}let Ge={};Ge[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(sa),qt(!1),Pi(uf),Te(n.CULL_FACE),tn(xr);function Te(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function et(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function hn(D,X){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[D]===X?!1:(n.bindFramebuffer(D,X),f[D]=X,!0)}function qe(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function Ct(D,X){let ne=v,ae=!1;if(D){ne=m.get(X),ne===void 0&&(ne=[],m.set(X,ne));let ge=D.textures;if(ne.length!==ge.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Xe=ge.length;ye<Xe;ye++)ne[ye]=n.COLOR_ATTACHMENT0+ye;ne.length=ge.length,ae=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ne)}function Wt(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let ft={[_r]:n.FUNC_ADD,[eg]:n.FUNC_SUBTRACT,[tg]:n.FUNC_REVERSE_SUBTRACT};ft[ng]=n.MIN,ft[ig]=n.MAX;let Tn={[sg]:n.ZERO,[rg]:n.ONE,[ag]:n.SRC_COLOR,[ff]:n.SRC_ALPHA,[dg]:n.SRC_ALPHA_SATURATE,[ug]:n.DST_COLOR,[lg]:n.DST_ALPHA,[og]:n.ONE_MINUS_SRC_COLOR,[pf]:n.ONE_MINUS_SRC_ALPHA,[hg]:n.ONE_MINUS_DST_COLOR,[cg]:n.ONE_MINUS_DST_ALPHA,[fg]:n.CONSTANT_COLOR,[pg]:n.ONE_MINUS_CONSTANT_COLOR,[mg]:n.CONSTANT_ALPHA,[gg]:n.ONE_MINUS_CONSTANT_ALPHA};function tn(D,X,ne,ae,ge,ye,Xe,ie,st,Ue){if(D===xr){p===!0&&(et(n.BLEND),p=!1);return}if(p===!1&&(Te(n.BLEND),p=!0),D!==Qm){if(D!==g||Ue!==w){if((_!==_r||C!==_r)&&(n.blendEquation(n.FUNC_ADD),_=_r,C=_r),Ue)switch(D){case Ma:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vr:n.blendFunc(n.ONE,n.ONE);break;case hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case df:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ve("WebGLState: Invalid blending: ",D);break}else switch(D){case Ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hf:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",D);break}A=null,E=null,T=null,x=null,b.set(0,0,0),R=0,g=D,w=Ue}return}ge=ge||X,ye=ye||ne,Xe=Xe||ae,(X!==_||ge!==C)&&(n.blendEquationSeparate(ft[X],ft[ge]),_=X,C=ge),(ne!==A||ae!==E||ye!==T||Xe!==x)&&(n.blendFuncSeparate(Tn[ne],Tn[ae],Tn[ye],Tn[Xe]),A=ne,E=ae,T=ye,x=Xe),(ie.equals(b)===!1||st!==R)&&(n.blendColor(ie.r,ie.g,ie.b,st),b.copy(ie),R=st),g=D,w=!1}function yi(D,X){D.side===xt?et(n.CULL_FACE):Te(n.CULL_FACE);let ne=D.side===Rn;X&&(ne=!ne),qt(ne),D.blending===Ma&&D.transparent===!1?tn(xr):tn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;o.setTest(ae),ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ai(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function Pi(D){D!==Jm?(Te(n.CULL_FACE),D!==N&&(D===uf?n.cullFace(n.BACK):D===Km?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),N=D}function wn(D){D!==U&&(G&&n.lineWidth(D),U=D)}function ai(D,X,ne){D?(Te(n.POLYGON_OFFSET_FILL),(F!==X||z!==ne)&&(F=X,z=ne,a.getReversed()&&(X=-X,ne=-ne),n.polygonOffset(X,ne))):et(n.POLYGON_OFFSET_FILL)}function bi(D){D?Te(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Mi(D){D===void 0&&(D=n.TEXTURE0+q-1),ee!==D&&(n.activeTexture(D),ee=D)}function O(D,X,ne){ne===void 0&&(ee===null?ne=n.TEXTURE0+q-1:ne=ee);let ae=Me[ne];ae===void 0&&(ae={type:void 0,texture:void 0},Me[ne]=ae),(ae.type!==D||ae.texture!==X)&&(ee!==ne&&(n.activeTexture(ne),ee=ne),n.bindTexture(D,X||Ge[D]),ae.type=D,ae.texture=X)}function Si(){let D=Me[ee];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function Xt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function de(){try{n.texSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function mn(){try{n.texSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function P(){try{n.texStorage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function M(){try{n.texStorage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function H(){try{n.texImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function te(){try{n.texImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function Q(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ue(D,X){h[D]!==X&&(n.pixelStorei(D,X),h[D]=X)}function fe(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function j(D){Ee.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ee.copy(D))}function Z(D,X){let ne=c.get(X);ne===void 0&&(ne=new WeakMap,c.set(X,ne));let ae=ne.get(D);ae===void 0&&(ae=n.getUniformBlockIndex(X,D.name),n.uniformBlockBinding(X,ae,ae),ne.set(D,ae))}function he(D,X,ne){let ge=c.get(X).get(D);l[ge]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,ne),l[ge]=ne)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,Me={},f={},l={},m=new WeakMap,v=[],y=null,p=!1,g=null,_=null,A=null,E=null,C=null,T=null,x=null,b=new Ae(0,0,0),R=0,w=!1,L=null,N=null,U=null,F=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:et,bindFramebuffer:hn,getBoundFramebuffer:qe,drawBuffers:Ct,useProgram:Wt,setBlending:tn,setMaterial:yi,setFlipSided:qt,setCullFace:Pi,setLineWidth:wn,setPolygonOffset:ai,setScissorTest:bi,activeTexture:Mi,bindTexture:O,unbindTexture:Si,compressedTexImage2D:$t,compressedTexImage3D:Xt,texImage2D:H,texImage3D:te,pixelStorei:ue,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:he,texStorage2D:P,texStorage3D:M,texSubImage2D:de,texSubImage3D:mn,compressedTexSubImage2D:$e,compressedTexSubImage3D:Ke,scissor:fe,viewport:j,reset:Pe}}function RE(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h=new Set,f,m=new WeakMap,v=new Set,y=new FinalizationRegistry(P=>v.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return p?new OffscreenCanvas(P,M):aa("canvas")}function _(P,M,H){let te=1,Q=Ke(P);if((Q.width>H||Q.height>H)&&(te=H/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ue=Math.floor(te*Q.width),fe=Math.floor(te*Q.height);f===void 0&&(f=g(ue,fe));let j=M?g(ue,fe):f;return j.width=ue,j.height=fe,j.getContext("2d").drawImage(P,0,0,ue,fe),He("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+fe+")."),j}else return"data"in P&&He("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function A(P){return P.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function E(P){n.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(P,M,H,te,Q,ue=!1){if(P!==null){if(n[P]!==void 0)return n[P];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8),H===n.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),H===n.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),M===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8),H===n.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),H===n.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),H===n.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let Z=ue?xo:mt.getTransfer(Q);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Z===Rt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),H===n.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(P,M){let H;return P?M===null||M===zi||M===br?H=n.DEPTH24_STENCIL8:M===Kn?H=n.DEPTH32F_STENCIL8:M===Sa&&(H=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===br?H=n.DEPTH_COMPONENT24:M===Kn?H=n.DEPTH_COMPONENT32F:M===Sa&&(H=n.DEPTH_COMPONENT16),H}function b(P,M){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zt&&P.minFilter!==kn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function R(P){let M=new WeakRef(P);i.get(P).__ref=M,v.add(M),y.register(P,M,M)}function w(P){let M=i.get(P).__ref;M!==void 0&&(v.delete(M),y.unregister(M))}function L(P){U(P.target)}function N(P){F(P.target)}function U(P){P.removeEventListener("dispose",L),w(P),q(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function F(P){P.removeEventListener("dispose",N),w(P),J(P)}function z(){for(let P of v){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):U(M))}v.clear(),h.clear()}function q(P){let M=i.get(P);if(M.__webglInit===void 0)return;let H=P.source,te=m.get(H);if(te){let Q=te[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(P),Object.keys(te).length===0&&m.delete(H)}i.remove(P)}function G(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let H=P.source,te=m.get(H);delete te[M.__cacheKey],a.memory.textures--}function J(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&U(H),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ue=0;ue<M.__webglFramebuffer[Q].length;ue++)n.deleteFramebuffer(M.__webglFramebuffer[Q][ue]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=P.textures;for(let Q=0,ue=te.length;Q<ue;Q++){let fe=i.get(te[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(P)}let $=0;function ee(){$=0}function Me(){return $}function Ce(P){$=P}function dt(){let P=$;return P>=s.maxTextures&&He("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,P}function K(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function Ee(P,M){let H=i.get(P);if(P.isVideoTexture&&mn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let te=P.image;if(te===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{tn(H,P,M);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function Ie(P,M){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){tn(H,P,M);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function Ge(P,M){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){tn(H,P,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function Te(P,M){let H=i.get(P);if(P.version>0&&H.__version!==P.version){yi(H,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let et={[hr]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},hn={[Zt]:n.NEAREST,[Kc]:n.NEAREST_MIPMAP_NEAREST,[Ef]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[yg]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},qe={[Eg]:n.NEVER,[Df]:n.ALWAYS,[Tg]:n.LESS,[If]:n.LEQUAL,[wg]:n.EQUAL,[Lf]:n.GEQUAL,[Ag]:n.GREATER,[Rg]:n.NOTEQUAL};function Ct(P,M){let H=M.magFilter,te=M.minFilter;if(M.type===Kn&&M.format!==Qi&&M.format!==is&&e.has("OES_texture_float_linear")===!1&&((H!==Zt||te!==Zt&&te!==Kc)&&Ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Zt,te=te!==Zt&&te!==kn&&M.mipmaps.length>0?Kc:Zt),n.texParameteri(P,n.TEXTURE_WRAP_S,et[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,et[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,et[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,hn[H]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,hn[te]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,qe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Zt||M.minFilter!==Ef&&M.minFilter!==yr||M.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Wt(P,M){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",L),R(M));let te=M.source,Q=m.get(te);Q===void 0&&(Q={},m.set(te,Q));let ue=K(M);if(ue!==P.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ue].usedTimes++;let fe=Q[P.__cacheKey];fe!==void 0&&(Q[P.__cacheKey].usedTimes--,fe.usedTimes===0&&G(M)),P.__cacheKey=ue,P.__webglTexture=Q[ue].texture}return H}function ft(P,M,H){return Math.floor(Math.floor(P/H)/M)}function Tn(P,M,H,te){let ue=P.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,te,M.data);else{ue.sort((Pe,D)=>Pe.start-D.start);let fe=0;for(let Pe=1;Pe<ue.length;Pe++){let D=ue[fe],X=ue[Pe],ne=D.start+D.count,ae=ft(X.start,M.width,4),ge=ft(D.start,M.width,4);X.start<=ne+1&&ae===ge&&ft(X.start+X.count-1,M.width,4)===ae?D.count=Math.max(D.count,X.start+X.count-D.start):(++fe,ue[fe]=X)}ue.length=fe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Pe=0,D=ue.length;Pe<D;Pe++){let X=ue[Pe],ne=Math.floor(X.start/4),ae=Math.ceil(X.count/4),ge=ne%M.width,ye=Math.floor(ne/M.width),Xe=ae,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,ge,ye,Xe,ie,H,te,M.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function tn(P,M,H){let te=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=n.TEXTURE_3D);let Q=Wt(P,M),ue=M.source;t.bindTexture(te,P.__webglTexture,n.TEXTURE0+H);let fe=i.get(ue);if(ue.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=mt.getPrimaries(mt.workingColorSpace),st=M.colorSpace===Rs?null:mt.getPrimaries(M.colorSpace),Ue=M.colorSpace===Rs||ie===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=_(M.image,!1,s.maxTextureSize);Z=$e(M,Z);let he=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),D=T(M.internalFormat,he,Pe,M.normalized,M.colorSpace,M.isVideoTexture);Ct(te,M);let X,ne=M.mipmaps,ae=M.isVideoTexture!==!0,ge=fe.__version===void 0||Q===!0,ye=ue.dataReady,Xe=b(M,Z);if(M.isDepthTexture)D=x(M.format===is,M.type),ge&&(ae?t.texStorage2D(n.TEXTURE_2D,1,D,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,D,Z.width,Z.height,0,he,Pe,null));else if(M.isDataTexture)if(ne.length>0){ae&&ge&&t.texStorage2D(n.TEXTURE_2D,Xe,D,ne[0].width,ne[0].height);for(let ie=0,st=ne.length;ie<st;ie++)X=ne[ie],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,he,Pe,X.data):t.texImage2D(n.TEXTURE_2D,ie,D,X.width,X.height,0,he,Pe,X.data);M.generateMipmaps=!1}else ae?(ge&&t.texStorage2D(n.TEXTURE_2D,Xe,D,Z.width,Z.height),ye&&Tn(M,Z,he,Pe)):t.texImage2D(n.TEXTURE_2D,0,D,Z.width,Z.height,0,he,Pe,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,D,ne[0].width,ne[0].height,Z.depth);for(let ie=0,st=ne.length;ie<st;ie++)if(X=ne[ie],M.format!==Ri)if(he!==null)if(ae){if(ye)if(M.layerUpdates.size>0){let Ue=zf(X.width,X.height,M.format,M.type);for(let be of M.layerUpdates){let at=X.data.subarray(be*Ue/X.data.BYTES_PER_ELEMENT,(be+1)*Ue/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,be,X.width,X.height,1,he,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Z.depth,he,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,D,X.width,X.height,Z.depth,0,X.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Z.depth,he,Pe,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,D,X.width,X.height,Z.depth,0,he,Pe,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&ge&&t.texStorage2D(n.TEXTURE_2D,Xe,D,ne[0].width,ne[0].height);for(let ie=0,st=ne.length;ie<st;ie++)X=ne[ie],M.format!==Ri?he!==null?ae?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,he,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,D,X.width,X.height,0,X.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,he,Pe,X.data):t.texImage2D(n.TEXTURE_2D,ie,D,X.width,X.height,0,he,Pe,X.data)}else if(M.isDataArrayTexture)if(ae){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,D,Z.width,Z.height,Z.depth),ye)if(M.layerUpdates.size>0){let ie=zf(Z.width,Z.height,M.format,M.type);for(let st of M.layerUpdates){let Ue=Z.data.subarray(st*ie/Z.data.BYTES_PER_ELEMENT,(st+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,Z.width,Z.height,1,he,Pe,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,Pe,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,Z.width,Z.height,Z.depth,0,he,Pe,Z.data);else if(M.isData3DTexture)ae?(ge&&t.texStorage3D(n.TEXTURE_3D,Xe,D,Z.width,Z.height,Z.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,Pe,Z.data)):t.texImage3D(n.TEXTURE_3D,0,D,Z.width,Z.height,Z.depth,0,he,Pe,Z.data);else if(M.isFramebufferTexture){if(ge)if(ae)t.texStorage2D(n.TEXTURE_2D,Xe,D,Z.width,Z.height);else{let ie=Z.width,st=Z.height;for(let Ue=0;Ue<Xe;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,D,ie,st,0,he,Pe,null),ie>>=1,st>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),h.add(M),ie.onpaint=at=>{let dn=at.changedElements;for(let Ii of h)dn.includes(Ii.image)&&(Ii.needsUpdate=!0)},ie.requestPaint();return}let st;try{st=ie.getElementImageDefaultSize(Z)}catch(at){if(at.name!=="InvalidStateError")throw at;ie.requestPaint();return}let Ue=Math.ceil(st.width),be=Math.ceil(st.height);if(Ue===0||be===0)return;(ge||P.__width!==Ue||P.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ue,be,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ue,P.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Ue,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&ge){let ie=Ke(ne[0]);t.texStorage2D(n.TEXTURE_2D,Xe,D,ie.width,ie.height)}for(let ie=0,st=ne.length;ie<st;ie++)X=ne[ie],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,he,Pe,X):t.texImage2D(n.TEXTURE_2D,ie,D,he,Pe,X);M.generateMipmaps=!1}else if(ae){if(ge){let ie=Ke(Z);t.texStorage2D(n.TEXTURE_2D,Xe,D,ie.width,ie.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Pe,Z)}else t.texImage2D(n.TEXTURE_2D,0,D,he,Pe,Z);A(M)&&M.mipmapsAutoUpdate===!0&&E(te),fe.__version=ue.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function yi(P,M,H){if(M.image.length!==6)return;let te=Wt(P,M),Q=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);let ue=i.get(Q);if(Q.version!==ue.__version||te===!0){t.activeTexture(n.TEXTURE0+H);let fe=mt.getPrimaries(mt.workingColorSpace),j=M.colorSpace===Rs?null:mt.getPrimaries(M.colorSpace),Z=M.colorSpace===Rs||fe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,D=[];for(let be=0;be<6;be++)!he&&!Pe?D[be]=_(M.image[be],!0,s.maxCubemapSize):D[be]=Pe?M.image[be].image:M.image[be],D[be]=$e(M,D[be]);let X=D[0],ne=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),ge=T(M.internalFormat,ne,ae,M.normalized,M.colorSpace),ye=M.isVideoTexture!==!0,Xe=ue.__version===void 0||te===!0,ie=Q.dataReady,st=b(M,X);Ct(n.TEXTURE_CUBE_MAP,M);let Ue;if(M.isDepthTexture){if(ge=x(M.format===is,M.type),Xe)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,X.width,X.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,X.width,X.height,0,ne,ae,null)}else if(he){ye&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,st,ge,X.width,X.height);for(let be=0;be<6;be++){Ue=D[be].mipmaps;for(let at=0;at<Ue.length;at++){let dn=Ue[at];M.format!==Ri?ne!==null?ye?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,dn.width,dn.height,ne,dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,ge,dn.width,dn.height,0,dn.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,dn.width,dn.height,ne,ae,dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,ge,dn.width,dn.height,0,ne,ae,dn.data)}}}else{if(Ue=M.mipmaps,ye&&Xe){Ue.length>0&&st++;let be=Ke(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,st,ge,be.width,be.height)}for(let be=0;be<6;be++)if(Pe){ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D[be].width,D[be].height,ne,ae,D[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,D[be].width,D[be].height,0,ne,ae,D[be].data);for(let at=0;at<Ue.length;at++){let Ii=Ue[at].image[be].image;ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,Ii.width,Ii.height,ne,ae,Ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,ge,Ii.width,Ii.height,0,ne,ae,Ii.data)}}else{ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne,ae,D[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,ne,ae,D[be]);for(let at=0;at<Ue.length;at++){let dn=Ue[at];ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,ne,ae,dn.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,ge,ne,ae,dn.image[be])}}}A(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ue.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function qt(P,M,H,te,Q,ue){let fe=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Z=T(H.internalFormat,fe,j,H.normalized,H.colorSpace),he=i.get(M),Pe=i.get(H);if(Pe.__renderTarget=M,!he.__hasExternalTextures){let D=Math.max(1,M.width>>ue),X=Math.max(1,M.height>>ue);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,Z,D,X,M.depth,0,fe,j,null):t.texImage2D(Q,ue,Z,D,X,0,fe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,Pe.__webglTexture,0,Xt(M)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,Pe.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(P,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let te=M.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ue=x(M.stencilBuffer,Q),fe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(M),ue,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(M),ue,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ue,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,P)}else{let te=M.textures;for(let Q=0;Q<te.length;Q++){let ue=te[Q],fe=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),Z=T(ue.internalFormat,fe,j,ue.normalized,ue.colorSpace);de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(M),Z,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(M),Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wn(P,M,H){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let ue=te?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),te?Te(M.depthTexture,0):Ee(M.depthTexture,0);let fe=Q.__webglTexture,j=Xt(M),Z=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,he=M.depthTexture.format===is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qi)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Z,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,Z,fe,0);else if(M.depthTexture.format===is)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Z,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ai(P){let M=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let te=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=te}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)wn(M.__webglFramebuffer[te],P,te);else P.texture.mipmaps.length>0?wn(M.__webglFramebuffer[0],P,0):wn(M.__webglFramebuffer,P,0);else if(H){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=n.createRenderbuffer(),Pi(M.__webglDepthbuffer[te],P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ue)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Pi(M.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bi(P,M,H){let te=i.get(P);M!==void 0&&qt(te.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ai(P)}function Mi(P){let M=P.texture,H=i.get(P),te=i.get(M);P.addEventListener("dispose",N),R(P);let Q=P.textures,ue=P.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=M.version,a.memory.textures++),ue){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[j][Z]=n.createFramebuffer()}else H.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[j]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(fe)for(let j=0,Z=Q.length;j<Z;j++){let he=i.get(Q[j]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&de(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let Z=Q[j];H.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let he=r.convert(Z.format,Z.colorSpace),Pe=r.convert(Z.type),D=T(Z.internalFormat,he,Pe,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),X=Xt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,D,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)qt(H.__webglFramebuffer[j][Z],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Z);else qt(H.__webglFramebuffer[j],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,Z=Q.length;j<Z;j++){let he=Q[j],Pe=i.get(he),D=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Pe.__webglTexture),Ct(D,he),qt(H.__webglFramebuffer,P,he,n.COLOR_ATTACHMENT0+j,D,0),A(he)&&E(D)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,te.__webglTexture),Ct(j,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)qt(H.__webglFramebuffer[Z],P,M,n.COLOR_ATTACHMENT0,j,Z);else qt(H.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,j,0);A(M)?E(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ai(P)}function O(P){let M=P.textures;for(let H=0,te=M.length;H<te;H++){let Q=M[H];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let ue=C(P),fe=i.get(Q).__webglTexture;t.bindTexture(ue,fe),E(ue),t.unbindTexture()}}}let Si=[];function $t(P){if(P.samples>0){if(de(P)===!1){let M=P.textures,H=P.width,te=P.height,Q=n.COLOR_BUFFER_BIT,ue=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(P),j=M.length>1;if(j)for(let he=0;he<M.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<M.length;he++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Pe=i.get(M[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,H,te,0,0,H,te,Q,n.NEAREST),l===!0&&(Si.length=0,Si.push(n.COLOR_ATTACHMENT0+he),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Si.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<M.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Pe=i.get(M[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Xt(P){return Math.min(s.maxSamples,P.samples)}function de(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function mn(P){let M=a.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function $e(P,M){let H=P.colorSpace,te=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==go&&H!==Rs&&(mt.getTransfer(H)===Rt?(te!==Ri||Q!==Jn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",H)),M}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=ee,this.getTextureUnits=Me,this.setTextureUnits=Ce,this.setTexture2D=Ee,this.setTexture2DArray=Ie,this.setTexture3D=Ge,this.setTextureCube=Te,this.rebindTextures=bi,this.setupRenderTarget=Mi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=ai,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=de,this.dispose=z}function CE(n,e){function t(i,s=Rs){let r,a=mt.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tf)return n.BYTE;if(i===wf)return n.SHORT;if(i===Sa)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Pf)return n.RGB;if(i===Ri)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===iu)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===su)return n.RG_INTEGER;if(i===ru)return n.RGBA_INTEGER;if(i===Go||i===Vo||i===Wo||i===qo)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===ou||i===lu||i===cu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uu||i===hu||i===du||i===fu||i===pu||i===$o||i===mu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uu||i===hu)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===du)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fu)return r.COMPRESSED_R11_EAC;if(i===pu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$o)return r.COMPRESSED_RG11_EAC;if(i===mu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gu||i===xu||i===vu||i===_u||i===yu||i===bu||i===Mu||i===Su||i===Eu||i===Tu||i===wu||i===Au||i===Ru||i===Cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_u)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Su)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Au)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ru)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cu)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pu||i===Iu||i===Lu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pu)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Iu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Du||i===Nu||i===Xo||i===Uu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Du)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var PE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IE=`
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

}`,jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ai({vertexShader:PE,fragmentShader:IE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new se(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends es{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,v=null,y=typeof XRWebGLBinding<"u",p=new jf,g={},_=t.getContextAttributes(),A=null,E=null,C=[],T=[],x=new Fe,b=null,R=null,w=new An;w.viewport=new St;let L=new An;L.viewport=new St;let N=[w,L],U=new Zc,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Ee=C[K];return Ee===void 0&&(Ee=new ua,C[K]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(K){let Ee=C[K];return Ee===void 0&&(Ee=new ua,C[K]=Ee),Ee.getGripSpace()},this.getHand=function(K){let Ee=C[K];return Ee===void 0&&(Ee=new ua,C[K]=Ee),Ee.getHandSpace()};function q(K){let Ee=T.indexOf(K.inputSource);if(Ee===-1)return;let Ie=C[Ee];Ie!==void 0&&(Ie.update(K.inputSource,K.frame,c||a),Ie.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let K=0;K<C.length;K++){let Ee=T[K];Ee!==null&&(T[K]=null,C[K].disconnect(Ee))}F=null,z=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(A),m=null,f=null,h=null,s=null,E=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ge=null,Te=null;_.depth&&(Te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=_.stencil?is:Qi,Ge=_.stencil?br:zi);let et={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(et),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Gn(f.textureWidth,f.textureHeight,{format:Ri,type:Jn,depthTexture:new ws(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Gn(m.framebufferWidth,m.framebufferHeight,{format:Ri,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(K){for(let Ee=0;Ee<K.removed.length;Ee++){let Ie=K.removed[Ee],Ge=T.indexOf(Ie);Ge>=0&&(T[Ge]=null,C[Ge].disconnect(Ie))}for(let Ee=0;Ee<K.added.length;Ee++){let Ie=K.added[Ee],Ge=T.indexOf(Ie);if(Ge===-1){for(let et=0;et<C.length;et++)if(et>=T.length){T.push(Ie),Ge=et;break}else if(T[et]===null){T[et]=Ie,Ge=et;break}if(Ge===-1)break}let Te=C[Ge];Te&&Te.connect(Ie)}}function $(K,Ee){Ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Ee=K.near,Ie=K.far;p.texture!==null&&(p.depthNear>0&&(Ee=p.depthNear),p.depthFar>0&&(Ie=p.depthFar)),U.near=L.near=w.near=Ee,U.far=L.far=w.far=Ie,(F!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,z=U.far),U.layers.mask=K.layers.mask|6,w.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Ge=K.parent,Te=U.cameras;$(U,Ge);for(let et=0;et<Te.length;et++)$(Te[et],Ge);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,U,Ge)};function ee(K,Ee,Ie){Ie===null?K.matrix.copy(Ee.matrixWorld):(K.matrix.copy(Ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(Ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Ee.projectionMatrix),K.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(K){return g[K]};let Me=null;function Ce(K,Ee){if(u=Ee.getViewerPose(c||a),v=Ee,u!==null){let Ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Ge=!1;Ie.length!==U.cameras.length&&(U.cameras.length=0,Ge=!0);for(let qe=0;qe<Ie.length;qe++){let Ct=Ie[qe],Wt=null;if(m!==null)Wt=m.getViewport(Ct);else{let Tn=h.getViewSubImage(f,Ct);Wt=Tn.viewport,qe===0&&(e.setRenderTargetTextures(E,Tn.colorTexture,Tn.depthStencilTexture),e.setRenderTarget(E))}let ft=N[qe];ft===void 0&&(ft=new An,ft.layers.enable(qe),ft.viewport=new St,N[qe]=ft),ft.matrix.fromArray(Ct.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Ct.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),qe===0&&(U.matrix.copy(ft.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ge===!0&&U.cameras.push(ft)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let qe=h.getDepthInformation(Ie[0]);qe&&qe.isValid&&qe.texture&&p.init(qe,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let qe=0;qe<Ie.length;qe++){let Ct=Ie[qe].camera;if(Ct){let Wt=g[Ct];Wt||(Wt=new Po,g[Ct]=Wt);let ft=h.getCameraImage(Ct);Wt.sourceTexture=ft}}}}for(let Ie=0;Ie<C.length;Ie++){let Ge=T[Ie],Te=C[Ie];Ge!==null&&Te!==void 0&&Te.update(Ge,Ee,c||a)}Me&&Me(K,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),v=null}let dt=new ax;dt.setAnimationLoop(Ce),this.setAnimationLoop=function(K){Me=K},this.dispose=function(){}}},LE=new rt,gx=new Je;gx.set(-1,0,0,0,1,0,0,0,1);function DE(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Bf(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,A,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),v(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Rn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Rn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),A=_.envMap,E=_.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(LE.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gx),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=A*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function NE(n,e,t,i){let s={},r={};function a(_,A){let E=A.program;i.uniformBlockBinding(_,E,s[_.id])}function o(_,A){let E=s[_.id];E===void 0&&(v(_),E=l(_),s[_.id]=E,_.addEventListener("dispose",p));let C=A.program;i.updateUBOMapping(_,C);let T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let A=n.createBuffer(),E=_.__size,C=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],E=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,x=E.length;T<x;T++){let b=E[T];if(Array.isArray(b))for(let R=0,w=b.length;R<w;R++)u(b[R],T,R,C);else u(b,T,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,E,C){if(f(_,A,E,C)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let w=x[R],L=y(w,!0);h(w,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function h(_,A,E){typeof _=="number"||typeof _=="boolean"?A[E]=_:_.isMatrix3?(A[E]=_.elements[0],A[E+1]=_.elements[1],A[E+2]=_.elements[2],A[E+3]=0,A[E+4]=_.elements[3],A[E+5]=_.elements[4],A[E+6]=_.elements[5],A[E+7]=0,A[E+8]=_.elements[6],A[E+9]=_.elements[7],A[E+10]=_.elements[8],A[E+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-E),E):_.toArray(A,E)}function f(_,A,E,C){let T=_.value,x=A+"_"+E;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let b=C[x],R=!1;for(let w=0;w<T.length;w++)m(T[w],b,w)===!0&&(R=!0);return R}return m(T,C,x)}function m(_,A,E){if(A[E]===void 0)return typeof _=="number"||typeof _=="boolean"?A[E]=_:ArrayBuffer.isView(_)?A[E]=_.slice():A[E]=_.clone(),!0;{let C=A[E];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return A[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function v(_){let A=_.uniforms,E=0,C=16;for(let x=0,b=A.length;x<b;x++){let R=Array.isArray(A[x])?A[x]:[A[x]];for(let w=0,L=R.length;w<L;w++){let N=R[w],U=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(A[x])||Array.isArray(N.value),z=E;for(let G=0,J=U.length;G<J;G++){let $=U[G],ee=y($,F),Me=E%C,Ce=Me%ee.boundary,dt=Me+Ce;E+=Ce,dt!==0&&C-dt<ee.storage&&(E+=C-dt),G===0&&(z=E),E+=ee.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((E-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let T=E%C;return T>0&&(E+=C-T),_.__size=E,_.__cache={},this}function y(_,A){let E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=16,E.storage=48):_.isMatrix4?(E.boundary=16,E.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(_){let A=_.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var UE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function BE(){return ss===null&&(ss=new pa(UE,16,16,qs,Hi),ss.name="DFG_LUT",ss.minFilter=kn,ss.magFilter=kn,ss.wrapS=Ji,ss.wrapT=Ji,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Wu=class{constructor(e={}){let{canvas:t=Cg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Jn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let y=m,p=new Set([ru,su,iu]),g=new Set([Jn,zi,Sa,br,eu,tu]),_=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,N=null,U=null,F=null,z=null;this._outputColorSpace=Ht;let q=0,G=0,J=null,$=-1,ee=null,Me=new St,Ce=new St,dt=null,K=new Ae(0),Ee=0,Ie=t.width,Ge=t.height,Te=1,et=null,hn=null,qe=new St(0,0,Ie,Ge),Ct=new St(0,0,Ie,Ge),Wt=!1,ft=new zs,Tn=new Dc,tn=!1,yi=!1,qt=new rt,Pi=new I,wn=new St,ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bi=!1;function Mi(){return J===null?Te:1}let O=i;function Si(S,B){return t.getContext(S,B)}let $t,Xt,de,mn,$e,Ke,P,M,H,te,Q,ue,fe,j,Z,he,Pe,D,X,ne,ae,ge,ye;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let B="webgl2";if(O=Si(B,S),O===null)throw Si(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(S){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ve("WebGLRenderer: "+S.message),S}function Xe(){$t=new X1(O),$t.init(),ae=new CE(O,$t),Xt=new B1(O,$t,e,ae),de=new AE(O,$t),Xt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),U=O.createFramebuffer(),F=O.createFramebuffer(),z=O.createFramebuffer(),mn=new Z1(O),$e=new fE,Ke=new RE(O,$t,de,$e,Xt,ae,mn),P=new $1(w),M=new jy(O),ge=new N1(O,M),H=new Y1(O,M,mn,ge),te=new K1(O,H,M,ge,mn),D=new J1(O,Xt,Ke),Z=new O1($e),Q=new dE(w,P,$t,Xt,ge,Z),ue=new DE(w,$e),fe=new mE,j=new bE($t),Pe=new D1(w,P,de,te,v,l),he=new wE(w,te,Xt),ye=new NE(O,mn,Xt,de),X=new U1(O,$t,mn),ne=new j1(O,$t,mn),mn.programs=Q.programs,w.capabilities=Xt,w.extensions=$t,w.properties=$e,w.renderLists=fe,w.shadowMap=he,w.state=de,w.info=mn}y!==Jn&&(R=new eS(y,t.width,t.height,o,s,r));let ie=new Zf(w,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=$t.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$t.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(S){S===void 0||S===Te||(Te=S,this.setSize(Ie,Ge,!1))},this.getSize=function(S){return S.set(Ie,Ge)},this.setSize=function(S,B,W=!0){if(ie.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=S,Ge=B,t.width=Math.floor(S*Te),t.height=Math.floor(B*Te),W===!0&&(t.style.width=S+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Ie*Te,Ge*Te).floor()},this.setDrawingBufferSize=function(S,B,W){Ie=S,Ge=B,Te=W,t.width=Math.floor(S*W),t.height=Math.floor(B*W),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(y===Jn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Me)},this.getViewport=function(S){return S.copy(qe)},this.setViewport=function(S,B,W,k){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,B,W,k),de.viewport(Me.copy(qe).multiplyScalar(Mi()).round())},this.getScissor=function(S){return S.copy(Ct)},this.setScissor=function(S,B,W,k){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,B,W,k),de.scissor(Ce.copy(Ct).multiplyScalar(Mi()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(S){de.setScissorTest(Wt=S)},this.setOpaqueSort=function(S){et=S},this.setTransparentSort=function(S){hn=S},this.getClearColor=function(S){return S.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,W=!0){let k=0;if(S){let V=!1;if(J!==null){let pe=J.texture.format;V=p.has(pe)}if(V){let pe=J.texture.type,Le=g.has(pe),me=Pe.getClearColor(),we=Pe.getClearAlpha(),ze=me.r,Ye=me.g,pt=me.b;Le?(_[0]=ze,_[1]=Ye,_[2]=pt,_[3]=we,O.clearBufferuiv(O.COLOR,0,_)):(A[0]=ze,A[1]=Ye,A[2]=pt,A[3]=we,O.clearBufferiv(O.COLOR,0,A))}else k|=O.COLOR_BUFFER_BIT}B&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),R!==null&&R.dispose(),Pe.dispose(),fe.dispose(),j.dispose(),Ke.dispose(),$e.dispose(),P.dispose(),te.dispose(),H.dispose(),ge.dispose(),ye.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",K0),ie.removeEventListener("sessionend",Q0),ir.stop()};function st(S){S.preventDefault(),vo("WebGLRenderer: Context Lost."),L=!0}function Ue(){vo("WebGLRenderer: Context Restored."),L=!1;let S=mn.autoReset,B=he.enabled,W=he.autoUpdate,k=he.needsUpdate,V=he.type;Xe(),mn.autoReset=S,he.enabled=B,he.autoUpdate=W,he.needsUpdate=k,he.type=V}function be(S){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function at(S){let B=S.target;B.removeEventListener("dispose",at),dn(B)}function dn(S){Ii(S),$e.remove(S)}function Ii(S){let B=$e.get(S).programs;B!==void 0&&(B.forEach(function(W){Q.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,W,k,V,pe){B===null&&(B=ai);let Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,me=ay(S,B,W,k,V);de.setMaterial(k,Le);let we=W.index,ze=1;if(k.wireframe===!0){if(we=H.getWireframeAttribute(W),we===void 0)return;ze=2}let Ye=W.drawRange,pt=W.attributes.position,Ne=Ye.start*ze,ht=(Ye.start+Ye.count)*ze;pe!==null&&(Ne=Math.max(Ne,pe.start*ze),ht=Math.min(ht,(pe.start+pe.count)*ze)),we!==null?(Ne=Math.max(Ne,0),ht=Math.min(ht,we.count)):pt!=null&&(Ne=Math.max(Ne,0),ht=Math.min(ht,pt.count));let nn=ht-Ne;if(nn<0||nn===1/0)return;ge.setup(V,k,me,W,we);let Bt,Nt=X;if(we!==null&&(Bt=M.get(we),Nt=ne,Nt.setIndex(Bt)),V.isMesh)k.wireframe===!0?(de.setLineWidth(k.wireframeLinewidth*Mi()),Nt.setMode(O.LINES)):Nt.setMode(O.TRIANGLES);else if(V.isLine){let Pn=k.linewidth;Pn===void 0&&(Pn=1),de.setLineWidth(Pn*Mi()),V.isLineSegments?Nt.setMode(O.LINES):V.isLineLoop?Nt.setMode(O.LINE_LOOP):Nt.setMode(O.LINE_STRIP)}else V.isPoints?Nt.setMode(O.POINTS):V.isSprite&&Nt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if($t.get("WEBGL_multi_draw"))Nt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Pn=V._multiDrawStarts,De=V._multiDrawCounts,zn=V._multiDrawCount,Tt=we?M.get(we).bytesPerElement:1,sr=$e.get(k).currentProgram.getUniforms();for(let In=0;In<zn;In++)sr.setValue(O,"_gl_DrawID",In),Nt.render(Pn[In]/Tt,De[In])}else if(V.isInstancedMesh)Nt.renderInstances(Ne,nn,V.count);else if(W.isInstancedBufferGeometry){let Pn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,Pn);Nt.renderInstances(Ne,nn,De)}else Nt.render(Ne,nn)};function J0(S,B,W,k){N!==null&&S.isNodeMaterial&&N.setObject(k,S),tn===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===xt&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,to(S,B,k),S.side=Vs,S.needsUpdate=!0,to(S,B,k),S.side=xt):to(S,B,k)}this.compile=function(S,B,W=null){W===null&&(W=S),N!==null&&N.renderStart(S,B,W),T=j.get(W),T.init(B),b.push(T),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),yi=this.localClippingEnabled,tn=Z.init(this.clippingPlanes,yi),tn===!0&&Z.setGlobalState(this.clippingPlanes,B),N!==null&&he.render(T.state.shadowsArray,W,B);let k=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pe=V.material;if(pe)if(Array.isArray(pe))for(let Le=0;Le<pe.length;Le++){let me=pe[Le];J0(me,W,B,V),k.add(me)}else J0(pe,W,B,V),k.add(pe)}),T=b.pop(),N!==null&&N.renderEnd(),k},this.compileAsync=function(S,B,W=null){let k=this.compile(S,B,W);return new Promise(V=>{function pe(){if(k.forEach(function(Le){let we=$e.get(Le).currentProgram;(we===void 0||we.isReady())&&k.delete(Le)}),k.size===0){V(S);return}setTimeout(pe,10)}$t.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Sd=null;function sy(S){Sd&&Sd(S)}function K0(){ir.stop()}function Q0(){ir.start()}let ir=new ax;ir.setAnimationLoop(sy),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(S){Sd=S,ie.setAnimationLoop(S),S===null?ir.stop():ir.start()},ie.addEventListener("sessionstart",K0),ie.addEventListener("sessionend",Q0),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(S,B);let W=ie.enabled===!0&&ie.isPresenting===!0,k=R!==null&&(J===null||W)&&R.begin(w,J);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,B,J),T=j.get(S,b.length),T.init(B),T.state.textureUnits=Ke.getTextureUnits(),b.push(T),qt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Tn.setFromArrayCamera(B):ft.setFromProjectionMatrix(qt,Ti,B.reversedDepth),yi=this.localClippingEnabled,tn=Z.init(this.clippingPlanes,yi),C=fe.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Le=w.xr.getDepthSensingMesh();Le!==null&&Ed(Le,B,-1/0,w.sortObjects)}Ed(S,B,0,w.sortObjects),C.finish(),N!==null&&N.updateLights(T.state.lightsArray),w.sortObjects===!0&&C.sort(et,hn),bi=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,bi&&Pe.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),tn===!0&&Z.beginShadows();let V=T.state.shadowsArray;if(he.render(V,S,B),tn===!0&&Z.endShadows(),(k&&R.hasRenderPass())===!1){let Le=C.opaque,me=C.transmissive;if(T.setupLights(),B.isArrayCamera){let we=B.cameras;if(me.length>0)for(let ze=0,Ye=we.length;ze<Ye;ze++){let pt=we[ze];tm(Le,me,S,pt)}bi&&Pe.render(S);for(let ze=0,Ye=we.length;ze<Ye;ze++){let pt=we[ze];em(C,S,pt,pt.viewport)}}else me.length>0&&tm(Le,me,S,B),bi&&Pe.render(S),em(C,S,B)}J!==null&&G===0&&(Ke.updateMultisampleRenderTarget(J),Ke.updateRenderTargetMipmap(J)),k&&R.end(w),S.isScene===!0&&S.onAfterRender(w,S,B),ge.resetDefaultState(),$=-1,ee=null,b.pop(),b.length>0?(T=b[b.length-1],Ke.setTextureUnits(T.state.textureUnits),tn===!0&&Z.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,N!==null&&N.renderEnd()};function Ed(S,B,W,k){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Le=B.isArrayCamera?Tn:ft;if(!S.frustumCulled||S.intersectsFrustum(Le)){k&&wn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(qt);let me=te.update(S),we=S.material;we.visible&&C.push(S,me,we,W,wn.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let Le=B.isArrayCamera?Tn:ft;if(!S.frustumCulled||S.intersectsFrustum(Le)){let me=te.update(S),we=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),wn.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),wn.copy(me.boundingSphere.center)),wn.applyMatrix4(S.matrixWorld).applyMatrix4(qt)),Array.isArray(we)){let ze=me.groups;for(let Ye=0,pt=ze.length;Ye<pt;Ye++){let Ne=ze[Ye],ht=we[Ne.materialIndex];ht&&ht.visible&&C.push(S,me,ht,W,wn.z,Ne,B)}}else we.visible&&C.push(S,me,we,W,wn.z,null,B)}}}let pe=S.children;for(let Le=0,me=pe.length;Le<me;Le++)Ed(pe[Le],B,W,k)}function em(S,B,W,k){let{opaque:V,transmissive:pe,transparent:Le}=S;T.setupLightsView(W),tn===!0&&Z.setGlobalState(w.clippingPlanes,W),k&&de.viewport(Me.copy(k)),V.length>0&&Bl(V,B,W),pe.length>0&&Bl(pe,B,W),Le.length>0&&Bl(Le,B,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function tm(S,B,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ne=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Gn(1,1,{generateMipmaps:!0,type:Ne?Hi:Jn,minFilter:yr,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let pe=T.state.transmissionRenderTarget[k.id],Le=k.viewport||Me;pe.setSize(Le.z*w.transmissionResolutionScale,Le.w*w.transmissionResolutionScale);let me=w.getRenderTarget(),we=w.getActiveCubeFace(),ze=w.getActiveMipmapLevel();w.setRenderTarget(pe),w.getClearColor(K),Ee=w.getClearAlpha(),Ee<1&&w.setClearColor(16777215,.5),w.clear(),bi&&Pe.render(W);let Ye=w.toneMapping;w.toneMapping=ns;let pt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),tn===!0&&Z.setGlobalState(w.clippingPlanes,k),Bl(S,W,k),Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ht=0,nn=B.length;ht<nn;ht++){let Bt=B[ht],{object:Nt,geometry:Pn,material:De,group:zn}=Bt;if(De.side===xt&&Nt.layers.test(k.layers)){let Tt=De.side;De.side=Rn,De.needsUpdate=!0,nm(Nt,W,k,Pn,De,zn),De.side=Tt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe))}w.setRenderTarget(me,we,ze),w.setClearColor(K,Ee),pt!==void 0&&(k.viewport=pt),w.toneMapping=Ye}function Bl(S,B,W){let k=B.isScene===!0?B.overrideMaterial:null;for(let V=0,pe=S.length;V<pe;V++){let Le=S[V],{object:me,geometry:we,group:ze}=Le,Ye=Le.material;Ye.allowOverride===!0&&k!==null&&(Ye=k),me.layers.test(W.layers)&&nm(me,B,W,we,Ye,ze)}}function nm(S,B,W,k,V,pe){N!==null&&V.isNodeMaterial&&N.setObject(S,V),S.onBeforeRender(w,B,W,k,V,pe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(w,B,W,k,S,pe),V.transparent===!0&&V.side===xt&&V.forceSinglePass===!1?(V.side=Rn,V.needsUpdate=!0,w.renderBufferDirect(W,B,k,V,S,pe),V.side=Vs,V.needsUpdate=!0,w.renderBufferDirect(W,B,k,V,S,pe),V.side=xt):w.renderBufferDirect(W,B,k,V,S,pe),S.onAfterRender(w,B,W,k,V,pe)}function im(S){let B=0;for(let W of S)W.texture!==null&&B++;return B}function to(S,B,W){B.isScene!==!0&&(B=ai);let k=$e.get(S),V=T.state.lights,pe=T.state.shadowsArray,Le=V.state.version,me=Q.getParameters(S,V.state,pe,B,W,T.state.lightProbeGridArray),we=Q.getProgramCacheKey(me),ze=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,k.fog=B.fog;let Ye=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=P.get(S.envMap||k.environment,Ye),k.envMapRotation=k.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",at),ze=new Map,k.programs=ze,k.programVariants=new Map);let pt=ze.get(we);if(pt!==void 0){if(k.currentProgram===pt&&k.lightsStateVersion===Le)return rm(S,me),pt}else me.uniforms=Q.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,W,me),S.onBeforeCompile(me,w),pt=Q.acquireProgram(me,we),ze.set(we,pt),k.uniforms=me.uniforms;let Ne=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=Z.uniform),rm(S,me),k.needsLights=ly(S),k.lightsStateVersion=Le,k.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.sunLights.value=V.state.sun,Ne.sunLightShadows.value=V.state.sunShadow,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.sunShadowMatrix.value=V.state.sunShadowMatrix,Ne.sunShadowCascade.value=V.state.sunShadowCascade,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=im(T.state.lightProbeGridArray),k.currentProgram=pt,k.uniformsList=null,pt}function ry(S,B,W,k,V){let pe=$e.get(S),Le=pe.currentProgram.id+","+k+","+V,me=pe.programVariants.get(Le);return me===void 0?(me=to(S,B,W),pe.programVariants.set(Le,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=k,pe.toneMapping=V),me}function sm(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Ta.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function rm(S,B){let W=$e.get(S);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function ay(S,B,W,k,V){B.isScene!==!0&&(B=ai),Ke.resetTextureUnits();let pe=B.fog,Le=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?B.environment:null,me=J===null?w.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:mt.workingColorSpace,we=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ze=P.get(k.envMap||Le,we),Ye=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pt=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ne=!!W.morphAttributes.position,ht=!!W.morphAttributes.normal,nn=!!W.morphAttributes.color,Bt=ns;k.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Bt=w.toneMapping);let Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Pn=Nt!==void 0?Nt.length:0,De=$e.get(k),zn=T.state.lights;if(tn===!0&&(yi===!0||S!==ee)){let Ft=S===ee&&k.id===$;Z.setState(k,S,Ft)}let Tt=!1,sr=!1;k.version===De.__version?De.needsLights&&De.lightsStateVersion!==zn.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==ze||k.fog===!0&&De.fog!==pe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==pt||De.morphTargets!==Ne||De.morphNormals!==ht||De.morphColors!==nn||De.morphTargetsCount!==Pn||De.numLightProbeGrids!==im(T.state.lightProbeGridArray)?Tt=!0:(De.outputColorSpace!==me||De.toneMapping!==Bt)&&(sr=!0):(Tt=!0,De.__version=k.version);let In=De.currentProgram;(Tt===!0||sr===!0)&&(In=sr===!0?ry(k,B,V,me,Bt):to(k,B,V),N&&k.isNodeMaterial&&N.onUpdateProgram(k,In,De));let Ol=!1,Ns=!1,rr=!1,bt=In.getUniforms(),En=De.uniforms;if(de.useProgram(In.program)&&(Ol=!0,Ns=!0,rr=!0),k.id!==$&&($=k.id,Ns=!0),Ol||ee!==S){de.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),bt.setValue(O,"projectionMatrix",S.projectionMatrix),bt.setValue(O,"viewMatrix",S.matrixWorldInverse);let gn=bt.map.cameraPosition;gn!==void 0&&gn.setValue(O,Pi.setFromMatrixPosition(S.matrixWorld)),Xt.logarithmicDepthBuffer&&bt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&bt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,Ns=!0,rr=!0)}if(De.needsLights&&(zn.state.sunShadowMap.length>0&&bt.setValue(O,"sunShadowMap",zn.state.sunShadowMap,Ke),zn.state.directionalShadowMap.length>0&&bt.setValue(O,"directionalShadowMap",zn.state.directionalShadowMap,Ke),zn.state.spotShadowMap.length>0&&bt.setValue(O,"spotShadowMap",zn.state.spotShadowMap,Ke),zn.state.pointShadowMap.length>0&&bt.setValue(O,"pointShadowMap",zn.state.pointShadowMap,Ke)),V.isSkinnedMesh){bt.setOptional(O,V,"bindMatrix"),bt.setOptional(O,V,"bindMatrixInverse");let Ft=V.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),bt.setValue(O,"boneTexture",Ft.boneTexture,Ke))}V.isBatchedMesh&&(bt.setOptional(O,V,"batchingTexture"),bt.setValue(O,"batchingTexture",V._matricesTexture,Ke),bt.setOptional(O,V,"batchingIdTexture"),bt.setValue(O,"batchingIdTexture",V._indirectTexture,Ke),bt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&bt.setValue(O,"batchingColorTexture",V._colorsTexture,Ke));let Li=W.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&D.update(V,W,In),(Ns||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,bt.setValue(O,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&B.environment!==null&&(En.envMapIntensity.value=B.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=BE()),Ns){if(bt.setValue(O,"toneMappingExposure",w.toneMappingExposure),De.needsLights&&oy(En,rr),pe&&k.fog===!0&&ue.refreshFogUniforms(En,pe),ue.refreshMaterialUniforms(En,k,Te,Ge,T.state.transmissionRenderTarget[S.id]),De.needsLights&&De.numLightProbeGrids>0){let Ft=E,gn=0;for(let Yi of T.state.lightProbeGridArray)Yi.texture!==null&&(Ft.textures[gn]=Yi.texture,Ft.min[gn]=Yi.boundingBox.min,Ft.max[gn]=Yi.boundingBox.max,Ft.resolution[gn]=Yi.resolution,Ft.intensity[gn]=Yi.intensity,gn++);for(let Yi in Ft)Ft[Yi].length=gn;En.probesSH.value=Ft.textures,En.probesMin.value=Ft.min,En.probesMax.value=Ft.max,En.probesResolution.value=Ft.resolution,En.probesIntensity.value=Ft.intensity}Ta.upload(O,sm(De),En,Ke)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ta.upload(O,sm(De),En,Ke),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&bt.setValue(O,"center",V.center),bt.setValue(O,"modelViewMatrix",V.modelViewMatrix),bt.setValue(O,"normalMatrix",V.normalMatrix),bt.setValue(O,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let Ft=k.uniformsGroups;for(let gn=0,Yi=Ft.length;gn<Yi;gn++){let om=Ft[gn];ye.update(om,In),ye.bind(om,In)}}return In}function oy(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function ly(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(S,B,W){let k=$e.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),$e.get(S.texture).__webglTexture=B,$e.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let W=$e.get(S);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,W=0){J=S,q=B,G=W;let k=null,V=!1,pe=!1;if(S){let me=$e.get(S);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,me.__webglFramebuffer),Me.copy(S.viewport),Ce.copy(S.scissor),dt=S.scissorTest,de.viewport(Me),de.scissor(Ce),de.setScissorTest(dt),$=-1;return}else if(me.__webglFramebuffer===void 0)Ke.setupRenderTarget(S);else if(me.__hasExternalTextures)Ke.rebindTextures(S,$e.get(S.texture).__webglTexture,$e.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ye=S.depthTexture;if(me.__boundDepthTexture!==Ye){if(Ye!==null&&$e.has(Ye)&&(S.width!==Ye.image.width||S.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(pe=!0);let ze=$e.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?k=ze[B][W]:k=ze[B],V=!0):S.samples>0&&Ke.useMultisampledRTT(S)===!1?k=$e.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[W]:k=ze,Me.copy(S.viewport),Ce.copy(S.scissor),dt=S.scissorTest}else Me.copy(qe).multiplyScalar(Te).round(),Ce.copy(Ct).multiplyScalar(Te).round(),dt=Wt;if(W!==0&&(k=U),de.bindFramebuffer(O.FRAMEBUFFER,k)&&de.drawBuffers(S,k),de.viewport(Me),de.scissor(Ce),de.setScissorTest(dt),V){let me=$e.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,me.__webglTexture,W)}else if(pe){let me=B;for(let we=0;we<S.textures.length;we++){let ze=$e.get(S.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,ze.__webglTexture,W,me)}}else if(S!==null&&W!==0){let me=$e.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,W)}$=-1};function am(S){let B=$e.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=Xt.textureFormatReadable(S.format),B.__typeReadable=Xt.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,W,k,V,pe,Le,me=0){if(!(S&&S.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=$e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we){let ze=de.getBoundFramebuffer(O.READ_FRAMEBUFFER);de.bindFramebuffer(O.READ_FRAMEBUFFER,we);try{let Ye=S.textures[me],pt=Ye.format,Ne=Ye.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me);let ht=am(Ye);if(ht.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-k&&W>=0&&W<=S.height-V&&O.readPixels(B,W,k,V,ae.convert(pt),ae.convert(Ne),pe)}finally{de.bindFramebuffer(O.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,B,W,k,V,pe,Le,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=$e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we)if(B>=0&&B<=S.width-k&&W>=0&&W<=S.height-V){let ze=de.getBoundFramebuffer(O.READ_FRAMEBUFFER);de.bindFramebuffer(O.READ_FRAMEBUFFER,we);let Ye=S.textures[me],pt=Ye.format,Ne=Ye.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me);let ht=am(Ye);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,nn),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(B,W,k,V,ae.convert(pt),ae.convert(Ne),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(O.READ_FRAMEBUFFER,ze);let Bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ig(O,Bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,nn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(nn),O.deleteSync(Bt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,W=0){let k=Math.pow(2,-W),V=Math.floor(S.image.width*k),pe=Math.floor(S.image.height*k),Le=B!==null?B.x:0,me=B!==null?B.y:0;Ke.setTexture2D(S,0),de.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Le,me,V,pe),de.unbindTexture()},this.copyTextureToTexture=function(S,B,W=null,k=null,V=0,pe=0){let Le,me,we,ze,Ye,pt,Ne,ht,nn,Bt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(W!==null)Le=W.max.x-W.min.x,me=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,Ye=W.min.y,pt=W.isBox3?W.min.z:0;else{let bt=Math.pow(2,-V);Le=Math.floor(S.width*bt),me=Math.floor(S.height*bt),S.isDataArrayTexture?we=Bt.depth:S.isData3DTexture?we=Math.floor(Bt.depth*bt):we=1,ze=0,Ye=0,pt=0}k!==null?(Ne=k.x,ht=k.y,nn=k.z):(Ne=0,ht=0,nn=0);let Nt=ae.convert(B.format),Pn=ae.convert(B.type),De;B.isData3DTexture?(Ke.setTexture3D(B,0),De=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ke.setTexture2DArray(B,0),De=O.TEXTURE_2D_ARRAY):(Ke.setTexture2D(B,0),De=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let zn=de.getParameter(O.UNPACK_ROW_LENGTH),Tt=de.getParameter(O.UNPACK_IMAGE_HEIGHT),sr=de.getParameter(O.UNPACK_SKIP_PIXELS),In=de.getParameter(O.UNPACK_SKIP_ROWS),Ol=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,Bt.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Bt.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,ze),de.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),de.pixelStorei(O.UNPACK_SKIP_IMAGES,pt);let Ns=S.isDataArrayTexture||S.isData3DTexture,rr=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let bt=$e.get(S),En=$e.get(B),Li=$e.get(bt.__renderTarget),Ft=$e.get(En.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Li.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let gn=0;gn<we;gn++)Ns&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(S).__webglTexture,V,pt+gn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(B).__webglTexture,pe,nn+gn)),O.blitFramebuffer(ze,Ye,ze+Le,Ye+me,Ne,ht,Ne+Le,ht+me,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||$e.has(S)){let bt=$e.get(S),En=$e.get(B);de.bindFramebuffer(O.READ_FRAMEBUFFER,F),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Li=0;Li<we;Li++)Ns?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.__webglTexture,V,pt+Li):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bt.__webglTexture,V),rr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,En.__webglTexture,pe,nn+Li):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,En.__webglTexture,pe),V!==0?O.blitFramebuffer(ze,Ye,ze+Le,Ye+me,Ne,ht,Ne+Le,ht+me,O.COLOR_BUFFER_BIT,O.NEAREST):rr?O.copyTexSubImage3D(De,pe,Ne,ht,nn+Li,ze,Ye,Le,me):O.copyTexSubImage2D(De,pe,Ne,ht,ze,Ye,Le,me);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else rr?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(De,pe,Ne,ht,nn,Le,me,we,Nt,Pn,Bt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(De,pe,Ne,ht,nn,Bt.width,Bt.height,we,Nt,Bt.data):O.texSubImage3D(De,pe,Ne,ht,nn,Le,me,we,Nt,Pn,Bt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Ne,ht,Le,me,Nt,Pn,Bt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Ne,ht,Bt.width,Bt.height,Nt,Bt.data):O.texSubImage2D(O.TEXTURE_2D,pe,Ne,ht,Le,me,Nt,Pn,Bt);de.pixelStorei(O.UNPACK_ROW_LENGTH,zn),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt),de.pixelStorei(O.UNPACK_SKIP_PIXELS,sr),de.pixelStorei(O.UNPACK_SKIP_ROWS,In),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Ol),pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(De),de.unbindTexture()},this.initRenderTarget=function(S){$e.get(S).__webglFramebuffer===void 0&&Ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ke.setTextureCube(S,0):S.isData3DTexture?Ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ke.setTexture2DArray(S,0):Ke.setTexture2D(S,0),de.unbindTexture()},this.resetState=function(){q=0,G=0,J=null,de.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var ju={};async function xx(n){try{let[e,t]=await Promise.all([fetch(`assets/models/${n}.json`).then(f=>{if(!f.ok)throw 0;return f.json()}),fetch(`assets/models/${n}.bin`).then(f=>f.arrayBuffer())]),i=e.verts,s=0,r=(f,m)=>{let v=new f(t,s,m);return s+=m*f.BYTES_PER_ELEMENT,v},a=r(Float32Array,i*3),o=r(Float32Array,i*3),l=r(Uint8Array,i*4),c=r(Uint8Array,i*4),u=r(Uint8Array,i*4),h=r(Uint16Array,e.tris*3);ju[n]={info:e,col:l,n:i,position:new kt(a,3),normal:new kt(o,3),skinIndex:new kt(c,4),skinWeight:new kt(u,4,!0),index:new kt(h,1)}}catch{}}var Jo=n=>!!ju[n],vx=new Be({vertexColors:!0,roughness:.78});vx.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      if (m != 5) diffuseColor.rgb = mix(diffuseColor.rgb, vCol2, k); }`)};var OE=new sn(.24,.24,1.75,8).translate(0,.88,0),FE=new wi({visible:!1}),Yu=new Set,Xu=new Ae,Ze=(n,e,t,i,s,r,a,o,l,c=[1,1],u={})=>({nom:n,sexe:e,profil:t,peau:i,hair:s,cheveux:r,haut:a,bas:o,pieds:l,taille:c,...u}),zE=[Ze("M. Kouadio","homme","boss",5912353,"ras",1709588,["chemise",15921902,6,10335448],["jean",2303535,0],[2759186,0],[1.16,1]),Ze("M. Traor\xE9","homme","boss",4532762,"ras",7170662,["chemise",9418720,0],["jean",3817290,0],[1380623,0],[1.12,1.03]),Ze("Mme K\xE9\xEFta","femme","boss",7226665,"chignon",1183244,["tshirt",16051680,0],["jean",1908518,0],[11741754,0],[1.08,1.04]),Ze("Junior","homme","late",8213299,"locks",1774352,["tshirt",1052692,4,15319114],["jean",2765895,5,9347780],[16053492,7,16777215]),Ze("Steph","homme","late",7226665,"casquette",12001067,["tshirt",16185078,4,12001067],["jean",1513501,0],[12001067,7,16777215],[.97,1.03]),Ze("Oc\xE9ane","femme","late",8804666,"lisse",1380366,["tshirt",15968192,4,16777215],["jean",8363206,5,13228271],[16777215,7,15968192]),Ze("Fabrice","homme","coule",4860954,"afro",1380366,["tshirt",9209207,0],["bermuda",6117962,0],[5917244,0],[.92,1.01]),Ze("Zoumana","homme","coule",4138518,"ras",1051658,["tshirt",8011832,1,11049354],["jean",7042182,5,11121344],[3814703,0],[.93,.98]),Ze("Yann","homme","normal",5978146,"degrade",1182987,["tshirt",15759898,2,1284693],["bermuda",16119285,0],[2039588,7,16777215]),Ze("Ars\xE8ne","homme","normal",6963752,"degrade",1182987,["tshirt",2050698,1,15921906],["jean",3428476,5,8363206],[15263976,7,16777215]),Ze("Ladji","homme","normal",4532762,"casquette",1447967,["tshirt",3116899,0],["bermuda",2764086,0],[2050698,7,16777215],[1.03,.97]),Ze("Aya","femme","normal",5978146,"nattes",1839631,["tshirt",15910205,0],["jean",3824268,5,9416924],[16777215,7,16777215]),Ze("Fatim","femme","normal",8015922,"foulard",2060152,["tshirt",15328474,0],["jean",2303535,0],[2060152,7,16777215]),Ze("Mariam","femme","normal",4860954,"afro",1708302,["tshirt",8142752,1,15787766],["jean",6061488,5,11847910],[16110140,7,16777215]),Ze("Gr\xE2ce","femme","coule",5978146,"chignon",1380366,["tshirt",10134394,0],["jean",7042182,5,11121344],[6969932,0],[.95,.98]),Ze("Tantie Akissi","femme","normal",4860954,"foulard",13789470,["tshirt",13789470,3,1716078],["pagne",13789470,3,1716078],[3810328,0],[1.14,1]),Ze("Isma\xEBl","homme","normal",15318946,"degrade",14267756,["tshirt",3108784,4,16777215],["jean",2765895,5,9347780],[16777215,7,16777215]),Ze("Salom\xE9","femme","late",15582890,"nattes",14728564,["tshirt",2062954,0],["jean",15789282,0],[15319114,7,16777215]),Ze("In\xE8s","femme","late",12090706,"lisse",3809042,["tshirt",1118484,0],["jean",6061488,5,12899564],[16777215,7,14707338],[.97,1.03]),Ze("Nadia","femme","normal",12618336,"chignon",2364429,["tshirt",15261940,0],["pagne",8007562,3,15910205],[12092939,0],[.98,1.02]),Ze("Kadi","femme","boss",6962982,"lisse",920330,["tshirt",13111342,0],["pagne",13111342,3,16175978],[13938487,0],[.98,1.05]),Ze("Tantie Rose","femme","normal",5978146,"chignon",1380366,["tshirt",2062938,3,16116160],["pagne",2062938,3,16116160],[3810328,0],[1.08,1],{rond:1.32}),Ze("Mama Bintou","femme","boss",8015152,"foulard",14263584,["tshirt",2768778,3,15910205],["pagne",2768778,3,15910205],[2759186,0],[1.1,.98],{rond:1.42}),Ze("Bijou","femme","normal",11039050,"afro",2758160,["tshirt",15895216,0],["jean",2042436,5,7310008],[16777215,7,16777215],[1.05,1],{rond:1.26}),Ze("Tonton Bl\xE9","homme","normal",4860954,"ras",5591114,["chemise",15910205,6,11879722],["jean",2764086,0],[2759186,0],[1.08,.98],{rond:1.34}),Ze("Kelly","femme","late",9066038,"lisse",1182987,["tshirt",16184300,0],["pagne",1006154,0],[13938487,0],[.96,1.05],{allure:"mannequin"}),Ze("Assetou","femme","normal",4006933,"nattes",985866,["tshirt",15229482,0],["pagne",15918792,3,11876127],[8014364,0],[.96,1.04],{allure:"mannequin"}),Ze("Ma\xEBva","femme","late",11104575,"afro",2889488,["tshirt",1711138,0],["jean",14275784,0],[12726074,0],[.97,1.04],{allure:"mannequin"}),Ze("C\xE9dric","homme","late",4860954,"degrade",920330,["chemise",1316637,0],["jean",13616818,0],[5911580,0],[1.04,1.04]),Ze("Didier","homme","normal",4138518,"ras",920330,["chemise",16052714,0],["jean",2568778,5,7308974],[9067058,0],[1.05,1.05],{allure:"late"}),Ze("Lo\xEFc","homme","late",10118208,"locks",2758416,["chemise",8362630,0],["bermuda",15130574,0],[16053492,7,16777215],[1,1.05]),Ze("Prisca","femme","normal",7226665,"chignon",1183244,["tshirt",14542574,0],["jean",1844272,0],[1380623,0],[.97,1.02],{allure:"presse"}),Ze("Hamed","homme","normal",5912353,"degrade",1182987,["chemise",13096934,6,6258598],["jean",2040876,0],[1380623,0],[.98,1],{allure:"presse"}),Ze("Le Vieux Sory","homme","normal",4138518,"ras",12170411,["chemise",15327951,0],["jean",9141602,0],[5917242,0],[.98,.95],{allure:"vieux"}),Ze("Wilfried","homme","normal",6963752,"degrade",1182987,["tshirt",4869975,0],["jean",3820131,5,9414344],[16053492,7,16777215],[.96,1],{allure:"tel"})],_x=Ze("Gina la Gourmande","femme","late",10118208,"lisse",3806992,["tshirt",14892634,0],["jean",15921126,0],[16777215,7,14892634],[.97,1.05],{allure:"mannequin"}),qn={apprenti:Ze("Apprenti","homme","",4860954,"degrade",1182987,["tshirt",14168874,0],["bermuda",2764086,0],[2039588,7,16777215],[.94,.97],{tablier:[15327954,8,8014364]}),salle:Ze("Aide","homme","",5978146,"degrade",1182987,["tshirt",2062922,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{tablier:[2109518,0]}),plonge:Ze("Plongeuse","femme","",4860954,"foulard",2781120,["tshirt",15910205,0],["pagne",2781120,3,16777215],[3810328,0],[1.06,1]),chercheur:Ze("Chercheur","homme","",5978146,"ras",1051658,["tshirt",2779786,0],["jean",3820131,5,9414344],[3814703,0]),pousseur:Ze("Pousseur","homme","",4138518,"casquette",2775706,["tshirt",14715434,0],["bermuda",4868674,0],[3814703,0],[1.05,1]),motard:Ze("Motard","homme","",5978146,"casquette",1579036,["tshirt",15921906,0],["jean",2303535,0],[2763306,7,16777215]),livreur:Ze("Livreur","homme","",4860954,"casquette",3112262,["tshirt",3112262,0],["jean",2303535,0],[2039588,7,16777215],[.97,1],{allure:"presse"}),ambulante:Ze("Ambulante","femme","",4532762,"foulard",14721072,["tshirt",3832496,0],["pagne",14721072,3,6955032],[3810328,0],[.98,1.02],{allure:"tete"}),chauffeur:Ze("Chauffeur","homme","",4138518,"casquette",1447967,["chemise",15330543,0],["jean",1447967,0],[1052688,0],[1.02,1]),coach:Ze("Le Vieux Issa","homme","",4860954,"ras",13223098,["chemise",4157272,0],["jean",3817286,0],[3810328,0],[1.04,1],{allure:"vieux"}),vendeuse:Ze("Vendeuse","femme","",5978146,"foulard",12726106,["tshirt",16117730,0],["pagne",2062938,3,15910205],[3810328,0],[1.08,1])},Kf={normal:{v:1.25,pas:.45,cad:8,han:.05,ep:.05,bras:.55,pli:.02,saut:.018},boss:{v:1,pas:.4,cad:6.4,han:.03,ep:.1,bras:.42,pli:-.09,saut:.012,tete:-.1,ecart:.05},late:{v:1.12,pas:.44,cad:6.8,han:.06,ep:.16,bras:.75,pli:-.03,saut:.045,boite:.09,tete:-.06},mannequin:{v:1.18,pas:.47,cad:7.2,han:.15,ep:.09,bras:.48,pli:-.06,saut:.015,tete:-.08,croise:.07},coule:{v:.95,pas:.27,cad:6.6,han:.03,ep:.04,bras:.25,pli:.17,saut:.006,tete:.17},ronde:{v:.98,pas:.3,cad:6.8,han:.13,ep:.12,bras:.4,pli:-.02,saut:.012,ecart:.09,bras2:.16},presse:{v:1.75,pas:.55,cad:10.5,han:.05,ep:.07,bras:.95,pli:.09,saut:.026},vieux:{v:.8,pas:.25,cad:5.8,han:.03,ep:.03,bras:.18,pli:.24,saut:.006,tete:.1},tel:{v:1,pas:.36,cad:7,han:.05,ep:.04,bras:.5,pli:.05,saut:.014,tete:.32,main:"tel"},tete:{v:.92,pas:.33,cad:6.8,han:.14,ep:.02,bras:.35,pli:-.05,saut:.004,tete:-.02,main:"bassine"}},HE=n=>Kf[n?.allure||(n?.rond?"ronde":{boss:"boss",late:n?.sexe==="femme"?"mannequin":"late",coule:"coule"}[n?.profil])||"normal"],kE=n=>{for(let e of Yu)if(e.who===n&&e.off===0)return!0;return!1};function Xs(n=()=>!0){let e=zE.filter(s=>Jo(s.sexe)&&n(s)),t=e.filter(s=>!kE(s)),i=t.length?t:e;return i[Math.floor(Math.random()*i.length)]}var Jf=new Map;function GE(n){if(Jf.has(n))return Jf.get(n);let e=ju[n.sexe],t=new Set(["corps",n.haut[0],n.bas[0],"baskets",n.hair]);n.bas[0]==="bermuda"&&t.add("mollets"),n.tablier&&t.add("tablier");let i=new Int32Array(e.n).fill(-1),s=[],r=[];for(let E of e.info.parts)if(t.has(E.name))for(let C=E.start;C<E.start+E.count;C++){let T=e.index.array[C];i[T]<0&&(i[T]=s.length,s.push(T)),r.push(i[T])}let a=E=>(Xu.set(E),[Xu.r,Xu.g,Xu.b]),o=[n.peau,n.haut[1],n.bas[1],n.pieds[0],n.cheveux,15723236,n.cheveux,n.tablier?.[0]||0].map(a),l=[0,n.haut[2]||0,n.bas[2]||0,n.pieds[1]||0,0,0,0,n.tablier?.[1]||0],c=[0,n.haut[3]||0,n.bas[3]||0,n.pieds[2]||0,0,0,0,n.tablier?.[2]||0].map(a),u=s.length,h=new Float32Array(u*3),f=new Float32Array(u*3),m=new Uint16Array(u*3),v=new Uint16Array(u*3),y=new Float32Array(u),p=new Uint8Array(u*4),g=new Uint8Array(u*4);s.forEach((E,C)=>{let T=e.col[E*4+3];y[C]=l[T];let x=e.position.array[E*3+1],b=T===0&&Math.abs(e.position.array[E*3])<.21&&x>.6&&x<(n.sexe==="homme"?1.36:1.2)?.02:T===2&&x>(n.sexe==="homme"?.9:.86)?.022:0;for(let R=0;R<3;R++)h[C*3+R]=e.position.array[E*3+R]-e.normal.array[E*3+R]*b,f[C*3+R]=e.normal.array[E*3+R],m[C*3+R]=o[T][R]*(e.col[E*4+R]/255)*65535,v[C*3+R]=c[T][R]*65535;for(let R=0;R<4;R++)p[C*4+R]=e.skinIndex.array[E*4+R],g[C*4+R]=e.skinWeight.array[E*4+R]});let _=new Jt,A=(E,C,T,x)=>_.setAttribute(E,new kt(C,T,x));return A("position",h,3),A("normal",f,3),A("color",m,3,!0),A("col2",v,3,!0),A("pat",y,1),A("skinIndex",p,4),A("skinWeight",g,4,!0),_.setIndex(r),Jf.set(n,_),_}function yx(n){let e=ju[n.sexe],t=new ke,i=new Eo(GE(n),vx),s={},r=e.info.bones.map(y=>{let p=new fa;return p.name=y.name,s[y.name]=p,p});e.info.bones.forEach((y,p)=>{let g=y.parent>=0?e.info.bones[y.parent].pos:[0,0,0];r[p].position.set(y.pos[0]-g[0],y.pos[1]-g[1],y.pos[2]-g[2]),(y.parent>=0?r[y.parent]:i).add(r[p])}),i.updateMatrixWorld(!0),i.bind(new To(r)),i.castShadow=!0,i.raycast=()=>{},i.boundingSphere=new Vn(new I(0,.9,0),1.3);let a=new wt,o=new wt,l=new wt,c=new wt;t.add(a,o,i,l,c,new se(OE,FE));let[u,h]=n.taille;i.scale.set(u,h*(n.sexe==="femme"?1.05:1),u);let f=n.rond||1,m=(n.sexe==="femme"?.88:.95)/Math.sqrt(u);if(f>1){let y=1+(f-1)*1;s.pelvis.scale.set(y,1,y*1.03);for(let p of["L","R"])s["arm."+p].scale.set(1.12/y,1,1.12/y),s["thigh."+p].scale.set((1+(f-1)*.75)/y,1,(1+(f-1)*.75)/y)}s.head.scale.set(m*Math.min(1.08,f)/f,m,m*Math.min(1.08,f)/(f*1.03)),t.userData.legs=[a,o];let v={g:t,mesh:i,B:s,who:n,legR:a,legL:o,armR:l,armL:c,A:HE(n),t:Math.random()*10,sit:0,off:0};return t.userData.char=v,t.userData.who=n,Yu.add(v),bx(v,0),t}var ki=(n,e,t)=>n+(e-n)*t,VE=new Be({color:1316378,roughness:.2,emissive:10470632,emissiveIntensity:0});function WE(n){if(n.tel)return n.tel;let e=new se(new ot(.072,.145,.01),VE);return e.position.set(-.03,-.3,.06),e.rotation.x=.5,n.B["fore.R"].add(e),n.tel=e}function bx(n,e){let{B:t}=n,i=n.A,s=n.g.userData;n.t+=e,n.sit=ki(n.sit,n.g.position.y<-.2||s.sit?1:0,e?Math.min(1,e*8):1);let r=n.legR.rotation.x,a=n.marche=ki(n.marche||0,Math.min(1,(Math.abs(r)+Math.abs(n.legL.rotation.x))/.25),e?Math.min(1,e*7):1)*(1-n.sit),o=i.pas?Math.max(-1,Math.min(1,r/i.pas)):0,l=n.han=ki(n.han||0,o,e?Math.min(1,e*14):1);n.idle=(n.idle||Math.random()*6)+e;let c=(1-a)*(1-n.sit),u=Math.sin(n.idle*.45+n.g.id)*c;(n.geste||0)<=0&&e&&c>.8&&!n.armR.rotation.x&&Math.random()<e*.09&&(n.geste=2.6+Math.random()*3,n.type=i.main==="tel"?"tel":["tel","hanche","nuque","hanche"][Math.floor(Math.random()*4)]),n.geste>0&&(n.geste-=e),a>.3&&i.main!=="tel"&&(n.geste=0);let h=n.tenir=ki(n.tenir||0,n.geste>.3&&!n.armR.rotation.x?1:0,e?Math.min(1,e*5):1),f=n.type==="tel"&&h>.4||i.main==="tel"&&!n.armR.rotation.x&&n.sit<.5;f?WE(n).visible=!0:n.tel&&(n.tel.visible=!1);for(let[_,A,E,C]of[["R",n.legR,n.armR,1],["L",n.legL,n.armL,-1]]){let T=A.rotation.x*(1-n.sit);t["thigh."+_].rotation.x=ki(T,-1.45,n.sit),t["thigh."+_].rotation.z=((i.ecart||0)*-C+(i.croise||0)*C*a)*(1-n.sit)-u*.05,t["shin."+_].rotation.x=ki(Math.max(0,T)*.9+Math.abs(T)*.25+Math.max(0,u*-C)*.22,1.45,n.sit);let x=E.rotation.x,b=-.18,R=0,w=.27+(i.bras2||0);if(Math.abs(x)>2)x=x-Math.PI-2.75,b=-.25,w=.12;else if(x!==0)b=s.coude??-1.35-x*.4;else if(x=-T*i.bras,b=-.18-a*.16,n.sit>.5&&(x=-.45,b=-.9),i.main==="bassine"&&_==="L")x=-2.75,b=-.55,w=.1;else if(_==="R"&&i.main==="tel"&&n.sit<.5)x=-.62,b=-1.45;else if(_==="R"&&h>.01){let L=n.type==="tel"?[-.62,-1.45,.22]:n.type==="nuque"?[-2.5,-1.5,.05]:[.28,-1.15,.62];x=ki(x,L[0],h),b=ki(b,L[1],h),w=ki(w,L[2],h)}t["arm."+_].rotation.set(x,R,C*w),t["fore."+_].rotation.x=b}let m=n.rit=Math.max(0,(n.rit||0)-e),v=s.parle>0?(s.parle-=e,1):0;t.pelvis&&(n.py??=t.pelvis.position.y,t.pelvis.position.y=n.py+(Math.abs(l)*-i.saut+i.saut*.5)*a,t.pelvis.rotation.set(0,-l*.12*a,l*i.han*a+u*.05+(i.boite||0)*Math.max(0,l)*a)),t.spine.rotation.set(.02+i.pli*(1-n.sit)+Math.sin(n.t*1.6)*.012+n.sit*.12+(m>0?Math.abs(Math.sin(n.t*13))*.09:0)+(n.pli=ki(n.pli||0,n.armR.rotation.x&&s.penche||0,e?Math.min(1,e*6):1)),l*i.ep*a*1.4,-l*i.han*a*1.25-u*.04);let y=f?.34:0,p=s.regarde,g=Math.sin(n.t*.43)*.22*(1-y*2);if(p){let _=Math.atan2(p.x-n.g.position.x,p.z-n.g.position.z)-n.g.rotation.y;_=Math.atan2(Math.sin(_),Math.cos(_)),g=Math.max(-.95,Math.min(.95,_))}n.ry=ki(n.ry||0,g,e?Math.min(1,e*5):1),t.head.rotation.set((i.tete||0)*(1-n.sit)-i.pli*.6+Math.sin(n.t*.7)*.05+y+(v?Math.sin(n.t*9)*.05:0)-(m>0?.18:0),n.ry,v?Math.sin(n.t*5)*.05:0)}var Zu=(n,e=1.8)=>{let t=n?.userData.char;t&&(t.rit=e)};function Mx(n,e){for(let t of Yu){let i=t.g;for(;i.parent;)i=i.parent;if(i!==e){t.off+=n,t.off>5&&(t.mesh.skeleton.dispose(),Yu.delete(t));continue}t.off=0,bx(t,n)}}var Ko={},Sx=new Set;async function tp(n,e=!1){try{let[t,i]=await Promise.all([fetch(`assets/models/${n}.json`).then(o=>{if(!o.ok)throw 0;return o.json()}),fetch(`assets/models/${n}.bin`).then(o=>o.arrayBuffer())]),s=new Float32Array(i,0,t.verts*3),r=new Int8Array(i,t.verts*12,t.verts*4),a=new Uint16Array(i,t.verts*16,t.idx);if(e)for(let o of t.parts)Sx.add(o.model),Ko[o.model]=[];for(let o of t.parts){if(!e&&Sx.has(o.model))continue;let l=new Jt;l.setAttribute("position",new kt(s.slice(o.v0*3,(o.v0+o.vn)*3),3)),l.setAttribute("normal",new kt(r.slice(o.v0*4,(o.v0+o.vn)*4),4,!0)),l.setIndex(new kt(a.slice(o.start,o.start+o.count),1)),(Ko[o.model]||=[]).push({piece:o.piece,geo:l})}}catch{}}var Et=n=>!!Ko[n],as=(n,e)=>Ko[n]?.find(t=>!e||t.piece===e)?.geo;function Ra(n,e,t=!0){let i=new ke;for(let s of Ko[n]){let r=new se(s.geo,e[s.piece]||e.default);r.castShadow=t,r.receiveShadow=t,i.add(r)}return i}var qE=`float hh(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float nn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`;function Re(n,e,t){let i=new Be(n);return i.onBeforeCompile=s=>{t&&Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; float rugo = 1.0;
${t?Object.keys(t).map(r=>`uniform float ${r};`).join(" "):""}
${qE}`).replace("#include <color_fragment>",`#include <color_fragment>
{ ${e} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rugo, 0.05, 1.0);`)},i.customProgramCacheKey=()=>e,i}var Qo=n=>Re({color:n,roughness:.9,side:xt},`
  float a = nn(vB*7.0), b = nn(vB*19.0); diffuseColor.rgb *= 0.55 + 0.55*a + 0.35*step(0.55,b);
  float bord = abs(dot(normalize(vNormal), normalize(vViewPosition))); if (bord < 0.42 && nn(vB*11.0) > 0.25 + bord*1.6) discard;`),Ex=Re({color:7033144,roughness:1},"diffuseColor.rgb *= 0.65 + 0.6*nn(vB*vec3(22.0,5.0,22.0));"),Ju=Re({color:16777215,roughness:.6},"float r = length(vB.xy); diffuseColor.rgb = r > 0.21 ? vec3(0.018) : mix(vec3(0.05), vec3(0.62), step(0.055, abs(vB.z)));"),$E=new Be({color:1054749,roughness:.08,metalness:.4}),np={value:0},XE=Re({color:16777215,roughness:.2},"diffuseColor.rgb = vB.x > 0.0 ? vec3(0.95,0.95,0.88) : vec3(0.55,0.02,0.02); totalEmissiveRadiance += diffuseColor.rgb * uNuit * 2.2;",{uNuit:np}),Qf=new Map;function YE(n,e){let t=`${n}-${e}`;if(!Qf.has(t)){let i=new Ae(e||0);Qf.set(t,Re({color:n,roughness:.32,metalness:.15},`if (vB.y < 0.36) diffuseColor.rgb = vec3(0.03);${e?` else if (abs(vB.y-1.06) < 0.13) diffuseColor.rgb = vec3(${i.r.toFixed(3)},${i.g.toFixed(3)},${i.b.toFixed(3)});`:""}`))}return Qf.get(t)}var jE={Citadine:[-1.18,1.2,.72,.32],SUV:[-1.42,1.45,.81,.39],Gbaka:[-1.65,1.75,.78,.36]};function el(n,e,t){let i=Ra(n,{caisse:YE(e,t),verre:$E,phares:XE}),[s,r,a,o]=jE[n],l=as("Roue");i.userData.roues=[];for(let c of[s,r])for(let u of[1,-1]){let h=new se(l,Ju);h.scale.setScalar(o/.32),h.position.set(c,o,a*u),i.add(h),i.userData.roues.push(h)}return i}function Tx(n){let e=Ra("Moto",{caisse:Re({color:n,roughness:.4,metalness:.2},"if (vB.x < 0.02 && vB.y > 0.76) diffuseColor.rgb = vec3(0.02); else if (vB.y < 0.55 || vB.x > 0.42) diffuseColor.rgb = vec3(0.07);")});e.userData.roues=[];for(let t of[-.62,.68]){let i=new se(as("Roue"),Ju);i.scale.set(.95,.95,.42),i.position.set(t,.3,0),i.castShadow=!0,e.add(i),e.userData.roues.push(i)}return e}var ep=new Map;function je(n,e,t,i){let s=as(e);if(!s)return n;if(!t){n.geometry.computeBoundingBox();let a=n.geometry.boundingBox;t=[a.max.x-a.min.x,a.max.y-a.min.y,a.max.z-a.min.z,a.min.y]}let r=e+t.map(a=>a.toFixed(3)).join();if(!ep.has(r)){s.computeBoundingBox();let a=s.boundingBox,o=s.clone(),l=a.getSize(new I),c=a.getCenter(new I);o.translate(-c.x,-a.min.y,-c.z).scale(t[0]/l.x,t[1]/l.y,t[2]/l.z).translate(0,t[3],0),ep.set(r,o)}return n.geometry=ep.get(r),i&&(n.material=i),n}var Qn=Re({color:10119738,roughness:.85},"float g = nn(vec3(vB.x*3.0, vB.y*30.0, vB.z*45.0)); diffuseColor.rgb *= 0.62 + 0.55*g; diffuseColor.rgb *= 0.85 + 0.3*nn(vec3(1.0, floor(vB.z*7.15), 3.0));"),$R=Re({color:16777215,roughness:.55},"float a = nn(vB*55.0), b = nn(vB*160.0); diffuseColor.rgb = mix(vec3(0.20,0.07,0.02), vec3(0.56,0.25,0.06), smoothstep(0.25,0.75,a*0.7+b*0.4)); if (vB.z < -0.030) diffuseColor.rgb *= 0.35;"),wx=Re({color:9277588,roughness:.35,metalness:.75},"diffuseColor.rgb *= mix(0.12, 1.0, smoothstep(-0.10, 0.06, vB.y + 0.05*nn(vB*14.0)));"),tl=Re({color:15852472,roughness:1},"float a = nn(vB*150.0); diffuseColor.rgb *= 0.78 + 0.32*a;"),ip=Re({color:15776030,roughness:.45},"if (vB.y > 0.165 && vB.x > 0.03) diffuseColor.rgb = vec3(0.6,0.04,0.03);");var sp={value:0},Cx=n=>new Be({color:16777215,transparent:!0,opacity:.24,roughness:.1,depthWrite:!1,...n}),ZE=Cx(),rp=Re({color:16777215,roughness:.5},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.028,0.016,0.010), vec3(0.17,0.065,0.022), smoothstep(0.45,0.85,a*0.7+b*0.4));
  vec3 chair = mix(vec3(0.24,0.085,0.022), vec3(0.62,0.30,0.095), smoothstep(0.2,0.8,a*0.55+b*0.5)); chair *= 0.75 + 0.25*sin(r*420.0);
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r));`),Tr=Re({color:16777215,roughness:.25,metalness:.1},`float a = nn(vB*40.0), r = length(vB.yz);
  vec3 peau = mix(vec3(0.62,0.67,0.70), vec3(0.055,0.09,0.15), smoothstep(-0.02,0.02,vB.y+0.01*a));
  vec3 chair = mix(vec3(0.30,0.035,0.035), vec3(0.55,0.12,0.10), a); 
  diffuseColor.rgb = mix(peau, chair, smoothstep(0.050,0.057,abs(vB.x)) * smoothstep(0.050,0.044,r));`),Px=(n,e)=>Re({color:16777215,roughness:.6},`float an = atan(vB.z, vB.x)*0.16; vec2 q = vec2(an + vB.y, an - vB.y) * 62.0; vec2 l = abs(fract(q)-0.5);
  ${n} float haut = smoothstep(0.30, 0.36, vB.y + 0.2);
  diffuseColor.rgb = mix(c, vec3(0.045,0.012,0.008), haut*0.75);
  if (max(l.x,l.y) > 0.38) diffuseColor.rgb = ${e};`),JE=Px("float a = nn(vB*26.0), b = nn(vec3(vB.x*90.0,vB.y*22.0,vB.z*90.0)); vec3 c = mix(vec3(0.30,0.085,0.018), vec3(0.78,0.36,0.085), a*0.75+b*0.3);","vec3(0.80,0.075,0.02)"),KE=Px("float a = nn(vB*vec3(60.0,40.0,60.0)), b = nn(vB*30.0+7.0); vec3 c = b > 0.62 ? vec3(0.09,0.30,0.03) : mix(vec3(0.40,0.012,0.008), vec3(0.85,0.07,0.015), a);","vec3(0.06,0.32,0.09)"),ap=Re({color:16777215,roughness:.4},"float a = nn(vec3(vB.x*120.0,vB.y*14.0,vB.z*120.0)); diffuseColor.rgb = mix(vec3(0.42,0.14,0.03), vec3(0.85,0.45,0.13), a); if (vB.y > 0.04) diffuseColor.rgb = vec3(0.50,0.33,0.14);"),op=Re({color:16777215,roughness:.22},"float a = nn(vB*30.0); diffuseColor.rgb = mix(vec3(0.62,0.018,0.008), vec3(0.86,0.10,0.015), a); float r = length(vB.xz), t = atan(vB.z,vB.x); if (vB.y > 0.02 && r < 0.012+0.013*abs(sin(t*2.5))) diffuseColor.rgb = vec3(0.07,0.24,0.03);"),lp=Re({color:16777215,roughness:.25},"diffuseColor.rgb = vB.x < -0.036 ? vec3(0.09,0.28,0.03) : vec3(0.76,0.03,0.01);"),QE=Re({color:16777215,roughness:.95},`float a = nn(vB*9.0), b = nn(vB*70.0); vec3 c = vec3(0.50,0.31,0.155) * (0.8 + 0.25*b); c *= 0.94 + 0.06*step(0.5, fract(vB.y*95.0));
  float eau = smoothstep(0.02, -0.05, vB.y - 0.13*a + 0.045); diffuseColor.rgb = mix(c, c*vec3(0.36,0.33,0.32), eau);
  if (vB.z > 0.12 && abs(vB.x) < 0.10 && abs(vB.y-0.035) < 0.020) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05,0.14,0.32), 0.7*step(0.35, nn(vB*vec3(110.0,30.0,1.0))));`),Ix=Re({color:16777215,roughness:.3,metalness:.62,side:xt},`
  vec2 q = vB.xz - vec2(-0.196, 0.0); float r = length(q), i = floor(r/0.0155), rr = max(0.0001,(i+0.5)*0.0155), n = max(1.0, floor(6.2832*rr/0.0165)), c = fract(atan(q.y,q.x)/6.2832*n + 0.5*mod(i,2.0)) - 0.5;
  float d = length(vec2(c*6.2832*rr/n, r-rr)), z = step(r,0.076)*step(0.004,r); if (z > 0.5 && d < 0.0043) discard;
  float br = nn(vec3(vB.x*30.0,vB.z*900.0,vB.y*300.0)); vec3 col = vec3(0.66,0.67,0.69)*(0.82+0.26*br)*(1.0-0.35*z*(1.0-smoothstep(0.0043,0.0060,d)));
  col = mix(col, vec3(0.52,0.30,0.07), 0.55*step(r,0.09)*smoothstep(0.35,0.75,nn(vB*60.0))); col *= 1.0 - 0.35*smoothstep(-0.12,-0.06,vB.x)*smoothstep(0.06,-0.02,vB.x); diffuseColor.rgb = col;`),Gi=n=>new Be({color:n,roughness:.38,side:xt}),eT=Re({color:16777215,roughness:1},"float a = nn(vB*170.0); diffuseColor.rgb = (vB.y > 0.006 ? vec3(0.06,0.32,0.08) : vec3(0.95,0.68,0.06)) * (0.62 + 0.5*a);"),tT=Re({color:16777215,roughness:1},"float a = nn(vB*30.0); vec2 q = fract(vB.xz*26.0); diffuseColor.rgb = mix(vec3(0.74,0.72,0.66), vec3(0.62,0.07,0.06), 0.8*step(0.80, max(q.x,q.y))) * (0.72 + 0.4*a);"),nT=Re({color:16777215,roughness:1},"float a = nn(vec3(vB.x*150.0,vB.y*9.0,vB.z*150.0)); diffuseColor.rgb = mix(vec3(0.30,0.17,0.05), vec3(0.78,0.56,0.22), a); if (vB.y > 0.06 && vB.y < 0.11) diffuseColor.rgb = vec3(0.55,0.03,0.03);"),Lx=Re({color:16777215,roughness:.9},"float r = length(vB.xz), a = nn(vB*30.0); vec3 c = mix(vec3(0.40,0.21,0.085), vec3(0.66,0.42,0.20), 0.5+0.5*sin(r*190.0+a*3.0)); diffuseColor.rgb = vB.y > 0.05 ? mix(c, vec3(0.33,0.045,0.03), 0.6*smoothstep(0.55,0.8,nn(vB*17.0))) : c*0.55;"),iT=Re({color:16777215,roughness:.25,metalness:.55},"diffuseColor.rgb = vB.x < -0.075 ? vec3(0.05,0.03,0.02) : vec3(0.72,0.74,0.76) * (0.85+0.2*nn(vB*60.0));"),eh=Re({color:16183522,roughness:1},"diffuseColor.rgb *= 0.86 + 0.16*nn(vB*90.0);"),$n=(n,e,t)=>{let i=je(new se(new ot(.1,.1,.1),t),n,e,t);return i.castShadow=i.receiveShadow=!0,i};function cp(n,e,t,i=1){let s=new ke;if(!Et(n))return s;let r=new hi(as(n),e,t.length),a=new wt;return t.forEach(([o,l,c],u)=>{a.position.set(o,l,c),a.rotation.set(Math.sin(u*7)*.9,u*2.4,Math.cos(u*5)*.9),a.scale.setScalar(i*(.9+.2*Math.abs(Math.sin(u*3)))),a.updateMatrix(),r.setMatrixAt(u,a.matrix)}),r.castShadow=!0,r.frustumCulled=!1,s.add(r),s}function Dx(){let n=new ke;return n.add($n("Boudin",[.6,.255,.255,-.13],tl),$n("Boudin",[.64,.275,.275,-.14],ZE)),n}function Nx(){let n=new ke;return n.add($n("Filet",[.36,.38,.29,-.19],JE),cp("Oignon",ap,[[-.06,.17,.02],[.03,.185,-.03],[.09,.17,.03],[0,.18,.05]],.85)),n}function Ux(){let n=new ke;return n.add($n("Filet",[.26,.29,.21,-.145],KE),cp("Piment",lp,[[-.04,.14,.01],[.03,.145,-.02],[.06,.14,.03],[0,.15,.03],[-.02,.145,-.03]],.8)),n}function Bx(){let n=new ke,e=[];for(let t=0;t<16;t++){let i=Math.floor(t/6),s=t*1.05+i*.5,r=[.085,.105,.075][i];e.push(t%6===5?[0,-.1+i*.065,0]:[Math.cos(s)*r,-.105+i*.065,Math.sin(s)*r*.85])}return n.add(cp("Tomate",op,e),$n("Sachet",[.38,.32,.34,-.16],Cx({side:xt,opacity:.26}))),n}function Ox(){let n=new ke;return n.add($n("Carton",[.46,.21,.34,-.105],QE)),[[-.1,0,-.06,.1],[.1,.005,-.05,-.15],[-.08,.01,.07,-.1],[.11,0,.07,.2],[0,.055,0,.5]].forEach(([e,t,i,s],r)=>{let a=$n("Thon_"+"ABC"[r%3],[.17,.1,.115,-.05],Tr);a.position.set(e,t,i),a.rotation.y=s,n.add(a)}),n}function up(){let n=new ke,e=$n("Balai_Manche",[.03,1.15,.03,.24],Qn),t=$n("Balai_Tete",[.34,.3,.1,0],nT);return n.add(e,t),n}var il=()=>$n("Eponge",[.13,.045,.085,-.022],eT),hp=()=>$n("Torchon",[.26,.055,.2,0],tT),th=()=>$n("Couteau",[.36,.05,.022,-.025],iT);function Fx(){let n={uCuit:{value:0}},e=Re({color:16777215,roughness:.42},`float a = nn(vB*70.0), b = nn(vB*190.0), r = length(vB.yz);
    float chair = smoothstep(0.047,0.056,abs(vB.x) + 0.004*a) * smoothstep(0.047,0.040,r);
    vec3 cru = mix(vec3(0.60,0.60,0.58), vec3(0.62,0.26,0.20), chair) ; cru = mix(cru, vec3(0.86,0.82,0.74), 0.55*a);
    vec3 dore = mix(vec3(0.42,0.20,0.05), vec3(0.86,0.52,0.16), a*0.6+b*0.4);
    vec3 noir = mix(mix(vec3(0.03,0.016,0.010), vec3(0.17,0.065,0.022), a), mix(vec3(0.24,0.085,0.022), vec3(0.58,0.27,0.08), a), chair);
    float k = uCuit + (a-0.5)*0.25; diffuseColor.rgb = mix(mix(cru, dore, smoothstep(0.05,0.6,k)), noir, smoothstep(0.65,1.15,k));`,n);return e.customProgramCacheKey=()=>"cuisson",e.userData.cuit=n.uCuit,e}var Ax=[15984367,14168090,15323106,14827551,16248806,13182991,12063764,4165418];function nh(n,e,t,i=1,s=1){let r=new ke;if(!Et("De"))return r;let a=new hi(as("De"),new Be({roughness:.32}),n),o=new wt,l=new Ae;for(let c=0;c<n;c++){let u=Math.sin((c+i)*12.9898)*43758.5453,h=u-Math.floor(u),f=c*2.4+i,m=e*Math.sqrt((c+.5)/n);o.position.set(Math.cos(f)*m,t*(1-(m/e)**2)*(.55+.45*h),Math.sin(f)*m),o.rotation.set(h*6,c*1.7,h*3),o.scale.setScalar(s*(.75+h*.5)),o.updateMatrix(),a.setMatrixAt(c,o.matrix),a.setColorAt(c,l.set(Ax[c%Ax.length]))}return a.castShadow=!0,a.frustumCulled=!1,r.add(a),r.userData.des=a,r}var zx=Re({color:16777215,roughness:.3},"float r = length(vB.xz); vec3 c = mix(vec3(0.95,0.90,0.93), vec3(0.62,0.30,0.52), smoothstep(0.55,0.95,0.5+0.5*sin(r*620.0))); diffuseColor.rgb = vB.y > 0.030 ? c : mix(vec3(0.42,0.10,0.20), vec3(0.62,0.22,0.34), nn(vB*vec3(90.0,12.0,90.0)));"),Hx=Re({color:16777215,roughness:.2},"float r = length(vB.xz), t = atan(vB.z,vB.x); vec3 c = vec3(0.86,0.16,0.07); if (r > 0.010 && r < 0.028 && abs(sin(t*2.5)) > 0.35) c = mix(vec3(0.80,0.30,0.06), vec3(0.95,0.80,0.45), step(0.66, nn(vB*300.0))); diffuseColor.rgb = vB.y > 0.030 ? c : vec3(0.78,0.05,0.015);"),sl=new Be({color:13626101,transparent:!0,opacity:.42,roughness:.08,side:xt,depthWrite:!1});var nt=$n,sT=new Be({color:11843771,roughness:.38,metalness:.6});function kx(n,e,t,i){let s={uL:{value:n},uH:{value:e},uP:{value:t},uY:{value:i},gras:{value:.35}},r=Re({color:16777215,roughness:.34,metalness:.62,side:xt},`
    vec2 q = vec2(vB.x/uL, vB.z/uP)*0.547; float y = (vB.y-uY)/uH*0.144, r = length(q), a = atan(q.y,q.x);
    float t = r + 0.53*max(0.0,y-0.004), i = floor(t/0.0170), tc = (i+0.5)*0.0170, rr = tc < 0.16 ? tc : 0.16+(tc-0.16)*0.60, n = max(1.0, floor(6.2832*rr/0.0190));
    float c = fract(a/6.2832*n + 0.5*mod(i,2.0)) - 0.5, d = length(vec2(c*6.2832*rr/n, t-tc)), w = fwidth(t)*0.9;
    float zone = step(t,0.272)*(1.0-step(0.144,t)*step(t,0.166)), trou = zone*(1.0-smoothstep(0.0054-w*0.5,0.0054+w*0.5,d)), bord = zone*(1.0-smoothstep(0.0054,0.0074,d));
    if (w < 0.0045 && zone > 0.5 && d < 0.0054) discard;
    float tour = nn(vec3(t*620.0,a*2.0,1.0)), ray = smoothstep(0.80,0.95,nn(vec3(q.x*30.0+q.y*160.0,q.y*26.0,3.0))), tache = nn(vec3(q*26.0,2.0)), fond = smoothstep(0.075,0.0,y);
    vec3 col = vec3(0.66,0.67,0.68)*(0.86+0.20*tour) + 0.10*ray; col *= 1.0 - 0.42*bord;
    float huile = gras*clamp(fond*1.15 + 0.55*smoothstep(0.52,0.75,tache) - 0.12, 0.0, 1.0); col = mix(col, vec3(0.50,0.27,0.055)*(0.75+0.5*tache), huile*0.78); rugo = mix(1.0+0.5*ray, 0.32, huile);
    float miette = smoothstep(0.735,0.80,nn(vec3(q*150.0,5.0)))*fond*gras; col = mix(col, vec3(0.42,0.20,0.05), miette);
    diffuseColor.rgb = mix(col, vec3(0.045,0.035,0.025), trou*step(0.0045,w)*0.75);`,s),a=$n("Passoire",[n,e,t,i],r);a.userData.gras=s.gras;for(let o of[-1,1])if(Et("Anse_Passoire")){let l=new ke,c=$n("Anse_Passoire",[.135,.068,.017,-.012],sT);c.rotation.x=1.02,l.add(c),l.position.set(o*(n/2-.02),i+e*.8,0),l.rotation.y=o*Math.PI/2,a.add(l)}return a}var Gx=(n,e)=>{let t=new se(new di(.5,28).rotateX(-Math.PI/2),new Be({color:10116882,roughness:.06,metalness:.15}));return t.scale.set(n,1,e),t};function ih(n,e,t){let i={sale:{value:0},mousse:{value:t},onde:{value:0}},s=new Be({color:e,roughness:.06,metalness:.12,transparent:!0,opacity:.86});s.onBeforeCompile=a=>{Object.assign(a.uniforms,{uT:sp,uSale:i.sale,uMousse:i.mousse,uOnde:i.onde}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        c = mix(c, m, f * step(0.01, uMousse)); diffuseColor.rgb = c; diffuseColor.a = mix(0.82 + 0.15*uSale, 1.0, f*step(0.01,uMousse)); }`)};let r=new se(new di(n,40).rotateX(-Math.PI/2),s);return r.userData.eau=i,r}var nl=140,Er=new wt,Rx=new Ae,Ku=class{constructor(e){this.m=new hi(new pr(1,1),new Be({roughness:.3,transparent:!0,opacity:.85}),nl),this.m.frustumCulled=!1,this.p=Array.from({length:nl},()=>({v:0})),this.i=0,e.add(this.m);for(let t=0;t<nl;t++)Er.scale.setScalar(0),Er.updateMatrix(),this.m.setMatrixAt(t,Er.matrix),this.m.setColorAt(t,Rx)}jet(e,t,i,s,r=8,{force:a=1,taille:o=.008,monte:l=1.1,chute:c=4}={}){for(let u=0;u<r;u++){let h=this.p[this.i],f=Math.random()*6.28,m=Math.random()*.6*a;Object.assign(h,{x:e,y:t,z:i,vx:Math.cos(f)*m,vz:Math.sin(f)*m,vy:l*(.4+Math.random()*.8),v:.5+Math.random()*.5,t:o*(.5+Math.random()),g:c}),this.m.setColorAt(this.i,Rx.set(s)),this.i=(this.i+1)%nl}this.m.instanceColor.needsUpdate=!0}update(e){let t=!1;for(let i=0;i<nl;i++){let s=this.p[i];s.v<=0||(t=!0,s.v-=e,s.vy-=s.g*e,s.x+=s.vx*e,s.y=Math.max(.01,s.y+s.vy*e),s.z+=s.vz*e,Er.position.set(s.x,s.y,s.z),Er.scale.setScalar(s.v>0?s.t*Math.min(1,s.v*4):0),Er.updateMatrix(),this.m.setMatrixAt(i,Er.matrix))}t&&(this.m.instanceMatrix.needsUpdate=!0)}};function Vx(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,2,32,32,32);return n.forEach(([s,r])=>i.addColorStop(s,r)),t.fillStyle=i,t.fillRect(0,0,64,64),new Wn(e)}var Qu=class{constructor(e,t=26){let i=Vx([[0,"rgba(255,255,255,.55)"],[.5,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]);this.p=Array.from({length:t},()=>{let s=new Ts(new Es({map:i,transparent:!0,depthWrite:!1,opacity:0}));return s.visible=!1,e.add(s),{s,v:0}}),this.i=0}souffle(e,t,i,{taille:s=.16,vie:r=1.8,monte:a=.35,force:o=.4,couleur:l=16777215}={}){let c=this.p[this.i];this.i=(this.i+1)%this.p.length,Object.assign(c,{v:r,vie:r,taille:s,monte:a,force:o,dx:(Math.random()-.5)*.12}),c.s.position.set(e,t,i),c.s.material.color.set(l),c.s.material.rotation=Math.random()*6,c.s.visible=!0}update(e){for(let t of this.p){if(t.v<=0)continue;if(t.v-=e,t.v<=0){t.s.visible=!1;continue}let i=1-t.v/t.vie;t.s.position.y+=t.monte*e,t.s.position.x+=t.dx*e,t.s.scale.setScalar(t.taille*(.5+i*1.6)),t.s.material.opacity=t.force*Math.min(1,i*5)*(1-i)}}};function Wx(n,e,t=[5213439,10274047]){let i=Vx([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,.7)"],[1,"rgba(255,255,255,0)"]]),s=new ke;for(let r=0;r<n;r++){let a=new Ts(new Es({map:i,color:t[r%t.length],transparent:!0,depthWrite:!1,blending:vr}));a.position.set(Math.cos(r/n*6.283)*e,0,Math.sin(r/n*6.283)*e),s.add(a)}return s.userData.vif=(r,a=1)=>s.children.forEach((o,l)=>{let c=.75+.25*Math.sin(r*19+l*2.1)+.15*Math.sin(r*31+l);o.scale.set(.055*a,.1*c*a,1),o.position.y=.03*c*a,o.material.opacity=.85*c}),s}var Kt=nt,rT=(n,e,t)=>new I(n,e,t),pn=(n,e=.32)=>new Be({color:n,roughness:e}),rh=Re({color:12830923,roughness:.26,metalness:.62,side:xt},"diffuseColor.rgb *= 0.82 + 0.22*nn(vec3(vB.x*6.0, vB.y*120.0, vB.z*6.0));"),qx=Re({color:16777215,roughness:.34},`vec2 q = vB.xz*9.0; q.x += 0.5*mod(floor(q.y),2.0); vec2 f = fract(q)-0.5; float r = length(f), t = atan(f.y,f.x);
  vec3 c = vec3(0.80,0.78,0.72); vec2 g = abs(fract(vB.xz*4.5)-0.5); if (max(g.x,g.y) > 0.47) c = vec3(0.10,0.30,0.42); if (r < 0.24+0.09*cos(t*5.0)) c = vec3(0.62,0.05,0.05); if (r < 0.09) c = vec3(0.85,0.62,0.12); if (abs(t-0.9) < 0.22 && r > 0.30 && r < 0.46) c = vec3(0.06,0.28,0.10); diffuseColor.rgb = c;`),aT=Re({color:16777215,roughness:.14},"vec2 q = vec2(vB.x + vB.z, vB.y) / 0.115; vec2 i = floor(q), f = abs(fract(q)-0.5); float m = mod(i.x + i.y, 2.0); vec3 c = mix(vec3(0.84,0.86,0.82), vec3(0.035,0.24,0.15), m*step(1.0, mod(i.y,3.0))*step(mod(i.y,3.0),1.5)); c *= 0.95 + 0.06*nn(vB*8.0); if (max(f.x,f.y) > 0.475) c = vec3(0.45,0.44,0.40); diffuseColor.rgb = c;"),oT=Re({color:16777215,roughness:.16},"float a = nn(vB*7.0), b = nn(vB*23.0 + a*3.0); diffuseColor.rgb = mix(vec3(0.70,0.69,0.66), vec3(0.42,0.40,0.38), smoothstep(0.55,0.62,b)*0.6) * (0.92+0.1*a);"),lT=Re({color:16777215,roughness:.35},"float l = floor(vB.x*11.0), g = nn(vec3(vB.x*70.0, 1.0, vB.z*3.0 + l*5.0)); diffuseColor.rgb = mix(vec3(0.30,0.135,0.045), vec3(0.56,0.31,0.12), g) * (0.86 + 0.22*fract(sin(l*7.7)*43.0));"),cT=Re({color:16777215,roughness:.55,side:xt},"vec2 q = fract(vB.xz*55.0); float a = nn(vB*3.0); diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.35*a) * (0.9 + 0.12*step(0.5,q.x)*step(0.5,q.y));"),uT=(n,e)=>Re({color:16777215,roughness:.8,side:xt},`float t = atan(vB.z, vB.x) / 6.2832 * 8.0; diffuseColor.rgb = mix(vec3(${n}), vec3(${e}), step(0.5, fract(t*0.5))) * (0.85+0.2*nn(vB*9.0));`),hT=Re({color:16777215,roughness:.9,side:xt},"diffuseColor.rgb = vec3(0.42,0.16,0.075) * (0.75+0.45*nn(vB*16.0));"),sh=Re({color:6963232,roughness:.7},"float g = nn(vec3(vB.x*4.0, vB.y*50.0, vB.z*50.0)); diffuseColor.rgb *= 0.6 + 0.6*g;"),$x={value:0},Pa=Re({color:16777215,roughness:.24},"float r = length(vB.xz); vec3 bleu = vec3(0.028,0.21,0.63), por = vec3(0.86,0.86,0.84); if (r > 0.098 && r < 0.112) por = vec3(0.03,0.10,0.38); if (r > 0.117) por = vec3(0.05,0.16,0.48); diffuseColor.rgb = mix(bleu, por, uPorc);",{uPorc:$x});Pa.customProgramCacheKey=()=>"assiette";function rl(n,e,t,i,s,r=2.35){let a=new ke;a.position.set(e,0,t),a.add(Kt("Balai_Manche",[.045,r,.045,0],pn(14211284,.5)));let o=Kt("Parasol",[2.34,.465,2.39,0],uT(i,s));return o.position.y=r-.42,a.add(o),n.add(a),a}function fp(n,e,t,i=1,s="Badamier"){let r=new ke;r.position.set(e,0,t),r.add(Kt("Pot",[.34*i,.284*i,.34*i,0],hT));let a=Kt("Attieke",[.27*i,.05,.27*i,0],pn(2759184,1));if(a.position.y=.21*i,r.add(a),Et(s)){let o=Ra(s,{feuilles:Qo(s==="Badamier"?4164154:3108661),tronc:sh}),l=new Un().setFromObject(o),c=l.max.y-l.min.y;o.scale.set(1*i/c,1.05*i/c,1*i/c),o.position.y=.2*i,r.add(o)}return n.add(r),r}function pp(n,e,t,i=384){let s=document.createElement("canvas");s.width=i,s.height=Math.round(i*e/n),t(s.getContext("2d"),s.width,s.height);let r=new Wn(s);return r.colorSpace=Ht,r.anisotropy=4,new se(new Bn(n,e,6,6),new Be({map:r,roughness:.75}))}var Ca=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.textAlign="center",n.fillText(e,t,i)};function Xx(n,e){let{scene:t,box:i,cyl:s,label:r,mat:a,solids:o,CT:l,TOP:c,W:u,D:h,COV:f,WALL_H:m,tables:v,carafes:y}=e;if(n==="lampes"&&e.lumieres.poserLampes(),n==="toile"){e.toileCiree.material=qx;for(let p of v){let g=Kt("Bache",[1.27,.022,.77,0],qx);g.position.set(p.x,.708,-2.8),g.visible=p.enabled,t.add(g),p.parts.push(g)}}if(n==="affiches"){let p=pp(.52,.72,(A,E,C)=>{A.fillStyle="#efe6cf",A.fillRect(0,0,E,C),A.fillStyle="#8f1f17",A.fillRect(0,0,E,C*.17),Ca(A,"CR\xC9DIT EST MORT",E/2,C*.115,"bold 38px sans-serif","#fff"),["Mauvais payeur","l'a tu\xE9.","Paie cash ou Wave,","on reste amis."].forEach((T,x)=>Ca(A,T,E/2,C*(.36+x*.13),`${x%2?"italic":"bold"} 36px sans-serif`,"#2b2320"))}),g=pp(.62,.44,(A,E,C)=>{A.fillStyle="#2d6e3a",A.fillRect(0,0,E,C);for(let T=0;T<8;T++)A.fillStyle=T%2?"#2d6e3a":"#347a42",A.fillRect(T*E/8,0,E/8,C);A.fillStyle="#e8801f",A.beginPath(),A.arc(E*.3,C*.42,34,0,7),A.fill(),A.fillRect(E*.22,C*.52,E*.16,C*.32),A.fillStyle="#fff",A.beginPath(),A.arc(E*.56,C*.8,17,0,7),A.fill(),Ca(A,"ALLEZ",E*.7,C*.34,"bold 48px sans-serif","#fff"),Ca(A,"LES \xC9L\xC9PHANTS",E*.7,C*.52,"bold 27px sans-serif","#fff")}),_=pp(.4,.58,(A,E,C)=>{A.fillStyle="#fbfaf5",A.fillRect(0,0,E,C);let T=A.createLinearGradient(0,0,0,C*.45);T.addColorStop(0,"#5f94b4"),T.addColorStop(1,"#c9b98d"),A.fillStyle=T,A.fillRect(0,0,E,C*.45),A.fillStyle="#3c5a35",A.fillRect(0,C*.36,E,C*.09),Ca(A,"2026",E/2,C*.24,"bold 84px sans-serif","#fff");for(let x=0;x<35;x++)Ca(A,`${x%31+1}`,E*(.1+x%7*.133),C*(.56+Math.floor(x/7)*.09),"bold 22px sans-serif",x%7===6?"#b3261e":"#333")});[[p,2.75,1.72],[g,.95,1.92],[_,-2.05,1.72]].forEach(([A,E,C],T)=>{A.position.set(E,C,-h/2+.115),A.rotation.z=[.02,-.025,.015][T],t.add(A)})}if(n==="bassines"){e.washBasin.material=pn(2067082,.25),e.rinseBasin.material=pn(15265006,.22);for(let p of[e.washBasin,e.rinseBasin])p.material.side=xt}if(n==="savon"){let p=new ke;p.position.set(2.6,.6,3.1),p.add(Kt("Bouteille",[.075,.17,.075,0],new Be({color:5221957,transparent:!0,opacity:.82,roughness:.1})));let g=Kt("Robinet",[.05,.075,.018,0],pn(16053492,.3));g.position.y=.155,p.add(g),t.add(p),e.savon.visible=!1,e.savonLiquide=p}if(n==="etagere"){let p=new ke;p.position.set(u/2-.19,1.18,-.55),p.rotation.y=-Math.PI/2,p.add(Kt("Etagere",[1.2,.62,.24,0],sh));let g=[12088348,9051924,14205850,4157226,13214247],_=new Be({color:14675696,transparent:!0,opacity:.32,roughness:.05,depthWrite:!1});for(let A=0;A<9;A++){let E=new ke,C=A<5?.045:.36,T=A<5?-.44+A*.17:-.42+(A-5)*.19;E.add(Kt("Bocal",[.095,.1,.095,.008],pn(g[A%5],.8)),Kt("Bocal",[.112,.15,.112,0],_)),E.position.set(T,C,.01),E.rotation.y=A,p.add(E)}for(let[A,E]of[[.42,.36],[.44,.045]]){let C=Kt("Carton",[.24,.17,.17,0],pn(10119996,.95));C.position.set(A,E,0),p.add(C)}t.add(p)}if(n==="bache"){let p=new ke;for(let g of[-1,1]){let _=Kt("Bache",[3.66,.24,2.35,0],cT);_.position.set(g*1.76,0,0),g>0&&(_.rotation.y=Math.PI),p.add(_)}p.position.set(0,2.42,f+1.12),p.rotation.x=.17,t.add(p),p.userData.poteaux=[-1,1].map(g=>{let _=Kt("Poteau",[.09,2.36,.09,0],sh);return _.position.set(g*3.28,0,h/2-.12),t.add(_),_}),e.bacheDevant=p,e.state.up.vitres&&mp(e)}if(n==="plantes"&&(fp(t,3.08,-3.55,1.15),fp(t,-3.08,-1.35,.95,"Manguier"),fp(t,3.12,3.72,.85)),n==="sono"){let p=Kt("Enceinte",[.34,.56,.305,0],Re({color:16777215,roughness:.6},"float r = min(length(vB.xy-vec2(0.0,0.17)), length(vB.xy-vec2(0.0,0.40))*1.5); vec3 c = vec3(0.022); if (vB.z > 0.10 && r < 0.115) c = mix(vec3(0.05), vec3(0.16), step(0.5, fract(r*42.0))); diffuseColor.rgb = c;"));p.position.set(-3.18,1.66,-3.62),p.rotation.y=.75,t.add(p);let g=Kt("Etagere",[.46,.1,.34,0],sh);g.position.set(-3.18,1.57,-3.66),g.rotation.y=.75,t.add(g),e.enceinte=p}if(n==="lambris"){let g=(u+.05)/4,_=(f+h/2)/4,A=new hi(as("Lambris")||new ot(1.8,.05,1.6),lT,16),E=new wt;A.geometry.computeBoundingBox();let C=A.geometry.boundingBox.getSize(rT(0,0,0));for(let T=0;T<4;T++)for(let x=0;x<4;x++)E.position.set((T+.5-4/2)*g,0,(x+.5-4/2)*_),E.scale.set(g/C.x,1,_/C.z),E.updateMatrix(),A.setMatrixAt(T*4+x,E.matrix);A.position.set(0,m-.07,(f-h/2)/2),A.receiveShadow=!0,A.frustumCulled=!1,t.add(A)}if(n==="facade"){let p=Re({color:16777215,roughness:.6},"vec3 c = vB.y < 0.17 ? vec3(0.035,0.23,0.14) : vec3(0.80,0.76,0.64); diffuseColor.rgb = c * (0.88 + 0.18*nn(vB*12.0));"),g=Re({color:16777215,roughness:.5},"diffuseColor.rgb = (vB.y < -0.55 ? vec3(0.035,0.23,0.14) : vec3(0.82,0.78,0.67)) * (0.9 + 0.14*nn(vB*14.0));");e.murets.forEach(A=>{A.material=p}),e.poteaux.forEach(A=>{A.material=g});let _=Kt("Bache",[u+.5,.05,.62,0],Re({color:16777215,roughness:.75,side:xt},"diffuseColor.rgb = mix(vec3(0.80,0.77,0.68), vec3(0.035,0.23,0.14), step(0.5, fract(vB.x*1.9))) * (0.88+0.16*nn(vB*8.0));"));_.position.set(0,m-.34,f+.42),_.rotation.x=.42,t.add(_)}if(n==="evier"){e.tableEau.visible=!1,e.washBasin.visible=e.rinseBasin.visible=!1;let p=Kt("Evier",[1.52,.86,.62,0],rh);p.position.set(2.6,-.02,3),t.add(p),e.evier=p;let g=Kt("Robinet",[.24,.42,.06,0],pn(13685975,.2));g.material.metalness=.7,g.rotation.y=-Math.PI/2,g.position.set(2.6,.8,3.22),g.rotation.y=Math.PI/2,t.add(g)}if(n==="bacs"&&e.bins.forEach(p=>{p.material=rh}),n==="porcelaine"&&($x.value=1),n==="comptoir"&&(e.devantComptoir.material=aT,e.toileCiree.material=oT,e.toileCiree.scale.set(1.015,1.4,1.03)),n==="terrasse"){rl(t,-2.55,5.05,"0.80,0.77,0.68","0.55,0.07,0.05");let p=Kt("Banc",[1.35,.44,.32,0],Qn);p.position.set(-2.55,0,5.32),t.add(p),o.push({x0:-3.25,x1:-1.85,z0:5.15,z1:5.5}),e.terrasse=!0}}function mp(n){n.bacheDevant&&(n.scene.remove(n.bacheDevant),n.bacheDevant.userData.poteaux.forEach(e=>n.scene.remove(e)),n.bacheDevant=null)}var ah=class{constructor(e,t){this.scene=e,this.h=t,this.niveau=1,this.bulbes=[],this.verre=new Be({color:16774104,emissive:16763258,emissiveIntensity:0,roughness:.2}),this.halo=new Es({map:this.rond(),color:16767392,transparent:!0,opacity:0,depthWrite:!1,blending:vr}),this.salle=new mr(16765600,0,9,1.4),this.salle.position.set(.1,2.15,-2.3),this.devant=new mr(16765600,0,9,1.4),this.devant.position.set(-.4,2.2,.9),this.rue=new mr(16757610,0,20,1.3),this.rue.position.set(1.5,5,7.4),e.add(this.salle,this.devant,this.rue),this.ampoule(-.4,.75)}rond(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,1,32,32,32);return i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.25,"rgba(255,255,255,.28)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64),new Wn(e)}ampoule(e,t,i=this.h-.52,s=1){let r=Kt("Ampoule",[.085*s,.15*s,.085*s,-.15*s],this.verre),a=Kt("Balai_Manche",[.012,this.h+.1-i,.012,0],pn(1710618,.8)),o=Kt("Gobelet",[.045,.05,.045,-.015],pn(1513498,.4)),l=new Ts(this.halo);r.castShadow=!1,r.position.set(e,i,t),a.position.set(e,i,t),o.position.set(e,i,t),l.position.set(e,i-.09,t),l.scale.setScalar(.75),this.scene.add(r,a,o,l),this.bulbes.push(r)}poserLampes(){this.niveau=2.1,[[-1.75,-2.2],[1.75,-2.2],[1.7,.75]].forEach(([e,t])=>this.ampoule(e,t,this.h-.55,1.25))}lampadaire(e,t){let i=Kt("Bouteille",[.16,.42,.13,-.21],pn(5922659,.5)),s=new se(i.geometry,this.verreRue||=new Be({color:16773328,emissive:16756816,emissiveIntensity:0})),r=new Ts(this.haloRue||=this.halo.clone());i.rotation.z=Math.PI/2-.15,i.position.set(e,5.55,t+.55),i.rotation.y=Math.PI/2,s.scale.set(.8,.8,.8),s.rotation.copy(i.rotation),s.position.set(e,5.5,t+.55),r.position.copy(s.position),r.scale.setScalar(2.4),this.scene.add(i,s,r)}regler(e,t,i){let s=Math.max(e,t*.55),r=this.niveau;this.salle.intensity=s*(r>1.5?8.5:2.6),this.devant.intensity=s*(r>1.5?9:5.2),this.verre.emissiveIntensity=s*2.2,this.halo.opacity=s*.8,this.rue.intensity=e*34,this.verreRue&&(this.verreRue.emissiveIntensity=e*2.4,this.haloRue.opacity=e*.85)}};var Ys=(n,e)=>new I(n,0,e),oh=n=>n[Math.floor(Math.random()*n.length)];function Yx(n){let{scene:e,state:t}=n,i={gares:[],passants:[],gensT:4,ambT:25,vendT:7},s={auto:{x:5.7,z:8.05,sortie:[Ys(4.6,6.85),Ys(2.7,5.3)],libre:!0},moto:{x:-5,z:7.55,sortie:[Ys(-4.6,6.7),Ys(-3.6,4.62)],libre:!0}};i.place=R=>s[R].libre,i.garer=(R,w,L)=>{let N=s[R];N.libre=!1;let U=n.makeVehicle(w);U.position.set(60,0,N.z),U.rotation.y=Math.PI,w==="moto"&&U.traverse(z=>{z.userData.who&&(z.visible=!1)});let F={g:U,p:N,k:R,mode:"vient",v:9,quand:L,solide:null};return i.gares.push(F),F},i.repartir=R=>{if(!(!R||R.mode==="part")&&(R.mode="part",R.v=.2,n.sfx("porte"),R.solide)){let w=n.solids.indexOf(R.solide);w>=0&&n.solids.splice(w,1)}};let r=(R,w)=>{R.g.position.x-=R.v*w,R.g.userData.roues?.forEach(L=>{L.rotation.z-=R.v*w/.34})};function a(R){for(let w of[...i.gares])if(w.mode==="vient"){let L=w.g.position.x-w.p.x;w.v=Math.max(.5,Math.min(9,L*.75)),w.g.position.z=w.p.z+Math.min(1.15,Math.max(0,(L-2)*.12)),w.g.rotation.y=Math.PI+(L>2&&L<11?.09:0),r(w,R),w.g.position.x<=w.p.x+.02&&(w.mode="gare",w.g.rotation.y=Math.PI,w.attente=.9,w.k==="auto"&&(w.solide={x0:w.p.x-2.1,x1:w.p.x+2.1,z0:w.p.z-.9,z1:w.p.z+.9},n.solids.push(w.solide)))}else w.mode==="gare"&&w.attente>0?(w.attente-=R,w.attente<=0&&(n.sfx("porte"),w.quand?.(w))):w.mode==="part"&&(w.v=Math.min(9,w.v+R*2.6),w.g.position.x<w.p.x-2&&(w.p.libre=!0,w.g.position.z=Math.min(9.2,w.g.position.z+R*.8)),r(w,R),w.g.position.x<-85&&(e.remove(w.g),i.gares.splice(i.gares.indexOf(w),1)))}i.decale=R=>i.gares.some(w=>w.k==="auto"&&w.g.position.x<30&&R>w.g.position.x-5.5&&R<w.g.position.x+8)?.75:0;let o=Re({color:16777215,roughness:.55},"float t = atan(vB.y, vB.z)*9.0, r = vB.x*170.0; float g = 0.5+0.5*sin(r)*sin(t); vec3 c = mix(vec3(0.52,0.29,0.04), vec3(0.86,0.60,0.14), g); c = mix(c, vec3(0.05,0.03,0.02), smoothstep(0.50,0.68,nn(vB*42.0))*0.85); diffuseColor.rgb = c;"),l=Re({color:1380624,roughness:1},"float a = nn(vB*36.0), b = nn(vB*90.0); diffuseColor.rgb = mix(vec3(0.03), vec3(0.22,0.20,0.19), b); totalEmissiveRadiance += vec3(1.6,0.28,0.03) * smoothstep(0.52,0.70,a) * uFeu;",i.uFeu={uFeu:{value:.6}}),c=-5.35,u=5.55,h=new ke;h.position.set(c,0,u),h.rotation.y=.3,e.add(h);let f=(R,w,L,N,U=0)=>(R.position.set(w,L,N),R.rotation.y=U,h.add(R),R);f(nt("Fourneau",[.46,.36,.46,0],Re({color:16777215,roughness:.9},"diffuseColor.rgb = mix(vec3(0.30,0.12,0.06), vec3(0.10,0.07,0.06), smoothstep(0.18,0.34,vB.y + 0.05*nn(vB*20.0)));")),.05,0,0);let m=f(new se(new di(.17,24).rotateX(-Math.PI/2),l),.05,.325,0);m.castShadow=!1;let v=[0,1,2,3].map(R=>f(nt("Mais",[.25,.048,.048,-.024],o),.05+R%2*.02,.385,-.095+R*.063,R%2?.05:-.06));f(nt("Billot",[.34,.36,.34,0],Qn),.05,0,.62);let y=f(nt("Bac",[.52,.24,.36,0],Gi(3108768)),.72,0,.18,.2);for(let R=0;R<7;R++){let w=nt("Mais",[.25,.05,.05,-.025],pn(R%3?8363082:14200906,.8));w.position.set(-.12+R%3*.12,.2+Math.floor(R/3)*.045,.02*(R%2)),w.rotation.y=Math.PI/2+R*.1,y.add(w)}rl(e,c+.55,u+.35,"0.78,0.52,0.08","0.08,0.24,0.38",2.3);let p=n.makeBody(qn.vendeuse);p.position.set(.05,-.16,.62),p.userData.sit=!0,p.rotation.y=Math.PI,h.add(p);let g=new ke;{let R=nt("Planche",[.26,.008,.2,0],pn(12159562,.9));g.add(R)}g.rotation.set(.5,0,.2),n.mainDe(p,g),p.userData.coude=-1.05,n.solids.push({x0:c-.75,x1:c+1.15,z0:u-.45,z1:u+1});let _=0,A=9;function E(R,w){let L=n.pluie()<.4;if(p.children[3].rotation.x=L?-.55+Math.sin(w*9)*.16:0,i.uFeu.uFeu.value=L?.75+.35*Math.sin(w*9):.12,_-=R,_<=0&&L&&(_=3.5+Math.random()*2,i.epi={m:oh(v),t:0}),i.epi){let N=i.epi;N.t+=R/.6,N.m.rotation.x=N.t*Math.PI,N.m.position.y=.385+Math.sin(Math.min(1,N.t)*Math.PI)*.03,N.t>=1&&(i.epi=null)}i.fum=(i.fum||0)-R,i.fum<=0&&L&&(i.fum=.55,n.vapeur.souffle(c+.05,.45,u,{taille:.22,vie:2.4,monte:.45,force:.22,couleur:12170414})),p.userData.regarde=n.pres(c,u,5)?n.player:null,A-=R,A<=0&&(A=22+Math.random()*22,L&&n.pres(c,u,9)&&n.parler(p,n.line("VENDEUSE_MAIS"),3.2))}let C=[Ys(0,7.05),Ys(0,7.25),Ys(0,13.6),Ys(0,13.95)];function T(){let R=Xs(U=>!U.rond||Math.random()<.5);if(!R)return;let w=n.makeBody(R),L=Math.random()<.5?1:-1,N=oh(C).z;w.position.set(-L*24,0,N),e.add(w),i.passants.push({g:w,dir:L,z:N,t:0,salue:!1,v:w.userData.char?.A.v||1.2})}function x(){let R=n.makeBody(qn.ambulante),w=Math.random()<.5?1:-1,L=R.userData.char;if(R.position.set(-w*24,0,7),e.add(R),L){let N=new ke,U=oh(["eau","banane","arachide"]);N.add(nt("Bassine",[.44,.13,.44,0],Gi(oh([14205498,4165466,13159632]))));for(let F=0;F<(U==="eau"?9:11);F++){let z=F*2.4,q=.155*Math.sqrt((F+.4)/11),G=U==="eau"?nt("Bouteille",[.065,.2,.065,0],sl):U==="banane"?nt("Mais",[.17,.042,.042,0],pn(15121710,.55)):nt("Sachet",[.08,.12,.05,0],pn(11104570,.7));G.position.set(Math.cos(z)*q,U==="banane"?.1+F%3*.025:.06,Math.sin(z)*q),G.rotation.set(0,z,U==="banane"?.35:Math.sin(F)*.1),N.add(G)}N.position.set(0,.265,0),N.scale.setScalar(1/L.B.head.scale.x),L.B.head.add(N)}i.passants.push({g:R,dir:w,z:7,t:0,v:.92,amb:!0,stop:0})}function b(R){i.gensT-=R,i.gensT<=0&&(i.gensT=(6+Math.random()*8)/n.affluence(),i.passants.length<3&&T()),i.ambT-=R,i.ambT<=0&&(i.ambT=55+Math.random()*50,n.pluie()<.2&&!i.passants.some(L=>L.amb)&&x());let w=n.pluie()>.4;for(let L of[...i.passants]){let N=L.g,U=N.userData.char,F=U?.A||{pas:.45,cad:8};if(L.amb&&!L.fait&&Math.abs(N.position.x)<1.6&&!w&&(L.fait=!0,L.stop=5,n.parler(N,n.line("VENDEUSE_RUE"),3.6)),L.stop>0){L.stop-=R,N.userData.legs.forEach(q=>{q.rotation.x*=.8}),N.rotation.y+=(Math.PI-N.rotation.y)*Math.min(1,R*4);continue}let z=L.v*(w?1.9:1);N.position.x+=L.dir*z*R,N.position.z=L.z,L.t+=R*F.cad*(w?1.6:1),N.rotation.y=L.dir*Math.PI/2,N.userData.legs.forEach((q,G)=>{q.rotation.x=Math.sin(L.t+G*Math.PI)*F.pas*(w?1.25:1)}),!L.salue&&!L.amb&&t.level>=3&&L.z<8&&Math.abs(N.position.x)<3&&n.pres(N.position.x,L.z,8)&&(L.salue=!0,Math.random()<.55&&(n.parler(N,n.line("SALUT_PASSANT"),2.8),L.bras=2)),N.userData.regarde=L.salue&&Math.abs(N.position.x)<5?n.player:null,L.bras>0&&(L.bras-=R,N.children[3].rotation.x=L.bras>0?Math.PI+Math.sin(L.bras*12)*.3:0),Math.abs(N.position.x)>25&&(e.remove(N),i.passants.splice(i.passants.indexOf(L),1))}}return i.update=(R,w)=>{a(R),E(R,w),b(R)},i}var jx=matchMedia("(pointer: coarse)").matches,xp=navigator.userAgent,dT=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone,fT=/iPhone|iPod/.test(xp),pT=/Android/.test(xp),mT=/FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Snapchat/i.test(xp),lh=n=>window.__charge?.avance(n),Zx=()=>window.__charge?.fini(),Jx=n=>{throw window.__charge?.rate(),n},vp=()=>jx&&!dT&&!!document.documentElement.requestFullscreen,ch=()=>!!document.fullscreenElement;async function _p(){if(!(!vp()||ch()))try{await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}}var Kx=()=>document.exitFullscreen?.().catch(()=>{}),gp=null,uh=n=>{gp=n};addEventListener("pointerup",()=>{let n=gp;gp=null,n?.()},!0);var Ia=null,hh=[];addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ia=n,hh.forEach(e=>e())});addEventListener("appinstalled",()=>{Ia=null,La("installe","Jeu install\xE9"),hh.forEach(n=>n())});var Qx=()=>!!Ia,ev=n=>hh.push(n);async function tv(){if(!Ia)return;let n=Ia;Ia=null,n.prompt(),await n.userChoice.catch(()=>{}),hh.forEach(e=>e())}function nv(){return mT?pT?`<a class="mb lien" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">Ouvrir dans Chrome<small>Pour jouer en plein \xE9cran et garder ta partie</small></a>`:`<p class="aide">Ouvre ce lien dans ${fT?"Safari":"ton navigateur"} pour garder ta partie.</p>`:""}if(jx){let n=document.createElement("div");n.id="tourne",n.innerHTML='<svg viewBox="0 0 100 100"><rect x="33" y="19" width="34" height="62" rx="6"/><path d="M46 73h8"/></svg><b>Tourne ton t\xE9l\xE9phone</b><button>Jouer debout</button>',document.body.append(n),n.querySelector("button").onclick=()=>document.body.classList.add("debout")}function La(n,e){try{window.goatcounter?.count?.({path:`garbadrome/${n}`,title:`Garbadrome : ${e}`,event:!0})}catch{}}function iv(n){if(!document.documentElement.dataset.version||!("serviceWorker"in navigator))return;let e=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{e&&n()&&location.reload()}),navigator.serviceWorker.register("service-worker.js").catch(()=>{})}var dh=512,Vi=.2;function sv(n){let e=new ke;e.visible=!1,n.scene.add(e);let t=je(new se(new sn(Vi,Vi*.8,.03,40),Pa),"Assiette",[Vi*2,.045,Vi*2,-.02]),i=document.createElement("canvas");i.width=i.height=dh;let s=i.getContext("2d"),r=new Wn(i);r.colorSpace=Ht;let a=new se(new di(Vi*.97,48).rotateX(-Math.PI/2),new Be({map:r,transparent:!0,roughness:.4,depthWrite:!1}));a.position.y=.027,a.renderOrder=3;let o=il();o.renderOrder=4,o.scale.setScalar(1.05),e.add(t,a,o);let l={on:!1,phase:"frotte",taches:[],mousse:[],doigt:null,t:0,faites:0,slide:0},c=new ci(new I(0,1,0),0),u=new gr,h=new Fe,f=new I,m=new I,v=new I,y=(b,R)=>b+Math.random()*(R-b);function p(){l.taches=[],l.mousse=[];let b=(R,w,L,N)=>{for(let U=0;U<w;U++){let F=y(0,6.28),z=Math.sqrt(Math.random())*.8;l.taches.push({sorte:R,x:Math.cos(F)*z,y:Math.sin(F)*z,r:y(L,N),pv:1,a:y(0,6.28),f:y(0,99)})}};b("huile",6,.26,.44),b("sauce",5,.14,.26),b("noir",4,.08,.14),b("grain",11,.05,.08)}let g=()=>l.phase==="frotte"?l.taches.reduce((b,R)=>b+Math.max(0,R.pv),0)/26:l.mousse.length/Math.max(1,l.mousse0);function _(){s.clearRect(0,0,dh,dh);let b=dh/2;for(let R of l.taches){if(R.pv<=0)continue;let w=b+R.x*b,L=b+R.y*b,N=R.r*b;if(s.globalAlpha=Math.min(1,R.pv*1.1),R.sorte==="grain"){s.fillStyle="#f3e6bd";for(let z=0;z<7;z++){let q=R.f+z*2.1;s.beginPath(),s.arc(w+Math.cos(q)*N*.7*(z%3)/2,L+Math.sin(q)*N*.7*(z%3)/2,4.2,0,7),s.fill()}continue}let U={huile:["rgba(224,150,30,.75)","rgba(190,110,20,.25)"],sauce:["rgba(190,40,18,.95)","rgba(150,40,20,.45)"],noir:["rgba(50,26,14,.95)","rgba(60,30,16,.5)"]}[R.sorte],F=s.createRadialGradient(w,L,N*.1,w,L,N);F.addColorStop(0,U[0]),F.addColorStop(.75,U[1]),F.addColorStop(1,"rgba(120,60,20,0)"),s.fillStyle=F,s.beginPath();for(let z=0;z<=14;z++){let q=z/14*6.283,G=N*(.8+.2*Math.sin(q*3+R.f)+.1*Math.sin(q*5+R.f*2));s.lineTo(w+Math.cos(q)*G,L+Math.sin(q)*G)}s.fill()}s.globalAlpha=1;for(let R of l.mousse){let w=b+R.x*b,L=b+R.y*b,N=R.r*b,U=s.createRadialGradient(w-N*.3,L-N*.35,N*.1,w,L,N);U.addColorStop(0,"rgba(255,255,255,.98)"),U.addColorStop(.6,"rgba(240,248,252,.78)"),U.addColorStop(.92,"rgba(190,215,228,.75)"),U.addColorStop(1,"rgba(160,195,212,.0)"),s.fillStyle=U,s.beginPath(),s.arc(w,L,N,0,7),s.fill()}r.needsUpdate=!0}let A=()=>l.phase==="frotte"?n.bassins.savon:n.bassins.clair;function E(){let b=Math.round((1-g())*100);n.el.innerHTML=`<div class="lt"><b>${l.phase==="frotte"?`<img src="assets/market/savon.webp" alt="">Frotte l'assiette`:'<img src="assets/market/eau.webp" alt="">Rince la mousse'}</b><span>${n.reste()+1} \xE0 laver</span></div><div class="lb"><i style="width:${b}%"></i></div><button data-stop>Arr\xEAter</button>`,n.el.querySelector("[data-stop]").onpointerdown=R=>{R.stopPropagation(),l.stop()}}function C(){if(!n.prendre())return l.stop(!0);l.phase="frotte",l.slide=1,p(),_(),E()}l.start=()=>{l.on||(l.on=!0,l.faites=0,e.visible=!0,n.el.style.display="block",document.body.classList.add("lave"),C())},l.stop=b=>{l.on&&(l.on=!1,l.doigt=null,e.visible=!1,n.el.style.display="none",document.body.classList.remove("lave"),b||n.rendre(),n.fermer(l.faites))};function T(b,R,w,L){let N=Math.hypot(w,L);if(N<.004)return;let U=A().eau,F=Math.min(.5,N)*(1.25-.55*U.sale.value)*(n.force?.()||1),z=n.salit?.()??1,q=!1;if(l.phase==="frotte"){for(let J of l.taches)J.pv>0&&Math.hypot(J.x-b,J.y-R)<.3+J.r*.5&&(J.pv-=F*{huile:1.5,sauce:1.7,noir:1,grain:3}[J.sorte],q=!0);if(Math.hypot(b,R)<.95&&l.mousse.length<190)for(let J=0;J<2;J++){let $=y(0,6.28),ee=y(0,.24),Me=b+Math.cos($)*ee,Ce=R+Math.sin($)*ee;Math.hypot(Me,Ce)<.9&&l.mousse.push({x:Me,y:Ce,r:y(.04,.12)})}}else{let J=l.mousse.length;l.mousse=l.mousse.filter($=>Math.hypot($.x-b,$.y-R)>.27?!0:($.y+=.05,Math.random()>F*4)),q=l.mousse.length<J}let G=v;Math.random()<.35&&n.eclats.jet(G.x+b*Vi,G.y+.05,G.z+R*Vi,l.phase==="frotte"?16055295:11066608,2,{force:.5,taille:l.phase==="frotte"?.007:.005,monte:.6,chute:l.phase==="frotte"?1.2:4}),l.bruit=(l.bruit||0)-N,l.bruit<0&&(l.bruit=.35,n.sfx(l.phase==="frotte"?"frotte":"eau")),U.onde.value=1,q&&(_(),E()),g()<.04&&(l.phase==="frotte"?(l.taches=[],U.sale.value=Math.min(1,U.sale.value+.09*z),l.phase="rince",l.mousse0=Math.max(1,l.mousse.length),l.slide=1,_(),E(),n.sfx("pop")):(l.mousse=[],_(),U.sale.value=Math.min(1,U.sale.value+.05*z),l.faites++,n.propre(),n.eclats.jet(G.x,G.y+.08,G.z,16777215,16,{force:1,taille:.006,monte:1.6}),n.sfx("coin"),C()))}let x=b=>(h.set(b.clientX/innerWidth*2-1,1-b.clientY/innerHeight*2),u.setFromCamera(h,n.camera),c.constant=-(v.y+.05),u.ray.intersectPlane(c,f)?[(f.x-v.x)/Vi,(f.z-v.z)/Vi]:null);return addEventListener("pointerdown",b=>{l.on&&!b.target.closest?.("button")&&(l.doigt=x(b))},!0),addEventListener("pointermove",b=>{if(!l.on||!l.doigt)return;let R=x(b);if(!R)return;let[w,L]=R,[N,U]=l.doigt,F=Math.max(1,Math.ceil(Math.hypot(w-N,L-U)/.15));for(let z=1;z<=F&&l.on;z++)T(N+(w-N)*z/F,U+(L-U)*z/F,(w-N)/F,(L-U)/F);l.on&&(l.doigt=R)},!0),addEventListener("pointerup",()=>{l.doigt=null},!0),addEventListener("pointercancel",()=>{l.doigt=null},!0),l.update=b=>{for(let N of Object.values(n.bassins))N.eau.onde.value=Math.max(0,N.eau.onde.value-b*.8);if(!l.on)return;l.t+=b,l.slide=Math.max(0,l.slide-b*2.2);let R=A().pos;v.set(R.x,R.y+.045-l.slide*.09+Math.sin(l.t*2.1)*.004,R.z),e.position.copy(v),t.rotation.z=Math.sin(l.t*1.7)*.02;let[w,L]=l.doigt||[.95,.35];o.visible=l.phase==="frotte",o.position.x+=(w*Vi-o.position.x)*Math.min(1,b*22),o.position.z+=(L*Vi-o.position.z)*Math.min(1,b*22),o.position.y=l.doigt?.052:.075,o.rotation.y=.5+(l.doigt?Math.sin(l.t*9)*.25:0),m.set(R.x,R.y+.47,R.z-.25),n.camera.position.lerp(m,Math.min(1,b*7)),n.camera.rotation.set(-1.1,Math.PI,0,"YXZ")},l._frotter=T,l}var fh={CLIENT_PAS_POISSON:["Issa, tu as oubli\xE9 mon poisson ?","Atti\xE9k\xE9 seul c'est pour qui ?","Patron, le thon est parti o\xF9 ?"],CLIENT_MAUVAIS_BAC:["J'ai demand\xE9 {prix}, pas \xE7a !","C'est pas le bac de {prix} \xE7a.","Eh, {prix} c'est l\xE0-bas, pas ici."],CLIENT_TROP_PETIT_REFUS:["{prix} pour \xE7a ? Je prends pas !","Trop petit pour {prix}, garde \xE7a.","Je vais pas payer {prix} pour \xE7a."],CLIENT_PETIT_RALE:["Petit hein, mais bon je paie.","Tu as serr\xE9, mais je prends.","\xC7a a r\xE9tr\xE9ci, mais c'est bon."],CLIENT_MANQUE_ATTIEKE:["J'ai demand\xE9 {att} d'atti\xE9k\xE9, compl\xE8te !","C'est pas assez pour {att}, patron.","Ajoute un peu sur mon {att}."],CLIENT_MANQUE_GARNITURE:["Oignon-tomate est o\xF9, chef ?","Mets un peu oignon-tomate dessus.","Garba sans oignon-tomate, \xE7a manque."],CLIENT_MANQUE_CUBE:["J'ai pay\xE9 cube, mets dedans !","Mon cube est rest\xE9 o\xF9 ?","N'oublie pas mon cube, patron."],CLIENT_MANQUE_MAYO:["Et ma mayo alors ?","Mets un sachet de mayo.","J'ai besoin de mayo dessus."],CLIENT_MANQUE_HUILE:["Arrose avec l'huile du poisson.","Un peu d'huile dessus, stp.","C'est sec, mets l'huile."],CLIENT_VEUT_ASSIETTE:["Je mange ici, donne assiette.","Pas sachet, mets sur assiette.","Je vais m'asseoir, donne assiette."],CLIENT_VEUT_SACHET:["C'est pour emporter, mets en sachet.","Donne sachet, je mange \xE0 la maison.","Pas assiette, je pars avec."],CLIENT_ATTACHER:["Attache \xE7a dans sachet noir, patron.","Mets dans le sachet noir et noue.","Emballe-moi \xE7a bien, chef."],CLIENT_MERCI:["Merci Issa, c'est carr\xE9 !","Dieu te b\xE9nisse, \xE0 demain.","Propre, je vais me r\xE9galer."],CLIENT_GROS_MORCEAU:["Ah, tu as gros c\u0153ur !","\xC7a c'est du garba de lat\xE9 !","Merci patron, \xE7a d\xE9passe m\xEAme."],CLIENT_FACHE_PART:["Trop long, je vais ailleurs !","J'ai attendu pour rien, bye.","C'est bon, je mange plus."],CLIENT_PAS_EAU:["La carafe est vide, chef.","Y a plus d'eau ici.","Remplis la carafe, on a soif."],CLIENT_PAS_CARAFE:["Y a m\xEAme pas carafe ici.","Pose une carafe sur la table.","L'eau est o\xF9, patron ?"],APPRENTI_PLUS_THON:["Patron, y a plus de thon.","Stock fini, faut ravitailler.","Plus rien \xE0 couper ici."],APPRENTI_PLATEAU_PLEIN:["Passoire pleine, faut ranger dans bacs.","\xC7a d\xE9borde, viens vider \xE7a.","Range les poissons, patron."],APPRENTI_VIRE:["D'accord patron, je vais me chercher.","C'est comme \xE7a ? Bonne chance.","Ok, merci pour tout."],APPRENTI_FORME:["Maintenant je vais vite, chef !","J'ai compris le coup, patron.","Regarde comment je g\xE8re \xE7a."],CHERCHEUR_TRAVAIL:["Patron, y a pas petite place ?","Je peux couper poisson pour toi.","Donne-moi travail, je vais pas mentir."],EMBAUCHE:["Merci patron, je te d\xE9\xE7ois pas !","C'est valid\xE9, je commence tout de suite.","On est ensemble, chef."],PLUS_ASSIETTES:["Y a plus d'assiette propre ici !","Cuvette vide, faut laver vite.","Assiettes finies, on sert sur quoi ?","Patron, z\xE9ro assiette propre l\xE0."],EAU_SALE:["Eau de vaisselle est trop noire.","Change l'eau, \xE7a lave plus.","Trop de gras, faut vider \xE7a.","Eau l\xE0 d\xE9go\xFBte, mets propre."],POUBELLE_PLEINE:["Poubelle d\xE9borde, faut aller vider !","\xC7a tombe d\xE9j\xE0, sortez \xE7a.","Ordures montent, \xE7a pue ici.","Poubelle pleine, faut attacher sac."],TABLE_PROPRE:["Table brille, pr\xEAt pour client.","Essuy\xE9e nickel, z\xE9ro miette.","Propre comme miroir, au suivant.","Voil\xE0, table est bien nette."],PLONGEUSE_EMBAUCHE:["Merci patron, vaisselle va briller !","Je g\xE8re la cuvette, chef.","Pr\xEAte \xE0 frotter, on commence.","C'est valid\xE9, z\xE9ro assiette sale."],SALLE_EMBAUCHE:["Merci chef, je range les tables !","Je veille sur les bancs.","Salle propre, clients vont kiffer."],CLIENT_VITRES:["Oh, clim et vitres ? Classe !","Garbadrome a chang\xE9, c'est chic.","Frais ici, on reste longtemps."],VIDER_ASSIETTE:["Perte s\xE8che, on jette \xE7a.","Tant pis, \xE7a part \xE0 poubelle.","Dommage, on recommence propre."],CLIENT_MANQUE_OEUF:["J'ai pay\xE9 \u0153uf bouilli, il est o\xF9 ?","Et mon \u0153uf alors, patron ?","Tu as oubli\xE9 mon \u0153uf dessus."],CLIENT_MANQUE_EAU:["Mon sachet d'eau de 50 F !","Et mon eau fra\xEEche, chef ?","Tu as oubli\xE9 mon sachet d'eau."],CLIENT_MANQUE_BIDON:["J'ai demand\xE9 bidon de 100 F.","Mon bidon d'eau est rest\xE9 o\xF9 ?","Donne mon bidon d'eau, patron."],WAVE_ENVOIE:["Je fais Wave de {prix}.","Patron, je t'envoie {prix} par Wave.","Attends, je balance {prix} sur Wave."],WAVE_RESEAU_LENT:["Calme-toi, r\xE9seau est lent mais j'ai pay\xE9 !","C'est d\xE9j\xE0 parti, regarde bien.","Minute, notification va tomber bient\xF4t."],WAVE_PRIS_LA_MAIN:["Pardon chef, voil\xE0 ton cash !","Eh, j'avais oubli\xE9 d'appuyer, tiens.","C'\xE9tait blague hein, prends esp\xE8ces."],WAVE_FUIT:["Il a pris la fuite avec le garba !","Le malin a couru sans payer !","Disparu ! Il a mang\xE9 \xE0 l'\u0153il !"],POURBOIRE:["Tiens, garde {prix} pour le courage.","Prends {prix} dessus, c'est propre.","Voil\xE0 {prix}, tu g\xE8res trop."],AMELIORATION:["Nouveau mat\xE9riel pos\xE9, le garbadrome monte !","C'est carr\xE9 maintenant, au travail !"],CLIENT_SE_SERT:["Je me sers moi-m\xEAme, c'est {prix} hein !","Regarde, j'ai pris dans {prix} direct.","Patron, j'ai choisi dans {prix}, \xE7a va."],TRICHEUR_DEMASQUE:["Pardon Issa, j'ai pris dans {prix} sans faire expr\xE8s.","Ok, tu m'as vu, je paie {prix} alors.","Pardon chef, mon \u0153il a gliss\xE9 sur {prix}."],FAUSSE_ACCUSATION:["Moi tricheur ? Tu m'insultes, je pars !","Regarde bien avant de parler, c'est fini.","Je suis pas voleur, garde ton garba !"],VOLEUR_CUBE_ATTRAPE:["Eh, pose ce cube l\xE0 tout de suite !","Mon cube est pas gratuit, l\xE2che \xE7a !","Tu crois je te vois pas prendre cube ?"],VOLEUR_CUBE_REUSSI:["Un cube a disparu pendant le rush.","Le comptoir a perdu un cube sans bruit.","Un malin a fil\xE9 avec un cube."],GROUPE_COMMANDE:["On a 700 F, fais un seul garba.","Cinq personnes, 700 F, on va partager \xE7a.","Garba de 700 F avec deux fourchettes, stp."],GROUPE_MERCI:["Merci chef, on va partager \xE7a bien !","C'est carr\xE9, chacun va go\xFBter son coin.","Dieu te b\xE9nisse, on revient avec monnaie."],RAJOUT_DEMANDE:["Patron, rajoute un peu de {quoi} stp !","Garbatigui, j'ai besoin de {quoi} encore.","Chef, envoie un petit {quoi} l\xE0-bas."],RAJOUT_MERCI:["Voil\xE0 ! Maintenant le garba est complet.","Merci patron, \xE7a va caler le ventre.","Tu as gros c\u0153ur, merci pour le {quoi}."],POISSON_CADEAU:["Oh, cadeau ? Je vais jamais t'oublier !","Merci Issa, demain je ram\xE8ne mes amis.","Trop gentil, c'est toi mon garbatigui officiel."],NIVEAU_SUPERIEUR:["Niveau valid\xE9 ! Le carrefour parle de toi !","Nouveau niveau, la marmite chauffe encore plus !","Bravo Issa, le garbadrome passe au sup\xE9rieur !"],OBJECTIF_RATE:["Objectif rat\xE9, mais demain on fait casser !","Caisse serr\xE9e aujourd'hui, garde courage pour demain.","Pas grave, m\xEAme le thon a mauvais jours."],CLIENT_MOI_DABORD:["Issa, c'est moi d'abord !","Patron, l\xE8ve les yeux sur moi !","Garbatigui, sers-moi vite, je pars !","Eh chef, je suis press\xE9 l\xE0 !","C'est moi j'ai lev\xE9 main !"],CLIENT_ARRIVE_AVANT:["Eh, je suis l\xE0 avant lui !","Pourquoi il passe avant moi ?","Tu vois pas mon visage ici ?","C'est quel d\xE9sordre \xE7a, Issa ?","Moi j'ai attendu pour rien ?"],CLIENT_POUSSE:["Pardon, laissez-moi toucher comptoir !","Petit passage, je paie cash !","D\xE9calez un peu, on est ensemble !","Je glisse devant, c'est bon !","Poussez pas, je commande vite !"],APPRENTI_PLUS_GAZ:["Patron, bouteille gaz a fini !","Feu coup\xE9, y a plus gaz !","R\xE9chaud froid, gaz est sec !","Chef, faut changer le gaz !"],BOSS_COMMANDE:["Gros thon direct, je paie cash !","Je suis press\xE9, envoie le lourd !"],LATE_COMMANDE:["Garba chic, mets gros thon svp.","Je go\xFBte ton spot, fais propre.","Donne le meilleur bac, chef."],COULE_COMMANDE:["Atti\xE9k\xE9 plus, poisson timide svp.","Y a pas cr\xE9dit aujourd'hui ?","Je partage avec mon gars."],PLUIE:["La pluie tombe, serre sous b\xE2che !","Ciel a perc\xE9, acc\xE9l\xE8re Issa !","Vite, mon garba va prendre eau !","Pluie l\xE0, \xE7a rafra\xEEchit le ventre."],PLUIE_VENDEUR:["Attention, la boue va g\xE2ter sol !","Essuyez les pieds, \xE7a glisse !","Boue monte, levez les bancs !","Gardez vos chaussures, \xE7a va salir."],APPRENTI_PLUS_HUILE:["Plus d'huile pour frire, chef !","Marmite s\xE8che, huile a fini !"],BLAGUE_ATTENTE:["Mon ventre gronde plus fort que les travaux du m\xE9tro.","En 2026, le garba reste la seule valeur s\xFBre ici.","M\xEAme avec la 5G, ton atti\xE9k\xE9 met trop longtemps !","Tu attends ton thon ou tu attends le pont ?","Petit piment seulement, sinon mon estomac va crier.","On dirait tu vas \xE9pouser ce morceau de thon.","\xC0 Abidjan, midi sans garba c'est une journ\xE9e perdue.","J'ai faim depuis la saison des pluies pass\xE9e !"],BLAGUE_TABLE:["Ce thon est tellement frais qu'il va nager encore.","Ajoute l'huile, mon moral est d\xE9j\xE0 bas aujourd'hui.","L'oignon cru l\xE0, c'est mon bouclier contre le stress.","Manger avec les mains, c'est \xE7a le vrai luxe.","Attention, ne regarde pas mon dernier morceau de poisson.","Le piment l\xE0 pique comme un message sans r\xE9ponse.","Mon docteur interdit, mais mon c\u0153ur r\xE9clame ce garba.","C'est plus bon que le buffet d'un grand mariage !"],BLAGUE_REPONSE:["Haha, toi tu connais trop bien le quartier !","Arr\xEAte \xE7a, tu vas me faire \xE9touffer de rire.","Ah oui, l\xE0 tu as frapp\xE9 fort vraiment !","Mon ami, tu m\xE9rites une m\xE9daille de la blague.","Vraiment, Abidjan a ses propres com\xE9diens gratuits !","Haha, dis \xE7a encore quand le chef aura le dos tourn\xE9."],BLAGUE_BAKARY:["Je grille le thon, je grille pas les c\u0153urs !","Si \xE7a br\xFBle, c'est que tu as parl\xE9 trop.","Mon poignet est rapide comme le r\xE9seau fibre optique.","L'huile est chaude, recule ton joli bazin un peu !","Ici, je tourne le poisson mieux qu'un DJ.","Doucement, chef, je suis en plein mode turbo !"],STATUTS:["Apprenti coupeur d'oignons","Plongeur de bassines","Ma\xEEtre du petit piment","As de la spatule","Souffleur de braise","Doseur d'atti\xE9k\xE9","Ma\xEEtre friteur","Chef de l'huile chaude","Patron de la table","Boss du carrefour","Roi du garbadrome","L\xE9gende d'Abidjan 2026"],NIVEAU_GAGNE:["Bravo chef, tout le quartier parle de ton thon !","Tu g\xE8res le carrefour mieux que le maire !","F\xE9licitations patron, ta table ne d\xE9semplit jamais !","Respect, m\xEAme en 2026 personne ne te bat ici.","Tu es pass\xE9 grand ma\xEEtre du sachet noir !","Longue vie au meilleur garbadrome de toute la commune !"],CLIENT_CHIC:["Faites-moi un garba propre, sans tacher ma chemise.","Je veux le meilleur poisson, le prix importe peu.","Un peu de piment, j'ai une r\xE9union apr\xE8s midi.","Vos serviettes sont o\xF9 ? Ma tenue est toute neuve.","M\xEAme \xE0 Abidjan 2026, rien ne vaut ce plat.","Emballez bien le tout pour le bureau, s'il vous pla\xEEt."],BOSS_VOITURE:["Garde la voiture, je prends mon thon bien chaud.","Chef, mets-moi le gros thon pour la route.","M\xEAme dans mon gros 4x4, je pense au garba.","Mon chauffeur m'a dit que ton garba est propre.","Fais vite, le chauffeur attend moteur tournant dehors."],VENDEUSE_RUE:["Eau glac\xE9e, fra\xEEche comme la clim !","Bananes douces, venez prendre !","Arachides grill\xE9es toutes chaudes !","Glace, eau pure, rafra\xEEchis-toi !","Prends tes arachides pour la route !","Belles bananes m\xFBres, pas cher !"],VENDEUSE_MAIS:["Ma\xEFs brais\xE9 tout chaud, viens go\xFBter !","Bon ma\xEFs grill\xE9 au charbon !","Ma\xEFs doux et bien craquant ici !","Qui veut du ma\xEFs bien chaud ?"],PLUIE_SACS:["Vite, rentrez les sacs, la pluie arrive !","Attention, le ciel noircit, sauvez les sacs !","L'orage gronde, les sacs sont dehors !","Rentre les marchandises avant les premi\xE8res gouttes !"],SAC_MOUILLE:["A\xEFe, le sac est tout mouill\xE9 !","L'eau a touch\xE9 le sac, vite !","Oh non, la pluie a tremp\xE9 \xE7a !"],SAC_GATE:["C'est g\xE2t\xE9, le sac est perdu.","Trop tard, ce sac est bon pour la poubelle.","Dommage, l'eau a tout d\xE9truit ici."],HEURE_MIDI:["Midi sonne, la foule arrive !","Pr\xE9parez les bacs, c'est le grand rush !","Tout le quartier a faim maintenant !"],HEURE_SOIR:["La nuit tombe, allumez les lampes !","Le soleil se couche, l'ambiance monte !","Soir\xE9e \xE0 Abidjan, les clients reviennent !"],HEURE_FERME:["Il est 22 heures, on ferme !","Rideau baiss\xE9, merci \xE0 demain !","Fin de service, rangez la table !"],ASSIETTES_POSEES:["Pose ici, on lavera tout apr\xE8s.","Empile l\xE0, pas le temps maintenant.","Laisse dans le coin, priorit\xE9 aux clients !"],ASSIETTES_TROP:["Attention, la pile va tomber !","Trop d'assiettes sales, il faut laver !","\xC7a d\xE9passe la table, au lavage vite !"],OIGNON_COUPE:["A\xEFe, cet oignon me pique les yeux !","Je pleure, mais c'est pas le chagrin !","Ces oignons d'Abidjan sont trop forts !","Vite un mouchoir, mes yeux br\xFBlent !"],LIVREUR:["Vite chef, le client m'attend en haut !","Emballe rapide, mon moteur tourne !","Priorit\xE9 livraison, le trafic va bloquer !","C'est pr\xEAt ? Je dois tracer !"],CRITIQUE:["Attends, je filme d'abord pour mes abonn\xE9s !","Trop styl\xE9 ce thon, regardez ce croustillant !","Faites un joli plat bien photog\xE9nique !","Abidjan 2026 valide fort ce garbadrome !"],MATCH:["Allez les \xC9l\xE9phants, tirez au but !","Oh non, comment il a rat\xE9 \xE7a !","Goooal ! Le quartier va trembler ce soir !","Silence, c'est le penalty d\xE9cisif !"],SALUT_PASSANT:["Bon courage chef, bonne journ\xE9e !","On dit quoi le patron ?","\xC0 tout \xE0 l'heure, garde ma part !","Que la journ\xE9e soit bonne, chef !","Salut le boss, \xE7a chauffe bien !"],COACH:["Bienvenue petit, ici commence ta vraie vie.","Va vite chercher les sacs dehors.","Range bien le thon, chaque pi\xE8ce compte.","Coupe l'oignon et la tomate bien fin.","Classe le poisson proprement dans les bacs.","Ouvre la boutique, le quartier attend.","Sers le client avec un grand sourire.","Lave les assiettes, la propret\xE9 attire.","Ferme tout et compte ton argent."],FIN_JOURNEE:["Bilan du jour \xB7 Les comptes","Fin de journ\xE9e \xB7 Caisse d'Issa","Cl\xF4ture \xB7 Recette et pertes"]};function xe(n,e={}){let t=fh[n];return t[Math.floor(Math.random()*t.length)].replace(/\{(\w+)\}/g,(s,r)=>e[r]===void 0?"":typeof e[r]=="number"?`${e[r]} F`:e[r])}var rv={2:[{img:"ui/mobilemoney",t:"Paiements Wave",d:"V\xE9rifie sur ton t\xE9l\xE9phone que l'argent est arriv\xE9"},{img:"shop/bache",t:"B\xE2che, bassines, \xE9tag\xE8re\u2026",d:"De nouveaux articles \xE0 la Boutique"},{img:"market/attieke",t:"Rajouts",d:"Les clients redemandent pendant le repas"}],3:[{img:"ui/fish",t:"Ils se servent seuls",d:"Regarde bien dans quel bac ils prennent"},{img:"shop/table3",t:"Une 3e table",d:"Et les plantes, la sono, le cong\xE9lateur"},{img:"shop/plateau",t:"Grand plateau",d:"Quatre assiettes d'un coup"}],4:[{img:"ui/cube_box",t:"Voleurs de cubes",d:"Garde un \u0153il sur la bo\xEEte"},{img:"shop/lambris",t:"Lambris et carrelage",d:"Le lieu devient propre"},{img:"ui/shop",t:"Les boss viennent en voiture",d:"Ils sont press\xE9s mais paient bien"}],5:[{img:"ui/staff",t:"Aides \xE0 engager",d:"Salle et vaisselle"},{img:"market/billets",t:"Bandes de cinq",d:"700 F pour tout le monde"},{img:"shop/tele",t:"T\xE9l\xE9 et \xE9vier",d:"Les soirs de match, \xE7a d\xE9borde"}],6:[{img:"ui/market",t:"Livreurs \xE0 moto",d:"Commandes \xE0 emporter, pay\xE9es 40 % de plus"},{img:"shop/comptoir",t:"Comptoir carrel\xE9",d:"Et la porcelaine, la terrasse"}],7:[{img:"ui/goal",t:"Soirs de match",d:"Double affluence quand la t\xE9l\xE9 marche"},{img:"shop/facade",t:"Le quartier te conna\xEEt",d:"Les passants te saluent"}],8:[{img:"shop/vitres",t:"Vitrer le garbadrome",d:"La pluie et la poussi\xE8re restent dehors"}],9:[{img:"ui/goal",t:"La critique du garba",d:"Elle filme tout : sers-la vite et bien"}],10:[{img:"shop/clim",t:"Le climatiseur",d:"Une fois le lieu vitr\xE9"}],11:[{img:"market/billets",t:"Client\xE8le de bureau",d:"Plus de boss, plus de pourboires"}],12:[{img:"ui/level",t:"Grand patron",d:"Tout Abidjan conna\xEEt ton nom"}]},yt=(n,e,t,i,s,r)=>({id:n,lvl:e,price:t,name:i,desc:s,needs:r}),Da=[yt("affiches",1,4e3,"Affiches et calendrier","\xC7a habille les murs et \xE7a fait rire (+3 % patience)"),yt("toile",1,6e3,"Toile cir\xE9e neuve","Sur le comptoir et les tables (+3 % patience)"),yt("assiettes",1,8e3,"4 assiettes en plus","Tu tiens plus longtemps avant la vaisselle"),yt("lampes",1,1e4,"Trois ampoules","Le soir, on y voit et les clients restent"),yt("glaciere",1,12e3,"Glaci\xE8re et eau en sachet","Sachets d'eau fra\xEEche \xE0 50 F"),yt("savon",2,9e3,"Savon liquide","La graisse part deux fois plus vite"),yt("bassines",2,14e3,"Bassines neuves","L'eau se salit deux fois moins vite"),yt("etagere",2,15e3,"\xC9tag\xE8re murale","Cubes et mayo rang\xE9s : moins de vols"),yt("oeufs",2,15e3,"\u0152ufs bouillis","Des clients ajoutent un \u0153uf (100 F)"),yt("bidons",2,18e3,"Bidons d'eau","Petites bouteilles \xE0 100 F","glaciere"),yt("ventilo",2,25e3,"Ventilateur","Les clients patientent plus (+15 %)"),yt("bache",2,28e3,"B\xE2che de devant","La pluie ne g\xE2te plus les sacs ni la cour"),yt("plantes",3,12e3,"Plantes vertes","Un peu de fra\xEEcheur (+4 % patience)"),yt("plateau",3,28e3,"Grand plateau","Tu portes 4 assiettes au lieu de 2"),yt("peinture",3,35e3,"Peinture neuve","Murs propres (+10 % patience)"),yt("table3",3,4e4,"3e table et bancs","Deux places assises en plus"),yt("sono",3,42e3,"Sono","Musique : \xE7a danse et \xE7a attire du monde"),yt("enseigne",3,45e3,"Enseigne lumineuse","On te voit de loin, surtout le soir"),yt("congel",3,11e4,"Cong\xE9lateur","Eau glac\xE9e, et le thon ne se g\xE2te plus la nuit"),yt("tables",4,48e3,"Belles tables","Des clients laissent un pourboire"),yt("facade",4,55e3,"Fa\xE7ade repeinte","Muret, poteaux et devanture (+ de clients)","peinture"),yt("lavabo",4,6e4,"Lavabo","Les clients se lavent les mains (+10 % patience)"),yt("lambris",4,7e4,"Plafond en lambris","Fini la t\xF4le au-dessus de la t\xEAte (+5 % patience)","peinture"),yt("distrib",4,75e3,"Distributeur d'eau","Carafes remplies sans aller au robinet","bidons"),yt("carreaux",4,9e4,"Carrelage neuf","Le sol se salit moins (+5 % patience)"),yt("evier",5,95e3,"\xC9vier inox","Eau courante : plus de seau pour la vaisselle","bassines"),yt("tele",5,11e4,"T\xE9l\xE9vision","Le foot passe : on patiente (+20 %) et on revient"),yt("machine",5,12e4,"Machine \xE0 d\xE9couper","Bakary d\xE9coupe deux fois plus vite"),yt("porcelaine",6,65e3,"Assiettes en porcelaine","4 assiettes de plus, et \xE7a donne du pourboire","assiettes"),yt("bacs",6,85e3,"Bacs inox","Le poisson reste chaud (+5 % patience)"),yt("terrasse",6,9e4,"Terrasse","Banc et parasol : on attend dehors \xE0 l'ombre"),yt("comptoir",6,13e4,"Comptoir carrel\xE9","Un vrai comptoir de restaurant (+8 % patience)","bacs"),yt("vitres",8,35e4,"Vitrer le garbadrome","Fa\xE7ade vitr\xE9e et devanture couverte (+10 % patience)","carreaux"),yt("clim",10,6e5,"Climatiseur","Le grand luxe (+25 % patience)","vitres")],av={affiches:.03,toile:.03,lampes:.02,plantes:.04,ventilo:.15,peinture:.1,sono:.06,lavabo:.1,lambris:.05,carreaux:.05,congel:.05,tele:.2,bacs:.05,terrasse:.08,comptoir:.08,vitres:.1,clim:.25},yp=n=>4e3*n,gT={8:.85,9:.75,10:.85,11:1.15,12:1.7,13:1.6,14:1,15:.75,16:.8,17:1,18:1.25,19:1.6,20:1.4,21:.8},xT={1:{n:2,lent:2.8,pat:1.6,mot:"Premier jour : peu de monde, le quartier ne te conna\xEEt pas encore."},2:{n:3,lent:2.1,pat:1.35,mot:"Le bouche-\xE0-oreille commence, un peu plus de monde aujourd'hui."},3:{n:4,lent:1.6,pat:1.2,mot:"Ton nom commence \xE0 tourner dans le quartier."},4:{n:5,lent:1.3,pat:1.1}},mh=(n,e)=>xT[n]??{n:Math.min(9,5+Math.floor(e/2)),lent:1,pat:1},bp=n=>gT[Math.floor(n/60)]??.6,Na=n=>`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(Math.floor(n%60)).padStart(2,"0")}`,js=480,gh=1320,ph=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},xh=n=>ph(1080,1160,n)+(1-ph(350,410,n)),ov=n=>ph(1e3,1090,n)*(1-ph(1105,1155,n));lh(45);{let n=0,e=t=>t.then(()=>lh(45+6*++n));await Promise.all([...["homme","femme"].map(t=>e(xx(t))),...["rue","articles","atelier","resto"].map(t=>e(tp(t))),e(tp("details",!0))]),(!Jo("homme")||!Jo("femme")||!Et("Passoire"))&&Jx(new Error("mod\xE8les non charg\xE9s"))}var on=new Wu({antialias:!0,powerPreference:"high-performance"});on.setPixelRatio(Math.min(window.devicePixelRatio,1.6));on.setSize(window.innerWidth,window.innerHeight);on.shadowMap.enabled=!0;on.shadowMap.type=Jc;on.shadowMap.autoUpdate=!1;on.outputColorSpace=Ht;document.body.prepend(on.domElement);var Y=new ha;Y.background=new Ae(11127776);Y.fog=new yo(13162204,26,78);var ut=new An(70,window.innerWidth/window.innerHeight,.05,160);Y.add(ut);var Uh=new va(16774368,7033920,1.1);Y.add(Uh);var hs=new _a(16773072,2.2);hs.position.set(6,10,8);hs.castShadow=!0;hs.shadow.mapSize.set(1024,1024);Object.assign(hs.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});Y.add(hs);var Fn=[],ce=[];function Qe(n,e=.85){return new Be({color:n,roughness:e})}function Oe(n,e,t,i,s,r,a,{solid:o=!1,parent:l=Y}={}){let c=new se(new ot(n,e,t),typeof i=="number"?Qe(i):i);return c.position.set(s,r+e/2,a),c.castShadow=c.receiveShadow=!0,l.add(c),o&&Fn.push({x0:s-n/2,x1:s+n/2,z0:a-t/2,z1:a+t/2}),c}function en(n,e,t,i,s,r,a,{solid:o=!1,seg:l=24,parent:c=Y}={}){let u=new se(new sn(n,e,t,l),typeof i=="number"?Qe(i):i);return u.position.set(s,r+t/2,a),u.castShadow=u.receiveShadow=!0,c.add(u),o&&Fn.push({x0:s-e,x1:s+e,z0:a-e,z1:a+e}),u}function xl(n,{w:e=512,h:t=256,bg:i="#fff7e0",fg:s="#3a210b",font:r="bold 64px sans-serif",border:a=null}={}){let o=document.createElement("canvas");o.width=e,o.height=t;let l=o.getContext("2d");l.fillStyle=i,l.fillRect(0,0,e,t),a&&(l.strokeStyle=a,l.lineWidth=14,l.strokeRect(7,7,e-14,t-14)),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";let c=Array.isArray(n)?n:[n];c.forEach((h,f)=>{l.font=typeof r=="string"?r:r[f],l.fillText(h,e/2,t*(f+1)/(c.length+1))});let u=new Wn(o);return u.colorSpace=Ht,u.anisotropy=4,u}function vl(n,e,t,i,s,r,a=0,o={}){let l=new se(new Bn(e,t),new Be({map:xl(n,o),roughness:.9}));return l.position.set(i,s,r),l.rotation.y=a,Y.add(l),l}var Pt=7,tt=8,xi=2.7,kp=1.75;function vT(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#6e5a44",t.fillRect(0,0,256,256);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*64,o=r*64;n&&(s*7+r*3)%5===0||(t.fillStyle=n?(s+r)%2?"#bcae92":"#a8977a":(s+r)%2?"#d9c9a8":"#bfa985",t.beginPath(),n&&(s+r*2)%3===0?(t.moveTo(a+2,o+2),t.lineTo(a+62,o+2),t.lineTo(a+62,o+40),t.lineTo(a+38,o+62),t.lineTo(a+2,o+62)):t.rect(a+2,o+2,60,60),t.fill(),n&&(t.strokeStyle="rgba(60,45,30,.8)",t.lineWidth=1.5,t.beginPath(),t.moveTo(a+10+s*13%40,o+4),t.lineTo(a+30,o+30),t.lineTo(a+50-r*11%30,o+60),t.stroke()))}let i=new Wn(e);return i.wrapS=i.wrapT=hr,i.colorSpace=Ht,i}function lv(n,e,t){let i=vT(t);i.repeat.set(Pt/1.2,(e-n)/1.2);let s=new se(new Bn(Pt,e-n),new Be({map:i,roughness:t?.95:.7}));return s.rotation.x=-Math.PI/2,s.position.set(0,0,(n+e)/2),s.receiveShadow=!0,Y.add(s),s}var _T=[lv(-tt/2,kp,!1),lv(kp,tt/2,!0)],ln=kp+.15,ed=ln+tt/2,td=(ln-tt/2)/2,yT=Re({color:14256730,roughness:.95},`float a = nn(vB*3.2), b = nn(vB*17.0), y = vB.y; diffuseColor.rgb *= 0.74 + 0.30*a + 0.12*b;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20,0.125,0.08), 0.60*smoothstep(0.42,0.0,y + 0.22*a));
  diffuseColor.rgb *= 1.0 - 0.28*smoothstep(2.1,2.7,y)*smoothstep(0.45,0.7,nn(vec3(vB.x*9.0,y*0.8,vB.z*9.0)));
  float xx = vB.z > 0.0 ? -vB.x : vB.x; float w = 0.07*nn(vB*13.0);
  if (y < 0.64+w && xx > 0.98-w && xx < 1.74-0.78*(y-0.1)+w) { vec2 q = vec2((xx + (mod(floor(y*10.0),2.0))*0.06)/0.12, y*10.0); vec2 f = abs(fract(q)-0.5); diffuseColor.rgb = max(f.x*1.0, f.y) > 0.42 ? vec3(0.30,0.27,0.23) : vec3(0.36,0.115,0.055)*(0.7+0.6*nn(vec3(floor(q),2.0)*3.1)); }`),bT=Re({color:16777215,roughness:.6},"float a = nn(vB*4.0); vec3 c = vB.y < 1.05 ? vec3(0.05,0.30,0.19) : vB.y < 1.10 ? vec3(0.80,0.52,0.08) : vec3(0.90,0.80,0.58); diffuseColor.rgb = c * (0.93 + 0.09*a);"),Nv=[],Uv=[],Bv=[];function p0(n,e,t,i){for(let s of[-.25,.25]){let r=new se(new ot(t/2,xi,.12).translate(0,xi/2,0),yT);je(r,"Mur",[t/2,xi,.125,0]),r.rotation.y=i,r.position.set(n+Math.cos(i)*t*s,0,e-Math.sin(i)*t*s),r.castShadow=r.receiveShadow=!0,Y.add(r),Nv.push(r)}}p0(0,-tt/2,Pt,0);p0(-Pt/2,td,ed,Math.PI/2);p0(Pt/2,td,ed,-Math.PI/2);Fn.push({x0:-Pt/2,x1:Pt/2,z0:-tt/2-.06,z1:-tt/2+.06},{x0:-Pt/2-.06,x1:-Pt/2+.06,z0:-tt/2,z1:ln},{x0:Pt/2-.06,x1:Pt/2+.06,z0:-tt/2,z1:ln});var MT=Re({color:16777215,roughness:1},"float a = nn(vB*12.0), b = nn(vB*50.0); diffuseColor.rgb = mix(vec3(0.42,0.37,0.31), vec3(0.62,0.55,0.46), a) * (0.8+0.3*b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24,0.11,0.06), 0.6*smoothstep(0.16,0.0,vB.y+0.05*a));");for(let n of[-1,1]){let e=tt/2-ln,t=je(new se(new ot(e,.38,.13).translate(0,.19,0),Qe(10127992)),"Muret",null,Et("Muret")&&MT);t.rotation.y=Math.PI/2,t.position.set(n*Pt/2,0,(ln+tt/2)/2),t.castShadow=t.receiveShadow=!0,Y.add(t),Uv.push(t),Fn.push({x0:n*Pt/2-.06,x1:n*Pt/2+.06,z0:ln,z1:tt/2})}var nd=Re({color:8015402,roughness:1},"float g = nn(vec3(vB.x*45.0, vB.y*3.0, vB.z*45.0)); diffuseColor.rgb *= 0.55 + 0.75*g; diffuseColor.rgb *= 0.6 + 0.4*smoothstep(0.0,0.35,vB.y);");for(let n of[-Pt/2+.1,Pt/2-.1])Bv.push(je(Oe(.13,xi+.3,.13,8014374,n,0,ln),"Poteau",[.13,xi+.3,.13,-(xi+.3)/2],Et("Poteau")&&nd));{let n=new ke,e=ed+.5,t=Pt+.6,i=4,s=4,r=Re({color:16777215,roughness:.55,metalness:.45},"float a = nn(vec3(vB.x*2.0,1.0,vB.z*1.3)), b = nn(vB*vec3(9.0,9.0,3.0)); vec3 c = vec3(0.50,0.52,0.53)*(0.75+0.35*b); diffuseColor.rgb = mix(c, vec3(0.30,0.105,0.035)*(0.6+0.7*b), smoothstep(0.40,0.72,a*0.7+b*0.35));");if(Et("Tole")){let a=je(new se(new ot(1,1,1)),"Tole",[t/i+.06,.06,e/s+.12,0]),o=new hi(a.geometry,r,i*s),l=new wt;for(let c=0;c<i;c++)for(let u=0;u<s;u++)l.position.set((c+.5-i/2)*t/i,(c+u)%2*.012,(u+.5-s/2)*e/s),l.updateMatrix(),o.setMatrixAt(c*s+u,l.matrix);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,n.add(o)}else{let a=new se(new Bn(t,e).rotateX(-Math.PI/2),new Be({color:10132122,side:xt}));a.castShadow=!0,n.add(a)}for(let a of[-2.6,-.9,.8]){let o=new se(new ot(t,.09,.07),nd);o.position.set(0,-.05,a),n.add(o)}n.rotation.x=.03,n.position.set(0,xi+.17,td+.25),Y.add(n)}var Ov={w:1024,h:288,bg:"#eeece4",fg:"#b0221b",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#1f6b3a"},Fv={w:1024,h:288,bg:"#fbfbf7",fg:"#c8201a",font:['900 128px "Arial Narrow", sans-serif','bold 84px "Arial Narrow", sans-serif'],border:"#c9cdcf"},ds="Garba chez ISSA",Cr=null;function Bh(n){let e=n.trim().split(/\s+/);return e.length>1?[e[0].toUpperCase(),e.slice(1).join(" ")]:[n.toUpperCase(),""]}var Cl=ln+.46,Pl=xi+.6,ST=Oe(3.28,.96,.05,nd,0,Pl-.48,Cl-.035);for(let n of[-1.2,1.2])Oe(.06,.9,.05,nd,n,Pl-.55,Cl-.08);var Gp=vl(Bh(ds),3.2,.9,0,Pl,Cl,0,Ov);function zv(){let n=!!d.up.vitres,e=n?3.36:Pl,t=n?tt/2+.12:Cl;ST.position.set(0,e,t-.035),Gp.position.set(0,e,t),Cr&&Cr.position.set(0,e,t+.015)}function m0(n){if(ds=(n||"").trim().slice(0,24)||"Garba chez ISSA",Gp.material.map=xl(Bh(ds),Ov),Gp.material.needsUpdate=!0,Cr){let e=xl(Bh(ds),Fv);Cr.material.map=e,Cr.material.emissiveMap=e,Cr.material.needsUpdate=!0}}var ti=[150,200,250,300,500],le={x:.15,z:1.2,w:3.5,d:.9,h:.88};if(Et("Comptoir"))je(Oe(le.w,le.h,le.d,8018490,le.x,0,le.z),"Comptoir",null,Qn);else{Oe(le.w,.05,le.d,8018490,le.x,le.h-.05,le.z);for(let n of[-1,1])for(let e of[-1,1])Oe(.06,le.h-.05,.06,5913120,le.x+n*(le.w/2-.05),0,le.z+e*(le.d/2-.05))}var ET=Oe(le.w+.04,.03,le.d+.04,Re({color:16777215,roughness:.5},"vec2 q = fract(vB.xz*vec2(7.0,7.0)) - 0.5; float r = length(q), t = atan(q.y,q.x); vec3 c = vec3(0.36,0.52,0.045); if (r < 0.20+0.07*cos(t*5.0)) c = vec3(0.86,0.80,0.20); if (r < 0.08) c = vec3(0.62,0.08,0.03); diffuseColor.rgb = c;"),le.x,le.h,le.z),TT=Oe(le.w,le.h-.12,.02,3095082,le.x,.05,le.z+le.d/2);Fn.push({x0:le.x-le.w/2,x1:le.x+le.w/2,z0:le.z-le.d/2,z1:le.z+le.d/2});var It=le.h+.03,wT=[2068302,2781120,14172202,14721056,8007562];function id(n,e,t,i,s,r,a,o=!0){let l=Oe(n,e,t,Gi(i),s,r,a);if(je(l,"Bac",[n,e,t,-e/2]),o){let c=kx(n*.93,e*.86,t*.93,-e/2+.03),u=Gx(n*.58,t*.58);u.position.y=-e/2+.018,l.add(c,u),l.userData.passoire=c,l.userData.flaque=u}return l}var gs=ti.map((n,e)=>{let t=le.x-le.w/2+.42+e*.66,i=id(.6,.17,.46,wT[e],t,It,le.z+.19);return vl(`${n} F`,.3,.12,t,It+.07,le.z+.455,0,{w:256,h:96,font:"bold 66px sans-serif",bg:"#fff3c4",fg:"#7a1a0a",border:"#7a1a0a"}),vl(`${n}`,.16,.07,t,It+.07,le.z-.035,Math.PI,{w:192,h:84,font:"bold 62px sans-serif",bg:"#fff3c4",fg:"#7a1a0a"}),i}),sd=en(.36,.28,.2,Gi(8007454),le.x-1.1,It,le.z-.22);je(sd,"Bassine");je(en(.33,.33,.04,15985362,le.x-1.1,It+.17,le.z-.22),"Attieke",[.64,.15,.64,-.03],Et("Attieke")&&tl);var _l=le.x-.585,yn=new I(le.x-.225,It,le.z-.27),rd=en(.13,.1,.085,2071130,_l,It,le.z-.27);je(rd,"Bol");var Rr=nh(70,.1,.045,3);Rr.position.set(_l,It+.045,le.z-.27);Y.add(Rr);var g0=nt("Planche",[.36,.022,.23,0],Qn);g0.position.copy(yn);Y.add(g0);var Ar={oignon:nt("Rondelle",[.082,.045,.082,0],zx),tomate:nt("Rondelle",[.08,.043,.08,0],Hx),piment:nt("Piment",[.09,.022,.024,0],lp),entier:nt("Oignon",null,ap),entiere:nt("Tomate",null,op)};{let n={oignon:[-.05,.022,.03],tomate:[.06,.022,.05],piment:[0,.024,-.075],entier:[.225,0,.08],entiere:[.225,0,-.02]};for(let[e,t]of Object.entries(Ar))t.position.copy(yn).add(new I(...n[e])),t.rotation.y=n[e][0]*9,Y.add(t);for(let e of["entier","entiere"]){Ar[e].geometry.computeBoundingBox();let t=Ar[e].geometry.boundingBox;Ar[e].scale.setScalar(.075/(t.max.x-t.min.x)),Ar[e].position.y=It-t.min.y*Ar[e].scale.x}}var os=th();os.scale.setScalar(.72);os.rotation.set(Math.PI/2,0,.12);os.position.set(yn.x+.02,It+.034,yn.z-.035);Y.add(os);var ja=new ke;Y.add(ja);var Vp=14,Wp=()=>6+(d.up.assiettes?4:0)+(d.up.porcelaine?4:0);for(let n=0;n<Vp;n++)je(en(.12,.1,.022,Pa,le.x+.5,It+n*.022,le.z-.25,{parent:ja}),"Assiette",[.25,.024,.25,-.011]);var x0=Oe(.18,.04,.14,new Be({color:16777215,transparent:!0,opacity:.55,roughness:.2}),le.x+.2,It,le.z-.25),v0=Oe(.2,.05,.14,1118481,le.x+.8,It,le.z-.25),Ps=Oe(.45,.42,.34,3108816,le.x+2.05,0,le.z+.15),_0=Oe(.47,.05,.36,16119285,le.x+2.05,.42,le.z+.15);je(Ps,"Glaciere",[.46,.46,.35,-.21],Et("Glaciere")&&Re({color:16777215,roughness:.45},"diffuseColor.rgb = vB.y > 0.165 ? vec3(0.88,0.89,0.88) : vec3(0.03,0.15,0.55);"));Et("Glaciere")&&Y.remove(_0);Ps.visible=_0.visible=!1;var Hv=new No;function y0(n,e){let t=new Be({color:e,roughness:.6});return Hv.load(n,i=>{i.colorSpace=Ht,t.map=i,t.color.set(16777215),t.needsUpdate=!0}),t}var AT=y0("assets/ui/cube_wrap.webp",14694699),RT=y0("assets/ui/mayo_sachet.webp",16117712);for(let[n,e,t]of[[x0,sl,7],[v0,new Be({color:855312,roughness:.32}),8]])if(Et("Sachet")){n.material=new wi({visible:!1}),n.castShadow=!1;for(let i=0;i<t;i++){let s=nt("Torchon",[.175+i%3*.008,.012,.135,0],e);s.position.set(n.position.x+Math.sin(i*3)*.008,It+.002+i*.0065,n.position.z+Math.cos(i*5)*.007),s.rotation.y=Math.sin(i*7)*.16,s.castShadow=!1,Y.add(s)}}var b0=Oe(.24,.02,.18,14211288,le.x+1.1,It,le.z-.25),kv=[];for(let n=0;n<14;n++){let e=new se(new ot(.035,.006,.065),RT);e.position.set(le.x+1.02+n%4*.05+Math.sin(n*7)*.01,It+.025+Math.floor(n/4)*.007,le.z-.31+Math.floor(n/4%2)*.06+Math.cos(n*3)*.02),e.rotation.y=Math.sin(n*5)*.8,Y.add(e),kv.push(e)}var Il=Oe(.16,.07,.12,0,le.x+1.45,It,le.z-.25);Il.material=y0("assets/ui/cube_wrap.webp",15909424);var qp=[];for(let n=0;n<12;n++){let e=new se(new ot(.03,.03,.03),AT);e.position.set(le.x+1.395+n%4*.035,It+.085+Math.floor(n/8)*.03,le.z-.285+Math.floor(n/4%2)*.04),e.rotation.y=Math.sin(n*3)*.3,Y.add(e),qp.push(e)}je(Oe(1.3,.85,.7,9067058,-2.55,0,2.9,{solid:!0}),"Poste",null,Et("Poste")&&Qn);je(Oe(.42,.09,.42,14267002,-2.55,.85,2.85),"Billot",null,Et("Billot")&&Lx);var ad=th();ad.rotation.set(Math.PI/2,0,.5);ad.position.set(-2.32,.952,2.73);Y.add(ad);var us=nt("Thon_C",[.2,.09,.11,-.045],Tr);us.position.set(-2.55,.985,2.86);us.rotation.y=.2;us.visible=!1;Y.add(us);var Gv=[];id(.44,.15,.4,12597547,-3,.85,2.92,!1);for(let n=0;n<6;n++){let e=nt("Thon_"+"ABC"[n%3],[.15,.085,.095,-.04],Tr);e.position.set(-3+[-.07,.07,0,-.05,.06,0][n],.915+(n>2?.055:0),2.92+[-.05,-.04,.06,.03,.02,-.03][n]),e.rotation.y=n*1.3,Y.add(e),Gv.push(e)}{id(.4,.13,.38,15921898,-2.09,.85,2.96,!1);let n=je(en(.15,.15,.06,eh,-2.09,.885,2.96),"Attieke",[.31,.075,.3,-.03]);n.castShadow=!1;let e=je(en(.07,.05,.05,4165466,-2.3,.85,3.13),"Bol"),t=je(en(.055,.055,.02,eh,-2.3,.88,3.13),"Attieke",[.11,.03,.11,-.01]);e.castShadow=t.castShadow=!1,je(Oe(.27,.25,.27,Gi(1909808),-1.72,0,3.05),"Seau");for(let i=0;i<4;i++){let s=nt("Thon_A",[.09,.03,.06,0],Tr);s.position.set(-1.72+Math.sin(i*2)*.05,.18+i*.012,3.05+Math.cos(i*2)*.05),s.rotation.set(i,i*2,0),Y.add(s)}}var Vv=en(.17,.17,.55,15909424,-3.15,0,3.6,{solid:!0});je(Vv,"Bidon",[.36,.55,.26,-.275],Et("Bidon")&&ip);je(en(.16,.16,.45,3112912,-2.9,0,.6,{solid:!0}),"Gaz",[.34,.6,.34,-.225]);var od=je(en(.32,.26,.32,3815994,-2.9,.45,.6),"Wok",[.72,.2,.72,-.03],Et("Wok")&&wx),CT=new Be({color:12089628,roughness:.08,metalness:.2});en(.3,.3,.02,CT,-2.9,.74,.6);var Lr=[0,1].map(n=>{let e=nt("Thon_"+"AB"[n],[.15,.085,.1,-.045],rp);return e.position.set(-2.98+n*.17,.62,.55+n*.1),e.visible=!1,Y.add(e),e}),vi=[],Wv=[-1.6,1.4,-.1];for(let n of Wv){let e=n!==-.1,t={x:n,enabled:e,mesh:Oe(1.2,.72,.7,10119738,n,0,-2.8,{solid:e}),dirty:!1,seats:[n-.3,n+.3].map(i=>({x:i,taken:null})),parts:[]};t.parts.push(t.mesh,Oe(1.2,.42,.28,8014374,n,0,-2.15,{solid:e}),Oe(1.2,.42,.28,8014374,n,0,-3.5,{solid:e})),t.parts.slice(0,3).forEach((i,s)=>je(i,s?"Banc":"Table",null,Et("Table")&&Qn)),vi.push(t)}var qv=je(Oe(1.5,.6,.6,9067058,2.6,0,3,{solid:!0}),"Table_Eau",null,Et("Table_Eau")&&Qn),$v=je(en(.35,.28,.21,Gi(8006172),2.24,.6,3),"Bassine"),Xv=je(en(.35,.28,.21,Gi(2060213),2.96,.6,3),"Bassine"),Cn=ih(.305,11128020,.5),$i=ih(.305,9425124,0);Cn.position.set(2.24,.765,3);$i.position.set(2.96,.765,3);Y.add(Cn,$i);var PT=je(Oe(.4,.6,.4,9067058,1.62,0,3.02,{solid:!0}),"Table_Eau",null,Et("Table_Eau")&&Qn),Yv=Re({color:16777215,roughness:.4},"float a = nn(vB*45.0), b = nn(vB*110.0), r = length(vB.xz); vec3 c = vec3(0.028,0.21,0.63); if (a > 0.52 && r < 0.10) c = mix(vec3(0.55,0.24,0.03), vec3(0.88,0.80,0.58), step(0.55,b)); diffuseColor.rgb = c;"),jv=[];for(let n=0;n<14;n++){let e=je(new se(new sn(.12,.1,.022,24),Yv),"Assiette",[.25,.028,.25,0]);e.position.set(1.62+Math.sin(n*2.7)*.014,.6+n*.026,3.02+Math.cos(n*1.9)*.014),e.rotation.set(Math.sin(n*3)*.04,n*1.3,Math.cos(n*2)*.04),e.castShadow=!0,e.visible=!1,Y.add(e),jv.push(e)}var Zv=[];for(let n=0;n<5;n++){let e=je(new se(new sn(.12,.1,.022,24),Yv),"Assiette",[.25,.03,.25,-.011]);e.position.set(2.24+Math.sin(n*2.2)*.1,.755+n*.012,3+Math.cos(n*2.2)*.09),e.rotation.set(.5+Math.sin(n)*.25,n,.3),e.castShadow=!0,Y.add(e),Zv.push(e)}var Za=il();Za.position.set(2.6,.625,2.76);Za.rotation.y=.4;Y.add(Za);var ld=nt("Savon",[.085,.045,.055,0],Re({color:16777215,roughness:.45},"diffuseColor.rgb = vec3(0.72,0.60,0.34) * (0.86 + 0.2*nn(vB*60.0));"));ld.position.set(2.6,.6,2.9);ld.rotation.y=.3;Y.add(ld);var M0=je(Oe(.46,.6,.46,Gi(2831424),3.18,0,1.55,{solid:!0}),"Poubelle"),Mp=je(en(.18,.18,.05,Re({color:16777215,roughness:1},"float a = nn(vB*30.0), b = nn(vB*65.0); diffuseColor.rgb = b > 0.62 ? vec3(0.85,0.82,0.74) : mix(vec3(0.16,0.09,0.04), vec3(0.36,0.30,0.10), a);"),3.18,.2,1.55),"Attieke",[.36,.13,.36,-.04]),Jv=je(Oe(.8,1.05,.8,Gi(3112250),4.6,0,6.6,{solid:!0}),"Poubelle"),Oh=[-3.05,-2.5].map(n=>{let e=en(.27,.27,.85,3104688,n,0,-3.6,{solid:!0});return e.userData.water=en(.25,.25,.02,8370392,n,.85,-3.6),je(e,"Barrique"),e.userData.level=.6,e}),Ja=[];for(let n of Wv){let e=vi.find(s=>s.x===n),t=en(.06,.075,.24,new Be({color:16748464,transparent:!0,opacity:.55,roughness:.3}),n,.72,-2.8),i=new se(new sn(.05,.065,1,14),new Be({color:10474464,transparent:!0,opacity:.8}));t.add(i),je(t,"Pichet",[.19,.24,.16,-.12]),t.userData={kind:"carafe",icon:"\u{1F4A7}",name:"Carafe",h:.24,level:1,water:i,home:t.position.clone(),table:n},Ja.push(t),e.parts.push(t);for(let s of[-.3,.3])e.parts.push(je(en(.04,.032,.09,new Be({color:s<0?3112888:14197532,roughness:.4,side:xt}),n+s,.72,-2.75),"Gobelet",[.084,.092,.083,-.045]));e.enabled||e.parts.forEach(s=>{s.visible=!1})}var $p={closed:new Be({map:xl("FERM\xC9",{bg:"#c0392b",fg:"#fff",font:"bold 120px sans-serif"})}),open:new Be({map:xl("OUVERT",{bg:"#27ae60",fg:"#fff",font:"bold 120px sans-serif"})})},Or=new se(new ot(.7,.35,.03),$p.closed);Or.position.set(Pt/2-.1,1.3,ln+.08);Or.castShadow=!0;Y.add(Or);var d={min:js,garnis:3,second:[],trempe:0,pelle:0,ordures:0,emp:{},kg:{Atti\u00E9k\u00E9:2,Oignons:1,Tomates:1,Huile:0,Piment:.5},cubes:30,mayoSachets:20,gas:12.5,potOil:3,tut:{binned:0,washed:0},level:1,fidelity:0,stolenFish:0,stolenCubes:0,caught:0,up:{},waterSachets:0,bottles:0,day:1,cash:0,waveIn:0,lostWave:0,waveLog:[],dayStarted:!1,epargne:0,poche:0,complaints:0,money:5e3,recette:0,served:0,angry:0,open:!1,carrying:null,stock:{Atti\u00E9k\u00E9:0,Oignons:0,Tomates:0,Huile:0,Thon:0}},_e=n=>document.getElementById(n);function At(){if(_e("money").textContent=Xp(d.money),_e("state").textContent=d.open?"Ouvert":"Ferm\xE9",_e("stateAct").textContent=d.open?"Fermer":"Ouvrir",_e("stateBox").classList.toggle("on",d.open),_e("lvl").textContent=d.level,_e("titre").textContent=S0(),_e("carry").style.display=d.carrying?"":"none",d.carrying&&["plate","sachet"].includes(d.carrying.userData.kind))_e("carry").className="ord",_e("carry").innerHTML=$T(d.carrying.userData);else if(d.carrying){let t=d.carrying.userData;_e("carry").className="",_e("carry").textContent=`${t.name}${t.unit?`, ${t.qty} ${t.unit}`:""}${t.gate?" : g\xE2t\xE9, \xE0 jeter dans la grande poubelle":""}`}let n=typeof hv=="function"?hv():6;_e("plates").textContent=`${n}`,_e("platesBox").classList.toggle("low",n===0),_e("pelleBox").style.display=d.pelle?"":"none",_e("pelle").textContent=`${d.pelle}/4`,_e("day").textContent=`Jour ${d.day}`,_e("heure").textContent=Na(d.min);let e=cd();_e("goalA").textContent=`${d.served}/${e.served} servis`,_e("goalA").className=d.served>=e.served?"ok":"",_e("goalB").textContent=`${Math.round(d.recette).toLocaleString("fr-FR")}/${Xp(e.recette)}`,_e("goalB").className=d.recette>=e.recette?"ok":"",_e("goalC").textContent=d.angry?`${d.angry} f\xE2ch\xE9${d.angry>1?"s":""} sur ${e.angry}`:"",_e("goalC").className=d.angry>e.angry?"non":"",_e("goalBar").style.width=`${Math.min(100,(Math.min(1,d.served/e.served)+Math.min(1,d.recette/e.recette))*50)}%`}var cd=()=>({served:6+2*(d.level-1),recette:2e3+1e3*(d.level-1),angry:3+Math.floor(d.level/4)}),Kv=()=>{let n=cd();return d.served>=n.served&&d.recette>=n.recette&&d.angry<=n.angry},Xp=n=>`${n.toLocaleString("fr-FR")} F`,cv=fh.STATUTS,S0=(n=d.level)=>cv[Math.min(cv.length,n)-1],Yp=0,Pr=[],IT=/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu,LT=n=>n.replace(IT,"").replace(/\s+/g," ").trim(),DT={"\u{1F37D}":"shop/assiettes","\u{1F41F}":"ui/fish","\u{1F9FD}":"market/savon","\u{1FAA3}":"market/seau","\u{1F4F1}":"ui/phone","\u{1F4A7}":"market/eau","\u{1F9C2}":"ui/cube_wrap","\u{1F35A}":"market/attieke","\u{1F6E2}":"market/bidon","\u{1FAD7}":"market/huile","\u{1F525}":"market/gaz","\u2600":"ui/day","\u{1F4E6}":"ui/market","\u{1F6FA}":"ui/market","\u{1F9F9}":"market/balai","\u{1F9C5}":"market/oignon","\u{1F345}":"market/tomate","\u{1F336}":"market/piment","\u{1F95A}":"market/oeufs","\u{1F393}":"ui/goal","\u{1F389}":"ui/level","\u2B50":"ui/level","\u{1F4B0}":"ui/money","\u{1F4B5}":"market/billets","\u{1FAA7}":"ui/open","\u{1F6CD}":"ui/sachet_noir","\u{1F5D1}":"ui/poubelle","\u{1F327}":"ui/pluie","\u2614":"ui/pluie","\u{1F381}":"ui/cadeau","\u{1F49B}":"ui/pieces","\u{1F55B}":"ui/horloge","\u{1F306}":"ui/horloge","\u{1F4F2}":"ui/mobilemoney","\u{1F975}":"market/eau","\u{1F64B}":"shop/assiettes","\u{1F4A6}":"market/seau","\u2728":"market/savon","\u{1F440}":"ui/fish","\u{1F468}":"ui/staff","\u{1F6E0}":"ui/shop","\u{1F4CA}":"ui/accounts","\u2744":"market/eau","\u26BD":"ui/ballon","\u{1F3CD}":"ui/moto","\u{1F4AA}":"ui/staff","\u{1F922}":"ui/fish","\u{1F98A}":"ui/mobilemoney","\u{1F605}":"market/billets","\u{1F622}":"market/oignon","\u{1F4C8}":"ui/level","\u{1F964}":"market/eau","\u{1F3EA}":"ui/shop","\u{1F477}":"ui/staff","\u{1F64F}":"ui/staff","\u{1F9FE}":"ui/receipt","\u{1F319}":"ui/closed","\u{1F9CA}":"shop/congel","\u{1F4FA}":"shop/tele"};function oe(n,e=2.2){let t=[...n.matchAll(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu)].map(u=>u[0]),i=t.map(u=>DT[u.replace(/\uFE0F/g,"")]).find(Boolean)||(/[+]\s?\d.*F/.test(n)?"market/billets":""),s=n;t.forEach(u=>{s=s.replace(u,"")}),s=s.replace(/\s+/g," ").trim();let r=/[+]\s?\d/.test(s)?"gain":/😠|😤|🤢|🦊|🚨/.test(n)?"mal":s.includes("\xAB")?"dit":"",a=Pr.find(u=>u.t===s);if(a){a.reste=Math.max(a.reste,e+.6);return}let o=document.createElement("div");o.className=`notif ${r}`;let l=document.createElement("i"),c=document.createElement("span");for(i&&(l.innerHTML=`<img src="assets/${i}.webp" alt="">`),c.textContent=s,i&&o.append(l),o.append(c),_e("toast").prepend(o),Pr.unshift({el:o,t:s,reste:e+.6});Pr.length>3;)Pr.pop().el.remove();Yp=e}function NT(n){Yp>0&&(Yp-=n);for(let e of[...Pr])e.reste-=n,e.reste<.3&&e.el.classList.add("fin"),e.reste<=0&&(e.el.remove(),Pr.splice(Pr.indexOf(e),1))}var ni=new I(.4,0,6.3),Qv=-60,gi=new ke,jp=[];gi.position.copy(ni);Y.add(gi);var Zp={x0:ni.x-1.7,x1:ni.x+.7,z0:ni.z-.55,z1:ni.z+.55};{let n=Qe(6965802),e={parent:gi};if(Et("Charrette")){let t=Re({color:16777215,roughness:.95},"float g = nn(vec3(vB.x*4.0, vB.y*40.0, vB.z*40.0)), a = nn(vB*5.0); vec3 c = mix(vec3(0.20,0.105,0.045), vec3(0.47,0.30,0.155), g); c = mix(c, vec3(0.05,0.17,0.30), 0.75*smoothstep(0.52,0.60,a)*step(0.06,vB.y)); diffuseColor.rgb = c * (0.75 + 0.35*nn(vB*70.0));"),i=nt("Charrette",[1.33,.41,.91,.44],t),s=nt("Brancard",[1.42,.05,.8,0],Re({color:9211794,roughness:.5,metalness:.5},"diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28,0.10,0.04), smoothstep(0.45,0.7,nn(vB*26.0)));"));s.position.set(-1.25,.72,0),s.rotation.z=.03,gi.add(i,s);for(let r of[-.52,.52]){let a=new se(as("Roue"),Ju);a.scale.set(.98,.98,.55),a.position.set(0,.31,r),a.castShadow=!0,a.userData.z=!0,gi.add(a),jp.push(a)}Oe(.06,.06,1,5593180,0,.29,0,e);for(let r of[-.36,.36])Oe(.08,.14,.06,5593180,0,.33,r,e)}else{Oe(1.3,.05,.85,n,0,.45,0,e),Oe(1.3,.35,.04,n,0,.5,-.42,e),Oe(1.3,.35,.04,n,0,.5,.42,e),Oe(.04,.35,.85,n,.63,.5,0,e),Oe(.04,.35,.85,n,-.63,.5,0,e);for(let t of[-.5,.5]){let i=new se(new sn(.3,.3,.1,20),Qe(1710618));i.rotation.x=Math.PI/2,i.position.set(0,.3,t),i.castShadow=!0,gi.add(i),jp.push(i),Oe(1.1,.04,.04,9079434,-1.1,.75,t*.75,e)}}Fn.push(Zp)}var yl={Atti\u00E9k\u00E9:{make:Dx,h:.28,zone:"comptoir",ry:Math.PI/2},Oignons:{make:Nx,h:.38,zone:"comptoir"},Tomates:{make:Bx,h:.32,zone:"comptoir"},Piment:{make:Ux,h:.29,zone:"comptoir"},Huile:{make:()=>UT(),h:.42,zone:"huile"},Thon:{make:Ox,h:.21,zone:"poisson"}};function UT(){let n=new ke;if(Et("Bidon"))return n.add(je(new se,"Bidon",[.28,.42,.2,-.2],ip)),n;let e=new se(new ot(.28,.38,.18),Qe(15909424,.5));n.add(e);let t=new se(new sn(.035,.035,.05,10),Qe(12597547));t.position.set(.08,.21,0),n.add(t);let i=new se(new Lo(.05,.012,6,12,Math.PI),Qe(15909424));return i.position.set(-.05,.19,0),n.add(i),n}var Fh={Thon:"kg",Atti\u00E9k\u00E9:"kg",Oignons:"kg",Tomates:"kg",Piment:"kg",Huile:"L"};function Jp(n,e,t){let i=yl[n],s=i.make();s.traverse(o=>{o.castShadow=o.receiveShadow=!0});let r=t?Math.min(1.25,Math.max(.85,Math.cbrt(t/(n==="Piment"?1:5)))):1;s.scale.setScalar(r),s.position.copy(e).add(new I(0,i.h*r/2,0));let a=t||{Thon:3,Atti\u00E9k\u00E9:5,Oignons:5,Tomates:5,Piment:1,Huile:5}[n];return s.userData={name:n,sc:r,h:i.h*r,qty:a,unit:Fh[n],mouille:0},Y.add(s),ce.push({obj:s,label:()=>s.userData.gate?`Ramasser : ${n} g\xE2t\xE9`:`Prendre : ${n} ${s.userData.qty} ${Fh[n]}${s.userData.mouille>.3?" (mouill\xE9)":s.userData.nuits?" (\xE0 cuire aujourd'hui)":""}`,action:()=>BT(s),canUse:()=>!d.carrying&&!(cn.has(s)&&Ds.state!=="here")}),cn.add(s),s}var jn={comptoir:{label:"Ranger sous le comptoir",box:[le.x+.3,.3,le.z+.1,le.w-.6,.6,.7],slots:[-1.45,-1.04,-.63,-.22,.19,.6,1.01,1.42].map(n=>new I(le.x+n,Et("Comptoir")?.115:0,le.z-.02))},huile:{label:"Ranger l'huile",box:[-3.1,.3,1.5,.5,.6,.6],slots:[-.18,.18].map(n=>new I(-3.1,0,1.5+n))},poisson:{label:"Poser le carton de thon",box:[-2.55,.62,2.9,1.3,.9,.72],slots:[new I(-2.26,.225,2.9),new I(-2.84,.225,2.9)]}},nr=new Map;for(let[n,e]of Object.entries(jn)){e.items=e.slots.map(()=>null);let[t,i,s,r,a,o]=e.box,l=new se(new ot(r,a,o),new wi({visible:!1}));l.position.set(t,i,s),Y.add(l),ce.push({obj:l,label:()=>e.label,action:()=>OT(n),canUse:()=>d.carrying&&!d.carrying.userData.gate&&yl[d.carrying.userData.name]?.zone===n&&e.items.includes(null)}),ce.push({obj:l,label:()=>"Plus de place ici",action:()=>oe("\u{1F4E6} C'est plein. Pose le sac au sec, il servira quand une place se lib\xE8re.",3),canUse:()=>d.carrying&&yl[d.carrying.userData.name]?.zone===n&&!e.items.includes(null)})}var uv=n=>new I(ni.x-.42+n%3*.42,.48+Math.floor(n/6)*.42,ni.z-.18+Math.floor(n%6/3)*.36),cn=new Set,er=new Set;function ud(n){n.forEach((e,t)=>typeof e=="string"?Jp(e,uv(t)):Jp(e.name,uv(t),e.qty))}ud(["Atti\xE9k\xE9","Oignons","Tomates","Huile","Thon"]);function BT(n){d.carrying=n;let e=nr.get(n);e&&(jn[e.zone].items[e.i]=null,nr.delete(n),d.stock[n.userData.name]--,n.userData.name in d.kg&&(d.kg[n.userData.name]=Math.max(0,d.kg[n.userData.name]-(n.userData.qty||0)))),cn.delete(n),er.delete(n),ut.add(n),n.scale.setScalar(n.userData.sc*.5),n.position.set(.2,-.33,-.66),n.rotation.set(.15,n.userData.name==="Atti\xE9k\xE9"?.5:-.3,0),At()}function OT(n){let e=d.carrying,t=jn[n],i=t.items.indexOf(null);if(ut.remove(e),Y.add(e),e.position.copy(t.slots[i]).add(new I(0,e.userData.h/2,0)),e.scale.setScalar(e.userData.sc),e.rotation.set(0,(yl[e.userData.name].ry||0)+Math.random()*.2-.1,0),t.items[i]=e,nr.set(e,{zone:n,i}),e.userData.mouille){let s=+(e.userData.qty*Math.max(0,e.userData.mouille-d0)*.6).toFixed(1);e.userData.qty=+(e.userData.qty-s).toFixed(2),e.userData.mouille=0,Jh(e),s>0&&oe(`\u{1F4A7} ${xe("SAC_MOUILLE")} \u2212${s} ${Fh[e.userData.name]}`,3.5)}d.carrying=null,d.stock[e.userData.name]=(d.stock[e.userData.name]||0)+1,e.userData.name in d.kg&&(d.kg[e.userData.name]+=e.userData.qty||0),oe(`Rang\xE9 : ${e.userData.name} \u2714`),At()}function FT(){let n=d.carrying;if(n.userData.kind){XT(n);return}ut.remove(n),Y.add(n),n.scale.setScalar(n.userData.sc||1);let e=new I;ut.getWorldDirection(e),e.y=0,e.normalize(),n.position.set(re.x+e.x*.8,n.userData.h/2,re.z+e.z*.8),n.rotation.set(0,Math.atan2(e.x,e.z),0),er.add(n),d.carrying=null,At()}function E0(n=!d.open){if(n&&d.dayStarted&&d.min>=gh-5){oe("\u{1F319} Il est tard. T\xE9l\xE9phone \u2192 Comptes, puis va dormir.",3);return}if(d.open=n,Or.material=n?$p.open:$p.closed,Ua=1,it(n?"level":"pop"),n){if(cl=3,!d.dayStarted){let e=mh(d.day,d.level).mot;e&&setTimeout(()=>oe(`\u{1F4C8} ${e}`,5),1800)}d.dayStarted=!0,oe(`\u{1FAA7} ${ds} est ouvert !`)}else oe(Lt.length?"\u{1FAA7} Ferm\xE9. Sers les derniers clients, puis fais les comptes.":"\u{1FAA7} Ferm\xE9.");At()}var Ua=0;ce.push({obj:Or,label:()=>d.open?"Fermer la boutique":"Ouvrir la boutique",action:()=>E0(),canUse:()=>!d.carrying});_e("stateBox").addEventListener("pointerdown",n=>{n.stopPropagation(),it("tap"),E0()});ce.push({obj:od,label:()=>`Remplir le faitout (${Math.round(d.potOil/ka*100)} %) \xB7 r\xE9serve ${d.kg.Huile.toFixed(1)} L`,action:()=>{let n=Math.min(ka-d.potOil,d.kg.Huile);if(n<=0){oe("Plus d'huile en r\xE9serve : commande au March\xE9 \u{1F4F1}");return}gd("Huile",n),d.potOil+=n,Dl(),oe(`Faitout rempli \u{1F6E2}\uFE0F (+${n.toFixed(1)} L)`)},canUse:()=>!d.carrying&&d.potOil<ka*.85});ce.push({obj:od,label:()=>"Poste friture",action:()=>oe(vt?"C'est l'apprenti qui grille \u{1F525}":"Pas d'apprenti\u2026 personne pour griller !"),canUse:()=>!d.carrying});ce.push({obj:Vv,label:()=>`R\xE9serve d'huile : ${d.kg.Huile.toFixed(1)} L`,action:()=>oe("Pour remplir le faitout, vise le faitout les mains vides \u{1F6E2}\uFE0F"),canUse:()=>!d.carrying});gs.forEach((n,e)=>ce.push({obj:n,label:()=>`Bac \xE0 ${ti[e]} F (${un[e].length} morceaux)`,action:()=>oe(un[e].length?"Prends d'abord une assiette \u{1F37D}\uFE0F":"Bac vide : prends le poisson grill\xE9 dans la passoire"),canUse:()=>!d.carrying}));var re={x:.2,z:.2,yaw:Math.PI,pitch:-.35,r:.28,eye:1.62,speed:2.4},qa={x:0,y:0},Ci={};function zT(){Math.abs(re.x)>Pt/2-.2-re.r&&(re.z=Math.max(tt/2+re.r,re.z));let n=re.z>tt/2?11:Pt/2-.2-re.r;re.x=Math.max(-n,Math.min(n,re.x)),re.z=Math.max(-tt/2+.15+re.r,Math.min(ri-.3,re.z));for(let e of Fn){let t=Math.max(e.x0,Math.min(e.x1,re.x)),i=Math.max(e.z0,Math.min(e.z1,re.z)),s=re.x-t,r=re.z-i,a=s*s+r*r;if(a<re.r*re.r){let o=Math.sqrt(a)||1e-4;re.x=t+s/o*re.r,re.z=i+r/o*re.r}}}var Dr=_e("joy"),wh=_e("joyBase"),zh=_e("joyKnob"),Hh=null,ll={x:0,y:0};Dr.addEventListener("pointerdown",n=>{Hh=n.pointerId,Dr.setPointerCapture(n.pointerId),ll={x:n.clientX,y:n.clientY},wh.style.display=zh.style.display="block",wh.style.left=`${n.clientX-60}px`,wh.style.top=`${n.clientY-60-Dr.getBoundingClientRect().top}px`,e_(n)});function e_(n){let e=n.clientX-ll.x,t=n.clientY-ll.y,i=Math.hypot(e,t),s=50;i>s&&(e*=s/i,t*=s/i),qa.x=e/s,qa.y=t/s,zh.style.left=`${ll.x+e-27}px`,zh.style.top=`${ll.y+t-27-Dr.getBoundingClientRect().top}px`}Dr.addEventListener("pointermove",n=>{n.pointerId===Hh&&e_(n)});var t_=n=>{n.pointerId===Hh&&(Hh=null,qa.x=qa.y=0,wh.style.display=zh.style.display="none")};Dr.addEventListener("pointerup",t_);Dr.addEventListener("pointercancel",t_);var bl=_e("look"),kh=null,Ah=null;bl.addEventListener("pointerdown",n=>{kh=n.pointerId,bl.setPointerCapture(n.pointerId),Ah={x:n.clientX,y:n.clientY}});bl.addEventListener("pointermove",n=>{if(n.pointerId!==kh)return;let e=n.pointerType==="touch"?.0055:.004;re.yaw-=(n.clientX-Ah.x)*e,re.pitch=Math.max(-1.3,Math.min(1.2,re.pitch-(n.clientY-Ah.y)*e)),Ah={x:n.clientX,y:n.clientY}});var n_=n=>{n.pointerId===kh&&(kh=null)};bl.addEventListener("pointerup",n_);bl.addEventListener("pointercancel",n_);window.addEventListener("keydown",n=>{Ci[n.key.toLowerCase()]=!0,n.key.toLowerCase()==="e"&&T0(),n.key.toLowerCase()==="r"&&R0()});window.addEventListener("keyup",n=>{Ci[n.key.toLowerCase()]=!1});var Kp=new gr;Kp.far=2.6;var cs=null;function i_(){if(rn||ps.on){cs=null,_e("act").style.display="none";return}Kp.setFromCamera(new Fe(0,0),ut);let n=ce.filter(i=>i.obj!==d.carrying&&i.obj.visible!==!1).map(i=>i.obj),e=Kp.intersectObjects(n,!0);cs=null;for(let i of e){let s=i.object;for(;s&&!ce.some(a=>a.obj===s);)s=s.parent;let r=ce.find(a=>a.obj===s&&a.canUse());if(r){cs=r;break}}let t=_e("act");if(cs)t.textContent=LT(cs.label()),t.style.display="block",_e("target").textContent="";else if(d.carrying){let i=d.carrying.userData.kind,s=d.carrying.userData.refillOf?null:{plate:["fish","att","garni","oil"].some(r=>d.carrying.userData[r])?"Vider l'assiette":"Reposer l'assiette",sachet:"Jeter le sachet",carafe:"Remettre la carafe",seau:"Vider le seau",dirty:"Poser les assiettes ici",ordures:null,fish:"Remettre dans la passoire"}[i]||(i?null:"Poser");t.textContent=s||"",t.style.display=s?"block":"none",_e("target").textContent=""}else t.style.display="none",_e("target").textContent=""}function T0(){rn||ps.on||(it("tap"),cs?cs.action():d.carrying&&FT())}_e("swap").addEventListener("pointerdown",n=>{n.stopPropagation(),R0()});_e("act").addEventListener("pointerdown",n=>{n.stopPropagation(),T0()});var HT=Et("Thon_A")?rp:Qe(11887914,.6),kT=0,Ka=()=>je(new se(new ot(.13,.05,.08),HT),"Thon_"+"ABC"[kT++%3],[.125,.082,.094,-.036]),Gh=[.78,.98,1.18,1.38],w0=n=>{let e=0;for(;e<Gh.length&&n>=Gh[e];)e++;return e},GT=n=>["tout petit","petit","moyen","gros","tr\xE8s gros"][w0(n)],VT=()=>.62+Math.pow(Math.random(),1.3)*1;function $a(n,e){n.scale.setScalar(.72+e*.45)}var A0=6,un=ti.map((n,e)=>[0,1,2].map(()=>e===0?.7:e===4?1.45:(Gh[e-1]+Gh[e])/2)),WT=gs.map((n,e)=>{let t=[];for(let i=0;i<A0;i++){let s=Ka();s.position.set(n.position.x+[-.1,.09,-.08,.1,0,.02][i],It+[.09,.09,.09,.09,.145,.15][i],le.z+.19+[-.065,-.07,.07,.06,-.03,.06][i]),s.rotation.set(0,(i*1.7+e)%3-1.5,i%3===2?.2:1.05+.3*Math.sin(i*5+e),"YXZ"),s.castShadow=!0,Y.add(s),t.push(s)}return t}),s_=8,Sn=[];je(Oe(.66,.8,.52,8014374,-2.2,0,-.25,{solid:!0}),"Poste",null,Et("Poste")&&Qn);var Ks=id(.62,.19,.54,2068302,-2.2,.8,-.25),Ll=[];for(let n=0;n<s_;n++){let e=Ka();e.position.set(-2.2+[-.12,.08,-.05,.13,0,-.1,.1,.01][n],.8+(n<4?.095:n<7?.155:.205),-.25+[-.07,-.09,.08,.06,0,.03,-.02,.02][n]),e.rotation.set(0,n*1.9%3-1.5,n%3===2?.2:1.1+.3*Math.sin(n*5),"YXZ"),e.castShadow=!0,Y.add(e),Ll.push(e)}function r_(n){let e=Ka();return $a(e,n),e.userData={kind:"fish",icon:"\u{1F41F}",name:`Morceau ${GT(n)}`,h:.05,size:n},e}var bn=6;function hv(){return bn}var qT=()=>(1+.035*Object.keys(d.up).length+(d.up.enseigne?.12:0)+(d.up.sono?.08:0)+(d.up.facade?.1:0)+Math.min(.3,.03*d.fidelity)+.06*(d.level-1))*bp(d.min)*(si.rain>.5?.8:1)*(o_()?1.5:1),a_=()=>1+Object.keys(d.up).reduce((n,e)=>n+(av[e]||0),0)-(xh(d.min)>.5&&!d.up.lampes?.12:0),o_=()=>!!d.up.tele&&d.level>=7&&d.day%3===0&&d.min>1140;function Dt(){WT.forEach((n,e)=>n.forEach((t,i)=>{t.visible=i<un[e].length,t.visible&&$a(t,un[e][i])})),Ll.forEach((n,e)=>{n.visible=e<Sn.length,n.visible&&$a(n,Sn[e])});{let n=Math.min(1,.25+d.served*.05+(d.min-js)/900);for(let e of[...gs,Ks])if(e.userData.passoire){let t=e===Ks?Math.min(1,n+.35):n;e.userData.passoire.userData.gras.value=t,e.userData.flaque.scale.set(.36*(.55+.45*t),1,.27*(.55+.45*t))}}ja.children.forEach((n,e)=>{n.visible=e<bn}),Zv.forEach((n,e)=>{n.visible=e<d.trempe&&!document.body.classList.contains("lave")}),jv.forEach((n,e)=>{n.visible=e+5<d.trempe}),Rr.visible=d.garnis>0,Rr.userData.des&&(Rr.userData.des.count=Math.min(70,Math.round(d.garnis*9))),Rr.scale.y=.5+Math.min(1,d.garnis/8)*.8,Rr.position.y=It+.018+Math.min(1,d.garnis/8)*.03,typeof qp<"u"&&(qp.forEach((n,e)=>{n.visible=e<Math.ceil(d.cubes/3)}),kv.forEach((n,e)=>{n.visible=e<Math.ceil(d.mayoSachets/2)}))}Dt();function $T(n){let e=[Gt(n.kind==="sachet"?"ui/sachet_garba":"shop/assiettes")];return n.fish&&e.push(Gt("ui/fish",n.fish)),n.gift&&e.push(Gt("ui/cadeau")),n.att&&e.push(Gt("market/attieke",n.att)),n.garni&&e.push(Gt("market/oignon")+Gt("market/tomate")),n.cube&&e.push(Gt("ui/cube_wrap",`\xD7${n.cube}`)),n.mayo&&e.push(Gt("ui/mayo_sachet",`\xD7${n.mayo}`)),n.egg&&e.push(Gt("market/oeufs",`\xD7${n.egg}`)),n.water&&e.push(Gt("market/eau",`\xD7${n.water}`)),n.bottle&&e.push(Gt("market/bidon",`\xD7${n.bottle}`)),n.oil&&e.push(Gt("market/huile")),n.tied&&(e[0]=Gt("ui/sachet_noir")),e.length>1?e.join(""):`${e[0]}<b>vide</b>`}function l_(n){let e=[];n.fish&&e.push(`\u{1F41F} ${n.fish}`),n.gift&&e.push("\u{1F381}"),n.att&&e.push(`atti\xE9k\xE9 ${n.att}`),n.garni&&e.push("\u{1F9C5}\u{1F345}"),n.cube&&e.push(`cube\xD7${n.cube}`),n.mayo&&e.push(`mayo\xD7${n.mayo}`),n.egg&&e.push(`\u0153uf\xD7${n.egg}`),n.water&&e.push(`eau\xD7${n.water}`),n.bottle&&e.push(`bidon\xD7${n.bottle}`),n.oil&&e.push("huile");let t=n.tied?"Sachet noir \u{1F6CD}\uFE0F":n.kind==="sachet"?"Sachet":"Assiette";return n.tied?`${t} : ${e.join(" \xB7 ")}`:e.length?`${t} : ${e.join(" \xB7 ")}`:`${t} vide`}function c_(n="plate"){let e=new ke,t=n==="plate"?new se(new sn(.13,.1,.025,24),Pa):new se(new sn(.15,.12,.2,16,1,!0),new Be({color:16777215,transparent:!0,opacity:.35,roughness:.15,side:xt}));n==="plate"?je(t,"Assiette",[.27,.032,.27,-.0125]):t.position.y=.09,e.add(t);let i=new se(new sn(.1,.1,.004,16),new Be({color:14195242,transparent:!0,opacity:.7,roughness:.1}));i.position.y=.1,i.visible=!1,e.add(i);let s=new se(new Fi(.16,14,10),Qe(1118481,.35));s.scale.set(1,.9,.8),s.position.y=.1,s.visible=!1,e.add(s);let r=new se(new Fi(.1,16,10,0,Math.PI*2,0,Math.PI/2),Qe(15985362,.9));je(r,"Attieke",[.2,.085,.2,0],Et("Attieke")&&tl),r.position.y=.012,r.visible=!1,e.add(r);let a=Ka();a.position.set(.02,.06,0),a.visible=!1,e.add(a);let o=nh(26,.062,.016,9,.75);return o.position.set(-.012,.082,.012),o.visible=!1,e.add(o),e.userData={kind:n,icon:n==="plate"?"\u{1F37D}\uFE0F":"\u{1F6CD}\uFE0F",name:"",h:.03,fish:0,att:0,garni:!1,cube:0,mayo:0,egg:0,water:0,bottle:0,oil:!1,tied:!1,parts:{mound:r,fish:a,garni:o,oil:i,bag:s,disc:t}},e.userData.name=l_(e.userData),e.traverse(l=>{l.castShadow=!0}),e}function _i(n){let e=n.userData;e.parts.mound.visible=e.att>0,e.parts.mound.scale.setScalar(.7+e.att/300),e.parts.fish.visible=e.fish>0,e.fish&&$a(e.parts.fish,e.fishSize),e.parts.garni.visible=e.garni&&!e.tied,e.parts.oil.visible=e.oil&&!e.tied,e.parts.bag.visible=e.tied;for(let t of["mound","fish","disc"])e.tied&&(e.parts[t].visible=!1);e.parts.gift&&(e.parts.gift.visible=!e.tied),e.name=l_(e),At()}var Qp=()=>2+(d.up.plateau?2:0);function hd(){d.second.forEach((n,e)=>{n.position.set(-.27+e*.03,-.36+e*.09,-.62-e*.03),n.rotation.set(.3,.4,0)}),_e("swap").style.display=d.second.length?"flex":"none",_e("swapN").textContent=d.second.length}function xs(n){d.carrying&&d.carrying!==n&&d.second.unshift(d.carrying),d.carrying=n,ut.add(n),n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),hd(),At()}function u_(n){d.carrying=n,n.position.set(.1,-.33,-.55),n.rotation.set(.35,0,0),hd(),At()}function Yn(){let n=d.carrying;return n.userData.kind==="seau"&&(Is.visible=!0),ut.remove(n),d.carrying=null,d.second.length?u_(d.second.shift()):(hd(),At()),n}function R0(){if(!d.second.length)return;let n=d.carrying,e=d.second.pop();d.second.unshift(n),u_(e),it("tap")}var C0=()=>!d.carrying||["plate","sachet"].includes(d.carrying.userData.kind)&&1+d.second.length<Qp();function Ml(n){let e=n.userData;(e.pileMeshes||=[]).forEach(t=>n.remove(t)),e.pileMeshes=[];for(let t=1;t<e.pile;t++){let i=new se(e.parts.disc.geometry,e.parts.disc.material);i.position.set(Math.sin(t*3)*.012,-.034*t,0),i.rotation.y=t,n.add(i),e.pileMeshes.push(i)}e.name=e.pile>1?`${e.pile} assiettes sales`:"Assiette sale",At()}function P0(n){let e=n.userData;delete e.refillOf,Object.assign(e,{kind:"dirty",pile:1,icon:"\u{1F37D}\uFE0F",name:"Assiette sale"}),e.parts.garni.visible=e.parts.oil.visible=!1,e.parts.gift&&(e.parts.gift.visible=!1),e.parts.fish.scale.set(.5,.4,.3),e.parts.mound.scale.setScalar(.35)}function XT(n){if(n.userData.refillOf){oe("Rapporte son assiette au client qui attend \u{1F64B}");return}if(n.userData.kind==="fish"){Yn(),Sn.push(n.userData.size),Dt();return}if(n.userData.kind==="carafe"){Yn(),B_(n);return}if(n.userData.kind==="seau"){Yn(),oe("Seau vid\xE9 par terre\u2026 \u{1F4A6}");return}if(n.userData.kind==="sachet"){Yn(),oe(xe("VIDER_ASSIETTE"));return}if(n.userData.kind==="ordures"){oe("Va jeter le sac dans le grand bac vert de la rue \u{1F5D1}\uFE0F");return}if(n.userData.kind==="dirty"){let t=new I;ut.getWorldDirection(t),t.y=0,t.normalize(),h_(re.x+t.x*.6,.012,re.z+t.z*.6);return}let e=n.userData;if(e.fish||e.att||e.garni||e.oil){P0(n),e.parts.fish.visible=e.parts.mound.visible=!1,L0(1),oe(xe("VIDER_ASSIETTE")),At();return}Yn(),bn++,Dt()}var Zn=()=>d.carrying&&(d.carrying.userData.kind==="plate"||d.carrying.userData.kind==="sachet")&&!d.carrying.userData.tied;ce.push({obj:x0,label:()=>"Prendre un sachet (\xE0 emporter)",action:()=>xs(c_("sachet")),canUse:C0});ce.push({obj:od,label:()=>"Verser l'huile du poisson",action:()=>{d.carrying.userData.oil=!0,d.potOil=Math.max(0,d.potOil-xv),Dl(),_i(d.carrying)},canUse:()=>Zn()&&!d.carrying.userData.oil&&d.carrying.userData.fish>0&&d.potOil>=xv});ce.push({obj:v0,label:()=>"Attacher + sachet noir",action:()=>{d.carrying.userData.tied=!0,d.carrying.userData.icon="\u{1F6CD}\uFE0F",_i(d.carrying)},canUse:()=>Zn()&&d.carrying.userData.kind==="sachet"&&d.carrying.userData.fish>0});ce.push({obj:ja,label:()=>`${d.carrying?"Prendre une 2e assiette":"Prendre une assiette"} (${bn})`,action:()=>{bn--,Dt(),xs(c_())},canUse:()=>C0()&&bn>0});ce.push({obj:ja,label:()=>"Plus d'assiette propre !",action:()=>oe(`\u{1F37D}\uFE0F ${xe("PLUS_ASSIETTES")} ${d.trempe?"Va \xE0 la bassine \u{1F9FD}":"D\xE9barrasse les tables"}`,3),canUse:()=>C0()&&bn<=0});gs.forEach((n,e)=>ce.push({obj:n,label:()=>`Poisson de ${ti[e]} F (${un[e].length})`,action:()=>{let t=un[e].shift();Dt(),d.carrying.userData.fish=ti[e],d.carrying.userData.fishSize=t,_i(d.carrying)},canUse:()=>Zn()&&!d.carrying.userData.fish&&un[e].length>0}));ce.push({obj:gs[0],label:()=>"\u{1F381} Ajouter un poisson cadeau",action:()=>{let n=un[0].shift();Dt();let e=d.carrying.userData;e.gift=1;let t=Ka();$a(t,n),t.position.set(.07,.07,.04),t.rotation.y=.8,d.carrying.add(t),e.parts.gift=t,_i(d.carrying)},canUse:()=>Zn()&&d.carrying.userData.fish>0&&!d.carrying.userData.gift&&!d.carrying.userData.refillOf&&un[0].length>0});ce.push({obj:Ks,label:()=>`Prendre un morceau (${Sn.length})`,action:()=>{let n=Sn.shift();Dt();let e=r_(n);xs(e),e.position.set(.1,-.3,-.5)},canUse:()=>!d.carrying&&Sn.length>0});Ll.forEach(n=>ce.push({obj:n,label:()=>`Prendre un morceau (${Sn.length})`,action:()=>{let e=Sn.shift();Dt();let t=r_(e);xs(t),t.position.set(.1,-.3,-.5)},canUse:()=>!d.carrying&&Sn.length>0}));gs.forEach((n,e)=>ce.push({obj:n,label:()=>`Mettre au bac de ${ti[e]} F`,action:()=>{let t=Yn();un[e].push(t.userData.size),d.tut.binned++,Dt()},canUse:()=>d.carrying&&d.carrying.userData.kind==="fish"&&un[e].length<A0}));ce.push({obj:sd,label:()=>`Atti\xE9k\xE9 +50 F (${d.carrying.userData.att} F)`,action:()=>{d.carrying.userData.att+=50,gd("Atti\xE9k\xE9",s0),_i(d.carrying)},canUse:()=>Zn()&&d.carrying.userData.att<300&&d.kg.Atti\u00E9k\u00E9>=s0});ce.push({obj:sd,label:()=>"\u{1F35A} Plus d'atti\xE9k\xE9 !",action:()=>oe("La bassine est vide : range un sac d'atti\xE9k\xE9 sous le comptoir ou commande au March\xE9 \u{1F4F1}"),canUse:()=>Zn()&&d.kg.Atti\u00E9k\u00E9<s0});var dd=4,YT=12,vh=()=>Object.keys(Xh).filter(n=>d.kg[n]<Xh[n]*dd),I0=new se(new ot(.46,.12,.3),new wi({visible:!1}));I0.position.copy(yn).add(new I(.05,.05,0));Y.add(I0);ce.push({obj:rd,label:()=>`Oignon-tomate-piment (${d.garnis})`,action:()=>{let n=d.carrying.userData;n.garni=!0,n.tombe=.45,d.garnis--,Dt(),_i(d.carrying),it("frotte"),Mn.jet(_l+.05,It+.14,le.z-.36,15323106,4,{force:.5,monte:.8,taille:.007}),Mn.jet(_l+.05,It+.14,le.z-.36,14168090,4,{force:.5,monte:.8,taille:.007})},canUse:()=>Zn()&&!d.carrying.userData.garni&&d.garnis>0});for(let n of[I0,rd])ce.push({obj:n,label:()=>`Couper oignon et tomate (${d.garnis} au bol)`,action:()=>jT(),canUse:()=>(!d.carrying||Zn())&&d.garnis+dd<=YT&&!vh().length}),ce.push({obj:n,label:()=>vh().length?`Plus assez : ${vh().join(", ").toLowerCase()}`:`Bol plein (${d.garnis} parts)`,action:()=>oe(vh().length?"\u{1F9C5} Commande au March\xE9 et range les sacs sous le comptoir":"\u{1F9C5} Le bol est plein, sers d'abord"),canUse:()=>!d.carrying||Zn()});ce.push({obj:Il,label:()=>`Cube +1 (${d.carrying.userData.cube})`,action:()=>{d.carrying.userData.cube++,d.cubes--,Dt(),_i(d.carrying)},canUse:()=>Zn()&&d.carrying.userData.cube<3&&d.cubes>0});ce.push({obj:Ps,label:()=>`Sachet d'eau +1 (${d.waterSachets} dans la glaci\xE8re)`,action:()=>{d.waterSachets--,d.carrying.userData.water=(d.carrying.userData.water||0)+1,_i(d.carrying)},canUse:()=>d.carrying&&(d.carrying.userData.kind==="plate"||d.carrying.userData.kind==="sachet")&&d.waterSachets>0&&(d.carrying.userData.water||0)<3});ce.push({obj:Ps,label:()=>`Glaci\xE8re : ${d.waterSachets} sachets d'eau`,action:()=>oe(d.waterSachets?"Prends une assiette ou un sachet d'abord":"Plus d'eau ! Commande des sachets au March\xE9 \u{1F4F1}"),canUse:()=>!d.carrying});ce.push({obj:b0,label:()=>`Mayo +1 (${d.carrying.userData.mayo})`,action:()=>{d.carrying.userData.mayo++,d.mayoSachets--,Dt(),_i(d.carrying)},canUse:()=>Zn()&&d.carrying.userData.mayo<2&&d.mayoSachets>0});ce.push({obj:Il,label:()=>"Plus de cubes !",action:()=>oe("Commande une bo\xEEte de cubes au March\xE9 \u{1F4F1}"),canUse:()=>Zn()&&d.cubes<=0});ce.push({obj:b0,label:()=>"Plus de mayo !",action:()=>oe("Commande un carton de sachets de mayo au March\xE9 \u{1F4F1}"),canUse:()=>Zn()&&d.mayoSachets<=0});var Rh=[];function h_(n,e,t){let i=Yn(),s=i.userData;Y.add(i),i.position.set(n,e+.034*(s.pile-1),t),i.rotation.set(0,Math.random()*3,0),i.scale.setScalar(1),Rh.push(i),it("pop"),Math.random()<.5&&oe(`\u{1F37D}\uFE0F ${xe("ASSIETTES_POSEES")}`);let r={obj:i,label:()=>`Reprendre la vaisselle (${s.pile})`,canUse:()=>!d.carrying||d.carrying.userData.kind==="dirty"&&d.carrying.userData.pile+s.pile<=6,action:()=>{ce.splice(ce.indexOf(r),1),Rh.splice(Rh.indexOf(i),1),Y.remove(i),d.carrying?(d.carrying.userData.pile+=s.pile,Ml(d.carrying)):(xs(i),Ml(i))}};return ce.push(r),i}function fd(n){d.trempe+=n,d.trempe>=9&&oe(`\u{1F37D}\uFE0F ${xe("ASSIETTES_TROP")}`,3),Dt(),Cn.userData.eau.onde.value=1,it("eau"),Mn.jet(2.24,.8,3,15398651,12,{force:1,monte:1.4})}var Mn=new Ku(Y),pd=new Qu(Y),ps=sv({camera:ut,scene:Y,eclats:Mn,sfx:it,el:_e("lave"),force:()=>d.up.savon?1.8:1,salit:()=>d.up.evier?0:d.up.bassines?.5:1,bassins:{savon:{pos:new I(2.24,.765,3),eau:Cn.userData.eau},clair:{pos:new I(2.96,.765,3),eau:$i.userData.eau}},reste:()=>d.trempe,prendre:()=>d.trempe<=0?!1:(d.trempe--,Dt(),!0),propre:()=>{bn++,d.tut.washed++,Dt(),At()},rendre:()=>{d.trempe++,Dt()},fermer:n=>{p_(),Za.visible=!0,Dt(),n&&oe(`\u2728 ${n} assiette${n>1?"s":""} propre${n>1?"s":""}`),Cn.userData.eau.sale.value>.75&&oe(`\u{1FAA3} ${xe("EAU_SALE")} Prends le seau`,3)}}),Sp=()=>Cn.userData.eau.sale.value>=.95;for(let n of[$v,Cn,Xv,$i,qv,PT])ce.push({obj:n,label:()=>`Poser \xE0 tremper (${d.carrying.userData.pile})`,action:()=>{let e=Yn();fd(e.userData.pile),d.trempe<9&&Math.random()<.6&&oe(`\u{1F37D}\uFE0F ${xe("ASSIETTES_POSEES")}`)},canUse:()=>d.carrying?.userData.kind==="dirty"}),ce.push({obj:n,label:()=>Sp()?"\u{1FAA3} Eau trop sale !":`Laver la vaisselle (${d.trempe})`,action:()=>{Sp()?oe(`\u{1FAA3} ${xe("EAU_SALE")} Remplis le seau au robinet`,3):(Za.visible=!1,ps.start())},canUse:()=>!d.carrying&&(d.trempe>0||Sp())}),ce.push({obj:n,label:()=>"Changer l'eau des bassines",action:()=>{Yn(),Cn.userData.eau.sale.value=$i.userData.eau.sale.value=0,Cn.userData.eau.onde.value=$i.userData.eau.onde.value=1,Mn.jet(2.6,.85,3,11066608,26,{force:1.6,monte:1.8,taille:.012}),it("eau"),oe("\u{1F4A7} Eau propre dans les bassines")},canUse:()=>d.carrying?.userData.kind==="seau"&&Cn.userData.eau.sale.value>.1});vi.forEach(n=>ce.push({obj:n.mesh,label:()=>`Poser la pile ici (${d.carrying.userData.pile})`,action:()=>h_(n.x+(Math.random()-.5)*.5,.735,-2.72),canUse:()=>d.carrying?.userData.kind==="dirty"&&n.enabled}));var Fa=10,e0=4;function md(){let n=d.ordures/Fa;Mp.visible=n>.02,Mp.position.y=.08+n*.5,Mp.scale.setScalar(.82+n*.25)}function L0(n){let e=d.ordures;d.ordures=Math.min(Fa,d.ordures+n),md(),d.ordures>=Fa&&e<Fa&&oe(`\u{1F5D1}\uFE0F ${xe("POUBELLE_PLEINE")}`,3)}md();ce.push({obj:M0,label:()=>"Vider la pelle",action:()=>{L0(d.pelle),d.pelle=0,Mn.jet(3.18,.65,1.55,6967344,14,{force:.5,monte:.8}),it("balai"),At()},canUse:()=>!d.carrying&&d.pelle>0&&d.ordures<Fa});ce.push({obj:M0,label:()=>d.ordures>=Fa?"Pleine ! Sortir le sac":`Sortir le sac (${d.ordures*10} %)`,action:()=>{let n=new ke,e=nt("Sac_Legumes",[.34,.42,.32,-.2],new Be({color:789518,roughness:.28}));n.add(e),n.userData={kind:"ordures",icon:"\u{1F5D1}\uFE0F",name:"Sac d'ordures",h:.4},d.ordures=0,md(),xs(n),n.scale.setScalar(.55),n.position.set(.22,-.34,-.62)},canUse:()=>!d.carrying&&d.ordures>=5});ce.push({obj:M0,label:()=>`Poubelle ${d.ordures*10} %`,action:()=>oe("\u{1F5D1}\uFE0F On y vide la pelle. \xC0 moiti\xE9 pleine, tu peux sortir le sac."),canUse:()=>!d.carrying&&d.ordures<5&&!d.pelle});ce.push({obj:Jv,label:()=>"Jeter le sac g\xE2t\xE9",action:()=>{let n=d.carrying;ut.remove(n),d.carrying=null;let e=ce.findIndex(t=>t.obj===n);e>=0&&ce.splice(e,1),it("pop"),At(),oe("\u{1F5D1}\uFE0F Jet\xE9. La prochaine fois, rentre les sacs avant la pluie.",3)},canUse:()=>d.carrying?.userData.gate});ce.push({obj:Jv,label:()=>"Jeter le sac d'ordures",action:()=>{Yn(),it("pop"),oe("\u{1F5D1}\uFE0F Ordures jet\xE9es, c'est propre !")},canUse:()=>d.carrying?.userData.kind==="ordures"});var rn=null,za=up(),Ha=hp();za.visible=Ha.visible=!1;Y.add(za,Ha);var Ep=12,mi=nh(44,.07,.022,21,.9);mi.visible=!1;Y.add(mi);var d_=new I,f_=new ui,dv=new I,fv=new ui,pv=new Oi(0,0,0,"YXZ"),Ch=0;function p_(){d_.copy(ut.position),f_.copy(ut.quaternion),Ch=.35}function jT(){d.carrying&&(d.carrying.visible=!1),d.second.forEach(n=>{n.visible=!1});for(let n in Xh)gd(n,Xh[n]*dd);rn={type:"coupe",t:0,duree:99,coups:0,lame:0,auto:.5,verse:0},document.body.classList.add("coupe"),mi.visible=!0,mi.position.copy(yn).add(new I(-.02,.022,.02)),mi.userData.des&&(mi.userData.des.count=0)}addEventListener("pointerdown",()=>{rn?.type==="coupe"&&rn.t>.25&&(rn.tape=!0)},!0);function ZT(n,e){let t=Ar,i=n.coups<5?0:n.coups<10?1:2,s=[t.oignon,t.tomate,t.piment][i],r=[[-.05,.03],[.06,.05],[0,-.075]][i],a=(n.coups-i*5)/(i<2?5:2);n.auto-=e,n.lame<=0&&n.coups<Ep&&(n.tape||n.auto<=0)&&(n.lame=.16,n.auto=.42,n.frappe=!1),n.tape=!1;let o=yn.x+r[0]-.038+a*.07,l=yn.z+r[1]-.075;if(n.coups<Ep){let u=.075;if(n.lame>0){n.lame-=e;let h=1-n.lame/.16;if(u=h<.45?.075*(1-h/.45):.075*((h-.45)/.55),h>=.45&&!n.frappe){n.frappe=!0,n.coups++,it("coupe");let f=i===1?14697770:i?12063764:15785194;Mn.jet(o,It+.05,yn.z+r[1],f,5,{force:.55,monte:.7,taille:.006});let m=Math.max(.06,1-(n.coups-i*5)/(i<2?5:2));s.scale.x=m,s.position.x=yn.x+r[0]+(1-m)*.04,mi.userData.des&&(mi.userData.des.count=Math.round(n.coups/Ep*44)),m<.1&&(s.visible=!1),n.coups===5&&Math.random()<.45&&oe(`\u{1F622} ${xe("OIGNON_COUPE")}`,2.6)}}os.position.set(o,It+.045+u,l),os.rotation.set(0,-Math.PI/2,u*1.6)}else{n.verse+=e/.7;let u=Math.min(1,n.verse),h=u*u*(3-2*u);if(mi.position.set(yn.x-.02+(_l-yn.x+.02)*h,It+.022+Math.sin(h*Math.PI)*.09+h*.03,yn.z+.02*(1-h)),mi.scale.setScalar(1-h*.2),os.position.set(mi.position.x+.09,It+.05+Math.sin(h*Math.PI)*.08,yn.z-.05),os.rotation.set(0,-Math.PI/2,0),u>=1){rn=null,document.body.classList.remove("coupe"),p_(),mi.visible=!1,mi.scale.setScalar(1),d.garnis+=dd,d.tut.coupe=(d.tut.coupe||0)+1,Dt(),it("pop"),[t.oignon,t.tomate,t.piment].forEach((f,m)=>{f.visible=!0,f.scale.x=1,f.position.x=yn.x+[-.05,.06,0][m]}),os.rotation.set(Math.PI/2,0,.12),os.position.set(yn.x+.02,It+.034,yn.z-.035),d.carrying&&(d.carrying.visible=!0),d.second.forEach(f=>{f.visible=!0});return}}dv.set(yn.x+.02,It+.44,yn.z-.27),pv.set(-1.02,Math.PI,0),fv.setFromEuler(pv);let c=Math.min(1,e*8);ut.position.lerp(dv,c),ut.quaternion.slerp(fv,c)}function m_(n){sp.value+=n,Mn.update(n),pd.update(n),ps.update(n);for(let i of[d.carrying,...d.second])if(i?.userData.tombe>0){let s=i.userData;s.tombe=Math.max(0,s.tombe-n),s.parts.garni.position.y=.082+(s.tombe/.45)**2*.16}if(Ua>0&&(Ua=Math.max(0,Ua-n*1.6),Or.rotation.y=Ua*Ua*Math.PI*2),!rn)return;if(rn.type==="coupe"){rn.t+=n,ZT(rn,n);return}let e=rn;e.t+=n;let t=Math.min(1,e.t/e.duree);if(e.type==="robinet")Ur.visible=!0,Ur.scale.set(1+Math.sin(e.t*30)*.12,.62-t*.12,1),Is.userData.niveau(t),Is.userData.eau.userData.eau.onde.value=1,Math.floor(e.t*7)!==e.coup&&(e.coup=Math.floor(e.t*7),Mn.jet(Ur.position.x,.08+t*.16,Br.z,13627130,3,{force:.5,monte:.8,taille:.006}),e.coup%2&&it("eau"));else if(e.type==="balai"){let i=Math.sin(e.t*9),s=re.yaw;za.position.set(e.x+Math.cos(s)*i*.2,.005+Math.max(0,Math.cos(e.t*9))*.03,e.z-Math.sin(s)*i*.2),za.rotation.set(.42,s,-i*.24,"YXZ"),e.m.scale.setScalar(1-t*.92),e.m.position.x=e.x+Math.cos(s)*i*.05,Math.floor(e.t*2.86)!==e.coup&&(e.coup=Math.floor(e.t*2.86),it("balai"),Mn.jet(e.x,.03,e.z,e.mud?8010782:10521192,7,{force:.9,monte:.5,taille:.007,chute:2}))}else{let i=e.table,s=t*6,r=i.x-.5+(s%2<1?s%1:1-s%1),a=-3.06+t*.5;Ha.position.set(r,.725,a),Ha.rotation.y=Math.sin(e.t*8)*.5,i.crumbs.children.forEach(o=>{o.visible&&Math.hypot(o.position.x-r,o.position.z-a)<.18&&(o.visible=!1,Mn.jet(o.position.x,.74,o.position.z,15259816,2,{force:.7,monte:.5,taille:.006}))}),Math.floor(e.t*3)!==e.coup&&(e.coup=Math.floor(e.t*3),it("frotte"))}t>=1&&(rn=null,za.visible=Ha.visible=!1,e.fin())}function g_(n,e,t){rn={type:"balai",m:n,x:n.position.x,z:n.position.z,t:0,duree:1.4,mud:t,coup:-1,fin:()=>{x_(n,e),d.pelle++,At(),d.pelle>=e0&&oe("\u{1F9F9} Pelle pleine : vide-la dans la poubelle \u{1F5D1}\uFE0F",3)}},za.visible=!0}function x_(n,e){fs.includes(n)&&(Y.remove(n),fs.splice(fs.indexOf(n),1),ce.splice(ce.indexOf(e),1))}var JT=Qe(14272928);vi.forEach(n=>{n.crumbs=new ke;for(let e=0;e<10;e++){let t=new se(new ot(.03,.008,.03),JT);t.position.set(n.x-.45+Math.random()*.9,.724,-2.8+Math.random()*.5-.25),n.crumbs.add(t)}n.crumbs.visible=!1,Y.add(n.crumbs),n.dirtyPlates=[],ce.push({obj:n.mesh,label:()=>"Essuyer la table (chiffon)",action:()=>{Ha.visible=!0,rn={type:"chiffon",table:n,t:0,duree:1.9,coup:-1,fin:()=>{v_(n),L0(1),oe(`\u2728 ${xe("TABLE_PROPRE")}`)}}},canUse:()=>!d.carrying&&n.dirty&&n.dirtyPlates.length===0})});function v_(n){n.dirty=!1,n.crumbs.visible=!1,n.crumbs.children.forEach(e=>{e.visible=!0})}function __(n,e,t){Y.add(e),e.position.set(t,.735,-2.62),e.rotation.set(0,0,0),P0(e),n.dirty=!0,n.crumbs.visible=!0,n.dirtyPlates.push(e);let i=()=>{n.dirtyPlates.splice(n.dirtyPlates.indexOf(e),1),ce.splice(ce.indexOf(s),1),Y.remove(e)},s={obj:e,label:()=>d.carrying?`Empiler (${d.carrying.userData.pile+1}/${Math.max(4,Qp())})`:"D\xE9barrasser l'assiette",action:()=>{i(),d.carrying?(d.carrying.userData.pile++,Ml(d.carrying)):(xs(e),Ml(e))},canUse:()=>!d.carrying||d.carrying.userData.kind==="dirty"&&d.carrying.userData.pile<Math.max(4,Qp())};e.userData.oter=i,ce.push(s)}var KT=[5913122,7029800,4861466,8015920],QT=[14694699,3116890,15909424,3829712,16777215,9058992,15895087],e2=[2763322,3820138,5917242,1710618],jt=n=>n[Math.floor(Math.random()*n.length)],y_=le.z+le.d/2+.45,D0=[[-1.35,0],[-.6,.05],[.2,-.03],[.95,.06],[1.65,0],[-1,.6],[-.2,.68],[.6,.58],[1.35,.7]].map(([n,e],t)=>({x:le.x+n,z:y_+e,row:t<5?0:1,taken:null})),Vh=0,Tp=6,Lt=[],cl=0,ls=[];function Vt(n,e,t=3){let i=e.replace(/[«»]/g,"").replace(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu,"").trim();if(!n||!i)return;let s=ls.find(a=>a.g===n);for(s&&(s.el.remove(),ls.splice(ls.indexOf(s),1));ls.length>2;)ls.shift().el.remove();let r=document.createElement("div");r.className="bubble parle",r.textContent=i,_e("hud").prepend(r),ls.push({g:n,el:r,reste:t+i.length*.02}),n.userData.parle=Math.min(t,2.2)}function Wh(n,e,t="R"){let i=n.userData.char;if(!i){n.children[4].add(e);return}let s=i.B["fore."+t];e.position.set(t==="R"?-.035:.035,-.27,.045),s.add(e)}function Xi(n){if(n||(n=Xs()),n&&Jo(n.sexe))return yx(n);let e=new ke,t=Qe(jt(e2)),i=Qe(jt(QT)),s=Qe(jt(KT),.6),r=[];for(let l of[-.08,.08]){let c=new se(new ot(.11,.8,.13),t);c.geometry.translate(0,-.4,0),c.position.set(l,.82,0),e.add(c),r.push(c)}let a=new se(new sn(.19,.17,.6,14),i);a.position.y=1.12,e.add(a);for(let l of[-.24,.24]){let c=new se(new ot(.08,.55,.09),i);c.position.set(l,1.12,0),e.add(c)}let o=new se(new Fi(.13,16,12),s);return o.position.y=1.56,e.add(o),e.traverse(l=>{l.castShadow=!0}),e.userData.legs=r,e}function t2(n="normal",e="normal"){if(n==="group")return{fish:300,fishBase:300,att:300,garni:!0,cube:2,mayo:1,eatIn:!1,wave:!1,egg:0,water:0,bottle:0,total:700};let t=e==="boss",i=e==="late",s=e==="coule",r=jt(t?[300,500,500]:i?[250,300,500]:s?[150,150,200]:[150,200,200,250,250,300,300,500]),a=jt(t?[150,200,200]:i?[100,150,200]:s?[50,100,100]:[50,100,100,150,200]),o=Math.random()<.75,l=Math.random()<(s?.1:t?.6:.35)?jt([1,1,2]):0,c=Math.random()<(i?.6:s?0:.25)?1:0,u=!s&&d.up.glaciere&&Math.random()<(d.up.congel?.55:.35)?jt([1,1,2]):0,h=d.up.bidons&&Math.random()<.25?1:0,f=d.up.oeufs&&Math.random()<.3?1:0,m=Math.random()<.5,v=d.level>=2&&Math.random()<(i?.85:t?.5:s?.1:.35);return{fish:r,fishBase:r,att:a,garni:o,cube:l,mayo:c,eatIn:m,wave:v,egg:f,water:u,bottle:h,total:r+a+l*25+c*50+f*100+u*50+h*100}}function n2(n){let e=Lt.filter(t=>t.mode==="wait"&&!t.followers);for(let t of e)t.sway=(t.sway||Math.random()*6)+n,t.body.position.x=t.slot.x+Math.sin(t.sway*.9)*.05;if(Tp-=n,Tp<=0&&e.length>=2){Tp=5+Math.random()*7;let t=e.slice().sort((s,r)=>s.patience/s.maxPatience-r.patience/r.maxPatience)[0],i=D0.find(s=>!s.taken&&s.row===0);t.slot.row===1&&i&&Math.random()<.6?(t.slot.taken=null,i.taken=t,t.slot=i,t.mode="toSlot",t.path=[new I(i.x,0,i.z)],Vt(t.body,xe("CLIENT_POUSSE"),2.2)):(t.handUp=1.4,Vt(t.body,xe("CLIENT_MOI_DABORD"),2.2))}}function b_(n){let e=!1;for(let t of Lt)t===n||t.mode!=="wait"||t.arrivedAt>=n.arrivedAt||Vh-t.arrivedAt<12||Math.random()<.5||(t.patience-=t.maxPatience*.15,t.handUp=1.2,e||(e=!0,setTimeout(()=>Vt(t.body,xe("CLIENT_ARRIVE_AVANT"),2.6),1300)))}function i2(){let n=d.level,e=Math.random();return n>=9&&!d.critiqueVue&&d.min>660&&e<.12?(d.critiqueVue=!0,"critique"):n>=6&&e>.88&&tr.place("moto")?"livreur":n>=5&&e<.1?"group":n>=4&&e<.22?"thief":n>=3&&e<.34?"cheat":n>=3&&e<.44?"self":"normal"}var s2=()=>Math.max(.6,1-.07*(d.level-1));function M_(n=i2()){let e=D0.filter(g=>!g.taken);if(!e.length)return null;let t=jt(e),i=-1,s=0;if(n==="cheat")i=[4,3].find(g=>un[g].length)??-1,i<0?n="normal":s=jt(ti.slice(0,i).slice(-3));else if(n==="self"){let g=ti.map((_,A)=>A).filter(_=>un[_].length);g.length?(i=jt(g),s=ti[i]):n="normal"}let r=n==="livreur"?qn.livreur:n==="critique"?_x:n==="group"?Xs(g=>g.profil==="coule"||g.nom==="Yann"):n==="cheat"||n==="thief"?Xs(g=>g.profil!=="boss"&&g.nom!=="Tantie Akissi"):Math.random()<Math.min(.3,.05*(d.level-3))?Xs(g=>g.profil==="boss"):Xs(),a=r?.profil||"normal",o=Xi(r),l=n==="livreur"?"moto":a==="boss"&&d.level>=4&&tr.place("auto")&&Math.random()<.75||a==="late"&&d.level>=6&&tr.place("auto")&&Math.random()<.3?"auto":"",c=Math.random()<.5?-1:1,u=6.9+Math.random()*.3,h=l?new I(l==="moto"?-4.6:5.3,0,6.95):new I(c*13,0,u);o.position.copy(h),Y.add(o);let f=75*a_()*s2()*mh(d.day,d.level).pat*(n==="group"?.8:1)*({boss:.75,late:.9,coule:1.25}[a]||1)*({livreur:.75,critique:.8}[n]||1),m=t2(n,a);if(!ct.done&&ct.el&&d.day===1&&d.tut.washed<1&&n==="normal"&&(m.eatIn=!0,m.wave=!1),n==="livreur"&&(m.eatIn=!1,m.wave=!0,m.total=Math.round(m.total*1.4/25)*25),n==="critique"){let g=m.fish;m.fish=m.fishBase=500,m.garni=!0,m.eatIn=!0,m.wave=!1,m.total+=500-g}i>=0&&(m.fish=s,m.selfFish=!0,m.realFish=ti[i],m.total=m.total-m.fishBase+s);let v={body:o,who:r,profil:a,kind:n,order:m,slot:t,mode:"arrive",patience:f,maxPatience:f,t:0,its:[],grabBin:i,moyen:l,sortie:l?[new I(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3),h.clone()]:[new I(2.4,0,5.4),new I(Math.random()<.5?-13:13,0,u)],path:[...l?[new I(l==="moto"?-3.6:2.7,0,l==="moto"?4.62:5.3)]:[new I(c*4.2,0,u),new I(2.3,0,5.4)],new I(1.6,0,4.4),new I(i>=0?gs[i].position.x:t.x,0,i>=0?y_:t.z)]};v.arrivedAt=Vh,n==="thief"&&(v.stealIn=5+Math.random()*8),n==="group"&&(v.followers=[[-.45,.5],[.45,.5],[-.3,1],[.3,1]].map(([g,_])=>{let A=Xi();return A.userData.off=new I(g,0,_),A.position.copy(h).add(A.userData.off),Y.add(A),A})),t.taken=v;let y=document.createElement("div");y.className="bubble",_e("hud").prepend(y),v.bubble=y,S_(v);let p=()=>d.carrying&&(d.carrying.userData.kind==="plate"||d.carrying.userData.kind==="sachet");return v.its.push({obj:o,label:()=>"Tu as pris plus cher que \xE7a !",action:()=>a2(v),canUse:()=>v.order.selfFish&&!v.accused&&v.mode==="wait"&&!d.carrying}),v.its.push({obj:o,label:()=>"Rends le cube !",action:()=>o2(v),canUse:()=>(v.mode==="steal"||v.stoleT>0)&&!v.caught}),v.its.push({obj:o,label:()=>`Mettre son poisson (\xAB ${v.order.fish} F \xBB) sur l'assiette`,action:()=>r2(v),canUse:()=>v.mode==="wait"&&v.handFish&&Zn()&&!d.carrying.userData.fish}),v.its.push({obj:o,label:()=>v.mode==="wavePay"?"V\xE9rifier le Wave":`Servir (${v.order.total} F)`,action:()=>v.mode==="wavePay"?Qa("wave"):d2(v),canUse:()=>v.mode==="wait"&&!v.handFish&&p()||v.mode==="wavePay"&&!d.carrying}),v.its.push({obj:o,label:()=>`Prendre son assiette (rajout : ${N0[v.need]?.name})`,action:()=>l2(v),canUse:()=>v.mode==="refill"&&!d.carrying}),v.its.push({obj:o,label:()=>`Rendre l'assiette${t0(v)?` (+${t0(v)} F)`:""}`,action:()=>u2(v),canUse:()=>v.mode==="waitRefill"&&d.carrying===v.plate}),v.it=v.its[3],l&&(o.visible=!1,v.mode="route",v.engin=tr.garer(l,l==="moto"?"moto":a==="boss"?"suv":"auto",()=>{o.visible=!0,v.mode="arrive",Vt(o,xe(n==="livreur"?"LIVREUR":"BOSS_VOITURE"),3)})),ce.push(...v.its),Lt.push(v),v}var Gt=(n,e)=>`<img src="assets/${n}.webp" alt="">${e?`<b>${e}</b>`:""}`;function S_(n){let e=n.order;n.bubble.innerHTML=`<div class="ord">${Gt("ui/fish",e.fish)}<span class="d">${Gt("market/attieke",e.att)}${e.garni?Gt("market/oignon")+Gt("market/tomate"):""}${e.cube?Gt("ui/cube_wrap",e.cube>1?`\xD7${e.cube}`:""):""}${e.mayo?Gt("ui/mayo_sachet"):""}${e.egg?Gt("market/oeufs"):""}${e.water?Gt("market/eau",e.water>1?`\xD7${e.water}`:""):""}${e.bottle?Gt("market/bidon"):""}<i class="sep"></i></span>${e.eatIn?Gt("shop/assiettes"):Gt("ui/sachet_noir")}${e.wave?'<span class="wv">Wave</span>':""}</div><div class="pat"><i></i></div>`}function E_(n){if(!n.handFish)return;let e=n.grabBin;un[e].length<A0?un[e].push(n.handFish.size):Sn.push(n.handFish.size),n.handFish.mesh.parent?.remove(n.handFish.mesh),n.handFish=null,Dt()}function r2(n){let e=d.carrying.userData;e.fish=n.order.fish,e.fishSize=n.handFish.size,n.handFish.mesh.parent?.remove(n.handFish.mesh),n.handFish=null,_i(d.carrying)}function a2(n){if(n.accused=!0,n.order.realFish>n.order.fish){let e=n.order.realFish-n.order.fish;n.order.fish=n.order.realFish,n.order.total+=e,d.caught++,S_(n),Vt(n.body,xe("TRICHEUR_DEMASQUE",{prix:n.order.fish}),3),oe(`\u{1F440} Bien vu : +${e} F`,2.4)}else d.angry++,d.complaints++,Vt(n.body,xe("FAUSSE_ACCUSATION"),3),it("bad"),E_(n),n.slot.taken=null,n.bubble.remove(),n.bubble=null,Sl(n)}function o2(n){n.caught=!0,n.stoleT=0,n.mode==="steal"?(n.mode="wait",n.body.rotation.y=Math.PI):(d.stolenCubes-=25,d.cubes++,Dt()),n.body.children[4].rotation.set(0,0,0),n.cubeMesh?.parent?.remove(n.cubeMesh),d.money+=25,d.cash+=25,d.recette+=25,d.caught++,oe(`\u{1F9C2} ${xe("VOLEUR_CUBE_ATTRAPE")} +25 F`,3),At()}var N0={att:{name:"atti\xE9k\xE9 +50",img:["market/attieke","+50"],price:50},oil:{name:"huile",img:["market/huile"],price:0},fish:{name:"poisson 150",img:["ui/fish","150"],price:150}},t0=n=>N0[n.need]?.price||0,n0=n=>({att:"atti\xE9k\xE9",oil:"huile",fish:"poisson"})[n.need];function T_(n){n.mode="refill",n.need=jt(["att","att","oil","fish"]),n.patience=n.maxPatience=35*a_(),n.body.children[4].rotation.x=Math.PI;let e=document.createElement("div");e.className="bubble",_e("hud").prepend(e),n.bubble=e,e.innerHTML=`<div class="ord">${Gt(...N0[n.need].img)}</div><div class="pat"><i></i></div>`,Vt(n.body,xe("RAJOUT_DEMANDE",{quoi:n0(n)}),3.4)}function l2(n){let e=n.plate.userData;Y.remove(n.plate),n.need==="att"&&(e.att=0),n.need==="oil"&&(e.oil=!1),n.need==="fish"&&(e.fish=0),e.refillOf=n,xs(n.plate),_i(n.plate),n.mode="waitRefill"}function c2(n){let e=n.plate.userData;return n.need==="att"?e.att>=50:n.need==="oil"?e.oil:e.fish===150}function u2(n){if(!c2(n)){Vt(n.body,xe("RAJOUT_DEMANDE",{quoi:n0(n)}));return}Yn(),delete n.plate.userData.refillOf,Y.add(n.plate),n.plate.position.set(n.seat.x,.735,-2.62),n.plate.rotation.set(0,0,0);let e=t0(n);d.money+=e,d.recette+=e,d.cash+=e,Vt(n.body,xe("RAJOUT_MERCI",{quoi:n0(n)})),e&&(oe(`+${e} F`),it("coin")),n.body.children[4].rotation.x=0,n.bubble.remove(),n.bubble=null,n.mode="eat",n.eat=10+Math.random()*6,At()}function h2(n){d.angry++,Vt(n.body,xe("CLIENT_FACHE_PART"),3),it("bad"),n.body.children[4].rotation.x=0,n.body.position.y=0,n.bubble&&(n.bubble.remove(),n.bubble=null),d.carrying===n.plate||d.second.includes(n.plate)?(P0(n.plate),Ml(n.plate)):(Y.remove(n.plate),__(n.table,n.plate,n.seat.x)),n.seat.taken=null,Sl(n)}var wr=new I;function i0(n){return wr.copy(n.body.position),wr.y=1.2,wr.distanceTo(ut.position)>7?!1:(wr.project(ut),wr.z<1&&Math.abs(wr.x)<.75&&Math.abs(wr.y)<.95)}function ei(n,e){Vt(n.body,e,3),it("bad"),n.body.userData.regarde=re}function d2(n){let e=d.carrying.userData,t=n.order;if(!e.fish)return ei(n,`\xAB ${xe("CLIENT_PAS_POISSON")} \xBB`);if(e.fish!==t.fish)return ei(n,`\xAB ${xe("CLIENT_MAUVAIS_BAC",{prix:t.fish})} \xBB`);let i=ti.indexOf(t.fish)-w0(e.fishSize);if(i>=2)return d.complaints=(d.complaints||0)+1,ei(n,`\xAB ${xe("CLIENT_TROP_PETIT_REFUS",{prix:t.fish})} \xBB \u{1F624}`);if(e.att<t.att)return ei(n,`\xAB ${xe("CLIENT_MANQUE_ATTIEKE",{att:t.att})} \xBB`);if(t.garni&&!e.garni)return ei(n,`\xAB ${xe("CLIENT_MANQUE_GARNITURE")} \xBB`);if(e.cube<t.cube)return ei(n,`\xAB ${xe("CLIENT_MANQUE_CUBE")} \xBB`);if(e.mayo<t.mayo)return ei(n,`\xAB ${xe("CLIENT_MANQUE_MAYO")} \xBB`);if((e.egg||0)<(t.egg||0))return ei(n,`\xAB ${xe("CLIENT_MANQUE_OEUF")} \xBB`);if((e.water||0)<(t.water||0))return ei(n,`\xAB ${xe("CLIENT_MANQUE_EAU")} \xBB`);if((e.bottle||0)<(t.bottle||0))return ei(n,`\xAB ${xe("CLIENT_MANQUE_BIDON")} \xBB`);if(!e.oil)return ei(n,`\xAB ${xe("CLIENT_MANQUE_HUILE")} \xBB`);if(t.eatIn&&e.kind!=="plate")return ei(n,`\xAB ${xe("CLIENT_VEUT_ASSIETTE")} \xBB`);if(!t.eatIn&&e.kind!=="sachet")return ei(n,`\xAB ${xe("CLIENT_VEUT_SACHET")} \xBB`);if(!t.eatIn&&!e.tied)return ei(n,`\xAB ${xe("CLIENT_ATTACHER")} \xBB`);let s=Yn(),r=i<0||e.att>t.att||e.cube>t.cube||e.mayo>t.mayo;i===1&&(d.complaints=(d.complaints||0)+1);let a=`\xAB ${xe(i===1?"CLIENT_PETIT_RALE":r?"CLIENT_GROS_MORCEAU":"CLIENT_MERCI")} \xBB${i===1?" \u{1F612}":""}`;if(n.kind==="group"&&(a=`\xAB ${xe("GROUPE_MERCI")} \xBB \u{1F465}`),e.gift&&(d.fidelity++,a=`\xAB ${xe("POISSON_CADEAU")} \xBB \u{1F381}`),t.selfFish&&t.realFish>t.fish&&!n.accused&&(d.stolenFish+=t.realFish-t.fish),b_(n),n.kind==="critique"&&(d.fidelity+=3,Vt(n.body,xe("CRITIQUE"),3.5),setTimeout(()=>oe("\u{1F4C8} Sa vid\xE9o tourne partout : plus de clients viennent te voir !",4),3500)),t.wave){ew(n,s,a);return}d.money+=t.total,d.recette+=t.total,d.cash+=t.total,d.served++,oe(`+${Xp(t.total)}`),Vt(n.body,a,3.2),it("coin"),qh(n,s)}function qh(n,e){let t=n.order;if(n.slot.taken=null,t.eatIn&&mv()){let{t:i,seat:s}=mv();s.taken=n,n.table=i,n.seat=s,n.plate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0),n.mode="toTable",n.path=[new I(2.5,0,n.body.position.z),new I(2.5,0,-1.6),new I(s.x,0,-1.7),new I(s.x,0,-2.12)]}else{e.parent&&e.parent.remove(e),e.userData.kind==="plate"&&(d.trempe++,Dt(),oe("\u{1F6CD}\uFE0F Plus de place assise : il emporte dans un sachet noir"));let i=new se(new Fi(.1,10,8),Qe(1118481,.4));i.position.set(.26,.8,.05),n.body.add(i),Sl(n)}n.bubble&&(n.bubble.remove(),n.bubble=null),At()}function mv(){for(let n of vi)if(n.enabled){for(let e of n.seats)if(!e.taken)return{t:n,seat:e}}return null}function Sl(n){n.mode="leave";let e=n.body.position;n.path=e.z<1.8?[new I(e.x,0,-1.6),new I(2.5,0,-1.6),new I(2.5,0,2.1),new I(1.6,0,4.4),...n.sortie]:[new I(1.6,0,4.4),...n.sortie],n.sortie=n.sortie.map(t=>t.clone())}function _h(n,e){let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=n.body.userData.char?.A||Kf.normal,l=si.rain>.4&&i.z>4.2?1.7:i.z>5.6||i.x>5?1.35:1,c=o.v*l*e;if(n.t+=e*o.cad*l,n.body.userData.legs.forEach((u,h)=>{u.rotation.x=Math.sin(n.t+h*Math.PI)*o.pas}),a<=c)i.x=t.x,i.z=t.z,n.path.shift();else{i.x+=s/a*c,i.z+=r/a*c;{let u=Math.atan2(s,r)-n.body.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),n.body.rotation.y+=u*Math.min(1,e*9)}}return n.path.length?!1:(n.body.userData.legs.forEach(u=>{u.rotation.x=0}),!0)}function f2(n){Y.remove(n.body),n.followers?.forEach(e=>Y.remove(e)),n.engin&&tr.repartir(n.engin),n.bubble&&n.bubble.remove(),n.its.forEach(e=>ce.splice(ce.indexOf(e),1)),Lt.splice(Lt.indexOf(n),1)}function w_(n){if(Vh+=n,n2(n),d.open&&(cl-=n,cl<=0)){let e=mh(d.day,d.level);Lt.filter(i=>!["eat","toTable","leave"].includes(i.mode)).length<e.n?(M_(),cl=Math.min(38,(9+Math.random()*9)*e.lent/qT())):cl=3}for(let e of[...Lt]){let t=e.body.children[4];if(e.versT>0&&(e.versT-=n),e.body.userData.regarde=e.versT>0&&e.vers?.body.parent?e.vers.body.position:e.mode==="wait"&&(e.handUp>0||e.patience<e.maxPatience*.5||Math.sin(Vh*.5+e.arrivedAt)>-.3)?re:null,e.mode==="arrive"){if(_h(e,n))if(e.body.rotation.y=Math.PI+(Math.random()-.5)*.5,e.grabBin>=0)e.mode="grab",e.timer=1.8;else{e.mode="wait";let i=e.kind==="critique"?"CRITIQUE":{boss:"BOSS_COMMANDE",late:Math.random()<.5?"LATE_COMMANDE":"CLIENT_CHIC",coule:"COULE_COMMANDE"}[e.profil];e.kind==="group"&&(e.dit=!0,Vt(e.body,xe("GROUPE_COMMANDE"),3)),e.kind==="critique"&&oe("\u{1F4F2} Une critique du garba te filme : sers-la vite et bien !",4),d.up.vitres&&d.up.clim&&!e.dit&&Math.random()<.12?(e.dit=!0,Vt(e.body,xe("CLIENT_VITRES"))):i&&["normal","critique"].includes(e.kind)&&!e.dit&&(e.dit=!0,Vt(e.body,xe(i)))}}else if(e.mode==="grab"){if(e.timer-=n,t.rotation.x=-1.3-Math.sin(e.timer*6)*.15,e.timer<.9&&!e.handFish){let i=un[e.grabBin].shift();if(i===void 0)e.order.selfFish=!1,e.grabBin=-1;else{let s=Ka();$a(s,i),s.position.set(0,-.3,.06),t.add(s),Wh(e.body,s,"L"),e.handFish={size:i,mesh:s}}Dt()}e.timer<=0&&(t.rotation.x=-.5,e.mode="toSlot",e.path=[new I(e.slot.x,0,e.slot.z)],Vt(e.body,xe("CLIENT_SE_SERT",{prix:e.order.fish}),3))}else if(e.mode==="toSlot")_h(e,n)&&(e.mode="wait",e.body.rotation.y=Math.PI+(Math.random()-.5)*.5);else if(e.mode==="wait"||e.mode==="steal")e.handUp>0&&(e.handUp-=n,t.rotation.x=e.handUp>0?Math.PI+Math.sin(e.handUp*14)*.25:e.handFish?-.5:0),e.stoleT>0&&(e.stoleT-=n,e.stoleT<=0&&(t.rotation.set(0,0,0),e.cubeMesh?.parent?.remove(e.cubeMesh))),e.kind==="thief"&&!e.stolen&&!e.caught&&e.mode==="wait"&&(e.stealIn-=n,e.stealIn<=0&&!i0(e)&&(e.mode="steal",e.timer=1.6)),e.mode==="steal"&&(e.timer-=n,e.body.rotation.y=Math.PI+Math.atan2(Il.position.x-e.body.position.x,1)*.6,t.rotation.x=-1.4,t.rotation.z=.5,e.timer<=0&&(e.mode="wait",e.stolen=!0,e.stoleT=6,e.body.rotation.y=Math.PI,t.rotation.x=-.4,t.rotation.z=0,e.cubeMesh=new se(new ot(.04,.04,.04),Qe(14694699)),Wh(e.body,e.cubeMesh,"L"),d.stolenCubes+=25,d.cubes=Math.max(0,d.cubes-1),Dt(),i0(e)||oe(`${xe("VOLEUR_CUBE_REUSSI")} \u{1F9C2}`,2.5))),e.patience-=n*(fs.length>4?1.6:1),e.patience<=0&&(d.angry++,Vt(e.body,xe("CLIENT_FACHE_PART"),3),At(),it("bad"),E_(e),e.slot.taken=null,e.bubble.remove(),e.bubble=null,Sl(e));else if(e.mode==="toTable")_h(e,n)&&(e.mode="eat",e.eat=e.eatTotal=25+Math.random()*15+(d.up.tele?8:0),I2(e.table),e.body.rotation.y=Math.PI,e.body.position.y=-.38,e.body.remove(e.plate),Y.add(e.plate),e.plate.position.set(e.seat.x,.735,-2.62));else if(e.mode==="eat"){if(e.eat-=n,e.body.children[3].rotation.x=Math.sin(performance.now()/300)*.5-.6,d.level>=2&&!e.refillAsked&&e.eat<e.eatTotal/2&&(e.refillAsked=!0,Math.random()<.4)){e.body.children[3].rotation.x=0,T_(e);continue}e.eat<=0&&(e.body.children[3].rotation.x=0,e.body.position.y=0,Y.remove(e.plate),__(e.table,e.plate,e.seat.x),e.profil==="boss"&&Math.random()<.6?(d.money+=100,d.recette+=100,d.cash+=100,oe(`${e.who.nom} : \xAB ${xe("POURBOIRE",{prix:100})} \xBB +100 F \u{1F49B}`),At()):e.profil!=="coule"&&d.up.tables&&Math.random()<.4&&(d.money+=50,d.recette+=50,d.cash+=50,oe(`\xAB ${xe("POURBOIRE",{prix:50})} \xBB +50 F \u{1F49B}`),At()),Al(e.seat.x+(Math.random()-.5),-1.8+Math.random()*.6),e.seat.taken=null,Sl(e))}else e.mode==="refill"||e.mode==="waitRefill"?(e.patience-=n,e.patience<=0&&h2(e)):e.mode==="leave"&&_h(e,n)&&f2(e);if(e.followers){let i=e.mode==="arrive"||e.mode==="leave";e.followers.forEach(s=>{s.position.copy(e.body.position).add(s.userData.off),s.rotation.y=e.body.rotation.y,s.userData.legs.forEach((r,a)=>{r.rotation.x=i?Math.sin(e.t+a*Math.PI+s.userData.off.x*3)*.45:0})})}}}var an=new I,gv=["wait","steal","wavePay","refill","waitRefill"];function $h(){let n=[],e=window.innerWidth,t=window.innerHeight,i=(l,c,u,h)=>{an.copy(c.position),c.parent&&c.parent!==Y&&c.getWorldPosition(an),an.y+=u;let f=an.distanceTo(ut.position);if(an.project(ut),!h||an.z>=1||Math.abs(an.x)>1.02||f>13){l.style.display="none";return}l.style.display="block";let m=l.offsetWidth,v=Math.max(m/2+66,Math.min(e-m/2-6,(an.x+1)/2*e));n.push({el:l,x:v,y:Math.max(130,(1-an.y)/2*t),w:m,h:l.offsetHeight})},s=null,r=9;for(let l of Lt)if(!(!l.bubble||!gv.includes(l.mode))&&(an.copy(l.body.position),an.y+=1.5,an.project(ut),an.z<1&&Math.abs(an.x)<1)){let c=Math.abs(an.x)-(l===$h.c?.06:0)-(cs&&cs.obj===l.body?1:0);c<r&&(r=c,s=l)}$h.c=s;for(let l of Lt){if(!l.bubble)continue;l.bubble.classList.toggle("mini",l!==s&&l.mode==="wait"),i(l.bubble,l.body,1.92+(l.slot&&l.slot.row&&l.mode!=="eat"?.22:0),gv.includes(l.mode));let c=l.patience/l.maxPatience,u=l.bubble.querySelector(".pat i");u&&(u.style.width=`${l.mode==="wavePay"?100:c*100}%`,u.style.background=c>.5?"#6fbf73":c>.25?"#e0b13a":"#d5483c")}for(let l of ls)i(l.el,l.g,2.02,!!l.g.parent);n.sort((l,c)=>c.y-l.y);let a=[];for(let l of n){let c=l.y;for(let u=0;u<12;u++){let h=a.find(f=>Math.abs(f.x-l.x)<(f.w+l.w)/2+2&&c>f.y-f.h-2&&c-l.h<f.y+2);if(!h)break;c=h.y-h.h-3}l.y=c,a.push(l)}let o=a.length?Math.max(0,64-Math.min(...a.map(l=>l.y-l.h))):0;for(let l of a)l.el.style.left=`${l.x}px`,l.el.style.top=`${l.y+o}px`}function p2(n){for(let e of[...ls])e.reste-=n,e.reste<=0&&(e.el.remove(),ls.splice(ls.indexOf(e),1))}var m2=10,ii=0,vt=null,Wi=null,ul=0,U0=new I(-2.55,0,2.38),g2=new I(-2.35,0,.6),A_=["Zi\xE9","Moussa","Kouam\xE9","Drissa","Yao","Bakary"],wp=9,Ap=30,Rp=10;function x2(n){wp-=n,Ap-=n;let e=t=>t.body.position.distanceTo(ut.position)<9;if(wp<=0){wp=13+Math.random()*12;let t=Math.random()<.5,i=Lt.filter(r=>r.mode===(t?"eat":"wait")&&e(r)&&!r.followers),s=i.length?i:Lt.filter(r=>r.mode===(t?"wait":"eat")&&e(r));if(s.length){let r=jt(s),a=s.filter(o=>o!==r).sort((o,l)=>o.body.position.distanceTo(r.body.position)-l.body.position.distanceTo(r.body.position))[0];Vt(r.body,xe(r.mode==="eat"?"BLAGUE_TABLE":r.profil==="late"&&Math.random()<.3?"CLIENT_CHIC":"BLAGUE_ATTENTE"),3.6),a&&(r.vers=a,a.vers=r,r.versT=a.versT=6,setTimeout(()=>{if(a.body.parent){Zu(a.body,2);for(let o of s)o.patience=Math.min(o.maxPatience,o.patience+5),Math.random()<.5&&Zu(o.body,1.4);it("rire"),Math.random()<.75&&Vt(a.body,xe("BLAGUE_REPONSE"),3)}},2600))}}if(Ap<=0&&(Ap=34+Math.random()*30,vt&&["fry","cut"].includes(vt.mode)&&vt.body.position.distanceTo(ut.position)<7&&Vt(vt.body,xe("BLAGUE_BAKARY"),3.6)),o_()&&d.open&&(Rp-=n,Rp<=0)){Rp=15+Math.random()*14;let t=jt(Lt.filter(i=>["wait","eat"].includes(i.mode)).concat([null]));if(t){let i=xe("MATCH");Vt(t.body,i,3.4),i.startsWith("Goo")&&(it("fete"),Lt.forEach(s=>{s.mode==="wait"&&(s.handUp=2.4),Zu(s.body,2.4),s.patience=Math.min(s.maxPatience,s.patience+14)}))}}}function gd(n,e){d.kg[n]=Math.max(0,+(d.kg[n]-e).toFixed(3));let t=0,i=[];for(let r of Object.values(jn))r.items.forEach((a,o)=>{a&&a.userData.name===n&&(t+=a.userData.qty,i.push({z:r,i:o,g:a}))});let s=t-d.kg[n];for(let{z:r,i:a,g:o}of i.reverse()){if(s<=1e-6)break;o.userData.qty<=s+1e-6?(s-=o.userData.qty,r.items[a]=null,nr.delete(o),Y.remove(o),ce.splice(ce.findIndex(l=>l.obj===o),1),d.stock[n]=Math.max(0,(d.stock[n]||0)-1)):(o.userData.qty=+(o.userData.qty-s).toFixed(2),s=0)}}var s0=.07,Xh={Oignons:.02,Tomates:.02,Piment:.004},Ph=.12,xv=.02,hl=.1,ka=3,Cp=Y.children.find(n=>n.isMesh&&Math.abs(n.position.x+2.9)<.01&&Math.abs(n.position.y-.74)<.01);function Dl(){if(!Cp)return;let n=d.potOil/ka;Cp.visible=n>.02,Cp.position.y=.48+n*.26}var El=0;function R_(){if(d.up.congel)return"";let n=0,e=0,t=!1,i=jn.poisson;return ii&&++El>1?(ii=El=0,t=!0):ii&&e++,i.items.forEach((s,r)=>{if(!(!s||s.userData.name!=="Thon")){if(s.userData.nuits=(s.userData.nuits||0)+1,s.userData.nuits<2){e++;return}n+=s.userData.qty||3,i.items[r]=null,nr.delete(s),ce.splice(ce.findIndex(a=>a.obj===s),1),Y.remove(s),d.stock.Thon=Math.max(0,(d.stock.Thon||0)-1)}}),n?`\u{1F922} Deux nuits sans cong\xE9lateur : ${+n.toFixed(1)} kg de thon g\xE2t\xE9s.`:t?"\u{1F922} Le thon entam\xE9 avait deux jours, il s'est g\xE2t\xE9.":e?"\u{1F41F} Le thon a tenu la nuit sur la glace. Cuis-le aujourd'hui, demain il sera g\xE2t\xE9.":""}function v2(){if(ii>0)return!0;let n=jn.poisson,e=n.items.reduce((i,s,r)=>s&&(i<0||(s.userData.nuits||0)>(n.items[i].userData.nuits||0))?r:i,-1);if(e<0)return!1;let t=n.items[e];return n.items[e]=null,nr.delete(t),ce.splice(ce.findIndex(i=>i.obj===t),1),Y.remove(t),d.stock.Thon--,El=t.userData.nuits||0,ii=Math.round((t.userData.qty||3)*m2),!0}function C_(n,e,t){let i=Xi(qn.apprenti);if(!i.userData.char){let o=new se(new ot(.3,.5,.02),Qe(16118506));o.position.set(0,1,.18),i.add(o)}let s=th(),r=nt("Ecumoire",[.573,.086,.176,-.02],Ix);s.visible=r.visible=!1,Y.add(s,r),i.position.copy(e),Y.add(i);let a={lame:s,louche:r,body:i,speed:n,name:t||jt(A_.slice(0,5)),mode:"toCut",timer:0,path:[U0.clone()],t:0,carry:0,lastMoan:0};return a.it={obj:i,label:()=>`${a.name} (vitesse ${a.speed})`,action:()=>w2(a),canUse:()=>!d.carrying},ce.push(a.it),a}vt=C_(1,U0.clone(),"Bakary");var vv=n=>.5+.35*n.speed;function Ba(n,e){let t=n.path[0];if(!t)return!0;let i=n.body.position,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=1.1*e;return n.t+=e*8,n.body.userData.legs.forEach((l,c)=>{l.rotation.x=Math.sin(n.t+c*Math.PI)*.45}),a<=o?(i.x=t.x,i.z=t.z,n.path.shift()):(i.x+=s/a*o,i.z+=r/a*o,n.body.rotation.y=Math.atan2(s,r)),n.path.length?!1:(n.body.userData.legs.forEach(l=>{l.rotation.x=0}),!0)}var _2=()=>.48+d.potOil/ka*.26,r0=[0,1].map(n=>{let e=nt("Thon_"+"AB"[n],[.15,.085,.1,-.045],Tr);return e.visible=!1,Y.add(e),e});Lr.forEach(n=>{n.material=Fx()});var Tl=Wx(16,.12);Tl.position.set(-2.9,.4,.6);Tl.visible=!1;Y.add(Tl);var Nr=new hi(new Fi(1,7,5),new Be({color:16178326,transparent:!0,opacity:.75,roughness:.1}),46),yh=new wt;Nr.frustumCulled=!1;Nr.visible=!1;Y.add(Nr);var wl=(n,e,t)=>Math.hypot(re.x-n,re.z-e)<t,Js=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},Yh=new I,Pp=new I,al=new I,Ip=new I,bh=new I,_v=new rt;function jh(n,e,t,i,s){let r=e.userData.char;if(!r)return;r.B["fore.R"].localToWorld(Pp.set(-.035,-.35,.03)),al.copy(t).sub(Pp).normalize(),bh.set(0,1,0).cross(al).normalize(),Ip.copy(al).cross(bh).normalize();let a=al.clone().multiplyScalar(i);bh.copy(a).cross(Ip),_v.makeBasis(a,Ip,bh),n.quaternion.setFromRotationMatrix(_v),n.position.copy(i>0?Pp:t).addScaledVector(al,s)}function y2(n,e){let t=Math.min(5,Math.floor(e/.13)),i=e%.13/.13,s=n.body.children[3],r=n.body.children[4];if(e<.65){let a=-2.62+t*.028,o=i<.45?Js(i/.45):i<.6?1-(i-.45)/.15:0;s.rotation.x=-.55-o*.62+(i>.6?Math.sin(i*60)*.035:0),r.rotation.x=-.72,jh(n.lame,n.body,Yh.set(a,1+o*.16,2.93+(i>.6?Math.sin(i*60)*.02:0)),1,.12),i>.6&&n.coup!==t&&(n.coup=t,wl(-2.55,2.38,5)&&it("hache"),Mn.jet(-2.55,1.02,2.84,9051928,5,{force:.5,monte:.7,taille:.007}));let l=Math.max(.15,1-e/.65);us.visible=!0,us.scale.x=l,us.position.x=-2.55-(1-l)*.06,r0.forEach((c,u)=>{let h=(e-.2-u*.26)/.1;c.visible=h>0;let f=Js(h);c.position.set(-2.5+u*.05+f*.05,.985,2.8+u*.09),c.rotation.set(0,.4+u,f*.25)})}else{us.visible=!1,n.coup=-1;let a=Js((e-.65)/.14);jh(n.lame,n.body,Yh.set(-2.6,.985,3),1,.12),s.rotation.x=-.7+Math.sin(e*90)*.12,r.rotation.x=-.8+Math.sin(e*80+1)*.12,r0.forEach((o,l)=>{o.visible=!0,o.position.set(-2.45+l*.05+a*(.33-l*.02),.985+Math.sin(a*Math.PI)*.16-a*.06,2.8+l*.09+a*(.12-l*.03)),o.rotation.set(a*3+Math.sin(e*70)*.25*a,.4+l,a*2.4),a>.9&&(o.material=eh)}),a>.9&&Math.floor(e*60)!==n.pou&&(n.pou=Math.floor(e*60),pd.souffle(-2.09,.96,2.95,{taille:.14,vie:.9,monte:.12,force:.35,couleur:16774886}),e>.86&&Mn.jet(-2.09,1.16,2.95,16777215,3,{force:.12,monte:.1,taille:.003}))}}function b2(n,e,t){let i=_2(),s=performance.now()/1e3,r=n.body.children[3];Lr.forEach((u,h)=>{let f=-2.99+h*.18,m=.54+h*.12,v=Js((e-.02-h*.03)/.06),y=Js((e-.9-h*.02)/.07);v>.9&&!u.userData.plouf&&(u.userData.plouf=!0,Mn.jet(f,i+.03,m,16765562,14,{force:.8,monte:1.5,taille:.007}),wl(-2.9,.6,6)&&it("plouf"));let p=Js((e-.42-h*.05)/.05),g=Js((e-.7-h*.05)/.05),_=Math.sin(p*Math.PI)+Math.sin(g*Math.PI);u.visible=e>.02+h*.03,u.material.userData.cuit.value=e*1.12,u.position.set(f+Math.sin(s*.7+h*3)*.02+(1-v)*.12,i+.012+Math.sin(s*8+h*2)*.004+(1-v)*.34+_*.05+y*.3,m+Math.cos(s*.6+h)*.02),u.rotation.set((p+g)*Math.PI+Math.sin(s*5+h)*.05,s*.18*(1-y)+h*1.4,Math.sin(s*6+h)*.05),y>.2&&Math.random()<t*14&&Mn.jet(u.position.x,u.position.y-.04,u.position.z,15773760,1,{force:.05,monte:0,taille:.006})}),Nr.visible=e>.07&&e<.95;for(let u=0;u<46;u++){let h=Lr[u%2].position,f=(s*(.9+u%5*.22)+u*.37)%1,m=u*2.4;yh.position.set(h.x+Math.cos(m)*(.055+f*.05),i+.012,h.z+Math.sin(m)*(.045+f*.05)),yh.scale.setScalar(Math.sin(f*Math.PI)*(.006+u%4*.0028)),yh.updateMatrix(),Nr.setMatrixAt(u,yh.matrix)}Nr.instanceMatrix.needsUpdate=!0,n.vap=(n.vap||0)-t,n.vap<=0&&(n.vap=.32,pd.souffle(-2.9+(Math.random()-.5)*.3,i+.1,.6+(Math.random()-.5)*.3,{taille:.26,vie:2.2,monte:.42,force:e<.15?.5:.26})),Math.random()<t*12&&Mn.jet(-2.9+Math.random()*.3-.15,i+.02,.6+Math.random()*.3-.15,16765562,1,{force:.35,monte:1,taille:.005});let a=e>.38&&e<.56||e>.66&&e<.84||e>.88?1:.35;r.rotation.x=-.24+Math.sin(s*(a>.5?6:2))*.13*a,n.body.children[4].rotation.x=0;let o=Lr[e>.5&&e<.6||e>.75&&e<.88?1:0].position,l=Js((e-.9)/.07),c=a>.5?.02:.1;jh(n.louche,n.body,Yh.set(a>.5||l?o.x:-2.9+Math.cos(s*1.5)*c,i+.045+l*.24+(a>.5?Math.sin(s*6)*.015:0),a>.5||l?o.z+l*.05:.6+Math.sin(s*1.5)*c),-1,-.21)}var Oa=0,M2=Ll.map(n=>n.position.y);function Ih(n){if(Oa<=0)return;Oa=Math.max(0,Oa-n/1.5);let e=performance.now()/1e3,t=Math.sin(Oa*Math.PI),i=Ks.userData.passoire;i&&(i.position.set(Math.sin(e*26)*.01*t,.035*t+Math.abs(Math.sin(e*13))*.012*t,0),i.rotation.z=Math.sin(e*26)*.035*t),Ll.forEach((s,r)=>{s.position.y=M2[r]+(.035+Math.abs(Math.sin(e*13+r))*.022)*t}),Math.random()<n*30&&Mn.jet(Ks.position.x+(Math.random()-.5)*.36,Ks.position.y+.02,Ks.position.z+(Math.random()-.5)*.28,14721072,1,{force:.03,monte:0,taille:.005}),!Ih.s&&t>.3&&(Ih.s=!0,wl(-2.2,-.25,6)&&it("secoue")),Oa===0&&(Ih.s=!1)}var dl=[];function S2(n){if(!(We.open||!dl.length))for(let e=dl.length-1;e>=0;e--){let t=dl[e];if(t.t===0){t.y=t.o.position.y;let r=a0.setFromObject(t.o).getCenter(new I);t.c=r}t.t+=n;let i=Math.min(1,t.t/.9),s=i<.45?1-(i/.45)**2:Math.abs(Math.sin((i-.45)/.55*Math.PI*2))*.16*(1-i);t.o.position.y=t.y+s*.7,i>=.45&&!t.pose&&(t.pose=!0,it("porte"),Mn.jet(t.c.x,.12,t.c.z,13350807,14,{force:.8,taille:.012,monte:.5})),i>=1&&(t.o.position.y=t.y,dl.splice(e,1))}}var a0=new Un,E2=new I;function P_(n){Ih(n),S2(n);let e=vt,t=!!e&&e.mode==="fry"&&d.gas>=hl&&d.potOil>=Ph;if(!t&&e?.mode!=="toTray"&&Lr.forEach(i=>{i.visible=!1,i.userData.plouf=!1}),t||(Nr.visible=!1),(!e||e.mode!=="cut")&&r0.forEach(i=>{i.visible=!1,i.material=Tr}),Tl.visible=t,t&&Tl.userData.vif(performance.now()/1e3),e){let i=e.body.children[3];if(e.body.userData.regarde=!t&&e.mode!=="cut"&&wl(e.body.position.x,e.body.position.z,2.2)?re:null,e.body.userData.coude=e.mode==="cut"?-.85:e.mode==="fry"?-1.3:-.95,e.body.userData.penche=e.mode==="cut"?.2:.12,e.lame.visible=e.mode==="cut"&&ii>0,ad.visible=!e.lame.visible,us.visible=e.lame.visible&&us.visible,e.louche.visible=e.mode==="fry"||e.mode==="toTray",e.mode==="toTray"){let s=e.body.rotation.y,r=Yh.set(e.body.position.x+Math.sin(s)*.72-Math.cos(s)*.12,1.06+Math.sin(performance.now()/120)*.004,e.body.position.z+Math.cos(s)*.72+Math.sin(s)*.12);jh(e.louche,e.body,r,-1,-.21),Lr.forEach((a,o)=>{a.visible=!0,a.position.set(r.x+Math.cos(s)*(o-.5)*.07,r.y+.045,r.z-Math.sin(s)*(o-.5)*.07),a.rotation.set(.2,s+o,.15)})}if(Gv.forEach((s,r)=>{s.visible=r<ii}),e.mode==="toCut")Ba(e,n)&&(e.mode="cut",e.timer=d.up.machine?4:9,e.body.rotation.y=0);else if(e.mode==="cut")if(!v2())e.lastMoan-=n,e.lastMoan<=0&&(oe(`${e.name} : \xAB ${xe("APPRENTI_PLUS_THON")} \xBB`),e.lastMoan=25);else{e.timer-=n*vv(e);let s=d.up.machine?4:9;y2(e,Math.max(0,Math.min(.999,1-e.timer/s))),u0&&(u0.position.x=-2.93+Math.sin(performance.now()/18)*.0015),e.timer<=0&&(i.rotation.x=0,e.body.children[4].rotation.x=0,ii-=2,e.carry=2,e.mode="toFry",e.path=[g2.clone()])}else if(e.mode==="toFry")Ba(e,n)&&(e.mode="fry",e.timer=13,e.body.rotation.y=-Math.PI/2);else if(e.mode==="fry"&&(d.gas<hl||d.potOil<Ph))e.lastMoan-=n,e.lastMoan<=0&&(oe(`${e.name} : \xAB ${xe(d.gas<hl?"APPRENTI_PLUS_GAZ":"APPRENTI_PLUS_HUILE")} \xBB`,3),e.lastMoan=20);else if(e.mode==="fry")e.timer-=n*vv(e),b2(e,Math.max(0,Math.min(1,1-e.timer/13)),n),e.timer<=0&&(i.rotation.x=0,d.gas=Math.max(0,d.gas-hl),d.potOil=Math.max(0,d.potOil-Ph),Dl(),e.mode="toTray",i.rotation.x=-.5,e.path=[new I(-2.2,0,.2)]);else if(e.mode==="toTray"){if(Ba(e,n)){if(e.body.rotation.y=Math.PI,Sn.length+e.carry>s_){e.lastMoan-=n,e.lastMoan<=0&&(oe(`${e.name} : \xAB ${xe("APPRENTI_PLATEAU_PLEIN")} \xBB`),e.lastMoan=25);return}for(let s=0;s<e.carry;s++)Sn.push(VT());e.carry=0,Dt(),Oa=1,i.rotation.x=0,wl(-2.2,0,6)&&it("pop"),Lr.forEach(s=>{s.visible=!1,s.userData.plouf=!1}),e.mode="toCut",e.path=[new I(-2.35,0,1.75),U0.clone()]}}else e.mode==="fired"&&Ba(e,n)&&(Y.remove(e.body,e.lame,e.louche),vt=null,ul=20)}!vt&&!Wi&&ul>0&&(ul-=n,ul<=0&&(Wi=T2())),Wi&&Wi.mode==="arrive"&&Ba(Wi,n)&&(Wi.mode="wait",Wi.body.rotation.y=Math.PI,oe(`${Wi.name} : \xAB ${xe("CHERCHEUR_TRAVAIL")} \xBB \u{1F64F}`,3))}function T2(){let n=Xi(qn.chercheur);n.position.set(-1.6,0,8.5),Y.add(n);let e={body:n,speed:Math.random()<.6?1:2,name:jt(A_),mode:"arrive",path:[new I(-1.5,0,2.6)],t:0};return e.it={obj:n,label:()=>`Embaucher ${e.name} (vitesse ${e.speed})`,action:()=>I_(),canUse:()=>!d.carrying&&e.mode==="wait"},ce.push(e.it),e}function I_(){let n=Wi;Y.remove(n.body),ce.splice(ce.indexOf(n.it),1),Wi=null,vt=C_(n.speed,n.body.position.clone()),vt.name=n.name,oe(`${n.name} : \xAB ${xe("EMBAUCHE")} \xBB \u{1F468}\u{1F3FE}\u200D\u{1F373}`)}function L_(n){closeStaffPanel(),ce.splice(ce.indexOf(n.it),1),n.mode="fired",n.path=[new I(-1.9,0,n.body.position.z),new I(-1.6,0,3),new I(-1.6,0,9)],n.carry&&(n.carry=0),oe(`${n.name} : \xAB ${xe("APPRENTI_VIRE")} \xBB \u2026 il s'en va.`)}var Lp=n=>n.speed*1500;function w2(){Qa("staff")}var D_=500,yv=5,ml={salle:{titre:"Aide de salle",fait:"D\xE9barrasse, essuie les tables et balaie",prime:3e3,who:()=>qn.salle,noms:["Issouf","Modeste","Lacina"]},plonge:{titre:"Plongeuse",fait:"Lave et rince la vaisselle qui trempe",prime:3e3,who:()=>qn.plonge,noms:["Affou\xE9","Rokia","Delphine"]}},Lh=2.5,A2=new I(2.6,0,2.48),bv=new I(2.75,0,-.6);function B0(n,e){if(d.emp[n])return;let t=Xi(ml[n].who()),i={k:n,body:t,name:e||jt(ml[n].noms),mode:"libre",path:[],t:0,timer:0,pile:0};t.position.set(1.6,0,5),i.path=[new I(1.6,0,3.6),(n==="plonge"?A2:new I(Lh,0,2.2)).clone()],i.mode="va",i.puis="libre",i.outil=n==="plonge"?il():hp(),i.outil.scale.setScalar(.8),Wh(t,i.outil),i.outil.visible=!1,n==="salle"&&(i.balai=up(),i.balai.visible=!1,Y.add(i.balai)),Y.add(t),d.emp[n]=i,i.it={obj:t,label:()=>`${i.name} \xB7 ${ml[n].titre}`,action:()=>Qa("staff"),canUse:()=>!d.carrying},ce.push(i.it)}function N_(n){let e=d.emp[n];e&&(e.pile&&fd(e.pile),Y.remove(e.body),e.balai&&Y.remove(e.balai),ce.splice(ce.indexOf(e.it),1),delete d.emp[n])}function R2(n,e){let t=n.body.position,i=(a,o)=>new I(a,0,o),s=a=>a.z>1.9?0:1,r=[];return(s(t)!==s(e)||s(t)===1)&&(t.z<1.9?r.push(i(Lh,Math.max(-1.55,t.z))):r.push(i(Lh,2.25)),r.push(i(Lh,e.z>1.9?2.25:Math.max(-1.55,e.z)))),e.z<-1.6&&r.push(i(e.x,-1.62)),r.push(e.clone()),r}function ol(n,e,t){n.path=R2(n,e),n.mode="va",n.puis=t}function U_(n){for(let e of Object.values(d.emp)){if(!e)continue;let t=e.body.children[3],i=performance.now()/1e3;if(e.body.userData.coude=-.55,e.body.userData.penche=e.mode==="balaie"?.3:.38,e.mode==="va"){Ba(e,n)&&(e.mode=e.puis,e.timer=0);continue}if(e.k==="plonge"){e.body.rotation.y=0;let s=Cn.userData.eau.sale;d.trempe>0&&!ps.on?(e.outil.visible=!0,e.timer+=n,t.rotation.x=-.62+Math.sin(i*9)*.2,Math.random()<n*3&&Mn.jet(2.24,.8,2.95,16055295,2,{force:.5,monte:.7,chute:1.5}),e.timer>9&&(e.timer=0,d.trempe--,bn++,s.value=Math.min(1,s.value+.05),Dt(),At(),s.value>=.9&&(s.value=$i.userData.eau.sale.value=0,Cn.userData.eau.onde.value=1))):(e.outil.visible=!1,t.rotation.x=0);continue}if(e.mode==="libre"){if(e.timer+=n,t.rotation.x=0,e.timer<.6)continue;let s=vi.find(a=>a.enabled&&a.dirtyPlates.length&&e.pile<4),r=vi.find(a=>a.enabled&&a.dirty&&!a.dirtyPlates.length&&rn?.table!==a);if(s)e.table=s,ol(e,new I(s.x,0,-1.72),"debarrasse");else if(e.pile)ol(e,new I(2.1,0,2.48),"depose");else if(r)e.table=r,ol(e,new I(r.x,0,-1.72),"essuie");else if(fs.length){let a=fs.find(o=>o!==rn?.m&&Math.abs(o.position.x)<3.2&&(o.position.z>2.1||o.position.z<-1)&&o.position.z<tt/2);if(a){e.cible=a;let o=a.position;ol(e,new I(o.x,0,o.z>1.9?Math.max(2.25,o.z-.45):Math.min(-1.55,o.z+.45)),"balaie")}}else e.body.position.distanceTo(bv)>.5&&ol(e,bv,"libre")}else if(e.mode==="debarrasse"){let s=e.table.dirtyPlates[0];s&&e.pile<4&&(s.userData.oter(),e.pile++),(!e.table.dirtyPlates.length||e.pile>=4)&&(e.mode="libre")}else if(e.mode==="depose")fd(e.pile),e.pile=0,e.mode="libre";else if(e.mode==="essuie")e.body.rotation.y=Math.PI,e.outil.visible=!0,e.timer+=n,t.rotation.x=-.8+Math.sin(i*8)*.3,e.timer>3&&(e.table.dirtyPlates.length||v_(e.table),e.outil.visible=!1,e.mode="libre",e.timer=0);else if(e.mode==="balaie"){let s=e.cible;if(!fs.includes(s)){e.balai.visible=!1,e.mode="libre";continue}e.timer+=n;let r=s.position;e.body.rotation.y=Math.atan2(r.x-e.body.position.x,r.z-e.body.position.z),t.rotation.x=-.7+Math.sin(i*6)*.25,e.balai.visible=!0,e.balai.position.set(r.x+Math.sin(i*6)*.15,.01,r.z),e.balai.rotation.set(-.35,e.body.rotation.y,0,"YXZ"),s.scale.setScalar(Math.max(.1,1-e.timer/2.5)),e.timer>2.5&&(x_(s,s.userData.it),e.balai.visible=!1,e.mode="libre",e.timer=0)}}}var fs=[],C2=Re({color:16777215,transparent:!0,roughness:.4,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = mix(vec3(0.17,0.055,0.02), vec3(0.36,0.14,0.055), b); diffuseColor.a = 1.4 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);"),P2=Re({color:16777215,transparent:!0,roughness:1,depthWrite:!1},"float r = length(vB.xy), a = nn(vec3(vB.xy*22.0,1.0)), b = nn(vec3(vB.xy*80.0,2.0)); diffuseColor.rgb = b > 0.66 ? vec3(0.80,0.72,0.52) : mix(vec3(0.07,0.045,0.025), vec3(0.22,0.15,0.08), a); diffuseColor.a = 1.3 * smoothstep(0.24,0.08, r + 0.13*a) * (0.55+0.6*b);");function Al(n,e,t=!1){if(fs.length>=(t?18:12)||d.up.carreaux&&Math.random()<.45||t&&d.up.vitres&&e<tt/2&&Math.random()<.8)return;let i=new se(new di(.2+Math.random()*.1,20),t?C2:P2);i.rotation.x=-Math.PI/2,i.position.set(n,.006,e),Y.add(i),fs.push(i);let s={obj:i,label:()=>d.pelle>=e0?"Pelle pleine \u{1F5D1}\uFE0F":"Balayer",action:()=>{d.pelle>=e0?oe("\u{1F5D1}\uFE0F Vide d'abord la pelle dans la poubelle"):g_(i,s,t)},canUse:()=>!d.carrying};i.userData.it=s,ce.push(s)}setInterval(()=>{d.open&&Lt.length&&Al(-1.2+Math.random()*3,2.2+Math.random()*1.4)},2e4);function xd(n){let e=Math.max(.02,n.userData.level);n.userData.water.scale.y=.22*e,n.userData.water.position.y=-.11+.11*e,n.userData.water.visible=n.userData.level>.01}Ja.forEach(xd);function I2(n){let e=Ja.find(t=>t.userData.table===n.x);if(!e||e.parent!==Y)return oe(`\xAB ${xe("CLIENT_PAS_CARAFE")} \xBB \u{1F975}`);if(e.userData.level<=.01)return oe(`\xAB ${xe("CLIENT_PAS_EAU")} \xBB \u{1F975}`);e.userData.level=Math.max(0,e.userData.level-.34),xd(e)}function B_(n){Y.add(n),n.position.copy(n.userData.home),n.rotation.set(0,0,0)}Ja.forEach(n=>ce.push({obj:n,label:()=>"Prendre la carafe",action:()=>{Y.remove(n),xs(n),n.position.set(.2,-.35,-.6),n.rotation.set(0,0,0)},canUse:()=>!d.carrying&&n.userData.level<.99}));vi.forEach(n=>ce.push({obj:n.mesh,label:()=>"Poser la carafe",action:()=>{let e=Yn();B_(e)},canUse:()=>d.carrying&&d.carrying.userData.kind==="carafe"&&d.carrying.userData.table===n.x}));function Dp(n){n.userData.water.position.y=.05+.78*n.userData.level,n.userData.water.visible=n.userData.level>.02}Oh.forEach(n=>{Dp(n),ce.push({obj:n,label:()=>`Remplir la carafe (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{if(n.userData.level<.1)return oe("La barrique est vide : va chercher l'eau au robinet \u{1FAA3}");n.userData.level-=.08,Dp(n),d.carrying.userData.level=1,xd(d.carrying),oe("Carafe pleine \u{1F4A7}")},canUse:()=>d.carrying&&d.carrying.userData.kind==="carafe"&&d.carrying.userData.level<.99}),ce.push({obj:n,label:()=>`Verser le seau (barrique ${Math.round(n.userData.level*100)} %)`,action:()=>{Yn(),n.userData.level=Math.min(1,n.userData.level+.3),Dp(n),oe("Barrique remplie \u{1FAA3}")},canUse:()=>d.carrying&&d.carrying.userData.kind==="seau"&&n.userData.level<.98}),ce.push({obj:n,label:()=>`Barrique ${Math.round(n.userData.level*100)} %`,action:()=>oe(n.userData.level<.3?"Il faut la remplir au robinet avec le seau \u{1FAA3}":"Encore de l'eau \u{1F44D}"),canUse:()=>!d.carrying})});var Br={x:3.27,z:2.18},L2=Re({color:12172477,roughness:.32,metalness:.65},"if (vB.y > 0.62) diffuseColor.rgb = vec3(0.62,0.44,0.16); if (vB.y > 0.765) diffuseColor.rgb = vec3(0.55,0.05,0.04); diffuseColor.rgb *= 0.8 + 0.3*nn(vB*30.0);"),vd=nt("Robinet",[.185,.82,.052,0],L2);vd.rotation.y=Math.PI;vd.position.set(Br.x+.09,.05,Br.z);Y.add(vd);var D2=Re({color:16777215,roughness:.34,side:xt},"float a = nn(vB*18.0), b = nn(vB*60.0); vec3 c = vec3(0.56,0.030,0.022); c = mix(c, vec3(0.70,0.10,0.08), 0.5*smoothstep(0.6,0.8,b)); c *= 0.82 + 0.25*a; c = mix(c, vec3(0.20,0.10,0.06), 0.55*smoothstep(0.045,0.0,vB.y+0.03*a)); diffuseColor.rgb = c;"),N2=new Be({color:12106944,roughness:.35,metalness:.6});function O_(n=0){let e=new ke,t=nt("Seau",[.31,.24,.32,0],D2),i=new ke,s=nt("Anse",[.3,.18,.03,0],N2),r=ih(.128,9425124,0);return i.position.y=.215,i.rotation.x=1.35,i.add(s),r.position.y=.19,e.add(t,i,r),e.userData={kind:"seau",icon:"\u{1FAA3}",name:"Seau d'eau",h:.26,anse:i,eau:r},e.userData.niveau=a=>{r.visible=a>.03,r.position.y=.02+a*.185,r.scale.setScalar(.72+.28*a)},e.userData.niveau(n),e}var Is=O_(0);Is.position.set(Br.x-.13,0,Br.z);Y.add(Is);var Ur=new se(new sn(.011,.015,1,8).translate(0,-.5,0),new Be({color:13167864,transparent:!0,opacity:.7,roughness:.05}));Ur.position.set(Br.x-.04,.7,Br.z);Ur.visible=!1;Y.add(Ur);function U2(){let n=O_(1);return n.userData.anse.rotation.x=.1,n}[vd,Is].forEach(n=>ce.push({obj:n,label:()=>"Remplir le seau",action:()=>{rn={type:"robinet",t:0,duree:1.9,coup:-1,fin:()=>{Ur.visible=!1,Is.userData.niveau(0);let e=U2();xs(e),e.position.set(.2,-.52,-.62),e.rotation.set(.1,.5,0),Is.visible=!1}}},canUse:()=>!d.carrying&&Is.visible}));var _t=n=>`${Math.round(n).toLocaleString("fr-FR")} F`,We={open:!1,app:"home"},Ot={},Xn=[{name:"Thon",label:"Thon",sub:"Carton du port, au kilo",img:"thon",price:1e3,unit:"kg",step:1,max:20},{name:"Atti\xE9k\xE9",label:"Atti\xE9k\xE9",sub:"Grand sachet, au kilo",img:"attieke",price:400,unit:"kg",step:5,max:50},{name:"Oignons",label:"Oignons",sub:"Sac filet, au kilo",img:"oignon",price:600,unit:"kg",step:1,max:20},{name:"Tomates",label:"Tomates",sub:"Cagette, au kilo",img:"tomate",price:740,unit:"kg",step:1,max:20},{name:"Piment",label:"Piment frais",sub:"Au kilo",img:"piment",price:680,unit:"kg",step:.5,max:5},{name:"Huile",label:"Huile de friture",sub:"Bidon, au litre",img:"huile",price:1060,unit:"L",step:5,max:25},{name:"Gaz",label:"Gaz butane",sub:"Recharge de 12,5 kg",img:"gaz",price:5200,unit:"bouteille",step:1,max:2},{name:"Cubes",label:"Cubes de bouillon",sub:"Bo\xEEte de 100",img:"../ui/cube_box",price:1750,unit:"bo\xEEte",step:1,max:5},{name:"Mayo",label:"Mayonnaise",sub:"Carton de 50 sachets",img:"../ui/mayo_pile",price:1500,unit:"carton",step:1,max:5}],qi={};Xn.forEach(n=>{qi[n.name]=n.step,Ot[n.name]=0});var Ga=0,o0=[],B2=()=>(vt?400+vt.speed*200:0)+Object.keys(d.emp).filter(n=>d.emp[n]).length*D_,O2=["Koffi","Awa","Adama","Fanta","Serge","Mariam","Ibrahim","Christelle","Yao","Aminata","Drissa","Gr\xE2ce"],Ls=[],l0=()=>Na(d.min),F2=1.1,z2=[[720,"HEURE_MIDI","\u{1F55B}"],[1090,"HEURE_SOIR","\u{1F306}"],[gh,"HEURE_FERME","\u{1F319}"]];function H2(n){if(!d.dayStarted||_e("start").style.display!=="none"&&_e("start").style.display)return;let e=d.min;d.min=Math.min(1439,d.min+n*F2);for(let[t,i,s]of z2)e<t&&d.min>=t&&(oe(`${s} ${xe(i)}`,4),it(i==="HEURE_FERME"?"level":"pop"),i==="HEURE_FERME"&&d.open&&E0(!1));Math.floor(e)!==Math.floor(d.min)&&(_e("heure").textContent=Na(d.min),_e("jourBarre").style.width=`${Math.max(0,Math.min(1,(d.min-js)/(gh-js)))*100}%`)}function Qa(n="home"){We.open=!0,We.app=n,document.body.classList.add("tel"),_e("phone").classList.add("on"),_e("act").style.visibility="hidden",Yt()}function Nl(){We.open=!1,document.body.classList.remove("tel"),_e("phone").classList.remove("on"),_e("act").style.visibility=""}_e("phoneBtn").addEventListener("pointerdown",n=>{n.stopPropagation(),We.open?Nl():Qa("home")});window.addEventListener("keydown",n=>{(n.key.toLowerCase()==="p"||n.key==="Tab")&&(n.preventDefault(),We.open?Nl():Qa("home"))});var k2={stock:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>',staff:'<circle cx="9" cy="8.5" r="3.4"/><path d="M3 19.5c.4-3.6 2.8-5.4 6-5.4s5.600 1.800 6 5.400"/><path d="M16 5.600a3.200 3.200 0 0 1 0 6M17.500 14.600c2 .6 3.200 2.200 3.500 4.900"/>',accounts:'<path d="M5 3.500h14v17l-2.300-1.500L14.300 20.500 12 19l-2.300 1.500L7.300 19 5 20.500z"/><path d="M8.500 8.500h7M8.500 12.500h7"/>',settings:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'},G2=[{id:"market",img:"market/tomate",name:"March\xE9"},{id:"shop",img:"shop/bassines",name:"Boutique"},{id:"wave",img:"ui/mobilemoney",name:"Wave"},{id:"accounts",name:"Comptes"},{id:"stock",name:"Stock"},{id:"staff",name:"\xC9quipe"},{id:"settings",name:"R\xE9glages"}],V2=n=>n.img?`<img src="assets/${n.img}.webp" alt="">`:`<svg viewBox="0 0 24 24">${k2[n.id]}</svg>`,Mv=n=>`<img src="assets/market/${n}.webp" alt="">`,W2='<svg viewBox="0 0 18 12"><path d="M0 9h3v3H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z"/></svg><svg viewBox="0 0 26 12"><path d="M0 1.500A1.500 1.500 0 0 1 1.500 0h20A1.500 1.500 0 0 1 23 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-20A1.500 1.500 0 0 1 0 10.500zM1.500 1.500v9h20v-9zM3 3h13v6H3zM24 4h1.500v4H24z" fill-rule="evenodd"/></svg>',q2=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],Np={};function c0(n){if(Np[n.nom])return Np[n.nom];let e=124,t=new ha,i=Xi(n),s=new Gn(e,e,{samples:4}),r=new An(20,1,.1,10),a=new _a(16774372,2.4),o=on.getRenderTarget();t.background=new Ae(12174530),a.position.set(1,2,3),t.add(i,a,new va(16777215,10127994,1.5)),i.scale.setScalar(1),i.updateMatrixWorld(!0);let l=new Un().setFromObject(i),c=l.max.y;r.position.set(.25,c-.14,1.75),r.lookAt(0,c-.19,0);let u=on.shadowMap.autoUpdate;on.shadowMap.autoUpdate=!1,on.setRenderTarget(s),on.render(t,r);let h=new Uint8Array(e*e*4);on.readRenderTargetPixels(s,0,0,e,e,h),on.setRenderTarget(o),on.shadowMap.autoUpdate=u,s.dispose();let f=document.createElement("canvas");f.width=f.height=e;let m=f.getContext("2d"),v=m.createImageData(e,e);for(let y=0;y<e;y++)for(let p=0;p<e;p++){let g=((e-1-y)*e+p)*4,_=(y*e+p)*4;for(let A=0;A<3;A++){let E=h[g+A]/255;v.data[_+A]=255*(E<=.0031308?E*12.92:1.055*E**(1/2.4)-.055)}v.data[_+3]=255}return m.putImageData(v,0,0),Np[n.nom]=f.toDataURL()}function Yt(){if(!We.open)return;let n=_e("phoneScreen"),e=n.querySelector(".liste,.acc,.staff,.wave")?.scrollTop||0,t=Ls.length,i=`<div class="pbar"><span>${l0()}</span><span>${ds}</span><span class="sig">${W2}</span></div>`,s=h=>`<div class="phead"><button class="back" data-go="home" aria-label="Retour">\u2039</button><b>${h}</b><span class="cash">${_t(We.app==="shop"?d.epargne:d.money)}</span></div>`,r="";if(n.classList.toggle("accueil",We.app==="home"),We.app==="home")r=`<div class="home"><div class="hh"><b>${l0()}</b><span>${q2[(d.day-1)%7]}, jour ${d.day}<br>${S0()}, niveau ${d.level}</span></div>
      <div class="apps">${G2.map(h=>`<button class="app" data-go="${h.id}"><span class="ico">${V2(h)}${h.id==="wave"&&t?`<i class="badge">${t}</i>`:""}</span>${h.name}</button>`).join("")}</div></div>`;else if(We.app==="market"){let h=Xn.reduce((m,v)=>m+Ot[v.name]*v.price,0),f=Xn.filter(m=>Ot[m.name]).length;r=s("March\xE9")+`<div class="outils"><span>Panier : <b>${f?`${f} article${f>1?"s":""}, ${_t(h)}`:"touche \xAB Ajouter \xBB"}</b></span>${f?'<button class="vb red" data-vide>Vider</button>':""}<button class="buy r" data-buy ${!f||h>d.money||Ga>0?"disabled":""}>${Ga>0?"Livraison en route":h>d.money?"Caisse trop juste":"Commander"}</button></div>
      <div class="liste">${Xn.map(m=>`<div class="art"><img src="assets/market/${m.img}.webp" alt=""><div><h4>${m.label}</h4><p>${m.sub} \xB7 en stock : ${J2(m.name)}</p><div class="px">${_t(m.price)} / ${m.unit}</div></div>
        <div class="dr"><span class="qty"><button data-m="${m.name}">\u2212</button><b>${qi[m.name]} ${m.unit}</b><button data-p="${m.name}">+</button></span><button class="add" data-add="${m.name}">${Ot[m.name]?`Panier : ${+Ot[m.name].toFixed(1)}`:`Ajouter ${_t(qi[m.name]*m.price)}`}</button></div></div>`).join("")}</div>`}else if(We.app==="wave")r=s("Wave")+`<div class="wave"><div class="wbal">Re\xE7u aujourd'hui<b>${_t(d.waveIn)}</b></div>
      ${Ls.length?'<div class="wsub">Ils disent avoir pay\xE9</div>':""}
      ${Ls.map((h,f)=>`<div class="wrow pend"><span>${h.from}<br><small>${_t(h.amount)} \xB7 ${h.arrived?"re\xE7u":"rien re\xE7u pour l'instant"}</small></span>
        <span>${h.arrived?"":`<button class="red" data-claim="${f}">R\xE9clamer</button>`}<button data-ok="${f}">Laisser partir</button></span></div>`).join("")}
      <div class="wsub">Transactions</div>
      ${d.waveLog.length?d.waveLog.slice(-8).reverse().map(h=>`<div class="wrow"><span>${h.from}<br><small>${h.time}</small></span><b class="in">+${_t(h.amount)}</b></div>`).join(""):`<div class="empty">Aucun paiement pour l'instant.</div>`}</div>`;else if(We.app==="accounts"){let h=B2(),f=d.recette-h,m=d.dayStarted&&!d.open&&Lt.length===0,v=Math.max(0,f),y=cd(),p=Math.round(v*We.ep/100/25)*25,g=Math.round(v*We.pay/100/25)*25,_=(A,E,C="")=>`<div class="row ${C}"><span>${A}</span><b>${E}</b></div>`;r=s(`Comptes du jour ${d.day}`)+`<div class="acc"><div class="col">${_("Recette",_t(d.recette),"big")}${_(`${Mv("billets")}Esp\xE8ces`,_t(d.cash))}${_('<img src="assets/ui/mobilemoney.webp" alt="">Wave',_t(d.waveIn))}
      ${d.lostWave?_("Wave jamais re\xE7us",`\u2212${_t(d.lostWave)}`,"neg"):""}${d.stolenFish?_("Poisson pay\xE9 moins cher",`\u2212${_t(d.stolenFish)}`,"neg"):""}${d.stolenCubes?_("Cubes vol\xE9s",`\u2212${_t(d.stolenCubes)}`,"neg"):""}
      ${_("Clients servis",d.served)}${_("Partis f\xE2ch\xE9s",d.angry,d.angry?"neg":"")}${d.complaints?_("Plaintes",d.complaints):""}${d.caught?_("Malins attrap\xE9s",d.caught):""}${_("Salaires",`\u2212${_t(h)}`)}${_("B\xE9n\xE9fice",_t(f),`big ${f<0?"neg":""}`)}</div>
      <div class="col"><div class="sub">Objectif du niveau ${d.level} ${Kv()?"atteint":""}</div>${_("Clients servis",`${d.served} / ${y.served}`,d.served>=y.served?"":"neg")}${_("Recette",`${_t(d.recette)} / ${_t(y.recette)}`,d.recette>=y.recette?"":"neg")}${_("F\xE2ch\xE9s au maximum",`${d.angry} / ${y.angry}`,d.angry<=y.angry?"":"neg")}
      ${m?`<label>J'\xE9pargne ${We.ep} % <b>${_t(p)}</b><input id="rEp" type="range" min="0" max="100" step="10" value="${We.ep}"></label>
        <label>Je me paie ${We.pay} % <b>${_t(g)}</b><input id="rPay" type="range" min="0" max="100" step="10" value="${We.pay}"></label>
        ${_("\xC9pargne en tout",_t(d.epargne+p))}${_("Caisse demain matin",_t(d.money-h-p-g),"big")}
        <button class="sleep" data-sleep ${We.ep+We.pay>100||d.money-h-p-g<0?"disabled":""}>Aller dormir</button>`:`${_(`${Mv("portemonnaie")}\xC9pargne`,_t(d.epargne))}${_("Ma poche",_t(d.poche))}
        <div class="hint">${d.open?"Ferme la boutique et sers les derniers clients pour faire les comptes.":d.dayStarted?"Il reste des clients \xE0 servir.":"Ouvre la boutique pour commencer la journ\xE9e."}</div>`}</div></div>`,We.salary=h,We.epAmt=p,We.payAmt=g}else if(We.app==="staff"){let h=vt,f=m=>`<span class="jauge">${[1,2,3,4].map(v=>`<i class="${v<=m?"on":""}"></i>`).join("")}</span>`;r=s("\xC9quipe")+`<div class="staff">${h?`<div class="emp"><img class="vide" src="${c0(qn.apprenti)}" alt=""><div><b>${h.name}</b>, d\xE9coupe et friture<br>Vitesse ${f(h.speed)}<br><small>${_t(400+h.speed*200)} par jour</small></div>
      <div class="bt"><button data-train ${h.speed>=4||d.money<Lp(h)?"disabled":""}>${h.speed>=4?"Au maximum":`Former, ${_t(Lp(h))}`}</button><button class="red" data-fire>Virer</button></div></div>`:`<div class="empty">Personne \xE0 la friture.${Wi?" Un jeune attend devant pour demander du travail.":""}</div>`}
      ${Object.entries(ml).map(([m,v])=>{let y=d.emp[m],p=d.level<yv;return`<div class="emp"><img class="vide" src="${c0(v.who())}" alt=""><div><b>${y?y.name:v.titre}</b>${y?`, ${v.titre.toLowerCase()}`:""}<br>${v.fait}<br><small>${_t(D_)} par jour</small></div>
        <div class="bt">${y?`<button class="red" data-vire="${m}">Virer</button>`:`<button data-engage="${m}" ${p||d.money<v.prime?"disabled":""}>${p?`Au niveau ${yv}`:`Engager, ${_t(v.prime)}`}</button>`}</div></div>`}).join("")}</div>`}else We.app==="settings"?r=s("R\xE9glages")+`<div class="acc"><div class="col">
      <label class="tog"><span>Sons</span><input type="checkbox" data-aud="sfx" ${ve.on.sfx?"checked":""}></label>
      <label class="tog"><span>Musique</span><input type="checkbox" data-aud="music" ${ve.on.music?"checked":""}></label>
      ${vp()?`<button class="sleep" data-plein>${ch()?"Quitter le plein \xE9cran":"Plein \xE9cran"}</button>`:""}
      <button class="sleep" data-tuto>Revoir le tutoriel</button></div>
      <div class="col"><div class="hint">La partie se sauvegarde chaque soir, quand tu vas dormir.</div>
      <button class="sleep red" data-reset>Effacer la partie et recommencer</button></div></div>`:We.app==="stock"?r=s("Stock")+K2():We.app==="shop"&&(r=s("Boutique")+Q2());n.innerHTML=i+r;{let h=n.querySelector(".liste,.acc,.staff,.wave");h&&We.vu===We.app&&(h.scrollTop=e),We.vu=We.app}n.querySelectorAll("[data-go]").forEach(h=>{h.onclick=()=>{We.app=h.dataset.go,Yt()}}),n.querySelectorAll("[data-m]").forEach(h=>{h.onclick=()=>{{let f=Xn.find(m=>m.name===h.dataset.m);qi[f.name]=Math.max(f.step,qi[f.name]-f.step)}Yt()}}),n.querySelectorAll("[data-p]").forEach(h=>{h.onclick=()=>{{let f=Xn.find(m=>m.name===h.dataset.p);qi[f.name]=Math.min(f.max,qi[f.name]+f.step)}Yt()}}),n.querySelectorAll("[data-add]").forEach(h=>{h.onclick=()=>{Ot[h.dataset.add]+=qi[h.dataset.add],Yt()}}),n.querySelectorAll("[data-filtre]").forEach(h=>{h.onclick=()=>{We.filtre=h.dataset.filtre,We.vu="",Yt()}});{let h=n.querySelector("[data-vide]");h&&(h.onclick=()=>{Xn.forEach(f=>{Ot[f.name]=0}),Yt()})}let a=n.querySelector("[data-buy]");a&&(a.onclick=$2),n.querySelector("[data-plein]")?.addEventListener("click",async()=>{ch()?await Kx():await _p(),Yt()}),n.querySelectorAll("[data-ok]").forEach(h=>{h.onclick=()=>iw(+h.dataset.ok)}),n.querySelectorAll("[data-claim]").forEach(h=>{h.onclick=()=>sw(+h.dataset.claim)}),_e("rEp")&&(_e("rEp").oninput=h=>{We.ep=+h.target.value,Yt()},_e("rPay").oninput=h=>{We.pay=+h.target.value,Yt()}),n.querySelectorAll("[data-aud]").forEach(h=>{h.onchange=()=>Q_(h.dataset.aud,h.checked)}),n.querySelector("[data-tuto]")?.addEventListener("click",()=>{Nl(),j0()});let o=n.querySelector("[data-reset]");o&&(o.onclick=()=>{if(!o.dataset.sure){o.dataset.sure=1,o.textContent="Appuie encore pour tout effacer";return}localStorage.removeItem(Qh),location.reload()}),n.querySelectorAll("[data-shop]").forEach(h=>{h.onclick=()=>z_(h.dataset.shop)});let l=n.querySelector("[data-sleep]");l&&(l.onclick=aw);let c=n.querySelector("[data-train]");c&&(c.onclick=()=>{d.money-=Lp(vt),vt.speed++,At(),oe(`${vt.name} : \xAB ${xe("APPRENTI_FORME")} \xBB \u{1F4AA}`),Yt()}),n.querySelectorAll("[data-engage]").forEach(h=>{h.onclick=()=>{let f=h.dataset.engage;d.money-=ml[f].prime,B0(f),oe(`${d.emp[f].name} : \xAB ${xe(f==="plonge"?"PLONGEUSE_EMBAUCHE":"SALLE_EMBAUCHE")} \xBB`,3),At(),Yt()}}),n.querySelectorAll("[data-vire]").forEach(h=>{h.onclick=()=>{let f=d.emp[h.dataset.vire].name;N_(h.dataset.vire),oe(`${f} : \xAB ${xe("APPRENTI_VIRE")} \xBB`),Yt()}});let u=n.querySelector("[data-fire]");u&&(u.onclick=()=>{L_(vt),Yt()})}We.ep=20;We.pay=20;function $2(){let n=Xn.reduce((e,t)=>e+Ot[t.name]*t.price,0);d.money-=n,o0=[];for(let e of Xn)Ot[e.name]&&e.name==="\u0152ufs"?d.eggs=(d.eggs||0)+30*Ot[e.name]:Ot[e.name]&&e.name==="Eau"?d.waterSachets+=30*Ot[e.name]:Ot[e.name]&&e.name==="Bidons"?d.bottles+=12*Ot[e.name]:Ot[e.name]&&e.name==="Cubes"?d.cubes+=100*Ot[e.name]:Ot[e.name]&&e.name==="Mayo"?d.mayoSachets+=50*Ot[e.name]:Ot[e.name]&&e.name==="Gaz"?d.gas=Math.min(25,d.gas+12.5*Ot[e.name]):Ot[e.name]&&o0.push({name:e.name,qty:Ot[e.name]}),Ot[e.name]=0;Ga=20,Dt(),At(),Yt(),oe("Commande pay\xE9e \u2714 Le pousse-pousse arrive \u{1F6FA}")}var Zs=null,fl=null,gl=null,Mh=0;function F_(n){let e=fl.getContext("2d");e.fillStyle="#2f8f3a",e.fillRect(0,0,256,144),e.strokeStyle="#e8f5e8",e.lineWidth=2,e.strokeRect(8,8,240,128),e.beginPath(),e.moveTo(128,8),e.lineTo(128,136),e.stroke(),e.beginPath(),e.arc(128,72,18,0,Math.PI*2),e.stroke();for(let t=0;t<10;t++){let i=128+Math.sin(n*.7+t*1.7)*100,s=72+Math.cos(n*.9+t*2.3)*50;e.fillStyle=t<5?"#f28a2f":"#ffffff",e.fillRect(i-3,s-4,6,8)}e.fillStyle="#fff",e.beginPath(),e.arc(128+Math.sin(n*1.3)*90,72+Math.sin(n*1.7)*45,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(0,0,0,.6)",e.fillRect(6,6,74,16),e.fillStyle="#fff",e.font="bold 12px sans-serif",e.fillText("CIV 1 - 0 ",10,18),gl.needsUpdate=!0}var X2=n=>Re({color:16777215,roughness:n?.5:.16,metalness:.02},`vec2 q = vB.xy / 0.40, i = floor(q), f = fract(q) - 0.5; float d = abs(f.x) + abs(f.y), r = length(f), m = mod(i.x + i.y, 2.0);
  vec3 c = ${n?"mix(vec3(0.33,0.34,0.35), vec3(0.43,0.44,0.45), m)":"mix(vec3(0.86,0.83,0.76), vec3(0.80,0.77,0.69), m)"};
  ${n?"c *= 0.92 + 0.1*step(0.5, fract((f.x+f.y)*9.0));":"if (abs(d-0.36) < 0.025 || abs(r-0.13) < 0.018) c = vec3(0.09,0.26,0.36); if (r < 0.06) c = vec3(0.70,0.33,0.07); if (d > 0.80) c = vec3(0.09,0.26,0.36);"}
  c *= 0.95 + 0.07*nn(vec3(vB.xy*5.0,1.0)); if (max(abs(f.x),abs(f.y)) > 0.488) c = vec3(0.42,0.40,0.36); diffuseColor.rgb = c;`),Y2=new Be({color:12574952,transparent:!0,opacity:.17,roughness:.03,metalness:.35,side:xt,depthWrite:!1}),Sh=new Be({color:12896717,roughness:.35,metalness:.5});function j2(){let n=(a,o,l,c,u=2.75,h=0)=>{let f=new ke;f.position.set(a,h,o),f.rotation.y=c,f.add(nt("Chassis",[l,u,.07,0],Sh));let m=new se(new ot(l-.06,u-.08,.012).translate(0,u/2,0),Y2);return f.add(m),Y.add(f),f},e=tt/2,t=[-3.5,-2.45,-1.4,-.35,.7],i=[.7,2.45];for(let a=0;a<4;a++)n((t[a]+t[a+1])/2,e,t[a+1]-t[a],0);n(2.975,e,1.05,0),Fn.push({x0:-3.5,x1:i[0],z0:e-.04,z1:e+.04},{x0:i[1],x1:3.5,z0:e-.04,z1:e+.04}),n(i[0],e+.42,.86,Math.PI/2,2.2),n(i[1],e+.42,.86,Math.PI/2,2.2);for(let a of[-1,1])for(let o of[0,1])n(a*Pt/2,ln+.525+o*1.05,1.05,Math.PI/2,2.37,.38);Oe(Pt+.14,.12,.12,Sh,0,2.75,e);for(let a of[-1,1])Oe(.12,.12,e-ln,Sh,a*Pt/2,2.75,(e+ln)/2);let s=new se(new Bn(Pt+.2,e-ln+.35).rotateX(-Math.PI/2+.03),new Be({color:13625066,transparent:!0,opacity:.38,roughness:.3,side:xt}));s.position.set(0,2.92,(e+ln)/2),Y.add(s);for(let a=-3;a<=3;a+=1.5)Oe(.05,.06,e-ln,Sh,a,2.84,(e+ln)/2);let r=Qe(14864290,.8);Oe(Pt,.32,.1,r,0,xi-.02,-tt/2);for(let a of[-1,1])Oe(.1,.26,ed,r,a*Pt/2,xi-.02,td);zv()}var O0=new ah(Y,xi),Ir={scene:Y,box:Oe,cyl:en,label:vl,mat:Qe,solids:Fn,CT:le,TOP:It,W:Pt,D:tt,COV:ln,WALL_H:xi,tables:vi,carafes:Ja,state:d,toileCiree:ET,devantComptoir:TT,washBasin:$v,rinseBasin:Xv,savon:ld,bins:gs,murets:Uv,poteaux:Bv,tableEau:qv,lumieres:O0};function F0(n){if(d.up[n]=!0,Xx(n,Ir),n==="porcelaine"&&(bn=Math.min(Vp,bn+4),Dt()),n==="evier"&&([Cn,$i].forEach(e=>{e.userData.eau.sale.value=0}),ce.push({obj:Ir.evier,label:()=>`Poser \xE0 tremper (${d.carrying.userData.pile})`,action:()=>{let e=Yn();fd(e.userData.pile)},canUse:()=>d.carrying?.userData.kind==="dirty"},{obj:Ir.evier,label:()=>`Laver la vaisselle (${d.trempe})`,action:()=>{Za.visible=!1,ps.start()},canUse:()=>!d.carrying&&d.trempe>0})),n==="assiettes"&&(bn=Math.min(Vp,bn+4),Dt()),n==="peinture"&&Nv.forEach(e=>{e.material=bT}),n==="carreaux"&&_T.forEach((e,t)=>{e.material=X2(t===1)}),n==="vitres"&&(mp(Ir),j2()),n==="ventilo"){Zs=new ke;let e=new se(new sn(.02,.02,.5,8),Qe(14540253));e.position.y=-.25,Zs.add(e);let t=new ke;t.position.y=-.5,Zs.add(t);for(let i=0;i<4;i++){let s=nt("Pale",[.56,.04,.13,-.02],Qe(16118506,.5));s.position.x=.3;let r=new ke;r.rotation.y=i*Math.PI/2,r.add(s),t.add(r)}Zs.userData.hub=t,Zs.position.set(0,xi,-2.6),Y.add(Zs)}if(n==="tele"){{let t=nt("Tele",[.98,.6,.06,0],pn(789775,.25));t.position.set(-.1,1.74,-tt/2+.12),Y.add(t)}fl=document.createElement("canvas"),fl.width=256,fl.height=144,gl=new Wn(fl),gl.colorSpace=Ht;let e=new se(new Bn(.86,.49),new wi({map:gl}));e.position.set(-.1,2.05,-tt/2+.158),Y.add(e),F_(0)}if(n==="glaciere"&&(Ps.visible=_0.visible=!0,Fn.push({x0:Ps.position.x-.225,x1:Ps.position.x+.225,z0:Ps.position.z-.17,z1:Ps.position.z+.17}),d.waterSachets=30,Xn.find(e=>e.name==="Eau")||(Xn.push({name:"Eau",label:"Eau en sachet",sub:"Balle de 30 sachets",img:"eau",price:750,unit:"balle",step:1,max:6}),qi.Eau=1,Ot.Eau=0)),n==="bidons"){let e=new ke;Y.add(e);for(let t=0;t<6;t++){let i=nt("Bouteille",[.068,.2,.068,0],sl),s=nt("Bouteille",[.03,.026,.03,0],pn(2060213,.4));i.position.set(le.x+1.92+t%3*.12,.45,le.z+.09+Math.floor(t/3)*.11),s.position.copy(i.position).add(new I(0,.186,0)),e.add(i,s)}ce.push({obj:e,label:()=>`Bidon d'eau +1 (${d.bottles})`,action:()=>{d.bottles--,d.carrying.userData.bottle=(d.carrying.userData.bottle||0)+1,_i(d.carrying)},canUse:()=>d.carrying&&(d.carrying.userData.kind==="plate"||d.carrying.userData.kind==="sachet")&&d.bottles>0&&(d.carrying.userData.bottle||0)<2}),d.bottles=12,Xn.find(t=>t.name==="Bidons")||(Xn.push({name:"Bidons",label:"Bidons d'eau",sub:"Pack de 12",img:"bidon",price:900,unit:"pack",step:1,max:6}),qi.Bidons=1,Ot.Bidons=0)}if(n==="distrib"){let e=je(Oe(.33,.98,.32,pn(15659248,.3),-3.24,0,-2.3,{solid:!0}),"Fontaine");e.rotation.y=Math.PI/2;{let t=nt("Bonbonne",[.27,.4,.27,0],new Be({color:5940956,transparent:!0,opacity:.55,roughness:.08}));t.rotation.x=Math.PI,t.position.set(-3.24,1.36,-2.3),Y.add(t)}ce.push({obj:e,label:()=>"Remplir la carafe (eau fra\xEEche)",action:()=>{d.carrying.userData.level=1,xd(d.carrying),oe("Carafe pleine d'eau fra\xEEche \u2744\uFE0F\u{1F4A7}")},canUse:()=>d.carrying&&d.carrying.userData.kind==="carafe"&&d.carrying.userData.level<.99})}if(n==="congel"){{let e=Oe(.98,.89,.63,Qe(15856886,.3),-1.9,0,3.55,{solid:!0});je(e,"Congel"),e.rotation.y=Math.PI}Oe(.06,.06,.01,2273354,-1.55,.7,3.245)}if(n==="clim"&&je(Oe(.95,.31,.24,Qe(16250869,.35),1.4,2,-tt/2+.19),"Clim"),n==="table3"){let e=vi[2];e.enabled=!0,e.parts.forEach(t=>{t.visible=!0}),Fn.push({x0:e.x-.6,x1:e.x+.6,z0:-3.15,z1:-2.45},{x0:e.x-.6,x1:e.x+.6,z0:-2.29,z1:-2.01},{x0:e.x-.6,x1:e.x+.6,z0:-3.64,z1:-3.36})}if(n==="tables"&&vi.forEach(e=>{e.mesh.material=Qe(3112912,.4),e.parts[1].material=e.parts[2].material=Qe(15263976,.4)}),n==="lavabo"&&(je(Oe(.2,.8,.2,Qe(16053488,.2),-1,0,3.6,{solid:!0}),"Lavabo_Pied"),je(en(.25,.18,.15,new Be({color:16316660,roughness:.15,side:xt}),-1,.78,3.6),"Lavabo"),Oe(.05,.25,.05,11579568,-1,.94,3.42)),n==="machine"){let e=nt("Machine",[.34,.3,.25,0],rh);e.position.set(-2.93,.85,2.7),e.rotation.y=.35,Y.add(e),u0=e}if(n==="oeufs"){Oe(.45,.85,.45,9067058,le.x+2.05,0,le.z-.55,{solid:!0}),Sv=en(.17,.13,.1,16118506,le.x+2.05,.85,le.z-.55);for(let e=0;e<6;e++){let t=new se(new Fi(.035,10,8),Qe(15983555));t.scale.y=1.3,t.position.set(le.x+2+e%3*.05,.98,le.z-.59+Math.floor(e/3)*.07),Y.add(t)}d.eggs=30,ce.push({obj:Sv,label:()=>`\u0152uf +1 (${d.eggs} restants)`,action:()=>{d.eggs--,d.carrying.userData.egg=(d.carrying.userData.egg||0)+1,_i(d.carrying)},canUse:()=>Zn()&&d.eggs>0&&(d.carrying.userData.egg||0)<2}),Xn.find(e=>e.name==="\u0152ufs")||(Xn.push({name:"\u0152ufs",label:"\u0152ufs",sub:"Plaquette de 30",img:"oeufs",price:2400,unit:"plaq.",step:1,max:5}),qi.\u0152ufs=1,Ot.\u0152ufs=0)}if(n==="enseigne"){let e=Cr=vl(Bh(ds),3.2,.9,0,Pl,Cl+.015,0,Fv);e.material.emissive=new Ae(16774368),e.material.emissiveIntensity=.55,e.material.emissiveMap=e.material.map,zv()}}var Sv=null,u0=null;function Z2(n){if(Zs&&(Zs.userData.hub.rotation.y+=n*9),Ir.enceinte&&d.open){let e=1+Math.max(0,Math.sin(performance.now()/1e3*11.5))*.03;Ir.enceinte.scale.setScalar(e)}gl&&(Mh+=n,Math.floor(Mh*12)!==Math.floor((Mh-n)*12)&&F_(Mh))}function z_(n){let e=Da.find(t=>t.id===n);if(!(d.up[n]||d.epargne<e.price||e.needs&&!d.up[e.needs]||d.level<(e.lvl||1))){d.epargne-=e.price,F0(n),it("level"),oe(`\u{1F6E0}\uFE0F ${e.name} : ${xe("AMELIORATION")}`,3);{let t=Ir[n];t?.isObject3D&&a0.setFromObject(t).getSize(E2).length()<3.2&&!a0.isEmpty()&&dl.push({o:t,t:0})}At(),Yt()}}function J2(n){return{Eau:`${d.waterSachets} sachets`,Bidons:`${d.bottles} bidons`,\u0152ufs:`${d.eggs||0} \u0153ufs`,Cubes:`${d.cubes} cubes`,Mayo:`${d.mayoSachets} sachets`,Gaz:`${Math.round(d.gas/12.5*100)} % bouteille`}[n]??`${+Dh(n).toFixed(2)} ${Fh[n]||"kg"}`}function Dh(n){if(n in d.kg)return d.kg[n];let e={Thon:3,Atti\u00E9k\u00E9:5,Oignons:5,Tomates:5,Huile:5},t=0,i=0;for(let s of Object.values(jn))for(let r of s.items)r&&r.userData.name===n&&(t+=r.userData.qty||e[n],i++);return t+=Math.max(0,(d.stock[n]||0)-i)*e[n],t}function K2(){let n=(i,s,r,a)=>`<div class="row${a?" neg":""}"><span><img src="assets/${i}.webp" alt="">${s}</span><b>${r}</b></div>`,e=Dh("Thon"),t=(i,s,r)=>n(`market/${r}`,i,`${+Dh(i).toFixed(2)} kg`,Dh(i)<s);return`<div class="acc"><div class="col"><div class="sub">R\xE9serve</div>
    ${n("market/thon","Thon",`${e} kg${ii?` et ${ii} morceaux`:""}`,e===0&&ii===0)}${t("Atti\xE9k\xE9",.5,"attieke")}${t("Oignons",.2,"oignon")}${t("Tomates",.2,"tomate")}${t("Piment",.05,"piment")}
    ${n("market/huile","Huile",`${+d.kg.Huile.toFixed(1)} L, faitout ${Math.round(d.potOil/ka*100)} %`,d.kg.Huile<1)}${n("market/gaz","Gaz",`${Math.round(d.gas/12.5*100)} %`,d.gas<2)}
    ${n("ui/cube_box","Cubes",d.cubes,d.cubes<10)}${n("ui/mayo_pile","Mayonnaise",d.mayoSachets,d.mayoSachets<8)}
    ${d.up.glaciere?n("market/eau","Sachets d'eau",d.waterSachets,d.waterSachets<5):""}${d.up.bidons?n("market/bidon","Bidons d'eau",d.bottles,d.bottles<3):""}${d.up.oeufs?n("market/oeufs","\u0152ufs bouillis",d.eggs||0,(d.eggs||0)<5):""}
    </div><div class="col"><div class="sub">Au comptoir</div>
    ${ti.map((i,s)=>n("ui/fish",`Bac de ${i} F`,`${un[s].length} morceaux`,un[s].length===0)).join("")}
    ${n("ui/fish","Dans la passoire",`${Sn.length} morceaux`)}${n("market/oignon","Bol oignon-tomate",`${d.garnis} parts`,d.garnis<2)}
    ${n("shop/assiettes","Assiettes propres",`${bn} / ${Wp()}`,bn<2)}${n("market/savon","Vaisselle \xE0 laver",d.trempe,d.trempe>5)}
    ${n("market/balai","Poubelle",`${d.ordures*10} %`,d.ordures>=8)}${n("market/seau","Barriques d'eau",Oh.map(i=>`${Math.round(i.userData.level*100)} %`).join(" et "),Oh.some(i=>i.userData.level<.2))}</div></div>`}function Q2(){let n=We.filtre||"dispo",e=Object.keys(d.up).length,t=s=>d.level<s.lvl||s.needs&&!d.up[s.needs],i=Da.filter(s=>n==="pose"?d.up[s.id]:n==="bientot"?!d.up[s.id]&&t(s):!d.up[s.id]&&!t(s));return`<div class="outils"><div class="filtres">${[["dispo","\xC0 acheter"],["bientot","Plus tard"],["pose","Install\xE9"]].map(([s,r])=>`<button class="${n===s?"on":""}" data-filtre="${s}">${r}</button>`).join("")}</div><span class="r">Pay\xE9 avec l'\xE9pargne \xB7 <b>${e}/${Da.length}</b></span></div>
    <div class="liste">${i.map(s=>`<div class="art ${n==="bientot"?"ferme":""}"><img src="assets/shop/${s.id}.webp" alt=""><div><h4>${s.name}</h4><p>${s.desc}</p><div class="px">${_t(s.price)}</div></div>
      <div class="dr">${d.up[s.id]?'<span class="fait">Install\xE9</span>':d.level<s.lvl?`<span class="ver">Niveau ${s.lvl}</span>`:t(s)?`<span class="ver">Apr\xE8s :<br>${Da.find(r=>r.id===s.needs).name}</span>`:`<button class="add" data-shop="${s.id}" ${d.epargne<s.price?"disabled":""}>${d.epargne<s.price?`Manque ${_t(s.price-d.epargne)}`:"Acheter"}</button>`}</div></div>`).join("")||`<div class="art"><i></i><div><h4>${n==="pose"?"Rien d'install\xE9 pour l'instant":"Tout est achet\xE9 \xE0 ce niveau"}</h4><p>${n==="pose"?"Mets de l'argent dans l'\xE9pargne le soir, puis ach\xE8te ici.":"De nouveaux articles arrivent au prochain niveau."}</p></div></div>`}</div>`}function ew(n,e,t){n.mode="wavePay",n.waitPlate=e,n.body.add(e),e.position.set(0,1,.3),e.rotation.set(0,0,0);let i=Math.random()<.2,s={c:n,amount:n.order.total,from:jt(O2),arriveIn:i?1/0:2+Math.random()*6,arrived:!1,cheat:i,reply:t};Ls.push(s),n.bubble.innerHTML=`<div class="ord"><span class="wv">Wave</span><b>${_t(s.amount)}</b></div><div class="pat"><i></i></div>`,Vt(n.body,xe("WAVE_ENVOIE",{prix:s.amount}),3),Yt()}function tw(n){for(let e of Ls)e.arrived||(e.arriveIn-=n,e.arriveIn<=0&&(e.arrived=!0,d.waveIn+=e.amount,d.money+=e.amount,d.recette+=e.amount,d.waveLog.push({from:e.from,amount:e.amount,time:l0()}),oe(`\u{1F4F2} Wave : +${_t(e.amount)} de ${e.from}`),it("wave"),At(),Yt()));Ga>0&&(Ga-=n,Ga<=0&&(K_(o0)==="here"&&oe("\u{1F6FA} Ta commande est sur le pousse-pousse !"),Yt()))}function nw(n){let e=Ls.splice(n,1)[0];return d.served++,e}function iw(n){let e=nw(n);e.arrived?oe(e.reply):(d.lostWave+=e.amount,setTimeout(()=>oe(`\u{1F98A} Le Wave de ${e.from} (${_t(e.amount)}) n'est jamais arriv\xE9\u2026 tu t'es fait avoir !`,3.5),6e3)),qh(e.c,e.c.waitPlate),Yt()}function sw(n){let e=Ls[n];if(!e.cheat){oe(`\xAB ${xe("WAVE_RESEAU_LENT")} \xBB`);return}Ls.splice(n,1),Math.random()<.6?(d.money+=e.amount,d.recette+=e.amount,d.cash+=e.amount,d.served++,oe(`\xAB ${xe("WAVE_PRIS_LA_MAIN")} \xBB +${_t(e.amount)} en esp\xE8ces \u{1F605}`,3),qh(e.c,e.c.waitPlate)):(d.lostWave+=e.amount,oe(`${xe("WAVE_FUIT")} \u{1F3C3}\u{1F3FE}\u200D\u2642\uFE0F\u{1F4A8}`,3),qh(e.c,e.c.waitPlate)),At(),Yt()}var h0=!1;function rw(n){tw(n),d.dayStarted&&!d.open&&Lt.length===0&&!h0&&(h0=!0,oe("\u{1F319} Journ\xE9e finie ! Sors ton t\xE9l\xE9phone \u2192 Comptes \u{1F4CA}",4),We.open&&We.app==="accounts"&&Yt())}function aw(){d.money-=We.salary+We.epAmt+We.payAmt,d.epargne+=We.epAmt,d.poche+=We.payAmt,d.day++,d.min=js,d.day<=10&&La(`jour-${d.day}`,`Jour ${d.day} atteint`);let n=Kv();n&&(d.level++,d.epargne+=yp(d.level)),d.recette=0,d.served=0,d.angry=0,d.complaints=0,d.stolenFish=0,d.stolenCubes=0,d.caught=0,d.critiqueVue=!1,d.cash=0,d.waveIn=0,d.lostWave=0,d.waveLog=[],d.dayStarted=!1,h0=!1,Nl(),At(),si.target&&Math.random()<.6&&(si.target=0,si.timer=100);let e=R_();Y0(),ow(n),e&&setTimeout(()=>oe(e,4),5200),n||setTimeout(()=>oe(`${xe("OBJECTIF_RATE")}`,5),2600)}function ow(n){let e=_e("nuit");e.innerHTML=`<div><small>Jour</small><b>${d.day}</b><i>${Na(js)}</i></div>`,e.classList.add("on"),_e("heure").textContent=Na(d.min),_e("jourBarre").style.width="0%",re.x=1.6,re.z=3.2,re.yaw=Math.PI,re.pitch=0,setTimeout(()=>{e.classList.remove("on"),n&&lw()},1900)}function lw(){let n=rv[d.level]||[],e=Da.filter(i=>i.lvl===d.level).length,t=_e("fete");t.innerHTML=`<div class="fc"><div class="fn"><span>Niveau</span><b>${d.level}</b></div><div class="ft"><small>Ton nouveau titre</small><h2>${S0()}</h2><p>\xAB ${xe("NIVEAU_GAGNE")} \xBB</p>
    <div class="fl">${n.map(i=>`<div><img src="assets/${i.img}.webp" alt=""><b>${i.t}</b><small>${i.d}</small></div>`).join("")}</div>
    <div class="fb"><span>Le quartier cotise : <b>+${_t(yp(d.level))}</b> d'\xE9pargne${e?` \xB7 ${e} article${e>1?"s":""} de plus \xE0 la Boutique`:""}</span><button data-ok>Au travail</button></div></div></div>`,t.classList.add("on"),it("fete"),H_(),t.querySelector("[data-ok]").addEventListener("pointerdown",i=>{i.stopPropagation(),it("tap"),t.classList.remove("on"),Y0()})}function H_(n=46){let e=_e("fete");for(let t=0;t<n;t++){let i=document.createElement("u");i.style.cssText=`left:${Math.random()*100}%;background:${["#e8edf0","#2f8f4e","#d8a31c","#c0392b","#2f7fb8"][t%5]};animation-delay:${Math.random()*.9}s;animation-duration:${1.9+Math.random()*1.6}s`,e.appendChild(i)}}setInterval(()=>{We.open&&We.app==="wave"&&Yt()},1e3);var ri=7.4,ms=7.8,Xa=12.8,Ya=14.6;function z0(n,e,t,i=1,s=1){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new Wn(r);return a.wrapS=a.wrapT=hr,a.repeat.set(i,s),a.colorSpace=Ht,a}var H0=(n,e,t,i,s,r=3)=>{for(let a=0;a<i;a++)n.fillStyle=s[a%s.length],n.fillRect(Math.random()*e,Math.random()*t,r,r)},k0=z0(256,256,(n,e,t)=>{n.fillStyle="#b0623a",n.fillRect(0,0,e,t),H0(n,e,t,2500,["#9a5030","#c27248","#8a4a2a","#d08a5a"],3)},12,2),cw=z0(512,256,(n,e,t)=>{n.fillStyle="#4a4744",n.fillRect(0,0,e,t),H0(n,e,t,6e3,["#3e3b39","#57534f","#35322f"],2);for(let i=0;i<7;i++)n.fillStyle="rgba(30,28,26,.55)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,8+Math.random()*22,5+Math.random()*12,Math.random()*3,0,7),n.fill();for(let i=0;i<5;i++)n.fillStyle="rgba(176,98,58,.5)",n.beginPath(),n.ellipse(Math.random()*e,Math.random()<.5?6:t-6,30,10,0,0,7),n.fill();n.fillStyle="rgba(235,225,200,.75)";for(let i=10;i<e;i+=64)n.fillRect(i,t/2-3,34,6)},6,1);function _d(n,e,t,i,s,r=0){let a=new se(new Bn(n,e),t);return a.rotation.x=-Math.PI/2,a.position.set(i,r,s),a.receiveShadow=!0,Y.add(a),a}var eo=200,k_=[];function yd(n,e,t,i){let s=n.clone();s.repeat.set(e,t),s.needsUpdate=!0;let r=new Be({map:s,roughness:i});return k_.push(r),r}_d(eo,ri-tt/2+.2,yd(k0,30,1),0,(tt/2-.2+ri)/2,-.01);_d(eo,Xa-ms,yd(cw,15,1),0,(ms+Xa)/2,.005);_d(eo,Ya-Xa+1,yd(k0,30,1),0,(Xa+Ya+1)/2,-.01);_d(eo,tt+20,yd(k0,30,4),0,tt/2-.2-(tt+20)/2,-.03);Oe(eo,.02,ms-ri,2762274,0,-.05,(ri+ms)/2);for(let n of[ri,ms])Oe(eo,.1,.06,9077880,0,-.04,n);Oe(2.2,.06,ms-ri+.1,10130570,.4,0,(ri+ms)/2);Oe(1.6,.06,ms-ri+.1,10130570,-9,0,(ri+ms)/2);var uw=Qo(4160053),hw=Qo(6065978);function G_(n,e,t,i,s){let r=Ra(n,{feuilles:s,tronc:Ex});r.position.set(e,0,t),r.scale.setScalar(i),r.rotation.y=e*2.3,Y.add(r)}function G0(n,e,t=1){if(Et("Manguier"))return G_("Manguier",n,e,t,uw);en(.14*t,.2*t,2.2*t,5913122,n,0,e,{solid:Math.abs(n)<8&&e<ri});let i=Qe(3107370,.9),s=Qe(4030256,.9);[[0,2.7,0,1.3],[.8,2.4,.3,.9],[-.7,2.5,-.2,1],[.2,3.3,-.4,.9],[-.3,2.3,.7,.8]].forEach(([r,a,o,l],c)=>{let u=new se(new pr(l*t,1),c%2?i:s);u.position.set(n+r*t,a*t,e+o*t),u.castShadow=!0,Y.add(u)})}function V0(n,e,t=1){if(Et("Badamier"))return G_("Badamier",n,e,t,hw);let i=Qe(8020032,.9);for(let a=0;a<7;a++){let o=new se(new sn(.11*t,.14*t,.75*t,8),i);o.position.set(n+Math.sin(a*.25)*.25*t,(.37+a*.72)*t,e),o.rotation.z=-.06*a,o.castShadow=!0,Y.add(o)}let s=new I(n+.45*t,5.2*t,e),r=new Be({color:4164146,side:xt,roughness:.9});for(let a=0;a<8;a++){let o=new se(new Bn(.5*t,2.4*t),r);o.geometry.translate(0,1.2*t,0),o.position.copy(s),o.rotation.set(0,a/8*Math.PI*2,1.15+Math.sin(a)*.15,"YXZ"),o.castShadow=!0,Y.add(o)}}G0(-6.2,5,1.1);G0(8.5,13.8,1.3);G0(-14,14,1.2);V0(8.6,6.6);V0(-11,4.9,.95);V0(16,6.2,1.05);var Zh=[];for(let n=-84;n<=84;n+=8)Zh.push(n);for(let n of Zh)Oe(.16,6.5,.16,6965802,n,0,ri-.25),Oe(1.4,.1,.1,5913120,n,6.1,ri-.25);var dw=new fr({color:1710618});for(let n of[-.6,0,.6]){let e=[];for(let t=0;t<Zh.length-1;t++)for(let i=0;i<=1;i+=.1)e.push(new I(Zh[t]+i*8+n*0,6.15-Math.sin(i*Math.PI)*.45,ri-.25+n));Y.add(new ma(new Jt().setFromPoints(e),dw))}var Up={},Ev={},W0=n=>Ev[n]||(Ev[n]=Re({color:n,roughness:.96},`float a = nn(vB*1.6), b = nn(vB*11.0), f = nn(vB*46.0), g = nn(vec3((vB.x+vB.z)*7.0, vB.y*0.45, (vB.x-vB.z)*7.0)), p = nn(vB*0.95+4.0);
  vec3 c = diffuseColor.rgb*(0.74+0.26*a+0.10*b+0.10*f); c = mix(c, vec3(0.27,0.26,0.24)*(0.75+0.4*b), 0.75*smoothstep(0.635,0.665,p+0.05*b)); c *= 1.0-0.38*smoothstep(0.52,0.80,g); c *= 1.0-0.5*smoothstep(0.012,0.0,abs(nn(vB*2.3+9.0)-0.5))*step(0.5,a); diffuseColor.rgb = c;`));function V_(n,e,t={}){if(Up[n])return Up[n];let i=Up[n]=new Be({color:e,roughness:.9,...t});return Hv.load(n,s=>{s.colorSpace=Ht,i.map=s,i.color.set(16777215),i.needsUpdate=!0}),i}function Ul(n,e,t,i,s,r,a,o){let l=e-n,c=l*i,u=new se(new Bn(l,c),V_(r,a,{alphaTest:.5,side:xt}));u.position.set((n+e)/2,c/2,t+.01),u.receiveShadow=!0,Y.add(u);let h=o??c*.8,f=new se(new ot(l-.1,h,s),W0(a));f.position.set((n+e)/2,h/2,t-s/2),f.castShadow=f.receiveShadow=!0,Y.add(f),Fn.push({x0:n,x1:e,z0:t-s,z1:t})}Ul(-8.3,-3.7,tt/2,.714,.3,"assets/street/voisin_0.webp",10132104,2.5);Ul(-15,-8.6,tt/2-.6,.602,6,"assets/street/voisin_2.webp",13154456,2.6);Ul(3.7,11.5,tt/2-.4,.924,7,"assets/street/voisin_1.webp",13154456,6.6);Ul(11.9,18,tt/2,.775,.3,"assets/street/voisin_3.webp",15259808,2.6);for(let[n,e]of[[-8.7,-8.2],[-3.8,-3.5],[3.5,3.8],[11.4,12]])Oe(e-n,2.6,.3,W0(11049604),(n+e)/2,0,tt/2-.55,{solid:!0});{let n=[[4.6,.714,.3,2.5,10132104,0],[6.4,.602,6,2.6,13154456,2],[7.8,.924,7,6.6,13154456,1],[6.1,.775,.3,2.6,15259808,3]],e=(t,i,s)=>{for(;Math.abs(t)<88;){let[r,a,o,l,c,u]=n[s++%4];Ul(i>0?t:t-r,i>0?t+r:t,tt/2,a,o,`assets/street/voisin_${u}.webp`,c,l),t+=i*r}};e(-15,-1,2),e(18,1,1)}Oe(.2,2.6,tt/2-ln,W0(11049604),-Pt/2-.2,0,(ln+tt/2)/2);{let n=z0(256,256,(o,l,c)=>{o.fillStyle="#d6cbb8",o.fillRect(0,0,l,c),H0(o,l,c,1800,["#cabda6","#ddd3c2","#bfb19a"],4);for(let u=0;u<3;u++)for(let h=0;h<3;h++){let f=18+h*82,m=16+u*82;o.fillStyle="#8d8069",o.fillRect(f-4,m-4,58,54),o.fillStyle="#39424a",o.fillRect(f,m,50,46),o.strokeStyle="#a89a80",o.lineWidth=3;for(let v=1;v<5;v++)o.beginPath(),o.moveTo(f+v*10,m),o.lineTo(f+v*10,m+46),o.stroke();o.fillStyle="rgba(70,55,40,.25)",o.fillRect(f+6,m+50,8,24)}}),e=[15259832,14198920,13160640,15255704,12109004,14207160].map(o=>new Ae(o)),t=[[-5,-1,4.6,3.2],[Ya+3.2,1,5.6,3.2],[Ya+9,1,8,4],[-11,-1,7.5,4]],i=30,s=new hi(new ot(1,1,1),new Be({map:n,roughness:.95}),i*t.length),r=new rt,a=0;t.forEach(([o,l,c,u],h)=>{for(let f=0;f<i;f++){let m=c+(f*7+h*5)%5/4*u;r.makeScale(6.4,m,5).setPosition(-i*3.1+f*6.2+3.1,m/2-.05,o+l*2.5),s.setMatrixAt(a,r),s.setColorAt(a++,e[(f*5+h)%e.length])}}),s.frustumCulled=!1,s.receiveShadow=!0,Y.add(s)}{let e=Xa+.9;Oe(1.1,.75,.6,9067058,-3.5,0,e),rl(Y,-3.5+.4,e,"0.62,0.08,0.06","0.82,0.78,0.68");for(let i=0;i<5;i++)en(.09,.07,.08,[13777450,3116858,15909424][i%3],-3.5-.4+i*.2,.75,e);let t=Xi(qn.vendeuse);t.position.set(-3.5,0,e+.55),t.rotation.y=Math.PI,Y.add(t)}var Tv=[{w:6,h:4.2,c:14711370},{w:5,h:3.4,c:5939400},{w:7,h:5.5,c:15782e3},{w:5,h:3.6,c:8044666},{w:6,h:4,c:14196928},{w:6,h:3.4,c:15261904},{w:5,h:4.6,c:13134410},{w:7,h:3.8,c:6992040}];{let n=-88;for(let e=0;n<88;e++){let t=Tv[e%Tv.length],i=Qe(t.c),s=V_(`assets/street/facade_${e%4}.webp`,t.c),r=new se(new ot(t.w,t.h,3),[i,i,Qe(9079434),i,i,s]);r.position.set(n+t.w/2,t.h/2,Ya+1.5),r.receiveShadow=!0,Y.add(r);let a=Oe(t.w,.06,1.2,9080724,n+t.w/2,t.h-.6,Ya-.1);a.rotation.x=-.15,n+=t.w}}var Nh=[];function W_(n){let e=new ke,t=(i,s,r=.32)=>{let a=new se(new sn(r,r,.22,14),Qe(1447446));a.rotation.x=Math.PI/2,a.position.set(i,r,s),e.add(a)};if(Et("Citadine")){let i=n==="moto"?Tx(jt([12595242,1842208,2773152])):n==="taxi"?el("Citadine",15754266):n==="gbaka"?el("Gbaka",15921902,jt([2062922,14196768,2777008])):n==="suv"?el("SUV",jt([1382171,15330028,5922920,3804948])):el("Citadine",jt([15909424,3108816,13225684,9051940]));if(n==="taxi"){let s=new se(new ot(.2,.13,.5),Qe(16777215));s.position.set(-.4,1.57,0),i.add(s)}if(n==="moto"){let s=Xi(qn.motard);s.userData.sit=!0,s.position.set(-.32,.03,0),s.rotation.y=Math.PI/2,i.add(s)}return e.add(i),e.userData.roues=i.userData.roues,Y.add(e),e}if(n==="moto"){let i=new se(new ot(1.5,.35,.3),Qe(jt([12595242,2236962,2773152])));i.position.y=.65,e.add(i),t(-.6,0,.3),t(.6,0,.3);let s=Xi(qn.motard);s.userData.sit=!0,s.scale.setScalar(.95),s.position.set(-.1,-.15,0),s.rotation.y=Math.PI/2,e.add(s)}else{let i=n==="gbaka"?4.6:3.9,s=n==="gbaka"?1.9:1.05,r={taxi:15895066,woro:jt([3108816,3119690,15909424]),gbaka:3115594}[n],a=new se(new ot(i,s*.55,1.7),Qe(r,.5));a.position.y=.35+s*.27,e.add(a);let o=new se(new ot(n==="gbaka"?i*.95:i*.55,s*.45,1.6),[Qe(2503226,.2),Qe(2503226,.2),Qe(r,.5),Qe(r,.5),Qe(2503226,.2),Qe(2503226,.2)]);if(o.position.set(n==="gbaka"?0:-.15,.35+s*.77,0),e.add(o),n==="gbaka"){let l=new se(new ot(i,.18,1.72),Qe(15909424));l.position.y=.35+s*.5,e.add(l)}if(n==="taxi"){let l=new se(new ot(.4,.15,.25),Qe(16777215));l.position.set(-.15,.35+s+.08,0),e.add(l)}t(-i*.32,.8),t(i*.32,.8),t(-i*.32,-.8),t(i*.32,-.8)}return e.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),Y.add(e),e}function fw(n){let e=jt(["taxi","taxi","woro","woro","suv","gbaka","moto","moto"]),t=W_(e),i=n<0?ms+1.4:Xa-1.3;t.position.set(n>0?-84:84,0,i),t.rotation.y=n>0?0:Math.PI,Nh.push({g:t,dir:n,lane:i,speed:(e==="moto"?9:e==="gbaka"?6:7.5)+Math.random()*2,honk:Math.random()<.25})}var Bp=[1,4],tr=Yx({scene:Y,state:d,player:re,solids:Fn,makeVehicle:W_,makeBody:Xi,mainDe:Wh,parler:Vt,line:xe,vapeur:pd,sfx:n=>it(n),pluie:()=>si.rain,pres:(n,e,t)=>Math.hypot(re.x-n,re.z-e)<t,affluence:()=>bp(d.min)});[[-14,13.2],[6.5,13.2],[27,13.2],[-34,13.2]].forEach(([n,e])=>O0.lampadaire(n,e));function pw(n){tr.update(n,performance.now()/1e3);for(let e=0;e<2;e++)Bp[e]-=n*(1-.45*xh(d.min)),Bp[e]<=0&&(fw(e?-1:1),Bp[e]=4+Math.random()*9);for(let e of[...Nh]){e.g.position.x+=e.dir*e.speed*n;{let t=e.lane+(e.dir<0?tr.decale(e.g.position.x):tr.decale(e.g.position.x)*.35),i=(t-e.g.position.z)*Math.min(1,n*1.6);e.g.position.z+=i}e.g.userData.roues?.forEach(t=>{t.rotation.z-=e.speed*n/.34}),e.honk&&Math.abs(e.g.position.x)<6&&(e.honk=!1,it("honk")),Math.abs(e.g.position.x)>85&&(Y.remove(e.g),Nh.splice(Nh.indexOf(e),1))}}var _n={clear:{top:new Ae(4163272),hor:new Ae(14475224),cloud:new Ae(16777215),sun:2.2,hemi:1.1,cover:.42},soir:{top:new Ae(4874126),hor:new Ae(15770728),cloud:new Ae(16168330)},nuit:{top:new Ae(461592),hor:new Ae(1778227),cloud:new Ae(2304570),sun:.1,hemi:.3},nuitPluie:new Ae(1317412),rain:{top:new Ae(5002847),hor:new Ae(10002854),cloud:new Ae(7239550),sun:.35,hemi:.95,cover:.95}},q_=new Ai({side:Rn,depthWrite:!1,fog:!1,uniforms:{top:{value:_n.clear.top.clone()},hor:{value:_n.clear.hor.clone()},cloud:{value:_n.clear.cloud.clone()},cover:{value:.42},nuit:{value:0},time:{value:0},sunDir:{value:hs.position.clone().normalize()},sunI:{value:1}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`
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
    }`}),bd=new se(new Fi(100,24,16),q_);bd.frustumCulled=!1;bd.renderOrder=10;Y.add(bd);var si={rain:0,target:0,wet:0,timer:60+Math.random()*120,mud:0,mudTimer:5,walk:0,warned:!1};function $_(n){si.target=n?1:0,si.timer=n?45+Math.random()*60:120+Math.random()*180,n&&(oe(`\u{1F327}\uFE0F \xAB ${xe("PLUIE_VENDEUR")} \xBB \u{1F9F9}`,4),Lt.some(e=>e.mode==="wait")&&setTimeout(()=>Vt(Lt.find(e=>e.mode==="wait")?.body,xe("PLUIE"),3),4200))}var q0=800,X_=new Float32Array(q0*6),Y_=[];for(let n=0;n<q0;n++)Y_.push({x:Math.random()*24-12,y:Math.random()*9,z:Math.random()*24-12,v:9+Math.random()*4});var $0=new Jt;$0.setAttribute("position",new kt(X_,3));var j_=new fr({color:14674416,transparent:!0,opacity:0,depthWrite:!1}),Rl=new Ao($0,j_);Rl.frustumCulled=!1;Rl.visible=!1;Y.add(Rl);var Z_=new Be({color:5063224,roughness:.06,metalness:.35,transparent:!0,opacity:0});[[-2.4,5.2,.7],[1.9,5.7,.55],[-5,6.4,.8],[5.2,5.4,.75],[-1,9.4,1.1],[4.5,11.2,1.3],[-7,10.6,1.2],[9,9.2,.9],[2.6,2.9,.35],[-1.7,3.3,.4]].forEach(([n,e,t])=>{let i=new se(new di(t,20),Z_);i.rotation.x=-Math.PI/2,i.scale.y=.6,i.position.set(n,.012,e),Y.add(i)});var X0=(n,e)=>Math.abs(n)<Pt/2+.3&&e<(d.up.vitres?tt/2+.05:d.up.bache?tt/2+.15:ln+.45)&&e>-tt/2-.3,mw=hs.color.clone(),wv=new Ae(16754533),Av=new Ae(9414360),gw=Uh.color.clone(),xw=new Set(["Thon","Atti\xE9k\xE9","Oignons","Tomates","Piment"]),vw=new Ae(5919048),_w=new Ae(5069356),yw=(n,e,t)=>X0(e,t)||d.up.bache&&(t<tt/2+.3||cn.has(n));function Jh(n){let e=n.userData.mouille;n.traverse(t=>{!t.isMesh||t.material.transparent||(t.userData.sec||(t.userData.sec=t.material,t.material=t.material.clone(),t.material.onBeforeCompile=t.userData.sec.onBeforeCompile,t.material.customProgramCacheKey=t.userData.sec.customProgramCacheKey),t.material.color.copy(t.userData.sec.color).lerp(n.userData.gate?_w:vw,n.userData.gate?.8:e*.65),t.material.roughness=t.userData.sec.roughness*(1-e*.5))})}var bw=150,d0=.5,Eh=0,Op=new I;function Mw(n){if(Eh-=n,Md.visible=!!d.up.bache&&si.rain>.2&&cn.size>0&&Ds.state!=="away",!(si.rain<.35))for(let e of new Set([...cn,...er,d.carrying].filter(t=>t&&xw.has(t.userData.name)&&!t.userData.gate))){if(e.getWorldPosition(Op),yw(e,Op.x,Op.z))continue;let t=e.userData,i=t.mouille;t.mouille=Math.min(1,i+n*si.rain/bw),Math.floor(i*12)!==Math.floor(t.mouille*12)&&Jh(e),Eh<=0&&(Eh=35,oe(`\u{1F327}\uFE0F ${xe("PLUIE_SACS")}`,4),it("bad")),i<d0&&t.mouille>=d0&&(Eh=35,oe(`\u{1F327}\uFE0F ${t.name} : ${xe("SAC_MOUILLE")}`,4),it("bad")),t.mouille>=1&&(t.gate=!0,Jh(e),oe(`\u{1F327}\uFE0F\u{1F922} ${t.name} : ${xe("SAC_GATE")}`,4),it("bad"))}}var vC=new Ae;function Sw(n){let e=si;e.timer-=n,e.timer<=0&&$_(e.target===0&&Math.random()<.6),e.rain+=Math.sign(e.target-e.rain)*Math.min(Math.abs(e.target-e.rain),n/6),e.wet=Math.max(0,Math.min(1,e.wet+(e.rain>.5?n/15:-n/60)));let t=e.rain,i=q_.uniforms;i.time.value+=n*(1+t*3);let s=xh(d.min),r=ov(d.min);for(let c of["top","hor","cloud"])i[c].value.copy(_n.clear[c]).lerp(_n.soir[c],r).lerp(_n.rain[c],t).lerp(_n.nuit[c],s);t>0&&s>0&&i.top.value.lerp(_n.nuitPluie,t*s*.6),i.cover.value=_n.clear.cover+(_n.rain.cover-_n.clear.cover)*t,i.sunI.value=1-t,i.nuit.value=s,np.value=Math.max(s,t*.5);{let c=Math.max(0,Math.min(1,(d.min-360)/744)),u=Math.PI*c;hs.position.set(6+Math.cos(u)*9,3.2+Math.sin(u)*8.5,8),i.sunDir.value.set(Math.cos(u)*1.1,.1+Math.sin(u)*.95-s*.6,.75).normalize()}Y.fog.color.copy(i.hor.value),Y.background.copy(i.hor.value),Y.fog.near=26-t*14,Y.fog.far=78-t*20;let a=_n.clear.sun+(_n.rain.sun-_n.clear.sun)*t,o=_n.clear.hemi+(_n.rain.hemi-_n.clear.hemi)*t;if(hs.intensity=a*(1-.25*r)+(_n.nuit.sun-a*(1-.25*r))*s,hs.color.copy(mw).lerp(wv,r).lerp(Av,s),Uh.intensity=o+(_n.nuit.hemi-o)*s,Uh.color.copy(gw).lerp(wv,r*.35).lerp(Av,s*.8),O0.regler(s,t,d.open),Z_.opacity=e.wet*.75,Mw(n),k_.forEach(c=>{c.roughness=1-e.wet*.45,c.color.setScalar(1-e.wet*.32)}),bd.position.copy(ut.position),Rl.visible=t>.05,j_.opacity=t*.5,Rl.visible){let c=ut.position.x,u=ut.position.z;for(let h=0;h<q0;h++){let f=Y_[h];f.y-=f.v*n,f.y<0&&(f.y=8+Math.random(),f.x=Math.random()*24-12,f.z=Math.random()*24-12);let m=c+f.x,v=u+f.z,y=X0(m,v)&&f.y<3.1?-20:f.y;X_.set([m,y,v,m+.03,y+.32,v],h*6)}$0.attributes.position.needsUpdate=!0}e.wet>.25&&(e.mudTimer-=n,e.mudTimer<=0&&(e.mudTimer=(d.up.vitres?26:d.up.bache?13:5)+Math.random()*4,Al(-2.4+Math.random()*4.8,2+Math.random()*1.8,!0)),re.z>tt/2+.3&&(e.mud=4));let l=Math.hypot(re.x-(e.px??re.x),re.z-(e.pz??re.z));e.px=re.x,e.pz=re.z,e.mud>0&&re.z<tt/2&&l<1&&(e.walk+=l,e.walk>1.1&&(e.walk=0,e.mud--,Al(re.x,re.z,!0)))}var f0=[],Ds={state:"here",x:ni.x,speed:1.9,wait:0},Va=Xi(qn.pousseur);Va.position.set(-1.95,0,0);Va.rotation.y=Math.PI/2;gi.add(Va);var Md=nt("Bache",[1.45,.16,1.02,0],Re({color:16777215,roughness:.4,side:xt},"diffuseColor.rgb = vec3(0.018,0.15,0.42) * (0.75 + 0.4*nn(vB*4.0));"));Md.position.y=1.12;Md.visible=!1;gi.add(Md);function Kh(n){let e=Fn.indexOf(Zp);n&&e<0&&Fn.push(Zp),!n&&e>=0&&Fn.splice(e,1)}function J_(){Ds.state="away",Ds.x=Qv,gi.visible=!1,Kh(!1)}function K_(n){return Ds.state==="here"&&cn.size?(ud(n),"here"):(f0.push(n),"coming")}function Ew(n){let e=Ds;if(e.state==="here")cn.size?e.wait=0:(e.wait+=n,e.wait>1.5&&(e.state="leaving",e.wait=0,Kh(!1),oe("\u{1F6FA} Tout est d\xE9charg\xE9, le pousse-pousse repart.")));else if(e.state==="leaving")Va.rotation.y=-Math.PI/2,e.x-=e.speed*n,e.x<Qv&&J_();else if(e.state==="away"&&f0.length){e.state="arriving",gi.visible=!0,Va.rotation.y=Math.PI/2,e.x=-16,ud(f0.shift());for(let i of cn)i.position.x+=e.x-ni.x}else if(e.state==="arriving"){let i=Math.min(ni.x,e.x+e.speed*1.6*n);if(Math.abs(re.z-ni.z)<.95&&re.x>i-2.2&&re.x<i+1.3)return;for(let s of cn)s.position.x+=i-e.x;e.x=i,e.x>=ni.x&&(e.state="here",Kh(!0),oe("\u{1F6FA} Le pousse-pousse a livr\xE9 dans la rue !"))}let t=e.state==="leaving"||e.state==="arriving";gi.position.x=e.x,jp.forEach(i=>{i.userData.z?i.rotation.z=-e.x/.31:i.rotation.y=-e.x/.3}),Va.userData.legs.forEach((i,s)=>{i.rotation.x=t?Math.sin(e.x*5+s*Math.PI)*.5:0})}var ve={ctx:null,on:JSON.parse(localStorage.getItem("garbadrome-audio")||'{"sfx":true,"music":true}')};function Rv(){if(ve.ctx){ve.ctx.resume();return}let n=ve.ctx=new(window.AudioContext||window.webkitAudioContext);ve.master=n.createGain(),ve.master.gain.value=.9,ve.master.connect(n.destination),ve.sfx=n.createGain(),ve.sfx.gain.value=ve.on.sfx?.6:0,ve.sfx.connect(ve.master),ve.music=n.createGain(),ve.music.gain.value=ve.on.music?.16:0,ve.music.connect(ve.master);let e=n.createBuffer(1,n.sampleRate*2,n.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;ve.noise=e;let i=(s,r,a)=>{let o=n.createBufferSource();o.buffer=e,o.loop=!0;let l=n.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=n.createGain();return c.gain.value=0,o.connect(l),l.connect(c),c.connect(ve.sfx),o.start(),{g:c,f:l}};ve.fry=i("highpass",2500,.7),ve.rain=i("lowpass",1400,.4),ve.crowd=i("bandpass",420,1.2),Tw()}var Cv=.42;async function Tw(){try{let n=await fetch("assets/son/maquis.m4a");if(!n.ok)throw 0;let e=ve.piste=new Audio(URL.createObjectURL(await n.blob()));e.onended=()=>setTimeout(()=>{ve.on.music&&!document.hidden&&e.play().catch(()=>{})},4e3),ve.volMusique=Cv,ve.ctx.createMediaElementSource(e).connect(ve.music),ve.music.gain.value=0,ve.music.gain.linearRampToValueAtTime(ve.on.music?Cv:0,ve.ctx.currentTime+2),ve.on.music&&!document.hidden&&await e.play()}catch{ve.piste||ww()}}function Q_(n,e){if(ve.on[n]=e,localStorage.setItem("garbadrome-audio",JSON.stringify(ve.on)),!ve.ctx)return;let t=(n==="sfx"?ve.sfx:ve.music).gain;t.cancelScheduledValues(0),t.value=e?n==="sfx"?.6:ve.volMusique||.16:0,n==="music"&&(e?ve.piste?.play().catch(()=>{}):ve.piste?.pause())}function Ut(n,e,t,i="sine",s=.3,r=ve.sfx,a=0){let o=ve.ctx,l=o.createOscillator(),c=o.createGain();l.type=i,l.frequency.setValueAtTime(n,e),a&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*a),e+t),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(s,e+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(c),c.connect(r),l.start(e),l.stop(e+t+.05)}function pi(n,e,t,i,s=ve.sfx){let r=ve.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=ve.noise,o.type="bandpass",o.frequency.value=t,o.Q.value=1.5,l.gain.setValueAtTime(i,n),l.gain.exponentialRampToValueAtTime(1e-4,n+e),a.connect(o),o.connect(l),l.connect(s),a.start(n,Math.random()),a.stop(n+e+.05)}function it(n){if(!ve.ctx||!ve.on.sfx)return;let e=ve.ctx.currentTime;n==="tap"&&Ut(660,e,.06,"triangle",.12),n==="pop"&&(Ut(520,e,.08,"sine",.15),Ut(780,e+.05,.08,"sine",.1)),n==="coin"&&(Ut(1320,e,.12,"triangle",.22),Ut(1760,e+.07,.22,"triangle",.2)),n==="wave"&&(Ut(880,e,.12,"sine",.22),Ut(1175,e+.1,.12,"sine",.22),Ut(1568,e+.2,.25,"sine",.2)),n==="bad"&&Ut(220,e,.25,"sawtooth",.12,ve.sfx,.7),n==="level"&&[523,659,784,1047].forEach((t,i)=>Ut(t,e+i*.11,.3,"triangle",.22)),n==="step"&&pi(e,.08,1800,.25),n==="frotte"&&pi(e,.12,2600,.16),n==="balai"&&(pi(e,.22,3400,.22),pi(e+.1,.15,2200,.12)),n==="eau"&&(pi(e,.25,900,.22),Ut(420,e,.1,"sine",.06,ve.sfx,1.8),Ut(620,e+.08,.09,"sine",.05,ve.sfx,1.6)),n==="coupe"&&(pi(e,.04,2400,.3),Ut(190,e,.06,"triangle",.18,ve.sfx,.6)),n==="hache"&&(pi(e,.06,900,.3),Ut(120,e,.1,"triangle",.25,ve.sfx,.5)),n==="plouf"&&(pi(e,.55,5200,.24),pi(e,.25,1600,.16)),n==="secoue"&&[0,.13,.26,.4].forEach(t=>{pi(e+t,.07,3200,.16),Ut(1150+Math.random()*200,e+t,.06,"triangle",.05)}),n==="porte"&&(pi(e,.07,420,.4),Ut(95,e,.12,"sine",.35,ve.sfx,.6)),n==="rire"&&[0,.16,.31,.45].forEach((t,i)=>Ut(300-i*22+Math.random()*40,e+t,.1,"triangle",.06,ve.sfx,.85)),n==="fete"&&([523,659,784,1047,784,1047,1319].forEach((t,i)=>Ut(t,e+i*.12,.28,"triangle",.2)),[0,.12,.24,.36,.48,.6].forEach(t=>{pi(e+t,.06,5200,.16),Ut(150,e+t,.1,"sine",.3,ve.sfx,.6)})),n==="honk"&&(Ut(415,e,.18,"square",.08),Ut(415,e+.25,.3,"square",.08))}function ww(){let n=ve.ctx,e=108,t=60/e/4,i=[392,440,523,587,659,784,880],s=[0,-1,2,-1,4,3,-1,2,0,-1,2,4,5,-1,4,2,3,-1,2,-1,0,2,-1,1,0,-1,-1,2,4,-1,2,-1],r=[196,0,0,196,0,0,262,0,220,0,0,220,0,0,175,0],a=0,o=n.currentTime+.1;setInterval(()=>{for(;o<n.currentTime+.25;){let l=a%16,c=ve.music;(l===0||l===6||l===10)&&Ut(70,o,.25,"sine",.7,c,.5),l%2===1&&pi(o,.05,6e3,l%4===3?.35:.18,c),[0,3,6,8,11,14].includes(l)&&Ut(1250,o,.07,"square",.06,c),[4,12].includes(l)&&Ut(180,o,.18,"sine",.45,c,.7),[7,15].includes(l)&&Ut(240,o,.12,"sine",.35,c,.8),r[l]&&Ut(r[l]/2,o,t*2.5,"triangle",.35,c);let u=s[a%32];u>=0&&a%64>=16&&Ut(i[u]*2,o,.22,"sine",.12,c),a++,o+=t}},60)}function Aw(){if(!ve.ctx)return;let n=vt&&vt.mode==="fry"&&d.gas>=hl&&d.potOil>=Ph,e=Math.hypot(re.x+2.9,re.z-.6),t=n?Math.max(0,.5-e*.06)*(.7+Math.random()*.6):0;ve.fry.g.gain.value+=(t-ve.fry.g.gain.value)*.2,ve.rain.g.gain.value+=(si.rain*(X0(re.x,re.z)?.4:.28)-ve.rain.g.gain.value)*.05;let i=Lt.filter(s=>s.mode==="wait").length;ve.crowd.g.gain.value+=(Math.min(.3,i*.05)-ve.crowd.g.gain.value)*.05,ve.crowd.f.frequency.value=380+Math.sin(performance.now()/700)*80}var Qh="garbadrome-save-v1";function Y0(){let n={day:d.day,level:d.level,money:d.money,epargne:d.epargne,poche:d.poche,fidelity:d.fidelity,up:Object.keys(d.up),kg:d.kg,cubes:d.cubes,mayoSachets:d.mayoSachets,gas:d.gas,potOil:d.potOil,waterSachets:d.waterSachets,bottles:d.bottles,eggs:d.eggs||0,binFish:un,tray:Sn,cleanPlates:bn,thonLeft:ii,thonNuits:El,ordures:d.ordures,emp:Object.fromEntries(Object.entries(d.emp).filter(([,e])=>e).map(([e,t])=>[e,{nom:t.name}])),eau:[Cn.userData.eau.sale.value,$i.userData.eau.sale.value],zones:Object.fromEntries(Object.entries(jn).map(([e,t])=>[e,t.items.filter(Boolean).map(i=>({name:i.userData.name,qty:i.userData.qty,n:i.userData.nuits||void 0}))])),rue:[...cn,...er,d.carrying].filter(e=>e&&yl[e.userData.name]).map(e=>({name:e.userData.name,qty:e.userData.qty,m:+e.userData.mouille.toFixed(2),n:e.userData.nuits||void 0})),garnis:d.garnis,apprentice:vt?{speed:vt.speed,name:vt.name}:null,tutoDone:ct.done,resto:ds};localStorage.setItem(Qh,JSON.stringify(n))}function ey(n,e,t,i=0){let s=jn[n],r=s.items.indexOf(null);if(r<0)return;let a=Jp(e,s.slots[r],t);cn.delete(a),a.userData.nuits=i,a.position.copy(s.slots[r]).add(new I(0,a.userData.h/2,0)),s.items[r]=a,nr.set(a,{zone:n,i:r}),d.stock[e]=(d.stock[e]||0)+1}function ty(n){for(let e of cn)Y.remove(e),ce.splice(ce.findIndex(t=>t.obj===e),1);cn.clear(),J_();for(let e of Object.values(jn))e.items.forEach((t,i)=>{t&&(Y.remove(t),nr.delete(t),e.items[i]=null,ce.splice(ce.findIndex(s=>s.obj===t),1))});n.up.forEach(e=>F0(e)),Object.assign(d,{day:n.day,level:n.level,money:n.money,epargne:n.epargne,poche:n.poche,fidelity:n.fidelity,kg:n.kg,cubes:n.cubes,mayoSachets:n.mayoSachets,gas:n.gas,potOil:n.potOil,waterSachets:n.waterSachets,bottles:n.bottles,eggs:n.eggs}),un.forEach((e,t)=>{e.length=0,e.push(...n.binFish[t])}),Sn.length=0,Sn.push(...n.tray),bn=Math.min(n.cleanPlates,Wp()),ii=n.thonLeft,El=n.thonNuits||0,d.trempe=Wp()-bn,d.ordures=n.ordures||0,md(),[Cn,$i].forEach((e,t)=>{e.userData.eau.sale.value=n.eau?.[t]||0});for(let[e,t]of Object.entries(n.emp||{}))B0(e,t.nom);for(let e in d.stock)d.stock[e]=0;for(let[e,t]of Object.entries(n.zones))t.forEach(i=>ey(e,i.name,i.qty,i.n));for(let e in d.kg){let t=Object.values(jn).flatMap(i=>i.items).filter(i=>i&&i.userData.name===e).reduce((i,s)=>i+s.userData.qty,0);d.kg[e]=Math.max(d.kg[e],t)}!n.apprentice&&vt?(Y.remove(vt.body,vt.lame,vt.louche),vt=null,ul=20):n.apprentice&&vt&&(vt.speed=n.apprentice.speed,vt.name=n.apprentice.name),ct.done=n.tutoDone,d.garnis=n.garnis??3,d.min=js,n.rue?.length&&(Ds.state="here",Ds.x=ni.x,gi.visible=!0,gi.position.x=ni.x,Kh(!0),ud(n.rue),[...cn].forEach((e,t)=>{let i=n.rue[t];i&&(e.userData.mouille=i.m||0,e.userData.nuits=i.n||0,e.userData.mouille>=1&&(e.userData.gate=!0),e.userData.mouille&&Jh(e))})),m0(n.resto),Dt(),Dl(),At()}var ct={done:!1,i:0,el:null},Qt=(n,e=0)=>{let t=new I;return n.getWorldPosition(t),t.y+=e,t},Cs=()=>d.carrying?.userData,Rw=n=>[...cn,...er].find(e=>e.userData.name===n);function Pv(){if(Cs()?.kind==="dirty"||d.trempe>0)return{p:Qt(Cn,.1),t:Cs()?.kind==="dirty"?"Poser \xE0 tremper":"Laver"};let n=vi.filter(t=>t.dirtyPlates.length).sort((t,i)=>Math.abs(t.x-re.x)-Math.abs(i.x-re.x))[0];if(n)return{p:Qt(n.dirtyPlates[0],.08),t:"D\xE9barrasser"};let e=Rh[0];return e?{p:Qt(e.g||e,.1),t:"Reprendre"}:null}function Fp(){let n=ct.client;if((!n||!Lt.includes(n)||n.mode!=="wait")&&(n=ct.client=Lt.filter(i=>i.mode==="wait"&&!i.followers).sort((i,s)=>i.patience-s.patience)[0]),!n){let i=Lt.find(s=>s.body.visible);return i?{p:Qt(i.body,1.95),t:"Il arrive"}:null}let e=n.order,t=Cs();return!t||!["plate","sachet"].includes(t.kind)?e.eatIn?{p:Qt(ja,.18),t:"Assiette"}:{p:Qt(x0,.08),t:"Sachet"}:t.fish?t.att<e.att?{p:Qt(sd,.3),t:`Atti\xE9k\xE9 ${e.att} F`}:e.garni&&!t.garni?{p:Qt(rd,.12),t:"Oignon-tomate"}:t.cube<e.cube?{p:Qt(Il,.08),t:"Cube"}:t.mayo<e.mayo?{p:Qt(b0,.1),t:"Mayo"}:t.oil?t.kind==="sachet"&&!t.tied?{p:Qt(v0,.08),t:"Attacher"}:{p:Qt(n.body,1.95),t:"Donne-lui"}:{p:Qt(od,.36),t:"Huile du poisson"}:{p:Qt(gs[ti.indexOf(e.fish)],.24),t:`Poisson \xE0 ${e.fish} F`}}var Wa=[{fait:()=>ct.i0.pas<1.4?"Glisse ton pouce \xE0 gauche pour marcher.":"Glisse \xE0 droite pour regarder autour de toi.",main:()=>ct.i0.pas<1.4?"marche":"regarde",done:()=>ct.i0.pas>=1.4&&ct.i0.tour>=1.1},{fait:"Prends le carton de thon sur la charrette.",cible:()=>{let n=Rw("Thon");return n&&{p:Qt(n,.22),t:"Thon"}},main:()=>"tape",done:()=>Cs()?.name==="Thon"||jn.poisson.items.some(Boolean)||ii>0},{fait:()=>Cs()?.kind?"Finis ce que tu tiens.":d.carrying?"Pose-le \xE0 sa place.":`Range tous les sacs, encore ${cn.size+er.size}.`,cible:()=>{let n=Cs()?.name;if(d.carrying&&!Cs().kind){let t=jn[n==="Thon"?"poisson":n==="Huile"?"huile":"comptoir"].box;return{p:new I(t[0],Math.min(1.05,t[1]+t[4]/2),t[2]),t:"Pose ici"}}let e=[...cn,...er].sort((t,i)=>Qt(t).distanceTo(ut.position)-Qt(i).distanceTo(ut.position))[0];return e&&{p:Qt(e,.22),t:e.userData.name}},main:()=>"tape",done:()=>!d.carrying&&(cn.size+er.size===0||cn.size===0&&!jn.comptoir.items.includes(null))},{fait:"Va \xE0 la planche et tape pour donner les coups de couteau.",cible:()=>({p:Qt(g0,.1),t:"Planche"}),main:()=>"tape",done:()=>(d.tut.coupe||0)>=1},{fait:()=>Cs()?.kind==="fish"?"Mets-le dans le bac de son prix.":Sn.length?"Prends un morceau dans la passoire.":`Regarde ${vt?.name||"Bakary"} d\xE9couper et griller.`,cible:()=>{let n=Cs();if(n?.kind==="fish"){let e=w0(n.size);return{p:Qt(gs[e],.24),t:`Bac \xE0 ${ti[e]} F`}}return Sn.length?{p:Qt(Ks,.14),t:"Passoire"}:vt&&{p:Qt(vt.body,1.95),t:vt.name}},done:()=>d.tut.binned>=2},{fait:"Touche le bouton rouge, ou la pancarte de l'entr\xE9e.",bouton:()=>"stateBox",cible:()=>({p:Qt(Or,.25),t:"Ouvrir"}),done:()=>d.open||d.served>0},{fait:"Suis le rep\xE8re, il te montre ce que le client a command\xE9.",cible:Fp,done:()=>d.served>=1},{fait:()=>Pv()?"D\xE9barrasse la table, pose \xE0 tremper, puis frotte et rince.":Lt.some(n=>["eat","toTable"].includes(n.mode))?"Laisse le client finir de manger.":"Sers le prochain, il mange sur place.",cible:()=>Pv()||(Lt.some(n=>n.mode==="wait")?Fp():null),done:()=>d.tut.washed>=1},{fait:()=>d.open?"Sers encore ! Quand tu es pr\xEAt, ferme la boutique.":Lt.length?"Sers les derniers clients.":"Ouvre le t\xE9l\xE9phone, puis Comptes, et va dormir.",bouton:()=>d.open?d.min>1020?"stateBox":"":Lt.length?"":"phoneBtn",cible:()=>!d.open&&Lt.length?Fp():null,done:()=>d.day>=2}],ny=()=>{let n=Wa[ct.i].fait;return typeof n=="function"?n():n},Qs=new se(new Io(.3,.38,36).rotateX(-Math.PI/2),new wi({color:16777215,transparent:!0,opacity:.7,depthWrite:!1}));Qs.visible=!1;Qs.renderOrder=3;Y.add(Qs);function j0(){ct.i=0,ct.done=!1,ct.client=null,ct.el=_e("tuto"),ct.i0={pas:0,tour:0,x:re.x,z:re.z,yaw:re.yaw},setTimeout(Z0,700)}function Cw(){let n=_e("tuto");n.style.display="none",n.classList.remove("arrive"),_e("guide").style.display="none",_e("main1").className="",Qs.visible=!1,document.body.classList.remove("tuto"),document.querySelectorAll(".appel").forEach(e=>e.classList.remove("appel"))}function Z0(){if(ct.done||ct.i>=Wa.length||!ct.el){Cw();return}let n=_e("tuto");document.body.classList.add("tuto"),n.style.display="flex",n.classList.remove("arrive","petit"),n.offsetWidth,n.classList.add("arrive"),ct.texte=ny(),ct.t=0,n.innerHTML=`<img class="tete" src="${c0(qn.coach)}" alt="Le vieux Issa"><div class="t"><b>${fh.COACH[ct.i]}</b><span>${ct.texte}</span><div class="pts">${Wa.map((e,t)=>`<i class="${t<=ct.i?"on":""}"></i>`).join("")}</div></div><button id="tutoSkip">Passer</button>`,_e("tutoSkip").onpointerdown=e=>{e.stopPropagation(),ct.done=!0,Z0()}}function Pw(n=.016){if(ct.done||!ct.el||ct.i>=Wa.length)return;let e=Wa[ct.i],t=ct.i0;if(ct.t=(ct.t||0)+n,t.pas+=Math.hypot(re.x-t.x,re.z-t.z),t.tour+=Math.abs(re.yaw-t.yaw),t.x=re.x,t.z=re.z,t.yaw=re.yaw,ct.t>1.2&&e.done()){ct.i++,it("level"),H_(14),ct.i>=Wa.length&&(ct.done=!0,oe("\u{1F393} Tu connais le m\xE9tier. \xC0 toi de faire grandir la maison !",4)),Z0();return}ct.t>4.5&&_e("tuto").classList.add("petit");let i=ny();if(i!==ct.texte){ct.texte=i;let p=_e("tuto").querySelector(".t span");p&&(p.textContent=i)}let s=rn||ps.on||We.open,r=!s&&e.bouton?.();document.querySelectorAll(".appel").forEach(p=>{p.id!==r&&p.classList.remove("appel")}),r&&_e(r).classList.add("appel");let a=!s&&e.cible?.(),o=_e("guide"),l=_e("main1"),c=_e("act").style.display!=="none";if(l.className=s?"":e.main?.()==="tape"?c&&cs?"tape":"":e.main?.()||"",!a){o.style.display="none",Qs.visible=!1;return}let u=window.innerWidth,h=window.innerHeight;Qs.visible=Math.hypot(a.p.x-re.x,a.p.z-re.z)>1.7,Qs.position.set(a.p.x,.02,a.p.z),Qs.scale.setScalar(1+Math.sin(performance.now()/220)*.12),an.copy(a.p).project(ut);let f=an.z>1,m=f?-an.x:an.x,v=f?-an.y:an.y,y=f||Math.abs(m)>.94||v>.72||v<-.86;if(o.style.display="block",o.classList.toggle("bord",y),o.querySelector("b").textContent=y?"":a.t,y){let p=Math.atan2(m*u,v*h),g=Math.min((u/2-46)/Math.max(.001,Math.abs(Math.sin(p))),(h/2-84)/Math.max(.001,Math.abs(Math.cos(p))));o.style.left=`${u/2+Math.sin(p)*g}px`,o.style.top=`${h/2-Math.cos(p)*g}px`,o.style.setProperty("--a",`${p*180/Math.PI+180}deg`)}else{o.style.left=`${(m+1)/2*u}px`;let p=_e("tuto").getBoundingClientRect(),g=(m+1)/2*u,_=(1-v)/2*h;g>p.left-20&&g<p.right+20&&(_=Math.min(_,p.top-18)),o.style.top=`${_}px`}}var Iw=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Lw(){let n=localStorage.getItem(Qh),e=n?JSON.parse(n):null,t=_e("start");t.style.display="flex";let i=()=>`<div class="cote"><h1><span>${e?Iw(e.resto||"Garba chez ISSA"):"Abidjan, 2026"}</span>Garbadrome Simulator</h1>
      ${e?`<button class="mb hi" data-cont>Continuer<small>Jour ${e.day}, niveau ${e.level}, ${_t(e.money)} en caisse</small></button>`:""}
      <button class="mb ${e?"":"hi"}" data-new>${e?"Nouvelle partie":"Jouer"}</button>
      ${Qx()?'<button class="mb" data-installer>Installer sur le t\xE9l\xE9phone<small>Une ic\xF4ne, et \xE7a marche sans r\xE9seau</small></button>':""}
      <button class="mb" data-set>R\xE9glages</button>${nv()}</div>`,s=()=>`<div class="cote"><h1>R\xE9glages</h1>
      <button class="mb" data-tog="sfx">Sons <b>${ve.on.sfx?"activ\xE9s":"coup\xE9s"}</b></button>
      <button class="mb" data-tog="music">Musique <b>${ve.on.music?"activ\xE9e":"coup\xE9e"}</b></button>
      <button class="mb" data-back>Retour</button></div>`,r=()=>`<div class="cote"><label for="restoIn">Comment s'appelle ton garbadrome ?</label>
      <input id="restoIn" maxlength="24" placeholder="Garba chez ISSA" autocomplete="off">
      <div class="sugs">${["Garba chez ISSA","Le Garba du Carrefour","Chez Tantie Awa","Garba 2000"].map(o=>`<span data-sug="${o}">${o}</span>`).join("")}</div>
      <button class="mb hi" data-go>Ouvrir mon garbadrome</button>
      <button class="mb" data-back>Retour</button></div>`,a=o=>{t.innerHTML=o,t.querySelectorAll("button").forEach(u=>u.addEventListener("pointerenter",()=>t.querySelectorAll("button").forEach(h=>h.classList.toggle("sel",h===u)))),t.querySelector("[data-installer]")?.addEventListener("click",()=>tv()),t.querySelector("[data-cont]")?.addEventListener("pointerdown",u=>{u.stopPropagation(),Rv(),uh(zp),La("continue","Partie reprise"),ty(e),t.style.display="none",oe(`Jour ${d.day} \u2600\uFE0F Bon retour, patron !`,3)});let l=t.querySelector("[data-new]");l?.addEventListener("pointerdown",u=>{if(u.stopPropagation(),e&&!l.dataset.sure){l.dataset.sure=1,l.textContent="S\xFBr ? Ta partie sera effac\xE9e";return}Rv(),uh(zp),a(r())});let c=t.querySelector("#restoIn");if(c){matchMedia("(pointer: coarse)").matches||c.focus(),t.querySelectorAll("[data-sug]").forEach(h=>h.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),c.value=h.dataset.sug}));let u=h=>{h?.stopPropagation(),c.value.trim()||(c.value=c.placeholder||"Garba chez ISSA"),localStorage.removeItem(Qh),m0(c.value),c.blur(),t.style.display="none",At(),j0(),uh(zp),La("partie","Partie lanc\xE9e"),oe(`\u{1F389} Bienvenue chez \xAB ${ds} \xBB !`,3)};t.querySelector("[data-go]").addEventListener("pointerdown",u),c.addEventListener("keydown",h=>{h.stopPropagation(),h.key==="Enter"&&u(h)}),c.addEventListener("pointerdown",h=>h.stopPropagation())}t.querySelector("[data-set]")?.addEventListener("pointerdown",u=>{u.stopPropagation(),a(s())}),t.querySelector("[data-back]")?.addEventListener("pointerdown",u=>{u.stopPropagation(),a(i())}),t.querySelectorAll("[data-tog]").forEach(u=>u.addEventListener("pointerdown",h=>{h.stopPropagation(),Q_(u.dataset.tog,!ve.on[u.dataset.tog]),a(s())})),t.querySelector("button")?.classList.add("sel")};a(i()),ev(()=>{t.style.display!=="none"&&t.querySelector("[data-set]")&&a(i())})}var zp=()=>{ve.ctx?.resume(),_p()};document.addEventListener("visibilitychange",()=>{document.hidden?(ve.ctx?.suspend(),ve.piste?.pause()):(ve.ctx?.resume(),ve.on.music&&ve.piste?.play().catch(()=>{}))});var Dw=new Fo,Iv=0,Lv=[1.6,1.35,1.15,1].filter((n,e)=>e===0||n<window.devicePixelRatio),Dv=0,pl=0,Hp=0,Th=0;{let n=new Vn;Y.updateMatrixWorld(!0),Y.traverse(e=>{!e.isMesh||e.isSkinnedMesh||e.isInstancedMesh||!e.castShadow||(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),n.copy(e.geometry.boundingSphere).applyMatrix4(e.matrixWorld),n.radius<.085&&(e.castShadow=!1))})}function Nw(n){pl++,(pl<4||pl%3===0)&&(on.shadowMap.needsUpdate=!0),!(n>.25||document.hidden||pl<300)&&(Th+=n,n>1/34&&(Hp+=n),Th>4&&(Hp>Th*.6&&Dv<Lv.length-1&&on.setPixelRatio(Math.min(window.devicePixelRatio,Lv[++Dv])),Th=Hp=0))}function iy(){let n=Dw.getDelta(),e=Math.min(n,.05);Nw(n);let t=qa.x,i=qa.y;ps.on||rn?re.fige=!0:re.fige=!1,(Ci.w||Ci.z||Ci.arrowup)&&(i-=1),(Ci.s||Ci.arrowdown)&&(i+=1),(Ci.a||Ci.q||Ci.arrowleft)&&(t-=1),(Ci.d||Ci.arrowright)&&(t+=1),re.fige&&(t=i=0);let s=Math.hypot(t,i);s>1&&(t/=s,i/=s);let r=Math.sin(re.yaw),a=Math.cos(re.yaw);if(re.x+=(t*a+i*r)*re.speed*e,re.z+=(-t*r+i*a)*re.speed*e,zT(),s>.1&&(Iv+=e*9),!ps.on&&rn?.type!=="coupe"&&(ut.position.set(re.x,re.eye+Math.sin(Iv)*.025,re.z),ut.rotation.set(re.pitch,re.yaw,0,"YXZ"),Ch>0)){Ch-=e;let o=Math.max(0,Ch/.35);ut.position.lerp(d_,o*o*(3-2*o)),ut.quaternion.slerp(f_,o*o*(3-2*o))}m_(e),U_(e),w_(e),x2(e),p2(e),P_(e),rw(e),H2(e),Z2(e),Aw(),pw(e),Ew(e),Mx(e,Y),Sw(e),Pw(e),i_(),$h(),NT(e),on.render(Y,ut),requestAnimationFrame(iy)}window.addEventListener("resize",()=>{ut.aspect=window.innerWidth/window.innerHeight,ut.updateProjectionMatrix(),on.setSize(window.innerWidth,window.innerHeight)});[["Atti\xE9k\xE9",2],["Oignons",1],["Tomates",1],["Piment",.5]].forEach(([n,e])=>ey("comptoir",n,e));At();Dl();hd();Lw();{lh(92);let n=performance.now(),e=()=>{pl>3&&(Ea.itemsFini||performance.now()-n>8e3)?(Zx(),La("pret","Jeu charg\xE9"),setTimeout(()=>iv(()=>_e("start").style.display!=="none"&&!_e("restoIn")),1500)):setTimeout(e,120)};Ea.onLoad=()=>{Ea.itemsFini=!0},setTimeout(e,200)}window.__rien=0&&{lavage:ps,eauSavon:Cn,eauClaire:$i,balayer:g_,dirtyFloor:Al,engager:B0,renvoyer:N_,updateEquipe:U_,updateGestes:m_,changerMain:R0,interactables:ce,toast:oe,get geste(){return rn},get cleanPlates(){return bn},state:d,player:re,camera:ut,scene:Y,doAction:T0,clients:Lt,spawnClient:M_,updateClients:w_,tables:vi,updateApprentice:P_,get apprentice(){return vt},binFish:un,tray:Sn,dirtSpots:fs,openPhone:Qa,closePhone:Nl,phone:We,pendingWave:Ls,SLOTS:D0,audio:ve,setRestoName:m0,get restoName(){return ds},saveGame:Y0,loadGame:ty,tuto:ct,startTuto:j0,consume:gd,sfx:it,weather:si,setWeather:$_,cart3d:Ds,sendCart:K_,renderer:on,streetGoods:cn,ZONES:jn,crowdServed:b_,spoilThon:R_,buyUpgrade:z_,applyUpgrade:F0,startRefill:T_,playerSees:i0,goal:cd,renderPhone:Yt,carafes:Ja,barrels:Oh,fire:L_,hireSeeker:I_,step:()=>{ut.position.set(re.x,re.eye,re.z),ut.rotation.set(re.pitch,re.yaw,0,"YXZ"),ut.updateMatrixWorld(),i_(),$h(),on.render(Y,ut)}};iy();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
