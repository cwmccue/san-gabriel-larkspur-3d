(()=>{var $i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ff=0,Lh=1,pf=2;var Na=1,mf=2,Dr=3,En=0,$t=1,Bt=2,Vs=0,Fr=1,Ua=2,Ih=3,Dh=4,gf=5;var Ws=100,bf=101,xf=102,vf=103,_f=104,yf=200,Mf=201,Sf=202,wf=203,Fh=204,Nh=205,Ef=206,Tf=207,Af=208,Rf=209,Cf=210,Pf=211,Lf=212,If=213,Df=214,Oo=0,ko=1,Bo=2,Mr=3,zo=4,Ho=5,Go=6,Vo=7,Uh=0,Ff=1,Nf=2,Ki=0,Oh=1,kh=2,Bh=3,Oa=4,zh=5,Hh=6,Gh=7,xh="attached",Uf="detached",Vh=300,qs=301,Nr=302,ol=303,ll=304,bn=1e3,Vi=1001,Sr=1002,qt=1003,cl=1004;var Xs=1005;var dt=1006,Ur=1007;var At=1008;var zt=1009,Wh=1010,qh=1011,Or=1012,hl=1013,hn=1014,ai=1015,Oi=1016,ul=1017,dl=1018,js=1020,Xh=35902,jh=35899,$h=1021,Kh=1022,oi=1023,jn=1026,rs=1027,Tn=1028,fl=1029,Yi=1030,pl=1031;var ml=1033,ka=33776,Ba=33777,za=33778,Ha=33779,gl=35840,bl=35841,xl=35842,vl=35843,_l=36196,yl=37492,Ml=37496,Sl=37488,wl=37489,Ga=37490,El=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Ll=37813,Il=37814,Dl=37815,Fl=37816,Nl=37817,Ul=37818,Ol=37819,kl=37820,Bl=37821,zl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Va=36285,ql=36286;var Ls=2300,Is=2301,No=2302,vh=2303,_h=2400,yh=2401,Mh=2402,Of=2500;var Yh=0,Wa=1,kr=2,kf=3200;var Xl=0,Bf=1,wi="",gt="srgb",_i="srgb-linear",da="linear",bt="srgb";var Uo=7680;var zf=519,Hf=512,Gf=513,Vf=514,Jh=515,Wf=516,qf=517,Zh=518,Qh=519,eu=35044,jl=35048;var tu="300 es",Wi=2e3,xs=2001;function Rm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Cm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xf(){let s=wr("canvas");return s.style.display="block",s}var _d={},Er=null;function fa(...s){let e="THREE."+s.shift();Er?Er("log",e,...s):console.log(e,...s)}function jf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=jf(s);let e="THREE."+s.shift();if(Er)Er("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function We(...s){s=jf(s);let e="THREE."+s.shift();if(Er)Er("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ps(...s){let e=s.join(" ");e in _d||(_d[e]=!0,Ue(...s))}function $f(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Kf={[Oo]:Oo,[Bo]:Go,[zo]:zo,[Mr]:Ho,[ko]:ko,[Go]:Bo,[Vo]:Vo,[Ho]:Mr},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,ha=Math.PI/180,Ds=180/Math.PI;function An(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[s&255]+hi[s>>8&255]+hi[s>>16&255]+hi[s>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function it(s,e,t){return Math.max(e,Math.min(t,s))}function iu(s,e){return(s%e+e)%e}function Pm(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Lm(s,e,t){return s!==e?(t-s)/(e-s):0}function ua(s,e,t){return(1-t)*s+t*e}function Im(s,e,t,i){return ua(s,e,1-Math.exp(-t*i))}function Dm(s,e=1){return e-Math.abs(iu(s,e*2)-e)}function Fm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Um(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Om(s,e){return s+Math.random()*(e-s)}function km(s){return s*(.5-Math.random())}function Bm(s){s!==void 0&&(yd=s);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(s){return s*ha}function Hm(s){return s*Ds}function Gm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Vm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function nu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wm(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function $l(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(s,e){if(e.constructor===Float32Array)return s;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ru(s,e){if(e.constructor===Float32Array)return s;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Ve={DEG2RAD:ha,RAD2DEG:Ds,generateUUID:An,clamp:it,euclideanModulo:iu,mapLinear:Pm,inverseLerp:Lm,lerp:ua,damp:Im,pingpong:Dm,smoothstep:Fm,smootherstep:Nm,randInt:Um,randFloat:Om,randFloatSpread:km,seededRandom:Bm,degToRad:zm,radToDeg:Hm,isPowerOfTwo:Gm,ceilPowerOfTwo:Vm,floorPowerOfTwo:nu,setQuaternionFromProperEuler:Wm,normalize:ru,denormalize:su},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*b;g<0&&(d=-d,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new C,Md=new jt,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],b=n[0],g=n[3],m=n[6],x=n[1],_=n[4],y=n[7],M=n[2],w=n[5],v=n[8];return r[0]=a*b+o*x+l*M,r[3]=a*g+o*_+l*w,r[6]=a*m+o*y+l*v,r[1]=c*b+h*x+u*M,r[4]=c*g+h*_+u*w,r[7]=c*m+h*y+u*v,r[2]=d*b+f*x+p*M,r[5]=d*g+f*_+p*w,r[8]=d*m+f*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(n*c-h*i)*b,e[2]=(o*i-n*a)*b,e[3]=d*b,e[4]=(h*t-n*l)*b,e[5]=(n*r-o*t)*b,e[6]=f*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new je,Sd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let s={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(n.r=Xn(n.r),n.g=Xn(n.g),n.b=Xn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(n.r=yr(n.r),n.g=yr(n.g),n.b=yr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===wi?da:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[_i]:{primaries:e,whitePoint:i,transfer:da,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),s}var st=qm();function Xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nr,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=wr("canvas")),nr.width=e.width,nr.height=e.height;let n=nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xn(t[i]/255)*255):t[i]=Xn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xm=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Xc(n[a].image)):r.push(Xc(n[a]))}else r=Xc(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Xc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var jm=0,jc=new C,wt=class s extends rn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Vi,n=Vi,r=dt,a=At,o=oi,l=zt,c=s.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=An(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=Vh;wt.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,M=(m+1)/2,w=(h+d)/4,v=(u+b)/4,S=(p+g)/4;return _>y&&_>M?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=w/i,r=v/i):y>M?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=w/n,r=S/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=v/r,n=S/r),this.set(i,n,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends rn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new wt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends qo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fs=class extends wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fe=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,b,g)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,Km)}lookAt(e,t,i){let n=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),ds.crossVectors(i,Ii),ds.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),ds.crossVectors(i,Ii)),ds.normalize(),ao.crossVectors(Ii,ds),n[0]=ds.x,n[4]=ao.x,n[8]=Ii.x,n[1]=ds.y,n[5]=ao.y,n[9]=Ii.y,n[2]=ds.z,n[6]=ao.z,n[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],b=i[6],g=i[10],m=i[14],x=i[3],_=i[7],y=i[11],M=i[15],w=n[0],v=n[4],S=n[8],L=n[12],R=n[1],N=n[5],O=n[9],B=n[13],I=n[2],X=n[6],j=n[10],z=n[14],ne=n[3],K=n[7],ie=n[11],re=n[15];return r[0]=a*w+o*R+l*I+c*ne,r[4]=a*v+o*N+l*X+c*K,r[8]=a*S+o*O+l*j+c*ie,r[12]=a*L+o*B+l*z+c*re,r[1]=h*w+u*R+d*I+f*ne,r[5]=h*v+u*N+d*X+f*K,r[9]=h*S+u*O+d*j+f*ie,r[13]=h*L+u*B+d*z+f*re,r[2]=p*w+b*R+g*I+m*ne,r[6]=p*v+b*N+g*X+m*K,r[10]=p*S+b*O+g*j+m*ie,r[14]=p*L+b*B+g*z+m*re,r[3]=x*w+_*R+y*I+M*ne,r[7]=x*v+_*N+y*X+M*K,r[11]=x*S+_*O+y*j+M*ie,r[15]=x*L+_*B+y*z+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],x=l*f-c*d,_=o*f-c*u,y=o*d-l*u,M=a*f-c*h,w=a*d-l*h,v=a*u-o*h;return t*(b*x-g*_+m*y)-i*(p*x-g*M+m*w)+n*(p*_-b*M+m*v)-r*(p*y-b*w+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],x=t*o-i*a,_=t*l-n*a,y=t*c-r*a,M=i*l-n*o,w=i*c-r*o,v=n*c-r*l,S=h*b-u*p,L=h*g-d*p,R=h*m-f*p,N=u*g-d*b,O=u*m-f*b,B=d*m-f*g,I=x*B-_*O+y*N+M*R-w*L+v*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/I;return e[0]=(o*B-l*O+c*N)*X,e[1]=(n*O-i*B-r*N)*X,e[2]=(b*v-g*w+m*M)*X,e[3]=(d*w-u*v-f*M)*X,e[4]=(l*R-a*B-c*L)*X,e[5]=(t*B-n*R+r*L)*X,e[6]=(g*y-p*v-m*_)*X,e[7]=(h*v-d*y+f*_)*X,e[8]=(a*O-o*R+c*S)*X,e[9]=(i*R-t*O-r*S)*X,e[10]=(p*w-b*y+m*x)*X,e[11]=(u*y-h*w-f*x)*X,e[12]=(o*L-a*N-l*S)*X,e[13]=(t*N-i*L+n*S)*X,e[14]=(b*_-p*M-g*x)*X,e[15]=(h*M-u*_+d*x)*X,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,g=a*u,m=o*u,x=l*c,_=l*h,y=l*u,M=i.x,w=i.y,v=i.z;return n[0]=(1-(b+m))*M,n[1]=(f+y)*M,n[2]=(p-_)*M,n[3]=0,n[4]=(f-y)*w,n[5]=(1-(d+m))*w,n[6]=(g+x)*w,n[7]=0,n[8]=(p+_)*v,n[9]=(g-x)*v,n[10]=(1-(d+b))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(n[0],n[1],n[2]).length(),o=sr.set(n[4],n[5],n[6]).length(),l=sr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),tn.copy(this);let c=1/a,h=1/o,u=1/l;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=Wi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===Wi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===xs)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Wi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===Wi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===xs)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},sr=new C,tn=new Fe,$m=new C(0,0,0),Km=new C(1,1,1),ds=new C,ao=new C,Ii=new C,Ed=new Fe,Td=new jt,$n=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ed,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Td.setFromEuler(this),this.setFromQuaternion(Td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,Ad=new C,rr=new jt,kn=new Fe,oo=new C,Zr=new C,Jm=new C,Zm=new jt,Rd=new C(1,0,0),Cd=new C(0,1,0),Pd=new C(0,0,1),Ld={type:"added"},Qm={type:"removed"},ar={type:"childadded",child:null},$c={type:"childremoved",child:null},Et=class s extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new $n,i=new jt,n=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new je}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Zr,oo,this.up):kn.lookAt(oo,Zr,this.up),this.quaternion.setFromRotationMatrix(kn),n&&(kn.extractRotation(n.matrixWorld),rr.setFromRotationMatrix(kn),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),ar.child=e,this.dispatchEvent(ar),ar.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new C(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ht=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Kc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=iu(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return st.colorSpaceToWorking(this,n),this}setStyle(e,t=gt){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let i=Yf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return st.workingToColorSpace(ui.copy(this),e),Math.round(it(ui.r*255,0,255))*65536+Math.round(it(ui.g*255,0,255))*256+Math.round(it(ui.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(ui.copy(this),t);let i=ui.r,n=ui.g,r=ui.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=gt){st.workingToColorSpace(ui.copy(this),e);let t=ui.r,i=ui.g,n=ui.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(lo);let i=ua(fs.h,lo.h,t),n=ua(fs.s,lo.s,t),r=ua(fs.l,lo.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new Ge;Ge.NAMES=Yf;var Ns=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},nn=new C,Bn=new C,Yc=new C,zn=new C,or=new C,lr=new C,Id=new C,Jc=new C,Zc=new C,Qc=new C,eh=new Ze,th=new Ze,ih=new Ze,Wn=class s{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),nn.subVectors(e,t),n.cross(nn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){nn.subVectors(n,t),Bn.subVectors(i,t),Yc.subVectors(e,t);let a=nn.dot(nn),o=nn.dot(Bn),l=nn.dot(Yc),c=Bn.dot(Bn),h=Bn.dot(Yc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return eh.setScalar(0),th.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(th,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(e,t,i,n){return nn.subVectors(i,t),Bn.subVectors(e,t),nn.cross(Bn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),nn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;or.subVectors(n,i),lr.subVectors(r,i),Jc.subVectors(e,i);let l=or.dot(Jc),c=lr.dot(Jc);if(l<=0&&c<=0)return t.copy(i);Zc.subVectors(e,n);let h=or.dot(Zc),u=lr.dot(Zc);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(or,a);Qc.subVectors(e,r);let f=or.dot(Qc),p=lr.dot(Qc);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(lr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Id.subVectors(r,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(Id,o);let m=1/(g+b+d);return a=b*m,o=d*m,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),ho.subVectors(this.max,Qr),cr.subVectors(e.a,Qr),hr.subVectors(e.b,Qr),ur.subVectors(e.c,Qr),ps.subVectors(hr,cr),ms.subVectors(ur,hr),Ts.subVectors(cr,ur);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ts.z,Ts.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ts.z,0,-Ts.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ts.y,Ts.x,0];return!nh(t,cr,hr,ur,ho)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,cr,hr,ur,ho))?!1:(uo.crossVectors(ps,ms),t=[uo.x,uo.y,uo.z],nh(t,cr,hr,ur,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new C,new C,new C,new C,new C,new C,new C,new C],sn=new C,co=new di,cr=new C,hr=new C,ur=new C,ps=new C,ms=new C,Ts=new C,Qr=new C,ho=new C,uo=new C,As=new C;function nh(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){As.fromArray(s,r);let o=n.x*Math.abs(As.x)+n.y*Math.abs(As.y)+n.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qn=tg();function tg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function ig(s){Math.abs(s)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),s=it(s,-65504,65504),qn.floatView[0]=s;let e=qn.uint32View[0],t=e>>23&511;return qn.baseTable[t]+((e&8388607)>>qn.shiftTable[t])}function ng(s){let e=s>>10;return qn.uint32View[0]=qn.mantissaTable[qn.offsetTable[e]+(s&1023)]+qn.exponentTable[e],qn.floatView[0]}var Us=class{static toHalfFloat(e){return ig(e)}static fromHalfFloat(e){return ng(e)}},Xt=new C,fo=new Ae,sg=0,ze=class extends rn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ru(e,this.array)}};var pa=class extends ze{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends ze{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends ze{constructor(e,t,i){super(new Float32Array(e),t,i)}},rg=new di,ea=new C,sh=new C,fi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rg.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ea,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(sh)),this.expandByPoint(ea.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ag=0,Gi=new Fe,rh=new Et,dr=new C,Di=new di,ta=new di,ti=new C,Qe=class s extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rm(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gi.makeRotationFromQuaternion(e),this.applyMatrix4(Gi),this}rotateX(e){return Gi.makeRotationX(e),this.applyMatrix4(Gi),this}rotateY(e){return Gi.makeRotationY(e),this.applyMatrix4(Gi),this}rotateZ(e){return Gi.makeRotationZ(e),this.applyMatrix4(Gi),this}translate(e,t,i){return Gi.makeTranslation(e,t,i),this.applyMatrix4(Gi),this}scale(e,t,i){return Gi.makeScale(e,t,i),this.applyMatrix4(Gi),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(Di.min,ta.min),Di.expandByPoint(ti),ti.addVectors(Di.max,ta.max),Di.expandByPoint(ti)):(Di.expandByPoint(ta.min),Di.expandByPoint(ta.max))}Di.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(e,c),ti.add(dr)),n=Math.max(n,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new C,l[L]=new C;let h=new C,u=new C,d=new C,f=new Ae,p=new Ae,b=new Ae,g=new C,m=new C;function x(L,R,N){c[L]=c[R]=c[N]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),b.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let O=1/(p.x*b.y-b.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(O),o[L].add(g),o[R].add(g),o[N].add(g),l[L].add(m),l[R].add(m),l[N].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,R=_.length;L<R;++L){let N=_[L],O=N.start,B=N.count;for(let I=O,X=O+B;I<X;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new C,M=new C,w=new C,v=new C;function S(L){w.fromBufferAttribute(n,L),v.copy(w);let R=o[L];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),M.crossVectors(v,R);let O=M.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,O)}for(let L=0,R=i.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ze(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new ze(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Dd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=An()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var xi=new C,vs=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?$l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new ze(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ru(e,this.data.array)}},ah=new C,og=new C,lg=new je,vi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=ah.subVectors(i,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(ah),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lg.getNormalMatrix(e),n=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cg=0,yi=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Fr,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Nh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_s=class extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,ia=new C,pr=new C,mr=new C,gr=new Ae,na=new Ae,Jf=new Fe,po=new C,sa=new C,mo=new C,Fd=new Ae,oh=new Ae,Nd=new Ae,ks=class extends Et{constructor(e=new _s){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Os(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new vs(i,3,0,!1)),fr.setAttribute("uv",new vs(i,2,3,!1))}this.geometry=fr,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;go(po.set(-.5,-.5,0),mr,a,pr,n,r),go(sa.set(.5,-.5,0),mr,a,pr,n,r),go(mo.set(.5,.5,0),mr,a,pr,n,r),Fd.set(0,0),oh.set(1,0),Nd.set(1,1);let o=e.ray.intersectTriangle(po,sa,mo,!1,ia);if(o===null&&(go(sa.set(-.5,.5,0),mr,a,pr,n,r),oh.set(0,1),o=e.ray.intersectTriangle(po,mo,sa,!1,ia),o===null))return;let l=e.ray.origin.distanceTo(ia);l<e.near||l>e.far||t.push({distance:l,point:ia.clone(),uv:Wn.getInterpolation(ia,po,sa,mo,Fd,oh,Nd,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function go(s,e,t,i,n,r){gr.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(na.x=r*gr.x-n*gr.y,na.y=n*gr.x+r*gr.y):na.copy(gr),s.copy(e),s.x+=na.x,s.y+=na.y,s.applyMatrix4(Jf)}var Gn=new C,lh=new C,bo=new C,xo=new C,xn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){lh.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=xo.dot(this.direction),l=-xo.dot(bo),c=xo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(lh).addScaledVector(bo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gn.subVectors(e.center,this.origin);let i=Gn.dot(this.direction),n=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=i.x-a.x,x=i.y-a.y,_=i.z-a.z,y=Math.abs(l),M=Math.abs(c),w=Math.abs(h),v,S,L,R,N,O,B,I,X,j,z,ne;if(y>=M&&y>=w?(L=l,O=u,X=p,ne=m,l>=0?(v=c,S=h,R=d,N=f,B=b,I=g,j=x,z=_):(v=h,S=c,R=f,N=d,B=g,I=b,j=_,z=x)):M>=w?(L=c,O=d,X=b,ne=x,c>=0?(v=h,S=l,R=f,N=u,B=g,I=p,j=_,z=m):(v=l,S=h,R=u,N=f,B=p,I=g,j=m,z=_)):(L=h,O=f,X=g,ne=_,h>=0?(v=l,S=c,R=u,N=d,B=p,I=b,j=m,z=x):(v=c,S=l,R=d,N=u,B=b,I=p,j=x,z=m)),L===0)return null;let K=v/L,ie=S/L,re=1/L,Pe=R-K*O,he=N-ie*O,q=B-K*X,te=I-ie*X,me=j-K*ne,Ie=z-ie*ne,ue=me*te-Ie*q,He=Pe*Ie-he*me,Rt=q*he-te*Pe;if(n){if(ue<0||He<0||Rt<0)return null}else if((ue<0||He<0||Rt<0)&&(ue>0||He>0||Rt>0))return null;let Ee=ue+He+Rt;if(Ee===0)return null;let at=re*(ue*O+He*X+Rt*ne);return(Ee>0?at<0:at>0)?null:this.at(at/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ud=new Fe,Rs=new xn,vo=new fi,Od=new C,_o=new C,yo=new C,Mo=new C,ch=new C,So=new C,kd=new C,wo=new C,Ke=class extends Et{constructor(e=new Qe,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ch.fromBufferAttribute(u,e),a?So.addScaledVector(ch,h):So.addScaledVector(ch.sub(t),h))}t.add(So)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(vo.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(vo,Od)===null||Rs.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Ud),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,M=_;y<M;y+=3){let w=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);n=Eo(this,m,e,i,c,h,u,w,v,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let x=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);n=Eo(this,a,e,i,c,h,u,x,_,y),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,M=_;y<M;y+=3){let w=y,v=y+1,S=y+2;n=Eo(this,m,e,i,c,h,u,w,v,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let x=g,_=g+1,y=g+2;n=Eo(this,a,e,i,c,h,u,x,_,y),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function hg(s,e,t,i,n,r,a,o){let l;if(e.side===$t?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===En,o),l===null)return null;wo.copy(o),wo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:s}}function Eo(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,_o),s.getVertexPosition(l,yo),s.getVertexPosition(c,Mo);let h=hg(s,e,t,i,_o,yo,Mo,kd);if(h){let u=new C;Wn.getBarycoord(kd,_o,yo,Mo,u),n&&(h.uv=Wn.getInterpolatedAttribute(n,o,l,c,u,new Ae)),r&&(h.uv1=Wn.getInterpolatedAttribute(r,o,l,c,u,new Ae)),a&&(h.normal=Wn.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};Wn.getNormal(_o,yo,Mo,d.normal),h.face=d,h.barycoord=u}return h}var ra=new Ze,Bd=new Ze,zd=new Ze,ug=new Ze,Hd=new Fe,To=new C,hh=new fi,Gd=new Fe,uh=new xn,ga=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(n),e.ray.intersectsSphere(hh)!==!1&&(Gd.copy(n).invert(),uh.copy(e.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Bd.fromBufferAttribute(n.attributes.skinIndex,e),zd.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(ra.copy(t),t.set(0,0,0,0)):(ra.set(t.x,t.y,t.z,1),t.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=zd.getComponent(r);if(a!==0){let o=Bd.getComponent(r);Hd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(ug.copy(ra).applyMatrix4(Hd),a)}}return t.isVector4&&(t.w=ra.w),t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends wt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=qt,h=qt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vd=new Fe,dg=new Fe,ba=class s{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:dg;Vd.multiplyMatrices(o,t[r]),Vd.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ri(t,e,e,oi,ai);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new Cr),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},an=class extends ze{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Fe,Wd=new Fe,Ao=[],qd=new di,fg=new Fe,aa=new Ke,oa=new fi,Kn=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,fg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),qd.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),oa.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,br),Wd.multiplyMatrices(i,br),aa.matrixWorld=Wd,aa.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(n*this.count),n,this.count,Tn,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new fi,pg=new Ae(.5,.5),Ro=new C,qi=class{constructor(e=new vi,t=new vi,i=new vi,n=new vi,r=new vi,a=new vi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],g=r[10],m=r[11],x=r[12],_=r[13],y=r[14],M=r[15];if(n[0].setComponents(c-a,f-h,m-p,M-x).normalize(),n[1].setComponents(c+a,f+h,m+p,M+x).normalize(),n[2].setComponents(c+o,f+u,m+b,M+_).normalize(),n[3].setComponents(c-o,f-u,m-b,M-_).normalize(),i)n[4].setComponents(l,d,g,y).normalize(),n[5].setComponents(c-l,f-d,m-g,M-y).normalize();else if(n[4].setComponents(c-l,f-d,m-g,M-y).normalize(),t===Wi)n[5].setComponents(c+l,f+d,m+g,M+y).normalize();else if(t===xs)n[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=pg.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ro.x=n.normal.x>0?e.max.x:e.min.x,Ro.y=n.normal.y>0?e.max.y:e.min.y,Ro.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new Fe,jo=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new qi),i[n].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new qi),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Xi=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new C,Ko=new C,jd=new Fe,la=new xn,Co=new fi,dh=new C,$d=new C,Ni=class extends Et{constructor(e=new Qe,t=new Xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)$o.fromBufferAttribute(t,n-1),Ko.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=$o.distanceTo(Ko);e.setAttribute("lineDistance",new ut(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(n),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;jd.copy(n).invert(),la.copy(e.ray).applyMatrix4(jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=h.getX(b),x=h.getX(b+1),_=Po(this,e,la,l,m,x,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(f),m=Po(this,e,la,l,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=Po(this,e,la,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Po(this,e,la,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Po(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if($o.fromBufferAttribute(o,n),Ko.fromBufferAttribute(o,r),t.distanceSqToSegment($o,Ko,dh,$d)>i)return;dh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(dh);if(!(c<e.near||c>e.far))return{distance:c,point:$d.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Kd=new C,Yd=new C,Bs=class extends Ni{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Kd.fromBufferAttribute(t,n),Yd.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Kd.distanceTo(Yd);e.setAttribute("lineDistance",new ut(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xa=class extends Ni{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vn=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jd=new Fe,Sh=new xn,Lo=new fi,Io=new C,Yn=class extends Et{constructor(e=new Qe,t=new vn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(n),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Jd.copy(n).invert(),Sh.copy(e.ray).applyMatrix4(Jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let g=c.getX(p);Io.fromBufferAttribute(u,g),Zd(Io,g,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Io.fromBufferAttribute(u,p),Zd(Io,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zd(s,e,t,i,n,r,a){let o=Sh.distanceSqToPoint(s);if(o<t){let l=new C;Sh.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var va=class extends wt{constructor(e=[],t=qs,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends wt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends wt{constructor(e,t,i=hn,n,r,a,o=qt,l=qt,c,h=jn,u=1){if(h!==jn&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends Jn{constructor(e,t=hn,i=qs,n,r,a=qt,o=qt,l,c=jn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},on=class s extends Qe{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function p(b,g,m,x,_,y,M,w,v,S,L){let R=y/v,N=M/S,O=y/2,B=M/2,I=w/2,X=v+1,j=S+1,z=0,ne=0,K=new C;for(let ie=0;ie<j;ie++){let re=ie*N-B;for(let Pe=0;Pe<X;Pe++){let he=Pe*R-O;K[b]=he*x,K[g]=re*_,K[m]=I,c.push(K.x,K.y,K.z),K[b]=0,K[g]=0,K[m]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(Pe/v),u.push(1-ie/S),z+=1}}for(let ie=0;ie<S;ie++)for(let re=0;re<v;re++){let Pe=d+re+X*ie,he=d+re+X*(ie+1),q=d+(re+1)+X*(ie+1),te=d+(re+1)+X*ie;l.push(Pe,he,te),l.push(he,q,te),ne+=6}o.addGroup(f,ne,L),f+=ne,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zs=class s extends Qe{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hs=class s extends Qe{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],g=i/2,m=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function x(){let y=new C,M=new C,w=0,v=(t-e)/i;for(let S=0;S<=r;S++){let L=[],R=S/r,N=R*(t-e)+e;for(let O=0;O<=n;O++){let B=O/n,I=B*l+o,X=Math.sin(I),j=Math.cos(I);M.x=N*X,M.y=-R*i+g,M.z=N*j,u.push(M.x,M.y,M.z),y.set(X,v,j).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-R),L.push(p++)}b.push(L)}for(let S=0;S<n;S++)for(let L=0;L<r;L++){let R=b[L][S],N=b[L+1][S],O=b[L+1][S+1],B=b[L][S+1];(e>0||L!==0)&&(h.push(R,N,B),w+=3),(t>0||L!==r-1)&&(h.push(N,O,B),w+=3)}c.addGroup(m,w,0),m+=w}function _(y){let M=p,w=new Ae,v=new C,S=0,L=y===!0?e:t,R=y===!0?1:-1;for(let O=1;O<=n;O++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let O=0;O<=n;O++){let I=O/n*l+o,X=Math.cos(I),j=Math.sin(I);v.x=L*j,v.y=g*R,v.z=L*X,u.push(v.x,v.y,v.z),d.push(0,R,0),w.x=X*.5+.5,w.y=j*.5*R+.5,f.push(w.x,w.y),p++}for(let O=0;O<n;O++){let B=M+O,I=N+O;y===!0?h.push(I,I+1,B):h.push(I+1,I,B),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ma=class s extends Qe{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new C,y=new C,M=new C;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],y),f(t[w+2],M),l(_,y,M,x)}function l(x,_,y,M){let w=M+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let L=x.clone().lerp(y,S/w),R=_.clone().lerp(y,S/w),N=w-S;for(let O=0;O<=N;O++)O===0&&S===w?v[S][O]=L:v[S][O]=L.clone().lerp(R,O/N)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let R=Math.floor(L/2);L%2===0?(d(v[S][R+1]),d(v[S+1][R]),d(v[S][R])):(d(v[S][R+1]),d(v[S+1][R+1]),d(v[S+1][R]))}}function c(x){let _=new C;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new C;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;a.push(y,1-M)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],M=a[x+4],w=Math.max(_,y,M),v=Math.min(_,y,M);w>.9&&v<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),M<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let x=new C,_=new C,y=new C,M=new C,w=new Ae,v=new Ae,S=new Ae;for(let L=0,R=0;L<r.length;L+=9,R+=6){x.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),w.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),M.copy(x).add(_).add(y).divideScalar(3);let N=g(M);b(w,R+0,x,N),b(v,R+2,_,N),b(S,R+4,y,N)}}function b(x,_,y,M){M<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Yo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],r=[],a=[],o=new C,l=new Fe;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(it(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos(it(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function au(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+i*o}}}var Qd=new C,ef=new C,fh=new au,ph=new au,mh=new au,Sa=class extends Yo{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(ef.subVectors(n[0],n[1]).add(n[0]),c=ef);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Qd.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),fh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,g),ph.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,g),mh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ph.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(fh.calc(l),ph.calc(l),mh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var wa=class s extends Ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ea=class s extends Ma{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ln=class s extends Qe{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-x,0),b.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+c*m,y=x+c*(m+1),M=x+1+c*(m+1),w=x+1+c*m;f.push(_,y,w),f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(b,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class s extends Qe{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,f=new C,p=new Ae;for(let b=0;b<=n;b++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<n;b++){let g=b*(i+1);for(let m=0;m<i;m++){let x=m+g,_=x,y=x+i+1,M=x+i+2,w=x+1;o.push(_,y,w),o.push(y,M,w)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Zn=class s extends Qe{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],b=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,y=a+_*o,M=e*Math.cos(y),w=Math.sqrt(e*e-M*M),v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=n+L*r;u.x=-w*Math.cos(R),u.y=M,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(L+v,1-_),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let _=h[m][x+1],y=h[m][x],M=h[m+1][x],w=h[m+1][x+1];(m!==0||a>0)&&f.push(_,y,w),(m!==i-1||l<Math.PI)&&f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(b,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function $s(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(tf(n))n.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(tf(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function pi(s){let e={};for(let t=0;t<s.length;t++){let i=$s(s[t]);for(let n in i)e[n]=i[n]}return e}function tf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function mg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ou(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Br={clone:$s,merge:pi},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(n.value);break;case"m3":this.uniforms[i].value=new je().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Si=class extends Mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pr=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ca(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function xg(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function nf(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function vg(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var _n=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break t}a=t.length;break i}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break t}a=i,i=0;break i}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends _n{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=e,o=2*t-i;break;case Mh:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=e,l=2*i-t;break;case Mh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,x=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*b+.5*p,y=f*g-f*b;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+x*a[c+M]+_*a[l+M]+y*a[u+M];return r}},el=class extends _n{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},tl=class extends _n{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},il=class extends _n{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(n-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=f*d+p*2,x=u[m],_=u[m+1],y=e*d+p*2,M=h[y],w=h[y+1],v=yg(i,t,x,M,n);r[p]=Zf(v,b,_,w,g)}return r}};function Zf(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function _g(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function yg(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=Zf(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=_g(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ri=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),ca(e.settings)&&(i.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break;case vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;ca(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;ca(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Cm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===No,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,ca(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sf(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function rf(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Is;var Qn=class extends Ri{constructor(e,t,i){super(e,t,i)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Ls;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}};Ta.prototype.ValueTypeName="color";var es=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}};es.prototype.ValueTypeName="number";var nl=class extends _n{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},yn=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};yn.prototype.ValueTypeName="quaternion";yn.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ri{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ls;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}};is.prototype.ValueTypeName="vector";var Lr=class{constructor(e="",t=-1,i=[],n=Of){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=An(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Sg(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ri.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=xg(l);l=nf(l,1,h),c=nf(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new es(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Mg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return is;case"color":return Ta;case"quaternion":return yn;case"bool":case"boolean":return Qn;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mg(s.type);if(s.times===void 0){let i=[],n=[];vg(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ca(s.settings)&&(t.settings={inTangents:bs(s.settings.inTangents,Float32Array),outTangents:bs(s.settings.outTangents,Float32Array)}),t}var gn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(af(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!af(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function af(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sl=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new sl,Mn=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vn={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends Mn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Vn[e]!==void 0){Vn[e].push({onLoad:t,onProgress:i,onError:n});return}Vn[e]=[],Vn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,g=new ReadableStream({start(m){x();function x(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{b+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let w=0,v=h.length;w<v;w++){let S=h[w];S.onProgress&&S.onProgress(M)}m.enqueue(y),x()}},_=>{m.error(_)})}}});return new Response(g)}else throw new wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{gn.add(`file:${e}`,c);let h=Vn[e];delete Vn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Vn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Vn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,rl=class extends Mn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=xr.get(a);u===void 0&&(u=[],xr.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=wr("img");function l(){h(),t&&t(this);let u=xr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),gn.remove(`image:${e}`);let d=xr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Aa=class extends Mn{constructor(e){super(e)}load(e,t,i,n){let r=new wt,a=new rl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},ns=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ra=class extends ns{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gh=new Fe,of=new C,lf=new C,ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=zt,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Do=new C,Fo=new jt,mn=new C,Ca=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,Fo,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Fo,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Do,Fo,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Fo,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new C,cf=new Ae,hf=new Ae,Wt=class extends Ca{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,cf,hf),t.subVectors(hf,cf)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eh=class extends ys{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ds*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends ns{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Th=class extends ys{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends ns{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sn=class extends Ca{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends ys{constructor(){super(new Sn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bh=new WeakMap,Da=class extends Mn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{bh.has(a)===!0?(n&&n(bh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),bh.set(l,c),gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=-90,_r=1,Ms=class extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Wt(vr,_r,e,t);n.layers=this.layers,this.add(n);let r=new Wt(vr,_r,e,t);r.layers=this.layers,this.add(r);let a=new Wt(vr,_r,e,t);a.layers=this.layers,this.add(a);let o=new Wt(vr,_r,e,t);o.layers=this.layers,this.add(o);let l=new Wt(vr,_r,e,t);l.layers=this.layers,this.add(l);let c=new Wt(vr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},al=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",wg=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",Eg="[^"+lu.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",cu),Ag=/(WCOD+)?/.source.replace("WCOD",Eg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Pg=new RegExp("^"+Tg+Ag+Rg+Cg+"$"),Lg=["material","materials","bones","map"],Rh=class{constructor(e,t,i){let n=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(e){let t=Pg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Lg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Rh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var By=new Float32Array(1);var uf=new Fe,ji=class{constructor(e,t,i=0,n=1/0){this.ray=new xn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(e,t=!0,i=[]){return Ch(e,this,i,t),i.sort(df),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Ch(e[n],this,i,t);return i.sort(df),i}};function df(s,e){return s.distance-e.distance}function Ch(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Ch(r[a],e,t,!0)}}var wn=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};var Fa=class extends rn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hu(s,e,t,i){let n=Ig(i);switch(t){case $h:return s*e;case Tn:return s*e/n.components*n.byteLength;case fl:return s*e/n.components*n.byteLength;case Yi:return s*e*2/n.components*n.byteLength;case pl:return s*e*2/n.components*n.byteLength;case Kh:return s*e*3/n.components*n.byteLength;case oi:return s*e*4/n.components*n.byteLength;case ml:return s*e*4/n.components*n.byteLength;case ka:case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case za:case Ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bl:case vl:return Math.max(s,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(s,8)*Math.max(e,8)/2;case _l:case yl:case Sl:case wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Ga:case El:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case zl:case Hl:case Gl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Vl:case Wl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Va:case ql:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ig(s){switch(s){case zt:case Wh:return{byteLength:1,components:1};case Or:case qh:case Oi:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case hn:case hl:case ai:return{byteLength:4,components:1};case Xh:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yp(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ug(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],b=u[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let b=u[f];s.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,F0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rb=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ob=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ub=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,db=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yb=`float getShadowMask() {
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
}`,Mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eb=`#ifdef USE_SKINNING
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
#endif`,Tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ob=`uniform sampler2D t2D;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bb=`uniform float backgroundBlurriness;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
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
}`,Vb=`#if DEPTH_PACKING == 3200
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
}`,Wb=`#define DISTANCE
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
}`,qb=`#define DISTANCE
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
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`uniform float scale;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,Jb=`uniform vec3 diffuse;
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
}`,Zb=`#define LAMBERT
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
}`,Qb=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,cx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Og,alphahash_pars_fragment:kg,alphamap_fragment:Bg,alphamap_pars_fragment:zg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:qg,batching_vertex:Xg,begin_vertex:jg,beginnormal_vertex:$g,bsdfs:Kg,iridescence_fragment:Yg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:i0,color_pars_fragment:n0,color_pars_vertex:s0,color_vertex:r0,common:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:R0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:_0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:I0,lights_physical_fragment:D0,lights_physical_pars_fragment:F0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:O0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:q0,map_particle_pars_fragment:X0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:$0,morphinstance_vertex:K0,morphcolor_vertex:Y0,morphnormal_vertex:J0,morphtarget_pars_vertex:Z0,morphtarget_vertex:Q0,normal_fragment_begin:eb,normal_fragment_maps:tb,normal_pars_fragment:ib,normal_pars_vertex:nb,normal_vertex:sb,normalmap_pars_fragment:rb,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:ob,clearcoat_pars_fragment:lb,iridescence_pars_fragment:cb,opaque_fragment:hb,packing:ub,premultiplied_alpha_fragment:db,project_vertex:fb,dithering_fragment:pb,dithering_pars_fragment:mb,roughnessmap_fragment:gb,roughnessmap_pars_fragment:bb,shadowmap_pars_fragment:xb,shadowmap_pars_vertex:vb,shadowmap_vertex:_b,shadowmask_pars_fragment:yb,skinbase_vertex:Mb,skinning_pars_vertex:Sb,skinning_vertex:wb,skinnormal_vertex:Eb,specularmap_fragment:Tb,specularmap_pars_fragment:Ab,tonemapping_fragment:Rb,tonemapping_pars_fragment:Cb,transmission_fragment:Pb,transmission_pars_fragment:Lb,uv_pars_fragment:Ib,uv_pars_vertex:Db,uv_vertex:Fb,worldpos_vertex:Nb,background_vert:Ub,background_frag:Ob,backgroundCube_vert:kb,backgroundCube_frag:Bb,cube_vert:zb,cube_frag:Hb,depth_vert:Gb,depth_frag:Vb,distance_vert:Wb,distance_frag:qb,equirect_vert:Xb,equirect_frag:jb,linedashed_vert:$b,linedashed_frag:Kb,meshbasic_vert:Yb,meshbasic_frag:Jb,meshlambert_vert:Zb,meshlambert_frag:Qb,meshmatcap_vert:ex,meshmatcap_frag:tx,meshnormal_vert:ix,meshnormal_frag:nx,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ax,meshphysical_frag:ox,meshtoon_vert:lx,meshtoon_frag:cx,points_vert:hx,points_frag:ux,shadow_vert:dx,shadow_frag:fx,sprite_vert:px,sprite_frag:mx},Te={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Cn={basic:{uniforms:pi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:pi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:pi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:pi([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:pi([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:pi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:pi([Te.points,Te.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:pi([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:pi([Te.common,Te.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:pi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:pi([Te.sprite,Te.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:pi([Te.common,Te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:pi([Te.lights,Te.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Cn.physical={uniforms:pi([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Kl={r:0,b:0,g:0},gx=new Fe,Mp=new je;Mp.set(-1,0,0,0,1,0,0,0,1);function bx(s,e,t,i,n,r){let a=new Ge(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let y=x.backgroundBlurriness>0;_=e.get(_,y)}return _}function p(x){let _=!1,y=f(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(x,_){let y=f(_);y&&y.isCubeTexture?(c===void 0&&(c=new Ke(new on(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:$s(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=st.getTransfer(y.colorSpace)!==bt,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ke(new ln(2,2),new Vt({name:"BackgroundMaterial",uniforms:$s(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(Kl,ou(s)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:b,dispose:m}}function xx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(N,O,B,I,X){let j=!1,z=u(N,I,B,O);r!==z&&(r=z,c(r.object)),j=f(N,I,B,X),j&&p(N,I,B,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(N,O,B,I),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,O,B,I){let X=I.wireframe===!0,j=i[O.id];j===void 0&&(j={},i[O.id]=j);let z=N.isInstancedMesh===!0?N.id:0,ne=j[z];ne===void 0&&(ne={},j[z]=ne);let K=ne[B.id];K===void 0&&(K={},ne[B.id]=K);let ie=K[X];return ie===void 0&&(ie=d(l()),K[X]=ie),ie}function d(N){let O=[],B=[],I=[];for(let X=0;X<t;X++)O[X]=0,B[X]=0,I[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,O,B,I){let X=r.attributes,j=O.attributes,z=0,ne=B.getAttributes();for(let K in ne)if(ne[K].location>=0){let re=X[K],Pe=j[K];if(Pe===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Pe=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Pe=N.instanceColor)),re===void 0||re.attribute!==Pe||Pe&&re.data!==Pe.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function p(N,O,B,I){let X={},j=O.attributes,z=0,ne=B.getAttributes();for(let K in ne)if(ne[K].location>=0){let re=j[K];re===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(re=N.instanceColor));let Pe={};Pe.attribute=re,re&&re.data&&(Pe.data=re.data),X[K]=Pe,z++}r.attributes=X,r.attributesNum=z,r.index=I}function b(){let N=r.newAttributes;for(let O=0,B=N.length;O<B;O++)N[O]=0}function g(N){m(N,0)}function m(N,O){let B=r.newAttributes,I=r.enabledAttributes,X=r.attributeDivisors;B[N]=1,I[N]===0&&(s.enableVertexAttribArray(N),I[N]=1),X[N]!==O&&(s.vertexAttribDivisor(N,O),X[N]=O)}function x(){let N=r.newAttributes,O=r.enabledAttributes;for(let B=0,I=O.length;B<I;B++)O[B]!==N[B]&&(s.disableVertexAttribArray(B),O[B]=0)}function _(N,O,B,I,X,j,z){z===!0?s.vertexAttribIPointer(N,O,B,X,j):s.vertexAttribPointer(N,O,B,I,X,j)}function y(N,O,B,I){b();let X=I.attributes,j=B.getAttributes(),z=O.defaultAttributeValues;for(let ne in j){let K=j[ne];if(K.location>=0){let ie=X[ne];if(ie===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor)),ie!==void 0){let re=ie.normalized,Pe=ie.itemSize,he=e.get(ie);if(he===void 0)continue;let q=he.buffer,te=he.type,me=he.bytesPerElement,Ie=te===s.INT||te===s.UNSIGNED_INT||ie.gpuType===hl;if(ie.isInterleavedBufferAttribute){let ue=ie.data,He=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Rt=ie.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ee=0;Ee<K.locationSize;Ee++)m(K.location+Ee,ue.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ee=0;Ee<K.locationSize;Ee++)g(K.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Ee=0;Ee<K.locationSize;Ee++)_(K.location+Ee,Pe/K.locationSize,te,re,He*me,(Rt+Pe/K.locationSize*Ee)*me,Ie)}else{if(ie.isInstancedBufferAttribute){for(let ue=0;ue<K.locationSize;ue++)m(K.location+ue,ie.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ue=0;ue<K.locationSize;ue++)g(K.location+ue);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ue=0;ue<K.locationSize;ue++)_(K.location+ue,Pe/K.locationSize,te,re,Pe*me,Pe/K.locationSize*ue*me,Ie)}}else if(z!==void 0){let re=z[ne];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(K.location,re);break;case 3:s.vertexAttrib3fv(K.location,re);break;case 4:s.vertexAttrib4fv(K.location,re);break;default:s.vertexAttrib1fv(K.location,re)}}}}x()}function M(){L();for(let N in i){let O=i[N];for(let B in O){let I=O[B];for(let X in I){let j=I[X];for(let z in j)h(j[z].object),delete j[z];delete I[X]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let B in O){let I=O[B];for(let X in I){let j=I[X];for(let z in j)h(j[z].object),delete j[z];delete I[X]}}delete i[N.id]}function v(N){for(let O in i){let B=i[O];for(let I in B){let X=B[I];if(X[N.id]===void 0)continue;let j=X[N.id];for(let z in j)h(j[z].object),delete j[z];delete X[N.id]}}}function S(N){for(let O in i){let B=i[O],I=N.isInstancedMesh===!0?N.id:0,X=B[I];if(X!==void 0){for(let j in X){let z=X[j];for(let ne in z)h(z[ne].object),delete z[ne];delete X[j]}delete B[I],Object.keys(B).length===0&&delete i[O]}}}function L(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function vx(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _x(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==oi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zt&&v!==ai&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:M,samples:w}}function yx(s){let e=this,t=null,i=0,n=!1,r=!1,a=new vi,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,_=x*4,y=m.clippingState||null;l.value=y,y=h(p,d,_,f);for(let M=0;M!==_;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=f;_!==b;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Ks=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new va(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new on(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:Vs});r.uniforms.tEquirect.value=t;let a=new Ke(n,r),o=t.minFilter;return t.minFilter===At&&(t.minFilter=dt),new Ms(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},ep=256,Mx=3,Sx=20,Sp=256,wp=16,wx=3,Ex=new C,Tx=new Ge,Jl=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new Ke(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=Ex}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Tx));let g=new Ms(i,n,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ep,nu(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Nr?this._setSize(e.image.length===0?ep:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=tp(e,!1,!1),i=Math.log2(e)-Mx;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ax(),this._integrationMaterial=Rx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-wx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}};function tp(s,e,t){return new Ks(s,{minFilter:At,generateMipmaps:e,type:Oi,colorSpace:_i,depthBuffer:t})}function ja(s,e,t){return new Vt({name:s,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:$t,blending:Vs,depthTest:!1,depthWrite:!1})}function Ax(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function Rx(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function Cx(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sx}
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
	`)}function ip(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Px(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ol||f===ll)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Ks(p.height);return b.fromEquirectangularTexture(s,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ol||f===ll,b=f===qs||f===Nr;if(p||b){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Jl(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||b&&x&&l(x)?(i===null&&(i=new Jl(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ol?d.mapping=qs:f===ll&&(d.mapping=Nr),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Lx(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Ps("WebGLRenderer: "+i+" extension not supported."),n}}}function Ix(s,e,t,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return n[b.id]!==void 0||(b.addEventListener("dispose",o),n[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],s.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=b!==null?b.array.length:g.array.length/3-1,_=g.count>=65535?ma:pa,y=new _(Math.ceil(x/3)*6,1),M=y.array;if(b!==null){let v=b.array;m=b.version;for(let S=0,L=0;S<x;S+=3){let R=v[S+0],N=v[S+1],O=v[S+2];M[L++]=R,M[L++]=N,M[L++]=N,M[L++]=O,M[L++]=O,M[L++]=R}}else{m=g.version;for(let v=0,S=0;v<x;v+=3){let L=v+0,R=v+1,N=v+2;M[S++]=L,M[S++]=R,M[S++]=R,M[S++]=N,M[S++]=N,M[S++]=L}}y.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function d(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let b=n[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Dx(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Nx(s,e,t){let i=new WeakMap,n=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*M*4*u),v=new Fs(w,y,M,u);v.type=ai,v.needsUpdate=!0;let S=_*4;for(let R=0;R<u;R++){let N=g[R],O=m[R],B=x[R],I=y*M*4*R;for(let X=0;X<N.count;X++){let j=X*S;f===!0&&(n.fromBufferAttribute(N,X),w[I+j+0]=n.x,w[I+j+1]=n.y,w[I+j+2]=n.z,w[I+j+3]=0),p===!0&&(n.fromBufferAttribute(O,X),w[I+j+4]=n.x,w[I+j+5]=n.y,w[I+j+6]=n.z,w[I+j+7]=0),b===!0&&(n.fromBufferAttribute(B,X),w[I+j+8]=n.x,w[I+j+9]=n.y,w[I+j+10]=n.z,w[I+j+11]=B.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new Ae(y,M)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Ux(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ox={[Oh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Oa]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function kx(s,e,t,i,n,r){let a=new Fi(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qe;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(h,u),f=new Sn(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,x=null,_=[],y=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let w=a.width,v=a.height;_.length>0&&o===null&&(o=new Fi(w,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new Fi(w,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&_.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Jn(w,v),r===!0&&(c.format=rs,c.type=js)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<_.length;L++){let R=_[L];R.setSize&&R.setSize(w,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,w){if(g||M.toneMapping===Ki&&_.length===0)return!1;if(x=w,w!==null){let v=w.width,S=w.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ki,!0},this.hasRenderPass=function(){return y},this.end=function(M,w){M.toneMapping=m,g=!0;let v=a,S=o;for(let L=0;L<_.length;L++){let R=_[L];R.enabled!==!1&&(R.render(M,S,v,w),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==M.outputColorSpace||b!==M.toneMapping){p=M.outputColorSpace,b=M.toneMapping,u.defines={},st.getTransfer(p)===bt&&(u.defines.SRGB_TRANSFER="");let L=Ox[b];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ep=new wt,Tp=new Jn(1,1),Ap=new _a(1),Rp=new Fs,Cp=new Xo,Pp=new va,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);function Hr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=sp[n];if(r===void 0&&(r=new Float32Array(n),sp[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ql(s,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Bx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function Vx(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;lp.set(i),s.uniformMatrix2fv(this.addr,!1,lp),Yt(t,i)}}function Wx(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;op.set(i),s.uniformMatrix3fv(this.addr,!1,op),Yt(t,i)}}function qx(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;ap.set(i),s.uniformMatrix4fv(this.addr,!1,ap),Yt(t,i)}}function Xx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function Yx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function Zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function ec(s){return s.version===0&&(s.compareFunction=Qh,s.needsUpdate=!0),s}function ev(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ec(Tp):r=Ep,t.setTexture2D(e||r,n)}function tv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Cp,n)}function iv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ec(Ap):r=Pp,t.setTextureCube(e||r,n)}function nv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Rp,n)}function sv(s){switch(s){case 5126:return Bx;case 35664:return zx;case 35665:return Hx;case 35666:return Gx;case 35674:return Vx;case 35675:return Wx;case 35676:return qx;case 5124:case 35670:return Xx;case 35667:case 35671:return jx;case 35668:case 35672:return $x;case 35669:case 35673:return Kx;case 5125:return Yx;case 36294:return Jx;case 36295:return Zx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return nv}}function rv(s,e){s.uniform1fv(this.addr,e)}function av(s,e){let t=Hr(e,this.size,2);s.uniform2fv(this.addr,t)}function ov(s,e){let t=Hr(e,this.size,3);s.uniform3fv(this.addr,t)}function lv(s,e){let t=Hr(e,this.size,4);s.uniform4fv(this.addr,t)}function cv(s,e){let t=Hr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hv(s,e){let t=Hr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function uv(s,e){let t=Hr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dv(s,e){s.uniform1iv(this.addr,e)}function fv(s,e){s.uniform2iv(this.addr,e)}function pv(s,e){s.uniform3iv(this.addr,e)}function mv(s,e){s.uniform4iv(this.addr,e)}function gv(s,e){s.uniform1uiv(this.addr,e)}function bv(s,e){s.uniform2uiv(this.addr,e)}function xv(s,e){s.uniform3uiv(this.addr,e)}function vv(s,e){s.uniform4uiv(this.addr,e)}function _v(s,e,t){let i=this.cache,n=e.length,r=Ql(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ec(Tp):a=Ep;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function yv(s,e,t){let i=this.cache,n=e.length,r=Ql(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Cp,r[a])}function Mv(s,e,t){let i=this.cache,n=e.length,r=Ql(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ec(Ap):a=Pp;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function Sv(s,e,t){let i=this.cache,n=e.length,r=Ql(t,n);Kt(i,r)||(s.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Rp,r[a])}function wv(s){switch(s){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return bv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}var fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wv(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},uu=/(\w+)(\])?(\[|\.)?/g;function cp(s,e){s.seq.push(e),s.map[e.id]=e}function Ev(s,e,t){let i=s.name,n=i.length;for(uu.lastIndex=0;;){let r=uu.exec(i),a=uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){cp(t,c===void 0?new fu(o,s,e):new pu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new mu(o),cp(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ev(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function hp(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Tv=37297,Av=0;function Rv(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var up=new je;function Cv(s){st._getMatrix(up,st.workingColorSpace,s);let e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case da:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function dp(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rv(s.getShaderSource(e),o)}else return r}function Pv(s,e){let t=Cv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lv={[Oh]:"Linear",[kh]:"Reinhard",[Bh]:"Cineon",[Oa]:"ACESFilmic",[Hh]:"AgX",[Gh]:"Neutral",[zh]:"Custom"};function Iv(s,e){let t=Lv[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new C;function Dv(){st.getLuminanceCoefficients(Yl);let s=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Nv(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Uv(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Xa(s){return s!==""}function fp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(s){return s.replace(Ov,kv)}function kv(s,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(s){return s.replace(Bv,zv)}function zv(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function gp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Hv={[Na]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Gv(s){return Hv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vv={[Nr]:"ENVMAP_MODE_REFRACTION"};function Wv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qv={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Nf]:"ENVMAP_BLENDING_ADD"};function Xv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":qv[s.combine]||"ENVMAP_BLENDING_NONE"}function jv(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wv(t),u=Xv(t),d=Fv(t),f=Nv(r),p=n.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xa).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xa).join(`
`),g.length>0&&(g+=`
`)):(b=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),g=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Iv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Pv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),a=gu(a),a=fp(a,t),a=pp(a,t),o=gu(o),o=fp(o,t),o=pp(o,t),a=mp(a),o=mp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+b+a,_=m+g+o,y=hp(n,n.VERTEX_SHADER,x),M=hp(n,n.FRAGMENT_SHADER,_);n.attachShader(p,y),n.attachShader(p,M),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(p)||"",O=n.getShaderInfoLog(y)||"",B=n.getShaderInfoLog(M)||"",I=N.trim(),X=O.trim(),j=B.trim(),z=!0,ne=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,M);else{let K=dp(n,y,"vertex"),ie=dp(n,M,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+K+`
`+ie)}else I!==""?Ue("WebGLProgram: Program Info Log:",I):(X===""||j==="")&&(ne=!1);ne&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:X,prefix:b},fragmentShader:{log:j,prefix:g}})}n.deleteShader(y),n.deleteShader(M),v=new zr(n,p),S=Uv(n,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,Tv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var $v=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xu(e),t.set(e,i)),i}},xu=class{constructor(e){this.id=$v++,this.code=e,this.usedTimes=0}};function Kv(s){return s===Yi||s===Ga||s===Va}function Yv(s,e,t,i,n,r){let a=new Ar,o=new bu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,L,R,N,O){let B=R.fog,I=N.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||X,j),ne=d[v.type],K=i.precision;v.precision!==null&&(K=i.getMaxPrecision(v.precision),K!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));let ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,re=ie!==void 0?ie.length:0,Pe=0;I.morphAttributes.position!==void 0&&(Pe=1),I.morphAttributes.normal!==void 0&&(Pe=2),I.morphAttributes.color!==void 0&&(Pe=3);let he,q,te,me;if(ne){let ye=Cn[ne];he=ye.vertexShader,q=ye.fragmentShader}else{he=v.vertexShader,q=v.fragmentShader;let ye=o.getVertexShaderStage(v),lt=o.getFragmentShaderStage(v);o.update(v,ye,lt),te=ye.id,me=lt.id}let Ie=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,Ee=!!v.map,at=!!v.matcap,Ye=!!z,qe=Ye&&z.isPMREMTexture===!0,vt=!!v.aoMap,Ot=!!v.lightMap,li=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Ei=!!v.displacementMap,ge=!!v.emissiveMap,Ti=!!v.metalnessMap,Ai=!!v.roughnessMap,ii=v.anisotropy>0,k=v.clearcoat>0,ci=v.diffuseRoughness>0,Ct=v.dispersion>0,ft=v.retroreflectivity>0,_e=v.iridescence>0,Pt=v.sheen>0,Ne=v.transmission>0,Re=ii&&!!v.anisotropyMap,P=k&&!!v.clearcoatMap,E=k&&!!v.clearcoatNormalMap,H=k&&!!v.clearcoatRoughnessMap,ae=ci&&!!v.diffuseRoughnessMap,Q=_e&&!!v.iridescenceMap,le=_e&&!!v.iridescenceThicknessMap,pe=Pt&&!!v.sheenColorMap,J=Pt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,be=!!v.specularColorMap,F=!!v.specularIntensityMap,Z=Ne&&!!v.transmissionMap,Y=Ne&&!!v.thicknessMap,de=!!v.gradientMap,se=!!v.alphaMap,xe=v.alphaTest>0,Le=!!v.alphaHash,et=!!v.extensions,ce=Ki;v.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ce=s.toneMapping);let Oe=qe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:q,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:Ie===null?s.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:at,envMap:Ye,envMapMode:Ye&&z.mapping,envMapPMREM:qe,envMapMaxLod:qe?Oe.length-1:null,envMapSize:qe?Oe[0].width:null,aoMap:vt,lightMap:Ot,bumpMap:li,normalMap:Mt,displacementMap:Ei,emissiveMap:ge,normalMapObjectSpace:Mt&&v.normalMapType===Bf,normalMapTangentSpace:Mt&&v.normalMapType===Xl,packedNormalMap:Mt&&v.normalMapType===Xl&&Kv(v.normalMap.format),metalnessMap:Ti,roughnessMap:Ai,anisotropy:ii,anisotropyMap:Re,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:ci,diffuseRoughnessMap:ae,dispersion:Ct,retroreflection:ft,iridescence:_e,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:Pt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:ee,specularColorMap:be,specularIntensityMap:F,transmission:Ne,transmissionMap:Z,thicknessMap:Y,gradientMap:de,opaque:v.transparent===!1&&v.blending===Fr&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:xe,alphaHash:Le,combine:v.combine,mapUv:Ee&&f(v.map.channel),aoMapUv:vt&&f(v.aoMap.channel),lightMapUv:Ot&&f(v.lightMap.channel),bumpMapUv:li&&f(v.bumpMap.channel),normalMapUv:Mt&&f(v.normalMap.channel),displacementMapUv:Ei&&f(v.displacementMap.channel),emissiveMapUv:ge&&f(v.emissiveMap.channel),metalnessMapUv:Ti&&f(v.metalnessMap.channel),roughnessMapUv:Ai&&f(v.roughnessMap.channel),anisotropyMapUv:Re&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:be&&f(v.specularColorMap.channel),specularIntensityMapUv:F&&f(v.specularIntensityMap.channel),transmissionMapUv:Z&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:se&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||ii),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Ee||se),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:ge&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Bt,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:et&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&v.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function b(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let S=d[v.type],L;if(S){let R=Cn[S];L=Br.clone(R.uniforms)}else L=v.uniforms;return L}function _(v,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new jv(s,S,v,n),c.push(L),h.set(S,L)),L}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:w}}function Jv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function Zv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function bp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function xp(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,g,m){let x=s[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},s[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=g,x.group=m),e++,x}function l(d,f,p,b,g,m,x){x.reversedDepth===!0&&(g=-g);let _=o(d,f,p,b,g,m);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):t.push(_)}function c(d,f,p,b,g,m){let x=o(d,f,p,b,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||Zv),i.length>1&&i.sort(f||bp),n.length>1&&n.sort(f||bp)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Qv(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new xp,s.set(i,[a])):n>=r.length?(a=new xp,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function e_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ge};break;case"SpotLight":t={position:new C,direction:new C,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function t_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var i_=0;function n_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function s_(s){let e=new e_,t=t_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,r=new Fe,a=new Fe;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,p=0,b=0,g=0,m=0,x=0,_=0,y=0,M=0,w=0,v=0,S=0,L=0,R=0;c.sort(n_);for(let O=0,B=c.length;O<B;O++){let I=c[O],X=I.color,j=I.intensity,z=I.distance,ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Yi?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=X.r*j,u+=X.g*j,d+=X.b*j;else if(I.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(I.sh.coefficients[K],j);R++}else if(I.isSunLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=ne;let Pe=ie.getViewportCount();for(let he=0;he<Pe;he++)i.sunShadowMatrix[b+he]=ie.getMatrix(he),i.sunShadowCascade[b+he]=ie._cascadeData[he];b+=Pe,p++}i.sun[f]=K,f++}else if(I.isDirectionalLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=ne,i.directionalShadowMatrix[g]=I.shadow.matrix,M++}i.directional[g]=K,g++}else if(I.isSpotLight){let K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(X).multiplyScalar(j),K.distance=z,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,i.spot[x]=K;let ie=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,ie.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[x]=ie.matrix,I.castShadow){let re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.spotShadow[x]=re,i.spotShadowMap[x]=ne,v++}x++}else if(I.isRectAreaLight){let K=e.get(I);K.color.copy(X).multiplyScalar(j),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=K,_++}else if(I.isPointLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let ie=I.shadow,re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,i.pointShadow[m]=re,i.pointShadowMap[m]=ne,i.pointShadowMatrix[m]=I.shadow.matrix,w++}i.point[m]=K,m++}else if(I.isHemisphereLight){let K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(j),K.groundColor.copy(I.groundColor).multiplyScalar(j),i.hemi[y]=K,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==_||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==M||N.numPointShadows!==w||N.numSpotShadows!==v||N.numSpotMaps!==S||N.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=x,N.rectAreaLength=_,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=M,N.numPointShadows=w,N.numSpotShadows=v,N.numSpotMaps=S,N.numLightProbes=R,i.version=i_++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let y=c[x];if(y.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=i.rectArea[b];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function vp(s){let e=new s_(s),t=[],i=[],n=[];function r(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new vp(s),e.set(n,[o])):r>=a.length?(o=new vp(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,l_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],c_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],_p=new Fe,qa=new C,du=new C;function h_(s,e,t){let i=new qi,n=new Ae,r=new Ae,a=new Ze,o=new Pr,l=new Zo,c={},h=t.maxTextureSize,u={[En]:$t,[$t]:En,[Bt]:Bt},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Qe;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let m=this.type;this.render=function(w,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===mf&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Vs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=m!==this.type;B&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(X=>X.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,X=w.length;I<X;I++){let j=w[I],z=j.shadow;if(z===void 0){Ue("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let ne=z.getFrameExtents();n.multiply(ne),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ne.x),n.x=r.x*ne.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ne.y),n.y=r.y*ne.y,z.mapSize.y=r.y));let K=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Dr){if(j.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Fi(n.x,n.y,{format:Yi,type:Oi,minFilter:dt,magFilter:dt,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new Jn(n.x,n.y,ai),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=jn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt}else j.isPointLight?(z.map=new Ks(n.x),z.map.depthTexture=new _a(n.x,hn)):(z.map=new Fi(n.x,n.y),z.map.depthTexture=new Jn(n.x,n.y,hn)),z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=jn,this.type===Na?(z.map.depthTexture.compareFunction=K?Zh:Jh,z.map.depthTexture.minFilter=dt,z.map.depthTexture.magFilter=dt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let ie=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();j.isPointLight!==!0&&z.updateMatrices(j,S);let re=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Pe=0;Pe<ie;Pe++){let he=z.getCamera(Pe);if(j.isPointLight){let q=z.camera,te=z.matrix,me=j.distance||q.far;me!==q.far&&(q.far=me,q.updateProjectionMatrix()),qa.setFromMatrixPosition(j.matrixWorld),q.position.copy(qa),du.copy(q.position),du.add(l_[Pe]),q.up.copy(c_[Pe]),q.lookAt(du),q.updateMatrixWorld(),te.makeTranslation(-qa.x,-qa.y,-qa.z),_p.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_p,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Pe),s.clear();else{Pe===0&&(s.setRenderTarget(z.map),s.clear());let q=z.getViewport(Pe);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(a)}i=z.getFrustum(Pe),y(v,S,he,j,re,this.type)}z.isPointLightShadow!==!0&&this.type===Dr&&x(z,S),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(L,R,N)};function x(w,v){let S=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Fi(n.x,n.y,{format:Yi,type:Oi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,S,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,S,f,b,null)}function _(w,v,S,L){let R=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,B=v.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let X=I[B];X===void 0&&(X=R.clone(),I[B]=X,v.addEventListener("dispose",M)),R=X}if(R.visible=v.visible,R.wireframe=v.wireframe,L===Dr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=S}return R}function y(w,v,S,L,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Dr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=e.update(w),X=w.material;if(Array.isArray(X)){let j=I.groups;for(let z=0,ne=j.length;z<ne;z++){let K=j[z],ie=X[K.materialIndex];if(ie&&ie.visible){let re=_(w,ie,L,N);w.onBeforeShadow(s,w,v,S,I,re,K),s.renderBufferDirect(S,null,I,re,w,K),w.onAfterShadow(s,w,v,S,I,re,K)}}}else if(X.visible){let j=_(w,X,L,N);w.onBeforeShadow(s,w,v,S,I,j,null),s.renderBufferDirect(S,null,I,j,w,null),w.onAfterShadow(s,w,v,S,I,j,null)}}let B=w.children;for(let I=0,X=B.length;I<X;I++)y(B[I],v,S,L,R,N)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let L=c[S],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function u_(s,e){function t(){let F=!1,Z=new Ze,Y=null,de=new Ze(0,0,0,0);return{setMask:function(se){Y!==se&&!F&&(s.colorMask(se,se,se,se),Y=se)},setLocked:function(se){F=se},setClear:function(se,xe,Le,et,ce){ce===!0&&(se*=et,xe*=et,Le*=et),Z.set(se,xe,Le,et),de.equals(Z)===!1&&(s.clearColor(se,xe,Le,et),de.copy(Z))},reset:function(){F=!1,Y=null,de.set(-1,0,0,0)}}}function i(){let F=!1,Z=!1,Y=null,de=null,se=null;return{setReversed:function(xe){if(Z!==xe){let Le=e.get("EXT_clip_control");xe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Z=xe;let et=se;se=null,this.setClear(et)}},getReversed:function(){return Z},setTest:function(xe){xe?ue(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(xe){Y!==xe&&!F&&(s.depthMask(xe),Y=xe)},setFunc:function(xe){if(Z&&(xe=Kf[xe]),de!==xe){switch(xe){case Oo:s.depthFunc(s.NEVER);break;case ko:s.depthFunc(s.ALWAYS);break;case Bo:s.depthFunc(s.LESS);break;case Mr:s.depthFunc(s.LEQUAL);break;case zo:s.depthFunc(s.EQUAL);break;case Ho:s.depthFunc(s.GEQUAL);break;case Go:s.depthFunc(s.GREATER);break;case Vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=xe}},setLocked:function(xe){F=xe},setClear:function(xe){se!==xe&&(se=xe,Z&&(xe=1-xe),s.clearDepth(xe))},reset:function(){F=!1,Y=null,de=null,se=null,Z=!1}}}function n(){let F=!1,Z=null,Y=null,de=null,se=null,xe=null,Le=null,et=null,ce=null;return{setTest:function(Oe){F||(Oe?ue(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(Oe){Z!==Oe&&!F&&(s.stencilMask(Oe),Z=Oe)},setFunc:function(Oe,Be,ye){(Y!==Oe||de!==Be||se!==ye)&&(s.stencilFunc(Oe,Be,ye),Y=Oe,de=Be,se=ye)},setOp:function(Oe,Be,ye){(xe!==Oe||Le!==Be||et!==ye)&&(s.stencilOp(Oe,Be,ye),xe=Oe,Le=Be,et=ye)},setLocked:function(Oe){F=Oe},setClear:function(Oe){ce!==Oe&&(s.clearStencil(Oe),ce=Oe)},reset:function(){F=!1,Z=null,Y=null,de=null,se=null,xe=null,Le=null,et=null,ce=null}}}let r=new t,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,x=null,_=null,y=null,M=null,w=null,v=null,S=new Ge(0,0,0),L=0,R=!1,N=null,O=null,B=null,I=null,X=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ne=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=ne>=1):K.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=ne>=2);let ie=null,re={},Pe=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),q=new Ze().fromArray(Pe),te=new Ze().fromArray(he);function me(F,Z,Y,de){let se=new Uint8Array(4),xe=s.createTexture();s.bindTexture(F,xe),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<Y;Le++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,se):s.texImage2D(Z+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,se);return xe}let Ie={};Ie[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),Ie[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ie[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(s.DEPTH_TEST),a.setFunc(Mr),li(!1),Mt(Lh),ue(s.CULL_FACE),vt(Vs);function ue(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function He(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Rt(F,Z){return d[F]!==Z?(s.bindFramebuffer(F,Z),d[F]=Z,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Z),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ee(F,Z){let Y=p,de=!1;if(F){Y=f.get(Z),Y===void 0&&(Y=[],f.set(Z,Y));let se=F.textures;if(Y.length!==se.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Le=se.length;xe<Le;xe++)Y[xe]=s.COLOR_ATTACHMENT0+xe;Y.length=se.length,de=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,de=!0);de&&s.drawBuffers(Y)}function at(F){return b!==F?(s.useProgram(F),b=F,!0):!1}let Ye={[Ws]:s.FUNC_ADD,[bf]:s.FUNC_SUBTRACT,[xf]:s.FUNC_REVERSE_SUBTRACT};Ye[vf]=s.MIN,Ye[_f]=s.MAX;let qe={[yf]:s.ZERO,[Mf]:s.ONE,[Sf]:s.SRC_COLOR,[Fh]:s.SRC_ALPHA,[Cf]:s.SRC_ALPHA_SATURATE,[Af]:s.DST_COLOR,[Ef]:s.DST_ALPHA,[wf]:s.ONE_MINUS_SRC_COLOR,[Nh]:s.ONE_MINUS_SRC_ALPHA,[Rf]:s.ONE_MINUS_DST_COLOR,[Tf]:s.ONE_MINUS_DST_ALPHA,[Pf]:s.CONSTANT_COLOR,[Lf]:s.ONE_MINUS_CONSTANT_COLOR,[If]:s.CONSTANT_ALPHA,[Df]:s.ONE_MINUS_CONSTANT_ALPHA};function vt(F,Z,Y,de,se,xe,Le,et,ce,Oe){if(F===Vs){g===!0&&(He(s.BLEND),g=!1);return}if(g===!1&&(ue(s.BLEND),g=!0),F!==gf){if(F!==m||Oe!==R){if((x!==Ws||M!==Ws)&&(s.blendEquation(s.FUNC_ADD),x=Ws,M=Ws),Oe)switch(F){case Fr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ua:s.blendFunc(s.ONE,s.ONE);break;case Ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:We("WebGLState: Invalid blending: ",F);break}else switch(F){case Fr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ua:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ih:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",F);break}_=null,y=null,w=null,v=null,S.set(0,0,0),L=0,m=F,R=Oe}return}se=se||Z,xe=xe||Y,Le=Le||de,(Z!==x||se!==M)&&(s.blendEquationSeparate(Ye[Z],Ye[se]),x=Z,M=se),(Y!==_||de!==y||xe!==w||Le!==v)&&(s.blendFuncSeparate(qe[Y],qe[de],qe[xe],qe[Le]),_=Y,y=de,w=xe,v=Le),(et.equals(S)===!1||ce!==L)&&(s.blendColor(et.r,et.g,et.b,ce),S.copy(et),L=ce),m=F,R=!1}function Ot(F,Z){F.side===Bt?He(s.CULL_FACE):ue(s.CULL_FACE);let Y=F.side===$t;Z&&(Y=!Y),li(Y),F.blending===Fr&&F.transparent===!1?vt(Vs):vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let de=F.stencilWrite;o.setTest(de),de&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ge(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function li(F){N!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),N=F)}function Mt(F){F!==ff?(ue(s.CULL_FACE),F!==O&&(F===Lh?s.cullFace(s.BACK):F===pf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),O=F}function Ei(F){F!==B&&(z&&s.lineWidth(F),B=F)}function ge(F,Z,Y){F?(ue(s.POLYGON_OFFSET_FILL),(I!==Z||X!==Y)&&(I=Z,X=Y,a.getReversed()&&(Z=-Z,Y=-Y),s.polygonOffset(Z,Y))):He(s.POLYGON_OFFSET_FILL)}function Ti(F){F?ue(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function Ai(F){F===void 0&&(F=s.TEXTURE0+j-1),ie!==F&&(s.activeTexture(F),ie=F)}function ii(F,Z,Y){Y===void 0&&(ie===null?Y=s.TEXTURE0+j-1:Y=ie);let de=re[Y];de===void 0&&(de={type:void 0,texture:void 0},re[Y]=de),(de.type!==F||de.texture!==Z)&&(ie!==Y&&(s.activeTexture(Y),ie=Y),s.bindTexture(F,Z||Ie[F]),de.type=F,de.texture=Z)}function k(){let F=re[ie];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ci(){try{s.compressedTexImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Ct(){try{s.compressedTexImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function ft(){try{s.texSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function _e(){try{s.texSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Re(){try{s.texStorage2D(...arguments)}catch(F){We("WebGLState:",F)}}function P(){try{s.texStorage3D(...arguments)}catch(F){We("WebGLState:",F)}}function E(){try{s.texImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function H(){try{s.texImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function ae(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function Q(F,Z){u[F]!==Z&&(s.pixelStorei(F,Z),u[F]=Z)}function le(F){q.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function pe(F){te.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),te.copy(F))}function J(F,Z){let Y=c.get(Z);Y===void 0&&(Y=new WeakMap,c.set(Z,Y));let de=Y.get(F);de===void 0&&(de=s.getUniformBlockIndex(Z,F.name),s.uniformBlockBinding(Z,de,de),Y.set(F,de))}function ee(F,Z,Y){let se=c.get(Z).get(F);l[se]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,se,Y),l[se]=Y)}function be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,re={},d={},l={},f=new WeakMap,p=[],b=null,g=!1,m=null,x=null,_=null,y=null,M=null,w=null,v=null,S=new Ge(0,0,0),L=0,R=!1,N=null,O=null,B=null,I=null,X=null,q.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:He,bindFramebuffer:Rt,drawBuffers:Ee,useProgram:at,setBlending:vt,setMaterial:Ot,setFlipSided:li,setCullFace:Mt,setLineWidth:Ei,setPolygonOffset:ge,setScissorTest:Ti,activeTexture:Ai,bindTexture:ii,unbindTexture:k,compressedTexImage2D:ci,compressedTexImage3D:Ct,texImage2D:E,texImage3D:H,pixelStorei:Q,getParameter:ae,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:Re,texStorage3D:P,texSubImage2D:ft,texSubImage3D:_e,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ne,scissor:le,viewport:pe,reset:be}}function d_(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):wr("canvas")}function x(P,E,H){let ae=1,Q=Re(P);if((Q.width>H||Q.height>H)&&(ae=H/Math.max(Q.width,Q.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(ae*Q.width),pe=Math.floor(ae*Q.height);d===void 0&&(d=m(le,pe));let J=E?m(le,pe):d;return J.width=le,J.height=pe,J.getContext("2d").drawImage(P,0,0,le,pe),Ue("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+pe+")."),J}else return"data"in P&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function _(P){return P.generateMipmaps}function y(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,E,H,ae,Q,le=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===s.RED&&(H===s.FLOAT&&(J=s.R32F),H===s.HALF_FLOAT&&(J=s.R16F),H===s.UNSIGNED_BYTE&&(J=s.R8),H===s.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),H===s.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.R8UI),H===s.UNSIGNED_SHORT&&(J=s.R16UI),H===s.UNSIGNED_INT&&(J=s.R32UI),H===s.BYTE&&(J=s.R8I),H===s.SHORT&&(J=s.R16I),H===s.INT&&(J=s.R32I)),E===s.RG&&(H===s.FLOAT&&(J=s.RG32F),H===s.HALF_FLOAT&&(J=s.RG16F),H===s.UNSIGNED_BYTE&&(J=s.RG8),H===s.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),H===s.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RG8UI),H===s.UNSIGNED_SHORT&&(J=s.RG16UI),H===s.UNSIGNED_INT&&(J=s.RG32UI),H===s.BYTE&&(J=s.RG8I),H===s.SHORT&&(J=s.RG16I),H===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGB8UI),H===s.UNSIGNED_SHORT&&(J=s.RGB16UI),H===s.UNSIGNED_INT&&(J=s.RGB32UI),H===s.BYTE&&(J=s.RGB8I),H===s.SHORT&&(J=s.RGB16I),H===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),H===s.UNSIGNED_INT&&(J=s.RGBA32UI),H===s.BYTE&&(J=s.RGBA8I),H===s.SHORT&&(J=s.RGBA16I),H===s.INT&&(J=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),H===s.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),E===s.RGBA){let ee=le?da:st.getTransfer(Q);H===s.FLOAT&&(J=s.RGBA32F),H===s.HALF_FLOAT&&(J=s.RGBA16F),H===s.UNSIGNED_BYTE&&(J=ee===bt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),H===s.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(P,E){let H;return P?E===null||E===hn||E===js?H=s.DEPTH24_STENCIL8:E===ai?H=s.DEPTH32F_STENCIL8:E===Or&&(H=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hn||E===js?H=s.DEPTH_COMPONENT24:E===ai?H=s.DEPTH_COMPONENT32F:E===Or&&(H=s.DEPTH_COMPONENT16),H}function S(P,E){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==qt&&P.minFilter!==dt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function L(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),b.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),b.unregister(E))}function N(P){B(P.target)}function O(P){I(P.target)}function B(P){P.removeEventListener("dispose",N),R(P),j(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",O),R(P),ne(P)}function X(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):B(E))}p.clear(),u.clear()}function j(P){let E=i.get(P);if(E.__webglInit===void 0)return;let H=P.source,ae=f.get(H);if(ae){let Q=ae[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(P),Object.keys(ae).length===0&&f.delete(H)}i.remove(P)}function z(P){let E=i.get(P);s.deleteTexture(E.__webglTexture);let H=P.source,ae=f.get(H);delete ae[E.__cacheKey],a.memory.textures--}function ne(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&B(H),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let le=0;le<E.__webglFramebuffer[Q].length;le++)s.deleteFramebuffer(E.__webglFramebuffer[Q][le]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ae=P.textures;for(let Q=0,le=ae.length;Q<le;Q++){let pe=i.get(ae[Q]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ae[Q])}i.remove(P)}let K=0;function ie(){K=0}function re(){return K}function Pe(P){K=P}function he(){let P=K;return P>=n.maxTextures&&Ue("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),K+=1,P}function q(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function te(P,E){let H=i.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let ae=P.image;if(ae===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(H,P,E);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function me(P,E){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ot(H,P,E);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function Ie(P,E){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Ot(H,P,E);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function ue(P,E){let H=i.get(P);if(P.version>0&&H.__version!==P.version){li(H,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let He={[bn]:s.REPEAT,[Vi]:s.CLAMP_TO_EDGE,[Sr]:s.MIRRORED_REPEAT},Rt={[qt]:s.NEAREST,[cl]:s.NEAREST_MIPMAP_NEAREST,[Xs]:s.NEAREST_MIPMAP_LINEAR,[dt]:s.LINEAR,[Ur]:s.LINEAR_MIPMAP_NEAREST,[At]:s.LINEAR_MIPMAP_LINEAR},Ee={[Hf]:s.NEVER,[Qh]:s.ALWAYS,[Gf]:s.LESS,[Jh]:s.LEQUAL,[Vf]:s.EQUAL,[Zh]:s.GEQUAL,[Wf]:s.GREATER,[qf]:s.NOTEQUAL};function at(P,E){if(E.type===ai&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===dt||E.magFilter===Ur||E.magFilter===Xs||E.magFilter===At||E.minFilter===dt||E.minFilter===Ur||E.minFilter===Xs||E.minFilter===At)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,He[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,He[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,He[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Rt[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Rt[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qt||E.minFilter!==Xs&&E.minFilter!==At||E.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ye(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",N),L(E));let ae=E.source,Q=f.get(ae);Q===void 0&&(Q={},f.set(ae,Q));let le=q(E);if(le!==P.__cacheKey){Q[le]===void 0&&(Q[le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[le].usedTimes++;let pe=Q[P.__cacheKey];pe!==void 0&&(Q[P.__cacheKey].usedTimes--,pe.usedTimes===0&&z(E)),P.__cacheKey=le,P.__webglTexture=Q[le].texture}return H}function qe(P,E,H){return Math.floor(Math.floor(P/H)/E)}function vt(P,E,H,ae){let le=P.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,ae,E.data);else{le.sort((F,Z)=>F.start-Z.start);let pe=0;for(let F=1;F<le.length;F++){let Z=le[pe],Y=le[F],de=Z.start+Z.count,se=qe(Y.start,E.width,4),xe=qe(Z.start,E.width,4);Y.start<=de+1&&se===xe&&qe(Y.start+Y.count-1,E.width,4)===se?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++pe,le[pe]=Y)}le.length=pe+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),be=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let F=0,Z=le.length;F<Z;F++){let Y=le[F],de=Math.floor(Y.start/4),se=Math.ceil(Y.count/4),xe=de%E.width,Le=Math.floor(de/E.width),et=se,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(s.TEXTURE_2D,0,xe,Le,et,ce,H,ae,E.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,be)}}function Ot(P,E,H){let ae=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=s.TEXTURE_3D);let Q=Ye(P,E),le=E.source;t.bindTexture(ae,P.__webglTexture,s.TEXTURE0+H);let pe=i.get(le);if(le.version!==pe.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ce=st.getPrimaries(st.workingColorSpace),Oe=E.colorSpace===wi?null:st.getPrimaries(E.colorSpace),Be=E.colorSpace===wi||ce===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=x(E.image,!1,n.maxTextureSize);ee=Ne(E,ee);let be=r.convert(E.format,E.colorSpace),F=r.convert(E.type),Z=w(E.internalFormat,be,F,E.normalized,E.colorSpace,E.isVideoTexture);at(ae,E);let Y,de=E.mipmaps,se=E.isVideoTexture!==!0,xe=pe.__version===void 0||Q===!0,Le=le.dataReady,et=S(E,ee);if(E.isDepthTexture)Z=v(E.format===rs,E.type),xe&&(se?t.texStorage2D(s.TEXTURE_2D,1,Z,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Z,ee.width,ee.height,0,be,F,null));else if(E.isDataTexture)if(de.length>0){se&&xe&&t.texStorage2D(s.TEXTURE_2D,et,Z,de[0].width,de[0].height);for(let ce=0,Oe=de.length;ce<Oe;ce++)Y=de[ce],se?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Y.width,Y.height,be,F,Y.data):t.texImage2D(s.TEXTURE_2D,ce,Z,Y.width,Y.height,0,be,F,Y.data);E.generateMipmaps=!1}else se?(xe&&t.texStorage2D(s.TEXTURE_2D,et,Z,ee.width,ee.height),Le&&vt(E,ee,be,F)):t.texImage2D(s.TEXTURE_2D,0,Z,ee.width,ee.height,0,be,F,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){se&&xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,Z,de[0].width,de[0].height,ee.depth);for(let ce=0,Oe=de.length;ce<Oe;ce++)if(Y=de[ce],E.format!==oi)if(be!==null)if(se){if(Le)if(E.layerUpdates.size>0){let Be=hu(Y.width,Y.height,E.format,E.type);for(let ye of E.layerUpdates){let lt=Y.data.subarray(ye*Be/Y.data.BYTES_PER_ELEMENT,(ye+1)*Be/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,ye,Y.width,Y.height,1,be,lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,ee.depth,be,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,Z,Y.width,Y.height,ee.depth,0,Y.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,ee.depth,be,F,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,Z,Y.width,Y.height,ee.depth,0,be,F,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{se&&xe&&t.texStorage2D(s.TEXTURE_2D,et,Z,de[0].width,de[0].height);for(let ce=0,Oe=de.length;ce<Oe;ce++)Y=de[ce],E.format!==oi?be!==null?se?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,Y.width,Y.height,be,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,Z,Y.width,Y.height,0,Y.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Y.width,Y.height,be,F,Y.data):t.texImage2D(s.TEXTURE_2D,ce,Z,Y.width,Y.height,0,be,F,Y.data)}else if(E.isDataArrayTexture)if(se){if(xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,Z,ee.width,ee.height,ee.depth),Le)if(E.layerUpdates.size>0){let ce=hu(ee.width,ee.height,E.format,E.type);for(let Oe of E.layerUpdates){let Be=ee.data.subarray(Oe*ce/ee.data.BYTES_PER_ELEMENT,(Oe+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Oe,ee.width,ee.height,1,be,F,Be)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,be,F,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,ee.width,ee.height,ee.depth,0,be,F,ee.data);else if(E.isData3DTexture)se?(xe&&t.texStorage3D(s.TEXTURE_3D,et,Z,ee.width,ee.height,ee.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,be,F,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Z,ee.width,ee.height,ee.depth,0,be,F,ee.data);else if(E.isFramebufferTexture){if(xe)if(se)t.texStorage2D(s.TEXTURE_2D,et,Z,ee.width,ee.height);else{let ce=ee.width,Oe=ee.height;for(let Be=0;Be<et;Be++)t.texImage2D(s.TEXTURE_2D,Be,Z,ce,Oe,0,be,F,null),ce>>=1,Oe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let ce=s.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),u.add(E),ce.onpaint=Oe=>{let Be=Oe.changedElements;for(let ye of u)Be.includes(ye.image)&&(ye.needsUpdate=!0)},ce.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ee);else{let Be=s.RGBA,ye=s.RGBA,lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Be,ye,lt,ee)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(se&&xe){let ce=Re(de[0]);t.texStorage2D(s.TEXTURE_2D,et,Z,ce.width,ce.height)}for(let ce=0,Oe=de.length;ce<Oe;ce++)Y=de[ce],se?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,be,F,Y):t.texImage2D(s.TEXTURE_2D,ce,Z,be,F,Y);E.generateMipmaps=!1}else if(se){if(xe){let ce=Re(ee);t.texStorage2D(s.TEXTURE_2D,et,Z,ce.width,ce.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,F,ee)}else t.texImage2D(s.TEXTURE_2D,0,Z,be,F,ee);_(E)&&E.mipmapsAutoUpdate===!0&&y(ae),pe.__version=le.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function li(P,E,H){if(E.image.length!==6)return;let ae=Ye(P,E),Q=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let le=i.get(Q);if(Q.version!==le.__version||ae===!0){t.activeTexture(s.TEXTURE0+H);let pe=st.getPrimaries(st.workingColorSpace),J=E.colorSpace===wi?null:st.getPrimaries(E.colorSpace),ee=E.colorSpace===wi||pe===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let be=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,Z=[];for(let ye=0;ye<6;ye++)!be&&!F?Z[ye]=x(E.image[ye],!0,n.maxCubemapSize):Z[ye]=F?E.image[ye].image:E.image[ye],Z[ye]=Ne(E,Z[ye]);let Y=Z[0],de=r.convert(E.format,E.colorSpace),se=r.convert(E.type),xe=w(E.internalFormat,de,se,E.normalized,E.colorSpace),Le=E.isVideoTexture!==!0,et=le.__version===void 0||ae===!0,ce=Q.dataReady,Oe=S(E,Y);at(s.TEXTURE_CUBE_MAP,E);let Be;if(E.isDepthTexture){if(xe=v(E.format===rs,E.type),et)if(Le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,xe,Y.width,Y.height);else for(let ye=0;ye<6;ye++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,Y.width,Y.height,0,de,se,null)}else if(be){Le&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,xe,Y.width,Y.height);for(let ye=0;ye<6;ye++){Be=Z[ye].mipmaps;for(let lt=0;lt<Be.length;lt++){let kt=Be[lt];E.format!==oi?de!==null?Le?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,0,0,kt.width,kt.height,de,kt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,xe,kt.width,kt.height,0,kt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,0,0,kt.width,kt.height,de,se,kt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt,xe,kt.width,kt.height,0,de,se,kt.data)}}}else{if(Be=E.mipmaps,Le&&et){Be.length>0&&Oe++;let ye=Re(Z[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(F){Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Z[ye].width,Z[ye].height,de,se,Z[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,Z[ye].width,Z[ye].height,0,de,se,Z[ye].data);for(let lt=0;lt<Be.length;lt++){let pn=Be[lt].image[ye].image;Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,0,0,pn.width,pn.height,de,se,pn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,xe,pn.width,pn.height,0,de,se,pn.data)}}else{Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,se,Z[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,de,se,Z[ye]);for(let lt=0;lt<Be.length;lt++){let kt=Be[lt];Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,0,0,de,se,kt.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,lt+1,xe,de,se,kt.image[ye])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),le.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Mt(P,E,H,ae,Q,le){let pe=r.convert(H.format,H.colorSpace),J=r.convert(H.type),ee=w(H.internalFormat,pe,J,H.normalized,H.colorSpace),be=i.get(E),F=i.get(H);if(F.__renderTarget=E,!be.__hasExternalTextures){let Z=Math.max(1,E.width>>le),Y=Math.max(1,E.height>>le);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,ee,Z,Y,E.depth,0,pe,J,null):t.texImage2D(Q,le,ee,Z,Y,0,pe,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),_e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,Q,F.__webglTexture,0,ft(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,Q,F.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ei(P,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let ae=E.depthTexture,Q=ae&&ae.isDepthTexture?ae.type:null,le=v(E.stencilBuffer,Q),pe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(E),le,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(E),le,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,le,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,P)}else{let ae=E.textures;for(let Q=0;Q<ae.length;Q++){let le=ae[Q],pe=r.convert(le.format,le.colorSpace),J=r.convert(le.type),ee=w(le.internalFormat,pe,J,le.normalized,le.colorSpace);_e(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(E),ee,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(E),ee,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ee,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(P,E,H){let ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(E.depthTexture);Q.__renderTarget=E;let le=ae?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),ae?ue(E.depthTexture,0):te(E.depthTexture,0);let pe=Q.__webglTexture,J=ft(E),ee=ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,be=E.depthTexture.format===rs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===jn)_e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,ee,pe,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,be,ee,pe,0);else if(E.depthTexture.format===rs)_e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,ee,pe,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,be,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ti(P){let E=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",Q)};ae.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=ae}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)ge(E.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?ge(E.__webglFramebuffer[0],P,0):ge(E.__webglFramebuffer,P,0);else if(H){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=s.createRenderbuffer(),Ei(E.__webglDepthbuffer[ae],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,le)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ei(E.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ai(P,E,H){let ae=i.get(P);E!==void 0&&Mt(ae.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ti(P)}function ii(P){let E=P.texture,H=i.get(P),ae=i.get(E);P.addEventListener("dispose",O),L(P);let Q=P.textures,le=P.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=E.version,a.memory.textures++),le){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let ee=0;ee<E.mipmaps.length;ee++)H.__webglFramebuffer[J][ee]=s.createFramebuffer()}else H.__webglFramebuffer[J]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)H.__webglFramebuffer[J]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(pe)for(let J=0,ee=Q.length;J<ee;J++){let be=i.get(Q[J]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&_e(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let ee=Q[J];H.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let be=r.convert(ee.format,ee.colorSpace),F=r.convert(ee.type),Z=w(ee.internalFormat,be,F,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),Y=ft(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,Z,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,H.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ei(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),at(s.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Mt(H.__webglFramebuffer[J][ee],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Mt(H.__webglFramebuffer[J],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);_(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,ee=Q.length;J<ee;J++){let be=Q[J],F=i.get(be),Z=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,F.__webglTexture),at(Z,be),Mt(H.__webglFramebuffer,P,be,s.COLOR_ATTACHMENT0+J,Z,0),_(be)&&y(Z)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),at(J,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Mt(H.__webglFramebuffer[ee],P,E,s.COLOR_ATTACHMENT0,J,ee);else Mt(H.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,J,0);_(E)?y(J):E.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ti(P)}function k(P){let E=P.textures;for(let H=0,ae=E.length;H<ae;H++){let Q=E[H];if(_(Q)&&Q.mipmapsAutoUpdate===!0){let le=M(P),pe=i.get(Q).__webglTexture;t.bindTexture(le,pe),y(le),t.unbindTexture()}}}let ci=[];function Ct(P){if(P.samples>0){if(_e(P)===!1){let E=P.textures,H=P.width,ae=P.height,Q=s.COLOR_BUFFER_BIT,le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=i.get(P),J=E.length>1;if(J)for(let be=0;be<E.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let be=0;be<E.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);let F=i.get(E[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,H,ae,0,0,H,ae,Q,s.NEAREST),l===!0&&(ci.length=0,ci.push(s.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ci.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ci))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<E.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);let F=i.get(E[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ft(P){return Math.min(n.maxSamples,P.samples)}function _e(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pt(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ne(P,E){let H=P.colorSpace,ae=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==_i&&H!==wi&&(st.getTransfer(H)===bt?(ae!==oi||Q!==zt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",H)),E}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=Pe,this.setTexture2D=te,this.setTexture2DArray=me,this.setTexture3D=Ie,this.setTextureCube=ue,this.rebindTextures=Ai,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Ti,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_e,this.dispose=X}function f_(s,e){function t(i,n=wi){let r,a=st.getTransfer(n);if(i===zt)return s.UNSIGNED_BYTE;if(i===ul)return s.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return s.BYTE;if(i===qh)return s.SHORT;if(i===Or)return s.UNSIGNED_SHORT;if(i===hl)return s.INT;if(i===hn)return s.UNSIGNED_INT;if(i===ai)return s.FLOAT;if(i===Oi)return s.HALF_FLOAT;if(i===$h)return s.ALPHA;if(i===Kh)return s.RGB;if(i===oi)return s.RGBA;if(i===jn)return s.DEPTH_COMPONENT;if(i===rs)return s.DEPTH_STENCIL;if(i===Tn)return s.RED;if(i===fl)return s.RED_INTEGER;if(i===Yi)return s.RG;if(i===pl)return s.RG_INTEGER;if(i===ml)return s.RGBA_INTEGER;if(i===ka||i===Ba||i===za||i===Ha)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===bl||i===xl||i===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===yl||i===Ml||i===Sl||i===wl||i===Ga||i===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===yl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sl)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ga)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Il||i===Dl||i===Fl||i===Nl||i===Ul||i===Ol||i===kl||i===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===Hl||i===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Wl||i===Va||i===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vt({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends rn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new vu,m={},x=t.getContextAttributes(),_=null,y=null,M=[],w=[],v=new Ae,S=null,L=null,R=new Wt;R.viewport=new Ze;let N=new Wt;N.viewport=new Ze;let O=[R,N],B=new al,I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=M[q];return te===void 0&&(te=new Rr,M[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=M[q];return te===void 0&&(te=new Rr,M[q]=te),te.getGripSpace()},this.getHand=function(q){let te=M[q];return te===void 0&&(te=new Rr,M[q]=te),te.getHandSpace()};function j(q){let te=w.indexOf(q.inputSource);if(te===-1)return;let me=M[te];me!==void 0&&(me.update(q.inputSource,q.frame,c||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",ne);for(let q=0;q<M.length;q++){let te=w[q];te!==null&&(w[q]=null,M[q].disconnect(te))}I=null,X=null,g.reset();for(let q in m)delete m[q];if(e.setRenderTarget(_),f=null,d=null,u=null,n=null,y=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),L!==null){let q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(_=e.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",z),n.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,ue=null;x.depth&&(ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=x.stencil?rs:jn,Ie=x.stencil?js:hn);let He={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Fi(d.textureWidth,d.textureHeight,{format:oi,type:zt,depthTexture:new Jn(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,me),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Fi(f.framebufferWidth,f.framebufferHeight,{format:oi,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),he.setContext(n),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(q){for(let te=0;te<q.removed.length;te++){let me=q.removed[te],Ie=w.indexOf(me);Ie>=0&&(w[Ie]=null,M[Ie].disconnect(me))}for(let te=0;te<q.added.length;te++){let me=q.added[te],Ie=w.indexOf(me);if(Ie===-1){for(let He=0;He<M.length;He++)if(He>=w.length){w.push(me),Ie=He;break}else if(w[He]===null){w[He]=me,Ie=He;break}if(Ie===-1)break}let ue=M[Ie];ue&&ue.connect(me)}}function K(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let te=q.near,me=q.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(me=g.depthFar)),B.near=N.near=R.near=te,B.far=N.far=R.far=me,(I!==B.near||X!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,X=B.far),B.layers.mask=q.layers.mask|6,R.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;let Ie=q.parent,ue=B.cameras;K(B,Ie);for(let He=0;He<ue.length;He++)K(ue[He],Ie);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),ie(q,B,Ie)};function ie(q,te,me){me===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ds*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(q){return m[q]};let re=null;function Pe(q,te){if(h=te.getViewerPose(c||a),p=te,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ie=!1;me.length!==B.cameras.length&&(B.cameras.length=0,Ie=!0);for(let Ee=0;Ee<me.length;Ee++){let at=me[Ee],Ye=null;if(f!==null)Ye=f.getViewport(at);else{let vt=u.getViewSubImage(d,at);Ye=vt.viewport,Ee===0&&(e.setRenderTargetTextures(y,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(y))}let qe=O[Ee];qe===void 0&&(qe=new Wt,qe.layers.enable(Ee),qe.viewport=new Ze,O[Ee]=qe),qe.matrix.fromArray(at.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(at.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ee===0&&(B.matrix.copy(qe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ie===!0&&B.cameras.push(qe)}let ue=n.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let Ee=u.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,n.renderState)}if(ue&&ue.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let Ee=0;Ee<me.length;Ee++){let at=me[Ee].camera;if(at){let Ye=m[at];Ye||(Ye=new ya,m[at]=Ye);let qe=u.getCameraImage(at);Ye.sourceTexture=qe}}}}for(let me=0;me<M.length;me++){let Ie=w[me],ue=M[me];Ie!==null&&ue!==void 0&&ue.update(Ie,te,c||a)}re&&re(q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let he=new yp;he.setAnimationLoop(Pe),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}},g_=new Fe,Lp=new je;Lp.set(-1,0,0,0,1,0,0,0,1);function b_(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ou(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$t&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$t&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function x_(s,e,t,i){let n={},r={};function a(x,_){let y=_.program;i.uniformBlockBinding(x,y,n[x.id])}function o(x,_){let y=n[x.id];y===void 0&&(p(x),y=l(x),n[x.id]=y,x.addEventListener("dispose",g));let M=_.program;i.updateUBOMapping(x,M);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let _=s.createBuffer(),y=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,M),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(x){let _=n[x.id],y=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,v=y.length;w<v;w++){let S=y[w];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],w,L,M);else h(S,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,_,y,M){if(d(x,_,y,M)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let R=v[L],N=b(R,!0);u(R,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,x.__data)}}function u(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function d(x,_,y,M){let w=x.value,v=_+"_"+y;if(Array.isArray(w)){M[v]===void 0&&(M[v]=[]);let S=M[v],L=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(L=!0);return L}return f(w,M,v)}function f(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{let M=_[y];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function p(x){let _=x.uniforms,y=0,M=16;for(let v=0,S=_.length;v<S;v++){let L=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,N=L.length;R<N;R++){let O=L[R],B=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(_[v])||Array.isArray(O.value),X=y;for(let z=0,ne=B.length;z<ne;z++){let K=B[z],ie=b(K,I),re=y%M,Pe=re%ie.boundary,he=re+Pe;y+=Pe,he!==0&&M-he<ie.storage&&(y+=M-he),z===0&&(X=y),y+=ie.storage}let j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((y-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let w=y%M;return w>0&&(y+=M-w),x.__size=y,x.__cache={},this}function b(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let _=x.target;_.removeEventListener("dispose",g),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:m}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function __(){return Rn===null&&(Rn=new ri(v_,16,16,Yi,Oi),Rn.name="DFG_LUT",Rn.minFilter=dt,Rn.magFilter=dt,Rn.wrapS=Vi,Rn.wrapT=Vi,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var Zl=class{constructor(e={}){let{canvas:t=Xf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=zt}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=f,g=new Set([ml,pl,fl]),m=new Set([zt,hn,Or,js,ul,dl]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,w=null,v=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,B=null,I=null,X=null;this._outputColorSpace=gt;let j=0,z=0,ne=null,K=-1,ie=null,re=new Ze,Pe=new Ze,he=null,q=new Ge(0),te=0,me=t.width,Ie=t.height,ue=1,He=null,Rt=null,Ee=new Ze(0,0,me,Ie),at=new Ze(0,0,me,Ie),Ye=!1,qe=new qi,vt=new jo,Ot=!1,li=!1,Mt=new Fe,Ei=new C,ge=new Ze,Ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ai=!1;function ii(){return ne===null?ue:1}let k=i;function ci(T,U){return t.getContext(T,U)}let Ct,ft,_e,Pt,Ne,Re,P,E,H,ae,Q,le,pe,J,ee,be,F,Z,Y,de,se,xe,Le;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),k===null){let U="webgl2";if(k=ci(U,T),k===null)throw ci(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(T){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),We("WebGLRenderer: "+T.message),T}function et(){Ct=new Lx(k),Ct.init(),se=new f_(k,Ct),ft=new _x(k,Ct,e,se),_e=new u_(k,Ct),ft.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),B=k.createFramebuffer(),I=k.createFramebuffer(),X=k.createFramebuffer(),Pt=new Fx(k),Ne=new Jv,Re=new d_(k,Ct,_e,Ne,ft,se,Pt),P=new Px(R),E=new Ug(k),xe=new xx(k,E),H=new Ix(k,E,Pt,xe),ae=new Ux(k,H,E,xe,Pt),Z=new Nx(k,ft,Re),ee=new yx(Ne),Q=new Yv(R,P,Ct,ft,xe,ee),le=new b_(R,Ne),pe=new Qv,J=new r_(Ct),F=new bx(R,P,_e,ae,p,l),be=new h_(R,ae,ft),Le=new x_(k,Pt,ft,_e),Y=new vx(k,Ct,Pt),de=new Dx(k,Ct,Pt),Pt.programs=Q.programs,R.capabilities=ft,R.extensions=Ct,R.properties=Ne,R.renderLists=pe,R.shadowMap=be,R.state=_e,R.info=Pt}b!==zt&&(L=new kx(b,t.width,t.height,o,n,r));let ce=new _u(R,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(T){T!==void 0&&(ue=T,this.setSize(me,Ie,!1))},this.getSize=function(T){return T.set(me,Ie)},this.setSize=function(T,U,$=!0){if(ce.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}me=T,Ie=U,t.width=Math.floor(T*ue),t.height=Math.floor(U*ue),$===!0&&(t.style.width=T+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(me*ue,Ie*ue).floor()},this.setDrawingBufferSize=function(T,U,$){me=T,Ie=U,ue=$,t.width=Math.floor(T*$),t.height=Math.floor(U*$),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(b===zt){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(re)},this.getViewport=function(T){return T.copy(Ee)},this.setViewport=function(T,U,$,V){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,U,$,V),_e.viewport(re.copy(Ee).multiplyScalar(ii()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,U,$,V){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,U,$,V),_e.scissor(Pe.copy(at).multiplyScalar(ii()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){_e.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){He=T},this.setTransparentSort=function(T){Rt=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let V=0;if(T){let W=!1;if(ne!==null){let ve=ne.texture.format;W=g.has(ve)}if(W){let ve=ne.texture.type,Ce=m.has(ve),fe=F.getClearColor(),Se=F.getClearAlpha(),De=fe.r,Xe=fe.g,A=fe.b;Ce?(x[0]=De,x[1]=Xe,x[2]=A,x[3]=Se,k.clearBufferuiv(k.COLOR,0,x)):(_[0]=De,_[1]=Xe,_[2]=A,_[3]=Se,k.clearBufferiv(k.COLOR,0,_))}else V|=k.COLOR_BUFFER_BIT}U&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),F.dispose(),pe.dispose(),J.dispose(),Re.dispose(),Ne.dispose(),P.dispose(),ae.dispose(),H.dispose(),xe.dispose(),Le.dispose(),Q.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Dn),ce.removeEventListener("sessionend",Fn),Nn.stop()};function Oe(T){T.preventDefault(),fa("WebGLRenderer: Context Lost."),N=!0}function Be(){fa("WebGLRenderer: Context Restored."),N=!1;let T=Pt.autoReset,U=be.enabled,$=be.autoUpdate,V=be.needsUpdate,W=be.type;et(),Pt.autoReset=T,be.enabled=U,be.autoUpdate=$,be.needsUpdate=V,be.type=W}function ye(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){let U=T.target;U.removeEventListener("dispose",lt),kt(U)}function kt(T){pn(T),Ne.remove(T)}function pn(T){let U=Ne.get(T).programs;U!==void 0&&(U.forEach(function($){Q.releaseProgram($)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,V,W,ve){U===null&&(U=Ti);let Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,fe=It(T,U,$,V,W);_e.setMaterial(V,Ce);let Se=$.index,De=1;if(V.wireframe===!0){if(Se=H.getWireframeAttribute($),Se===void 0)return;De=2}let Xe=$.drawRange,A=$.attributes.position,D=Xe.start*De,G=(Xe.start+Xe.count)*De;ve!==null&&(D=Math.max(D,ve.start*De),G=Math.min(G,(ve.start+ve.count)*De)),Se!==null?(D=Math.max(D,0),G=Math.min(G,Se.count)):A!=null&&(D=Math.max(D,0),G=Math.min(G,A.count));let oe=G-D;if(oe<0||oe===1/0)return;xe.setup(W,V,fe,$,Se);let we,ke=Y;if(Se!==null&&(we=E.get(Se),ke=de,ke.setIndex(we)),W.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*ii()),ke.setMode(k.LINES)):ke.setMode(k.TRIANGLES);else if(W.isLine){let tt=V.linewidth;tt===void 0&&(tt=1),_e.setLineWidth(tt*ii()),W.isLineSegments?ke.setMode(k.LINES):W.isLineLoop?ke.setMode(k.LINE_LOOP):ke.setMode(k.LINE_STRIP)}else W.isPoints?ke.setMode(k.POINTS):W.isSprite&&ke.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))ke.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let tt=W._multiDrawStarts,Me=W._multiDrawCounts,_t=W._multiDrawCount,Je=Se?E.get(Se).bytesPerElement:1,Dt=Ne.get(V).currentProgram.getUniforms();for(let yt=0;yt<_t;yt++)Dt.setValue(k,"_gl_DrawID",yt),ke.render(tt[yt]/Je,Me[yt])}else if(W.isInstancedMesh)ke.renderInstances(D,oe,W.count);else if($.isInstancedBufferGeometry){let tt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Me=Math.min($.instanceCount,tt);ke.renderInstances(D,oe,Me)}else ke.render(D,oe)};function ni(T,U,$,V){O!==null&&T.isNodeMaterial&&O.setObject(V,T),Ot===!0&&ee.setState(T,$,!1),T.transparent===!0&&T.side===Bt&&T.forceSinglePass===!1?(T.side=$t,T.needsUpdate=!0,On(T,U,V),T.side=En,T.needsUpdate=!0,On(T,U,V),T.side=Bt):On(T,U,V)}this.compile=function(T,U,$=null){$===null&&($=T),O!==null&&O.renderStart(T,U,$),w=J.get($),w.init(U),S.push(w),$.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),li=this.localClippingEnabled,Ot=ee.init(this.clippingPlanes,li),Ot===!0&&ee.setGlobalState(this.clippingPlanes,U),O!==null&&be.render(w.state.shadowsArray,$,U);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let fe=ve[Ce];ni(fe,$,U,W),V.add(fe)}else ni(ve,$,U,W),V.add(ve)}),w=S.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(T,U,$=null){let V=this.compile(T,U,$);return new Promise(W=>{function ve(){if(V.forEach(function(Ce){let Se=Ne.get(Ce).currentProgram;(Se===void 0||Se.isReady())&&V.delete(Ce)}),V.size===0){W(T);return}setTimeout(ve,10)}Ct.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let In=null;function so(T){In&&In(T)}function Dn(){Nn.stop()}function Fn(){Nn.start()}let Nn=new yp;Nn.setAnimationLoop(so),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(T){In=T,ce.setAnimationLoop(T),T===null?Nn.stop():Nn.start()},ce.addEventListener("sessionstart",Dn),ce.addEventListener("sessionend",Fn),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(T,U);let $=ce.enabled===!0&&ce.isPresenting===!0,V=L!==null&&(ne===null||$)&&L.begin(R,ne);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,ne),w=J.get(T,S.length),w.init(U),w.state.textureUnits=Re.getTextureUnits(),S.push(w),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?vt.setFromArrayCamera(U):qe.setFromProjectionMatrix(Mt,Wi,U.reversedDepth),li=this.localClippingEnabled,Ot=ee.init(this.clippingPlanes,li),M=pe.get(T,v.length),M.init(),v.push(M),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&tr(Ce,U,-1/0,R.sortObjects)}tr(T,U,0,R.sortObjects),M.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(He,Rt),Ai=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ai&&F.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&ee.beginShadows();let W=w.state.shadowsArray;if(be.render(W,T,U),Ot===!0&&ee.endShadows(),(V&&L.hasRenderPass())===!1){let Ce=M.opaque,fe=M.transmissive;if(w.setupLights(),U.isArrayCamera){let Se=U.cameras;if(fe.length>0)for(let De=0,Xe=Se.length;De<Xe;De++){let A=Se[De];en(Ce,fe,T,A)}Ai&&F.render(T);for(let De=0,Xe=Se.length;De<Xe;De++){let A=Se[De];cs(M,T,A,A.viewport)}}else fe.length>0&&en(Ce,fe,T,U),Ai&&F.render(T),cs(M,T,U)}ne!==null&&z===0&&(Re.updateMultisampleRenderTarget(ne),Re.updateRenderTargetMipmap(ne)),V&&L.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),xe.resetDefaultState(),K=-1,ie=null,S.pop(),S.length>0?(w=S[S.length-1],Re.setTextureUnits(w.state.textureUnits),Ot===!0&&ee.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,O!==null&&O.renderEnd()};function tr(T,U,$,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ce=U.isArrayCamera?vt:qe;if(!T.frustumCulled||T.intersectsFrustum(Ce)){V&&ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let fe=ae.update(T),Se=T.material;Se.visible&&M.push(T,fe,Se,$,ge.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ce=U.isArrayCamera?vt:qe;if(!T.frustumCulled||T.intersectsFrustum(Ce)){let fe=ae.update(T),Se=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ge.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ge.copy(fe.boundingSphere.center)),ge.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(Se)){let De=fe.groups;for(let Xe=0,A=De.length;Xe<A;Xe++){let D=De[Xe],G=Se[D.materialIndex];G&&G.visible&&M.push(T,fe,G,$,ge.z,D,U)}}else Se.visible&&M.push(T,fe,Se,$,ge.z,null,U)}}}let ve=T.children;for(let Ce=0,fe=ve.length;Ce<fe;Ce++)tr(ve[Ce],U,$,V)}function cs(T,U,$,V){let{opaque:W,transmissive:ve,transparent:Ce}=T;w.setupLightsView($),Ot===!0&&ee.setGlobalState(R.clippingPlanes,$),V&&_e.viewport(re.copy(V)),W.length>0&&gi(W,U,$),ve.length>0&&gi(ve,U,$),Ce.length>0&&gi(Ce,U,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function en(T,U,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let D=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Fi(1,1,{generateMipmaps:!0,type:D?Oi:zt,minFilter:At,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ve=w.state.transmissionRenderTarget[V.id],Ce=V.viewport||re;ve.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),Se=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(q),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),Ai&&F.render($);let Xe=R.toneMapping;R.toneMapping=Ki;let A=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Ot===!0&&ee.setGlobalState(R.clippingPlanes,V),gi(T,$,V),Re.updateMultisampleRenderTarget(ve),Re.updateRenderTargetMipmap(ve),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let D=!1;for(let G=0,oe=U.length;G<oe;G++){let we=U[G],{object:ke,geometry:tt,material:Me,group:_t}=we;if(Me.side===Bt&&ke.layers.test(V.layers)){let Je=Me.side;Me.side=$t,Me.needsUpdate=!0,Hi(ke,$,V,tt,Me,_t),Me.side=Je,Me.needsUpdate=!0,D=!0}}D===!0&&(Re.updateMultisampleRenderTarget(ve),Re.updateRenderTargetMipmap(ve))}R.setRenderTarget(fe,Se,De),R.setClearColor(q,te),A!==void 0&&(V.viewport=A),R.toneMapping=Xe}function gi(T,U,$){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ve=T.length;W<ve;W++){let Ce=T[W],{object:fe,geometry:Se,group:De}=Ce,Xe=Ce.material;Xe.allowOverride===!0&&V!==null&&(Xe=V),fe.layers.test($.layers)&&Hi(fe,U,$,Se,Xe,De)}}function Hi(T,U,$,V,W,ve){O!==null&&W.isNodeMaterial&&O.setObject(T,W),T.onBeforeRender(R,U,$,V,W,ve),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,U,$,V,T,ve),W.transparent===!0&&W.side===Bt&&W.forceSinglePass===!1?(W.side=$t,W.needsUpdate=!0,R.renderBufferDirect($,U,V,W,T,ve),W.side=En,W.needsUpdate=!0,R.renderBufferDirect($,U,V,W,T,ve),W.side=Bt):R.renderBufferDirect($,U,V,W,T,ve),T.onAfterRender(R,U,$,V,W,ve)}function Un(T){let U=0;for(let $ of T)$.texture!==null&&U++;return U}function On(T,U,$){U.isScene!==!0&&(U=Ti);let V=Ne.get(T),W=w.state.lights,ve=w.state.shadowsArray,Ce=W.state.version,fe=Q.getParameters(T,W.state,ve,U,$,w.state.lightProbeGridArray),Se=Q.getProgramCacheKey(fe),De=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Xe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=P.get(T.envMap||V.environment,Xe),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",lt),De=new Map,V.programs=De,V.programVariants=new Map);let A=De.get(Se);if(A!==void 0){if(V.currentProgram===A&&V.lightsStateVersion===Ce)return Jr(T,fe),A}else fe.uniforms=Q.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,$,fe),T.onBeforeCompile(fe,R),A=Q.acquireProgram(fe,Se),De.set(Se,A),V.uniforms=fe.uniforms;let D=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(D.clippingPlanes=ee.uniform),Jr(T,fe),V.needsLights=hs(T),V.lightsStateVersion=Ce,V.needsLights&&(D.ambientLightColor.value=W.state.ambient,D.lightProbe.value=W.state.probe,D.sunLights.value=W.state.sun,D.sunLightShadows.value=W.state.sunShadow,D.directionalLights.value=W.state.directional,D.directionalLightShadows.value=W.state.directionalShadow,D.spotLights.value=W.state.spot,D.spotLightShadows.value=W.state.spotShadow,D.rectAreaLights.value=W.state.rectArea,D.ltc_1.value=W.state.rectAreaLTC1,D.ltc_2.value=W.state.rectAreaLTC2,D.pointLights.value=W.state.point,D.pointLightShadows.value=W.state.pointShadow,D.hemisphereLights.value=W.state.hemi,D.sunShadowMatrix.value=W.state.sunShadowMatrix,D.sunShadowCascade.value=W.state.sunShadowCascade,D.directionalShadowMatrix.value=W.state.directionalShadowMatrix,D.spotLightMatrix.value=W.state.spotLightMatrix,D.spotLightMap.value=W.state.spotLightMap,D.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Un(w.state.lightProbeGridArray),V.currentProgram=A,V.uniformsList=null,A}function ro(T,U,$,V,W){let ve=Ne.get(T),Ce=ve.currentProgram.id+","+V+","+W,fe=ve.programVariants.get(Ce);return fe===void 0?(fe=On(T,U,$),ve.programVariants.set(Ce,fe)):(ve.currentProgram=fe,ve.uniformsList=null,ve.outputColorSpace=V,ve.toneMapping=W),fe}function Yr(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=zr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Jr(T,U){let $=Ne.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function It(T,U,$,V,W){U.isScene!==!0&&(U=Ti),Re.resetTextureUnits();let ve=U.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,fe=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:st.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=P.get(V.envMap||Ce,Se),Xe=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,A=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),D=!!$.morphAttributes.position,G=!!$.morphAttributes.normal,oe=!!$.morphAttributes.color,we=Ki;V.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(we=R.toneMapping);let ke=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,tt=ke!==void 0?ke.length:0,Me=Ne.get(V),_t=w.state.lights;if(Ot===!0&&(li===!0||T!==ie)){let mt=T===ie&&V.id===K;ee.setState(V,T,mt)}let Je=!1,Dt=!1;V.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==_t.state.version||W.isBatchedMesh&&Me.batching===!1||!W.isBatchedMesh&&Me.batching===!0||W.isBatchedMesh&&Me.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Me.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Me.instancing===!1||!W.isInstancedMesh&&Me.instancing===!0||W.isSkinnedMesh&&Me.skinning===!1||!W.isSkinnedMesh&&Me.skinning===!0||W.isInstancedMesh&&Me.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Me.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Me.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Me.instancingMorph===!1&&W.morphTexture!==null||Me.envMap!==De||V.fog===!0&&Me.fog!==ve||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ee.numPlanes||Me.numIntersection!==ee.numIntersection)||Me.vertexAlphas!==Xe||Me.vertexTangents!==A||Me.morphTargets!==D||Me.morphNormals!==G||Me.morphColors!==oe||Me.morphTargetsCount!==tt||Me.numLightProbeGrids!==Un(w.state.lightProbeGridArray)?Je=!0:(Me.outputColorSpace!==fe||Me.toneMapping!==we)&&(Dt=!0):(Je=!0,Me.__version=V.version);let yt=Me.currentProgram;(Je===!0||Dt===!0)&&(yt=Dt===!0?ro(V,U,W,fe,we):On(V,U,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,yt,Me));let ct=!1,Gt=!1,si=!1,$e=yt.getUniforms(),Lt=Me.uniforms;if(_e.useProgram(yt.program)&&(ct=!0,Gt=!0,si=!0),V.id!==K&&(K=V.id,Gt=!0),ct||ie!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),$e.setValue(k,"projectionMatrix",T.projectionMatrix),$e.setValue(k,"viewMatrix",T.matrixWorldInverse);let Ft=$e.map.cameraPosition;Ft!==void 0&&Ft.setValue(k,Ei.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&$e.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&$e.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),ie!==T&&(ie=T,Gt=!0,si=!0)}if(Me.needsLights&&(_t.state.sunShadowMap.length>0&&$e.setValue(k,"sunShadowMap",_t.state.sunShadowMap,Re),_t.state.directionalShadowMap.length>0&&$e.setValue(k,"directionalShadowMap",_t.state.directionalShadowMap,Re),_t.state.spotShadowMap.length>0&&$e.setValue(k,"spotShadowMap",_t.state.spotShadowMap,Re),_t.state.pointShadowMap.length>0&&$e.setValue(k,"pointShadowMap",_t.state.pointShadowMap,Re)),W.isSkinnedMesh){$e.setOptional(k,W,"bindMatrix"),$e.setOptional(k,W,"bindMatrixInverse");let mt=W.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),$e.setValue(k,"boneTexture",mt.boneTexture,Re))}W.isBatchedMesh&&($e.setOptional(k,W,"batchingTexture"),$e.setValue(k,"batchingTexture",W._matricesTexture,Re),$e.setOptional(k,W,"batchingIdTexture"),$e.setValue(k,"batchingIdTexture",W._indirectTexture,Re),$e.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&$e.setValue(k,"batchingColorTexture",W._colorsTexture,Re));let ei=$.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&Z.update(W,$,yt),(Gt||Me.receiveShadow!==W.receiveShadow)&&(Me.receiveShadow=W.receiveShadow,$e.setValue(k,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Lt.envMapIntensity.value=U.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=__()),Gt){if($e.setValue(k,"toneMappingExposure",R.toneMappingExposure),Me.needsLights&&bi(Lt,si),ve&&V.fog===!0&&le.refreshFogUniforms(Lt,ve),le.refreshMaterialUniforms(Lt,V,ue,Ie,w.state.transmissionRenderTarget[T.id]),Me.needsLights&&Me.numLightProbeGrids>0){let mt=y,Ft=0;for(let Li of w.state.lightProbeGridArray)Li.texture!==null&&(mt.textures[Ft]=Li.texture,mt.min[Ft]=Li.boundingBox.min,mt.max[Ft]=Li.boundingBox.max,mt.resolution[Ft]=Li.resolution,Ft++);for(let Li in mt)mt[Li].length=Ft;Lt.probesSH.value=mt.textures,Lt.probesMin.value=mt.min,Lt.probesMax.value=mt.max,Lt.probesResolution.value=mt.resolution}zr.upload(k,Yr(Me),Lt,Re)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(zr.upload(k,Yr(Me),Lt,Re),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&$e.setValue(k,"center",W.center),$e.setValue(k,"modelViewMatrix",W.modelViewMatrix),$e.setValue(k,"normalMatrix",W.normalMatrix),$e.setValue(k,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let mt=V.uniformsGroups;for(let Ft=0,Li=mt.length;Ft<Li;Ft++){let ir=mt[Ft];Le.update(ir,yt),Le.bind(ir,yt)}}return yt}function bi(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function hs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(T,U,$){let V=Ne.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=U,Ne.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let $=Ne.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){ne=T,j=U,z=$;let V=null,W=!1,ve=!1;if(T){let fe=Ne.get(T);if(fe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(k.FRAMEBUFFER,fe.__webglFramebuffer),re.copy(T.viewport),Pe.copy(T.scissor),he=T.scissorTest,_e.viewport(re),_e.scissor(Pe),_e.setScissorTest(he),K=-1;return}else if(fe.__webglFramebuffer===void 0)Re.setupRenderTarget(T);else if(fe.__hasExternalTextures)Re.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xe=T.depthTexture;if(fe.__boundDepthTexture!==Xe){if(Xe!==null&&Ne.has(Xe)&&(T.width!==Xe.image.width||T.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(T)}}let Se=T.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ve=!0);let De=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[U])?V=De[U][$]:V=De[U],W=!0):T.samples>0&&Re.useMultisampledRTT(T)===!1?V=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[$]:V=De,re.copy(T.viewport),Pe.copy(T.scissor),he=T.scissorTest}else re.copy(Ee).multiplyScalar(ue).floor(),Pe.copy(at).multiplyScalar(ue).floor(),he=Ye;if($!==0&&(V=B),_e.bindFramebuffer(k.FRAMEBUFFER,V)&&_e.drawBuffers(T,V),_e.viewport(re),_e.scissor(Pe),_e.setScissorTest(he),W){let fe=Ne.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,$)}else if(ve){let fe=U;for(let Se=0;Se<T.textures.length;Se++){let De=Ne.get(T.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,De.__webglTexture,$,fe)}}else if(T!==null&&$!==0){let fe=Ne.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,$)}K=-1};function us(T){let U=Ne.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=ft.textureFormatReadable(T.format),U.__typeReadable=ft.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,V,W,ve,Ce,fe=0){if(!(T&&T.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce],Array.isArray(Se)&&(Se=Se[0])),Se){_e.bindFramebuffer(k.FRAMEBUFFER,Se);try{let De=T.textures[fe],Xe=De.format,A=De.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe);let D=us(De);if(D.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(D.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&$>=0&&$<=T.height-W&&k.readPixels(U,$,V,W,se.convert(Xe),se.convert(A),ve)}finally{let De=ne!==null?Ne.get(ne).__webglFramebuffer:null;_e.bindFramebuffer(k.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,V,W,ve,Ce,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce],Array.isArray(Se)&&(Se=Se[0])),Se)if(U>=0&&U<=T.width-V&&$>=0&&$<=T.height-W){_e.bindFramebuffer(k.FRAMEBUFFER,Se);let De=T.textures[fe],Xe=De.format,A=De.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe);let D=us(De);if(D.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(D.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let G=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,G),k.bufferData(k.PIXEL_PACK_BUFFER,ve.byteLength,k.STREAM_READ),k.readPixels(U,$,V,W,se.convert(Xe),se.convert(A),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let oe=ne!==null?Ne.get(ne).__webglFramebuffer:null;_e.bindFramebuffer(k.FRAMEBUFFER,oe);let we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await $f(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,G),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ve),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(G),k.deleteSync(we),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){let V=Math.pow(2,-$),W=Math.floor(T.image.width*V),ve=Math.floor(T.image.height*V),Ce=U!==null?U.x:0,fe=U!==null?U.y:0;Re.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Ce,fe,W,ve),_e.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,V=null,W=0,ve=0){let Ce,fe,Se,De,Xe,A,D,G,oe,we=T.isCompressedTexture?T.mipmaps[ve]:T.image;if($!==null)Ce=$.max.x-$.min.x,fe=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,Xe=$.min.y,A=$.isBox3?$.min.z:0;else{let $e=Math.pow(2,-W);Ce=Math.floor(we.width*$e),fe=Math.floor(we.height*$e),T.isDataArrayTexture?Se=we.depth:T.isData3DTexture?Se=Math.floor(we.depth*$e):Se=1,De=0,Xe=0,A=0}V!==null?(D=V.x,G=V.y,oe=V.z):(D=0,G=0,oe=0);let ke=se.convert(U.format),tt=se.convert(U.type),Me;U.isData3DTexture?(Re.setTexture3D(U,0),Me=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Re.setTexture2DArray(U,0),Me=k.TEXTURE_2D_ARRAY):(Re.setTexture2D(U,0),Me=k.TEXTURE_2D),_e.activeTexture(k.TEXTURE0),_e.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let _t=_e.getParameter(k.UNPACK_ROW_LENGTH),Je=_e.getParameter(k.UNPACK_IMAGE_HEIGHT),Dt=_e.getParameter(k.UNPACK_SKIP_PIXELS),yt=_e.getParameter(k.UNPACK_SKIP_ROWS),ct=_e.getParameter(k.UNPACK_SKIP_IMAGES);_e.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,De),_e.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,A);let Gt=T.isDataArrayTexture||T.isData3DTexture,si=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let $e=Ne.get(T),Lt=Ne.get(U),ei=Ne.get($e.__renderTarget),mt=Ne.get(Lt.__renderTarget);_e.bindFramebuffer(k.READ_FRAMEBUFFER,ei.__webglFramebuffer),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Ft=0;Ft<Se;Ft++)Gt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,W,A+Ft),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,ve,oe+Ft)),k.blitFramebuffer(De,Xe,De+Ce,Xe+fe,D,G,D+Ce,G+fe,k.DEPTH_BUFFER_BIT,k.NEAREST);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ne.has(T)){let $e=Ne.get(T),Lt=Ne.get(U);_e.bindFramebuffer(k.READ_FRAMEBUFFER,I),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let ei=0;ei<Se;ei++)Gt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.__webglTexture,W,A+ei):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$e.__webglTexture,W),si?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.__webglTexture,ve,oe+ei):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,ve),W!==0?k.blitFramebuffer(De,Xe,De+Ce,Xe+fe,D,G,D+Ce,G+fe,k.COLOR_BUFFER_BIT,k.NEAREST):si?k.copyTexSubImage3D(Me,ve,D,G,oe+ei,De,Xe,Ce,fe):k.copyTexSubImage2D(Me,ve,D,G,De,Xe,Ce,fe);_e.bindFramebuffer(k.READ_FRAMEBUFFER,null),_e.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else si?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Me,ve,D,G,oe,Ce,fe,Se,ke,tt,we.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Me,ve,D,G,oe,Ce,fe,Se,ke,we.data):k.texSubImage3D(Me,ve,D,G,oe,Ce,fe,Se,ke,tt,we):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ve,D,G,Ce,fe,ke,tt,we.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ve,D,G,we.width,we.height,ke,we.data):k.texSubImage2D(k.TEXTURE_2D,ve,D,G,Ce,fe,ke,tt,we);_e.pixelStorei(k.UNPACK_ROW_LENGTH,_t),_e.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Je),_e.pixelStorei(k.UNPACK_SKIP_PIXELS,Dt),_e.pixelStorei(k.UNPACK_SKIP_ROWS,yt),_e.pixelStorei(k.UNPACK_SKIP_IMAGES,ct),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Me),_e.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&Re.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Re.setTextureCube(T,0):T.isData3DTexture?Re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Re.setTexture2DArray(T,0):Re.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){j=0,z=0,ne=null,_e.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function y_(s){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(s);let e=atob(s),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}var tc=class s{constructor(e,t){this.manifest=e,this.base=t,this.embedded=t===null,this.sceneName=t?t.replace(/^\.\/|\/$/g,""):"embedded",this.loaded=0,this.onProgress=null}static async create(){let e=document.getElementById("asset:manifest");if(e)return new s(JSON.parse(e.textContent),null);{let t=new URLSearchParams(location.search).get("scene"),n=t?{stub:"scene-stub",real:"scene"}[t]||t:"scene";for(let r=0;r<2&&/^[a-z0-9-]+$/.test(n);r++){let a=await fetch(`./${n}/manifest.json`,{cache:"no-cache"});if(!a.ok)break;let o=await a.json();if(!o.alias)return new s(o,`./${n}/`);n=o.alias}}throw new Error("No scene found. Run web/tools/make_stub_scene.py or scripts/30_pack_scene.py.")}has(e){return!!(e&&this.manifest.assets&&this.manifest.assets[e])}async bytes(e){let t=this.manifest.assets[e];if(!t)throw new Error(`unknown asset ${e}`);if(this.embedded){let i=document.getElementById("asset:"+e);if(!i)throw new Error(`asset ${e} is not embedded`);let n=y_(i.textContent.trim());return this.loaded+=n.length,this.onProgress&&this.onProgress(this.loaded),n}{let i=await fetch(this.base+t.url);if(!i.ok)throw new Error(`asset ${e}: HTTP ${i.status}`);if(!i.body){let c=new Uint8Array(await i.arrayBuffer());return this.loaded+=c.length,this.onProgress&&this.onProgress(this.loaded),c}let n=i.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await n.read();if(c)break;r.push(h),a+=h.length,this.loaded+=h.length,this.onProgress&&this.onProgress(this.loaded)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o}throw new Error(`asset ${e} unavailable`)}async arrayBuffer(e){let t=await this.bytes(e);return t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}async imageBitmap(e,t){let i=this.manifest.assets[e],n=new Blob([await this.bytes(e)],{type:i.mime||"image/webp"});return createImageBitmap(n,t)}async json(e){return JSON.parse(new TextDecoder().decode(await this.bytes(e)))}};async function Ss(s){let e=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Ys(s,e,t,i,n){let r=new Uint16Array(await Ss(s));if(r.length!==e*t)throw new Error(`raster size mismatch: ${r.length} != ${e}x${t}`);for(let o=e;o<r.length;o++)r[o]+=r[o-e];let a=new Float32Array(r.length);for(let o=0;o<r.length;o++)a[o]=r[o]*i+n;return a}function ic(s){let t=new OffscreenCanvas(s.width,s.height).getContext("2d",{willReadFrequently:!0});return t.drawImage(s,0,0),t.getImageData(0,0,s.width,s.height)}function mi(s,e){return{x0:s[0]-e.e,z0:-(s[3]-e.n),w:s[2]-s[0],h:s[3]-s[1]}}var Zt=Math.PI/180;function nc(s,e,t){let i=s/864e5+24405875e-1-2451545,n=(357.529+.98560028*i)*Zt,a=(280.459+.98564736*i+1.915*Math.sin(n)+.02*Math.sin(2*n))*Zt,o=(23.439-36e-8*i)*Zt,l=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),u=((18.697374558+24.06570982441908*i)*15+t)*Zt-l,d=e*Zt,f=Math.asin(Math.sin(d)*Math.sin(c)+Math.cos(d)*Math.cos(c)*Math.cos(u));return{azimuth:(Math.atan2(-Math.sin(u),Math.tan(c)*Math.cos(d)-Math.sin(d)*Math.cos(u))+2*Math.PI)%(2*Math.PI),elevation:f}}function yu(s,e){let t=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),i=Object.fromEntries(t.formatToParts(new Date(s)).map(n=>[n.type,+n.value]));return Math.round((Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second)-s)/6e4)}function Ip(s,e,t,i,n){let r=Date.UTC(s,e-1,t,0,i),a=r-yu(r,n)*6e4;return a=r-yu(a,n)*6e4,a}function sc(s,e){let t=new Date(s+yu(s,e)*6e4);return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),minutes:t.getUTCHours()*60+t.getUTCMinutes()}}function rc(s,e,t=0){let i=s-t*Zt,n=Math.cos(e);return[Math.sin(i)*n,Math.sin(e),-Math.cos(i)*n]}function Dp(s,e,t){let i=s/864e5+24405875e-1-2451545,n=(218.316+13.176396*i)*Zt,r=(134.963+13.064993*i)*Zt,a=(93.272+13.22935*i)*Zt,o=n+6.289*Zt*Math.sin(r),l=5.128*Zt*Math.sin(a),c=23.4397*Zt,h=Math.atan2(Math.sin(o)*Math.cos(c)-Math.tan(l)*Math.sin(c),Math.cos(o)),u=Math.asin(Math.sin(l)*Math.cos(c)+Math.cos(l)*Math.sin(c)*Math.sin(o)),d=(280.16+360.9856235*i)*Zt+t*Zt-h,f=e*Zt,p=Math.asin(Math.sin(f)*Math.sin(u)+Math.cos(f)*Math.cos(u)*Math.cos(d)),b=Math.atan2(-Math.sin(d),Math.tan(u)*Math.cos(f)-Math.sin(f)*Math.cos(d)),g=(357.529+.98560028*i)*Zt,m=(280.459+.98564736*i)*Zt+1.915*Zt*Math.sin(g)+.02*Zt*Math.sin(2*g),x=Math.acos(Math.cos(l)*Math.cos(o-m));return{azimuth:(b+2*Math.PI)%(2*Math.PI),elevation:p,fraction:(1-Math.cos(x))/2,waxing:Math.sin(o-m)>0}}var Gr=class{constructor(e,t,i,n){this.w=t,this.h=i,this.x0=n.x0,this.z0=n.z0,this.cell=n.w/t,this.x1=n.x0+n.w,this.z1=n.z0+n.h,this.mips=[{data:e,w:t,h:i}];let r=this.mips[0];for(;r.w>1||r.h>1;){let d=Math.max(1,r.w>>1),f=Math.max(1,r.h>>1),p=new Float32Array(d*f),b=r.data,g=r.w,m=r.h;for(let x=0;x<f;x++){let _=Math.min(x*2,m-1)*g,y=Math.min(x*2+1,m-1)*g;for(let M=0;M<d;M++){let w=Math.min(M*2,g-1),v=Math.min(M*2+1,g-1);p[x*d+M]=.25*(b[_+w]+b[_+v]+b[y+w]+b[y+v])}}r={data:p,w:d,h:f},this.mips.push(r)}let a=this.bw=Math.ceil(t/128),o=this.bh=Math.ceil(i/128),l=this.bmin=new Float32Array(a*o).fill(1/0),c=this.bmax=new Float32Array(a*o).fill(-1/0),h=1/0,u=-1/0;for(let d=0;d<i;d++){let f=(d/128|0)*a,p=d*t;for(let b=0;b<t;b++){let g=e[p+b],m=f+(b/128|0);g<l[m]&&(l[m]=g),g>c[m]&&(c[m]=g)}}for(let d=0;d<l.length;d++)l[d]<h&&(h=l[d]),c[d]>u&&(u=c[d]);this.min=h,this.max=u}range(e,t,i,n){let r=1/0,a=-1/0,o=Math.max(0,e/128|0),l=Math.min(this.bw-1,i/128|0),c=Math.max(0,t/128|0),h=Math.min(this.bh-1,n/128|0);for(let u=c;u<=h;u++)for(let d=o;d<=l;d++){let f=u*this.bw+d;this.bmin[f]<r&&(r=this.bmin[f]),this.bmax[f]>a&&(a=this.bmax[f])}return[r,a]}contains(e,t){return e>=this.x0&&e<=this.x1&&t>=this.z0&&t<=this.z1}sample(e,t){let i=this.w,n=this.h,r=this.mips[0].data,a=(e-this.x0)/this.cell-.5,o=(t-this.z0)/this.cell-.5;a=a<0?0:a>i-1?i-1:a,o=o<0?0:o>n-1?n-1:o;let l=a|0,c=o|0,h=l+1<i?l+1:l,u=c+1<n?c+1:c,d=a-l,f=o-c,p=r[c*i+l],b=r[c*i+h],g=r[u*i+l],m=r[u*i+h];return(p+(b-p)*d)*(1-f)+(g+(m-g)*d)*f}sampleMip(e,t,i){let n=this.mips[e],r=n.w,a=n.h,o=n.data,l=(t+.5)/this.w*r-.5,c=(i+.5)/this.h*a-.5;l=l<0?0:l>r-1?r-1:l,c=c<0?0:c>a-1?a-1:c;let h=l|0,u=c|0,d=h+1<r?h+1:h,f=u+1<a?u+1:u,p=l-h,b=c-u,g=o[u*r+h],m=o[u*r+d],x=o[f*r+h],_=o[f*r+d];return(g+(m-g)*p)*(1-b)+(x+(_-x)*p)*b}raycast(e,t,i=3e4){let n=0,r=0;e.y>this.max&&t.y<0&&(n=r=(this.max-e.y)/t.y);for(let a=0;a<4e3&&n<i;a++){let o=e.x+t.x*n,l=e.y+t.y*n,c=e.z+t.z*n;if(l<this.min-1)break;if(this.contains(o,c)&&l<=this.sample(o,c)){let h=r,u=n;for(let d=0;d<10;d++){let f=.5*(h+u);e.y+t.y*f<=this.sample(e.x+t.x*f,e.z+t.z*f)?u=f:h=f}return{x:e.x+t.x*u,y:e.y+t.y*u,z:e.z+t.z*u,t:u}}if(l>this.max&&t.y>=0)break;r=n,n+=Math.max(this.cell,n*.01)}return null}};var ac=`
float sgHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float sgNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sgHash(i), sgHash(i + vec2(1.0, 0.0)), f.x), mix(sgHash(i + vec2(0.0, 1.0)), sgHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`,ki=`
uniform samplerCube uSkyCube;
uniform vec4 uHaze;            // density (1/m), sky mip, edge fade start, edge fade end (m from camera)
vec3 applyHaze(vec3 col, vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  v /= max(d, 1e-3);
  float f = 1.0 - exp(-d * uHaze.x);
  f = max(f, smoothstep(uHaze.z, uHaze.w, d));
  vec3 hd = normalize(vec3(v.x, max(v.y, 0.0) + 0.05, v.z));
  return mix(col, textureLod(uSkyCube, hd, uHaze.y).rgb, f);
}
`,oc=`
uniform sampler2D uHeight;     uniform vec4 uHeightRect;   // x0, z0, 1/width, 1/height (metres)
uniform float uCell;
uniform sampler2D uMacro;      uniform vec4 uMacroRect;
uniform highp sampler2DArray uHero;
uniform sampler2D uHeroIndex;  uniform vec4 uHeroGrid;     // x0, z0, 1/tile size, fade distance
uniform vec3 uHeroInfo;        // cols, rows, enabled
uniform sampler2D uHydro;      uniform vec4 uHydroRect;    // R = base water surface (y), G = fill
uniform vec3 uWater;           // rise (m), has hydro, water layer visible
uniform float uBed;
uniform float uGreen;          // 0..1 'green season': re-tints the June 2022 drought grass by the landcover mask            // 1 = paint a synthetic river bed under the water (0 keeps the photo)
uniform vec4 uLayers;          // imagery, hillshade, detail, has landcover
uniform sampler2D uLandcover;  uniform vec4 uLandcoverRect;
uniform sampler2D uOverlay;    uniform vec4 uOverlayRect;  // R = roads, G = trails, B = major roads (coverage)
uniform sampler2D uFlood;      // R = 0.2 % zone, G = 1 % zone (SFHA), B = floodway (coverage), same rect
uniform vec4 uVec;             // roads + trails, flood zones, contours, origin height (m, for absolute elevation)
uniform vec4 uTint;            // 0 off / 1 elevation / 2 slope, strength, min y, max y
uniform sampler2D uRain;       uniform vec4 uRainRect;     // rain path (features/rainpath): R = watershed of the clicked point, G = log2 upstream cells x 8
uniform vec4 uRainP;           // watershed strength, drainage-line strength, -, -

float heightAt(vec2 xz) { return textureLod(uHeight, (xz - uHeightRect.xy) * uHeightRect.zw, 0.0).r; }

// Normal from the height texture; the sample spacing follows the pixel footprint so it stays stable with distance
// and does not depend on which level-of-detail mesh happens to be drawn.
vec3 terrainNormal(vec2 xz, float footprint) {
  float e = max(uCell, footprint);
  float lod = log2(e / uCell);
  vec2 uv = (xz - uHeightRect.xy) * uHeightRect.zw;
  vec2 du = vec2(e * uHeightRect.z, 0.0), dv = vec2(0.0, e * uHeightRect.w);
  float hl = textureLod(uHeight, uv - du, lod).r, hr = textureLod(uHeight, uv + du, lod).r;
  float hn = textureLod(uHeight, uv - dv, lod).r, hs = textureLod(uHeight, uv + dv, lod).r;
  return normalize(vec3(hl - hr, 2.0 * e, hn - hs));
}

vec3 imageryAt(vec2 xz, float dist, vec2 ddx, vec2 ddy) {
  vec3 c = textureGrad(uMacro, (xz - uMacroRect.xy) * uMacroRect.zw, ddx * uMacroRect.zw, ddy * uMacroRect.zw).rgb;
  if (uHeroInfo.z > 0.5) {
    float wgt = 1.0 - smoothstep(uHeroGrid.w * 0.55, uHeroGrid.w, dist);
    vec2 hg = (xz - uHeroGrid.xy) * uHeroGrid.z;
    if (wgt > 0.0 && hg.x >= 0.0 && hg.y >= 0.0 && hg.x < uHeroInfo.x && hg.y < uHeroInfo.y) {
      float li = texelFetch(uHeroIndex, ivec2(hg), 0).r * 255.0;
      if (li > 0.5) c = mix(c, textureGrad(uHero, vec3(fract(hg), li - 1.0), ddx * uHeroGrid.z, ddy * uHeroGrid.z).rgb, wgt);
    }
  }
  // air photos carry their own sunlight; pull them back toward an albedo (a little darker, a little richer)
  c = pow(max(c, 0.0), vec3(1.1));
  // as the Blender ground material: saturation x1.3, value x0.92, plus a gentle contrast curve around mid-grey
  float cy = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(cy), c, 1.3) * 0.92;
  c = c * (0.78 + 0.44 * smoothstep(0.0, 0.5, cy));
  return max(c, 0.0);
}

// River bed (pale limestone ledges and gravel, algae in the deeper slow water) and the damp fringe above the waterline.
vec3 riverGround(vec3 alb, vec2 xz, float h, out float wet) {
  wet = 0.0;
  if (uWater.y < 0.5) return alb;
  vec2 hy = texture(uHydro, (xz - uHydroRect.xy) * uHydroRect.zw).rg;
  float above = h - (hy.r + uWater.x);
  float rc = max(uWater.x, 0.0);
  float conn = 1.0 - smoothstep(rc + 0.05, rc + 0.6, hy.g);
  float n1 = sgNoise(xz * 0.21), n2 = sgNoise(xz * 1.3 + 7.1), n3 = sgNoise(xz * 6.0);
  float bed = conn * (1.0 - smoothstep(0.02, 0.5, hy.g)) * (1.0 - smoothstep(-0.25, 0.08 + 0.12 * n2, above)) * uBed;
  // ledges: broad pale slabs broken by darker joints; gravel between them
  float slab = smoothstep(0.35, 0.65, sgNoise(xz * 0.09 + 3.3) * 0.7 + n1 * 0.3);
  vec3 rock = mix(vec3(0.27, 0.24, 0.18), vec3(0.46, 0.43, 0.34), slab * 0.7 + n2 * 0.3);
  float deep = smoothstep(0.35, 1.8, -above);
  rock = mix(rock, vec3(0.10, 0.13, 0.055), clamp(deep * 0.7 + (n2 - 0.5) * 0.45, 0.0, 0.85));
  rock *= 0.82 + 0.36 * n3;
  alb = mix(alb, rock, bed);
  wet = (1.0 - smoothstep(rc + 1.0, rc + 2.2, hy.g)) * (1.0 - smoothstep(0.02, 0.22 + 0.5 * n1, above)) * uWater.z;
  alb *= mix(1.0, 0.62, wet * (1.0 - bed));
  return alb;
}

vec3 elevRamp(float t) {
  vec3 c = mix(vec3(0.05, 0.22, 0.12), vec3(0.32, 0.42, 0.10), smoothstep(0.0, 0.3, t));
  c = mix(c, vec3(0.62, 0.50, 0.20), smoothstep(0.25, 0.6, t));
  c = mix(c, vec3(0.45, 0.22, 0.10), smoothstep(0.55, 0.85, t));
  return mix(c, vec3(0.85, 0.82, 0.78), smoothstep(0.82, 1.0, t));
}
vec3 slopeRamp(float deg) {
  vec3 c = mix(vec3(0.10, 0.36, 0.14), vec3(0.75, 0.68, 0.10), smoothstep(3.0, 12.0, deg));
  c = mix(c, vec3(0.85, 0.32, 0.05), smoothstep(12.0, 25.0, deg));
  return mix(c, vec3(0.55, 0.03, 0.12), smoothstep(25.0, 45.0, deg));
}

// Layer toggles: imagery / neutral clay, hillshade, elevation or slope tint, flood zones, roads, trails, contours.
vec3 applyLayers(vec3 img, vec3 nW, vec2 xz, float h) {
  vec3 base = mix(vec3(0.30, 0.29, 0.26), img, uLayers.x);          // neutral clay (linear) when imagery is off
  float hs = max(dot(nW, vec3(-0.4851, 0.7276, -0.4851)), 0.0) / 0.7276;     // classic north-west light
  base *= mix(1.0, clamp(pow(hs, 1.6), 0.12, 1.5), uLayers.y);
  float lum = dot(base, vec3(0.2126, 0.7152, 0.0722));
  if (uTint.x > 0.5) {
    vec3 tc = uTint.x < 1.5 ? elevRamp(clamp((h - uTint.z) / max(uTint.w - uTint.z, 1.0), 0.0, 1.0)) : slopeRamp(degrees(acos(clamp(nW.y, 0.0, 1.0))));
    base = mix(base, tc * (0.5 + 1.5 * lum), uTint.y);
  }
  vec2 ouv = (xz - uOverlayRect.xy) * uOverlayRect.zw;
  if (uVec.y > 0.01) {
    vec3 f = texture(uFlood, ouv).rgb;
    float hatch = 0.75 + 0.25 * step(0.5, fract((xz.x + xz.y) / 9.0));
    vec3 fc = f.b > 0.5 ? vec3(0.22, 0.10, 0.62) * hatch : f.g > 0.5 ? vec3(0.08, 0.30, 0.80) : vec3(0.85, 0.42, 0.08);
    base = mix(base, fc * (0.6 + 1.2 * lum), max(f.r * 0.42, max(f.g * 0.5, f.b * 0.62)) * uVec.y);
  }
  if (uVec.x > 0.01) {
    vec3 ov = texture(uOverlay, ouv).rgb;
    base = mix(base, mix(vec3(0.86), vec3(1.0, 0.66, 0.16), smoothstep(0.3, 0.7, ov.b)), smoothstep(0.3, 0.7, ov.r) * 0.88 * uVec.x);
    base = mix(base, vec3(0.80, 0.14, 0.26), smoothstep(0.25, 0.6, ov.g) * 0.9 * uVec.x);
  }
  if (uRainP.x + uRainP.y > 0.01) {                                // rain path: drainage lines + the clicked point's watershed
    vec2 rv = texture(uRain, (xz - uRainRect.xy) * uRainRect.zw).rg;
    float ln = smoothstep(8.5, 13.0, rv.g * 31.875) * uRainP.y;        // ~360 .. 8000 upstream cells (0.15 .. 3 ha)
    base = mix(base, vec3(0.16, 0.48, 0.95) * (0.7 + 0.9 * lum), ln * 0.55);
    float m = rv.r, fw = max(fwidth(m), 1e-3);
    float edge = (1.0 - smoothstep(0.0, 1.8 * fw, abs(m - 0.5)));
    base = mix(base, vec3(0.24, 0.52, 1.0) * (0.45 + lum), smoothstep(0.0, 1.0, m) * 0.42 * uRainP.x);
    base = mix(base, vec3(0.80, 0.93, 1.0), edge * 0.9 * uRainP.x);
  }
  if (uVec.z > 0.01) {                                              // contours every 2 m, heavier every 10 m (absolute elevation)
    float f1 = (h + uVec.w) / 2.0, f2 = (h + uVec.w) / 10.0;
    float w1 = fwidth(f1), w2 = fwidth(f2);
    float l1 = (1.0 - smoothstep(0.0, 1.2, abs(fract(f1 - 0.5) - 0.5) / max(w1, 1e-5))) * (1.0 - smoothstep(0.2, 0.45, w1));
    float l2 = (1.0 - smoothstep(0.0, 1.9, abs(fract(f2 - 0.5) - 0.5) / max(w2, 1e-5))) * (1.0 - smoothstep(0.3, 0.6, w2));
    base = mix(base, vec3(0.10, 0.06, 0.03), max(l1 * 0.5, l2 * 0.85) * uVec.z);
  }
  return base;
}
`;var Bi=128,Nt=Bi+1;function Np(s){let e=new ri(s.mips[0].data,s.w,s.h,Tn,ai);return e.mipmaps=s.mips.map(t=>({data:t.data,width:t.w,height:t.h})),e.generateMipmaps=!1,e.minFilter=At,e.magFilter=dt,e.needsUpdate=!0,e}var M_=`
  float tDist = length(vWp - cameraPosition);
  vec2 tdx = dFdx(vWp.xz), tdy = dFdy(vWp.xz);
  vec3 tNW = terrainNormal(vWp.xz, max(length(tdx), length(tdy)));
  float tWet;
  float tH = heightAt(vWp.xz);
  vec3 tAlb = riverGround(imageryAt(vWp.xz, tDist, tdx, tdy), vWp.xz, tH, tWet);
  if (uGreen > 0.001 && uLayers.w > 0.5) {               // optional green season: straw grass -> spring green, same brightness
    vec4 lcg = texture(uLandcover, (vWp.xz - uLandcoverRect.xy) * uLandcoverRect.zw);
    float gl = dot(tAlb, vec3(0.2126, 0.7152, 0.0722));
    vec3 grn = gl * vec3(0.66, 1.16, 0.42) * (0.8 + 0.2 * sgNoise(vWp.xz * 0.05));
    tAlb = mix(tAlb, grn, uGreen * clamp(lcg.r * 1.15 + lcg.g * 0.35, 0.0, 0.92) * (1.0 - tWet));
  }
  // steep faces (bluffs, cut banks, embankments): layered limestone strata instead of stretched imagery
  // (as the Blender ground_material: bands in elevation, ~1.4 m period, noise-distorted; mixed in as the normal tilts)
  float tSteep = smoothstep(0.84, 0.62, tNW.y) * (1.0 - tWet);
  if (tSteep > 0.002) {
    float sw = vWp.y / 1.43 + 1.6 * sgNoise(vWp.xz * 0.06) + 0.6 * sgNoise(vWp.xz * 0.27 + vWp.y * 0.15) + 0.25 * sgNoise(vWp.xz * 1.3);
    float band = 0.5 + 0.5 * sin(6.2832 * sw);
    vec3 strata = mix(vec3(0.27, 0.25, 0.21), vec3(0.40, 0.37, 0.31), band);
    strata *= 1.0 - 0.35 * smoothstep(0.85, 1.0, 1.0 - band);                     // shadowed ledge under each bed
    strata *= 0.88 + 0.24 * sgNoise(vec2(vWp.x + vWp.z, vWp.y * 3.0) * 1.7);       // weathering
    vec3 coarse = textureLod(uMacro, (vWp.xz - uMacroRect.xy) * uMacroRect.zw, 5.0).rgb;
    strata = mix(strata, strata * coarse / max(dot(coarse, vec3(0.333)), 0.05), 0.2);
    tAlb = mix(tAlb, strata, tSteep * 0.9);
  }
  // close-up detail per landcover class (grass, leaf litter under canopy, limestone / gravel, asphalt), fading in < 80 m
  float tDet = uLayers.z * (1.0 - smoothstep(35.0, 80.0, tDist));
  if (tDet > 0.002) {
    vec4 lc = uLayers.w > 0.5 ? texture(uLandcover, (vWp.xz - uLandcoverRect.xy) * uLandcoverRect.zw) : vec4(1.0, 0.0, 0.0, 0.0);
    lc /= max(lc.r + lc.g + lc.b + lc.a, 1e-3);
    lc.b = max(lc.b, tSteep);                                                         // bluffs read as rock up close
    vec2 dp = vWp.xz;
    float g1 = sgNoise(dp * vec2(13.0, 3.1)), g2 = sgNoise(dp * 33.0), g3 = sgNoise(dp * 1.1);
    float l1 = sgNoise(dp * 5.3), l2 = sgNoise(dp * 21.0);
    float r1 = sgNoise(dp * 2.1), r2 = sgNoise(dp * 9.5), r3 = sgNoise(dp * 37.0), rc = smoothstep(0.035, 0.0, abs(sgNoise(dp * 0.8) - 0.5));
    float a1 = sgNoise(dp * 55.0);
    vec3 cg = mix(vec3(0.80, 0.90, 0.66), vec3(1.14, 1.07, 0.86), g1 * 0.6 + g2 * 0.4) * (0.88 + 0.24 * g3);
    vec3 cl = vec3(0.74 + 0.32 * l1, 0.70 + 0.30 * l1, 0.60 + 0.26 * l1) * (0.9 + 0.2 * l2);
    vec3 cr = vec3(0.84 + 0.30 * r1) * (0.9 + 0.2 * r3) * (1.0 - 0.4 * rc);
    vec3 ca = vec3(0.86 + 0.2 * a1);
    tAlb *= mix(vec3(1.0), cg * lc.r + cl * lc.g + cr * lc.b + ca * lc.a, tDet);
    // micro-relief: gradient of a per-class height field (two extra taps)
    vec2 e = vec2(0.06, 0.0);
    float h0 = lc.r * g2 + lc.g * l2 * 0.7 + lc.b * (0.6 * r2 + 0.4 * r3 - rc) + lc.a * 0.2 * a1;
    float hx = lc.r * sgNoise((dp + e.xy) * 33.0) + lc.g * sgNoise((dp + e.xy) * 21.0) * 0.7 + lc.b * (0.6 * sgNoise((dp + e.xy) * 9.5) + 0.4 * sgNoise((dp + e.xy) * 37.0) - rc) + lc.a * 0.2 * sgNoise((dp + e.xy) * 55.0);
    float hz = lc.r * sgNoise((dp + e.yx) * 33.0) + lc.g * sgNoise((dp + e.yx) * 21.0) * 0.7 + lc.b * (0.6 * sgNoise((dp + e.yx) * 9.5) + 0.4 * sgNoise((dp + e.yx) * 37.0) - rc) + lc.a * 0.2 * sgNoise((dp + e.yx) * 55.0);
    float amp = tDet * (0.016 * lc.r + 0.014 * lc.g + 0.04 * lc.b + 0.005 * lc.a) / e.x;
    tNW = normalize(tNW + vec3(h0 - hx, 0.0, h0 - hz) * amp);
  }
  diffuseColor.rgb = applyLayers(tAlb, tNW, vWp.xz, tH);
`;function Up(s){let e=new Mi({color:16777215,roughness:.95,metalness:0,side:Bt});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
`+ac+ki+oc).replace("#include <map_fragment>",M_).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * mix(1.0, 0.3, tWet);").replace("#include <normal_fragment_begin>",`float faceDirection = 1.0;
vec3 normal = normalize((viewMatrix * vec4(tNW, 0.0)).xyz);
vec3 nonPerturbedNormal = normal;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},e.customProgramCacheKey=()=>"sg-terrain-7",e.shadowSide=$t,e}function S_(){let s=new Pr;return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aSkirt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += aSkirt;`)},s.customProgramCacheKey=()=>"sg-terrain-depth-1",s}function Fp(s=1){let e=Bi/s,t=new Uint16Array(e*e*6+4*e*6),i=0;for(let a=0;a<Bi;a+=s)for(let o=0;o<Bi;o+=s){let l=a*Nt+o,c=l+s,h=l+s*Nt,u=h+s;t[i++]=l,t[i++]=h,t[i++]=c,t[i++]=c,t[i++]=h,t[i++]=u}let n=Nt*Nt,r=[a=>a,a=>Bi*Nt+a,a=>a*Nt,a=>a*Nt+Bi];for(let a=0;a<4;a++)for(let o=0;o<Bi;o+=s){let l=r[a](o),c=r[a](o+s),h=n+a*Nt+o,u=h+s;t[i++]=l,t[i++]=h,t[i++]=c,t[i++]=c,t[i++]=h,t[i++]=u}return new ze(t,1)}var lc=class{constructor(e,t){this.hf=e,this.material=t,this.group=new ht,this.group.name="terrain",this.K=1.2,this.cap=260,this.frame=0,this.nodes=new Map,this.visible=[],this.stats={patches:0,cached:0,queued:0,built:0},this.index=Fp(),this.stride=1,this.index2=null;let i=new Int8Array((Nt*Nt+4*Nt)*3);for(let a=1;a<i.length;a+=3)i[a]=127;this.normal=new ze(i,3,!0),this.depthMaterial=S_(),this.skirtAttr=[];let n=Math.max(e.w-1,e.h-1);this.maxLevel=Math.min(Math.max(0,Math.ceil(Math.log2(n/Bi))),e.mips.length-1);let r=Bi<<this.maxLevel;this.roots=[];for(let a=0;a*r<e.h-1;a++)for(let o=0;o*r<e.w-1;o++){let l=this.node(this.maxLevel,o,a);this.build(l),this.roots.push(l)}this._frustum=new qi,this._m=new Fe,this._queue=[]}node(e,t,i){let n=e*1048576+i*1024+t,r=this.nodes.get(n);if(r)return r;let a=this.hf,o=Bi<<e,l=t*o,c=i*o,h=Math.min(l+o,a.w-1),u=Math.min(c+o,a.h-1),[d,f]=a.range(l,c,h,u),p=a.x0+(l+.5)*a.cell,b=a.z0+(c+.5)*a.cell,g=a.x0+(h+.5)*a.cell,m=a.z0+(u+.5)*a.cell;return r={key:n,k:e,i:t,j:i,c0:l,r0:c,size:o*a.cell,mesh:null,kids:null,used:0,queued:-1,box:new di(new C(p,d,b),new C(g,f,m))},this.nodes.set(n,r),r}kidsOf(e){if(e.kids)return e.kids;let t=Bi<<e.k-1,i=[];for(let n=0;n<2;n++)for(let r=0;r<2;r++){let a=e.i*2+r,o=e.j*2+n;a*t<this.hf.w-1&&o*t<this.hf.h-1&&i.push(this.node(e.k-1,a,o))}return e.kids=i}build(e){let t=this.hf,i=t.w,n=t.h,r=t.cell,a=1<<e.k,o=t.mips[0].data,l=new Float32Array((Nt*Nt+4*Nt)*3),c=0,h=1/0,u=-1/0;for(let m=0;m<Nt;m++){let x=Math.min(e.r0+m*a,n-1),_=t.z0+(x+.5)*r;for(let y=0;y<Nt;y++){let M=Math.min(e.c0+y*a,i-1),w=e.k===0?o[x*i+M]:t.sampleMip(e.k,M,x);l[c++]=t.x0+(M+.5)*r,l[c++]=w,l[c++]=_,w<h&&(h=w),w>u&&(u=w)}}let d=3*a*r+1,f=[m=>m,m=>Bi*Nt+m,m=>m*Nt,m=>m*Nt+Bi];for(let m=0;m<4;m++)for(let x=0;x<Nt;x++){let _=f[m](x)*3;l[c++]=l[_],l[c++]=l[_+1]-d,l[c++]=l[_+2]}if(!this.skirtAttr[e.k]){let m=new Float32Array(Nt*Nt+4*Nt);m.fill(d,Nt*Nt),this.skirtAttr[e.k]=new ze(m,1)}let p=new Qe;p.setAttribute("position",new ze(l,3)),p.setAttribute("normal",this.normal),p.setAttribute("aSkirt",this.skirtAttr[e.k]),p.setIndex(this.stride===2?this.index2:this.index);let b=e.box;p.boundingBox=new di(new C(b.min.x,h-d,b.min.z),new C(b.max.x,u,b.max.z)),p.boundingSphere=p.boundingBox.getBoundingSphere(new fi);let g=new Ke(p,this.material);g.matrixAutoUpdate=!1,g.castShadow=g.receiveShadow=!0,g.customDepthMaterial=this.depthMaterial,g.visible=!1,this.group.add(g),e.mesh=g,this.stats.cached++,this.stats.built++}setStride(e){if(e===this.stride)return;this.stride=e,e===2&&!this.index2&&(this.index2=Fp(2));let t=e===2?this.index2:this.index;for(let i of this.nodes.values())i.mesh&&i.mesh.geometry.setIndex(t)}update(e,t=5){this.frame++,this._m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(this._m);let i=[],n=this._queue,r=e.position;n.length=0;let a=l=>{l.used=this.frame;let c=l.box.distanceToPoint(r),h=this._frustum.intersectsBox(l.box);if(l.k>0&&c<(h?this.K:this.K*.3)*l.size){let u=this.kidsOf(l),d=!0;for(let f of u)f.mesh||(d=!1,f.queued!==this.frame&&(f.queued=this.frame,n.push({n:f,pri:c/l.size+(h?0:8)})));if(d){for(let f of u)a(f);return}}i.push(l)};for(let l of this.roots)a(l);let o=i.length!==this.visible.length;for(let l of this.visible)l.mesh.visible=!1;for(let l of i)!o&&l.shown!==this.frame-1&&(o=!0),l.mesh.visible=!0,l.shown=this.frame;if(this.visible=i,n.length){n.sort((h,u)=>h.pri-u.pri);let l=performance.now(),c=0;for(;c<n.length&&(c<1||performance.now()-l<t);)this.build(n[c++].n)}return this.stats.patches=i.length,this.stats.queued=n.length,this.frame%45===0&&this.stats.cached>this.cap&&this.evict(),o}warm(e,t){let i=performance.now();do this.update(e,12);while(this.stats.queued>0&&performance.now()-i<t)}evict(){let e=[];for(let t of this.nodes.values())!t.mesh||t.k===this.maxLevel||t.used>this.frame-90||t.kids&&t.kids.some(i=>i.mesh)||e.push(t);e.sort((t,i)=>t.used-i.used);for(let t of e){if(this.stats.cached<=this.cap*.8)break;this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.stats.cached--}}};var cc=class{constructor(e,t,i){this.store=e,this.U=t,this.renderer=i,this.origin=e.manifest.frame.origin,this.tiles=[],this.layers=0,this.loading=0,this.heroFar=1100,this._last=0}async loadMacro(e=0){let t=this.store.manifest.imagery.macro[0],i;if(e&&t.w&&Math.max(t.w,t.h)>e){let o=e/Math.max(t.w,t.h);i={resizeWidth:Math.round(t.w*o),resizeHeight:Math.round(t.h*o),resizeQuality:"high"}}let n=await this.store.imageBitmap(t.asset,i),r=new wt(n);r.colorSpace=gt,r.flipY=!1,r.minFilter=At,r.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),r.needsUpdate=!0;let a=mi(t.bounds,this.origin);this.U.uMacro.value=r,this.U.uMacroRect.value.set(a.x0,a.z0,1/a.w,1/a.h)}initHero(e){let t=this.store.manifest.imagery.hero||[];if(this.tex&&(this.tex.dispose(),this.tex=null),this.U.uHeroInfo.value.z=0,!e||!t.length){this.layers=0;return}let n=mi(t[0].bounds,this.origin).w,r=1/0,a=1/0,o=-1/0,l=-1/0,c=t.map(d=>mi(d.bounds,this.origin));for(let d of c)r=Math.min(r,d.x0),a=Math.min(a,d.z0),o=Math.max(o,d.x0+d.w),l=Math.max(l,d.z0+d.h);this.cols=Math.round((o-r)/n),this.rows=Math.round((l-a)/n),this.px=t[0].w||1024,this.tiles=t.map((d,f)=>{let p=c[f];return{asset:d.asset,col:Math.round((p.x0-r)/n),row:Math.round((p.z0-a)/n),cx:p.x0+n/2,cz:p.z0+n/2,layer:-1,state:0}}),this.tile=n,this.layers=Math.min(e,this.tiles.length),this.slots=new Array(this.layers).fill(null);let h=this.tex=new Fs(new Uint8Array(this.px*this.px*4*this.layers),this.px,this.px,this.layers);h.format=oi,h.type=zt,h.colorSpace=gt,h.minFilter=At,h.magFilter=dt,h.generateMipmaps=!0,h.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),h.needsUpdate=!0,this.indexData=new Uint8Array(this.cols*this.rows),this.indexTex&&this.indexTex.dispose();let u=this.indexTex=new ri(this.indexData,this.cols,this.rows,Tn,zt);u.needsUpdate=!0,this.U.uHero.value=h,this.U.uHeroIndex.value=u,this.U.uHeroGrid.value.set(r,a,1/n,this.heroFar),this.U.uHeroInfo.value.set(this.cols,this.rows,1),this._last=0}update(e,t,i){if(!this.layers||e-this._last<200)return;this._last=e;let n=this.tile/2,r=this.heroFar+this.tile;for(let l of this.tiles){let c=Math.hypot(Math.max(Math.abs(t.x-l.cx)-n,0),Math.max(Math.abs(t.z-l.cz)-n,0)),h=Math.hypot(Math.max(Math.abs(i.x-l.cx)-n,0),Math.max(Math.abs(i.z-l.cz)-n,0),Math.max(i.y-60,0));l.d=h>r?1/0:Math.min(c,h)}let a=this.tiles.filter(l=>l.d<1/0).sort((l,c)=>l.d-c.d).slice(0,this.layers),o=new Set(a);for(let l of a){if(l.state!==0||this.loading>=2)continue;let c=this.slots.indexOf(null);if(c<0){let h=-1;for(let d=0;d<this.layers;d++){let f=this.slots[d];f.state===2&&!o.has(f)&&(h<0||f.d>this.slots[h].d||!(f.d<1/0))&&(h=d)}if(h<0)break;let u=this.slots[h];this.indexData[u.row*this.cols+u.col]=0,this.indexTex.needsUpdate=!0,u.state=0,u.layer=-1,c=h}this.slots[c]=l,l.layer=c,l.state=1,this.load(l,this.tex)}}async load(e,t){this.loading++;try{let i=await this.store.imageBitmap(e.asset);if(t!==this.tex||this.slots[e.layer]!==e)return;let n=ic(i);i.close();let r=this.px*this.px*4;t.image.data.set(n.data.length===r?n.data:n.data.subarray(0,r),e.layer*r),t.addLayerUpdate(e.layer),t.needsUpdate=!0,this.indexData[e.row*this.cols+e.col]=e.layer+1,this.indexTex.needsUpdate=!0,e.state=2}catch(i){console.warn("hero tile failed",e.asset,i),e.state=3}finally{this.loading--}}};var Vr=class s extends Ke{constructor(){let e=s.SkyShader,t=new Vt({name:e.name,uniforms:Br.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:$t,depthWrite:!1});super(new on(1,1,1),t),this.isSky=!0}};Vr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var hc=new Fe,Mu=new Fe,Su=new C,uc=new C,Ji=new C,wu=[new C,new C,new C,new C],Eu=[new C,new C,new C,new C],Wr=[new C,new C,new C,new C,new C,new C,new C,new C],as=2,w_=.1,dc=class extends ys{constructor(){super(new Sn(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(as+1).fill(0),this._cascadeData=[],this._viewportCount=as,this._frameExtents.set(2,1);for(let e=0;e<as;e++)this._cameras.push(new Sn),this._matrices.push(new Fe),this._frustums.push(new qi),this._cascadeData.push(new Ze);for(;this._viewports.length<as;)this._viewports.push(new Ze)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let g=0;g<as;g++)this._viewports[g].set(g+i,n,1-2*i,1-2*n);let r=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*n),o=Math.min(r,a),l=this.camera,c=t.near,h=Math.max(c+1e-6,Math.min(l.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let g=1;g<as;g++){let m=g/as,x=c+(h-c)*m,_=c>0?c*Math.pow(h/c,m):x;u[g]=(x+_)*.5}u[as]=h,Su.setFromMatrixPosition(e.matrixWorld).negate().normalize(),uc.set(0,1,0),Math.abs(uc.dot(Su))>.99&&uc.set(0,0,1),hc.lookAt(Ji.set(0,0,0),Su,uc),Mu.copy(hc).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===xs?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let g=0;g<4;g++){let m=g===0||g===1?1:-1,x=g===0||g===3?1:-1,_=wu[g].set(m,x,d).applyMatrix4(f),y=Eu[g];t.isPerspectiveCamera===!0?y.copy(_).multiplyScalar(h/c):y.set(_.x,_.y,-h),_.applyMatrix4(Mu),y.applyMatrix4(Mu),p=Math.max(p,_.z,y.z)}p+=h;let b=l.near;for(let g=0;g<as;g++){let m=g===0?u[0]:this._cascadeData[g-1].z,x=u[g+1],_=x-w_*(x-u[g]);this._cascadeData[g].set(g===0?-1e10:m,x,_,0);let y=(m-c)/(h-c),M=(x-c)/(h-c);Ji.set(0,0,0);for(let R=0;R<4;R++)Wr[R*2].lerpVectors(wu[R],Eu[R],y),Wr[R*2+1].lerpVectors(wu[R],Eu[R],M),Ji.add(Wr[R*2]).add(Wr[R*2+1]);Ji.multiplyScalar(1/8);let w=0,v=1/0;for(let R=0;R<8;R++)w=Math.max(w,Wr[R].distanceToSquared(Ji)),v=Math.min(v,Wr[R].z);let S=Math.sqrt(w);if(o>1){S/=1-1/o;let R=2*S/r,N=2*S/a;Ji.x=Math.round(Ji.x/R)*R,Ji.y=Math.round(Ji.y/N)*N}Ji.z=p+b,Ji.applyMatrix4(hc);let L=this._cameras[g];L.position.copy(Ji),L.quaternion.setFromRotationMatrix(hc),L.left=-S,L.right=S,L.top=S,L.bottom=-S,L.near=b,L.far=p-v+2*b,L.coordinateSystem=l.coordinateSystem,L._reversedDepth=l.reversedDepth,L.updateProjectionMatrix(),L.updateMatrixWorld(),this._updateMatrix(L,this._matrices[g],this._frustums[g],this._viewports[g])}}};var fc=class extends ns{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};var $a=128,pc=s=>.2126*s[0]+.7152*s[1]+.0722*s[2],mc=class{constructor(e,t,i,n){this.renderer=e,this.U=i,this.site=n,this.sky=new Vr,this.sky.scale.setScalar(4e4),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky),this.envSky=new Vr,this.envSky.scale.setScalar(1e3),this.envSky.material.uniforms.showSunDisc.value=0,this.envScene=new Ns,this.envScene.add(this.envSky),this.cubeRT=new Ks($a,{type:Oi,generateMipmaps:!0,minFilter:At}),this.cubeCam=new Ms(1,5e3,this.cubeRT),i.uSkyCube.value=this.cubeRT.texture,this.sun=new fc(16777215,1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.2,this.sun.shadow.radius=2,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=1500,t.add(this.sun),this.hemi=new Ra(16777215,4473924,1),t.add(this.hemi);let r=(h=>()=>{h=h+1831565813|0;let u=Math.imul(h^h>>>15,1|h);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296})(1117),a=new Float32Array(3600*3),o=new Float32Array(3600*3);for(let h=0;h<3600;h++){let u=r()*1.08-.08,d=Math.sqrt(1-u*u),f=r()*Math.PI*2,p=Math.pow(r(),6)*.9+.1,b=r();a.set([Math.cos(f)*d*15e3,u*15e3,Math.sin(f)*d*15e3],h*3),o.set([p*(.85+.15*b),p*.92,p*(1.05-.15*b)],h*3)}let l=new Qe;l.setAttribute("position",new ze(a,3)),l.setAttribute("color",new ze(o,3)),this.stars=new Yn(l,new vn({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1})),this.stars.frustumCulled=!1,this.stars.renderOrder=-9,this.stars.visible=!1,t.add(this.stars);let c=document.createElement("canvas");c.width=c.height=128,this.moonCanvas=c,this.moon=new ks(new _s({map:new Ui(c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1})),this.moon.scale.setScalar(620),this.moon.renderOrder=-8,this.moon.visible=!1,this.moon.frustumCulled=!1,t.add(this.moon),this.night=0,this.moonDir=new C(0,-1,0),this.dir=new C(0,1,0),this.elevation=1,this.azimuth=0,this.clouds={coverage:.38,density:.45},this.cover=.35,this.time=0,this.sunRatio=3.2,this.exposureBase=.2,this.changed=!0,this._buf=new Uint16Array($a*$a*4),this._capAt=-1,this._dirty=!0,this._apply(rc(Math.PI,60*Math.PI/180)),this._capture(),this.refSky=this._readTop(),this.refLum=Math.max(pc(this.refSky),1e-4),this.sky.material.uniforms.sunPosition.value.set(0,1,0)}_syncUniforms(){let e=this.sky.material.uniforms,t=this.envSky.material.uniforms;for(let i of["turbidity","rayleigh","mieCoefficient","mieDirectionalG","cloudScale","cloudSpeed","cloudCoverage","cloudDensity","cloudElevation","time"])t[i].value=e[i].value;t.sunPosition.value.copy(e.sunPosition.value)}_apply(e){this.dir.set(e[0],e[1],e[2]).normalize();let t=this.sky.material.uniforms;t.sunPosition.value.copy(this.dir),t.turbidity.value=2.4,t.rayleigh.value=1.15,t.mieCoefficient.value=.004,t.mieDirectionalG.value=.82,t.cloudCoverage.value=this.clouds.coverage,t.cloudDensity.value=this.clouds.density,t.time.value=this.time}_capture(){this._syncUniforms();let e=this.renderer,t=e.toneMapping;e.toneMapping=Ki,this.cubeCam.update(e,this.envScene),e.toneMapping=t}_readTop(){this.renderer.readRenderTargetPixels(this.cubeRT,0,0,$a,$a,this._buf,2);let e=this._buf,t=[0,0,0],i=0;for(let n=0;n<e.length;n+=16)t[0]+=Us.fromHalfFloat(e[n]),t[1]+=Us.fromHalfFloat(e[n+1]),t[2]+=Us.fromHalfFloat(e[n+2]),i++;return t.map(n=>Math.min(Math.max(n/i,0),50))}_drawMoon(e,t){let i=this.moonCanvas.getContext("2d"),n=54;i.clearRect(0,0,128,128);let r=i.createRadialGradient(64,64,n*.8,64,64,64);r.addColorStop(0,"rgba(200,215,255,0.25)"),r.addColorStop(1,"rgba(200,215,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128),i.fillStyle="rgba(40,46,60,0.9)",i.beginPath(),i.arc(64,64,n,0,7),i.fill(),i.save(),i.beginPath(),i.arc(64,64,n,0,7),i.clip(),i.fillStyle="#f4f1e6";let a=1-2*e;i.beginPath(),i.arc(64,64,n,-Math.PI/2,Math.PI/2,!t),i.ellipse(64,64,Math.abs(a)*n,n,0,Math.PI/2,-Math.PI/2,a>0===t),i.fill(),i.fillStyle="rgba(150,145,130,0.35)";for(let[o,l,c]of[[50,50,9],[75,70,12],[60,82,6],[80,45,7]])i.beginPath(),i.arc(o,l,c,0,7),i.fill();i.restore(),this.moon.material.map.needsUpdate=!0}setTime(e){let t=Dp(e,this.site.lat,this.site.lon);this.moonDir.fromArray(rc(t.azimuth,t.elevation,this.site.gridConv)),this.moonInfo=t,this._drawMoon(t.fraction,t.waxing);let i=nc(e,this.site.lat,this.site.lon);this.azimuth=i.azimuth,this.elevation=i.elevation,this._apply(rc(i.azimuth,i.elevation,this.site.gridConv)),this._dirty=!0}_relight(){let e=this._readTop(),t=this.elevation,i=t*180/Math.PI,n=Math.max(Math.sin(t),0),r=v=>1/(Math.max(Math.sin(v),0)+.15*Math.pow(Math.max(v*180/Math.PI,0)+3.885,-1.253)),a=[.07,.125,.27],o=r(t),l=r(Math.PI/3),c=a.map(v=>Math.exp(-v*(o-l))),h=Ve.smoothstep(i,-1.2,2.5)*(1-.72*Ve.smoothstep(this.cover,.5,1)),u=this.sunRatio*Math.PI*this.refLum/Math.sin(Math.PI/3),d=c.map(v=>v*u*h);this.night=1-Ve.smoothstep(i,-12,-1);let f=this.dir;if(this.night>.5&&this.moonDir.y>.02){let v=u*.006*(.15+.85*this.moonInfo.fraction)*Ve.smoothstep(this.moonDir.y,.02,.2)*this.night*(1-.72*Ve.smoothstep(this.cover,.5,1));d=[.72*v,.82*v,1*v],f=this.moonDir}let p=Math.max(d[0],d[1],d[2],1e-6);this.sun.color.setRGB(d[0]/p,d[1]/p,d[2]/p),this.sun.intensity=p,this.sun.position.copy(f.y>.02?f:new C(f.x,.02,f.z).normalize()),this.sun.updateMatrixWorld();let b=[.012,.016,.028].map(v=>v*this.refLum/.3),g=e.map((v,S)=>Math.max(v,b[S])*Math.PI),m=pc(g),x=g.map(v=>m+(v-m)*.55),_=Math.max(x[0],x[1],x[2]);this.hemi.color.setRGB(x[0]/_,x[1]/_,x[2]/_),this.hemi.intensity=_;let y=x.map((v,S)=>.2*(v+d[S]*n));this.hemi.groundColor.setRGB(y[0]/_,y[1]/_,y[2]/_),this.U.uSunDir.value.copy(this.sun.position),this.U.uSunColor.value.set(d[0],d[1],d[2]),this.U.uAmbient.value.set(x[0],x[1],x[2]);let M=pc(x)+pc(d)*n,w=Math.PI*this.refLum*(1+this.sunRatio);this.renderer.toneMappingExposure=this.exposureBase*Ve.clamp(Math.pow(w/Math.max(M,1e-4),.72),.8,5+6*this.night)*(1-.5*this.night),this.changed=!0}update(e,t,i){this.time=t,this.sky.position.copy(i.position),this.stars.position.copy(i.position),this.stars.visible=this.night>.02,this.stars.material.opacity=this.night*(1-.8*this.cover),this.moon.visible=this.moonDir.y>-.02&&this.night>.05,this.moon.position.copy(i.position).addScaledVector(this.moonDir,15e3),this.moon.material.opacity=Math.min(1,this.night*1.5),this.U.uNight&&(this.U.uNight.value=this.night),this.sky.material.uniforms.time.value=t,(this._dirty||t-this._capAt>1.5)&&(this._capture(),this._capAt=t,this._dirty&&(this._relight(),this._dirty=!1))}setWeather(e,t){this.cover=e,this.clouds.coverage=.04+.86*e,this.clouds.density=.3+.5*e;let i=this.sky.material.uniforms;i.cloudCoverage.value=this.clouds.coverage,i.cloudDensity.value=this.clouds.density,i.cloudSpeed.value=2e-5*(.4+t/6),this._dirty=!0}setShadows(e,t){let i=this.sun.shadow,n=e>0;n&&i.mapSize.x!==e&&(i.mapSize.set(e,e),i.map&&(i.map.dispose(),i.map=null)),this.sun.castShadow!==n&&(this.sun.castShadow=n),t&&(i.camera.far=t),this.changed=!0}};var Ka=12,Op=3;async function kp(s,e){let t=s.manifest,i=t.hydro,n=t.frame.origin.h;if(!i||!s.has(i.baseWse?.asset)||!s.has(i.fill?.asset)||!s.has(i.flow?.asset))return null;let r=i.baseWse,a=i.fill,[o,l,c]=await Promise.all([s.arrayBuffer(r.asset).then(m=>Ys(m,r.w,r.h,r.scale,r.offset-n)),s.arrayBuffer(a.asset).then(m=>Ys(m,a.w,a.h,a.scale,a.offset)),s.imageBitmap(i.flow.asset,{colorSpaceConversion:"none"})]),h=ic(c).data,u=r.w,d=r.h,f=mi(r.bounds,t.frame.origin);E_(o,u,d,2);let p=new Float32Array(u*d*2),b=T_(l,u,d);for(let m=0;m<u*d;m++)p[m*2]=o[m],p[m*2+1]=b[m];let g=new ri(p,u,d,Yi,ai);return g.minFilter=g.magFilter=dt,g.needsUpdate=!0,e.uHydro.value=g,e.uHydroRect.value.set(f.x0,f.z0,1/f.w,1/f.h),e.uWater.value.y=1,{w:u,h:d,rect:f,cell:f.w/u,wse:o,fill:l,flow:h,hasSpeed:!!i.flow.speed}}function E_(s,e,t,i){let n=new Float32Array(s.length);for(let r=0;r<i;r++){for(let a=0;a<t;a++)for(let o=0,l=a*e;o<e;o++,l++)n[l]=.25*s[o>0?l-1:l]+.5*s[l]+.25*s[o<e-1?l+1:l];for(let a=0;a<t;a++)for(let o=0,l=a*e;o<e;o++,l++)s[l]=.25*n[a>0?l-e:l]+.5*n[l]+.25*n[a<t-1?l+e:l]}}function T_(s,e,t){let i=new Float32Array(s.length),n=new Float32Array(s.length);for(let r=0;r<t;r++)for(let a=0,o=r*e;a<e;a++,o++)i[o]=Math.min(s[a>0?o-1:o],s[o],s[a<e-1?o+1:o]);for(let r=0;r<t;r++)for(let a=0,o=r*e;a<e;a++,o++)n[o]=Math.min(i[r>0?o-e:o],i[o],i[r<t-1?o+e:o]);return n}function A_(s){return()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function R_(s=256){let e=A_(20261115),t=Math.PI*2,i=(b,g,m,x)=>{let _=new Float32Array(s*s),y=new Float32Array(s*s),M=new Float32Array(s*s);for(let w=0;w<b;w++){let v=g+(m-g)*e()*e(),S=e()*t,L=Math.round(v*Math.cos(S)),R=Math.round(v*Math.sin(S));!L&&!R&&(L=1);let N=Math.pow(Math.hypot(L,R),-x),O=e()*t;for(let B=0;B<s;B++)for(let I=0;I<s;I++){let X=t*(L*I+R*B)/s+O,j=Math.sin(X)*N,z=B*s+I;_[z]+=Math.cos(X)*N,y[z]-=j*L,M[z]-=j*R}}return{hgt:_,sx:y,sy:M}},n=i(26,2,30,1.25),r=i(14,2,14,.9),a=0,o=1/0,l=-1/0;for(let b=0;b<s*s;b++)a+=n.sx[b]*n.sx[b]+n.sy[b]*n.sy[b],o=Math.min(o,n.hgt[b]),l=Math.max(l,n.hgt[b]);let c=.33/Math.sqrt(a/(2*s*s)),h=Array.from({length:s*s},(b,g)=>g).sort((b,g)=>r.hgt[b]-r.hgt[g]),u=new Float32Array(s*s);h.forEach((b,g)=>{u[b]=g/(s*s-1)});let d=new Uint8Array(s*s*4),f=b=>Math.max(0,Math.min(255,Math.round(b*255)));for(let b=0;b<s*s;b++)d[b*4]=f(n.sx[b]*c*.5+.5),d[b*4+1]=f(n.sy[b]*c*.5+.5),d[b*4+2]=f((n.hgt[b]-o)/(l-o)),d[b*4+3]=f(u[b]);let p=new ri(d,s,s,oi,zt);return p.wrapS=p.wrapT=bn,p.minFilter=At,p.magFilter=dt,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,p}function C_(s){let{w:e,h:t,wse:i,fill:n,flow:r,cell:a}=s,o=e*t,l=new Float32Array(o),c=[],h=(b,g,m)=>{let x=Math.min(Math.max((m-b)/(g-b),0),1);return x*x*(3-2*x)};for(let b=1;b<t-1;b++)for(let g=1;g<e-1;g++){let m=b*e+g;if(n[m]>.6)continue;let x=Math.hypot(i[m+1]-i[m-1],i[m+e]-i[m-e])/(2*a);l[m]=Math.min(1,h(.002,.012,x)*.5+h(.05,.22,x)*.75),c.push(m)}let u=l.slice(),d=new Float32Array(o);for(let b=0;b<48;b++){for(let m of c){let x=r[m*4]/127.5-1,_=r[m*4+1]/127.5-1,y=Math.hypot(x,_)||1,M=m%e-x/y,w=(m/e|0)-_/y,v=Math.min(M|0,e-2),S=Math.min(w|0,t-2),L=M-v,R=w-S,N=S*e+v,O=(u[N]*(1-L)+u[N+1]*L)*(1-R)+(u[N+e]*(1-L)+u[N+e+1]*L)*R;d[m]=Math.max(l[m],.93*O)}let g=u;u=d,d=g}let f=new Uint8Array(o);for(let b of c)f[b]=Math.round(Math.min(u[b],1)*255);let p=new ri(f,e,t,Tn,zt);return p.minFilter=p.magFilter=dt,p.needsUpdate=!0,p}function P_(s,e,t=12){let{w:i,h:n}=s,r=Math.floor((i-1)/e)+1,a=Math.ceil((r-1)/t),o=[],l=new Int32Array(r*(Math.floor((n-1)/e)+1));for(let c=0;c<t;c++){l.fill(-1);for(let h of L_(s,e,c*a,Math.min((c+1)*a,r-1),l))o.push(h)}return o}function L_(s,e,t,i,n){let{w:r,h:a,wse:o,fill:l,rect:c,cell:h}=s,u=Math.floor((r-1)/e)+1,d=Math.floor((a-1)/e)+1,f=[],p=[],b=[],g=(_,y)=>{let M=y*u+_;return n[M]<0&&(n[M]=f.length/3,f.push(c.x0+(_*e+.5)*h,o[y*e*r+_*e],c.z0+(y*e+.5)*h)),n[M]};for(let _=0;_<d-1;_++)for(let y=t;y<i;y++){let M=1/0;for(let R=0;R<=e;R++){let N=(_*e+R)*r+y*e;for(let O=0;O<=e;O++)l[N+O]<M&&(M=l[N+O])}if(M>Ka+.5)continue;let w=g(y,_),v=g(y+1,_),S=g(y,_+1),L=g(y+1,_+1);(M<=Op?p:b).push(w,S,v,v,S,L)}let m=new ze(new Float32Array(f),3),x=[];for(let[_,y]of[[p,!1],[b,!0]]){if(!_.length)continue;let M=new Qe;M.setAttribute("position",m),M.setIndex(new ze(new Uint32Array(_),1)),M.computeBoundingSphere(),M.boundingSphere.radius+=Ka+10,M.userData.high=y,x.push(M)}return x}var I_=`
#include <common>
#include <shadowmap_pars_vertex>
uniform vec3 uWater;
varying vec3 vWp;
void main() {
  vec3 transformed = position + vec3(0.0, uWater.x, 0.0);
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vWp = worldPosition.xyz;
  // far away the coarse terrain mesh can close over the channel: lift the surface a little so the river stays visible
  worldPosition.y += smoothstep(500.0, 3500.0, distance(worldPosition.xyz, cameraPosition)) * 2.5;
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  vec3 transformedNormal = normalMatrix * vec3(0.0, 1.0, 0.0);
  #include <shadowmap_vertex>
}`,D_=`
#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vWp;
${ac}${ki}${oc}
uniform sampler2D uFlow;
uniform sampler2D uFoam;
uniform sampler2D uWaves;
uniform vec4 uFlowP;       // speed (m/s), flow map carries relative speed in B, time (s), turbidity
uniform vec4 uWaterFx;     // terrain reflections, caustics, wind ripple strength, mud (flood turbidity)
uniform vec3 uSunDir;
uniform vec3 uSunColor;    // sun irradiance at normal incidence
uniform vec3 uAmbient;     // sky irradiance on a horizontal surface

// foam noise smeared along the flow (a short line integral), so foam forms streaks rather than dots
float foamNoise(vec2 p, vec2 dir) {
  float s = texture(uWaves, (p - dir * 0.9) / 3.3).a + texture(uWaves, (p - dir * 0.3) / 3.3).a
          + texture(uWaves, (p + dir * 0.3) / 3.3).a + texture(uWaves, (p + dir * 0.9) / 3.3).a;
  return s * 0.25;
}

void main() {
  vec2 xz = vWp.xz;
  vec2 huv = (xz - uHydroRect.xy) * uHydroRect.zw;
  vec2 hy = texture(uHydro, huv).rg;
  float rise = uWater.x;
  if (hy.g > max(rise, 0.0) + 0.03) discard;             // not connected to the river at this level (river cells: fill 0)
  float surf = vWp.y;                                    // the drawn surface (vertex-interpolated), so shading and geometry agree
  float turb = texture(uFoam, huv).r;
  float depth = max(surf - heightAt(xz), turb * 0.12 - 0.02);   // weirs and riffles always carry a thin sheet
  if (depth <= 0.0) discard;
  vec3 P = vec3(xz.x, surf, xz.y);
  vec3 toCam = cameraPosition - P;
  float dist = length(toCam);
  vec3 vv = toCam / dist;
  float t = uFlowP.z;

  // ---- flow field -------------------------------------------------------
  vec4 fl = texture(uFlow, huv);
  vec2 fdir = fl.rg * 2.0 - 1.0;
  float flen = length(fdir);
  fdir = flen > 0.01 ? fdir / flen : vec2(1.0, 0.0);
  float vrel = mix(1.0, fl.b * 2.55, uFlowP.y);
  float speed = uFlowP.x * vrel * (0.25 + 0.75 * smoothstep(0.0, 0.4, depth)) * (1.0 - 0.65 * smoothstep(0.1, 1.2, hy.g));
  vec2 vel = fdir * speed;

  // ---- ripples: two phases advected along the flow, plus wind ripples ----
  const float CYCLE = 3.2;
  float pn = sgNoise(xz * 0.07);
  float p0 = fract(t / CYCLE + pn), p1 = fract(t / CYCLE + pn + 0.5);
  float w0 = 1.0 - abs(2.0 * p0 - 1.0), w1 = 1.0 - w0;
  vec2 a0 = xz - vel * (p0 - 0.5) * CYCLE, a1 = xz - vel * (p1 - 0.5) * CYCLE + 13.7;
  vec4 big = texture(uWaves, a0 / 7.3) * w0 + texture(uWaves, a1 / 7.3) * w1;
  vec4 mid = texture(uWaves, a0 / 2.1 + 0.31) * w0 + texture(uWaves, a1 / 2.1 + 0.31) * w1;
  vec2 wr = texture(uWaves, xz / 3.9 + vec2(0.021, 0.013) * t).rg + texture(uWaves, xz / 1.27 + vec2(-0.017, 0.026) * t + 0.5).rg - 1.0;
  float flowAmp = clamp(speed, 0.0, 3.0) * 0.20 + turb * 0.55 * clamp(uFlowP.x, 0.0, 1.5);
  vec2 slope = wr * (0.06 + 0.13 * uWaterFx.z) + ((big.rg * 2.0 - 1.0) * 0.6 + (mid.rg * 2.0 - 1.0) * 0.5) * flowAmp;
  slope *= mix(1.0, 0.3, smoothstep(250.0, 2200.0, dist));
  vec3 nn = normalize(vec3(-slope.x, 1.0, -slope.y));

  float ndv = max(dot(nn, vv), 0.0);
  float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
  float shadow = getShadowMask();
  float sunUp = max(uSunDir.y, 0.0);
  vec3 lightDown = uAmbient + uSunColor * sunUp * shadow;

  // ---- reflection: sky, replaced by terrain where the reflected ray hits a bank or bluff ----
  vec3 rr = reflect(-vv, nn);
  rr.y = max(rr.y, 0.02);
  rr = normalize(rr);
  vec3 refl = textureLod(uSkyCube, rr, 1.0).rgb;
  if (uWaterFx.x > 0.5) {
    float tt = 2.0;
    for (int i = 0; i < 9; i++) {
      vec3 q = P + rr * tt;
      if (heightAt(q.xz) > q.y) {
        vec3 gc = textureLod(uMacro, (q.xz - uMacroRect.xy) * uMacroRect.zw, 2.5).rgb;
        gc = mix(vec3(0.29), gc, uLayers.x);
        refl = mix(refl, gc * (uAmbient + uSunColor * sunUp * 0.55) * 0.3183, 0.88);
        break;
      }
      tt *= 1.75;
    }
  }

  // ---- refraction: the bed seen through the water ------------------------
  vec3 rf = refract(-vv, nn, 0.75);
  float ry = max(-rf.y, 0.3);
  vec2 off = clamp(rf.xz / ry * depth, vec2(-2.5), vec2(2.5));
  vec2 bxz = xz + off;
  float bedY = heightAt(bxz);
  float d2 = surf - bedY;
  if (d2 <= 0.0) { bxz = xz; d2 = depth; bedY = surf - depth; }
  float path = d2 / ry;
  float wetUnused;
  vec3 bedAlb = riverGround(imageryAt(bxz, dist, dFdx(xz), dFdy(xz)), bxz, bedY, wetUnused);
  bedAlb = mix(vec3(0.30, 0.29, 0.26), bedAlb, uLayers.x) * 0.7;          // wet rock is darker
  float caust = 0.0;
  if (uWaterFx.y > 0.5) {
    float c1 = texture(uWaves, bxz / 2.9 + vel * 0.03 * t + vec2(0.019, 0.011) * t).b;
    float c2 = texture(uWaves, bxz / 2.3 - vec2(0.013, -0.017) * t + 0.37).b;
    caust = pow(clamp(1.0 - abs(c1 - c2) * 3.2, 0.0, 1.0), 5.0) * (0.35 + 0.65 * sgNoise(bxz * 0.35 + t * 0.05));
    caust *= smoothstep(0.03, 0.3, d2) * exp(-d2 * 0.8) * (1.0 - smoothstep(40.0, 160.0, dist));
  }
  caust *= 1.0 - uWaterFx.w;
  vec3 bedLit = bedAlb * (uAmbient * 0.9 + uSunColor * sunUp * shadow * (0.85 + 1.1 * caust)) * 0.3183;
  float mud = uWaterFx.w;                                        // flood turbidity 0..1 (from the level)
  vec3 absorb = mix(vec3(0.70, 0.16, 0.42), vec3(1.6, 2.1, 3.0), mud) * uFlowP.w;
  vec3 trans = exp(-absorb * path);
  vec3 scatter = mix(vec3(0.020, 0.105, 0.050), vec3(0.20, 0.135, 0.07), mud) * lightDown * 0.3183;
  vec3 refr = bedLit * trans + scatter * (1.0 - trans);

  // ---- sun glint ---------------------------------------------------------
  vec3 hv = normalize(vv + uSunDir);
  float nh = max(dot(nn, hv), 0.0);
  float fh = 0.02 + 0.98 * pow(1.0 - max(dot(vv, hv), 0.0), 5.0);
  vec3 glint = uSunColor * shadow * fh * (pow(nh, 900.0) * 45.0 + pow(nh, 110.0) * 1.3) * step(0.001, uSunDir.y);

  // ---- foam ---------------------------------------------------------------
  float energy = turb * clamp(0.35 + 0.65 * uFlowP.x, 0.0, 1.6);
  float fn = mid.a * 0.6 + big.a * 0.4;
  float foam = 0.0;
  if (energy > 0.02) {
    float fl4 = foamNoise(a0, fdir) * w0 + foamNoise(a1, fdir) * w1;
    fn = clamp(((fl4 - 0.5) * 1.7 + 0.5) * 0.62 + big.a * 0.38, 0.0, 1.0);
    foam = smoothstep(0.95 - energy * 1.05, 1.30 - energy * 1.05, fn) * smoothstep(0.02, 0.10, energy);
  }
  foam = max(foam, (1.0 - smoothstep(0.0, 0.07, depth)) * smoothstep(0.25, 0.9, speed) * fn * 0.45);
  foam = clamp(foam, 0.0, 1.0) * (0.82 + 0.18 * fn);

  vec3 col = mix(refr, refl, fres) + glint;
  col = mix(col, vec3(0.90, 0.92, 0.90) * lightDown * 0.3183, foam);
  col = applyHaze(col, P);
  gl_FragColor = vec4(col, smoothstep(0.0, 0.09, depth));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,gc=class{constructor(e,t){this.hy=e,this.U=t,t.uFlow.value=new ri(new Uint8Array(e.flow.buffer,e.flow.byteOffset,e.flow.length),e.w,e.h,oi,zt),t.uFlow.value.minFilter=t.uFlow.value.magFilter=dt,t.uFlow.value.needsUpdate=!0,t.uFoam.value=C_(e),t.uWaves.value=R_(),t.uFlowP.value.y=e.hasSpeed?1:0;let i=Br.clone(Te.lights);Object.assign(i,t),this.material=new Vt({uniforms:i,vertexShader:I_,fragmentShader:D_,lights:!0,transparent:!0,depthWrite:!1}),this.mesh=new ht,this.mesh.name="water";for(let n of P_(e,3)){let r=new Ke(n,this.material);r.receiveShadow=!0,r.renderOrder=5,r.matrixAutoUpdate=!1,r.userData.high=n.userData.high,this.mesh.add(r)}this.setRise(0)}setRise(e){for(let t of this.mesh.children)t.userData.high&&(t.visible=e>Op-.1)}minRise(e,t,i,n=20){let r=1/0;for(let f=-n;f<=n;f++)for(let p=-n;p<=n;p++)r=Math.min(r,e.sample(t+p,i+f));let{w:a,h:o,rect:l,cell:c,wse:h}=this.hy,u=Math.min(a-1,Math.max(0,Math.floor((t-l.x0)/c))),d=Math.min(o-1,Math.max(0,Math.floor((i-l.z0)/c)));return r+.08-h[d*a+u]}surfaceAt(e,t){let{w:i,h:n,rect:r,cell:a,wse:o,fill:l}=this.hy,c=Math.floor((e-r.x0)/a),h=Math.floor((t-r.z0)/a);if(c<0||h<0||c>=i||h>=n)return-1/0;let u=h*i+c,d=this.U.uWater.value.x;return l[u]<=Math.max(d,0)?o[u]+d:-1/0}};async function Bp(s,e,t){let i=s.manifest,n=i.terrain.context,r=i.imagery.context;if(!n||!s.has(n.asset))return null;let[a,o]=await Promise.all([s.arrayBuffer(n.asset).then(x=>Ys(x,n.w,n.h,n.scale,n.offset-i.frame.origin.h)),r&&s.has(r.asset)?s.imageBitmap(r.asset):null]),l=mi(n.bounds,i.frame.origin),c=new Gr(a,n.w,n.h,l),h=new Mi({color:o?16777215:9079672,roughness:1,metalness:0});if(o){let x=new wt(o);x.colorSpace=gt,x.flipY=!1,x.minFilter=At,x.anisotropy=4,x.needsUpdate=!0,h.map=x}let u={value:new Ze(t.x0+6,t.z0+6,t.x0+t.w-6,t.z0+t.h-6)};h.onBeforeCompile=x=>{x.uniforms.uSkyCube=e.uSkyCube,x.uniforms.uHaze=e.uHaze,x.uniforms.uCore=u,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec4 uCore;
`+ki).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vWp.x > uCore.x && vWp.z > uCore.y && vWp.x < uCore.z && vWp.z < uCore.w) discard;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},h.customProgramCacheKey=()=>"sg-context-1";let d=new ht;d.name="context";let f=4,p=48,b=f*p,g=l.w/b,m=l.h/b;for(let x=0;x<f;x++)for(let _=0;_<f;_++){let y=new Float32Array((p+1)*(p+1)*3),M=new Float32Array((p+1)*(p+1)*2),w=new Uint16Array(p*p*6),v=0,S=0,L=0;for(let O=0;O<=p;O++)for(let B=0;B<=p;B++){let I=_*p+B,X=x*p+O,j=l.x0+I*g,z=l.z0+X*m;y[v++]=j,y[v++]=c.sample(j,z)-.6,y[v++]=z,M[S++]=I/b,M[S++]=X/b}for(let O=0;O<p;O++)for(let B=0;B<p;B++){let I=O*(p+1)+B,X=I+1,j=I+p+1,z=j+1;w[L++]=I,w[L++]=j,w[L++]=X,w[L++]=X,w[L++]=j,w[L++]=z}let R=new Qe;R.setAttribute("position",new ze(y,3)),R.setAttribute("uv",new ze(M,2)),R.setIndex(new ze(w,1)),R.computeVertexNormals();let N=new Ke(R,h);N.matrixAutoUpdate=!1,d.add(N)}return{group:d,hf:c}}function zp(s){let e=document.createElement("canvas");e.width=e.height=128,s(e.getContext("2d"));let t=new Ui(e);return t.colorSpace=gt,t}var bc=class{constructor(e,t,i,n){this.items=[],this.group=new ht,this.group.name="hotspots",e.add(this.group),this.labelRoot=i;let r=zp(c=>{c.fillStyle="#0d2b2a",c.beginPath(),c.arc(64,64,46,0,7),c.fill(),c.lineWidth=9,c.strokeStyle="#ffffff",c.stroke(),c.fillStyle="#5eead4",c.beginPath(),c.arc(64,64,20,0,7),c.fill()}),a=zp(c=>{c.lineWidth=7,c.strokeStyle="#5eead4",c.beginPath(),c.arc(64,64,58,0,7),c.stroke()}),o=new Hs(.5,.5,1,8,1,!0).translate(0,.5,0),l=new Tt({color:9434598,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1,fog:!1});for(let c of t){let h=new C().fromArray(c.position),u=new Ke(o,l);u.position.copy(h);let d=(g,m)=>new ks(new _s({map:g,transparent:!0,opacity:m,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1})),f=d(r,1),p=d(a,.8);f.renderOrder=21,p.renderOrder=20,u.renderOrder=19,this.group.add(u,f,p);let b=document.createElement("button");b.className="hs-label",b.type="button",b.textContent=c.title||c.id,b.addEventListener("click",g=>{g.stopPropagation(),n(c.id)}),i.appendChild(b),this.items.push({h:c,pos:h,beam:u,pin:f,ring:p,el:b,head:new C,sx:0,sy:0,on:!1})}this._v=new C,this.active=null}setVisible(e){this.group.visible=e,this.labelRoot.style.display=e?"":"none"}update(e,t,i,n){if(this.group.visible)for(let[r,a]of this.items.entries()){let o=e.position.distanceTo(a.pos),l=Ve.clamp(o*.045,3,90);a.head.copy(a.pos),a.head.y+=l,a.beam.scale.set(Ve.clamp(o*.0022,.12,5),l,Ve.clamp(o*.0022,.12,5)),a.pin.position.copy(a.head),a.ring.position.copy(a.head);let c=a.h.id===this.active?1.25:1;a.pin.scale.setScalar(.042*c);let h=(t*.55+r*.31)%1;a.ring.scale.setScalar(.042*c*(1+h*1.9)),a.ring.material.opacity=.85*(1-h)*(1-h);let u=this._v.copy(a.head).project(e);a.on=u.z>-1&&u.z<1&&Math.abs(u.x)<1.1&&Math.abs(u.y)<1.1,a.sx=(u.x*.5+.5)*i,a.sy=(-u.y*.5+.5)*n,a.el.style.display=a.on?"":"none",a.on&&(a.el.style.transform=`translate(${Math.round(a.sx+20)}px, ${Math.round(a.sy)}px) translateY(-50%)`),a.el.classList.toggle("active",a.h.id===this.active)}}pick(e,t,i=24){if(!this.group.visible)return null;let n=null,r=i;for(let a of this.items){let o=Math.hypot(a.sx-e,a.sy-t);a.on&&o<r&&(r=o,n=a.h.id)}return n}};function Hp(s,e,t){let i=document.createElement("canvas");i.width=s,i.height=e;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,s,e),n.globalCompositeOperation="lighter",n.lineCap=n.lineJoin="round",t(n);let r=new Ui(i);return r.flipY=!1,r.colorSpace=wi,r.minFilter=At,r.anisotropy=4,r}var xc=(s,e,t,i,n,r)=>{s.moveTo((e[0]-n)*t,(e[1]-r)*i);for(let a=2;a<e.length;a+=2)s.lineTo((e[a]-n)*t,(e[a+1]-r)*i)},vc=class{constructor(e,t,i){this.store=e,this.U=t,this.rect=i,this.vec=e.manifest.vectors||{},t.uOverlayRect.value.set(i.x0,i.z0,1/i.w,1/i.h)}has(e){return this.store.has(this.vec[e])}async roads(){return this._roads?this._roads:this._roads=(async()=>{let[e,t]=await Promise.all([this.has("roads")?this.store.json(this.vec.roads):null,this.has("trails")?this.store.json(this.vec.trails):null]),{x0:i,z0:n,w:r,h:a}=this.rect,o=1.5,l=Math.round(r/o),c=Math.round(a/o),h=l/r,u=c/a;this.U.uOverlay.value=Hp(l,c,d=>{let f=new Set(["motorway","trunk","primary","motorway_link","trunk_link"]);for(let p of e&&e.roads||[])d.strokeStyle=f.has(e.classes[p.c])?"#ff00ff":"#ff0000",d.lineWidth=Math.max(p.w||6,4.5)*h,d.beginPath(),xc(d,p.p,h,u,i,n),d.stroke();d.strokeStyle="#00ff00";for(let p of t&&t.trails||[])d.lineWidth=Math.max(p.w||2,3.2)*h,d.beginPath(),xc(d,p.p,h,u,i,n),d.stroke()})})()}async flood(){return this._flood?this._flood:this._flood=(async()=>{let e=await this.store.json(this.vec.floodZones),{x0:t,z0:i,w:n,h:r}=this.rect,a=3,o=Math.round(n/a),l=Math.round(r/a),c=o/n,h=l/r,u={x500:"#ff0000",sfha:"#00ff00",floodway:"#0000ff"};return this.U.uFlood.value=Hp(o,l,d=>{for(let f of e.zones||[])if(u[f.k]){d.fillStyle=u[f.k],d.beginPath(),xc(d,f.p,c,h,t,i),d.closePath();for(let p of f.h||[])xc(d,p,c,h,t,i),d.closePath();d.fill("evenodd")}}),e})()}},_c=class{constructor(e,t,i){this.root=e,this.items=t.filter(n=>n.k!=="hotspot").map(n=>{let r=document.createElement("span");return r.className=`map-label k-${n.k}`,r.textContent=n.t,r.style.display="none",e.appendChild(r),{l:n,el:r,pos:new C(n.x,i(n.x,n.z)+4,n.z),on:!1,w:7*String(n.t).length+14}}).sort((n,r)=>n.l.pr-r.l.pr),this.visible=!1,this._v=new C,this._at=0,this.reach=[0,1e9,6e3,2600,1300,650]}setVisible(e){if(this.visible=e,!e)for(let t of this.items)t.el.style.display="none",t.on=!1}update(e,t,i,n){if(!this.visible)return;let r=n-this._at>150;r&&(this._at=n);let a=[];for(let o of this.items){if(!r&&!o.on)continue;let l=this._v.copy(o.pos).project(e),c=l.z>-1&&l.z<1&&Math.abs(l.x)<1&&Math.abs(l.y)<1,h=(l.x*.5+.5)*t,u=(-l.y*.5+.5)*i;if(c&&r){if(c=e.position.distanceTo(o.pos)<(this.reach[o.l.pr]||650)&&a.length<60,c){for(let d of a)if(Math.abs(d[0]-h)<(d[2]+o.w)/2&&Math.abs(d[1]-u)<18){c=!1;break}}c&&a.push([h,u,o.w])}(r||!c)&&c!==o.on&&(o.on=c,o.el.style.display=c?"":"none"),o.on&&(o.el.style.transform=`translate(${Math.round(h)}px, ${Math.round(u)}px) translate(-50%, -50%)`)}}};var Gp={type:"change"},Au={type:"start"},Wp={type:"end"},yc=new xn,Vp=new vi,F_=Math.cos(70*Ve.DEG2RAD),Qt=new C,Ci=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tu=1e-6,Mc=class extends Fa{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:cn.ROTATE,TWO:cn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new jt,this._lastTargetPosition=new C,this._quat=new jt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wn,this._sphericalDelta=new wn,this._scale=1,this._panOffset=new C,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new C,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U_.bind(this),this._onPointerDown=N_.bind(this),this._onPointerUp=O_.bind(this),this._onContextMenu=W_.bind(this),this._onMouseWheel=z_.bind(this),this._onKeyDown=H_.bind(this),this._onTouchStart=G_.bind(this),this._onTouchMove=V_.bind(this),this._onMouseDown=k_.bind(this),this._onMouseMove=B_.bind(this),this._interceptControlDown=q_.bind(this),this._interceptControlUp=X_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gp),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Ci:i>Math.PI&&(i-=Ci),n<-Math.PI?n+=Ci:n>Math.PI&&(n-=Ci),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(yc.origin.copy(this.object.position),yc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yc.direction))<F_?this.object.lookAt(this.target):(Vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),yc.intersectPlane(Vp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tu||this._lastTargetPosition.distanceToSquared(this.target)>Tu?(this.dispatchEvent(Gp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ci/60*this.autoRotateSpeed*e:Ci/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Qt.copy(n).sub(this.target);let r=Qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function N_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function U_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function O_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wp),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function k_(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=pt.DOLLY;break;case $i.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pt.ROTATE}break;case $i.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Au)}function B_(s){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function z_(s){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(s.preventDefault(),this.dispatchEvent(Au),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Wp))}function H_(s){this.enabled!==!1&&this._handleKeyDown(s)}function G_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case cn.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(s),this.state=pt.TOUCH_ROTATE;break;case cn.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(s),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case cn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=pt.TOUCH_DOLLY_PAN;break;case cn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Au)}function V_(s){switch(this._trackPointer(s),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=pt.NONE}}function W_(s){this.enabled!==!1&&s.preventDefault()}function q_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function X_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ru=new vi,Sc=new ji,qr=new Ae,Cu=new C,wc=class extends Mc{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:$i.PAN,MIDDLE:$i.DOLLY,RIGHT:$i.ROTATE},this.touches={ONE:cn.PAN,TWO:cn.DOLLY_ROTATE},this._panWorldStart=new C}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ru.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();qr.x=(e.clientX-i.left)/i.width*2-1,qr.y=-((e.clientY-i.top)/i.height)*2+1,Sc.setFromCamera(qr,this.object),Sc.ray.intersectPlane(Ru,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let i=this.domElement.getBoundingClientRect();qr.x=(e.clientX-i.left)/i.width*2-1,qr.y=-((e.clientY-i.top)/i.height)*2+1,Sc.setFromCamera(qr,this.object),Sc.ray.intersectPlane(Ru,Cu)&&(Cu.sub(this._panWorldStart),this._panOffset.copy(Cu).negate(),this.update())}};var j_=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,Ec=class{constructor(e,t,i,n){this.camera=e,this.bounds=i,this.groundAt=n;let r=this.controls=new wc(e,t);r.enableDamping=!0,r.dampingFactor=.09,r.screenSpacePanning=!1,r.zoomToCursor=!0,r.minDistance=6,r.maxDistance=7e3,r.maxPolarAngle=Math.PI*.492,r.rotateSpeed=.55,r.zoomSpeed=1.1,r.listenToKeyEvents(window),this.clearance=1.7,this.fly=null,this._sph=new wn,this._o=new C;let a=()=>{this.fly&&this._endFly(!1)};t.addEventListener("pointerdown",a),t.addEventListener("wheel",a,{passive:!0})}get target(){return this.controls.target}set(e,t){this.camera.position.fromArray(e),this.controls.target.fromArray(t),this._constrain(1),this.controls.update()}flyTo(e,t,i){let n=this.camera,r=this.controls.target.clone(),a=new C().fromArray(t),o=new wn().setFromVector3(this._o.copy(n.position).sub(r)),l=new wn().setFromVector3(this._o.fromArray(e).sub(a)),c=l.theta-o.theta;c-=Math.round(c/(2*Math.PI))*2*Math.PI;let h=r.distanceTo(a);this.fly={t:0,dur:Ve.clamp(1.3+h/900+Math.abs(Math.log(l.radius/o.radius))*.35,1.4,3.8),t0:r,t1:a,s0:o,s1:l,dth:c,bump:Ve.clamp(h/(o.radius+l.radius)*.55,0,1.6),onDone:i},this.controls.enabled=!1}_endFly(e){let t=this.fly;this.fly=null,this.controls.enabled=!0,this.controls.update(),t.onDone&&t.onDone(e)}northUp(){let e=this.controls.target,t=this._o.copy(this.camera.position).sub(e),i=Math.hypot(t.x,t.z);this.flyTo([e.x,e.y+t.y,e.z+Math.max(i,1)],[e.x,e.y,e.z])}heading(){let e=this.controls.target,t=this.camera.position;return(Math.atan2(e.x-t.x,-(e.z-t.z))*180/Math.PI+360)%360}_constrain(e){let t=this.controls.target,i=this.camera.position,n=this.bounds,r=Ve.clamp(t.x,n.x0,n.x1)-t.x,a=Ve.clamp(t.z,n.z0,n.z1)-t.z;(r||a)&&(t.x+=r,t.z+=a,i.x+=r,i.z+=a);let o=(this.groundAt(t.x,t.z)-t.y)*e;Math.abs(o)>.001&&(t.y+=o,i.y+=o);let l=this.groundAt(i.x,i.z)+this.clearance;i.y<l&&(i.y=l)}update(e,t=e){let i=this.camera,n=this.fly;if(n){n.t=Math.min(1,n.t+t/n.dur);let o=j_(n.t),l=this._sph;this.controls.target.lerpVectors(n.t0,n.t1,o),l.radius=Math.exp(Ve.lerp(Math.log(n.s0.radius),Math.log(n.s1.radius),o))*(1+n.bump*Math.sin(Math.PI*o)),l.theta=n.s0.theta+n.dth*o,l.phi=Ve.lerp(n.s0.phi,n.s1.phi,o),i.position.setFromSpherical(l).add(this.controls.target);let c=this.groundAt(i.position.x,i.position.z)+this.clearance;i.position.y<c&&(i.position.y=c),i.lookAt(this.controls.target),n.t>=1&&this._endFly(!0)}else this.controls.update(e),this._constrain(Math.min(1,e*6)),i.lookAt(this.controls.target);let r=i.position.y-this.groundAt(i.position.x,i.position.z),a=Ve.clamp(Math.min(r,i.position.distanceTo(this.controls.target))*.05,.3,20);Math.abs(a-i.near)>i.near*.08&&(i.near=a,i.updateProjectionMatrix())}};var ot=s=>String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function un(s){return ot(s).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>").replace(/`([^`]+)`/g,"<code>$1</code>")}function Tc(s){return String(s||"").trim().split(/\n\s*\n/).map(e=>{let t=e.split(`
`).map(i=>i.trim()).filter(Boolean);return t.length?t.every(i=>/^[-*]\s+/.test(i))?"<ul>"+t.map(i=>`<li>${un(i.replace(/^[-*]\s+/,""))}</li>`).join("")+"</ul>":t.every(i=>/^\d+[.)]\s+/.test(i))?"<ol>"+t.map(i=>`<li>${un(i.replace(/^\d+[.)]\s+/,""))}</li>`).join("")+"</ol>":/^#{1,4}\s+/.test(t[0])&&t.length===1?`<h4>${un(t[0].replace(/^#{1,4}\s+/,""))}</h4>`:`<p>${t.map(un).join("<br>")}</p>`:""}).join("")}var $_=[{id:"imagery",label:"Imagery"},{id:"hillshade",label:"Hillshade"},{id:"water",label:"River"},{id:"hotspots",label:"Hotspots"},{id:"green",label:"Green season"},{id:"buildings",label:"Buildings",soon:!0},{id:"trees",label:"Trees",soon:!0},{id:"roads",label:"Roads",soon:!0},{id:"flood",label:"Flood zones",soon:!0},{id:"contours",label:"Contours",soon:!0},{id:"labels",label:"Labels",soon:!0}],K_=s=>{let e=Math.floor(s/60),t=Math.round(s%60);return`${(e+11)%12+1}:${String(t).padStart(2,"0")} ${e<12?"AM":"PM"}`},Y_=["N","NE","E","SE","S","SW","W","NW"],Pu=s=>typeof s=="string"?s:s&&typeof s=="object"?[s.label||s.title||s.what||s.name,s.note||s.body||s.text||s.detail||s.why].filter(Boolean).join(" — "):String(s??""),Ac=class{constructor(e,t,i,n){this.state=i,this.on=n,this.man=t,e.innerHTML=`
<div class="view"></div>
<div class="labels"></div>
<aside class="panel">
  <header>
    <div><h1>${ot(t.title||"Scene")}</h1><p class="sub">${ot(t.place||"")}</p></div>
    <button class="icon-btn" data-act="help" aria-label="About and help" title="About, glossary, sources">?</button>
    <button class="icon-btn" data-act="collapse" aria-label="Collapse panel" title="Collapse panel">&#8722;</button>
  </header>
  <div class="panel-body">
    <section><h2>Layers</h2><div class="layers"></div>
      <div class="tint"><span>Tint</span><div class="seg" id="ui-tint" role="group" aria-label="Terrain tint"><button type="button" data-t="0">Off</button><button type="button" data-t="1">Elevation</button><button type="button" data-t="2">Slope</button></div></div>
      <div class="legend" hidden></div>
    </section>
    <section><h2>Live conditions</h2>
      <label class="check"><input type="checkbox" id="ui-live"> Follow the live gauge and weather</label>
      <p class="note" id="ui-live-out">Checking…</p>
      <button class="chip small" id="ui-history" type="button" hidden>Gauge history ▸</button>
      <div class="slider"><label for="ui-clouds">Clouds</label><input type="range" id="ui-clouds" min="0" max="100" step="1"><output id="ui-clouds-out"></output></div>
      <div class="slider"><label for="ui-wind">Wind</label><input type="range" id="ui-wind" min="0" max="40" step="1"><output id="ui-wind-out"></output></div>
    </section>
    <section><h2>Time of day</h2>
      <div class="slider"><input type="range" id="ui-time" min="0" max="1439" step="1" aria-label="Time of day"><output id="ui-time-out"></output></div>
      <div class="row"><input type="date" id="ui-date" aria-label="Date"><button class="chip" id="ui-now" type="button">Now</button><span class="muted" id="ui-sun"></span></div>
    </section>
    <section><h2>River</h2>
      <div class="slider"><label for="ui-rise">Water level</label><input type="range" id="ui-rise" min="-0.3" max="12" step="0.01"><output id="ui-rise-out"></output></div>
      <div class="slider"><label for="ui-speed">Flow speed</label><input type="range" id="ui-speed" min="0" max="3" step="0.01"><output id="ui-speed-out"></output></div>
      <div class="presets" id="ui-presets"></div>
      <p class="note">Moving a slider takes over from the live gauge. Higher levels are illustrative, not a hydraulic model.</p>
    </section>
    <section><h2>Places</h2><div class="places"></div></section>
    <section><h2>Tools</h2>
      <div class="row"><button class="chip" id="ui-measure" type="button" aria-pressed="false">Measure</button><span class="muted" id="ui-measure-hint"></span></div>
    </section>
    <section><h2>View</h2>
      <div class="seg" id="ui-quality" role="group" aria-label="Quality">
        <button type="button" data-q="mobile">Mobile</button><button type="button" data-q="low">Low</button><button type="button" data-q="medium">Medium</button><button type="button" data-q="high">High</button>
      </div>
      <label class="check"><input type="checkbox" id="ui-debug"> Performance readout</label>
      <button class="chip" id="ui-vr" type="button" title="Quest: left stick glide · right stick turn / fly · hold right trigger to teleport · both grips to zoom · A life size · B next hotspot · Y controls" hidden>Enter VR</button>
    </section>
  </div>
</aside>
<button class="compass" type="button" title="Compass — click for north up" aria-label="Compass, click for north up">
  <svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46" class="c-ring"/><g class="c-needle"><path d="M0-38 L10 0 L-10 0Z" class="c-n"/><path d="M0 38 L10 0 L-10 0Z" class="c-s"/><text y="-12" text-anchor="middle" class="c-t">N</text></g></svg>
</button>
<aside class="card evcard" hidden aria-live="polite"></aside>
<aside class="card" hidden aria-live="polite"></aside>
<div class="stats" hidden></div>
<div class="tip" hidden></div>
<div class="tourbar" hidden role="group" aria-label="Guided tour"><span class="tour-label"></span><button type="button" data-tour="pause">Pause</button><button type="button" data-tour="next">Next</button><button type="button" data-tour="stop">End</button></div>
<aside class="measure" hidden></aside>
<div class="timeline" hidden role="group" aria-label="Gauge history"><button type="button" class="icon-btn" data-tl="play" aria-label="Play">&#9654;</button><div class="tl-wrap"><svg class="tl-chart" viewBox="0 0 600 64" preserveAspectRatio="none" aria-label="River level over the gauge record"></svg><div class="tl-info"><b class="tl-date"></b> <span class="tl-val"></span></div></div><button type="button" class="icon-btn" data-tl="close" aria-label="Close">&#215;</button></div>
<div class="replay" hidden role="group" aria-label="Flood replay"><div class="rp-top"><button type="button" class="icon-btn" data-rp="play" aria-label="Pause">&#10074;&#10074;</button><button type="button" class="chip small" data-rp="speed" title="Playback speed (1× ≈ one hour of the event every 4 seconds)">1×</button><div class="rp-info"><b class="rp-date"></b> <span class="rp-val"></span><span class="rp-gt"></span></div><button type="button" class="chip small rp-tag" data-rp="method" title="An estimate, not a measurement: open how this was reconstructed">Illustrative<span class="rp-long"> reconstruction</span></button><button type="button" class="chip small" data-rp="end">End</button></div><div class="rp-wrap"><svg class="rp-chart" viewBox="0 0 600 80" preserveAspectRatio="none" aria-label="Replay hydrograph: river level and rain; drag to scrub"></svg><div class="rp-marks"></div></div></div>
<aside class="help" hidden></aside>
<div class="badge" hidden></div>
<footer class="attr"></footer>
<div class="loading"><div class="spinner"></div><p>Loading…</p><div class="bar"><i></i></div></div>
<div class="stream" hidden></div>`;let r=p=>e.querySelector(p);this.view=r(".view"),this.labels=r(".labels"),this.card=r(".card"),this.stats=r(".stats"),this.needle=r(".c-needle"),this.loading=r(".loading"),this.panel=r(".panel");let a=r(".layers");this.rows={},this.legend=r(".legend");for(let p of $_){let b=document.createElement("label");b.className="layer"+(p.soon?" soon":""),b.innerHTML=`<input type="checkbox" ${p.soon?"disabled":""} ${i.layers[p.id]?"checked":""}><span class="sw"></span><span class="name">${ot(p.label)}</span>`,p.soon&&(b.title="Arrives when its data is in the scene"),p.id==="water"&&(this.waterRow=b),this.rows[p.id]=b,b.querySelector("input").addEventListener("change",g=>{i.layers[p.id]=g.target.checked,n.layer(p.id,g.target.checked)}),a.appendChild(b)}this.time=r("#ui-time"),this.timeOut=r("#ui-time-out"),this.date=r("#ui-date"),this.sunOut=r("#ui-sun"),this.time.addEventListener("input",()=>{i.minutes=+this.time.value,n.time()}),this.date.addEventListener("change",()=>{let p=this.date.value.split("-").map(Number);p.length===3&&p[0]&&([i.y,i.m,i.d]=p,n.time())}),r("#ui-now").addEventListener("click",()=>n.now()),this.rise=r("#ui-rise"),this.riseOut=r("#ui-rise-out"),this.speed=r("#ui-speed"),this.speedOut=r("#ui-speed-out");let o=()=>{i.live&&(i.live=!1,this.liveBox.checked=!1,n.live())};this.rise.addEventListener("input",()=>{i.rise=+this.rise.value,o(),this.syncRiver(),n.river()}),this.speed.addEventListener("input",()=>{i.speed=+this.speed.value,o(),this.syncRiver(),n.river()}),this.liveBox=r("#ui-live"),this.liveOut=r("#ui-live-out"),this.liveBox.checked=i.live,this.liveBox.addEventListener("change",()=>{i.live=this.liveBox.checked,n.live()}),this.clouds=r("#ui-clouds"),this.cloudsOut=r("#ui-clouds-out"),this.wind=r("#ui-wind"),this.windOut=r("#ui-wind-out"),this.clouds.addEventListener("input",()=>{i.clouds=+this.clouds.value,o(),this.syncSky(),n.sky()}),this.wind.addEventListener("input",()=>{i.wind=+this.wind.value,o(),this.syncSky(),n.sky()}),this.syncSky(),this.rise.addEventListener("dblclick",()=>{i.rise=0,this.syncRiver(),n.river()});let l=r(".places"),c=(p,b)=>{let g=document.createElement("button");g.type="button",g.className="chip",g.textContent=p,g.addEventListener("click",b),l.appendChild(g)};c("▶ Tour",()=>n.tour());for(let p of t.events||[]){let b=new Date(Date.parse(p.start)||0).toLocaleString("en-US",{timeZone:"America/Chicago",month:"long",year:"numeric"});p.label=`Flood of ${b}`,c(`▶ ${p.label}`,()=>n.replay(p.id)),l.lastChild.title=`${p.title} — an illustrative replay of the river, rain and sky`}c("Overview",()=>n.overview());for(let p of t.hotspots||[])c(p.title||p.id,()=>n.hotspot(p.id));this.tint=r("#ui-tint"),this.tint.addEventListener("click",p=>{let b=p.target.dataset.t;b!==void 0&&(i.tint=+b,this.syncTint(),n.tint())}),this.syncTint(),this.quality=r("#ui-quality"),this.quality.addEventListener("click",p=>{let b=p.target.dataset.q;b&&(i.quality=b,i.qualityChosen=!0,this.syncQuality(),n.quality())});let h=r("#ui-debug");h.checked=i.debug,h.addEventListener("change",()=>{i.debug=h.checked,this.stats.hidden=!i.debug,n.debug()}),this.stats.hidden=!i.debug,r("[data-act=collapse]").addEventListener("click",p=>{let b=this.panel.classList.toggle("collapsed");p.currentTarget.innerHTML=b?"+":"&#8722;"}),r(".compass").addEventListener("click",()=>n.north()),r("[data-act=help]").addEventListener("click",()=>n.help()),this.vrBtn=r("#ui-vr"),this.vrBtn.addEventListener("click",()=>n.vr()),this.measureBtn=r("#ui-measure"),this.measureHint=r("#ui-measure-hint"),this.measureBtn.addEventListener("click",()=>n.measure()),this.tourEl=r(".tourbar"),this.tourEl.addEventListener("click",p=>{let b=p.target.dataset.tour;b&&n.tourCtl(b)}),this.measureEl=r(".measure"),this.helpEl=r(".help"),this.presetEl=r("#ui-presets"),this.tlEl=r(".timeline"),this.tlSvg=r(".tl-chart"),this.histBtn=r("#ui-history"),this.histBtn.addEventListener("click",()=>n.timeline(!0)),this.tlEl.addEventListener("click",p=>{let b=p.target.closest("[data-tl]")?.dataset.tl;b==="close"&&n.timeline(!1),b==="play"&&n.tlPlay()});let u=p=>{let b=this.tlSvg.getBoundingClientRect();n.scrub(Math.min(Math.max((p.clientX-b.left)/b.width,0),1))};this.tlSvg.addEventListener("pointerdown",p=>{this.tlSvg.setPointerCapture(p.pointerId),this.tlDrag=!0,u(p)}),this.tlSvg.addEventListener("pointermove",p=>{this.tlDrag&&u(p)}),this.tlSvg.addEventListener("pointerup",()=>{this.tlDrag=!1}),this.rpEl=r(".replay"),this.rpSvg=r(".rp-chart"),this.evCard=r(".evcard"),this.rpEl.addEventListener("click",p=>{let b=p.target.closest("[data-rp]")?.dataset.rp;b&&n.replayCtl(b)});let d=(p,b)=>{let g=this.rpSvg.getBoundingClientRect();n.replaySeek(Math.min(Math.max((p.clientX-g.left)/g.width,0),1),b)};this.rpSvg.addEventListener("pointerdown",p=>{this.rpSvg.setPointerCapture(p.pointerId),this.rpDrag=!0,d(p,!1)}),this.rpSvg.addEventListener("pointermove",p=>{this.rpDrag&&d(p,!1)});let f=p=>{this.rpDrag&&(this.rpDrag=!1,d(p,!0))};if(this.rpSvg.addEventListener("pointerup",f),this.rpSvg.addEventListener("pointercancel",f),this.presetEl.addEventListener("click",p=>{let b=p.target.dataset.rise;b!==void 0&&n.preset(+b)}),r(".attr").textContent=(t.attribution||[]).join(" · "),t.stub){let p=r(".badge");p.hidden=!1,p.textContent="Stub terrain — procedural, not real data"}window.innerWidth<720&&(this.panel.classList.add("collapsed"),r("[data-act=collapse]").innerHTML="+"),this.syncRiver(),this.syncQuality()}syncTime(e,t){let i=this.state;this.time.value=i.minutes,this.timeOut.textContent=K_(i.minutes),this.date.value=`${i.y}-${String(i.m).padStart(2,"0")}-${String(i.d).padStart(2,"0")}`,this.sunOut.textContent=e>-.8?`Sun ${Math.round(e)}° up, ${Y_[Math.round(t/45)%8]}`:"Sun below the horizon"}syncRiver(){let e=this.state;this.rise.value=e.rise,this.speed.value=e.speed,this.riseOut.textContent=Math.abs(e.rise)<.005?"base level":`${e.rise>0?"+":"−"}${Math.abs(e.rise).toFixed(2)} m`,this.speedOut.textContent=`${e.speed.toFixed(2)} m/s`}setRiverAvailable(e){e||(this.waterRow.classList.add("soon"),this.waterRow.title="No river data in this scene yet",this.waterRow.querySelector("input").disabled=!0,this.waterRow.querySelector("input").checked=!1,this.rise.disabled=this.speed.disabled=!0,this.rise.closest("section").querySelector(".note").textContent="This scene was packed before the river rasters (water surface, fill, flow) existed, so there is no water to draw yet.")}enableLayer(e,t){let i=this.rows[e];i.classList.remove("soon"),i.title=t||"",i.querySelector("input").disabled=!1}tip(e,t,i){let n=this.tipEl||(this.tipEl=this.view.parentElement.querySelector(".tip"));n.hidden=!e,e&&(n.textContent=e,n.style.transform=`translate(${Math.round(t+14)}px, ${Math.round(i-10)}px)`)}setPresets(e){this.presets=e,this.presetEl.innerHTML=e.map(t=>`<button type="button" class="chip small" data-rise="${t.rise}" title="${ot(t.title||"")}">${ot(t.label)}</button>`).join("")}setTimeline(e,t){this.tlChart=e,this.tlMaxLabel=t,this.histBtn.hidden=!1,this.tlSvg.innerHTML=this.chartSvg(e)+`<line class="tl-cursor" x1="0" x2="0" y1="0" y2="${e.h}"/>`}chartSvg(e){return`<path d="${e.band}" class="tl-band"/><path d="${e.line}" class="tl-line"/><circle cx="${e.max[0]}" cy="${e.max[1]}" r="3.5" class="tl-max"/><text x="${Math.min(e.max[0]+6,e.w-4)}" y="${Math.max(e.max[1]+4,11)}" class="tl-maxt" text-anchor="${e.max[0]>e.w*.7?"end":"start"}">${ot(this.tlMaxLabel||"")}</text>`}showTimeline(e){this.tlEl.hidden=!e}tlCursor(e,t,i,n){let r=this.tlSvg.querySelector(".tl-cursor");if(r){let a=(e*this.tlChart.w).toFixed(1);r.setAttribute("x1",a),r.setAttribute("x2",a)}this.tlEl.querySelector(".tl-date").textContent=t,this.tlEl.querySelector(".tl-val").textContent=i,this.tlEl.querySelector("[data-tl=play]").innerHTML=n?"&#10074;&#10074;":"&#9654;"}setLayerHelp(e){for(let[t,i]of Object.entries(e))this.rows[t]&&i&&(this.rows[t].title=String(i).replace(/[*_`#]/g,""));e.tint&&(this.tint.title=String(e.tint).replace(/[*_`#]/g,""))}tour(e,t){this.tourEl.hidden=e===null,e!==null&&(this.tourEl.querySelector(".tour-label").textContent=e,this.tourEl.querySelector("[data-tour=pause]").textContent=t?"Resume":"Pause")}replay(e,t,i){if(this.rpEl.hidden=!e,!e)return;let n=600,r=80,a=e.ms.length,o=e.t1-e.t0,l=Math.max(e.maxRise,t||0,1)*1.1,c=Math.max(e.maxRain,25),h=m=>(m-e.t0)/o*n,u=m=>r-3-Math.max(m,0)/l*(r-10);this.rpX=h;let d="";for(let m=0;m<a;m++){let x=e.rain[m];if(!(x>.05))continue;let _=h(m?(e.ms[m-1]+e.ms[m])/2:e.ms[0]),y=h(m<a-1?(e.ms[m]+e.ms[m+1])/2:e.ms[a-1]);d+=`M${_.toFixed(1)} 0h${Math.max(y-_-.6,.6).toFixed(1)}v${(x/c*r*.4).toFixed(1)}h${(-Math.max(y-_-.6,.6)).toFixed(1)}Z`}let f=e.ms.map((m,x)=>`${h(m).toFixed(1)},${u(e.rise[x]).toFixed(1)}`),p=`<path d="${d}" class="rp-rain"/><path d="M${h(e.ms[0]).toFixed(1)},${r} L${f.join(" L")} L${h(e.ms[a-1]).toFixed(1)},${r}Z" class="rp-area"/><polyline points="${f.join(" ")}" class="rp-line"/>`;t&&(p+=`<line x1="0" x2="${n}" y1="${u(t).toFixed(1)}" y2="${u(t).toFixed(1)}" class="rp-ref"/>`);for(let m of e.beats)p+=`<line x1="${h(m.ms).toFixed(1)}" x2="${h(m.ms).toFixed(1)}" y1="${r-5}" y2="${r}" class="rp-beat"/>`;p+=`<line class="rp-cursor" x1="0" x2="0" y1="0" y2="${r}"/>`,this.rpSvg.innerHTML=p;let b=t?`<span class="rp-reflab${u(t)<r*.3?" below":""}" style="top:${(u(t)/r*100).toFixed(1)}%">1 % flood (FEMA)</span>`:"",g=new Intl.DateTimeFormat("en-US",{timeZone:i,hour:"numeric",hourCycle:"h23"});for(let m=Math.ceil(e.t0/36e5)*36e5;m<e.t1;m+=36e5)+g.format(new Date(m))==0&&(b+=`<span class="rp-day" style="left:${(h(m)/n*100).toFixed(2)}%">${ot(new Date(m).toLocaleDateString("en-US",{timeZone:i,weekday:"short",month:"short",day:"numeric"}))}</span>`);this.rpEl.querySelector(".rp-marks").innerHTML=b}replayState(e,t,i,n,r,a){let o=this.rpSvg.querySelector(".rp-cursor");if(o){let f=(e*600).toFixed(1);o.setAttribute("x1",f),o.setAttribute("x2",f)}let l=this.rpEl.querySelector(".rp-date"),c=this.rpEl.querySelector(".rp-val"),h=this.rpEl.querySelector("[data-rp=play]");l.textContent!==t&&(l.textContent=t),c.textContent!==i&&(c.textContent=i);let u=this.rpEl.querySelector(".rp-gt");u.textContent!==(a||"")&&(u.textContent=a||"");let d=n?"Pause":"Play";h.getAttribute("aria-label")!==d&&(h.setAttribute("aria-label",d),h.innerHTML=n?"&#10074;&#10074;":"&#9654;"),this.rpEl.querySelector("[data-rp=speed]").textContent=`${r}×`}replayCard(e){if(!e){this.evCard.hidden=!0,this.evCard.innerHTML="";return}let t=n=>n&&typeof n.url=="string"&&/^https?:\/\//.test(n.url)?`<a href="${ot(n.url)}" target="_blank" rel="noopener noreferrer">${ot(n.label||n.url)}</a>`:n?ot(n.label||""):"",i=`<header><div><p class="kicker">Illustrative reconstruction</p><h2>${ot(e.title)}</h2><p class="sub">${ot(e.when)}</p></div><button class="icon-btn" data-act="evclose" aria-label="Hide caption" title="Hide caption">&#215;</button></header><div class="card-body">`;i+=Tc(e.caption||""),e.source&&(i+=`<p class="ev-src">Source: ${t(e.source)}</p>`),i+=`<details class="ev-method"${e.open?" open":""}><summary>How this replay was reconstructed</summary>${Tc(e.method||"")}${e.basis?`<p><strong>Peak:</strong> ${un(e.basis)}</p>`:""}`,e.sources&&e.sources.length&&(i+='<h3>Sources</h3><ol class="sources">'+e.sources.map(n=>`<li>${t(n)}</li>`).join("")+"</ol>"),i+='<p class="note">One water level for the whole reach, not a hydraulic model; times and levels on this reach are estimates.</p></details></div>',this.evCard.innerHTML=i,this.evCard.hidden=!1,this.evCard.querySelector("[data-act=evclose]").addEventListener("click",()=>this.replayCard(null))}setMeasuring(e){this.measureBtn.classList.toggle("on",e),this.measureBtn.setAttribute("aria-pressed",e),this.measureHint.textContent=e?"Click two points on the ground":"",e||(this.measureEl.hidden=!0)}showMeasure(e){if(!e){this.measureEl.hidden=!0;return}let t=c=>Math.round(c/.3048).toLocaleString(),i=280,n=96,r=4,a=e.prof[e.prof.length-1][0]||1,o=Math.max(e.zmax-e.zmin,1),l=e.prof.map(([c,h])=>`${(r+c/a*(i-2*r)).toFixed(1)},${(n-r-(h-e.zmin)/o*(n-2*r)).toFixed(1)}`).join(" ");this.measureEl.innerHTML=`<header><h2>Measurement</h2><button class="icon-btn" data-act="mclose" aria-label="Close">&#215;</button></header>
<dl class="facts"><dt>Straight line</dt><dd>${e.horiz.toFixed(1)} m (${t(e.horiz)} ft)</dd><dt>Over the ground</dt><dd>${e.along.toFixed(1)} m</dd>
<dt>Elevation</dt><dd>${e.z0.toFixed(1)} → ${e.z1.toFixed(1)} m (${e.z1>=e.z0?"+":"−"}${Math.abs(e.z1-e.z0).toFixed(1)} m)</dd>
<dt>Range</dt><dd>${e.zmin.toFixed(1)} – ${e.zmax.toFixed(1)} m</dd><dt>Steepest</dt><dd>${e.maxSlope.toFixed(0)}°</dd></dl>
<svg class="profile" viewBox="0 0 ${i} ${n}" role="img" aria-label="Elevation profile"><polyline points="${r},${n-r} ${l} ${i-r},${n-r}" class="pf-area"/><polyline points="${l}" class="pf-line"/>
<text x="${r+2}" y="12" class="pf-t">${e.zmax.toFixed(0)} m</text><text x="${r+2}" y="${n-7}" class="pf-t">${e.zmin.toFixed(0)} m</text><text x="${i-r-2}" y="${n-7}" class="pf-t" text-anchor="end">${e.horiz.toFixed(0)} m</text></svg>
<p class="note">Elevations NAVD88 from the 1 m lidar ground (bare earth).</p>`,this.measureEl.hidden=!1,this.measureEl.querySelector("[data-act=mclose]").addEventListener("click",()=>this.on.measure(!1))}showHelp(e,t){if(!this.helpEl.hidden){this.helpEl.hidden=!0;return}let i=e||{},n=i.about||{},r=i.sources||[],a={imagery:"Imagery",elevation:"Elevation & slope tint",contours:"Contours",water:"River",buildings:"Buildings",trees:"Trees",roads_trails:"Roads & trails",flood_zones:"Flood zones"},o=`<header><h2>${ot(n.title||"About this scene")}</h2><button class="icon-btn" data-act="hclose" aria-label="Close">&#215;</button></header><div class="card-body">`;o+=Tc(n.body_md||""),i.layers_help&&(o+='<h3>Layers</h3><dl class="facts">'+Object.entries(i.layers_help).map(([l,c])=>`<dt>${ot(a[l]||l)}</dt><dd>${un(Pu(c))}</dd>`).join("")+"</dl>"),o+="<h3>Using the scene</h3><ul><li>Drag to pan, right-drag or two fingers to orbit, scroll to zoom; the compass turns north up.</li><li>Click a pin, or press ▶ Tour, for the stories; click a building for its height.</li>"+(t.events||[]).map(l=>`<li>▶ ${ot(l.label||l.title)} replays the event as an illustrative reconstruction: river level, rain, clouds, wind and sun hour by hour. Pause, change speed, drag the small hydrograph to scrub; End returns to live conditions.</li>`).join("")+"<li>Measure draws a line between two clicks with its elevation profile.</li><li>The address bar keeps the current view — copy it to share.</li></ul>",i.glossary&&i.glossary.length&&(o+='<h3>Glossary</h3><dl class="facts gloss">'+i.glossary.map(l=>`<dt>${ot(l.term)}</dt><dd>${un(l.definition||"")}</dd>`).join("")+"</dl>"),r.length&&(o+='<h3>Sources</h3><ol class="sources">'+r.map(l=>{let c=typeof l.url=="string"&&/^https?:\/\//.test(l.url)?l.url:null,h=ot(l.title||l.id);return`<li>${c?`<a href="${ot(c)}" target="_blank" rel="noopener noreferrer">${h}</a>`:h}${l.publisher?` <span class="muted">— ${ot(l.publisher)}</span>`:""}</li>`}).join("")+"</ol>"),o+='<h3>Data and credits</h3><ul class="sources">'+(t.attribution||[]).map(l=>`<li>${ot(l)}</li>`).join("")+"<li>Tree and bridge models: made for this scene in Blender</li><li>Rendering: three.js r187 (MIT licence)</li></ul>",t.packed&&(o+=`<p class="muted">Scene packed ${ot(t.packed)}. Flood levels and the river are illustrative, not a hydraulic model.</p>`),this.helpEl.innerHTML=o+"</div>",this.helpEl.hidden=!1,this.helpEl.querySelector("[data-act=hclose]").addEventListener("click",()=>{this.helpEl.hidden=!0})}syncTint(){for(let e of this.tint.children)e.classList.toggle("on",+e.dataset.t===(this.state.tint||0))}setLegend(e){this.legend.hidden=!e,this.legend.innerHTML=e||""}syncSky(){let e=this.state;this.clouds.value=e.clouds,this.wind.value=e.wind,this.cloudsOut.textContent=`${Math.round(e.clouds)} %`,this.windOut.textContent=`${Math.round(e.wind)} mph`}syncLive(e){this.liveBox.checked=this.state.live,this.liveText=e;let t=[e.gauge,e.weather].filter(Boolean).map(ot);this.liveOut.innerHTML=t.length?`${t.join("<br>")}<br><span class="muted">${ot(e.source==="live"?"Live: USGS Water Data, Open-Meteo":"Source: "+e.source)}${this.state.live?"":" — not applied (manual sliders)"}</span>`:ot(e.source==="loading"?"Checking…":"Live data unavailable — using the sliders.")}syncQuality(){for(let e of this.quality.children)e.classList.toggle("on",e.dataset.q===this.state.quality)}setCompass(e){this.needle.setAttribute("transform",`rotate(${(-e).toFixed(1)})`)}setStats(e){this.stats.textContent=e}setLoading(e,t){if(e===null){this.loading.remove();return}this.loading.isConnected&&(this.loading.querySelector("p").textContent=e,t!==void 0&&(this.loading.querySelector(".bar i").style.width=`${Math.round(t*100)}%`))}setStream(e){let t=this.view.parentElement.querySelector(".stream");t.hidden=!e,e&&(t.textContent=e)}hideCard(){this.card.hidden=!0,this.card.innerHTML=""}showCard(e,t,i){let n=t||{},r=i&&i.sources||n.sources||[],a=[],o=h=>{if(!h)return"";let u=a.indexOf(h);return u<0&&(a.push(h),u=a.length-1),`<sup class="ref">${u+1}</sup>`},l=`<header><div><h2>${ot(n.title||e.title||e.id)}</h2>${n.subtitle?`<p class="sub">${ot(n.subtitle)}</p>`:""}</div><button class="icon-btn" data-act="close" aria-label="Close" title="Close">&#215;</button></header><div class="card-body">`;t||(l+='<p class="placeholder">The write-up for this place is still being researched. The marker shows where it is; the text will appear here once it has sources.</p>'),n.summary&&(l+=`<p class="summary">${un(n.summary)}</p>`),e.live&&this.presets&&this.presets.length&&(l+=`<div class="presets">${this.presets.map(h=>`<button type="button" class="chip small" data-rise="${h.rise}" title="${ot(h.title||"")}">${ot(h.label)}</button>`).join("")}</div><p class="note">Flood levels are illustrative: one level for the whole reach, not a hydraulic model.</p>`),e.live&&this.tlChart&&(l+=`<div class="card-tl" title="Click to scrub the gauge record"><svg viewBox="0 0 ${this.tlChart.w} ${this.tlChart.h}" preserveAspectRatio="none" class="tl-chart small">${this.chartSvg(this.tlChart)}</svg></div><button type="button" class="chip small" data-act="tl">Open the gauge time machine ▸</button>`),e.live&&(l+=`<p class="live">${this.liveText&&this.liveText.gauge?ot(this.liveText.gauge)+(this.liveText.source==="live"?"":" — "+ot(this.liveText.source)):"No gauge reading available right now."}</p>`);for(let h of n.sections||[])l+=`<h3>${ot(h.heading||"")}</h3>${Tc(h.body_md||h.body||"")}`;n.facts&&n.facts.length&&(l+='<h3>Facts</h3><dl class="facts">'+n.facts.map(h=>`<dt>${ot(h.label)}</dt><dd>${un(String(h.value??""))}${o(h.source_id)}</dd>`).join("")+"</dl>"),n.look_for&&n.look_for.length&&(l+="<h3>Look for</h3><ul>"+n.look_for.map(h=>`<li>${un(Pu(h))}</li>`).join("")+"</ul>"),n.illustrative&&n.illustrative.length&&(l+='<h3>Illustrative in this scene</h3><ul class="illus">'+n.illustrative.map(h=>`<li>${un(Pu(h))}</li>`).join("")+"</ul>"),a.length&&(l+='<h3>Sources</h3><ol class="sources">'+a.map(h=>{let u=r.find(b=>b.id===h)||{title:h},d=ot(u.title||u.name||u.publisher||h),f=[u.publisher&&u.title?u.publisher:"",u.accessed?`accessed ${u.accessed}`:""].filter(Boolean).map(ot).join(", "),p=typeof u.url=="string"&&/^https?:\/\//.test(u.url)?u.url:null;return`<li>${p?`<a href="${ot(p)}" target="_blank" rel="noopener noreferrer">${d}</a>`:d}${f?` <span class="muted">(${f})</span>`:""}</li>`}).join("")+"</ol>"),l+="</div>",this.card.innerHTML=l,this.card.hidden=!1,this.card.querySelector("[data-act=close]").addEventListener("click",()=>this.on.closeCard());let c=this.card.querySelector(".card-tl svg");c&&c.addEventListener("click",h=>{let u=c.getBoundingClientRect();this.on.timeline(!0),this.on.scrub((h.clientX-u.left)/u.width)}),this.card.querySelector("[data-act=tl]")?.addEventListener("click",()=>this.on.timeline(!0)),this.card.querySelectorAll("[data-rise]").forEach(h=>h.addEventListener("click",()=>this.on.preset(+h.dataset.rise))),this.card.querySelector(".card-body").scrollTop=0}};var qp="sg3d.live.v1",J_=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],dn=s=>s==null||s===""||!Number.isFinite(+s)?null:+s,Rc=class{constructor(e,t,i){this.man=e,this.store=t,this.tz=i,this.data={gauge:null,weather:null},this.source="loading"}async fetchAll(){let e=this.man.live||{},t=[];if(e.usgs&&e.usgs.sites&&e.usgs.sites.length&&t.push(fetch(`${e.usgs.base}/collections/latest-continuous/items?monitoring_location_id=USGS-${e.usgs.sites[0]}&f=json`).then(r=>r.json()).then(r=>{let a={site:e.usgs.sites[0]};for(let o of r.features||[]){let l=o.properties||{};l.parameter_code==="00065"&&(a.stage_ft=dn(l.value),a.stage_time=l.time),l.parameter_code==="72254"&&(a.velocity_fps=dn(l.value),a.velocity_time=l.time)}return["gauge",a.stage_ft===void 0&&a.velocity_fps===void 0?null:a]})),e.weather){let r=`latitude=${e.weather.lat}&longitude=${e.weather.lon}&current=temperature_2m,relative_humidity_2m,precipitation,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code,is_day&wind_speed_unit=mph&temperature_unit=fahrenheit&timezone=${encodeURIComponent(this.tz)}`;t.push(fetch(`${e.weather.base}?${r}`).then(a=>a.json()).then(a=>{let o=a.current;return["weather",o?{time:o.time,temp_f:dn(o.temperature_2m),humidity:dn(o.relative_humidity_2m),precip_mm:dn(o.precipitation),cloud:dn(o.cloud_cover),wind_mph:dn(o.wind_speed_10m),wind_dir:dn(o.wind_direction_10m),gust_mph:dn(o.wind_gusts_10m),code:dn(o.weather_code),is_day:dn(o.is_day)}:null]}))}let i=await Promise.allSettled(t),n={fetched:Date.now()};for(let r of i)r.status==="fulfilled"&&r.value[1]&&(n[r.value[0]]=r.value[1]);if(!n.gauge&&!n.weather)throw new Error("no live data reachable");return n}async load(e=!1){let t=null;try{t=JSON.parse(localStorage.getItem(qp)||"null")}catch{}if(t&&!e&&Date.now()-t.fetched<9e5)return this.data=t,this.source="live",this.data;try{let i=await this.fetchAll();t&&(i.gauge=i.gauge||t.gauge,i.weather=i.weather||t.weather),this.data=i,this.source="live";try{localStorage.setItem(qp,JSON.stringify(i))}catch{}}catch{let n=this.man.live&&this.store.has(this.man.live.snapshot)?await this.store.json(this.man.live.snapshot).catch(()=>null):null;t&&(!n||t.fetched>n.fetched)?(this.data=t,this.source="saved earlier (offline)"):n?(this.data=n,this.source="snapshot from when this file was built (offline)"):this.source="unavailable"}return this.data}time(e){if(!e)return"";let t=new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?e:e+":00");return isNaN(t)?"":t.toLocaleString("en-US",{timeZone:/[zZ]|[+-]\d\d:?\d\d$/.test(e)?this.tz:void 0,hour:"numeric",minute:"2-digit",month:"short",day:"numeric"})}describe(){let e=this.data.gauge,t=this.data.weather,i={gauge:"",weather:"",source:this.source};if(e){let n=[];if(e.stage_ft!==void 0&&e.stage_ft!==null&&n.push(`${e.stage_ft.toFixed(2)} ft (${this.time(e.stage_time)})`),e.velocity_fps!==void 0&&e.velocity_fps!==null){let r=e.velocity_time&&e.stage_time&&new Date(e.stage_time)-new Date(e.velocity_time)>108e5;n.push(`${e.velocity_fps.toFixed(2)} ft/s${r?` (older: ${this.time(e.velocity_time)})`:""}`)}i.gauge=`USGS ${e.site}: ${n.join(" · ")}`}return t&&(i.weather=`${Math.round(t.temp_f)} °F · wind ${Math.round(t.wind_mph)} mph ${J_[Math.round((t.wind_dir||0)/22.5)%16]} · clouds ${Math.round(t.cloud)} %`),i}};var Cc=class{constructor(e,t){this.store=e,this.man=t,this.ok=!1}async load(){let e=this.man.live||{};if(!this.store.has(e.history))return!1;let t=this.h=await this.store.json(e.history);this.daily=t.daily.map(i=>({t:Date.parse(i[0]+"T18:00:00Z")/1e3,max:i[1],min:i[2],vmax:i[3],vmin:i[4],date:i[0]})),this.recent=t.recent.map(i=>({t:i[0],s:i[1],v:i[2]})),this.max=t.max,this.ok=!0;try{await this.topUp(e.usgs.base,t.site)}catch{}return!0}async topUp(e,t){let i=new Date((this.recent.length?this.recent[this.recent.length-1].t:this.h.end)*1e3+1e3).toISOString(),n=async c=>{let h=[],u=`${e}/collections/continuous/items?monitoring_location_id=USGS-${t}&parameter_code=${c}&datetime=${i}/..&limit=5000&properties=time,value&f=json`;for(let d=0;d<3&&u;d++){let f=await(await fetch(u)).json();for(let b of f.features||[]){let g=+b.properties.value,m=Date.parse(b.properties.time)/1e3;Number.isFinite(g)&&Number.isFinite(m)&&h.push([m,g])}let p=(f.links||[]).find(b=>b.rel==="next");u=p&&(f.features||[]).length?p.href:null}return h},[r,a]=await Promise.all([n("00065"),n("72254")]);if(!r.length)return;let o=new Map(a.map(([c,h])=>[Math.floor(c/900),h]));for(let[c,h]of r.sort((u,d)=>u[0]-d[0]))this.recent.push({t:c,s:h,v:o.get(Math.floor(c/900))??null}),h>this.max.stage&&(this.max={t:c,stage:h});let l=this.recent[this.recent.length-1].t-14*86400;this.recent=this.recent.filter(c=>c.t>=l),this.live=!0}get start(){return this.daily.length?this.daily[0].t-43200:this.recent[0].t}get end(){return this.recent.length?this.recent[this.recent.length-1].t:this.daily[this.daily.length-1].t}at(e){let t=this.recent;if(t.length&&e>=t[0].t){let n=0,r=t.length-1;for(;r-n>1;){let h=n+r>>1;t[h].t<=e?n=h:r=h}let a=t[n],o=t[r],l=o.t>a.t?Math.min(Math.max((e-a.t)/(o.t-a.t),0),1):0,c=null;for(let h=n;h>=Math.max(0,n-200);h--)if(t[h].v!==null){c=t[h].v;break}return{stage:a.s+(o.s-a.s)*l,vel:c,exact:!0}}let i=this.daily[0];for(let n of this.daily)Math.abs(n.t-e)<Math.abs(i.t-e)&&(i=n);return{stage:i.max,vel:i.vmax,exact:!1,date:i.date}}chart(e,t){let i=this.start,n=this.end,r=[...this.daily.map(b=>[b.max,b.min]),...this.recent.map(b=>[b.s,b.s])].flat().filter(Number.isFinite),a=Math.min(...r)-.1,o=Math.max(...r)+.1,l=b=>((b-i)/(n-i)*e).toFixed(1),c=b=>(t-(b-a)/(o-a)*t).toFixed(1),h=this.recent.length?this.recent[0].t:1/0,u=this.daily.filter(b=>b.t<h&&b.max!==null),d=this.recent.filter((b,g)=>g%3===0),f=[...u.map(b=>`${l(b.t)},${c(b.max)}`),...d.map(b=>`${l(b.t)},${c(b.s)}`)],p=[...u.map(b=>`${l(b.t)},${c(b.min)}`),...d.map(b=>`${l(b.t)},${c(b.s)}`)].reverse();return{band:`M${f.join("L")}L${p.join("L")}Z`,line:`M${f.join("L")}`,max:[+l(this.max.t),+c(this.max.stage)],lo:a,hi:o,t0:i,t1:n,w:e,h:t}}};var Lu=new Float32Array(256).map((s,e)=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}),Pc=class s{static async load(e,t){let i=e.manifest.buildings,n=await Ss(await e.arrayBuffer(i.asset));return new s(i,new Uint16Array(n),new Uint8Array(n),t)}constructor(e,t,i,n){this.count=e.count,this.ymin=new Float32Array(e.count).fill(1/0),this.ymax=new Float32Array(e.count).fill(-1/0),this.uPick={value:new Ae(-1,-1)};let r=this.material=new Mi({vertexColors:!0,roughness:.82,metalness:0});r.onBeforeCompile=a=>{a.uniforms.uPick=this.uPick,a.uniforms.uSkyCube=n.uSkyCube,a.uniforms.uHaze=n.uHaze,a.uniforms.uNight=n.uNight,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aId;
varying float vId;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vId = aId;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uPick;
uniform float uNight;
varying float vId;
varying vec3 vWp;
float bHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`+ki).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (uNight > 0.01) {                                   // warm windows on ~70 % of buildings, ~35 % of their windows
  vec3 fn = normalize(cross(dFdx(vWp), dFdy(vWp)));
  if (abs(fn.y) < 0.35 && bHash(vec2(vId, 7.0)) < 0.7) {
    vec2 wall = vec2(dot(vWp.xz, normalize(vec2(-fn.z, fn.x) + 1e-5)), vWp.y);
    vec2 cell = floor(wall / vec2(2.9, 3.1)), fc = fract(wall / vec2(2.9, 3.1));
    float win = step(0.28, fc.x) * step(fc.x, 0.72) * step(0.32, fc.y) * step(fc.y, 0.74);
    float lit = step(bHash(cell + vId * 1.37), 0.35);
    totalEmissiveRadiance += vec3(1.0, 0.6, 0.28) * win * lit * uNight * 0.35;
  }
}`).replace("#include <color_fragment>",`#include <color_fragment>
float bh = max(1.0 - step(0.5, abs(vId - uPick.x)), 0.55 * (1.0 - step(0.5, abs(vId - uPick.y))));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.85, 0.72), bh * 0.6);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},r.customProgramCacheKey=()=>"sg-buildings-2",this.group=new ht,this.group.name="buildings";for(let a of e.chunks){let o=a.n,l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Uint16Array(o);for(let f=0;f<o;f++){let p=(a.v0+f)*6,b=(a.v0+f)*12,g=a.min[0]+t[p]*a.scale[0],m=a.min[1]+t[p+1]*a.scale[1],x=a.min[2]+t[p+2]*a.scale[2];l[f*3]=g,l[f*3+1]=m,l[f*3+2]=x,c[f*3]=Lu[i[b+6]],c[f*3+1]=Lu[i[b+7]],c[f*3+2]=Lu[i[b+8]];let _=h[f]=t[p+5];m<this.ymin[_]&&(this.ymin[_]=m),m>this.ymax[_]&&(this.ymax[_]=m)}let u=new Qe;u.setAttribute("position",new ze(l,3)),u.setAttribute("color",new ze(c,3)),u.setAttribute("aId",new ze(h,1)),u.computeVertexNormals(),u.computeBoundingSphere();let d=new Ke(u,r);d.castShadow=d.receiveShadow=!0,d.matrixAutoUpdate=!1,this.group.add(d)}this.ray=new ji}pick(e,t=1/0){this.ray.ray.copy(e),this.ray.far=t;let i=this.ray.intersectObjects(this.group.children,!1)[0];return i?i.object.geometry.attributes.aId.getX(i.face.a):-1}height(e){return e>=0?this.ymax[e]-this.ymin[e]:0}setHover(e){this.uPick.value.y=e}setSelected(e){this.uPick.value.x=e}};function Iu(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=s.getIndex(),n=s.getAttribute("position"),r=i?i.count:n.count,a=0,o=Object.keys(s.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),b=d*p;for(let m=0;m<r;m++){let x=i?i.getX(m):m,_="";for(let y=0,M=o.length;y<M;y++){let w=o[y],v=s.getAttribute(w),S=v.itemSize;for(let L=0;L<S;L++)_+=`${Math.trunc(v[u[L]](x)*p+b)},`}_ in t?h.push(t[_]):(l.push(x),t[_]=a,h.push(a),a++)}let g=s.clone();for(let m in s.attributes)g.setAttribute(m,Xp(s.attributes[m],l,c));for(let m in s.morphAttributes)g.morphAttributes[m]=s.morphAttributes[m].map(x=>Xp(x,l,c));return g.setIndex(h),g}function Du(s,e){if(e===Yh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===kr||e===Wa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===kr)for(let r=1;r<=i;r++)n.push(t.getX(0)),n.push(t.getX(r)),n.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(t.getX(r)),n.push(t.getX(r+1)),n.push(t.getX(r+2))):(n.push(t.getX(r+2)),n.push(t.getX(r+1)),n.push(t.getX(r)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Xp(s,e,t=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,a=i?t.get(n):void 0;if(a===void 0){let l=new n.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=n.array[e[c]*r+h];a=i?new n.constructor(l,r,n.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(n.usage),i&&t.set(n,a)}let o=i?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,i||(o.gpuType=s.gpuType),o}function jp(s){let e=new Map,t=new Map,i=s.clone();return $p(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function $p(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)$p(s.children[i],e.children[i],t)}var jr=class extends Mn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Lc(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Lc(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ed(t)})}load(e,t,i,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);a=ss.resolveURL(c,this.path)}else a=ss.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ir(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qp){try{a[rt.KHR_BINARY_GLTF]=new td(e)}catch(u){n&&n(u);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ld(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new ku;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new id(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new nd;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new sd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function Z_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ht(s,e,t){let i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ou=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_i);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ia(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new La(h),c.distance=u;break;case"spot":c=new Pa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},ku=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,i){let n=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],_i),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(n)}},Bu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},zu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(r,r)}return Promise.all(n)}},Hu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}},Gu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},Wu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_i)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,gt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},Xu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],_i),Promise.all(n)}},ju=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],_i),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,gt)),Promise.all(n)}},Ku=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},Yu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?Si:null}extendMaterialParams(e,t){let i=Ht(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},Ju=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Zu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Qu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Lc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},ed=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==Zi.TRIANGLES&&c.mode!==Zi.TRIANGLE_STRIP&&c.mode!==Zi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let b=new Fe,g=new C,m=new jt,x=new C(1,1,1),_=new Kn(p.geometry,p.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,b.compose(g,m,x));let y=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];_.instanceColor=new an(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(y===null){let v=_.geometry;y=new Qe,y.name=v.name;for(let S in v.attributes)y.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)y.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)y.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),_.geometry=y}let w=l[M];y.setAttribute(M,new an(w.array,w.itemSize,w.normalized))}Et.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Qp="glTF",Ya=12,Kp={JSON:1313821514,BIN:5130562},td=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ya),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-Ya,r=new DataView(e,Ya),a=0;for(;a<n;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Kp.JSON){let c=new Uint8Array(e,Ya+a,o);this.content=i.decode(c)}else if(l===Kp.BIN){let c=Ya+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},id=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=ad[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ad[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Xr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(f)},o,c,_i,d)})})}},nd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Ic=class extends _n{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,g=-2*f+3*d,m=f-d,x=1-g,_=m-d+u;for(let y=0;y!==o;y++){let M=a[b+y+o],w=a[b+y+l]*h,v=a[p+y+o],S=a[p+y]*h;r[y]=x*M+_*w+g*v+m*S}return r}},Q_=new jt,rd=class extends Ic{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return Q_.fromArray(r).normalize().toArray(r),r}},Zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yp={9728:qt,9729:dt,9984:cl,9985:Ur,9986:Xs,9987:At},Jp={33071:Vi,33648:Sr,10497:bn},Fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ad={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ls},Nu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),s.DefaultMaterial}function Js(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Pn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function iy(s,e,t){let i=!1,n=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ny(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uu(t.attributes):e=s.indices+":"+Uu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+Uu(s.targets[i]);return e}function Uu(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function od(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ry(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ay=new Fe,ld=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Z_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||r&&a<98?(this.textureLoader=new Aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Js(r,o,n),Pn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){i.load(ss.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Fu[n.type],o=Xr[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new ze(c,a,l))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Fu[n.type],c=Xr[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,b,g;if(f&&f!==u){let m=Math.floor(d/f),x="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,_=t.cache.get(x);_||(b=new c(o,m*f,n.count*f/h),_=new Os(b,f/h),t.cache.add(x,_)),g=new vs(_,l,d%f/h,p)}else o===null?b=new c(n.count*l):b=new c(o,d,n.count*l),g=new ze(b,l,p);if(n.sparse!==void 0){let m=Fu.SCALAR,x=Xr[n.sparse.indices.componentType],_=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,M=new x(a[1],_,n.sparse.count*m),w=new c(a[2],y,n.sparse.count*l);o!==null&&(g=new ze(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,S=M.length;v<S;v++){let L=M[v];if(g.setX(L,w[v*l]),l>=2&&g.setY(L,w[v*l+1]),l>=3&&g.setZ(L,w[v*l+2]),l>=4&&g.setW(L,w[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let n=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Yp[d.magFilter]||dt,h.minFilter=Yp[d.minFilter]||At,h.wrapS=Jp[d.wrapS]||bn,h.wrapT=Jp[d.wrapT]||bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qt&&h.minFilter!==dt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new wt(g);m.needsUpdate=!0,f(m)}),t.load(ss.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Pn(d,a),d.userData.mimeType=a.mimeType||ry(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new vn,yi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Xi,yi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Mi}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=n[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],_i),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,gt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let h=r.alphaMode||Nu.OPAQUE;if(h===Nu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Nu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Tt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Tt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Tt){let u=r.emissiveFactor;o.emissive=new Ge().setRGB(u[0],u[1],u[2],_i)}return r.emissiveTexture!==void 0&&a!==Tt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,gt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Pn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Js(n,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Zp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=sy(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Zp(new Qe,c,t),c.mode===Zi.TRIANGLE_STRIP?d=d.then(f=>Du(f,Wa)):c.mode===Zi.TRIANGLE_FAN&&(d=d.then(f=>Du(f,kr))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?ty(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],g=a[f],m,x=c[f];if(g.mode===Zi.TRIANGLES||g.mode===Zi.TRIANGLE_STRIP||g.mode===Zi.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&y?new ga(b,x):new Ke(b,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Zi.LINES)m=new Bs(b,x);else if(g.mode===Zi.LINE_STRIP)m=new Ni(b,x);else if(g.mode===Zi.LINE_LOOP)m=new xa(b,x);else if(g.mode===Zi.POINTS)m=new Yn(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&ny(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Pn(m,r),g.extensions&&Js(n,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Js(n,u[0],r),u[0];let d=new ht;r.extensions&&Js(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wt(Ve.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Sn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Pn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ba(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],p=n.samplers[f.sampler],b=f.target,g=b.node,m=n.parameters!==void 0?n.parameters[p.input]:p.input,x=n.parameters!==void 0?n.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let _=0,y=d.length;_<y;_++){let M=d[_],w=f[_],v=p[_],S=b[_],L=g[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=i._createAnimationTracks(M,w,v,S,L);if(R)for(let N=0;N<R.length;N++)m.push(R[N])}let x=new Lr(r,void 0,m);return Pn(x,n),x})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ay)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(c){return n._getNodeRef(n.cameraCache,r.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Cr:c.length>1?h=new ht:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Pn(h,r),r.extensions&&Js(i,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new ht;i.name&&(r.name=n.createUniqueName(i.name)),Pn(r,i),i.extensions&&Js(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(jp(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof yi||d instanceof wt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(r),r})}_createAnimationTracks(e,t,i,n,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ws[r.path]===ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ws[r.path]){case ws.weights:h=es;break;case ws.rotation:h=yn;break;case ws.translation:case ws.scale:h=is;break;default:i.itemSize===1?h=es:h=is;break}let u=n.interpolation!==void 0?ey[n.interpolation]:Is,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let b=new h(l[f]+"."+ws[r.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=od(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof yn?rd:Ic;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oy(s,e,t){let i=e.attributes,n=new di;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=od(Xr[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=od(Xr[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new fi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function Zp(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in i){let o=ad[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return st.workingColorSpace!==_i&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Pn(s,e),oy(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?iy(s,e.targets,t):s})}var Dc=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);x[_]=y>96?y-97:y>64?y-39:y+4}for(var M=0,_=0;_<m.length;++_)x[M++]=x[_]<60?i[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,M)}function l(m,x,_,y,M,w,v){var S=m.exports.sbrk,L=y+3&-4,R=S(L*M),N=S(w.length),O=new Uint8Array(m.exports.memory.buffer);O.set(w,N);var B=x(R,y,M,N,w.length);if(B==0&&v&&v(R,L,M),_.set(O.subarray(R,R+y*M)),S(R-S(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(_){var y=_.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(_),M=u.length;M<m;++M)u[M]=f(y);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function b(m,x,_,y,M){for(var w=u[0],v=1;v<u.length;++v)u[v].pending<w.pending&&(w=u[v]);return new Promise(function(S,L){var R=new Uint8Array(_),N=++d;w.pending+=m,w.requests[N]={resolve:S,reject:L},w.object.postMessage({id:N,count:m,size:x,source:R,mode:y,filter:M},[R.buffer])})}function g(m){var x=m.data;self.ready.then(function(_){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],y,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,_,y,M){l(r,r.exports.meshopt_decodeVertexBuffer,m,x,_,y,r.exports[c[M]])},decodeIndexBuffer:function(m,x,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,x,_,y)},decodeIndexSequence:function(m,x,_,y){l(r,r.exports.meshopt_decodeIndexSequence,m,x,_,y)},decodeGltfBuffer:function(m,x,_,y,M,w){l(r,r.exports[h[M]],m,x,_,y,r.exports[c[w]])},decodeGltfBufferAsync:function(m,x,_,y,M){return u.length>0?b(m,x,_,h[y],c[M]):a.then(function(){var w=new Uint8Array(m*x);return l(r,r.exports[h[y]],w,m,x,_,r.exports[c[M]]),w})}}})();var em={live_oak:{base:.22,w:1,cone:0,lump:.2,squash:.85},cedar_elm:{base:.32,w:.92,cone:.15,lump:.18,squash:1},ashe_juniper:{base:.1,w:.85,cone:.55,lump:.26,squash:1},bald_cypress:{base:.22,w:.75,cone:.85,lump:.1,squash:1},pecan:{base:.38,w:.95,cone:.1,lump:.18,squash:1},sycamore:{base:.35,w:1,cone:.05,lump:.24,squash:.95}},cd=s=>s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);function ly(s,e){let t=e>0?new wa(1,e):new Ea(1,0);t.deleteAttribute("normal"),t.deleteAttribute("uv"),t=Iu(t);let i=t.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),a=i.getY(n),o=i.getZ(n),l=a*.5+.5,c=1+s.lump*.5*(Math.sin(3.1*r+1.7*a+.5)+Math.sin(2.3*o+4.1*a+1.1))*(e>0?1:.4),h=s.w*c*Ve.lerp(1,Math.max(.05,(1-l)*1.5),s.cone)*(a<-.5?.85:1);i.setXYZ(n,r*h,s.base+l*(1-s.base)*s.squash,o*h)}return t}function tm(s,e){let t=em[s]||em.cedar_elm,i=[ly(t,e?1:0)];if(e){let d=t.base+.12,f=new Hs(.045,.07,d,5,1,!0).translate(0,d/2,0);f.deleteAttribute("uv"),f.deleteAttribute("normal"),i.push(Iu(f))}let n=0,r=0;for(let d of i)n+=d.attributes.position.count,r+=d.index.count;let a=new Float32Array(n*3),o=new Float32Array(n*3),l=new Uint16Array(r),c=0,h=0;i.forEach((d,f)=>{a.set(d.attributes.position.array,c*3);for(let p=0;p<d.attributes.position.count;p++)o.set(f===0?[1,1,1]:[.45,.36,.3],(c+p)*3);for(let p=0;p<d.index.count;p++)l[h+p]=d.index.array[p]+c;c+=d.attributes.position.count,h+=d.index.count});let u=new Qe;return u.setAttribute("position",new ze(a,3)),u.setAttribute("color",new ze(o,3)),u.setIndex(new ze(l,1)),u.computeVertexNormals(),u}var sm="float sgIgn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }";function im(s,e,t,i,n,r=e.uTreeFade){return s.onBeforeCompile=a=>{a.uniforms.uWind=e.uWind,a.uniforms.uSkyCube=e.uSkyCube,a.uniforms.uHaze=e.uHaze,a.uniforms.uTreeFade=r,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uWind;
uniform vec2 uTreeFade;
varying vec3 vWp;
varying float vFade;`).replace("#include <project_vertex>",`
vec4 wp = instanceMatrix * vec4(transformed, 1.0);
float ph = dot(instanceMatrix[3].xz, vec2(0.131, 0.173));
float yn = position.y / ${i.toFixed(4)};
float hgt = length(instanceMatrix[1].xyz) * ${i.toFixed(4)};
float bend = yn * yn * hgt;
float gust = 0.55 + 0.45 * sin(uWind.w * 0.37 + ph * 0.21);
float sway = sin(uWind.w * 1.9 + ph) * 0.65 + sin(uWind.w * 3.3 + ph * 1.7) * 0.35;
wp.xz += (uWind.xy * (0.5 + 0.5 * sway) * gust + vec2(sway, -sway) * 0.12) * uWind.z * 0.03 * bend;
vFade = smoothstep(uTreeFade.x, uTreeFade.y, distance(instanceMatrix[3].xyz, cameraPosition));
vec4 mvPosition = modelViewMatrix * wp;
gl_Position = projectionMatrix * mvPosition;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * wp).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
varying float vFade;
`+sm+ki).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+(n?"if (sgIgn(gl_FragCoord.xy) < vFade) discard;":"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},s.customProgramCacheKey=()=>t,s}var cy=`
uniform vec3 uCentre;
uniform float uRadius;
uniform vec2 uTreeFade;
varying vec2 vQ;
varying vec4 vCellAB;
varying vec2 vCellC;
varying vec3 vW;
varying vec2 vRot;
varying vec3 vTint;
varying vec3 vWp;
varying float vFade;
void main() {
  vec3 base = instanceMatrix[3].xyz;
  float s = length(instanceMatrix[0].xyz);
  mat3 R = mat3(instanceMatrix) / max(s, 1e-6);
  vec3 C = base + R * (uCentre * s);
  vec3 dL = transpose(R) * normalize(cameraPosition - C);     // tree -> camera, in the tree's own (baked) frame
  dL.y = max(dL.y, 0.0);
  dL = normalize(dL + vec3(0.0, 1e-4, 0.0));
  float sum = abs(dL.x) + abs(dL.y) + abs(dL.z);
  vec2 p = vec2(dL.x + dL.z, dL.x - dL.z) / sum;              // hemi-octahedral (px, pz)
  // blend the three nearest cells (triangle of the cell grid) so the image does not pop while orbiting
  vec2 g = clamp((p * 0.5 + 0.5) * 8.0 - 0.5, 0.0, 7.0);
  vec2 c0 = min(floor(g), 6.0), fr = clamp(g - c0, 0.0, 1.0);
  bool upper = fr.x > fr.y;
  vCellAB = vec4(c0, upper ? c0 + vec2(1.0, 0.0) : c0 + vec2(0.0, 1.0));
  vCellC = c0 + 1.0;
  vW = upper ? vec3(1.0 - fr.x, fr.x - fr.y, fr.y) : vec3(1.0 - fr.y, fr.y - fr.x, fr.x);
  vec3 f = -dL;                                               // baked camera: looks along -d, image up = world up
  vec3 right = cross(f, vec3(0.0, 1.0, 0.0));
  right = length(right) < 1e-3 ? vec3(1.0, 0.0, 0.0) : normalize(right);
  vec3 up = cross(right, f);
  vec2 q = position.xy;                                       // plane corners in [-1, 1]
  vec3 P = C + R * (right * q.x + up * q.y) * (uRadius * 1.02 * s);
  vQ = vec2(q.x * 0.5 + 0.5, 0.5 - q.y * 0.5);              // within a cell; row 0 at the top of the image
  vRot = vec2(R[0][0], R[0][2]);                              // (cos a, -sin a) of the instance yaw
  vTint = instanceColor;
  vWp = P;
  vFade = smoothstep(uTreeFade.x, uTreeFade.y, distance(base, cameraPosition));
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}`,hy=`
#include <common>
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uAmbient;
uniform float uFadeOn;
varying vec2 vQ;
varying vec4 vCellAB;
varying vec2 vCellC;
varying vec3 vW;
varying vec2 vRot;
varying vec3 vTint;
varying vec3 vWp;
varying float vFade;
${sm}
vec4 cells(sampler2D t) {
  return texture(t, (vCellAB.xy + vQ) / 8.0) * vW.x + texture(t, (vCellAB.zw + vQ) / 8.0) * vW.y + texture(t, (vCellC + vQ) / 8.0) * vW.z;
}
${ki}
void main() {
  vec4 a = cells(uAlbedo);
  if (a.a < 0.5) discard;
  if (uFadeOn > 0.5 && sgIgn(gl_FragCoord.xy) >= vFade) discard;
  vec3 nL = cells(uNormal).rgb * 2.0 - 1.0;
  float c = vRot.x, sn = -vRot.y;
  vec3 n = normalize(vec3(c * nL.x + sn * nL.z, nL.y, -sn * nL.x + c * nL.z));
  vec3 alb = a.rgb * vTint;
  vec3 light = uAmbient * (0.55 + 0.45 * max(n.y, 0.0)) + uSunColor * max(dot(n, uSunDir), 0.0) * 0.9;
  gl_FragColor = vec4(applyHaze(alb * light * RECIPROCAL_PI, vWp), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function nm(s,e){let t=new wt(s);return t.flipY=!1,t.premultiplyAlpha=!1,t.colorSpace=e?gt:wi,t.minFilter=At,t.generateMipmaps=!0,t.needsUpdate=!0,t}function uy(s,e){return new Vt({uniforms:{uAlbedo:{value:e.imp.albedo},uNormal:{value:e.imp.normal},uCentre:{value:new C().fromArray(e.centre)},uRadius:{value:e.radius},uTreeFade:e.fade,uFadeOn:{value:e.prims?1:0},uSunDir:s.uSunDir,uSunColor:s.uSunColor,uAmbient:s.uAmbient,uSkyCube:s.uSkyCube,uHaze:s.uHaze},vertexShader:cy,fragmentShader:hy})}function Fc(s,e,t,i){let n=new Kn(s,e,t);return n.instanceMatrix.setUsage(jl),n.count=0,n.frustumCulled=!1,n.castShadow=i,n.receiveShadow=!0,n}function Nc(s){let e=new an(new Float32Array(s*3),3);return e.setUsage(jl),e}var Uc=class s{static async load(e,t,i,n){let r=e.manifest.trees,a=new Uint8Array(await Ss(await e.arrayBuffer(r.instances.asset))),o=r.meta&&r.meta.species||{},l={},c=new jr().setMeshoptDecoder(Dc);for(let h of r.species){let u=o[h.name];if(!u)continue;let d={h_ref:u.h_ref,centre:u.centre,radius:u.radius};try{if(e.has(h.mesh)){let f=await c.parseAsync(await e.arrayBuffer(h.mesh),"");f.scene.updateMatrixWorld(!0),d.prims=[],f.scene.traverse(p=>{p.isMesh&&d.prims.push({geometry:p.geometry.clone().applyMatrix4(p.matrixWorld),material:p.material,leaf:p.material.alphaTest>0||p.material.transparent})}),d.prims.length||delete d.prims}if(d.prims&&e.has(h.lod1)){let f=await c.parseAsync(await e.arrayBuffer(h.lod1),"");f.scene.updateMatrixWorld(!0),d.lod1=[],f.scene.traverse(p=>{p.isMesh&&d.lod1.push({geometry:p.geometry.clone().applyMatrix4(p.matrixWorld),material:p.material,leaf:p.material.alphaTest>0||p.material.transparent||/leaf|leaves|foliage/i.test(p.material.name||"")})}),d.lod1.length||delete d.lod1}if(h.impostor&&e.has(h.impostor.albedo)&&e.has(h.impostor.normal)){let f={premultiplyAlpha:"none",colorSpaceConversion:"none"},[p,b]=await Promise.all([e.imageBitmap(h.impostor.albedo,f),e.imageBitmap(h.impostor.normal,f)]);d.imp={albedo:nm(p,!0),normal:nm(b,!1)}}}catch(f){console.warn("tree assets failed",h.name,f)}l[h.id]=d}return new s(r,a,t,i,n,l)}constructor(e,t,i,n,r,a){let o=e.instances.count,l=mi(e.instances.bounds,r),c=new DataView(t.buffer,t.byteOffset,t.byteLength);this.n=o,this.x=new Float32Array(o),this.y=new Float32Array(o),this.z=new Float32Array(o),this.h=new Float32Array(o),this.r=new Float32Array(o),this.c=new Float32Array(o),this.s=new Float32Array(o),this.col=new Float32Array(o*3),this.tint=new Float32Array(o*3),this.sp=new Uint8Array(o);for(let d=0,f=0;d<o;d++,f+=11){let p=l.x0+c.getUint16(f,!0)/65535*l.w,b=l.z0+c.getUint16(f+2,!0)/65535*l.h;this.x[d]=p,this.z[d]=b,this.y[d]=n.sample(p,b)-.15,this.h[d]=t[f+4]*.25,this.r[d]=t[f+5]*.1,this.sp[d]=t[f+6];let g=t[f+7]/255*Math.PI*2;this.c[d]=Math.cos(g),this.s[d]=Math.sin(g);let m=cd(t[f+8]/255),x=cd(t[f+9]/255),_=cd(t[f+10]/255),y=Math.max(.2126*m+.7152*x+.0722*_,.02);[m,x,_].forEach((M,w)=>{this.col[d*3+w]=Math.max(0,y+(M-y)*1.35)*.8,this.tint[d*3+w]=Ve.clamp(1+.3*(M/y-1),.6,1.6)})}let h=new Uint32Array(256);for(let d=0;d<o;d++)h[this.sp[d]]++;let u=im(new Mi({vertexColors:!0,roughness:.92,metalness:0}),i,"sg-trees-ph-1",1,!1);this.group=new ht,this.group.name="trees",this.species=[],this.kinds={};for(let d of e.species){let f=Math.max(1,h[d.id]),p=a[d.id]||{},b={href:p.h_ref||1,fade:{value:new Ae(70,90)}};p.fade=b.fade;let g=(m,x)=>{let _=m.map(M=>{let w=M.material.clone();return w.map&&(w.map.anisotropy=4),M.leaf&&(w.alphaToCoverage=!0,w.side=Bt),Fc(M.geometry,im(w,i,`sg-tree-${x}-${d.name}-${M.leaf?"leaf":"bark"}`,p.h_ref,!!p.imp,b.fade),f,!0)});for(let M of _.slice(1))M.instanceMatrix=_[0].instanceMatrix;let y=Nc(f);return m.forEach((M,w)=>{M.leaf&&(_[w].instanceColor=y)}),{kind:"glb",meshes:_,mat:_[0].instanceMatrix,col:y}};if(p.prims){if(b.near=g(p.prims,"lod0"),p.lod1){let m=p.lod1.map((x,_)=>({...x,material:(p.prims.find(y=>y.leaf===x.leaf)||p.prims[Math.min(_,p.prims.length-1)]).material}));b.mid=g(m,"lod1")}}else{let m=Fc(tm(d.name,!0),u,f,!0);m.instanceColor=Nc(f),b.near={kind:"ph",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}if(p.imp){let m=Fc(new ln(2,2),uy(i,p),f,!1);m.instanceColor=Nc(f),b.far={kind:"imp",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}else{let m=Fc(tm(d.name,!1),u,f,!1);m.instanceColor=Nc(f),b.far={kind:"ph",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}for(let m of[b.near,b.mid,b.far])if(m)for(let x of m.meshes)this.group.add(x);this.kinds[d.name]=`${b.near.kind}${b.mid?"+lod1":""}/${b.far.kind}`,this.species[d.id]=b}this.U=i,this.near=230,this.far=1400,this.glb=55,this.glbFar=150,this.last=new C(1e9,0,0),this.at=-1e9,this.visible=!0,this.stats={near:0,far:0}}setRange(e,t,i,n){this.near=e,this.far=t,this.glb=i||this.glb,this.glbFar=n||this.glbFar,this.at=-1e9;for(let r of this.species)if(r){let a=r.mid?this.glbFar:this.glb;r.fade.value.set(a*.78,a)}this.U.uTreeFade.value.set(this.glb*.78,this.glb)}_put(e,t,i,n,r){let a=e.n++,o=e.mat.array,l=a*16,c=(i?this.h[t]/n:this.h[t])*r,h=i?c:this.r[t]*r,u=this.c[t],d=this.s[t];o[l]=u*h,o[l+1]=0,o[l+2]=-d*h,o[l+3]=0,o[l+4]=0,o[l+5]=c,o[l+6]=0,o[l+7]=0,o[l+8]=d*h,o[l+9]=0,o[l+10]=u*h,o[l+11]=0,o[l+12]=this.x[t],o[l+13]=this.y[t],o[l+14]=this.z[t],o[l+15]=1;let f=i?this.tint:this.col,p=e.col.array;p[a*3]=f[t*3],p[a*3+1]=f[t*3+1],p[a*3+2]=f[t*3+2]}update(e,t){if(!this.visible||t-this.at<300&&e.distanceToSquared(this.last)<16)return!1;this.at=t,this.last.copy(e);let i=this.far*.8,n=this.far*this.far;for(let o of this.species)o&&(o.near.n=0,o.far.n=0,o.mid&&(o.mid.n=0));let r=0,a=0;for(let o=0;o<this.n;o++){let l=this.x[o]-e.x,c=this.y[o]-e.y,h=this.z[o]-e.z,u=l*l+c*c+h*h;if(u>n)continue;let d=this.species[this.sp[o]];if(!d)continue;let f=Math.sqrt(u),p=f>i?1-(f-i)/(this.far-i):1,b=d.near.kind==="glb",g=d.mid?this.glbFar:this.glb,m=b?g:this.near,x=b&&d.far.kind==="imp"?g*.78:m;f<m&&(this._put(d.mid&&f>=this.glb?d.mid:d.near,o,b,d.href,1),r++),f>=x&&(this._put(d.far,o,d.far.kind==="imp",d.href,p),a++)}for(let o of this.species)if(o){for(let l of[o.near,o.mid,o.far])if(l){for(let c of l.meshes)c.count=l.n;l.mat.clearUpdateRanges(),l.mat.addUpdateRange(0,l.n*16),l.mat.needsUpdate=!0,l.col.clearUpdateRanges(),l.col.addUpdateRange(0,l.n*3),l.col.needsUpdate=!0}}return this.stats.near=r,this.stats.far=a,!0}setVisible(e){this.visible=e,this.group.visible=e,this.at=-1e9}};function dy(s,e){let t=s.onBeforeCompile;return s.onBeforeCompile=(i,n)=>{t&&t(i,n),i.uniforms.uSkyCube=e.uSkyCube,i.uniforms.uHaze=e.uHaze,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWpH;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWpH = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWpH;
`+ki).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWpH);`)},s.customProgramCacheKey=()=>"sg-model-haze-"+s.type+(s.map?"m":"")+(s.alphaTest>0?"a":""),s}async function rm(s,e,t){let i=(s.manifest.models||[]).filter(a=>s.has(a.asset));if(!i.length)return null;let n=new jr().setMeshoptDecoder(Dc),r=new ht;r.name="models";for(let a of i)try{let o=await n.parseAsync(await s.arrayBuffer(a.asset),"");o.scene.name=a.id,o.scene.traverse(l=>{l.isMesh&&(l.castShadow=l.receiveShadow=!0,t&&dy(l.material,t))}),r.add(o.scene)}catch(o){console.warn("model failed",a.id,o)}return e.add(r),r}var fy=`
uniform vec3 uCam; uniform float uTime, uAmt, uBox; uniform vec4 uWind; uniform float uNight;
attribute vec4 aSeed; attribute float aEnd;
varying float vA;
void main() {
  float H = uBox * 1.6, B2 = uBox * 2.0;
  vec2 drift = uWind.xy * uWind.z * 10.0 * 0.447 * 0.7;          // wind (mph / 10) -> m/s, drops follow most of it
  vec3 vel = vec3(drift.x, -9.0, drift.y);
  vec3 w = vec3(aSeed.x * B2, aSeed.y * H, aSeed.z * B2) + vel * uTime;
  vec3 p;
  p.x = uCam.x + (fract((w.x - uCam.x) / B2) - 0.5) * B2;
  p.z = uCam.z + (fract((w.z - uCam.z) / B2) - 0.5) * B2;
  p.y = uCam.y + (fract((w.y - uCam.y) / H) - 0.5) * H;
  p -= vel * 0.075 * aEnd;                                         // tail of the streak
  float r = length(p.xz - uCam.xz);
  vA = (aSeed.w < uAmt ? 1.0 : 0.0) * (1.0 - smoothstep(uBox * 0.55, uBox, r)) * smoothstep(1.5, 4.0, length(p - uCam));
  vA *= 0.32 * (1.0 - 0.75 * uNight);
  gl_Position = vA > 0.001 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,py=`
varying float vA;
void main() { gl_FragColor = vec4(0.78, 0.82, 0.86, vA); }`,Oc=class{constructor(e,t,i=9e3,n=45){let r=new Float32Array(i*8),a=new Float32Array(i*2);for(let c=0;c<i;c++){let h=[Math.random(),Math.random(),Math.random(),Math.random()];r.set(h,c*8),r.set(h,c*8+4),a[c*2+1]=1}let o=new Qe;o.setAttribute("position",new ze(new Float32Array(i*6),3)),o.setAttribute("aSeed",new ze(r,4)),o.setAttribute("aEnd",new ze(a,1)),this.u={uCam:{value:new C},uTime:{value:0},uAmt:{value:0},uBox:{value:n},uWind:t.uWind,uNight:t.uNight};let l=new Vt({uniforms:this.u,vertexShader:fy,fragmentShader:py,transparent:!0,depthWrite:!1});this.mesh=new Bs(o,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.visible=!1,e.add(this.mesh)}setRate(e){let t=e>.1?Math.min(1,.06+Math.pow(e/30,.8)):0;this.u.uAmt.value=t,this.mesh.visible=t>0}update(e,t){this.mesh.visible&&(this.u.uCam.value.setFromMatrixPosition(e.matrixWorld),this.u.uTime.value=t%3600)}};var my=s=>typeof s=="number"&&Number.isFinite(s)?s:null;function am(s){let e=(s.series||[]).map(a=>({...a,ms:Date.parse(a.t)})).filter(a=>Number.isFinite(a.ms)).sort((a,o)=>a.ms-o.ms),t=a=>{let o=e.map(c=>my(c[a])),l=null;for(let c=0;c<o.length;c++)o[c]===null?o[c]=l:l=o[c];l=null;for(let c=o.length-1;c>=0;c--)o[c]===null?o[c]=l:l=o[c];return o},i=t("cloud"),n=Math.max(0,...i.filter(a=>a!==null)),r={ev:s,ms:e.map(a=>a.ms),rise:t("rise").map(a=>a??0),rain:t("rain_mm_h").map(a=>Math.max(0,a??0)),cloud:i.map(a=>a===null?null:n<=1.0001?a*100:a),wind:t("wind_mph"),windDir:t("wind_dir"),stage:t("stage_ft_georgetown"),q:t("q_cfs_georgetown")};return r.t0=Date.parse(s.start)||r.ms[0],r.t1=Date.parse(s.end)||r.ms[r.ms.length-1],r.t1>r.t0||(r.t0=r.ms[0],r.t1=r.ms[r.ms.length-1]),r.beats=(s.beats||[]).map(a=>({...a,ms:Date.parse(a.t)})).filter(a=>Number.isFinite(a.ms)).sort((a,o)=>a.ms-o.ms),r.maxRise=Math.max(0,...r.rise),r.maxRain=Math.max(0,...r.rain),r.peakMs=Date.parse(s.peak&&s.peak.t)||r.ms[r.rise.indexOf(r.maxRise)],r}function om(s,e){let t=s.ms,i=t.length,n=0,r=0;if(e<=t[0])n=0,r=0;else if(e>=t[i-1])n=i-2,r=1;else{let h=0,u=i-1;for(;u-h>1;){let d=h+u>>1;t[d]<=e?h=d:u=d}n=h,r=(e-t[h])/(t[u]-t[h]||1)}n=Math.max(0,Math.min(n,i-2));let a=h=>{let u=h[n],d=h[n+1];return u===null||d===null?(r<.5?u:d)??u??d:u+(d-u)*r},o=null,l=s.windDir[n],c=s.windDir[n+1];if(l!==null&&c!==null){let h=(c-l+540)%360-180;o=(l+h*r+360)%360}else o=l??c;return{rise:a(s.rise),rain:a(s.rain),cloud:a(s.cloud),wind:a(s.wind),windDir:o,stage:a(s.stage),q:a(s.q)}}function lm(s,e){let t=-1;for(let i=0;i<s.beats.length;i++)s.beats[i].ms<=e+1&&(t=i);return t}function Zs(s,e,t,i,{order:n=990,depthTest:r=!1}={}){let a=document.createElement("canvas");a.width=t,a.height=i;let o=a.getContext("2d"),l=new Ui(a);l.colorSpace=gt,l.anisotropy=4;let c=new Tt({map:l,transparent:!0,depthTest:r,depthWrite:!1,toneMapped:!1}),h=new Ke(new ln(s,e),c);return h.renderOrder=n,h.frustumCulled=!1,{mesh:h,canvas:a,g:o,tex:l,mat:c,w:t,h:i}}function zi(s,e,t,i,n,r){s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+i,t,e+i,t+n,r),s.arcTo(e+i,t+n,e,t+n,r),s.arcTo(e,t+n,e,t,r),s.arcTo(e,t,e+i,t,r),s.closePath()}var os=768,$r=1024,cm=.3,hd=.4,hm=[["river","River"],["view","View"],["places","Places"],["replay","Replay"]],xt={bg:"rgba(11,17,20,0.92)",fg:"#e9eff1",mute:"#a9b8bd",acc:"#5eead4",btn:"#1c262b",hov:"#2b3a41",on:"#115e59"},fn=(s,e)=>`${s} ${e}px system-ui, -apple-system, sans-serif`,ud=s=>String(s||"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_`#>]/g,"").replace(/\s+/g," ").trim();function Qi(s,e,t,i,n,r,a){let o=ud(e).split(" "),l="",c=0;for(let h=0;h<o.length;h++){let u=l?l+" "+o[h]:o[h];if(s.measureText(u).width>n&&l){if(++c>=a)return s.fillText(l+" …",t,i),i+r;s.fillText(l,t,i),i+=r,l=o[h]}else l=u}return l&&(s.fillText(l,t,i),i+=r),i}var kc=class{constructor(e,t){this.vrm=e,this.ctl=t,this.P=Zs(cm,hd,os,$r,{order:995}),this.P.mesh.visible=!1,e.dolly.add(this.P.mesh),this.tab="river",this.items=[],this.hover=null,this.drag=null,this.dirty=!0,this.redrawAt=0,this.sel=0,this.cards=new Map,this.cursor=new Ke(new zs(.004,16),new Tt({color:6220500,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.cursor.position.z=.001,this.cursor.renderOrder=996,this.cursor.visible=!1,this.P.mesh.add(this.cursor);let i=new Qe().setFromPoints([new C(0,0,0),new C(0,0,-1)]);this.ray=new Ni(i,new Xi({color:6220500,transparent:!0,opacity:.7,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ray.matrixAutoUpdate=!1,this.ray.visible=!1,this.ray.renderOrder=996,this.ray.frustumCulled=!1,e.dolly.add(this.ray),this.rc=new ji,this._o=new C,this._d=new C,this._m=new Fe,this.hit=null}get open(){return this.P.mesh.visible}toggle(e=!this.open){this.P.mesh.visible=e,this.ray.visible=!1,this.cursor.visible=!1,this.drag=null,this.hover=null,e&&(this.sel=this.vrm.i,this.ctl.replay.get()&&(this.tab="replay"),this.dirty=!0,this.place(0,!0))}place(e,t){let i=this.vrm.hands.left,n=this.P.mesh;if(!i.ok)return;let r=this._o.setFromMatrixPosition(i.grip);r.y+=hd/2+.06,t?n.position.copy(r):n.position.lerp(r,Math.min(1,e*14)),n.updateMatrixWorld(),n.lookAt(this.vrm.head)}point(e){if(this.hit=null,!this.open||!e.ok)return this.ray.visible=!1,this.cursor.visible=!1,null;let t=this.vrm.dolly.matrixWorld;this._o.setFromMatrixPosition(e.ray).applyMatrix4(t);let i=e.ray.elements;this._d.set(-i[8],-i[9],-i[10]).transformDirection(t),this.rc.set(this._o,this._d),this.rc.near=0,this.rc.far=1/0,this.P.mesh.updateMatrixWorld();let n=this.rc.intersectObject(this.P.mesh,!1)[0],r=.6;if(n&&n.uv){let o=n.uv.x*os,l=(1-n.uv.y)*$r;this.hit={px:o,py:l,item:this.items.find(c=>o>=c.x&&o<=c.x+c.w&&l>=c.y&&l<=c.y+c.h)||null},r=n.distance/this.vrm.s,this.cursor.position.set((n.uv.x-.5)*cm,(n.uv.y-.5)*hd,.001),this.cursor.visible=!0}else this.cursor.visible=!1;this.ray.matrix.copy(e.ray).multiply(this._m.makeScale(1,1,r)),this.ray.matrixWorldNeedsUpdate=!0,this.ray.visible=!0;let a=this.hit&&this.hit.item?this.hit.item.key:null;return a!==this.hover&&(this.hover=a,this.dirty=!0),this.hit}press(e){let t=this.hit&&this.hit.item;if(t){if(this.vrm._haptic(e,.2,12),t.slider){this.drag=t,this._slide(t,this.hit.px);return}t.act&&t.act(),this.dirty=!0}}dragTo(){this.drag&&this.hit&&this._slide(this.drag,this.hit.px)}release(){this.drag&&this.drag.slider.done&&this.drag.slider.done(),this.drag=null,this.dirty=!0}_slide(e,t){let i=e.slider,n=Math.min(1,Math.max(0,(t-e.x-14)/(e.w-28))),r=i.min+(i.max-i.min)*n;i.step&&(r=Math.round(r/i.step)*i.step),r!==i.get()&&(i.set(r,n),this.dirty=!0)}update(e){this.open&&(this.place(e,!1),this.redrawAt-=e,(this.redrawAt<=0||this.dirty&&this.redrawAt<.43)&&(this.draw(),this.redrawAt=.5,this.dirty=!1))}draw(){let e=this.P.g,t=this.items=[];e.clearRect(0,0,os,$r),e.fillStyle=xt.bg,zi(e,4,4,os-8,$r-8,30),e.fill(),e.textBaseline="middle";let i=(d,f,p,b,g,m,x,_={})=>{let y={key:d,x:f,y:p,w:b,h:g,act:x,slider:_.slider};return t.push(y),e.fillStyle=_.on?xt.on:this.hover===d?xt.hov:xt.btn,zi(e,f,p,b,g,14),e.fill(),_.on&&(e.strokeStyle=xt.acc,e.lineWidth=3,zi(e,f+1.5,p+1.5,b-3,g-3,13),e.stroke()),e.fillStyle=_.dim?xt.mute:xt.fg,e.font=fn(600,_.px||28),e.textAlign="center",e.fillText(m,f+b/2,p+g/2+1,b-16),e.textAlign="left",y},n=(d,f,p,b,g,m)=>{let x=i(d,f,p,b,56,"",null,{slider:g}),_=Math.min(1,Math.max(0,(g.get()-g.min)/(g.max-g.min)));if(e.fillStyle="#33434a",zi(e,f+14,p+24,b-28,8,4),e.fill(),e.fillStyle=xt.acc,zi(e,f+14,p+24,(b-28)*_,8,4),e.fill(),m){e.fillStyle="#f59e0b";for(let y of m)e.fillRect(f+14+(b-28)*y-1.5,p+12,3,32)}return e.beginPath(),e.arc(f+14+(b-28)*_,p+28,this.drag===x||this.hover===d?17:14,0,Math.PI*2),e.fillStyle=xt.fg,e.fill(),x},r=(d,f,p,b=26,g=xt.mute,m=600)=>{e.font=fn(m,b),e.fillStyle=g,e.fillText(d,f,p)},a=this.ctl.rain?[...hm,["rain","Rain"]]:hm,o=(os-40-(a.length-1)*10)/a.length;a.forEach(([d,f],p)=>i("tab:"+d,20+p*(o+10),20,o,62,f,()=>{this.tab=d},{on:this.tab===d,px:a.length>4?24:27}));let l=this.ctl,c=28,h=os-56,u=120;if(this.tab==="river"&&(r("Flood level",c,u,30,xt.fg),e.textAlign="right",r(l.rise.text(),os-c,u,28,xt.acc),e.textAlign="left",u+=30,n("rise",c,u,h,{...l.rise}),u+=84,r("Presets",c,u),u+=26,l.presets.forEach((d,f)=>i("pre:"+f,c+f%2*(h/2+6),u+Math.floor(f/2)*76,h/2-6,64,d.label,()=>l.preset(d.rise),{px:26})),u+=Math.ceil(l.presets.length/2)*76+24,i("live",c,u,h,64,l.live.get()?"Live gauge: on":"Live gauge: off",()=>l.live.set(!l.live.get()),{on:l.live.get()}),u+=98,e.font=fn(500,26),e.fillStyle=xt.mute,u=Qi(e,l.live.text()||"No live gauge reading right now.",c,u,h,36,4),u+=18,e.fillStyle=xt.mute,e.font=fn(500,23),Qi(e,"Illustrative: one level for the whole reach, not a hydraulic model. Presets follow FEMA flood levels at the gauge.",c,u,h,32,3)),this.tab==="rain"&&l.rain){let d=l.rain,f=d.on();r("Where does my rain go?",c,u,30,xt.fg),u+=30,i("rain:on",c,u,h,72,f?"Rain drop tool: on":"Rain drop tool: off",()=>d.set(!f),{on:f,px:28}),u+=92,e.font=fn(500,25),e.fillStyle=xt.mute,u=Qi(e,f?"Point the right controller at the ground and pull the trigger: a raindrop runs downhill to the river. (Teleport is paused while the tool is on.)":"Switch the tool on, then point at the ground and pull the trigger.",c,u,h,34,4),u+=16;let p=d.lines();if(p.length){e.font=fn(600,27),e.fillStyle=xt.fg;for(let b of p)u=Qi(e,b,c,u,h,38,3)+6;u+=10,i("rain:clear",c,u,h/2-6,60,"Clear",()=>d.clear(),{px:26})}}if(this.tab==="view"){r("Time of day",c,u,30,xt.fg),u+=34,r(l.time.text(),c,u,25),u+=26,n("time",c,u,h-130,{...l.time}),i("now",os-c-116,u,116,56,"Now",()=>l.time.now(),{px:26}),u+=84,r("Layers",c,u),u+=24;let d=l.layers();d.forEach((p,b)=>i("lay:"+p.id,c+b%2*(h/2+6),u+Math.floor(b/2)*66,h/2-6,56,p.label,()=>l.setLayer(p.id,!p.on),{on:p.on,px:24})),u+=Math.ceil(d.length/2)*66+22,r("Quality (VR)",c,u),u+=24,[["vrlow","Faster"],["vr","Standard"],["vrhigh","Sharper"]].forEach(([p,b],g)=>i("q:"+p,c+g*(h/3+3),u,h/3-6,56,b,()=>l.quality.set(p),{on:l.quality.get()===p,px:25})),u+=88,r("Comfort",c,u),u+=24;let f=this.vrm;i("vig",c,u,h/3-6,56,"Vignette",()=>{f.vignette=!f.vignette},{on:f.vignette,px:25}),i("seat",c+h/3+3,u,h/3-6,56,"Seated",()=>f.toggleSeated(),{on:f.seated,px:25}),i("help",c+2*(h/3+3),u,h/3-6,56,"Controls",()=>f.showHelp(30),{px:25})}if(this.tab==="places"){let d=this.vrm.spots;d.forEach((p,b)=>i("spot:"+b,c,u+b*70,h-170,60,p.title||p.id,()=>{this.sel=b},{on:this.sel===b,px:26})),d.forEach((p,b)=>i("go:"+b,os-c-160,u+b*70,160,60,"Go there",()=>{this.sel=b,this.vrm.jumpHotspot(b)},{px:25})),u+=d.length*70+20;let f=d[this.sel];if(f){this.cards.has(f.id)||(this.cards.set(f.id,void 0),l.card(f).then(b=>{this.cards.set(f.id,b||null),this.dirty=!0}));let p=this.cards.get(f.id);if(r(ud(p&&p.title||f.title),c,u,32,xt.fg,700),u+=40,p&&p.subtitle&&(e.font=fn(500,25),e.fillStyle=xt.acc,u=Qi(e,p.subtitle,c,u,h,32,2)+6),e.font=fn(500,26),e.fillStyle=xt.fg,p===void 0)Qi(e,"Loading…",c,u,h,36,1);else if(!p)Qi(e,"The write-up for this place is still being researched.",c,u,h,36,2);else{let b=Math.max(2,Math.floor(($r-30-u)/36)),g=[p.summary,...(p.sections||[]).map(m=>`${m.heading?m.heading+": ":""}${m.body_md||m.body||""}`)].filter(Boolean).join("  ");Qi(e,g,c,u,h,36,b)}}}if(this.tab==="replay"){let d=l.replay,f=d.get(),p=this.vrm.rpState,b=this.vrm.rpCard;if(!d.events.length)r("No flood replay in this scene.",c,u+10,28,xt.fg);else if(!f)r(d.events[0].title||"Flood replay",c,u,30,xt.fg,700),u+=40,e.font=fn(500,25),e.fillStyle=xt.mute,u=Qi(e,"River level, rain, clouds, wind and sun follow the event hour by hour, pausing at each moment worth a closer look. Illustrative reconstruction. At life size you float on the water.",c,u,h,34,5)+20,i("rp:start",c,u,h,72,"▶  Start the replay",()=>d.start(),{px:30});else{r("Illustrative reconstruction",c,u,23,xt.acc),u+=38,r(p?p.date:"",c,u,32,xt.fg,700),u+=40,e.font=fn(500,24),e.fillStyle=xt.mute,p&&(u=Qi(e,p.val,c,u,h,32,2),p.gt&&(u=Qi(e,p.gt,c,u,h,32,2))),u+=10;let g=f.E,m=g.beats.map(_=>(_.ms-g.t0)/(g.t1-g.t0));n("rp:seek",c,u,h,{min:0,max:1,get:()=>(f.t-g.t0)/(g.t1-g.t0),set:_=>d.seek(_,!1),done:()=>d.seek((f.t-g.t0)/(g.t1-g.t0),!0)},m),u+=80;let x=(h-20)/3;i("rp:play",c,u,x,64,f.playing?"❚❚ Pause":"▶ Play",()=>d.ctl("play"),{px:27}),i("rp:speed",c+x+10,u,x,64,`Speed ${f.speed}×`,()=>d.ctl("speed"),{px:27}),i("rp:end",c+2*(x+10),u,x,64,"End",()=>d.ctl("end"),{px:27}),u+=96,b&&(r(ud(b.title),c,u,29,xt.fg,700),u+=38,e.font=fn(500,25),e.fillStyle=xt.fg,Qi(e,b.caption,c,u,h,34,Math.max(2,Math.floor(($r-30-u)/34))))}}this.P.tex.needsUpdate=!0}};var ls=1024,Es=560,Kr=(s,e)=>`${s} ${e}px system-ui, -apple-system, sans-serif`;function um(s,e,t,i,n,r,a){let o=String(e||"").replace(/\s+/g," ").trim().split(" "),l="",c=0;for(let h of o){let u=l?l+" "+h:h;if(s.measureText(u).width>n&&l){if(++c>=a)return s.fillText(l+" …",t,i),i+r;s.fillText(l,t,i),i+=r,l=h}else l=u}return l&&(s.fillText(l,t,i),i+=r),i}var Bc=class{constructor(e){this.vrm=e,this.P=Zs(.92,.92*Es/ls,ls,Es,{order:994}),this.P.mesh.visible=!1,e.dolly.add(this.P.mesh),this.target=new C,this.dirty=!1,this.at=0,this._v=new C}show(e){e&&!this.P.mesh.visible&&(this._retarget(),this.P.mesh.position.copy(this.target),this.dirty=!0),this.P.mesh.visible=e}_retarget(){let e=this.vrm,t=e.headL.elements,i=this._v.set(-t[8],0,-t[10]);i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.target.set(e.hl.x+i.x*1.7,e.hl.y-.28,e.hl.z+i.z*1.7)}update(e){let t=this.P.mesh;if(!t.visible)return;let i=this.vrm,n=i.headL.elements,r=this._v.copy(t.position).sub(i.hl).setY(0).normalize(),a=-n[8],o=-n[10],l=Math.hypot(a,o)||1;(r.x*a+r.z*o)/l<Math.cos(35*Math.PI/180)&&this._retarget(),t.position.lerp(this.target,Math.min(1,e*2.2)),t.updateMatrixWorld(),t.lookAt(i.head),(this.at-=e)<=0&&this.dirty&&(this.draw(),this.at=.25,this.dirty=!1)}draw(){let e=this.P.g,t=this.vrm.rpCard,i=this.vrm.rpState;e.clearRect(0,0,ls,Es),e.fillStyle="rgba(11,17,20,0.86)",zi(e,4,4,ls-8,Es-8,30),e.fill(),e.textBaseline="middle",e.font=Kr(600,26),e.fillStyle="#5eead4",e.fillText("Illustrative reconstruction",40,46);let n=98;t&&(e.font=Kr(700,44),e.fillStyle="#e9eff1",n=um(e,t.title,40,n,ls-80,52,2),e.font=Kr(500,27),e.fillStyle="#a9b8bd",e.fillText(t.when||"",40,n),n+=46,e.font=Kr(500,31),e.fillStyle="#e9eff1",um(e,t.caption,40,n,ls-80,40,6)),i&&(e.fillStyle="#33434a",zi(e,40,Es-92,ls-80,8,4),e.fill(),e.fillStyle="#5eead4",zi(e,40,Es-92,(ls-80)*Math.min(1,Math.max(0,i.f)),8,4),e.fill(),e.font=Kr(600,25),e.fillStyle="#e9eff1",e.fillText(`${i.date}${i.playing?"":"  (paused)"}`,40,Es-52,380),e.font=Kr(500,23),e.fillStyle="#a9b8bd",e.fillText(i.val,430,Es-52,ls-470)),this.P.tex.needsUpdate=!0}};var dm=Math.PI/6,gy=800,dd=.15,by=.45,xy=.8,vy=24e3,fm=.06,pm=14,mm=48,zc=.04,Ja=new C(0,1,0),_y=new Fe,yy=new jt,My=new C,gm=s=>Math.abs(s)<dd?0:Math.sign(s)*(Math.abs(s)-dd)/(1-dd),Sy=(s,e,t)=>{let i=Math.min(1,Math.max(0,(s-e)/(t-e)));return i*i*(3-2*i)},Hc=class{constructor(e){Object.assign(this,e);let t=this.dolly=new ht;t.name="vr-dolly",e.scene.add(t),this.p=new C,this.yaw=0,this.s=1,this.seated=!1,this.grounded=!0,this.i=0,this.headL=new Fe,this.headW=new Fe,this.hl=new C,this.head=new C,this.fwd=new C,this.proj=new Fe,this.lodCam=new Wt,this.lodCam.matrixAutoUpdate=!1,this.hands={left:this._hand(8246268),right:this._hand(6220500)},this.grab=null,this.tp=null,this.turnArmed=!0,this.vig=0,this.pulse=0,this.blink=null,this.tier=-1,this.moving=0,this.active=!1,this.pending=!1,this.toastT=0,this.vignette=!0,this.movedAt=-1e9,this.trig=null,this.menu=null,this.board=null,this.rpState=null,this.rpCard=null,this.rpOn=!1,this._t=[new C,new C,new C,new C],this.vigMat=new Vt({uniforms:{uR:{value:.5},uA:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; uniform float uR, uA; void main(){ float a = smoothstep(uR, uR + 0.14, length(vP)); gl_FragColor = vec4(0.0, 0.0, 0.0, max(a, uA)); }",transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.vigMesh=new Ke(new ln(1.8,1.8),this.vigMat),this.vigMesh.position.z=-.5,this.vigMesh.renderOrder=1e3,this.vigMesh.frustumCulled=!1,this.vigMesh.visible=!1,this.toast=Zs(.46,.09,640,125,{order:998}),this.toast.mesh.position.set(0,-.2,-.9),this.toast.mesh.visible=!1,this.help=Zs(.7,.42,840,504,{order:997}),this.help.mesh.visible=!1,this.helpT=0,this.dolly.add(this.help.mesh),this._drawHelp();let i=this.dotMat=new Tt({color:6220500,toneMapped:!1,transparent:!0,opacity:.9,depthWrite:!1});this.dots=new Kn(new Zn(1,8,6),i,mm),this.dots.frustumCulled=!1,this.dots.visible=!1,this.dots.renderOrder=20,this.ring=new Ke(new Gs(.32,.42,40).rotateX(-Math.PI/2),new Tt({color:6220500,toneMapped:!1,transparent:!0,opacity:.95,depthWrite:!1,side:Bt})),this.ring.add(new Ke(new zs(.32,40).rotateX(-Math.PI/2),new Tt({color:6220500,toneMapped:!1,transparent:!0,opacity:.22,depthWrite:!1,side:Bt}))),this.ring.visible=!1,this.ring.renderOrder=21,this.ring.frustumCulled=!1,e.scene.add(this.dots,this.ring)}_hand(e){let t=new ht;t.matrixAutoUpdate=!1,t.visible=!1;let i=new Ke(new on(.034,.03,.1),new Tt({color:2764854,toneMapped:!1}));i.position.set(0,-.012,.035);let n=new Ke(new on(.014,.012,.02),new Tt({color:e,toneMapped:!1}));return n.position.set(0,-.006,-.025),t.add(i,n),this.dolly.add(t),{g:t,src:null,grip:new Fe,ray:new Fe,btn:new Array(8).fill(!1),prev:new Array(8).fill(!1),val:new Array(8).fill(0),ax:[0,0],ok:!1}}enter(e){let t=this.camera;this.saved={near:t.near,far:t.far,p:t.position.clone(),q:t.quaternion.clone()},this.dolly.add(t),t.position.set(0,1.6,0),t.quaternion.identity(),t.near=fm,t.add(this.vigMesh,this.toast.mesh),this.board&&this.board.show(!1),this.s=1,this.seated=!1,this.tier=-1,this.grab=null,this.tp=null,this.blink=null,this.i=e,this.pending=!0,this.active=!0,this.cullAt=0,this.terrain.setStride(2),this._apply()}exit(){let e=this.camera,t=this.saved;this.active=!1,this.terrain.setStride(1);let i=this.getBuildings&&this.getBuildings();if(i)for(let n of i.group.children)n.visible=!0;e.remove(this.vigMesh,this.toast.mesh),this.scene.attach(e),e.scale.set(1,1,1),t&&(e.position.copy(t.p),e.quaternion.copy(t.q),e.near=t.near,e.far=t.far,e.updateProjectionMatrix());for(let n of Object.values(this.hands))n.g.visible=!1;this.dots.visible=!1,this.ring.visible=!1,this.help.mesh.visible=!1,this.toast.mesh.visible=!1,this.menu&&(this.menu.toggle(!1),this.menu.ray.visible=!1),this.board&&this.board.show(!1),this.p.set(0,0,0),this.yaw=0,this.s=1,this._apply()}_apply(){let e=this.dolly;e.position.copy(this.p),e.rotation.set(0,this.yaw,0),e.scale.setScalar(this.s),e.updateMatrixWorld(!0),this.headW.multiplyMatrices(e.matrixWorld,this.headL),this.head.setFromMatrixPosition(this.headW);let t=this.headW.elements;this.fwd.set(-t[8],-t[9],-t[10]).normalize()}floorAt(e,t,i=this.s){return this.groundAt(e,t)+(this.seated?by*i:0)-xy*Sy(i,15,80)*i}_anchor(e,t){let i=this._t[3].copy(t).multiplyScalar(this.s).applyAxisAngle(Ja,this.yaw);this.p.copy(e).sub(i)}_standAt(e,t){let i=this._t[3].set(this.hl.x,0,this.hl.z).multiplyScalar(this.s).applyAxisAngle(Ja,this.yaw);this.p.set(e-i.x,this.floorAt(e,t),t-i.z),this.grounded=!0,this._apply()}_blinkTo(e){this.blink={t:0,act:e}}_haptic(e,t=.3,i=25){try{e.src?.gamepad?.hapticActuators?.[0]?.pulse?.(t,i)}catch{}}say(e,t=1.8){let i=this.toast,n=i.g;n.clearRect(0,0,i.w,i.h),n.font="600 46px system-ui, -apple-system, sans-serif";let r=Math.min(i.w-8,n.measureText(e).width+64);n.fillStyle="rgba(11,17,20,0.82)",zi(n,(i.w-r)/2,6,r,i.h-12,26),n.fill(),n.fillStyle="#e9eff1",n.textAlign="center",n.textBaseline="middle",n.fillText(e,i.w/2,i.h/2+2,i.w-40),i.tex.needsUpdate=!0,i.mesh.visible=!0,i.mat.opacity=1,this.toastT=t}_drawHelp(){let e=this.help,t=e.g,i=[["Left stick","glide where you look"],["Right stick","← → turn 30°, ↑ ↓ fly up / down"],["Right trigger","hold: aim, release: teleport"],["Both grips","hands together = shrink the world"],["One grip","grab and drag the world"],["A","life size where you look"],["B","next hotspot"],["Left stick click","seated height on / off"],["X or Y","menu: river, time, layers, places, replay"]];t.clearRect(0,0,e.w,e.h),t.fillStyle="rgba(11,17,20,0.88)",zi(t,4,4,e.w-8,e.h-8,28),t.fill(),t.fillStyle="#5eead4",t.font="700 38px system-ui, -apple-system, sans-serif",t.textBaseline="middle",t.fillText("VR controls",36,46),t.font="500 29px system-ui, -apple-system, sans-serif",i.forEach(([n,r],a)=>{let o=102+a*44;t.fillStyle="#e9eff1",t.fillText(n,36,o),t.fillStyle="#a9b8bd",t.fillText(r,290,o,e.w-320)}),e.tex.needsUpdate=!0}setControls(e){this.menu=new kc(this,e),this.board=new Bc(this)}toggleSeated(){this.seated=!this.seated,this.grounded=!0,this.say(this.seated?"Seated: eye height raised 45 cm":"Standing height")}jumpHotspot(e){this.movedAt=performance.now(),this._blinkTo(()=>this.standHotspot(e))}onReplay(e,t){if(e==="replay"&&(this.rpOn=!!t[0],this.rpOn||(this.rpState=null,this.rpCard=null)),e==="replayState"){let[i,n,r,a,o,l]=t;this.rpState={f:i,date:n,val:r,playing:a,speed:o,gt:l}}e==="replayCard"&&(this.rpCard=t[0]),this.board&&(this.board.dirty=!0,this.active&&this.board.show(this.rpOn)),this.menu&&this.menu.tab==="replay"&&(this.menu.dirty=!0)}beat(e,t){if(!this.active||this.grab||this.tp||performance.now()-this.movedAt<3e3)return;let i=e.target;if(this.s>=20){this._blinkTo(()=>{let r=this.headL.elements,a=this._t[0].set(-r[8],0,-r[10]).normalize(),o=this._t[1].set(this.hl.x+a.x*.6,0,this.hl.z+a.z*.6).multiplyScalar(this.s).applyAxisAngle(Ja,this.yaw);this.p.x=i[0]-o.x,this.p.z=i[2]-o.z,this._apply()});return}let n=t?this.spots.indexOf(t):-1;n>=0&&this._blinkTo(()=>this.standHotspot(n))}showHelp(e=12){let t=this.headL.elements,i=this._t[3].set(-t[8],0,-t[10]);i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.help.mesh.position.set(this.hl.x+i.x*1.3,Math.max(.9,this.hl.y-.15),this.hl.z+i.z*1.3),this.help.mesh.rotation.set(0,Math.atan2(-i.x,-i.z),0),this.help.mesh.visible=!0,this.help.mat.opacity=1,this.helpT=e}scaleText(){return this.s<1.05?"Life size":`Scale 1 : ${Math.round(this.s)} · you are ${Math.round(1.7*this.s)} m tall`}standHotspot(e){let t=this.spots.length;if(!t)return;this.i=(e%t+t)%t;let i=this.spots[this.i],n=i.camera&&i.camera.position?.length===3?i.camera.position:i.position,r=i.position,a=this.headL.elements,o=Math.atan2(a[8],a[10]);this.yaw=Math.atan2(-(r[0]-n[0]),-(r[2]-n[2]))-o,this.s=1,this._standAt(n[0],n[2]),this.hotspots.active=i.id,this.say(`${i.title} (${this.i+1}/${t})`)}lifeSizeAtGaze(){let e=this.head,t=this.fwd,i=this.hf.raycast(e,t)||(this.ctxHf&&this.ctxHf.raycast?this.ctxHf.raycast(e,t):null)||{x:e.x,z:e.z};this._blinkTo(()=>{this.s=1,this._standAt(i.x,i.z),this.say("Life size")})}tick(e,t){if(!this.active||!t)return;let i=this.renderer.xr.getReferenceSpace(),n=i&&t.getViewerPose(i);if(!n)return;this.headL.fromArray(n.transform.matrix),this.hl.setFromMatrixPosition(this.headL),this.proj.fromArray(n.views[0].projectionMatrix),this._readHands(t,i),this._apply(),this.pending&&(this.pending=!1,this.standHotspot(this.i),this.showHelp(),this.board&&this.board.show(this.rpOn));let r=this.hands.left,a=this.hands.right,o=(S,L)=>S.ok&&S.btn[L]&&!S.prev[L],l=0,c=r.ok&&r.val[1]>.5,h=a.ok&&a.val[1]>.5,u=(c?1:0)+(h?1:0);if(u===0)this.grab&&this._release();else{let S=this._t[0].setFromMatrixPosition(c?r.grip:a.grip),L=this._t[1].setFromMatrixPosition(a.grip),R=this._t[2].copy(S);if(u===2&&R.add(L).multiplyScalar(.5),(!this.grab||this.grab.n!==u)&&(this.grab={n:u,W:R.clone().applyMatrix4(this.dolly.matrixWorld),s0:this.s,d0:u===2?Math.max(S.distanceTo(L),.02):0},this.grounded=!1,this.tp=null,this._haptic(c?r:a,.2,15)),u===2){let N=Ve.clamp(this.grab.s0*this.grab.d0/Math.max(S.distanceTo(L),.02),1,gy);Math.abs(N-this.s)>1e-4*N&&(this.s=N,this.say(this.scaleText(),1.2))}this._anchor(this.grab.W,R),l=.4}let d=(this.head.y-this.groundAt(this.head.x,this.head.z))/this.s,f=Ve.clamp(1+Math.max(0,d-2)/15,1,10),p=2.2*this.s*f,b=r.ok?r.ax[0]:0,g=r.ok?r.ax[1]:0;if(b||g){let S=this._t[0].set(this.fwd.x,0,this.fwd.z);S.lengthSq()<1e-6&&S.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),S.normalize();let L=p*e,R=b*Math.abs(b),N=g*Math.abs(g);this.p.x+=(S.x*-N-S.z*R)*L,this.p.z+=(S.z*-N+S.x*R)*L,l=Math.max(l,Math.min(1,Math.hypot(b,g)))}let m=a.ok?a.ax[0]:0,x=a.ok?a.ax[1]:0;if(Math.abs(m)>.7&&this.turnArmed){this.turnArmed=!1,this._apply();let S=this.head.x,L=this.head.z;this.yaw+=m>0?-dm:dm;let R=this._t[3].set(this.hl.x,0,this.hl.z).multiplyScalar(this.s).applyAxisAngle(Ja,this.yaw);this.p.x=S-R.x,this.p.z=L-R.z,this.pulse=1,this._haptic(a,.15,12)}else Math.abs(m)<.3&&(this.turnArmed=!0);x&&Math.abs(x)>Math.abs(m)&&(this.p.y-=x*Math.abs(x)*1.6*this.s*f*e,x<0&&(this.grounded=!1),l=Math.max(l,Math.abs(x)));let _=this.menu,y=a.ok?a.val[0]:0,M=_?_.point(a):null;if(!this.trig&&y>.6)this.trig=M?"menu":this.grab||this.blink?"none":this.tool()?"tool":"tp",this.trig==="menu"&&_.press(a),this.trig==="tp"&&(this.tp={hit:null});else if(this.trig&&y<.3){if(this.trig==="menu"&&_.release(),this.trig==="tool"&&this.tool()&&this.tool().fire()&&this._haptic(a,.3,25),this.trig==="tp"&&this.tp){let S=this.tp.hit;this.tp=null,this.dots.visible=!1,this.ring.visible=!1,S&&(this._haptic(a,.35,30),this.movedAt=performance.now(),this._blinkTo(()=>this._standAt(S.x,S.z)))}this.trig=null}else this.trig==="menu"?_.dragTo():this.trig==="tool"&&this.tool()&&this.tool().aim(...this._rayW(a));this.tp&&this.trig==="tp"&&(this.grab?(this.tp=null,this.dots.visible=!1,this.ring.visible=!1):this._arc(a)),o(a,4)&&(this.movedAt=performance.now(),this.lifeSizeAtGaze()),o(a,5)&&this.jumpHotspot(this.i+1),(o(r,4)||o(r,5))&&_&&(_.toggle(),this.helpT=Math.min(this.helpT,.3)),o(r,3)&&this.toggleSeated(),_&&_.update(e),this.board&&this.board.update(e);let w=0;if(this.blink){let S=this.blink;if(S.t+=e,S.t>=.09&&S.act){let L=S.act;S.act=null,this._apply(),L()}w=S.t<.09?S.t/.09:Math.max(0,1-(S.t-.09)/.16),S.t>.25&&(this.blink=null)}this._clamp(e,x),this.moving=l,l>0&&(this.movedAt=performance.now()),this.pulse=Math.max(0,this.pulse-e*4);let v=this.vignette?Math.max(l*.85,this.pulse):0;this.vig+=(v-this.vig)*Math.min(1,e*(v>this.vig?10:4)),this.vigMat.uniforms.uR.value=Ve.lerp(.62,.2,this.vig),this.vigMat.uniforms.uA.value=w,this.vigMesh.visible=this.vig>.02||w>0,this.helpT>0&&(this.helpT-=e,this.help.mat.opacity=Math.min(1,this.helpT/.5),this.helpT<=0&&(this.help.mesh.visible=!1)),this.toastT>0&&(this.toastT-=e,this.toast.mat.opacity=Math.min(1,this.toastT/.4),this.toastT<=0&&(this.toast.mesh.visible=!1)),this.camera.near=fm,this.camera.far=Math.max(40,vy/Math.pow(2,Math.floor(Math.log2(this.s)))),this._lod(),(this.cullAt-=e)<=0&&(this.cullAt=.3,this._cullBuildings())}_cullBuildings(){let e=this.getBuildings&&this.getBuildings();if(!e)return;let t=this.tier===1?1/0:this.getQ().bld||300,i=this.head;for(let n of e.group.children){let r=n.geometry.boundingSphere||(n.geometry.computeBoundingSphere(),n.geometry.boundingSphere);n.visible=i.distanceTo(r.center)-r.radius<t}}_readHands(e,t){for(let i of Object.values(this.hands))i.ok=!1;for(let i of e.session.inputSources){let n=this.hands[i.handedness];if(!n||!i.gamepad)continue;let r=e.getPose(i.targetRaySpace,t),a=i.gripSpace?e.getPose(i.gripSpace,t):null;if(!r)continue;n.ok=!0,n.src=i,n.ray.fromArray(r.transform.matrix),n.grip.fromArray((a||r).transform.matrix);let o=i.gamepad.buttons,l=i.gamepad.axes;for(let c=0;c<n.btn.length;c++)n.prev[c]=n.btn[c],n.btn[c]=!!(o[c]&&o[c].pressed),n.val[c]=o[c]?o[c].value:0;n.ax[0]=gm(l.length>3?l[2]:l[0]||0),n.ax[1]=gm(l.length>3?l[3]:l[1]||0)}for(let i of Object.values(this.hands))i.g.visible=i.ok,i.ok&&(i.g.matrix.copy(i.grip),i.g.matrixWorldNeedsUpdate=!0)}_release(){if(this.grab=null,this.s<1.06&&this.s!==1){this._apply();let e=this.head.x,t=this.head.y,i=this.head.z;this.s=1,this._anchor(this._t[0].set(e,t,i),this.hl),this.say("Life size",1.2)}}_clamp(e,t){this._apply();let i=this.bounds,n=this.head,r=Ve.clamp(n.x,i.x0,i.x1)-n.x,a=Ve.clamp(n.z,i.z0,i.z1)-n.z;(r||a)&&(this.p.x+=r,this.p.z+=a,this._apply());let o=this.floorAt(n.x,n.z);this.grounded&&!this.grab?this.p.y=this.p.y<o?o:this.p.y+(o-this.p.y)*Math.min(1,e*10):this.p.y<o&&(this.p.y=o,!this.grab&&!(t<0)&&(this.grounded=!0)),this.p.y=Math.min(this.p.y,9e3),this._apply();let l=this.lodCam;l.matrixWorld.copy(this.headW),l.matrixWorldInverse.copy(this.headW).invert(),l.projectionMatrix.copy(this.proj),l.projectionMatrixInverse.copy(this.proj).invert(),l.position.copy(this.head)}tool(){let e=this.menu&&this.menu.ctl.rain;return e&&e.on()?e:null}_rayW(e){let t=this.dolly.matrixWorld,i=e.ray.elements;return[new C().setFromMatrixPosition(e.ray).applyMatrix4(t),new C(-i[8],-i[9],-i[10]).transformDirection(t)]}_arc(e){let t=this._t[0].setFromMatrixPosition(e.ray).applyMatrix4(this.dolly.matrixWorld),i=e.ray.elements,n=this._t[1].set(-i[8],-i[9],-i[10]).applyAxisAngle(Ja,this.yaw).normalize(),r=this.s,a=pm*r,o=9.8*r,l=this.bounds,c=_y,h=yy,u=My,d=(g,m)=>m.set(t.x+n.x*a*g,t.y+n.y*a*g-.5*o*g*g,t.z+n.z*a*g),f=this._t[2],p=null,b=0;for(let g=1;g<=mm&&(d(g*zc,f),!(f.x<l.x0||f.x>l.x1||f.z<l.z0||f.z>l.z1));g++){if(f.y<=this.groundAt(f.x,f.z)){let x=(g-1)*zc,_=g*zc;for(let y=0;y<7;y++){let M=(x+_)/2;d(M,f),f.y<=this.groundAt(f.x,f.z)?_=M:x=M}d(_,f),p={x:f.x,y:this.groundAt(f.x,f.z),z:f.z};break}let m=r*(.006+.0012*(g*zc*pm));c.compose(f,h,u.setScalar(m)),this.dots.setMatrixAt(b++,c)}this.dots.count=b,this.dots.instanceMatrix.needsUpdate=!0,this.dots.visible=b>0,this.dotMat.color.set(p?6220500:16096779),this.tp.hit=p,this.ring.visible=!!p,p&&(this.ring.position.set(p.x,p.y+.03*r,p.z),this.ring.scale.setScalar(r))}_lod(){let e=this.head.y-this.groundAt(this.head.x,this.head.z),t=this.tier===1?e>110?1:0:e>160?1:0;if(t===this.tier)return;this.tier=t;let i=this.getQ(),n=this.getTrees();this.terrain.K=t?i.K*.7:i.K;let r=t?[60,450,15,30]:i.tree;n&&n.setRange(r[0],r[1],r[2],r[3])}};var wy=`
attribute float side;
attribute vec2 tang;
attribute float along;
attribute float leg;
uniform vec2 uW;               // minimum width (m), width per metre of eye distance
varying float vAlong;
varying float vSide;
varying float vLeg;
varying float vW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float d = distance(cameraPosition, wp.xyz);
  float w = max(uW.x, d * uW.y);
  wp.xz += vec2(-tang.y, tang.x) * side * w * 0.5;
  wp.y += 0.05 + d * 0.0035;
  vAlong = along; vSide = side; vLeg = leg; vW = w;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Ey=`
uniform float uProg;
uniform float uTime;
uniform float uFade;
varying float vAlong;
varying float vSide;
varying float vLeg;
varying float vW;
void main() {
  if (vAlong > uProg) discard;
  vec3 c = vLeg < 0.5 ? vec3(0.20, 0.82, 1.0) : vLeg < 1.5 ? vec3(0.16, 0.45, 1.0) : vec3(1.0, 0.68, 0.18);
  float edge = smoothstep(0.0, 0.45, 1.0 - abs(vSide));
  float core = smoothstep(0.28, 0.42, 1.0 - abs(vSide));            // dark outline outside the core, for contrast on pale ground
  float pulse = 0.5 + 0.5 * sin(vAlong / max(vW, 0.5) * 0.9 - uTime * 5.0);
  float dash = vLeg > 1.5 ? step(0.35, fract(vAlong / max(vW * 6.0, 4.0))) : 1.0;
  float head = smoothstep(uProg - vW * 12.0, uProg, vAlong) * step(uProg, 1e8);
  vec3 col = mix(c, vec3(1.0), 0.3 * pulse * core + 0.6 * head);
  col = mix(vec3(0.02, 0.08, 0.16), col, core);
  gl_FragColor = vec4(col, (0.6 + 0.4 * edge) * dash * uFade);
}`;function fd(s=1.2,e=.006){return new Vt({uniforms:{uW:{value:new Ae(s,e)},uProg:{value:0},uTime:{value:0},uFade:{value:1}},vertexShader:wy,fragmentShader:Ey,transparent:!0,depthWrite:!1,toneMapped:!1,side:Bt})}function pd(s,e){let t=s.length,i=new Float32Array(t*6),n=new Float32Array(t*2),r=new Float32Array(t*4),a=new Float32Array(t*2),o=new Float32Array(t*2),l=[];for(let u=0;u<t;u++){let d=s[u],f=s[Math.max(0,u-1)],p=s[Math.min(t-1,u+1)],b=p.x-f.x,g=p.z-f.z,m=Math.hypot(b,g)||1;b/=m,g/=m;for(let x=0;x<2;x++){let _=u*2+x;i[_*3]=d.x,i[_*3+1]=d.y,i[_*3+2]=d.z,n[_]=x?1:-1,r[_*2]=b,r[_*2+1]=g,a[_]=d.a,o[_]=d.leg}if(u){let x=(u-1)*2;l.push(x,x+1,x+2,x+1,x+3,x+2)}}let c=new Qe;c.setAttribute("position",new ze(i,3)),c.setAttribute("side",new ze(n,1)),c.setAttribute("tang",new ze(r,2)),c.setAttribute("along",new ze(a,1)),c.setAttribute("leg",new ze(o,1)),c.setIndex(l),c.computeBoundingSphere(),c.boundingSphere&&(c.boundingSphere.radius+=50);let h=new Ke(c,e);return h.renderOrder=28,h.frustumCulled=!0,h}function bm(s,e,t){let i=s.geometry.attributes.position;for(let n=0;n<e.length;n++){let r=t(e[n].x,e[n].z);e[n].y=r,i.array[n*6+1]=r,i.array[n*6+4]=r}i.needsUpdate=!0}var Ty=`
.rp-card { position: absolute; right: 14px; bottom: 34px; width: 320px; max-height: calc(100% - 110px); overflow: auto; border-radius: 12px; padding: 0 12px 10px; background: var(--bg); border: 1px solid var(--line); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 10px 30px rgba(0,0,0,.35); color: var(--text); font-size: 13px; }
.rp-card[hidden] { display: none; }
.rp-card header { display: flex; justify-content: space-between; align-items: center; padding: 10px 0 6px; }
.rp-card h2 { margin: 0; }
.rp-steps { margin: 2px 0 8px; padding: 0; list-style: none; counter-reset: rp; }
.rp-steps li { position: relative; padding: 0 0 7px 26px; line-height: 1.4; }
.rp-steps li::before { counter-increment: rp; content: counter(rp); position: absolute; left: 0; top: 1px; width: 18px; height: 18px; border-radius: 50%; background: #1d4f7a; color: #dbeafe; font-size: 11px; font-weight: 700; text-align: center; line-height: 18px; }
.rp-steps li.rp-gulf::before { background: #8a5a14; color: #fde7c2; }
.rp-steps b { color: #bae6fd; font-weight: 600; }
.rp-facts { margin: 0 0 8px; }
.rp-facts dt { color: var(--muted); font-size: 11.5px; margin-top: 3px; } .rp-facts dd { margin: 0; font-variant-numeric: tabular-nums; }
.rp-inset { display: block; width: 100%; height: auto; margin: 4px 0 6px; border-radius: 8px; background: rgba(8, 18, 26, 0.7); border: 1px solid var(--line); }
.rp-inset text { font: 600 9px system-ui, sans-serif; fill: #cbd5e1; paint-order: stroke; stroke: rgba(8,18,26,.9); stroke-width: 2.5px; }
.rp-inset .rp-basin { fill: rgba(56, 139, 253, .22); stroke: rgba(125, 180, 255, .55); stroke-width: .8; }
.rp-inset .rp-route { fill: none; stroke: #f5b84a; stroke-width: 1.8; stroke-linejoin: round; }
.rp-inset .rp-tick { fill: #f5b84a; }
.rp-btns { display: flex; gap: 6px; flex-wrap: wrap; margin: 6px 0 2px; }
.rp-note { color: var(--muted); font-size: 11.5px; line-height: 1.4; margin: 6px 0 0; }
.rp-err { color: #fca5a5; }
@media (max-width: 720px) { .rp-card { left: 14px; right: 14px; width: auto; bottom: 30px; max-height: 55%; } }
`,Pi=s=>String(s??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Za=s=>s>=1e3?`${(s/1e3).toFixed(s>=1e4?0:1)} km`:`${Math.round(s)} m`,Ay=s=>{let e=s/1609.344;return e>=10?`${Math.round(e)} mi`:e>=.2?`${e.toFixed(1)} mi`:`${Math.round(s/.3048).toLocaleString("en-US")} ft`},Qa=s=>s>=1e6?`${(s/1e6).toFixed(s>=1e7?0:1)} km² (${(s/259e4).toFixed(s>=259e5?0:1)} sq mi)`:s>=1e4?`${(s/1e4).toFixed(s>=1e5?0:1)} ha (${(s/4046.86).toFixed(s>=4e5?0:1)} acres)`:`${Math.round(s).toLocaleString("en-US")} m² (${Math.round(s*10.764).toLocaleString("en-US")} sq ft)`;function eo(s){if(!Number.isFinite(s))return"a long time";if(s<90)return"about a minute";if(s<3300)return`about ${Math.round(s/60/(s<600?1:5))*(s<600?1:5)} minutes`;if(s<36*3600){let e=s/3600;return`about ${e<3?(Math.round(e*2)/2).toString().replace(".5","½"):Math.round(e)} hour${e>=1.25?"s":""}`}return`about ${Math.round(s/86400)} days`}var Gc=class{constructor(e,t){this.ui=e,this.rp=t,document.getElementById("rp-style")||document.head.appendChild(Object.assign(document.createElement("style"),{id:"rp-style",textContent:Ty}));let i=document.createElement("div");i.className="row",i.innerHTML='<button class="chip" type="button" aria-pressed="false" title="Click the ground: follow a raindrop downhill to the river and on to the Gulf">Rain drop</button><span class="muted"></span>';let n=e.measureBtn&&e.measureBtn.closest(".row");n?n.after(i):(e.panel||document.body).appendChild(i),this.btn=i.querySelector("button"),this.hint=i.querySelector("span"),this.btn.addEventListener("click",()=>t.setActive(!t.active)),this.card=document.createElement("aside"),this.card.className="rp-card",this.card.hidden=!0,this.card.setAttribute("aria-live","polite"),(e.measureEl&&e.measureEl.parentElement||document.body).appendChild(this.card),this.card.addEventListener("click",r=>{let a=r.target.closest("[data-rp]")?.dataset.rp;a==="close"&&t.setActive(!1),a==="clear"&&t.clear(),a==="frame"&&t.frame()})}setActive(e){this.btn.classList.toggle("on",e),this.btn.setAttribute("aria-pressed",e),this.hint.textContent=e?"Click the ground anywhere":"",e&&!this.rp.res?this._intro():e||(this.card.hidden=!0)}_intro(){this.card.innerHTML=`<header><h2>Where does my rain go?</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header>
<p>Click anywhere on the ground. A raindrop runs downhill to the river, then on toward the Gulf. Blue lines show where water collects.</p>`,this.card.hidden=!1}error(e){this.card.innerHTML=`<header><h2>Rain drop</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header><p class="rp-err">${Pi(e)}</p>`,this.card.hidden=!1}facts(e){let t=this.rp.d.state,i=this.rp.dd&&this.rp.dd.nldi,n=i&&i.river&&i.river.gnis_name||"the river",r=Math.max(t.speed||0,.05),a=e.river?e.river.len:0;return{river:n,nl:i,v:r,live:!!t.live,rl:a,tRiver:a/r,drop:e.zStart-(e.river?e.river.zEnd:e.zEntry),dropOver:e.zStart-e.zEntry,gulf:i&&i.downstream_km?i.downstream_km:null,names:i&&Array.isArray(i.downstream_names)?i.downstream_names:[],scale:i?Ry(i):1}}show(e){if(!e){this.rp.active?this._intro():this.card.hidden=!0;return}let t=this.facts(e),i=[],n=e.paved>.6?"mostly over pavement":e.paved>.15?"partly over pavement":"over the ground";if(e.lenOver<3&&e.river?i.push(`It lands in <b>${Pi(t.river)}</b>.`):i.push(`Runs downhill <b>${Za(e.lenOver)}</b> (${Ay(e.lenOver)}) ${n}, dropping ${Math.max(t.dropOver,0).toFixed(1)} m (${Math.round(Math.max(t.dropOver,0)/.3048)} ft).`),e.river){if(e.lenOver>=3&&i.push(`Reaches <b>${Pi(t.river)}</b> after <b>${eo(e.tOver)}</b>.`),i.push(`Rides the river <b>${Za(t.rl)}</b> to the edge of the scene — ${eo(t.tRiver)} at ${t.v.toFixed(2)} m/s (${t.live?"live gauge":"flow-speed slider"}).`),t.gulf){let a=this.via(t,.01);i.push(`Then about <b>${Math.round(t.gulf).toLocaleString("en-US")} km</b> (${Math.round(t.gulf/1.609).toLocaleString("en-US")} mi) more${xm(a)} to the <b>${Pi(to(t))}</b>.`)}}else if(e.end==="edge"){i.push(`Leaves the scene on its ${e.exit||""} side after ${eo(e.tOver)}, before it meets ${Pi(t.river)} here.`);let a=e.live;if(a&&a.pending)i.push("Looking up where it goes from there (USGS NLDI)…");else if(a&&a.line){let o=a.join?this.via(t,a.join.kmSnap*t.scale):[],l=a.join?` ${Math.round(a.km-a.join.kmLive).toLocaleString("en-US")} km more${xm(o)} to the <b>${Pi(to(t))}</b>.`:"";i.push(a.join&&a.join.kmSnap*t.scale<1?`Outside the view it finds a creek to <b>${Pi(t.river)}</b>, which carries it back past the scene (about ${Math.round(a.join.kmLive)} km to the scene's downstream edge), then${l}`:a.join?`Outside the view it joins <b>${Pi(t.river)}</b> after about ${Math.round(a.join.kmLive)} km, then${l}`:`From there about <b>${Math.round(a.km).toLocaleString("en-US")} km</b> (${Math.round(a.km/1.609).toLocaleString("en-US")} mi) of creeks and rivers to the sea.`)}else a&&a.error&&i.push("Where it goes beyond the scene could not be looked up right now (offline?).")}else i.push("The path stops in a spot with no elevation data.");let r=[];e.onRiver?(t.nl&&t.nl.basin_area_head_km2&&t.nl.basin_area_km2&&r.push(["The river here drains",`${Math.round(t.nl.basin_area_head_km2)}–${Qa(t.nl.basin_area_km2*1e6)}`]),r.push(["Shaded: the part inside the scene",Qa(e.area)])):r.push([e.areaClipped?"Drains to this spot (inside the scene)":"Drains to this spot",Qa(e.area)]),t.nl&&t.nl.basin_area_km2&&r.push([`${Pi(t.river)} at the scene's edge`,Qa(t.nl.basin_area_km2*1e6)]),r.push(["Start elevation",`${e.zStart.toFixed(1)} m (${Math.round(e.zStart/.3048)} ft)`]),t.drop>.05&&r.push(["Total drop in the scene",`${t.drop.toFixed(1)} m (${Math.round(t.drop/.3048)} ft)`]),this.card.innerHTML=`<header><h2>Where this rain goes</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header>
<ol class="rp-steps">${i.map((a,o)=>`<li${o===i.length-1&&t.gulf&&e.river?' class="rp-gulf"':""}>${a}</li>`).join("")}</ol>
${e.river&&t.nl?vm({line:t.nl.downstream&&t.nl.downstream.coordinates,basin:t.nl.basin,names:t.names,total:t.gulf},to(t)):""}${!e.river&&e.live&&e.live.line?vm({line:e.live.line,names:e.live.join?t.names.map(a=>({...a,km_from_outlet:a.km_from_outlet-e.live.join.kmSnap*t.scale+e.live.join.kmLive,km_to:a.km_to!==void 0?a.km_to-e.live.join.kmSnap*t.scale+e.live.join.kmLive:void 0})).filter(a=>a.km_to===void 0||a.km_to>e.live.join.kmLive):[],total:e.live.km},e.live.join?to(t):"the sea"):""}
<dl class="rp-facts">${r.map(([a,o])=>`<dt>${a}</dt><dd>${o}</dd>`).join("")}</dl>
<div class="rp-btns"><button class="chip small" type="button" data-rp="frame">Show the whole path</button><button class="chip small" type="button" data-rp="clear">Clear</button></div>
<p class="rp-note">Rough estimate. Overland times use the NRCS TR-55 shallow-flow speeds on the 2 m lidar ground; the river leg uses the current river speed. Real runoff also depends on how hard it rains, the soil, and storm drains (not mapped here).${t.nl?` Route to the Gulf: USGS NLDI${t.nl.fetched?`, ${Pi(String(t.nl.fetched).slice(0,10))}`:""}.`:""}</p>`,this.card.hidden=!1}via(e,t){return e.names.filter(i=>i.name&&!/^gulf/i.test(i.name)&&i.km_from_outlet>=t&&i.name!==e.river).map(i=>Pi(i.name))}lines(e){if(!e)return[];let t=this.facts(e),i=[];return e.river?(i.push(e.lenOver<3?`Lands in ${t.river}.`:`Downhill ${Za(e.lenOver)}, ${eo(e.tOver)} to ${t.river}.`),i.push(`River ${Za(t.rl)} to the scene edge (${eo(t.tRiver)}).`),t.gulf&&i.push(`Then ~${Math.round(t.gulf)} km to the ${to(t)}.`)):(i.push(`Downhill ${Za(e.lenOver)}, then leaves the scene (${e.exit||"edge"}).`),e.live&&e.live.line&&i.push(`Then ~${Math.round(e.live.km)} km to the sea (USGS NLDI).`)),i.push(e.onRiver&&t.nl&&t.nl.basin_area_km2?`The river here drains ~${Math.round(t.nl.basin_area_km2)} km².`:`Area draining here: ${Qa(e.area)}.`),i.push("Rough estimate (TR-55)."),i}};function Ry(s){let e=s.downstream&&s.downstream.coordinates||[],t=0;for(let i=1;i<e.length;i++)t+=Cy(e[i-1],e[i]);return t>0&&s.downstream_km?s.downstream_km/t:1}function Cy(s,e){let t=Math.PI/180,i=(e[1]-s[1])*t,n=(e[0]-s[0])*t,r=Math.sin(i/2)**2+Math.cos(s[1]*t)*Math.cos(e[1]*t)*Math.sin(n/2)**2;return 2*6371.0088*Math.asin(Math.min(1,Math.sqrt(r)))}function xm(s){if(!s.length)return"";let e=s.every(i=>/ River$/.test(i)),t=s.map(i=>e?i.replace(/ River$/,""):i);return` via the ${t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0]}${e?t.length>1?" rivers":" River":""}`}function Py(s,e){let t=s.map(e),i=t.map(r=>r[0]),n=t.map(r=>r[1]);return Math.max(Math.max(...i)-Math.min(...i),Math.max(...n)-Math.min(...n))}function to(s){let e=s.names.find(t=>t.name&&/^gulf/i.test(t.name));return e?e.name:"Gulf of Mexico"}function vm(s,e){let t=s.line||[];if(t.length<2)return"";let i=s.basin,n=(i&&i.type==="Polygon"?i.coordinates[0]:i&&i.type==="MultiPolygon"?i.coordinates[0][0]:null)||[],r=t.concat(n),a=1/0,o=1/0,l=-1/0,c=-1/0,h=r.reduce((he,q)=>he+q[1],0)/r.length,u=Math.cos(h*Math.PI/180);for(let[he,q]of r)a=Math.min(a,he*u),l=Math.max(l,he*u),o=Math.min(o,q),c=Math.max(c,q);let d=300,f=170,p=16,b=Math.min((d-2*p)/Math.max(l-a,1e-6),(f-2*p)/Math.max(c-o,1e-6)),g=(d-(l-a)*b)/2,m=(f-(c-o)*b)/2,x=([he,q])=>[g+(he*u-a)*b,m+(c-q)*b],_=he=>he.map((q,te)=>{let[me,Ie]=x(q);return`${te?"L":"M"}${me.toFixed(1)},${Ie.toFixed(1)}`}).join(""),y=6371,M=Math.PI/180,w=[0];for(let he=1;he<t.length;he++){let[q,te]=[t[he-1],t[he]],me=(te[1]-q[1])*M,Ie=(te[0]-q[0])*M,ue=Math.sin(me/2)**2+Math.cos(q[1]*M)*Math.cos(te[1]*M)*Math.sin(Ie/2)**2;w.push(w[he-1]+2*y*Math.asin(Math.min(1,Math.sqrt(ue))))}let v=s.total||w[w.length-1],S=w[w.length-1]/(v||1),L=he=>{let q=he*S,te=1;for(;te<w.length-1&&w[te]<q;)te++;let me=w[te]>w[te-1]?(q-w[te-1])/(w[te]-w[te-1]):0;return[t[te-1][0]+(t[te][0]-t[te-1][0])*Math.min(Math.max(me,0),1),t[te-1][1]+(t[te][1]-t[te-1][1])*Math.min(Math.max(me,0),1)]},R=(s.names||[]).filter(he=>he.name&&Number.isFinite(he.km_from_outlet)&&!/^gulf/i.test(he.name)),[N,O]=x(t[0]),[B,I]=x(t[t.length-1]),X=[[N-60,O-16,N+4,O+4],[B-90,I-14,B+6,I+16]],j=R.map(he=>{let q=Number.isFinite(he.km_to)?(Math.max(he.km_from_outlet,0)+he.km_to)/2:he.km_from_outlet,[te,me]=x(L(q)),Ie=he.name.replace(/ River$/,""),ue=Number.isFinite(he.km_to)?` · ${Math.round(Math.max(he.km_to-Math.max(he.km_from_outlet,0),0))} km`:"",He=(Ie.length+ue.length)*5.2,Rt=!0,Ee=qe=>qe?[te+5,me-8,te+5+He,me+4]:[te-5-He,me-8,te-5,me+4],at=qe=>qe[0]>=2&&qe[2]<=d-2&&!X.some(vt=>qe[0]<vt[2]&&qe[2]>vt[0]&&qe[1]<vt[3]&&qe[3]>vt[1]),Ye=te<d*.62;return at(Ee(Ye))||(Ye=!Ye),!at(Ee(Ye))&&ue&&(Rt=!1,He=Ie.length*5.2,Ye=te<d*.62,at(Ee(Ye))||(Ye=!Ye)),at(Ee(Ye))?(X.push(Ee(Ye)),`<circle cx="${te.toFixed(1)}" cy="${me.toFixed(1)}" r="2" class="rp-tick"/><text x="${(te+(Ye?5:-5)).toFixed(1)}" y="${(me+3).toFixed(1)}" text-anchor="${Ye?"start":"end"}">${Pi(Ie)}${Rt?ue:""}</text>`):""}).join(""),[z,ne]=x(t[0]),[K,ie]=x(t[t.length-1]),re=[50,100,200,500].find(he=>he/111.2*b>40)||500,Pe=re/111.2*b;return`<svg class="rp-inset" viewBox="0 0 ${d} ${f}" role="img" aria-label="Route from the scene to the ${Pi(e)}">
${n.length>2?`<path d="${_(n)}Z" class="rp-basin"/>`:""}<path d="${_(t)}" class="rp-route"/>${j}
<circle cx="${z.toFixed(1)}" cy="${ne.toFixed(1)}" r="3.6" fill="#7dd3fc" stroke="#0b1114"/><text x="${(z+(z<70?-2:-5)).toFixed(1)}" y="${(ne-6).toFixed(1)}" text-anchor="${z<70?"start":"end"}">This scene</text>
<circle cx="${K.toFixed(1)}" cy="${ie.toFixed(1)}" r="3.6" fill="#f5b84a" stroke="#0b1114"/><text x="${(K-5).toFixed(1)}" y="${(ie+(ie>f-20?-6:12)).toFixed(1)}" text-anchor="end">${Pi(e)}</text>
<line x1="${d-p-Pe}" y1="${f-8}" x2="${d-p}" y2="${f-8}" stroke="#cbd5e1" stroke-width="1.5"/><text x="${d-p}" y="${f-11}" text-anchor="end">${re} km</text>
${n.length>2&&Py(n,x)>14?`<text x="${p-6}" y="${p-4}">Shaded (approx.): the river's catchment upstream</text>`:""}
</svg>`}var _m="https://api.water.usgs.gov/nldi/linked-data";var ym=.003352810681182319,Vc=.9996,Ut=ym*(2-ym),Qs=Ut/(1-Ut),Ln=Math.PI/180,Ly=s=>6378137*((1-Ut/4-3*Ut*Ut/64-5*Ut**3/256)*s-(3*Ut/8+3*Ut*Ut/32+45*Ut**3/1024)*Math.sin(2*s)+(15*Ut*Ut/256+45*Ut**3/1024)*Math.sin(4*s)-35*Ut**3/3072*Math.sin(6*s));function Iy(s,e,t=14){let i=(t*6-183)*Ln,n=e/Vc/(6378137*(1-Ut/4-3*Ut*Ut/64-5*Ut**3/256)),r=(1-Math.sqrt(1-Ut))/(1+Math.sqrt(1-Ut)),a=n+(3*r/2-27*r**3/32)*Math.sin(2*n)+(21*r*r/16-55*r**4/32)*Math.sin(4*n)+151*r**3/96*Math.sin(6*n),o=Math.sin(a),l=Math.cos(a),c=Math.tan(a),h=6378137/Math.sqrt(1-Ut*o*o),u=Qs*l*l,d=c*c,f=6378137*(1-Ut)/(1-Ut*o*o)**1.5,p=(s-5e5)/(h*Vc),b=a-h*c/f*(p*p/2-(5+3*d+10*u-4*u*u-9*Qs)*p**4/24+(61+90*d+298*u+45*d*d-252*Qs-3*u*u)*p**6/720);return[(i+(p-(1+2*d+u)*p**3/6+(5-2*u+28*d-3*u*u+8*Qs+24*d*d)*p**5/120)/l)/Ln,b/Ln]}function Sm(s,e,t=14){let i=(t*6-183)*Ln,n=e*Ln,r=Math.sin(n),a=Math.cos(n),o=Math.tan(n),l=6378137/Math.sqrt(1-Ut*r*r),c=o*o,h=Qs*a*a,u=a*(s*Ln-i),d=Vc*l*(u+(1-c+h)*u**3/6+(5-18*c+c*c+72*h-58*Qs)*u**5/120)+5e5,f=Vc*(Ly(n)+l*o*(u*u/2+(5-c+9*h+4*h*h)*u**4/24+(61-58*c+c*c+600*h-330*Qs)*u**6/720));return[d,f]}function wm(s){let e=s&&s.cors;if(!e)return!1;let t=Object.entries(e).filter(([i])=>/^NLDI/.test(i)).map(([,i])=>i);return t.length>0&&t.every(i=>i==="*")}async function Mm(s,e=15e3){let t=new AbortController,i=setTimeout(()=>t.abort(),e);try{let n=await fetch(s,{signal:t.signal,headers:{Accept:"application/json"}});if(!n.ok)throw new Error(`NLDI HTTP ${n.status}`);return await n.json()}finally{clearTimeout(i)}}var io=(s,e)=>{let t=(e[1]-s[1])*Ln,i=(e[0]-s[0])*Ln,n=Math.sin(t/2)**2+Math.cos(s[1]*Ln)*Math.cos(e[1]*Ln)*Math.sin(i/2)**2;return 2*6371.0088*Math.asin(Math.min(1,Math.sqrt(n)))};function Dy(s){let e=s.map(l=>l.geometry).filter(l=>l&&(l.type==="LineString"||l.type==="MultiLineString")).flatMap(l=>l.type==="LineString"?[l.coordinates]:l.coordinates).filter(l=>l.length>1);if(!e.length)return[];let t=l=>`${l[0].toFixed(4)},${l[1].toFixed(4)}`,i=new Map,n=new Set;e.forEach((l,c)=>{i.set(t(l[0]),c),n.add(t(l[l.length-1]))});let r=e.findIndex(l=>!n.has(t(l[0])));r<0&&(r=0);let a=[],o=new Set;for(;r!==void 0&&!o.has(r);)o.add(r),a.push(...a.length?e[r].slice(1):e[r]),r=i.get(t(e[r][e[r].length-1]));return a}async function Em(s,e,t,i){let[n,r]=Iy(s+t.e,t.n-e),a=await Mm(`${_m}/comid/position?f=json&coords=${encodeURIComponent(`POINT(${n.toFixed(6)} ${r.toFixed(6)})`)}`),o=a&&a.features&&a.features[0],l=o&&(o.properties.comid||o.properties.identifier||o.properties.nhdplus_comid);if(!l)throw new Error("NLDI: no catchment here");let c=await Mm(`${_m}/comid/${encodeURIComponent(l)}/navigation/DM/flowlines?distance=3000&f=json`,25e3),h=Dy(c&&c.features||[]);if(h.length<2)throw new Error("NLDI: empty route");let u=0,d=1/0;for(let m=0;m<Math.min(h.length,2e3);m++){let x=io([n,r],h[m]);x<d&&(d=x,u=m)}h=[[n,r],...h.slice(u)];let f=0,p=null,b=-1,g=i&&i.downstream&&i.downstream.coordinates||[];for(let m=1;m<h.length;m++)f+=io(h[m-1],h[m]);if(g.length>1&&l!==(i.river&&i.river.comid)){let m=Math.max(1,Math.floor(h.length/1500));e:for(let x=0;x<h.length;x+=m)for(let _=0;_<g.length;_+=2)if(Math.abs(h[x][1]-g[_][1])<.004&&io(h[x],g[_])<.3){b=x,p=_;break e}if(b>=0){let x=0;for(let y=1;y<=b;y++)x+=io(h[y-1],h[y]);let _=0;for(let y=1;y<=p;y++)_+=io(g[y-1],g[y]);p={kmLive:x,kmSnap:_}}else p=null}return{line:h,km:f,comid:l,join:p}}var md=[1,1,0,-1,-1,-1,0,1],gd=[0,1,1,1,0,-1,-1,-1],Fy=16,Tm=32,Ny=.3048,no=class{static has(e){return!!(e.rainpath&&e.rainpath.d8&&e.assets&&e.assets[e.rainpath.d8.asset])}constructor(e){this.d=e;let t=e.man.rainpath;this.R=t,this.W=t.w,this.H=t.h,this.cell=t.cell,this.rect=mi(t.bounds,e.man.frame.origin),this.oh=e.man.frame.origin.h,this.active=!1,this.dd=null,this._loading=null,this.res=null,this.anim=null,this.onChange=null,e.U.uRainRect.value.set(this.rect.x0,this.rect.z0,1/this.rect.w,1/this.rect.h),this.group=new ht,this.group.name="rainpath",this.group.visible=!1,e.scene.add(this.group),this.mat=fd(1.8,.009),this.ctxMat=fd(3,.009),this.drop=new Ke(new Zn(1,16,12),new Tt({color:12577279,toneMapped:!1,depthTest:!1,transparent:!0,opacity:.95})),this.drop.renderOrder=32,this.drop.visible=!1,this.ring=new Ke(new Gs(.75,1,40).rotateX(-Math.PI/2),new Tt({color:12577279,toneMapped:!1,depthTest:!1,transparent:!0,side:Bt})),this.ring.renderOrder=32,this.ring.visible=!1,this.group.add(this.drop,this.ring);let n=new Qe().setAttribute("position",new ze(new Float32Array(6),3));this.laser=new Ni(n,new Xi({color:8246268,transparent:!0,opacity:.8,depthTest:!1,toneMapped:!1})),this.laser.frustumCulled=!1,this.laser.renderOrder=33,this.laser.visible=!1,this.aimRing=this.ring.clone(),this.aimRing.material=this.ring.material.clone(),this.aimRing.visible=!1,e.scene.add(this.laser,this.aimRing),this.aimHit=null,this.rise=null,this.panel=new Gc(e.ui,this)}async load(){if(this.dd)return this.dd;this._loading=this._loading||(async()=>{let{store:e}=this.d,t=this.R,i=this.W*this.H,[n,r,a]=await Promise.all([e.arrayBuffer(t.d8.asset).then(Ss).then(u=>new Uint8Array(u)),t.acc&&e.has(t.acc.asset)?e.arrayBuffer(t.acc.asset).then(Ss).then(u=>new Uint8Array(u)):null,t.nldi&&e.has(t.nldi.asset)?e.json(t.nldi.asset).catch(()=>null):null]);if(n.length!==i)throw new Error(`rain path grid ${n.length} != ${this.W}x${this.H}`);let o=new Uint8Array(i*2);if(r){let u=this.W,d=this.H;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let b=0;for(let g=Math.max(0,f-1);g<=Math.min(d-1,f+1);g++)for(let m=Math.max(0,p-1);m<=Math.min(u-1,p+1);m++){let x=r[g*u+m];x>b&&(b=x)}o[(f*u+p)*2+1]=b}}let l=new ri(o,this.W,this.H,Yi,zt);l.flipY=!1,l.minFilter=dt,l.magFilter=dt,l.generateMipmaps=!1,l.unpackAlignment=2,l.colorSpace=wi,l.needsUpdate=!0,this.d.U.uRain.value=l;let c=-1,h=-1;for(let u=0;u<i;u++)(n[u]&15)===8&&n[u]&Tm&&r&&r[u]>h&&(h=r[u],c=u);return{code:n,acc:r,nldi:a,tex:o,t:l,outlet:c,seen:new Uint8Array(i),queue:new Int32Array(i)}})();try{this.dd=await this._loading}finally{this._loading=null}return this.dd}async setActive(e){if(e=!!e,e===this.active)return;this.active=e;let{state:t,on:i}=this.d;if(e&&t.measure&&i.measure(!1),e&&i.closeCard&&i.closeCard(),this.panel.setActive(e),this.d.dom&&(this.d.dom.style.cursor=e?"crosshair":""),e){try{await this.load()}catch(n){console.warn("rain path",n),this.panel.error("The rain-path data could not be loaded."),this.active=!1,this.panel.setActive(!1);return}this.group.visible=!0}else this.clear();this._fadeTo=e?1:0,this._changed()}clear(){for(let e of[...this.group.children])e.userData.route&&(this.group.remove(e),e.geometry.dispose());if(this.res=null,this.anim=null,this.drop.visible=!1,this.ring.visible=!1,this.dd){let e=this.dd.tex;for(let t=0;t<e.length;t+=2)e[t]=0;this.dd.t.needsUpdate=!0}this.panel.show(null),this._changed()}_changed(){this.onChange&&this.onChange()}async dropAt(e,t){if(!this.active)return;let i=await this.load(),n=Math.floor((e-this.rect.x0)/this.cell),r=Math.floor((t-this.rect.z0)/this.cell);if(n<0||r<0||n>=this.W||r>=this.H){this.panel.error("Click inside the detailed part of the scene.");return}this.clear();let a=this.res=this._trace(i,n,r,e,t);a.onRiver=!!a.river&&a.lenOver<3&&i.outlet>=0,this._watershed(i,a.onRiver?i.outlet:r*this.W+n,a),this._build(a),this.panel.show(a),this._changed(),a.end==="edge"&&wm(i.nldi)&&this._live(a)}async _live(e){e.live={pending:!0},this.panel.show(e);let t=e.ov[e.ov.length-1],i=this.d.man.frame.origin;try{let n=await Em(t[0],t[1],i,this.dd.nldi);if(this.res!==e)return;e.live=n;let r=n.line.map(([a,o])=>{let[l,c]=Sm(a,o);return[l-i.e,-(c-i.n)]});this._ctxRibbon(e,r,e.pts.length?e.pts[e.pts.length-1]:null),e.ctx&&(this.anim?this.anim.tC=2.5:this.anim={t:0,tO:0,tR:0,tC:2.5,ctxOnly:!0},this.ctxMat.uniforms.uProg.value=-1)}catch(n){if(console.warn("rain path: live NLDI",n),this.res!==e)return;e.live={error:String(n&&n.message||n)}}this.panel.show(e),this._changed()}_ctxRibbon(e,t,i){let n=this.d.man.bounds&&this.d.man.bounds.context,r=this.d.man.frame.origin,a=n?([c,h])=>c>=n[0]-r.e&&c<=n[2]-r.e&&h>=-(n[3]-r.n)&&h<=-(n[1]-r.n):()=>!0,o=[];for(let c of t)if(a(c))o.push(c);else if(o.length)break;if(i&&o.unshift([i.x,i.z]),o.length<2)return;let l=this._smooth(o.flatMap((c,h)=>h?[c,c]:[c]),6,2,0);if(l.length>1){let c=pd(l,this.ctxMat);c.userData.route=!0,this.group.add(c),e.ctx={pts:l,mesh:c,len:l[l.length-1].a}}}_xz(e){let t=e%this.W,i=e/this.W|0;return[this.rect.x0+(t+.5)*this.cell,this.rect.z0+(i+.5)*this.cell]}_wet(e,t,i,n){if(e.code[t]&Tm)return!0;let r=this.d.getWater();return!r||!this.d.state.layers.water?!1:r.surfaceAt(i,n)>this.d.hf.sample(i,n)+.02}_trace(e,t,i,n,r){let{code:a}=e,o=this.W,l=this.H,c=[],h=i*o+t,u="edge",d=-1,f=0,p=new Set;for(;;){c.push(h);let[w,v]=this._xz(h);if(d<0&&this._wet(e,h,w,v)){d=c.length-1;break}let S=a[h]&15;if(S===8){u="edge";break}if(S>8){u="nodata";break}let L=h%o+md[S],R=(h/o|0)+gd[S];if(L<0||R<0||L>=o||R>=l){u="edge";break}if(h=R*o+L,p.has(h)||++f>6e4){u="loop";break}p.add(h)}let b=this.d.hf,g=c.map(w=>this._xz(w));g[0]=[n,r];let m=g.map(([w,v])=>b.sample(w,v)),x=0,_=0,y=0;for(let w=1;w<g.length;w++){let v=Math.hypot(g[w][0]-g[w-1][0],g[w][1]-g[w-1][1]),S=Math.max(0,w-3),L=Math.min(g.length-1,w+2),R=0;for(let B=S+1;B<=L;B++)R+=Math.hypot(g[B][0]-g[B-1][0],g[B][1]-g[B-1][1]);let N=Math.max(.005,(m[S]-m[L])/Math.max(R,1)),O=(a[c[w]]&Fy)!==0;x+=v/((O?20.3282:16.1345)*Math.sqrt(N)*Ny),_+=v,O&&(y+=v)}let M={x0:n,z0:r,cells:c,ov:g,end:d>=0?"river":u,lenOver:_,tOver:x,paved:_?y/_:0,zStart:m[0]+this.oh,zEntry:(d>=0?this.d.groundAt(g[g.length-1][0],g[g.length-1][1]):m[m.length-1])+this.oh,river:null};return d>=0&&(M.river=this._riverLeg(e,h)),M.end!=="river"&&M.end==="edge"&&(M.exit=this._side(c[c.length-1])),M}_side(e){let t=e%this.W,i=e/this.W|0;return[[i,"north"],[this.H-1-i,"south"],[t,"west"],[this.W-1-t,"east"]].sort((r,a)=>r[0]-a[0])[0][1]}_riverLeg(e,t){let[i,n]=this._xz(t),r=this.d.man.hydro&&this.d.man.hydro.centerline,a=[];if(r&&r.length>2){let c=0,h=1/0;for(let u=0;u<r.length;u++){let d=(r[u][0]-i)**2+(r[u][1]-n)**2;d<h&&(h=d,c=u)}if(c<r.length-1){let u=r[c],d=r[c+1];((i-u[0])*(d[0]-u[0])+(n-u[1])*(d[1]-u[1]))/((d[0]-u[0])**2+(d[1]-u[1])**2||1)>.5&&c++}a.push([i,n]);for(let u=c;u<r.length;u++)a.push([r[u][0],r[u][1]])}else{let{code:c}=e,h=this.W,u=t,d=0;for(;;){a.push(this._xz(u));let f=c[u]&15;if(f>=8||++d>6e4)break;let p=u%h+md[f],b=(u/h|0)+gd[f];if(p<0||b<0||p>=h||b>=this.H)break;u=b*h+p}}let o=0;for(let c=1;c<a.length;c++)o+=Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1]);let l=a[a.length-1];return{pts:a,len:o,zEnd:this.d.groundAt(l[0],l[1])+this.oh}}_watershed(e,t,i){let{code:n,seen:r,queue:a,tex:o,t:l}=e,c=this.W,h=this.H;r.fill(0);let u=0,d=0,f=0;a[d++]=t,r[t]=1;let p=c,b=0,g=h,m=0;for(;u<d;){let x=a[u++],_=x%c,y=x/c|0;f++,o[x*2]=255,_<p&&(p=_),_>b&&(b=_),y<g&&(g=y),y>m&&(m=y);for(let M=0;M<8;M++){let w=_+md[M],v=y+gd[M];if(w<0||v<0||w>=c||v>=h)continue;let S=v*c+w;!r[S]&&(n[S]&15)===(M+4&7)&&(r[S]=1,a[d++]=S)}}l.needsUpdate=!0,i.area=f*this.cell*this.cell,i.areaClipped=p===0||g===0||b===c-1||m===h-1,i.wsBox=[this.rect.x0+p*this.cell,this.rect.z0+g*this.cell,this.rect.x0+(b+1)*this.cell,this.rect.z0+(m+1)*this.cell]}_yAt(e,t){return this.d.groundAt(e,t)}_smooth(e,t,i,n){if(e.length<2)return[];let r=e.filter((c,h)=>h%2===0||h===e.length-1).map(([c,h])=>new C(c,0,h));r.length<2&&r.push(new C(e[e.length-1][0],0,e[e.length-1][1]));let a=new Sa(r,!1,"centripetal"),o=a.getLength(),l=Math.max(2,Math.min(6e3,Math.ceil(o/t)));return a.getSpacedPoints(l).map((c,h)=>({x:c.x,y:this._yAt(c.x,c.z),z:c.z,a:n+o*h/l,leg:i}))}_build(e){let t=this._smooth(e.ov.length>1?e.ov:[e.ov[0],e.ov[0].map(c=>c+.01)],1,0,0),i=t.length?t[t.length-1].a:0,n=e.river?this._smooth(e.river.pts,2,1,i):[],r=t.concat(n);if(e.pts=r,e.aOver=i,e.aEnd=r.length?r[r.length-1].a:0,r.length>1){let c=pd(r,this.mat);c.userData.route=!0,this.group.add(c),e.mesh=c}let a=this.dd&&this.dd.nldi;if(e.ctx=null,e.river&&a&&a.downstream_xz&&a.downstream_xz.length>=4){let c=a.downstream_xz,h=[];for(let u=0;u<c.length;u+=2)h.push([c[u],c[u+1]]);this._ctxRibbon(e,h,r[r.length-1])}this.rise=this.d.state.rise;let o=Ve.clamp(2+i/110,2.5,9),l=n.length?Ve.clamp(2+(e.aEnd-i)/700,2,6):0;this.anim={t:0,tO:o,tR:l,tC:e.ctx?2.5:0},this.mat.uniforms.uProg.value=0,this.ctxMat.uniforms.uProg.value=-1,this.ring.position.set(e.x0,this._yAt(e.x0,e.z0),e.z0),this.ring.visible=!0}_at(e,t){let i=0,n=e.length-1;for(;n-i>1;){let l=i+n>>1;e[l].a<=t?i=l:n=l}let r=e[i],a=e[n],o=a.a>r.a?Ve.clamp((t-r.a)/(a.a-r.a),0,1):0;return[r.x+(a.x-r.x)*o,r.y+(a.y-r.y)*o,r.z+(a.z-r.z)*o]}update(e,t){let i=this.d.U,n=i.uRainP.value;if(!this.active&&n.x===0&&n.y===0&&!this.group.visible)return;let r=Math.min(1,e*4);if(n.y+=((this.active?1:0)-n.y)*r,n.x+=((this.active&&this.res?1:0)-n.x)*r,!this.active&&n.x<.01&&n.y<.01){n.set(0,0,0,0),this.group.visible=!1,this.mat.uniforms.uProg.value=0;return}this.mat.uniforms.uTime.value+=e,this.ctxMat.uniforms.uTime.value+=e;let a=this.res,o=this.anim,l=d=>Math.max(.35,t.position.distanceTo(d)*.013);if(a&&this.d.state.rise!==this.rise&&a.pts&&(this.rise=this.d.state.rise,a.mesh&&bm(a.mesh,a.pts,(d,f)=>this._yAt(d,f))),this.ring.visible&&(this.ring.scale.setScalar(l(this.ring.position)*2.2),this.ring.material.opacity=.5+.4*Math.sin(this.mat.uniforms.uTime.value*4)),!a||!o)return;o.t+=e;let c=a.pts,h=null,u=null;if(o.ctxOnly?o.t<o.tC&&(h=a.aEnd,u=a.ctx.len*(o.t/o.tC)):o.t<o.tO?h=a.aOver*Uy(o.t/o.tO):o.t<o.tO+o.tR?h=a.aOver+(a.aEnd-a.aOver)*((o.t-o.tO)/o.tR):a.ctx&&o.t<o.tO+o.tR+o.tC&&(h=a.aEnd,u=a.ctx.len*((o.t-o.tO-o.tR)/o.tC)),h!==null){this.mat.uniforms.uProg.value=h;let d=this._at(c,h);if(this.drop.position.set(d[0],d[1]+.3,d[2]),u!==null){this.ctxMat.uniforms.uProg.value=u;let f=this._at(a.ctx.pts,u);this.drop.position.set(f[0],f[1]+.3,f[2])}this.drop.scale.setScalar(l(this.drop.position)),this.drop.visible=!0}else this.mat.uniforms.uProg.value=1e9,this.ctxMat.uniforms.uProg.value=1e9,this.drop.visible=!1,this.anim=null,this._changed()}aim(e,t){let i=this.d.hf.raycast(e,t);this.aimHit=i;let n=this.laser.geometry.attributes.position.array,r=i||{x:e.x+t.x*50,y:e.y+t.y*50,z:e.z+t.z*50};return n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=r.x,n[4]=r.y,n[5]=r.z,this.laser.geometry.attributes.position.needsUpdate=!0,this.laser.visible=!0,this.aimRing.visible=!!i,i&&(this.aimRing.position.set(i.x,this._yAt(i.x,i.z)+.03,i.z),this.aimRing.scale.setScalar(Math.max(.3,Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)*.02))),i}fire(){this.laser.visible=!1,this.aimRing.visible=!1;let e=this.aimHit;return this.aimHit=null,e&&this.dropAt(e.x,e.z),!!e}summary(){return this.panel.lines(this.res)}frame(){let e=this.res;if(!e||!e.pts||!this.d.flyTo)return;let t=1/0,i=1/0,n=-1/0,r=-1/0;for(let h of e.pts)t=Math.min(t,h.x),i=Math.min(i,h.z),n=Math.max(n,h.x),r=Math.max(r,h.z);e.wsBox&&(t=Math.min(t,e.wsBox[0]),i=Math.min(i,e.wsBox[1]),n=Math.max(n,e.wsBox[2]),r=Math.max(r,e.wsBox[3]));let a=(t+n)/2,o=(i+r)/2,l=Math.max(120,Math.hypot(n-t,r-i)*.62),c=this._yAt(a,o);this.d.flyTo([a-l*.25,c+l*1.05,o+l*.75],[a,c,o])}};function Uy(s){return s=Math.min(Math.max(s,0),1),s*s*(3-2*s)}var er={low:{pr:[.6,1],K:.45,shadow:0,hero:6,refl:0,caustics:0,detail:0,tree:[150,900,30,60]},medium:{pr:[.75,1.25],K:.6,shadow:1024,hero:12,refl:1,caustics:1,detail:1,tree:[230,1400,45,120]},mobile:{pr:[1,1],K:.45,shadow:0,hero:4,refl:0,caustics:0,detail:0,tree:[150,700,40,40],cache:140,macroPx:2048},vrlow:{pr:[1,1],K:.35,shadow:0,hero:6,refl:0,caustics:0,detail:0,tree:[60,500,15,30],bld:200},vr:{pr:[1,1],K:.5,shadow:0,hero:6,refl:0,caustics:0,detail:1,tree:[120,900,25,50],bld:300},vrhigh:{pr:[1,1],K:.75,shadow:0,hero:6,refl:0,caustics:0,detail:1,tree:[160,1300,40,80],bld:600},high:{pr:[1,1.5],K:1,shadow:2048,hero:16,refl:1,caustics:1,detail:1,tree:[450,2600,80,200]}},Oy="America/Chicago",bd=s=>String(s).startsWith("vr");function ky(){try{return JSON.parse(localStorage.getItem("sg3d.prefs")||"{}")}catch{return{}}}function xd(s){try{localStorage.setItem("sg3d.prefs",JSON.stringify(s))}catch{}}async function Am(s){let e={t0:performance.now()},t=A=>{e[A]=Math.round(performance.now()-e.t0)},i=await tc.create();t("manifest");let n=i.manifest,r=n.frame.origin,a=n.frame.timezone||Oy,o={lat:n.live?.weather?.lat??30.626,lon:n.live?.weather?.lon??-97.855,gridConv:n.frame.gridConvergenceDeg||0},l=ky(),c=sc(Date.now(),a),h={layers:{imagery:!0,hillshade:!1,water:!0,hotspots:!0,roads:!1,flood:!1,contours:!1,labels:!1},tint:0,y:c.y,m:c.m,d:c.d,minutes:c.minutes,rise:0,speed:.6,clouds:35,wind:6,live:l.live!==!1,quality:er[l.quality]&&!bd(l.quality)?l.quality:/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<1100?"mobile":"medium",debug:!!l.debug,qualityChosen:!!er[l.quality]&&!bd(l.quality)};nc(Date.now(),o.lat,o.lon).elevation<10*Math.PI/180&&(h.minutes=630);let u={},d=new Ac(s,n,h,u),f=n.assets||{},p=A=>A&&f[A]?f[A].bytes:0,b=[n.terrain.height.asset,n.terrain.context?.asset,n.imagery.macro[0].asset,n.imagery.context?.asset,n.masks?.landcover?.asset,n.hydro?.baseWse?.asset,n.hydro?.fill?.asset,n.hydro?.flow?.asset].reduce((A,D)=>A+p(D),0)||1,g=A=>(A/1e6).toFixed(1);i.onProgress=A=>d.setLoading(`Loading terrain and imagery… ${g(Math.min(A,b))} of ${g(b)} MB`,Math.min(A/b,1)),d.setLoading("Loading terrain and imagery…",0);let m=new Zl({antialias:!0,powerPreference:"high-performance"});m.toneMapping=Oa,m.shadowMap.enabled=!0,m.shadowMap.autoUpdate=!1,d.view.appendChild(m.domElement),m.domElement.tabIndex=0;let x=new Ns,_=new Wt(50,1,1,6e4),y=()=>new Ze,M={uHeight:{value:null},uHeightRect:{value:y()},uCell:{value:1},uMacro:{value:null},uMacroRect:{value:y()},uHero:{value:null},uHeroIndex:{value:null},uHeroGrid:{value:y()},uHeroInfo:{value:new C},uHydro:{value:null},uHydroRect:{value:y()},uWater:{value:new C(0,0,1)},uBed:{value:1},uGreen:{value:0},uLayers:{value:new Ze(1,0,1,0)},uLandcover:{value:null},uLandcoverRect:{value:y()},uOverlay:{value:null},uOverlayRect:{value:y()},uFlood:{value:null},uVec:{value:new Ze(0,0,0,r.h)},uTint:{value:new Ze(0,.78,0,60)},uSkyCube:{value:null},uHaze:{value:new Ze(36e-6,3.2,5600,8600)},uSunDir:{value:new C(0,1,0)},uSunColor:{value:new C(1,1,1)},uAmbient:{value:new C(1,1,1)},uFlow:{value:null},uFoam:{value:null},uWaves:{value:null},uFlowP:{value:new Ze(h.speed,0,0,1)},uWaterFx:{value:new Ze(1,1,.5,0)},uWind:{value:new Ze(.34,-.94,.6,0)},uTreeFade:{value:new Ae(70,90)},uNight:{value:0},uRain:{value:null},uRainRect:{value:y()},uRainP:{value:y()}},w=n.terrain.height,v=mi(w.bounds,r),S=new cc(i,M,m),L=new mc(m,x,M,o),R=async()=>{let A=n.masks?.landcover;if(!A||!i.has(A.asset))return;let D=await i.imageBitmap(A.asset,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),G=new wt(D);G.flipY=!1,G.premultiplyAlpha=!1,G.generateMipmaps=!1,G.minFilter=dt,G.needsUpdate=!0;let oe=mi(A.bounds||w.bounds,r);M.uLandcover.value=G,M.uLandcoverRect.value.set(oe.x0,oe.z0,1/oe.w,1/oe.h),M.uLayers.value.w=1},[N,,O,B]=await Promise.all([i.arrayBuffer(w.asset).then(A=>Ys(A,w.w,w.h,w.scale,w.offset-r.h)),S.loadMacro(er[h.quality].macroPx||0),kp(i,M),Bp(i,M,v).catch(A=>(console.warn("context terrain skipped",A),null)),R().catch(A=>console.warn("landcover skipped",A))]);t("assets"),d.setLoading("Building the scene…");let I=new Gr(N,w.w,w.h,v);M.uHeight.value=Np(I),M.uHeightRect.value.set(v.x0,v.z0,1/v.w,1/v.h),M.uCell.value=I.cell,m.extensions.has("OES_texture_float_linear")||console.warn("float texture filtering is unavailable: terrain shading and water depth will look blocky"),t("heightfield");let X=new lc(I,Up(M));x.add(X.group),B&&x.add(B.group);let j=O?new gc(O,M):null;j&&x.add(j.mesh),d.setRiverAvailable(!!j),t("water");let z=null,ne=null,K=!1,ie=()=>{K||(K=!0,re().catch(A=>{console.warn("streaming",A),d.setStream(null)}))},re=async()=>{let A=i.loaded;if(i.onProgress=D=>d.setStream(`Loading buildings, trees and bridges… ${g(D-A)} MB`),d.setStream("Loading buildings, trees and bridges…"),[z,ne]=await Promise.all([n.buildings&&i.has(n.buildings.asset)?Pc.load(i,M).catch(D=>(console.warn("buildings skipped",D),null)):null,n.trees&&i.has(n.trees.instances?.asset)?Uc.load(i,M,I,r).catch(D=>(console.warn("trees skipped",D),null)):null]),z&&(x.add(z.group),d.enableLayer("buildings",`${z.count} buildings: hover or click one`)),ne){let D=er[h.quality];ne.setRange(D.tree[0],D.tree[1],D.tree[2],D.tree[3]),ni.tier=-1,x.add(ne.group),d.enableLayer("trees",`${ne.n} trees`)}for(let[D,G]of[["buildings",!!z],["trees",!!ne]])h.layers[D]=G,d.rows[D].querySelector("input").checked=G;It.trees=ne,It.buildings=z,It.vr=ni,await rm(i,x,M).catch(D=>console.warn("models skipped",D)),i.onProgress=null,d.setStream(null),L.changed=!0,t("objects")};t("water");let Pe=(A,D)=>{let G=I.contains(A,D)?I.sample(A,D):B?B.hf.sample(A,D):I.sample(A,D);return j&&h.layers.water?Math.max(G,j.surfaceAt(A,D)):G},he=n.bounds?.core?mi(n.bounds.core,r):v,q=new Ec(_,m.domElement,{x0:he.x0+10,z0:he.z0+10,x1:he.x0+he.w-10,z1:he.z0+he.h-10},Pe),te=n.hotspots||[],me=null;n.content&&i.has(n.content.asset)&&i.json(n.content.asset).then(A=>{me=A;let D=A.layers_help||{};d.setLayerHelp({imagery:D.imagery,water:D.water,buildings:D.buildings,trees:D.trees,roads:D.roads_trails,flood:D.flood_zones,contours:D.contours,tint:D.elevation})}).catch(()=>{});let Ie=new Map,ue=new bc(x,te,d.labels,A=>u.hotspot(A)),He=()=>{let A=te.length?te.reduce((D,G)=>D.add(new C().fromArray(G.position)),new C).multiplyScalar(1/te.length):new C(he.x0+he.w/2,0,he.z0+he.h/2);return A.y=Pe(A.x,A.z),{position:[A.x-380,A.y+1050,A.z+1650],target:[A.x,A.y,A.z]}};u.hotspot=async A=>{let D=te.find(we=>we.id===A);if(!D)return;ue.active=A;let G=D.camera&&D.camera.position?.length===3?D.camera:{position:[D.position[0]-95,D.position[1]+70,D.position[2]+150],target:D.position};q.flyTo(G.position,G.target);let oe=await Rt(D);ue.active===A&&d.showCard(D,oe,me)};let Rt=async A=>(Ie.has(A.id)||Ie.set(A.id,i.has(A.card)?await i.json(A.card).catch(()=>null):null),Ie.get(A.id));u.closeCard=()=>{ue.active=null,d.hideCard()},u.overview=()=>{u.closeCard();let A=He();q.flyTo(A.position,A.target)},u.north=()=>q.northUp(),u.help=()=>d.showHelp(me,n);let Ee=null,at=["overview",...te.map(A=>A.id),"overview"],Ye=()=>{let A=at[Ee.i];A==="overview"?u.overview():u.hotspot(A),Ee.wait=A==="overview"?4:13;let D=te.find(G=>G.id===A);d.tour(`Tour ${Ee.i+1}/${at.length} · ${D?D.title:"Overview"}`,Ee.paused)};u.tour=()=>{ge&&u.replayCtl("end"),Ee={i:0,paused:!1,wait:0},Ye()},u.tourCtl=A=>{if(Ee){if(A==="stop"){Ee=null,d.tour(null);return}if(A==="pause"){Ee.paused=!Ee.paused,d.tour(d.tourEl.querySelector(".tour-label").textContent,Ee.paused);return}A==="next"&&(Ee.paused=!1,++Ee.i>=at.length?u.tourCtl("stop"):Ye())}};let qe=A=>{!Ee||Ee.paused||q.fly||(Ee.wait-=A)<=0&&u.tourCtl("next")},vt=n.events||[],Ot=new Map,li=9e5,Mt=[1,2,4,.5],Ei=new Oc(x,M,h.quality==="mobile"?3e3:9e3),ge=null,Ti=A=>A.camera&&A.camera.position?.length===3?A.camera:{position:[A.position[0]-95,A.position[1]+70,A.position[2]+150],target:A.position},Ai=A=>{if(A&&A.camera&&A.camera.position?.length===3)return A.camera;let D=A&&te.find(tt=>tt.id===A.hotspot);if(!D)return He();let G=Ti(D),oe=G.position,we=G.target,ke=2.3;return{position:[we[0]+(oe[0]-we[0])*ke,we[1]+(oe[1]-we[1])*ke+25,we[2]+(oe[2]-we[2])*ke],target:we}},ii=A=>new Date(A).toLocaleString("en-US",{timeZone:ge.tz,weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),k=(A,D)=>{let G=ge.E,oe=G.ev,we=G.beats[A],ke=oe.sources||[];d.replayCard({title:we?we.title:oe.title,when:we?ii(we.ms):`${ii(G.t0)} – ${ii(G.t1)}`,caption:we?we.caption:"The river level, rain, clouds, wind and sun follow the event hour by hour, pausing at each moment worth a closer look. Open the note below for how it was put together.",source:we&&Number.isInteger(we.source)?ke[we.source]:null,method:oe.method,basis:oe.peak&&oe.peak.basis,sources:ke,open:D})},ci=A=>{ge.flown=A;let D=ge.E.beats[A],G=D&&te.find(we=>we.id===D.hotspot),oe=Ai(D);if(ue.active=G?G.id:null,m.xr.isPresenting&&ni.active){ni.beat(oe,G);return}q.flyTo(oe.position,oe.target)},Ct=(A,D)=>{h.layers[A]!==D&&(ge.changed[A]=h.layers[A],h.layers[A]=D,d.rows[A].querySelector("input").checked=D,u.layer(A,D))},ft=(A,D)=>{let G=ge.E,oe=om(G,A);ge.t=A,h.rise=Ve.clamp(oe.rise??0,-.3,Ka),h.speed=Ve.clamp(.35+.3*Math.max(h.rise,0),.3,3),d.syncRiver(),u.river(),h.rise>2&&le.has("floodZones")&&Ct("flood",!0),Ei.setRate(oe.rain??0);let we=performance.now();(D||we-ge.skyAt>250)&&(ge.skyAt=we,Object.assign(h,sc(A,a)),oe.cloud!==null&&(h.clouds=Ve.clamp(oe.cloud,0,100)),oe.wind!==null&&(h.wind=Ve.clamp(oe.wind,0,40)),oe.windDir!==null&&(h.windDir=oe.windDir),u.time(),d.syncSky(),u.sky());let ke=lm(G,A);ke!==ge.beat&&(ge.beat=ke,k(ke,!1),ge.playing&&!ge.drag&&ke!==ge.flown&&ci(ke));let tt=Je=>Math.round(Je/.3048),Me=`River ${h.rise>=.005?`+${h.rise.toFixed(1)} m (${tt(h.rise)} ft)`:"base level"} · rain ${(oe.rain??0).toFixed(0)} mm/h${oe.wind!==null?` · wind ${Math.round(oe.wind)} mph`:""}`,_t=oe.stage!==null?`Georgetown gauge (downstream): ${oe.stage.toFixed(1)} ft${oe.q!==null?` · ${Math.round(oe.q).toLocaleString("en-US")} ft³/s`:""}`:"";d.replayState((A-G.t0)/(G.t1-G.t0),ii(A),Me,ge.playing,ge.speed,_t)};u.replay=async A=>{let D=vt.find(we=>we.id===A)||vt[0];if(!D||!j||ge)return;Ot.has(D.id)||Ot.set(D.id,am(await i.json(D.asset)));let G=Ot.get(D.id);if(G.ms.length<2||ge)return;Ee&&u.tourCtl("stop"),h.measure&&u.measure(!1),se.playing=!1,d.showTimeline(!1);let oe={live:h.live,rise:h.rise,speed:h.speed,clouds:h.clouds,wind:h.wind,windDir:h.windDir,y:h.y,m:h.m,d:h.d,minutes:h.minutes,active:ue.active,cam:[_.position.toArray(),q.target.toArray()]};u.closeCard(),h.live=!1,d.syncLive(Z.describe()),ge={E:G,meta:D,saved:oe,tz:G.ev.tz||a,t:G.t0,beat:-2,flown:-1,playing:!0,speed:1,hold:2.5,skyAt:0,changed:{},drag:!1},d.replay(G,H&&Number.isFinite(H.r100)?H.r100:null,ge.tz),ci(-1),ft(G.t0,!0),It.replay=ge,It.replayTick=_e},u.replaySeek=(A,D)=>{ge&&(ge.drag=!D,ge.hold=0,ft(ge.E.t0+(ge.E.t1-ge.E.t0)*A,D),D&&ge.beat!==ge.flown&&ci(ge.beat))},u.replayCtl=A=>{if(ge&&(A==="play"&&(ge.playing=!ge.playing,ge.playing&&ge.t>=ge.E.t1?(ge.beat=-2,ge.flown=-2,ft(ge.E.t0,!0)):ft(ge.t,!0)),A==="speed"&&(ge.speed=Mt[(Mt.indexOf(ge.speed)+1)%Mt.length],ft(ge.t,!1)),A==="method"&&k(ge.beat,!0),A==="end")){let D=ge.saved;for(let[G,oe]of Object.entries(ge.changed))h.layers[G]=oe,d.rows[G].querySelector("input").checked=oe,u.layer(G,oe);if(ge=null,It.replay=null,Ei.setRate(0),d.replay(null),d.replayCard(null),Object.assign(h,{live:D.live,rise:D.rise,speed:D.speed,clouds:D.clouds,wind:D.wind,windDir:D.windDir,y:D.y,m:D.m,d:D.d,minutes:D.minutes}),u.time(),d.syncRiver(),d.syncSky(),u.river(),u.sky(),q.fly&&q._endFly(!1),q.set(D.cam[0],D.cam[1]),ue.active=null,D.active){let G=te.find(oe=>oe.id===D.active);G&&(ue.active=G.id,d.showCard(G,Ie.get(G.id),me))}Y()}};let _e=A=>{if(!ge)return;if(h.live){ge.saved.live=!0,u.replayCtl("end");return}if(!ge.playing||ge.drag)return;if(ge.hold>0){q.fly||(ge.hold-=A);return}let D=ge.E,G=D.beats[ge.beat+1],oe=ge.t+A*li*ge.speed;G&&oe>=G.ms&&(oe=G.ms,ge.hold=Ve.clamp(String(G.caption||"").split(/\s+/).length/3.3,5,14)/Math.sqrt(ge.speed)),oe>=D.t1&&(oe=D.t1,ge.playing=!1),ft(oe,!ge.playing)},Pt=new ht;Pt.renderOrder=30,x.add(Pt);let Ne=[],Re=null,P=()=>{for(let A of[...Pt.children])Pt.remove(A),A.geometry.dispose()};u.measure=A=>{h.measure=A===void 0?!h.measure:A,h.measure&&Re&&Re.setActive(!1),Ne=[],P(),d.setMeasuring(h.measure),d.showMeasure(null)};let E=A=>{Ne.length>=2&&(Ne=[],P()),Ne.push(new C(A.x,A.y,A.z));let D=new Ke(new Zn(1,12,8),new Tt({color:16639626,depthTest:!1,toneMapped:!1}));if(D.position.copy(Ne[Ne.length-1]),D.scale.setScalar(Math.max(.6,_.position.distanceTo(D.position)*.006)),D.renderOrder=31,Pt.add(D),Ne.length<2)return;let[G,oe]=Ne,we=Math.hypot(oe.x-G.x,oe.z-G.z),ke=Math.max(2,Math.min(600,Math.ceil(we/I.cell))),tt=[],Me=[],_t=0,Je=1/0,Dt=-1/0,yt=0,ct=null;for(let $e=0;$e<=ke;$e++){let Lt=$e/ke,ei=G.x+(oe.x-G.x)*Lt,mt=G.z+(oe.z-G.z)*Lt,Ft=I.sample(ei,mt),Li=we*Lt;if(ct){let ir=Li-ct[0],vd=Ft-ct[1];_t+=Math.hypot(ir,vd),ir>0&&(yt=Math.max(yt,Math.atan2(Math.abs(vd),ir)*180/Math.PI))}ct=[Li,Ft],tt.push([Li,Ft+r.h]),Me.push(ei,Ft+.4,mt),Je=Math.min(Je,Ft+r.h),Dt=Math.max(Dt,Ft+r.h)}let Gt=new Qe;Gt.setAttribute("position",new ut(Me,3));let si=new Ni(Gt,new Xi({color:16639626,depthTest:!1,toneMapped:!1}));si.renderOrder=30,Pt.add(si),d.showMeasure({horiz:we,along:_t,z0:tt[0][1],z1:tt[ke][1],zmin:Je,zmax:Dt,maxSlope:yt,prof:tt})},H=n.hydro&&n.hydro.floodProfile,ae=[{label:"Today",rise:null,title:"Follow the live gauge again"}];j&&ae.push({label:"Base level",rise:0,title:"The water surface the lidar saw"}),j&&H&&Number.isFinite(H.r100)&&ae.push({label:"1 % flood (100-yr)",rise:H.r100,title:"FEMA 1 % annual-chance water surface at the gauge (cross-sections) — illustrative"}),j&&H&&Number.isFinite(H.r500)&&ae.push({label:"0.2 % flood (500-yr)",rise:Math.min(H.r500,12),title:"Level whose flooded area matches FEMA's 0.2 % zone — illustrative"}),ae.length>1&&d.setPresets(ae),u.preset=A=>{if(A===null||Number.isNaN(A)){h.live=!0,u.live();return}h.live=!1,h.rise=A,d.syncRiver(),u.river(),u.live(),A>2&&!h.layers.flood&&le.has("floodZones")&&(h.layers.flood=!0,d.rows.flood.querySelector("input").checked=!0,u.layer("flood",!0))};let Q={imagery:1,hillshade:0,roads:0,flood:0,contours:0},le=new vc(i,M,v),pe=null,J=null,ee=()=>me&&me.layers_help&&!Array.isArray(me.layers_help)?me.layers_help:{};(le.has("roads")||le.has("trails"))&&d.enableLayer("roads","Roads (amber = highways) and trails (red)"),le.has("floodZones")&&d.enableLayer("flood","FEMA National Flood Hazard Layer zones"),le.has("labels")&&d.enableLayer("labels","Place, road and river names"),d.enableLayer("contours","Contour lines every 2 m, heavier every 10 m");let be=A=>Math.round(A/.3048),F=()=>{let A="";h.layers.flood&&(A+='<div><i style="background:#3a1f9e"></i>Floodway</div><div><i style="background:#1f55cc"></i>1 % annual chance (100-year)</div><div><i style="background:#d9731a"></i>0.2 % annual chance (500-year)</div><div>Source: FEMA flood hazard layer</div>'),h.layers.roads&&(A+='<div><i style="background:#ffb035"></i>Highways <i style="background:#dcdcdc;margin-left:8px"></i>Streets <i style="background:#cc2545;margin-left:8px"></i>Trails</div>'),h.tint===1&&(A+=`<div class="ramp" style="background:linear-gradient(90deg,#0d3a20,#566b1c,#9e8034,#73391c,#d9d1c7)"></div><div class="ends"><span>${Math.round(I.min+r.h)} m (${be(I.min+r.h)} ft)</span><span>${Math.round(I.max+r.h)} m (${be(I.max+r.h)} ft)</span></div>`),h.tint===2&&(A+='<div class="ramp" style="background:linear-gradient(90deg,#1c5c26,#bfae1c,#d9520d,#8c0820)"></div><div class="ends"><span>flat</span><span>12°</span><span>25°</span><span>45°+</span></div>'),d.setLegend(A)};u.tint=()=>{M.uTint.value.set(h.tint,.78,I.min,I.max),F()},u.layer=async(A,D)=>{if(A==="roads"&&D&&await le.roads(),A==="flood"&&D&&(J=await le.flood()),A==="labels"){if(D&&!pe){let G=document.createElement("div");G.className="labels",d.labels.before(G),pe=new _c(G,(await i.json(le.vec.labels)).labels||[],Pe)}pe&&pe.setVisible(D)}A in Q&&(Q[A]=D?1:0),F(),A==="water"&&j&&(j.mesh.visible=D,M.uWater.value.z=D?1:0),A==="hotspots"&&(ue.setVisible(D),D||u.closeCard()),A==="buildings"&&z&&(z.group.visible=D,D||(z.setHover(-1),z.setSelected(-1),d.tip(null))),A==="trees"&&ne&&ne.setVisible(D),A==="green"&&(M.uGreen.value=D?1:0),L.changed=!0},u.time=()=>{L.setTime(Ip(h.y,h.m,h.d,h.minutes,a)),d.syncTime(L.elevation*180/Math.PI,L.azimuth*180/Math.PI)},u.now=()=>{Object.assign(h,sc(Date.now(),a)),u.time()},u.river=()=>{M.uWater.value.x=h.rise,M.uFlowP.value.x=h.speed,M.uWaterFx.value.w=Ve.smoothstep(h.rise,.8,4.5)*.85,j&&j.setRise(h.rise)},u.sky=()=>{let A=(h.windDir??160)*Math.PI/180;M.uWind.value.x=-Math.sin(A),M.uWind.value.y=Math.cos(A),M.uWind.value.z=h.wind/10,L.setWeather(h.clouds/100,h.wind),M.uWaterFx.value.z=Math.min(h.wind/16,1.6)};let Z=new Rc(n,i,a),Y=()=>{let A=Z.data.gauge,D=Z.data.weather,G=n.hydro&&n.hydro.gauge;h.live&&(A&&j&&G&&Number.isFinite(A.stage_ft)&&(h.rise=Ve.clamp(Math.max(A.stage_ft*.3048-G.wse0,j.minRise(I,G.x,G.z)),-.3,Ka)),A&&Number.isFinite(A.velocity_fps)&&(h.speed=Ve.clamp(A.velocity_fps*.3048,0,3)),D&&Number.isFinite(D.cloud)&&(h.clouds=D.cloud),D&&Number.isFinite(D.wind_mph)&&(h.wind=Math.min(D.wind_mph,40)),D&&Number.isFinite(D.wind_dir)&&(h.windDir=D.wind_dir),d.syncRiver(),d.syncSky(),u.river(),u.sky()),d.syncLive(Z.describe())};u.live=()=>{xd({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),Y()};let de=new Cc(i,n),se={f:1,playing:!1},xe=A=>new Date(A*1e3).toLocaleString("en-US",{timeZone:a,month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});de.load().then(A=>{if(!A)return;let D=de.max;d.setTimeline(de.chart(600,64),`Record ${D.stage.toFixed(2)} ft · ${new Date(D.t*1e3).toLocaleDateString("en-US",{timeZone:a,month:"short",day:"numeric"})}`)}).catch(A=>console.warn("gauge history",A)),u.timeline=A=>{A&&ge&&u.replayCtl("end"),d.showTimeline(A),A?u.scrub(se.f):se.playing=!1},u.scrub=A=>{if(!de.ok)return;se.f=Math.min(Math.max(A,0),1);let D=de.start+(de.end-de.start)*se.f,G=de.at(D),oe=n.hydro&&n.hydro.gauge;h.live&&(h.live=!1,u.live()),j&&oe&&Number.isFinite(G.stage)&&(h.rise=Ve.clamp(Math.max(G.stage*.3048-oe.wse0,j.minRise(I,oe.x,oe.z)),-.3,12)),Number.isFinite(G.vel)&&G.vel!==null&&(h.speed=Ve.clamp(G.vel*.3048,0,3)),d.syncRiver(),u.river(),d.tlCursor(se.f,G.exact?xe(D):`${G.date} (daily max)`,`${G.stage.toFixed(2)} ft${G.vel!==null&&Number.isFinite(G.vel)?` · ${G.vel.toFixed(2)} ft/s`:""}`,se.playing)},u.tlPlay=()=>{se.playing=!se.playing,se.playing&&se.f>=.999&&(se.f=0),u.scrub(se.f)};let Le=null,et=async()=>{if(Le||!le.has("roads"))return;Le=new ht;let A=await i.json(le.vec.roads),D=[];for(let Me of A.roads||[]){let _t=Me.p,Je=20;for(let Dt=2;Dt<_t.length;Dt+=2){let yt=_t[Dt-2],ct=_t[Dt-1],Gt=_t[Dt]-yt,si=_t[Dt+1]-ct,$e=Math.hypot(Gt,si);for(let Lt=Je;Lt<$e;Lt+=40){let ei=yt+Gt*Lt/$e,mt=ct+si*Lt/$e;I.contains(ei,mt)&&D.push(ei,I.sample(ei,mt)+7,mt)}Je=((Je-$e)%40+40)%40}}let G=document.createElement("canvas");G.width=G.height=64;let oe=G.getContext("2d"),we=oe.createRadialGradient(32,32,0,32,32,32);we.addColorStop(0,"rgba(255,236,200,1)"),we.addColorStop(.18,"rgba(255,190,110,0.85)"),we.addColorStop(1,"rgba(255,150,60,0)"),oe.fillStyle=we,oe.fillRect(0,0,64,64);let ke=new Qe;ke.setAttribute("position",new ut(D,3));let tt=new vn({size:9,map:new Ui(G),transparent:!0,depthWrite:!1,blending:Ua,opacity:0});Le.add(new Yn(ke,tt)),Le.mat=tt,x.add(Le)},ce=A=>{se.playing&&(se.f+=A/40,se.f>=1&&(se.f=1,se.playing=!1),u.scrub(se.f))},Oe=()=>Z.load().then(Y).catch(A=>console.warn("live data",A));Oe(),setInterval(Oe,15*6e4);let Be=1,ye=1,lt=.6,kt=()=>{if(m.xr.isPresenting)return;let A=d.view.clientWidth||1,D=d.view.clientHeight||1;m.setPixelRatio(Be),m.setSize(A,D,!1),_.aspect=A/D,_.updateProjectionMatrix()};u.quality=()=>{let A=er[h.quality],D=window.devicePixelRatio||1;lt=Math.min(A.pr[0],D),ye=Math.min(A.pr[1],D),Be=ye,X.K=A.K,X.cap=A.cache||260,ne&&ne.setRange(A.tree[0],A.tree[1],A.tree[2],A.tree[3]),L.setShadows(A.shadow),S.layers!==Math.min(A.hero,(n.imagery.hero||[]).length)&&S.initHero(A.hero),M.uWaterFx.value.x=A.refl,M.uWaterFx.value.y=A.caustics,M.uLayers.value.z=A.detail,bd(h.quality)||xd({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),kt()},no.has(n)&&(Re=new no({store:i,man:n,scene:x,U:M,hf:I,groundAt:Pe,getWater:()=>j,state:h,ui:d,on:u,dom:m.domElement,flyTo:(A,D)=>q.flyTo(A,D)}));let pn=B&&B.hf?{x0:B.hf.x0+150,z0:B.hf.z0+150,x1:B.hf.x1-150,z1:B.hf.z1-150}:{x0:he.x0,z0:he.z0,x1:he.x0+he.w,z1:he.z0+he.h},ni=new Hc({renderer:m,scene:x,camera:_,hf:I,ctxHf:B?B.hf:null,groundAt:Pe,spots:te,hotspots:ue,terrain:X,getTrees:()=>ne,getBuildings:()=>z,getQ:()=>er[h.quality]||er.vr,bounds:pn}),In=(A,D)=>A.dispatchEvent(new Event(D)),so=0,Dn=null;ni.setControls({presets:ae,spots:te,rise:{min:+d.rise.min,max:+d.rise.max,step:.05,get:()=>h.rise,set:A=>{d.rise.value=A,In(d.rise,"input")},text:()=>d.riseOut.textContent},time:{min:+d.time.min,max:+d.time.max,step:5,get:()=>Dn??h.minutes,text:()=>`${d.timeOut.textContent} · ${d.sunOut.textContent}`,now:()=>u.now(),set:A=>{Dn=A;let D=performance.now();D-so>150&&(so=D,d.time.value=A,In(d.time,"input"),Dn=null)},done:()=>{Dn!==null&&(d.time.value=Dn,In(d.time,"input"),Dn=null)}},preset:A=>u.preset(A),live:{get:()=>h.live,set:A=>{d.liveBox.checked=A,In(d.liveBox,"change")},text:()=>d.liveText&&d.liveText.gauge||""},layers:()=>Object.entries(d.rows).filter(([A,D])=>A!=="labels"&&!D.querySelector("input").disabled).map(([A,D])=>({id:A,label:D.querySelector(".name").textContent,on:!!h.layers[A]})),setLayer:(A,D)=>{let G=d.rows[A].querySelector("input");G.checked=D,In(G,"change")},quality:{get:()=>h.quality,set:A=>{h.quality=A,u.quality(),ni.tier=-1}},card:A=>Rt(A),replay:{events:vt,get:()=>ge,start:()=>u.replay(vt[0]&&vt[0].id),ctl:A=>u.replayCtl(A),seek:(A,D)=>u.replaySeek(A,D)},rain:Re&&{on:()=>Re.active,set:A=>Re.setActive(A),clear:()=>Re.clear(),lines:()=>Re.summary(),aim:(A,D)=>Re.aim(A,D),fire:()=>Re.fire()}}),Re&&(Re.onChange=()=>{ni.menu&&(ni.menu.dirty=!0)});for(let A of["replay","replayState","replayCard"]){let D=d[A].bind(d);d[A]=(...G)=>{let oe=D(...G);return ni.onReplay(A,G),oe}}let Fn={session:null,prevQuality:null};navigator.xr&&navigator.xr.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(A=>{A&&(m.xr.enabled=!0,d.vrBtn.hidden=!1)}).catch(()=>{}),u.vr=async()=>{if(Fn.session){Fn.session.end();return}let A=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]});Fn.session=A,Ee&&u.tourCtl("stop"),q.fly&&q._endFly(!1),Fn.prevQuality=h.quality,h.quality="vr",u.quality(),m.xr.setFramebufferScaleFactor(.9),m.xr.setReferenceSpaceType("local-floor");let D=te.findIndex(G=>G.id===ue.active);ni.enter(D>=0?D:0),await m.xr.setSession(A),m.xr.setFoveation(1),d.vrBtn.textContent="Exit VR",A.addEventListener("end",()=>{Fn.session=null,d.vrBtn.textContent="Enter VR",ni.exit(),h.quality=Fn.prevQuality||"medium",u.quality(),d.syncQuality()})};let Nn=()=>m.xr.isPresenting&&ni.active?ni.lodCam:_;u.debug=()=>xd({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),u.quality(),u.time(),u.river(),u.tint(),u.sky(),new ResizeObserver(kt).observe(d.view);let tr=He(),cs=(location.hash.match(/cam=([-\d.,]+)/)||[])[1]?.split(",").map(Number);cs&&cs.length===6&&cs.every(Number.isFinite)?q.set(cs.slice(0,3),cs.slice(3)):q.set(tr.position,tr.target),_.updateMatrixWorld(),X.warm(_,220),t("warm"),m.compile(x,_),t("compiled"),setTimeout(ie,1500);let en=m.domElement,gi=new ji,Hi=new Ae,Un=null,On="";en.addEventListener("pointerdown",A=>{Un=[A.clientX,A.clientY],Ee&&!Ee.paused&&(Ee.paused=!0,d.tour(d.tourEl.querySelector(".tour-label").textContent,!0)),ge&&ge.playing&&u.replayCtl("play")}),window.addEventListener("keydown",A=>{A.key==="Escape"&&(Re&&Re.active?Re.setActive(!1):h.measure?u.measure(!1):Ee?u.tourCtl("stop"):ge&&u.replayCtl("end"))});let ro=A=>{if(!z||!h.layers.buildings)return-1;let D=en.getBoundingClientRect();Hi.set((A.clientX-D.left)/D.width*2-1,-((A.clientY-D.top)/D.height)*2+1),gi.setFromCamera(Hi,_);let G=I.raycast(gi.ray.origin,gi.ray.direction);return z.pick(gi.ray,G?G.t+2:1/0)};en.addEventListener("pointerup",A=>{let D=Un&&Math.hypot(A.clientX-Un[0],A.clientY-Un[1])<=5;if(Un=null,!D)return;let G=en.getBoundingClientRect(),oe=ue.pick(A.clientX-G.left,A.clientY-G.top);if(Re&&Re.active){Hi.set((A.clientX-G.left)/G.width*2-1,-((A.clientY-G.top)/G.height)*2+1),gi.setFromCamera(Hi,_);let tt=I.raycast(gi.ray.origin,gi.ray.direction);tt&&Re.dropAt(tt.x,tt.z);return}if(h.measure){let tt=new ji;Hi.set((A.clientX-G.left)/G.width*2-1,-((A.clientY-G.top)/G.height)*2+1),tt.setFromCamera(Hi,_);let Me=I.raycast(tt.ray.origin,tt.ray.direction);Me&&E(Me);return}if(oe){u.hotspot(oe);return}if(!z)return;let we=ro(A),ke=z.height(we);z.setSelected(we),d.tip(we>=0?`Building · about ${Math.round(ke)} m tall${ke>2?` · roughly ${Math.max(1,Math.round((ke-1)/3.2))} storey${Math.round((ke-1)/3.2)>1?"s":""}`:""}`:null,A.clientX-G.left,A.clientY-G.top)});let Yr=0;en.addEventListener("pointermove",A=>{if(!z||Un||h.measure||Re&&Re.active||A.timeStamp-Yr<90)return;Yr=A.timeStamp;let D=ro(A);z.setHover(D),en.style.cursor=D>=0?"pointer":""});let Jr=0;en.addEventListener("pointermove",A=>{if(!h.debug||A.timeStamp-Jr<120)return;Jr=A.timeStamp;let D=en.getBoundingClientRect();Hi.set((A.clientX-D.left)/D.width*2-1,-((A.clientY-D.top)/D.height)*2+1),gi.setFromCamera(Hi,_);let G=I.raycast(gi.ray.origin,gi.ray.direction);On=G?`E ${(G.x+r.e).toFixed(1)}  N ${(r.n-G.z).toFixed(1)}  elev ${(G.y+r.h).toFixed(2)} m`:""});let It={store:i,renderer:m,scene:x,camera:_,terrain:X,water:j,sky:L,rig:q,imagery:S,hotspots:ue,ui:d,state:h,U:M,on:u,hf:I,rainpath:Re,firstFrameMs:null,fps:0,gpuMs:0,timings:e,info:{}};window.__sg3d=It;let bi=m.getContext(),hs=bi.getExtension("EXT_disjoint_timer_query_webgl2"),us=[];It.bench=(A=40,D=!0)=>{let G=new Uint8Array(4),oe=performance.now();for(let we=0;we<A;we++)m.shadowMap.needsUpdate=D,M.uFlowP.value.z+=.016,m.render(x,_);return bi.readPixels(0,0,1,1,bi.RGBA,bi.UNSIGNED_BYTE,G),+((performance.now()-oe)/A).toFixed(2)};let T=new Fe,U=0,$=!1,V=performance.now(),W=0,ve=0,Ce=0,fe=60,Se=0,De=0,Xe=0;return m.setAnimationLoop(A=>{let D=(A-V)/1e3;V=A;let G=Math.min(D,.1);W+=G;let oe=m.xr.isPresenting;oe?ni.tick(G,m.xr.getFrame()):q.update(G,Math.min(D,.5));let we=Nn();_.updateMatrixWorld();let ke=M.uLayers.value,tt=Math.min(1,G*7);ke.x+=(Q.imagery-ke.x)*tt,ke.y+=(Q.hillshade-ke.y)*tt;let Me=M.uVec.value;Me.x+=(Q.roads-Me.x)*tt,Me.y+=(Q.flood-Me.y)*tt,Me.z+=(Q.contours-Me.z)*tt,M.uFlowP.value.z=W;let _t=X.update(we,oe?3:5);M.uWind.value.w=W,qe(G),_e(G),Ei.update(we,W),Re&&Re.update(G,we),ce(G),M.uNight.value>.02&&!Le&&et().catch(ct=>console.warn("street lights",ct)),Le&&Le.mat&&(Le.mat.opacity=Math.min(1,M.uNight.value*1.3),Le.visible=M.uNight.value>.02),ne&&ne.update(we.position,A)&&(L.changed=!0),S.update(A,m.xr.isPresenting?we.position:q.target,we.position),L.update(G,W,we);let Je=_.position.distanceTo(q.target);if(L.sun.shadow.camera.far=Ve.clamp(Je*2.6,500,7e3),_t||L.changed||!T.equals(_.matrixWorld))m.shadowMap.needsUpdate=!0,T.copy(_.matrixWorld),L.changed=!1,$=!0,U=A;else if($&&!oe&&A-U>600){$=!1;let ct=$e=>$e.toFixed(1),Gt=_.position,si=q.target;try{de.replaceState(null,"",`#cam=${ct(Gt.x)},${ct(Gt.y)},${ct(Gt.z)},${ct(si.x)},${ct(si.y)},${ct(si.z)}`)}catch{}}let Dt=m.getSize(Hi);ue.update(we,W,Dt.x,Dt.y),pe&&pe.update(_,Dt.x,Dt.y,A),d.setCompass(q.heading());let yt=null;if(hs&&us.length<3&&(yt=bi.createQuery(),bi.beginQuery(hs.TIME_ELAPSED_EXT,yt)),m.render(x,_),yt&&(bi.endQuery(hs.TIME_ELAPSED_EXT),us.push(yt)),us.length&&bi.getQueryParameter(us[0],bi.QUERY_RESULT_AVAILABLE)){let ct=us.shift();if(!bi.getParameter(hs.GPU_DISJOINT_EXT)){let Gt=bi.getQueryParameter(ct,bi.QUERY_RESULT)/1e6;It.gpuMs+=(Gt-It.gpuMs)*(It.gpuMs?.12:1)}bi.deleteQuery(ct)}if(It.firstFrameMs===null&&(It.firstFrameMs=Math.round(performance.now()),d.setLoading(null),t("firstFrame"),setTimeout(ie,30),console.info(`[sg3d] first frame at ${It.firstFrameMs} ms (${i.sceneName})`,JSON.stringify(e))),D<.25&&(ve++,Ce+=D),Ce>=.75){fe=ve/Ce,ve=0,Ce=0,It.fps=fe;let ct=hs&&It.gpuMs?It.gpuMs>19:fe<38,Gt=hs&&It.gpuMs?It.gpuMs<10.5:fe>56;oe||(ct&&Be>lt+.001?(Se=0,++De>=2&&(Be=Math.max(lt,Be-.125),De=0,kt())):Gt&&Be<ye-.001?++Se>=3&&(Be=Math.min(ye,Be+.125),Se=0,kt()):(Se=0,De=0))}if(A-Xe>400){Xe=A;let ct=m.info;It.info={fps:Math.round(fe),gpuMs:+It.gpuMs.toFixed(1),triangles:ct.render.triangles,calls:ct.render.calls,patches:X.stats.patches,cached:X.stats.cached,pixelRatio:Be,textures:ct.memory.textures,geometries:ct.memory.geometries},h.debug&&d.setStats(`${Math.round(fe)} fps · GPU ${It.gpuMs.toFixed(1)} ms · ${(ct.render.triangles/1e6).toFixed(2)} M tris · ${ct.render.calls} calls · ${X.stats.patches} patches (${X.stats.cached} cached)${ne?` · trees ${ne.stats.near} + ${ne.stats.far}`:""} · ×${Be.toFixed(2)} · ${Math.round(Dt.x*Be)}×${Math.round(Dt.y*Be)}${On?`
`+On:""}`)}}),It}Am(document.getElementById("app")).catch(s=>{console.error(s);let e=document.querySelector(".loading")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"loading",innerHTML:"<p></p>"}));e.classList.add("error"),e.querySelector("p").textContent="Could not start the scene: "+(s&&s.message?s.message:s)});})();
