(()=>{var Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ff=0,Xh=1,Nf=2;var Ha=1,Uf=2,Dr=3,Pn=0,Yt=1,Ut=2,Vs=0,Fr=1,Ws=2,$h=3,Kh=4,kf=5;var qs=100,Of=101,zf=102,Bf=103,Hf=104,Gf=200,Vf=201,Wf=202,qf=203,Yh=204,Jh=205,jf=206,Xf=207,$f=208,Kf=209,Yf=210,Jf=211,Zf=212,Qf=213,ep=214,Wo=0,qo=1,jo=2,Sr=3,Xo=4,$o=5,Ko=6,Yo=7,Zh=0,tp=1,ip=2,en=0,Qh=1,eu=2,tu=3,Ga=4,iu=5,nu=6,su=7,Fh="attached",np="detached",ru=300,js=301,Nr=302,pl=303,ml=304,_n=1e3,Ki=1001,wr=1002,Nt=1003,gl=1004;var Xs=1005;var ft=1006,Ur=1007;var Ct=1008;var Gt=1009,au=1010,ou=1011,kr=1012,xl=1013,pn=1014,oi=1015,Hi=1016,bl=1017,vl=1018,$s=1020,lu=35902,cu=35899,hu=1021,uu=1022,li=1023,$n=1026,as=1027,Ln=1028,yl=1029,tn=1030,_l=1031;var Ml=1033,Va=33776,Wa=33777,qa=33778,ja=33779,Sl=35840,wl=35841,El=35842,Tl=35843,Al=36196,Rl=37492,Cl=37496,Pl=37488,Ll=37489,Xa=37490,Il=37491,Dl=37808,Fl=37809,Nl=37810,Ul=37811,kl=37812,Ol=37813,zl=37814,Bl=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,ql=37820,jl=37821,Xl=36492,$l=36494,Kl=36495,Yl=36283,Jl=36284,$a=36285,Zl=36286;var Ls=2300,Is=2301,Go=2302,Nh=2303,Uh=2400,kh=2401,Oh=2402,sp=2500;var du=0,Ka=1,Or=2,rp=3200;var Ql=0,ap=1,ci="",bt="srgb",Mi="srgb-linear",xa="linear",vt="srgb";var Vo=7680;var op=519,lp=512,cp=513,hp=514,fu=515,up=516,dp=517,pu=518,mu=519,gu=35044,ec=35048;var xu="300 es",Yi=2e3,xs=2001;function dg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function fg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function fp(){let r=Er("canvas");return r.style.display="block",r}var Hd={},Tr=null;function ba(...r){let e="THREE."+r.shift();Tr?Tr("log",e,...r):console.log(e,...r)}function pp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ke(...r){r=pp(r);let e="THREE."+r.shift();if(Tr)Tr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function We(...r){r=pp(r);let e="THREE."+r.shift();if(Tr)Tr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Ps(...r){let e=r.join(" ");e in Hd||(Hd[e]=!0,ke(...r))}function mp(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var gp={[Wo]:Wo,[jo]:Ko,[Xo]:Xo,[Sr]:$o,[qo]:qo,[Ko]:jo,[Yo]:Yo,[$o]:Sr},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,ma=Math.PI/180,Ds=180/Math.PI;function In(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[r&255]+pi[r>>8&255]+pi[r>>16&255]+pi[r>>24&255]+"-"+pi[e&255]+pi[e>>8&255]+"-"+pi[e>>16&15|64]+pi[e>>24&255]+"-"+pi[t&63|128]+pi[t>>8&255]+"-"+pi[t>>16&255]+pi[t>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function bu(r,e){return(r%e+e)%e}function pg(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function mg(r,e,t){return r!==e?(t-r)/(e-r):0}function ga(r,e,t){return(1-t)*r+t*e}function gg(r,e,t,i){return ga(r,e,1-Math.exp(-t*i))}function xg(r,e=1){return e-Math.abs(bu(r,e*2)-e)}function bg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function vg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function yg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function _g(r,e){return r+Math.random()*(e-r)}function Mg(r){return r*(.5-Math.random())}function Sg(r){r!==void 0&&(Gd=r);let e=Gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wg(r){return r*ma}function Eg(r){return r*Ds}function Tg(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Ag(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function vu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Rg(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*f,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function tc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(r,e){if(e.constructor===Float32Array)return r;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function _u(r,e){if(e.constructor===Float32Array)return r;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Ve={DEG2RAD:ma,RAD2DEG:Ds,generateUUID:In,clamp:tt,euclideanModulo:bu,mapLinear:pg,inverseLerp:mg,lerp:ga,damp:gg,pingpong:xg,smoothstep:bg,smootherstep:vg,randInt:yg,randFloat:_g,randFloatSpread:Mg,seededRandom:Sg,degToRad:wg,radToDeg:Eg,isPowerOfTwo:Tg,ceilPowerOfTwo:Ag,floorPowerOfTwo:vu,setQuaternionFromProperEuler:Rg,normalize:_u,denormalize:yu},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),y=Math.sin(b);m=Math.sin(m*b)/y,o=Math.sin(o*b)/y,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new C,Vd=new Kt,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],g=n[3],m=n[6],b=n[1],y=n[4],_=n[7],M=n[2],S=n[5],v=n[8];return s[0]=a*x+o*b+l*M,s[3]=a*g+o*y+l*S,s[6]=a*m+o*_+l*v,s[1]=c*x+h*b+u*M,s[4]=c*g+h*y+u*S,s[7]=c*m+h*_+u*v,s[2]=d*x+f*b+p*M,s[5]=d*g+f*y+p*S,s[8]=d*m+f*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*s-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oh=new Ke,Wd=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let r={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(n.r=Xn(n.r),n.g=Xn(n.g),n.b=Xn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(n.r=Mr(n.r),n.g=Mr(n.g),n.b=Mr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ci?xa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Mi]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),r}var st=Cg();function Xn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Mr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var sr,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sr===void 0&&(sr=Er("canvas")),sr.width=e.width,sr.height=e.height;let n=sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Xn(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xn(t[i]/255)*255):t[i]=Xn(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(lh(n[a].image)):s.push(lh(n[a]))}else s=lh(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function lh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Lg=0,ch=new C,yt=class r extends cn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Ki,n=Ki,s=ft,a=Ct,o=li,l=Gt,c=r.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=In(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=ru;yt.DEFAULT_ANISOTROPY=1;var Qe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,M=(m+1)/2,S=(h+d)/4,v=(u+x)/4,w=(p+g)/4;return y>_&&y>M?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=S/i,s=v/i):_>M?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=S/n,s=w/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=v/s,n=w/s),this.set(i,n,s,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends cn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new yt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends Zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ns=class extends yt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends yt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pe=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,s,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/rr.setFromMatrixColumn(e,0).length(),s=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Dg)}lookAt(e,t,i){let n=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),us.crossVectors(i,Ui),us.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),us.crossVectors(i,Ui)),us.normalize(),po.crossVectors(Ui,us),n[0]=us.x,n[4]=po.x,n[8]=Ui.x,n[1]=us.y,n[5]=po.y,n[9]=Ui.y,n[2]=us.z,n[6]=po.z,n[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],b=i[3],y=i[7],_=i[11],M=i[15],S=n[0],v=n[4],w=n[8],P=n[12],R=n[1],D=n[5],k=n[9],z=n[13],I=n[2],q=n[6],j=n[10],B=n[14],ne=n[3],K=n[7],ie=n[11],re=n[15];return s[0]=a*S+o*R+l*I+c*ne,s[4]=a*v+o*D+l*q+c*K,s[8]=a*w+o*k+l*j+c*ie,s[12]=a*P+o*z+l*B+c*re,s[1]=h*S+u*R+d*I+f*ne,s[5]=h*v+u*D+d*q+f*K,s[9]=h*w+u*k+d*j+f*ie,s[13]=h*P+u*z+d*B+f*re,s[2]=p*S+x*R+g*I+m*ne,s[6]=p*v+x*D+g*q+m*K,s[10]=p*w+x*k+g*j+m*ie,s[14]=p*P+x*z+g*B+m*re,s[3]=b*S+y*R+_*I+M*ne,s[7]=b*v+y*D+_*q+M*K,s[11]=b*w+y*k+_*j+M*ie,s[15]=b*P+y*z+_*B+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=l*f-c*d,y=o*f-c*u,_=o*d-l*u,M=a*f-c*h,S=a*d-l*h,v=a*u-o*h;return t*(x*b-g*y+m*_)-i*(p*b-g*M+m*S)+n*(p*y-x*M+m*v)-s*(p*_-x*S+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-i*a,y=t*l-n*a,_=t*c-s*a,M=i*l-n*o,S=i*c-s*o,v=n*c-s*l,w=h*x-u*p,P=h*g-d*p,R=h*m-f*p,D=u*g-d*x,k=u*m-f*x,z=d*m-f*g,I=b*z-y*k+_*D+M*R-S*P+v*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return e[0]=(o*z-l*k+c*D)*q,e[1]=(n*k-i*z-s*D)*q,e[2]=(x*v-g*S+m*M)*q,e[3]=(d*S-u*v-f*M)*q,e[4]=(l*R-a*z-c*P)*q,e[5]=(t*z-n*R+s*P)*q,e[6]=(g*_-p*v-m*y)*q,e[7]=(h*v-d*_+f*y)*q,e[8]=(a*k-o*R+c*w)*q,e[9]=(i*R-t*k-s*w)*q,e[10]=(p*S-x*_+m*b)*q,e[11]=(u*_-h*S-f*b)*q,e[12]=(o*P-a*D-l*w)*q,e[13]=(t*D-i*P+n*w)*q,e[14]=(x*y-p*M-g*b)*q,e[15]=(h*M-u*y+d*b)*q,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,x=a*h,g=a*u,m=o*u,b=l*c,y=l*h,_=l*u,M=i.x,S=i.y,v=i.z;return n[0]=(1-(x+m))*M,n[1]=(f+_)*M,n[2]=(p-y)*M,n[3]=0,n[4]=(f-_)*S,n[5]=(1-(d+m))*S,n[6]=(g+b)*S,n[7]=0,n[8]=(p+y)*v,n[9]=(g-b)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=rr.set(n[0],n[1],n[2]).length(),o=rr.set(n[4],n[5],n[6]).length(),l=rr.set(n[8],n[9],n[10]).length();s<0&&(a=-a),an.copy(this);let c=1/a,h=1/o,u=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=Yi,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Yi)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===xs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Yi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Yi)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===xs)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rr=new C,an=new Pe,Ig=new C(0,0,0),Dg=new C(1,1,1),us=new C,po=new C,Ui=new C,jd=new Pe,Xd=new Kt,Kn=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fg=0,$d=new C,ar=new Kt,zn=new Pe,mo=new C,na=new C,Ng=new C,Ug=new Kt,Kd=new C(1,0,0),Yd=new C(0,1,0),Jd=new C(0,0,1),Zd={type:"added"},kg={type:"removed"},or={type:"childadded",child:null},hh={type:"childremoved",child:null},At=class r extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new Kn,i=new Kt,n=new C(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ke}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mo.copy(e):mo.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(na,mo,this.up):zn.lookAt(mo,na,this.up),this.quaternion.setFromRotationMatrix(zn),n&&(zn.extractRotation(n.matrixWorld),ar.setFromRotationMatrix(zn),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zd),or.child=e,this.dispatchEvent(or),or.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zd),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new C(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ht=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},go={h:0,s:0,l:0};function uh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=bu(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=uh(a,s,e+1/3),this.g=uh(a,s,e),this.b=uh(a,s,e-1/3)}return st.colorSpaceToWorking(this,n),this}setStyle(e,t=bt){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return st.workingToColorSpace(mi.copy(this),e),Math.round(tt(mi.r*255,0,255))*65536+Math.round(tt(mi.g*255,0,255))*256+Math.round(tt(mi.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(mi.copy(this),t);let i=mi.r,n=mi.g,s=mi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=bt){st.workingToColorSpace(mi.copy(this),e);let t=mi.r,i=mi.g,n=mi.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(go);let i=ga(ds.h,go.h,t),n=ga(ds.s,go.s,t),s=ga(ds.l,go.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new He;He.NAMES=xp;var Mn=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},on=new C,Bn=new C,dh=new C,Hn=new C,lr=new C,cr=new C,Qd=new C,fh=new C,ph=new C,mh=new C,gh=new Qe,xh=new Qe,bh=new Qe,qn=class r{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),on.subVectors(e,t),n.cross(on);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){on.subVectors(n,t),Bn.subVectors(i,t),dh.subVectors(e,t);let a=on.dot(on),o=on.dot(Bn),l=on.dot(dh),c=Bn.dot(Bn),h=Bn.dot(dh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return gh.setScalar(0),xh.setScalar(0),bh.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,i),bh.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(gh,s.x),a.addScaledVector(xh,s.y),a.addScaledVector(bh,s.z),a}static isFrontFacing(e,t,i,n){return on.subVectors(i,t),Bn.subVectors(e,t),on.cross(Bn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),on.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;lr.subVectors(n,i),cr.subVectors(s,i),fh.subVectors(e,i);let l=lr.dot(fh),c=cr.dot(fh);if(l<=0&&c<=0)return t.copy(i);ph.subVectors(e,n);let h=lr.dot(ph),u=cr.dot(ph);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(lr,a);mh.subVectors(e,s);let f=lr.dot(mh),p=cr.dot(mh);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(cr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Qd.subVectors(s,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(Qd,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(lr,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(s,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),bo.subVectors(this.max,sa),hr.subVectors(e.a,sa),ur.subVectors(e.b,sa),dr.subVectors(e.c,sa),fs.subVectors(ur,hr),ps.subVectors(dr,ur),Ts.subVectors(hr,dr);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Ts.z,Ts.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Ts.z,0,-Ts.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Ts.y,Ts.x,0];return!vh(t,hr,ur,dr,bo)||(t=[1,0,0,0,1,0,0,0,1],!vh(t,hr,ur,dr,bo))?!1:(vo.crossVectors(fs,ps),t=[vo.x,vo.y,vo.z],vh(t,hr,ur,dr,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new C,new C,new C,new C,new C,new C,new C,new C],ln=new C,xo=new si,hr=new C,ur=new C,dr=new C,fs=new C,ps=new C,Ts=new C,sa=new C,bo=new C,vo=new C,As=new C;function vh(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){As.fromArray(r,s);let o=n.x*Math.abs(As.x)+n.y*Math.abs(As.y)+n.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var jn=zg();function zg(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function Bg(r){Math.abs(r)>65504&&ke("DataUtils.toHalfFloat(): Value out of range."),r=tt(r,-65504,65504),jn.floatView[0]=r;let e=jn.uint32View[0],t=e>>23&511;return jn.baseTable[t]+((e&8388607)>>jn.shiftTable[t])}function Hg(r){let e=r>>10;return jn.uint32View[0]=jn.mantissaTable[jn.offsetTable[e]+(r&1023)]+jn.exponentTable[e],jn.floatView[0]}var Us=class{static toHalfFloat(e){return Bg(e)}static fromHalfFloat(e){return Hg(e)}},Xt=new C,yo=new _e,Gg=0,Ne=class extends cn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.array)}};var va=class extends Ne{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ya=class extends Ne{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends Ne{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vg=new si,ra=new C,yh=new C,gi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vg.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ra,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(yh)),this.expandByPoint(ra.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wg=0,$i=new Pe,_h=new At,fr=new C,ki=new si,aa=new si,ni=new C,qe=class r extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dg(e)?ya:va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,i){return $i.makeTranslation(e,t,i),this.applyMatrix4($i),this}scale(e,t,i){return $i.makeScale(e,t,i),this.applyMatrix4($i),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];ki.setFromBufferAttribute(s),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(ki.min,aa.min),ki.expandByPoint(ni),ni.addVectors(ki.max,aa.max),ki.expandByPoint(ni)):(ki.expandByPoint(aa.min),ki.expandByPoint(aa.max))}ki.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)ni.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(ni));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(e,c),ni.add(fr)),n=Math.max(n,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;let h=new C,u=new C,d=new C,f=new _e,p=new _e,x=new _e,g=new C,m=new C;function b(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),o[P].add(g),o[R].add(g),o[D].add(g),l[P].add(m),l[R].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){let D=y[P],k=D.start,z=D.count;for(let I=k,q=k+z;I<q;I+=3)b(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new C,M=new C,S=new C,v=new C;function w(P){S.fromBufferAttribute(n,P),v.copy(S);let R=o[P];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(v,R);let k=M.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,k)}for(let P=0,R=i.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ne(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ne(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ef(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=In()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var yi=new C,bs=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?tc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Ne(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.data.array)}},Mh=new C,qg=new C,jg=new Ke,_i=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Mh.subVectors(i,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jg.getNormalMatrix(e),n=this.coplanarPoint(Mh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xg=0,Si=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Fr,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Jh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vs=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,oa=new C,mr=new C,gr=new C,xr=new _e,la=new _e,bp=new Pe,_o=new C,ca=new C,Mo=new C,tf=new _e,Sh=new _e,nf=new _e,Os=class extends At{constructor(e=new vs){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ks(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new bs(i,3,0,!1)),pr.setAttribute("uv",new bs(i,2,3,!1))}this.geometry=pr,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;So(_o.set(-.5,-.5,0),gr,a,mr,n,s),So(ca.set(.5,-.5,0),gr,a,mr,n,s),So(Mo.set(.5,.5,0),gr,a,mr,n,s),tf.set(0,0),Sh.set(1,0),nf.set(1,1);let o=e.ray.intersectTriangle(_o,ca,Mo,!1,oa);if(o===null&&(So(ca.set(-.5,.5,0),gr,a,mr,n,s),Sh.set(0,1),o=e.ray.intersectTriangle(_o,Mo,ca,!1,oa),o===null))return;let l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||t.push({distance:l,point:oa.clone(),uv:qn.getInterpolation(oa,_o,ca,Mo,tf,Sh,nf,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function So(r,e,t,i,n,s){xr.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(la.x=s*xr.x-n*xr.y,la.y=n*xr.x+s*xr.y):la.copy(xr),r.copy(e),r.x+=la.x,r.y+=la.y,r.applyMatrix4(bp)}var Vn=new C,wh=new C,wo=new C,Eo=new C,Sn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){wh.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=Eo.dot(this.direction),l=-Eo.dot(wo),c=Eo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(wh).addScaledVector(wo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);let i=Vn.dot(this.direction),n=Vn.dot(Vn)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,b=i.y-a.y,y=i.z-a.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(h),v,w,P,R,D,k,z,I,q,j,B,ne;if(_>=M&&_>=S?(P=l,k=u,q=p,ne=m,l>=0?(v=c,w=h,R=d,D=f,z=x,I=g,j=b,B=y):(v=h,w=c,R=f,D=d,z=g,I=x,j=y,B=b)):M>=S?(P=c,k=d,q=x,ne=b,c>=0?(v=h,w=l,R=f,D=u,z=g,I=p,j=y,B=m):(v=l,w=h,R=u,D=f,z=p,I=g,j=m,B=y)):(P=h,k=f,q=g,ne=y,h>=0?(v=l,w=c,R=u,D=d,z=p,I=x,j=m,B=b):(v=c,w=l,R=d,D=u,z=x,I=p,j=b,B=m)),P===0)return null;let K=v/P,ie=w/P,re=1/P,Ce=R-K*k,he=D-ie*k,V=z-K*q,te=I-ie*q,xe=j-K*ne,Fe=B-ie*ne,ue=xe*te-Fe*V,Be=Ce*Fe-he*xe,Pt=V*he-te*Ce;if(n){if(ue<0||Be<0||Pt<0)return null}else if((ue<0||Be<0||Pt<0)&&(ue>0||Be>0||Pt>0))return null;let Te=ue+Be+Pt;if(Te===0)return null;let at=re*(ue*k+Be*q+Pt*ne);return(Te>0?at<0:at>0)?null:this.at(at/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sf=new Pe,Rs=new Sn,To=new gi,rf=new C,Ao=new C,Ro=new C,Co=new C,Eh=new C,Po=new C,af=new C,Lo=new C,Ge=class extends At{constructor(e=new qe,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Po.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Eh.fromBufferAttribute(u,e),a?Po.addScaledVector(Eh,h):Po.addScaledVector(Eh.sub(t),h))}t.add(Po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),Rs.copy(e.ray).recast(e.near),!(To.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(To,rf)===null||Rs.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(s).invert(),Rs.copy(e.ray).applyMatrix4(sf),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,M=y;_<M;_+=3){let S=o.getX(_),v=o.getX(_+1),w=o.getX(_+2);n=Io(this,m,e,i,c,h,u,S,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);n=Io(this,a,e,i,c,h,u,b,y,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,M=y;_<M;_+=3){let S=_,v=_+1,w=_+2;n=Io(this,m,e,i,c,h,u,S,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,y=g+1,_=g+2;n=Io(this,a,e,i,c,h,u,b,y,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function $g(r,e,t,i,n,s,a,o){let l;if(e.side===Yt?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===Pn,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:r}}function Io(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Ao),r.getVertexPosition(l,Ro),r.getVertexPosition(c,Co);let h=$g(r,e,t,i,Ao,Ro,Co,af);if(h){let u=new C;qn.getBarycoord(af,Ao,Ro,Co,u),n&&(h.uv=qn.getInterpolatedAttribute(n,o,l,c,u,new _e)),s&&(h.uv1=qn.getInterpolatedAttribute(s,o,l,c,u,new _e)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};qn.getNormal(Ao,Ro,Co,d.normal),h.face=d,h.barycoord=u}return h}var ha=new Qe,of=new Qe,lf=new Qe,Kg=new Qe,cf=new Pe,Do=new C,Th=new gi,hf=new Pe,Ah=new Sn,_a=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Th.copy(this.boundingSphere),Th.applyMatrix4(n),e.ray.intersectsSphere(Th)!==!1&&(hf.copy(n).invert(),Ah.copy(e.ray).applyMatrix4(hf),!(this.boundingBox!==null&&Ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===np?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;of.fromBufferAttribute(n.attributes.skinIndex,e),lf.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=lf.getComponent(s);if(a!==0){let o=of.getComponent(s);cf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Kg.copy(ha).applyMatrix4(cf),a)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},ai=class extends yt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=Nt,h=Nt,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uf=new Pe,Yg=new Pe,Ma=class r{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Pe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Yg;uf.multiplyMatrices(o,t[s]),uf.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ai(t,e,e,li,oi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(ke("Skeleton: No bone found with UUID:",s),a=new Cr),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},hn=class extends Ne{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Pe,df=new Pe,Fo=[],ff=new si,Jg=new Pe,ua=new Ge,da=new gi,Yn=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),ff.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),da.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),e.ray.intersectsSphere(da)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,br),df.multiplyMatrices(i,br),ua.matrixWorld=df,ua.raycast(e,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=s,l.object=this,t.push(l)}Fo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(n*this.count),n,this.count,Ln,oi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new gi,Zg=new _e(.5,.5),No=new C,Pi=class{constructor(e=new _i,t=new _i,i=new _i,n=new _i,s=new _i,a=new _i){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],b=s[12],y=s[13],_=s[14],M=s[15];if(n[0].setComponents(c-a,f-h,m-p,M-b).normalize(),n[1].setComponents(c+a,f+h,m+p,M+b).normalize(),n[2].setComponents(c+o,f+u,m+x,M+y).normalize(),n[3].setComponents(c-o,f-u,m-x,M-y).normalize(),i)n[4].setComponents(l,d,g,_).normalize(),n[5].setComponents(c-l,f-d,m-g,M-_).normalize();else if(n[4].setComponents(c-l,f-d,m-g,M-_).normalize(),t===Yi)n[5].setComponents(c+l,f+d,m+g,M+_).normalize();else if(t===xs)n[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Zg.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(No.x=n.normal.x>0?e.max.x:e.min.x,No.y=n.normal.y>0?e.max.y:e.min.y,No.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new Pe,el=class r{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];pf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Pi),i[n].setFromProjectionMatrix(pf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Pi),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Ji=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new C,il=new C,mf=new Pe,fa=new Sn,Uo=new gi,Rh=new C,gf=new C,zi=class extends At{constructor(e=new qe,t=new Ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)tl.fromBufferAttribute(t,n-1),il.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=tl.distanceTo(il);e.setAttribute("lineDistance",new lt(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(n),Uo.radius+=s,e.ray.intersectsSphere(Uo)===!1)return;mf.copy(n).invert(),fa.copy(e.ray).applyMatrix4(mf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),b=h.getX(x+1),y=ko(this,e,fa,l,m,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=ko(this,e,fa,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=ko(this,e,fa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=ko(this,e,fa,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ko(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(tl.fromBufferAttribute(o,n),il.fromBufferAttribute(o,s),t.distanceSqToSegment(tl,il,Rh,gf)>i)return;Rh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Rh);if(!(c<e.near||c>e.far))return{distance:c,point:gf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var xf=new C,bf=new C,zs=class extends zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)xf.fromBufferAttribute(t,n),bf.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+xf.distanceTo(bf);e.setAttribute("lineDistance",new lt(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sa=class extends zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wn=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vf=new Pe,zh=new Sn,Oo=new gi,zo=new C,Jn=class extends At{constructor(e=new qe,t=new wn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(n),Oo.radius+=s,e.ray.intersectsSphere(Oo)===!1)return;vf.copy(n).invert(),zh.copy(e.ray).applyMatrix4(vf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);zo.fromBufferAttribute(u,g),yf(zo,g,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)zo.fromBufferAttribute(u,p),yf(zo,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function yf(r,e,t,i,n,s,a){let o=zh.distanceSqToPoint(r);if(o<t){let l=new C;zh.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wa=class extends yt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Nt,this.minFilter=Nt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this}};var Ea=class extends yt{constructor(e=[],t=js,i,n,s,a,o,l,c,h){super(e,t,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends yt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends yt{constructor(e,t,i=pn,n,s,a,o=Nt,l=Nt,c,h=$n,u=1){if(h!==$n&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends Zn{constructor(e,t=pn,i=js,n,s,a=Nt,o=Nt,l,c=$n){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Aa=class extends yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},un=class r extends qe{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function p(x,g,m,b,y,_,M,S,v,w,P){let R=_/v,D=M/w,k=_/2,z=M/2,I=S/2,q=v+1,j=w+1,B=0,ne=0,K=new C;for(let ie=0;ie<j;ie++){let re=ie*D-z;for(let Ce=0;Ce<q;Ce++){let he=Ce*R-k;K[x]=he*b,K[g]=re*y,K[m]=I,c.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[m]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ce/v),u.push(1-ie/w),B+=1}}for(let ie=0;ie<w;ie++)for(let re=0;re<v;re++){let Ce=d+re+q*ie,he=d+re+q*(ie+1),V=d+(re+1)+q*(ie+1),te=d+(re+1)+q*ie;l.push(Ce,he,te),l.push(he,V,te),ne+=6}o.addGroup(f,ne,P),f+=ne,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bs=class r extends qe{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new C,h=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hs=class r extends qe{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function b(){let _=new C,M=new C,S=0,v=(t-e)/i;for(let w=0;w<=s;w++){let P=[],R=w/s,D=R*(t-e)+e;for(let k=0;k<=n;k++){let z=k/n,I=z*l+o,q=Math.sin(I),j=Math.cos(I);M.x=D*q,M.y=-R*i+g,M.z=D*j,u.push(M.x,M.y,M.z),_.set(q,v,j).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-R),P.push(p++)}x.push(P)}for(let w=0;w<n;w++)for(let P=0;P<s;P++){let R=x[P][w],D=x[P+1][w],k=x[P+1][w+1],z=x[P][w+1];(e>0||P!==0)&&(h.push(R,D,z),S+=3),(t>0||P!==s-1)&&(h.push(D,k,z),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){let M=p,S=new _e,v=new C,w=0,P=_===!0?e:t,R=_===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let k=0;k<=n;k++){let I=k/n*l+o,q=Math.cos(I),j=Math.sin(I);v.x=P*j,v.y=g*R,v.z=P*q,u.push(v.x,v.y,v.z),d.push(0,R,0),S.x=q*.5+.5,S.y=j*.5*R+.5,f.push(S.x,S.y),p++}for(let k=0;k<n;k++){let z=M+k,I=D+k;_===!0?h.push(I,I+1,z):h.push(I+1,I,z),w+=3}c.addGroup(m,w,_===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ra=class r extends qe{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new C,_=new C,M=new C;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],_),f(t[S+2],M),l(y,_,M,b)}function l(b,y,_,M){let S=M+1,v=[];for(let w=0;w<=S;w++){v[w]=[];let P=b.clone().lerp(_,w/S),R=y.clone().lerp(_,w/S),D=S-w;for(let k=0;k<=D;k++)k===0&&w===S?v[w][k]=P:v[w][k]=P.clone().lerp(R,k/D)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){let R=Math.floor(P/2);P%2===0?(d(v[w][R+1]),d(v[w+1][R]),d(v[w][R])):(d(v[w][R+1]),d(v[w+1][R+1]),d(v[w+1][R]))}}function c(b){let y=new C;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(b),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){let b=new C;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let _=g(b)/2/Math.PI+.5,M=m(b)/Math.PI+.5;a.push(_,1-M)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],_=a[b+2],M=a[b+4],S=Math.max(y,_,M),v=Math.min(y,_,M);S>.9&&v<.1&&(y<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),M<.2&&(a[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,y){let _=b*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let b=new C,y=new C,_=new C,M=new C,S=new _e,v=new _e,w=new _e;for(let P=0,R=0;P<s.length;P+=9,R+=6){b.set(s[P+0],s[P+1],s[P+2]),y.set(s[P+3],s[P+4],s[P+5]),_.set(s[P+6],s[P+7],s[P+8]),S.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),M.copy(b).add(y).add(_).divideScalar(3);let D=g(M);x(S,R+0,b,D),x(v,R+2,y,D),x(w,R+4,_,D)}}function x(b,y,_,M){M<0&&b.x===1&&(a[y]=b.x-1),_.x===0&&_.z===0&&(a[y]=M/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new _e:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,n=[],s=[],a=[],o=new C,l=new Pe;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new C)}s[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(tt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Mu(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+i*o}}}var _f=new C,Mf=new C,Ch=new Mu,Ph=new Mu,Lh=new Mu,Ca=class extends nl{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new C){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(Mf.subVectors(n[0],n[1]).add(n[0]),c=Mf);let u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(_f.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=_f),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ch.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Ph.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Lh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ph.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Lh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ch.calc(l),Ph.calc(l),Lh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new C().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Pa=class r extends Ra{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var La=class r extends Ra{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dn=class r extends qe{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*d-a;for(let y=0;y<c;y++){let _=y*u-s;p.push(_,-b,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let y=b+c*m,_=b+c*(m+1),M=b+1+c*(m+1),S=b+1+c*m;f.push(y,_,S),f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class r extends qe{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,f=new C,p=new _e;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=s+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let b=m+g,y=b,_=b+i+1,M=b+i+2,S=b+1;o.push(y,_,S),o.push(_,M,S)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qn=class r extends qe{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let b=[],y=m/i,_=a+y*o,M=e*Math.cos(_),S=Math.sqrt(e*e-M*M),v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let P=w/t,R=n+P*s;u.x=-S*Math.cos(R),u.y=M,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(P+v,1-y),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let y=h[m][b+1],_=h[m][b],M=h[m+1][b],S=h[m+1][b+1];(m!==0||a>0)&&f.push(y,_,S),(m!==i-1||l<Math.PI)&&f.push(_,M,S)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ks(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Sf(n))n.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Sf(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function xi(r){let e={};for(let t=0;t<r.length;t++){let i=Ks(r[t]);for(let n in i)e[n]=i[n]}return e}function Sf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Qg(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Su(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var zr={clone:Ks,merge:xi},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(n.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wi=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ei=class extends wi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pr=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function pa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function i0(r){function e(n,s){return r[n]-r[s]}let t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function wf(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function n0(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var En=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break t}a=t.length;break i}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break t}a=i,i=0;break i}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends En{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case kh:s=e,o=2*t-i;break;case Oh:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:a=e,l=2*i-t;break;case Oh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+b*a[c+M]+y*a[l+M]+_*a[u+M];return s}},ol=class extends En{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ll=class extends En{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends En{interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(n-t),x=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*x+a[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,b=u[m],y=u[m+1],_=e*d+p*2,M=h[_],S=h[_+1],v=r0(i,t,b,M,n);s[p]=vp(v,x,y,S,g)}return s}};function vp(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function s0(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function r0(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){let o=vp(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let l=s0(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Li=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),pa(e.settings)&&(i.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break;case Nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;pa(this.settings)&&(Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;pa(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&fg(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Go,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ef(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Tf(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Is;var es=class extends Li{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ls;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Li{constructor(e,t,i,n){super(e,t,i,n)}};Ia.prototype.ValueTypeName="color";var ts=class extends Li{constructor(e,t,i,n){super(e,t,i,n)}};ts.prototype.ValueTypeName="number";var hl=class extends En{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Tn=class extends Li{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Tn.prototype.ValueTypeName="quaternion";Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Li{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ls;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Li{constructor(e,t,i,n){super(e,t,i,n)}};ns.prototype.ValueTypeName="vector";var Lr=class{constructor(e="",t=-1,i=[],n=sp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(o0(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(Li.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=i0(l);l=wf(l,1,h),c=wf(c,1,h),!n&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new ts(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function a0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return Ia;case"quaternion":return Tn;case"bool":case"boolean":return es;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function o0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=a0(r.type);if(r.times===void 0){let i=[],n=[];n0(r.keys,i,n,"value"),r.times=i,r.values=n}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),pa(r.settings)&&(t.settings={inTangents:gs(r.settings.inTangents,Float32Array),outTangents:gs(r.settings.outTangents,Float32Array)}),t}var yn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Af(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Af(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Af(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ul=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new ul,An=class{constructor(e){this.manager=e!==void 0?e:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};An.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wn={},Bh=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends An{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=yn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:i,onError:n});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,v=h.length;S<v;S++){let w=h[S];w.onProgress&&w.onProgress(M)}m.enqueue(_),b()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Bh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yn.add(`file:${e}`,c);let h=Wn[e];delete Wn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Wn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,dl=class extends An{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=yn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=vr.get(a);u===void 0&&(u=[],vr.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=Er("img");function l(){h(),t&&t(this);let u=vr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}vr.delete(this),s.manager.itemEnd(e)}function c(u){h(),n&&n(u),yn.remove(`image:${e}`);let d=vr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}vr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Da=class extends An{constructor(e){super(e)}load(e,t,i,n){let s=new yt,a=new dl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}},ss=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends ss{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ih=new Pe,Rf=new C,Cf=new C,ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Gt,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rf),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ih,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=new C,Ho=new Kt,vn=new C,Na=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bo,Ho,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Ho,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Bo,Ho,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Ho,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new C,Pf=new _e,Lf=new _e,Ht=class extends Na{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,Lf),t.subVectors(Lf,Pf)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hh=class extends ys{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ds*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ua=class extends ss{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Gh=class extends ys{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}},ka=class extends ss{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rn=class extends Na{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends ys{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dh=new WeakMap,za=class extends An{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=yn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{Dh.has(a)===!0?(n&&n(Dh.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return yn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Dh.set(l,c),yn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});yn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,_r=1,_s=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ht(yr,_r,e,t);n.layers=this.layers,this.add(n);let s=new Ht(yr,_r,e,t);s.layers=this.layers,this.add(s);let a=new Ht(yr,_r,e,t);a.layers=this.layers,this.add(a);let o=new Ht(yr,_r,e,t);o.layers=this.layers,this.add(o);let l=new Ht(yr,_r,e,t);l.layers=this.layers,this.add(l);let c=new Ht(yr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fl=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",l0=new RegExp("["+wu+"]","g"),Eu="[^"+wu+"]",c0="[^"+wu.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",Eu),u0=/(WCOD+)?/.source.replace("WCOD",c0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),p0=new RegExp("^"+h0+u0+d0+f0+"$"),m0=["material","materials","bones","map"],Wh=class{constructor(e,t,i){let n=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(e){let t=p0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);m0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Wh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var If=new Pe,Zi=class{constructor(e,t,i=0,n=1/0){this.ray=new Sn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return If.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(e,t=!0,i=[]){return qh(e,this,i,t),i.sort(Df),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)qh(e[n],this,i,t);return i.sort(Df),i}};function Df(r,e){return r.distance-e.distance}function qh(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)qh(s[a],e,t,!0)}}var Cn=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};var Ba=class extends cn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Tu(r,e,t,i){let n=g0(i);switch(t){case hu:return r*e;case Ln:return r*e/n.components*n.byteLength;case yl:return r*e/n.components*n.byteLength;case tn:return r*e*2/n.components*n.byteLength;case _l:return r*e*2/n.components*n.byteLength;case uu:return r*e*3/n.components*n.byteLength;case li:return r*e*4/n.components*n.byteLength;case Ml:return r*e*4/n.components*n.byteLength;case Va:case Wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case qa:case ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case wl:case Tl:return Math.max(r,16)*Math.max(e,8)/4;case Sl:case El:return Math.max(r,8)*Math.max(e,8)/2;case Al:case Rl:case Pl:case Ll:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Xa:case Il:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Xl:case $l:case Kl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Yl:case Jl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case $a:case Zl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g0(r){switch(r){case Gt:case au:return{byteLength:1,components:1};case kr:case ou:case Hi:return{byteLength:2,components:1};case bl:case vl:return{byteLength:2,components:4};case pn:case xl:case oi:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gp(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function y0(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dx=`#ifdef USE_ENVMAP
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
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
}`,vx=`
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rb=`float getShadowMask() {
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
}`,ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,lb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cb=`#ifdef USE_SKINNING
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
#endif`,hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ub=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#ifdef USE_TRANSMISSION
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_b=`uniform sampler2D t2D;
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform float backgroundBlurriness;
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`#include <common>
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
}`,Ab=`#if DEPTH_PACKING == 3200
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
}`,Rb=`#define DISTANCE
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
}`,Cb=`#define DISTANCE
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
}`,Pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`uniform float scale;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Fb=`#include <common>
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#define LAMBERT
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
}`,kb=`#define LAMBERT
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
}`,Ob=`#define MATCAP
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
}`,zb=`#define MATCAP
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
}`,Bb=`#define NORMAL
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
}`,Hb=`#define NORMAL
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
}`,Gb=`#define PHONG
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
}`,Vb=`#define PHONG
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
}`,Wb=`#define STANDARD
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
}`,qb=`#define STANDARD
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
}`,jb=`#define TOON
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
}`,Xb=`#define TOON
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
}`,$b=`uniform float size;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,Jb=`uniform vec3 color;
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
}`,Zb=`uniform float rotation;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:_0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:I0,bsdfs:D0,iridescence_fragment:F0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:z0,color_fragment:B0,color_pars_fragment:H0,color_pars_vertex:G0,color_vertex:V0,common:W0,defaultnormal_vertex:q0,displacementmap_pars_vertex:j0,displacementmap_vertex:X0,emissivemap_fragment:$0,emissivemap_pars_fragment:K0,colorspace_fragment:Y0,colorspace_pars_fragment:J0,envmap_fragment:Z0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:ex,envmap_pars_vertex:tx,envmap_physical_pars_fragment:dx,envmap_vertex:ix,fog_vertex:nx,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ax,gradientmap_pars_fragment:ox,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:fx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:bx,lights_fragment_begin:vx,lights_fragment_maps:yx,lights_fragment_end:_x,lightprobes_pars_fragment:Mx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Tx,map_fragment:Ax,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Px,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Dx,morphcolor_vertex:Fx,morphnormal_vertex:Nx,morphtarget_pars_vertex:Ux,morphtarget_vertex:kx,normal_fragment_begin:Ox,normal_fragment_maps:zx,normal_pars_fragment:Bx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Xx,opaque_fragment:$x,packing:Kx,premultiplied_alpha_fragment:Yx,project_vertex:Jx,dithering_fragment:Zx,dithering_pars_fragment:Qx,roughnessmap_fragment:eb,roughnessmap_pars_fragment:tb,shadowmap_pars_fragment:ib,shadowmap_pars_vertex:nb,shadowmap_vertex:sb,shadowmask_pars_fragment:rb,skinbase_vertex:ab,skinning_pars_vertex:ob,skinning_vertex:lb,skinnormal_vertex:cb,specularmap_fragment:hb,specularmap_pars_fragment:ub,tonemapping_fragment:db,tonemapping_pars_fragment:fb,transmission_fragment:pb,transmission_pars_fragment:mb,uv_pars_fragment:gb,uv_pars_vertex:xb,uv_vertex:bb,worldpos_vertex:vb,background_vert:yb,background_frag:_b,backgroundCube_vert:Mb,backgroundCube_frag:Sb,cube_vert:wb,cube_frag:Eb,depth_vert:Tb,depth_frag:Ab,distance_vert:Rb,distance_frag:Cb,equirect_vert:Pb,equirect_frag:Lb,linedashed_vert:Ib,linedashed_frag:Db,meshbasic_vert:Fb,meshbasic_frag:Nb,meshlambert_vert:Ub,meshlambert_frag:kb,meshmatcap_vert:Ob,meshmatcap_frag:zb,meshnormal_vert:Bb,meshnormal_frag:Hb,meshphong_vert:Gb,meshphong_frag:Vb,meshphysical_vert:Wb,meshphysical_frag:qb,meshtoon_vert:jb,meshtoon_frag:Xb,points_vert:$b,points_frag:Kb,shadow_vert:Yb,shadow_frag:Jb,sprite_vert:Zb,sprite_frag:Qb},Ae={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Fn={basic:{uniforms:xi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:xi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:xi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:xi([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:xi([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:xi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:xi([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:xi([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:xi([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:xi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:xi([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:xi([Ae.common,Ae.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:xi([Ae.lights,Ae.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Fn.physical={uniforms:xi([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ic={r:0,b:0,g:0},ev=new Pe,Vp=new Ke;Vp.set(-1,0,0,0,1,0,0,0,1);function tv(r,e,t,i,n,s){let a=new He(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=b.backgroundBlurriness>0;y=e.get(y,_)}return y}function p(b){let y=!1,_=f(b);_===null?g(a,o):_&&_.isColor&&(g(_,1),y=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(b,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new Ge(new un(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Ks(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,(h!==_||u!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ge(new dn(2,2),new Mt({name:"BackgroundMaterial",uniforms:Ks(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,y){b.getRGB(ic,Su(r)),t.buffers.color.setClear(ic.r,ic.g,ic.b,y,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function iv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(D,k,z,I,q){let j=!1,B=u(D,I,z,k);s!==B&&(s=B,c(s.object)),j=f(D,I,z,q),j&&p(D,I,z,q),q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(D,k,z,I),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,k,z,I){let q=I.wireframe===!0,j=i[k.id];j===void 0&&(j={},i[k.id]=j);let B=D.isInstancedMesh===!0?D.id:0,ne=j[B];ne===void 0&&(ne={},j[B]=ne);let K=ne[z.id];K===void 0&&(K={},ne[z.id]=K);let ie=K[q];return ie===void 0&&(ie=d(l()),K[q]=ie),ie}function d(D){let k=[],z=[],I=[];for(let q=0;q<t;q++)k[q]=0,z[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,k,z,I){let q=s.attributes,j=k.attributes,B=0,ne=z.getAttributes();for(let K in ne)if(ne[K].location>=0){let re=q[K],Ce=j[K];if(Ce===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Ce=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Ce=D.instanceColor)),re===void 0||re.attribute!==Ce||Ce&&re.data!==Ce.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function p(D,k,z,I){let q={},j=k.attributes,B=0,ne=z.getAttributes();for(let K in ne)if(ne[K].location>=0){let re=j[K];re===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));let Ce={};Ce.attribute=re,re&&re.data&&(Ce.data=re.data),q[K]=Ce,B++}s.attributes=q,s.attributesNum=B,s.index=I}function x(){let D=s.newAttributes;for(let k=0,z=D.length;k<z;k++)D[k]=0}function g(D){m(D,0)}function m(D,k){let z=s.newAttributes,I=s.enabledAttributes,q=s.attributeDivisors;z[D]=1,I[D]===0&&(r.enableVertexAttribArray(D),I[D]=1),q[D]!==k&&(r.vertexAttribDivisor(D,k),q[D]=k)}function b(){let D=s.newAttributes,k=s.enabledAttributes;for(let z=0,I=k.length;z<I;z++)k[z]!==D[z]&&(r.disableVertexAttribArray(z),k[z]=0)}function y(D,k,z,I,q,j,B){B===!0?r.vertexAttribIPointer(D,k,z,q,j):r.vertexAttribPointer(D,k,z,I,q,j)}function _(D,k,z,I){x();let q=I.attributes,j=z.getAttributes(),B=k.defaultAttributeValues;for(let ne in j){let K=j[ne];if(K.location>=0){let ie=q[ne];if(ie===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),ie!==void 0){let re=ie.normalized,Ce=ie.itemSize,he=e.get(ie);if(he===void 0)continue;let V=he.buffer,te=he.type,xe=he.bytesPerElement,Fe=te===r.INT||te===r.UNSIGNED_INT||ie.gpuType===xl;if(ie.isInterleavedBufferAttribute){let ue=ie.data,Be=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Pt=ie.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Te=0;Te<K.locationSize;Te++)m(K.location+Te,ue.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Te=0;Te<K.locationSize;Te++)g(K.location+Te);r.bindBuffer(r.ARRAY_BUFFER,V);for(let Te=0;Te<K.locationSize;Te++)y(K.location+Te,Ce/K.locationSize,te,re,Be*xe,(Pt+Ce/K.locationSize*Te)*xe,Fe)}else{if(ie.isInstancedBufferAttribute){for(let ue=0;ue<K.locationSize;ue++)m(K.location+ue,ie.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ue=0;ue<K.locationSize;ue++)g(K.location+ue);r.bindBuffer(r.ARRAY_BUFFER,V);for(let ue=0;ue<K.locationSize;ue++)y(K.location+ue,Ce/K.locationSize,te,re,Ce*xe,Ce/K.locationSize*ue*xe,Fe)}}else if(B!==void 0){let re=B[ne];if(re!==void 0)switch(re.length){case 2:r.vertexAttrib2fv(K.location,re);break;case 3:r.vertexAttrib3fv(K.location,re);break;case 4:r.vertexAttrib4fv(K.location,re);break;default:r.vertexAttrib1fv(K.location,re)}}}}b()}function M(){P();for(let D in i){let k=i[D];for(let z in k){let I=k[z];for(let q in I){let j=I[q];for(let B in j)h(j[B].object),delete j[B];delete I[q]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let z in k){let I=k[z];for(let q in I){let j=I[q];for(let B in j)h(j[B].object),delete j[B];delete I[q]}}delete i[D.id]}function v(D){for(let k in i){let z=i[k];for(let I in z){let q=z[I];if(q[D.id]===void 0)continue;let j=q[D.id];for(let B in j)h(j[B].object),delete j[B];delete q[D.id]}}}function w(D){for(let k in i){let z=i[k],I=D.isInstancedMesh===!0?D.id:0,q=z[I];if(q!==void 0){for(let j in q){let B=q[j];for(let ne in B)h(B[ne].object),delete B[ne];delete q[j]}delete z[I],Object.keys(z).length===0&&delete i[k]}}}function P(){R(),a=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function nv(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function sv(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==li&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gt&&v!==oi&&!w&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:S}}function rv(r){let e=this,t=null,i=0,n=!1,s=!1,a=new _i,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!n||p===null||p.length===0||s&&!g)s?h(null):c();else{let b=s?0:i,y=b*4,_=m.clippingState||null;l.value=_,_=h(p,d,y,f);for(let M=0;M!==y;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ys=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Ea(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new un(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Vs});s.uniforms.tEquirect.value=t;let a=new Ge(n,s),o=t.minFilter;return t.minFilter===Ct&&(t.minFilter=ft),new _s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},_p=256,av=3,ov=20,Wp=256,qp=16,lv=3,cv=new C,hv=new He,sc=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _s(1,10,null),this._boxMesh=new Ge(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=cv}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hv));let g=new _s(i,n,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_p,vu(e))}_fromTexture(e,t){e.mapping===js||e.mapping===Nr?this._setSize(e.image.length===0?_p:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mp(e,!1,!1),i=Math.log2(e)-av;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===js||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uv(),this._integrationMaterial=dv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/qp);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-lv)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fv());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function Mp(r,e,t){return new Ys(r,{minFilter:Ct,generateMipmaps:e,type:Hi,colorSpace:Mi,depthBuffer:t})}function Za(r,e,t){return new Mt({name:r,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Yt,blending:Vs,depthTest:!1,depthWrite:!1})}function uv(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wp}u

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
	`)}function dv(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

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
	`)}function fv(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ov}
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
	`)}function Sp(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pv(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===pl||f===ml)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ys(p.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===pl||f===ml,x=f===js||f===Nr;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new sc(r)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new sc(r)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===pl?d.mapping=js:f===ml&&(d.mapping=Nr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function mv(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Ps("WebGLRenderer: "+i+" extension not supported."),n}}}function gv(r,e,t,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],r.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?ya:va,_=new y(Math.ceil(b/3)*6,1),M=_.array;if(x!==null){let v=x.array;m=x.version;for(let w=0,P=0;w<b;w+=3){let R=v[w+0],D=v[w+1],k=v[w+2];M[P++]=R,M[P++]=D,M[P++]=D,M[P++]=k,M[P++]=k,M[P++]=R}}else{m=g.version;for(let v=0,w=0;v<b;v+=3){let P=v+0,R=v+1,D=v+2;M[w++]=P,M[w++]=R,M[w++]=R,M[w++]=D,M[w++]=D,M[w++]=P}}_.version=m;let S=s.get(p);S&&e.remove(S),s.set(p,_)}function d(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function xv(r,e,t){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(i,d,s,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bv(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function vv(r,e,t){let i=new WeakMap,n=new Qe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*u),v=new Ns(S,_,M,u);v.type=oi,v.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let D=g[R],k=m[R],z=b[R],I=_*M*4*R;for(let q=0;q<D.count;q++){let j=q*w;f===!0&&(n.fromBufferAttribute(D,q),S[I+j+0]=n.x,S[I+j+1]=n.y,S[I+j+2]=n.z,S[I+j+3]=0),p===!0&&(n.fromBufferAttribute(k,q),S[I+j+4]=n.x,S[I+j+5]=n.y,S[I+j+6]=n.z,S[I+j+7]=0),x===!0&&(n.fromBufferAttribute(z,q),S[I+j+8]=n.x,S[I+j+9]=n.y,S[I+j+10]=n.z,S[I+j+11]=z.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new _e(_,M)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function yv(r,e,t,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var _v={[Qh]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function Mv(r,e,t,i,n,s){let a=new Oi(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(h,u),f=new Rn(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,y=[],_=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let v=0;v<y.length;v++){let w=y[v];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,v=a.height;y.length>0&&o===null&&(o=new Oi(S,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new Oi(S,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&y.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Zn(S,v),s===!0&&(c.format=as,c.type=$s)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<y.length;P++){let R=y[P];R.setSize&&R.setSize(S,v),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,S){if(g||M.toneMapping===en&&y.length===0)return!1;if(b=S,S!==null){let v=S.width,w=S.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=en,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=m,g=!0;let v=a,w=o;for(let P=0;P<y.length;P++){let R=y[P];R.enabled!==!1&&(R.render(M,w,v,S),R.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},st.getTransfer(p)===vt&&(u.defines.SRGB_TRANSFER="");let P=_v[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(b),M.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var jp=new yt,Xp=new Zn(1,1),$p=new Ta(1),Kp=new Ns,Yp=new Qo,Jp=new Ea,Ep=[],Tp=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function Hr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Ep[n];if(s===void 0&&(s=new Float32Array(n),Ep[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Jt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Zt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function ac(r,e){let t=Tp[e];t===void 0&&(t=new Int32Array(e),Tp[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Sv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function wv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2fv(this.addr,e),Zt(t,e)}}function Ev(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;r.uniform3fv(this.addr,e),Zt(t,e)}}function Tv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4fv(this.addr,e),Zt(t,e)}}function Av(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;Cp.set(i),r.uniformMatrix2fv(this.addr,!1,Cp),Zt(t,i)}}function Rv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;Rp.set(i),r.uniformMatrix3fv(this.addr,!1,Rp),Zt(t,i)}}function Cv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;Ap.set(i),r.uniformMatrix4fv(this.addr,!1,Ap),Zt(t,i)}}function Pv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Lv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2iv(this.addr,e),Zt(t,e)}}function Iv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3iv(this.addr,e),Zt(t,e)}}function Dv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4iv(this.addr,e),Zt(t,e)}}function Fv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Nv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2uiv(this.addr,e),Zt(t,e)}}function Uv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3uiv(this.addr,e),Zt(t,e)}}function kv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4uiv(this.addr,e),Zt(t,e)}}function oc(r){return r.version===0&&(r.compareFunction=mu,r.needsUpdate=!0),r}function Ov(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=oc(Xp):s=jp,t.setTexture2D(e||s,n)}function zv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Yp,n)}function Bv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=oc($p):s=Jp,t.setTextureCube(e||s,n)}function Hv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Kp,n)}function Gv(r){switch(r){case 5126:return Sv;case 35664:return wv;case 35665:return Ev;case 35666:return Tv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Iv;case 35669:case 35673:return Dv;case 5125:return Fv;case 36294:return Nv;case 36295:return Uv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Vv(r,e){r.uniform1fv(this.addr,e)}function Wv(r,e){let t=Hr(e,this.size,2);r.uniform2fv(this.addr,t)}function qv(r,e){let t=Hr(e,this.size,3);r.uniform3fv(this.addr,t)}function jv(r,e){let t=Hr(e,this.size,4);r.uniform4fv(this.addr,t)}function Xv(r,e){let t=Hr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function $v(r,e){let t=Hr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Kv(r,e){let t=Hr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Yv(r,e){r.uniform1iv(this.addr,e)}function Jv(r,e){r.uniform2iv(this.addr,e)}function Zv(r,e){r.uniform3iv(this.addr,e)}function Qv(r,e){r.uniform4iv(this.addr,e)}function ey(r,e){r.uniform1uiv(this.addr,e)}function ty(r,e){r.uniform2uiv(this.addr,e)}function iy(r,e){r.uniform3uiv(this.addr,e)}function ny(r,e){r.uniform4uiv(this.addr,e)}function sy(r,e,t){let i=this.cache,n=e.length,s=ac(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),Zt(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=oc(Xp):a=jp;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function ry(r,e,t){let i=this.cache,n=e.length,s=ac(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),Zt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Yp,s[a])}function ay(r,e,t){let i=this.cache,n=e.length,s=ac(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),Zt(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=oc($p):a=Jp;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function oy(r,e,t){let i=this.cache,n=e.length,s=ac(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),Zt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Kp,s[a])}function ly(r){switch(r){case 5126:return Vv;case 35664:return Wv;case 35665:return qv;case 35666:return jv;case 35674:return Xv;case 35675:return $v;case 35676:return Kv;case 5124:case 35670:return Yv;case 35667:case 35671:return Jv;case 35668:case 35672:return Zv;case 35669:case 35673:return Qv;case 5125:return ey;case 36294:return ty;case 36295:return iy;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}var Cu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ly(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Au=/(\w+)(\])?(\[|\.)?/g;function Pp(r,e){r.seq.push(e),r.map[e.id]=e}function cy(r,e,t){let i=r.name,n=i.length;for(Au.lastIndex=0;;){let s=Au.exec(i),a=Au.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Pp(t,c===void 0?new Cu(o,r,e):new Pu(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Lu(o),Pp(t,u)),t=u}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cy(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Lp(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var hy=37297,uy=0;function dy(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ip=new Ke;function fy(r){st._getMatrix(Ip,st.workingColorSpace,r);let e=`mat3( ${Ip.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case xa:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Dp(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+dy(r.getShaderSource(e),o)}else return s}function py(r,e){let t=fy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var my={[Qh]:"Linear",[eu]:"Reinhard",[tu]:"Cineon",[Ga]:"ACESFilmic",[nu]:"AgX",[su]:"Neutral",[iu]:"Custom"};function gy(r,e){let t=my[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new C;function xy(){st.getLuminanceCoefficients(nc);let r=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function vy(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yy(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Ja(r){return r!==""}function Fp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Np(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(r){return r.replace(_y,My)}function My(r,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Iu(t)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(r){return r.replace(Sy,wy)}function wy(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function kp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ey={[Ha]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Ty(r){return Ey[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[Nr]:"ENVMAP_MODE_REFRACTION"};function Ry(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cy={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function Py(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Cy[r.combine]||"ENVMAP_BLENDING_NONE"}function Ly(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ty(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ry(t),u=Py(t),d=by(t),f=vy(s),p=n.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),g.length>0&&(g+=`
`)):(x=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),g=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==en?"#define TONE_MAPPING":"",t.toneMapping!==en?it.tonemapping_pars_fragment:"",t.toneMapping!==en?gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,py("linearToOutputTexel",t.outputColorSpace),xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),a=Iu(a),a=Fp(a,t),a=Np(a,t),o=Iu(o),o=Fp(o,t),o=Np(o,t),a=Up(a),o=Up(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,y=m+g+o,_=Lp(n,n.VERTEX_SHADER,b),M=Lp(n,n.FRAGMENT_SHADER,y);n.attachShader(p,_),n.attachShader(p,M),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(R){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",k=n.getShaderInfoLog(_)||"",z=n.getShaderInfoLog(M)||"",I=D.trim(),q=k.trim(),j=z.trim(),B=!0,ne=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,_,M);else{let K=Dp(n,_,"vertex"),ie=Dp(n,M,"fragment");We("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+K+`
`+ie)}else I!==""?ke("WebGLProgram: Program Info Log:",I):(q===""||j==="")&&(ne=!1);ne&&(R.diagnostics={runnable:B,programLog:I,vertexShader:{log:q,prefix:x},fragmentShader:{log:j,prefix:g}})}n.deleteShader(_),n.deleteShader(M),v=new Br(n,p),w=yy(n,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,hy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=M,this}var Iy=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fu(e),t.set(e,i)),i}},Fu=class{constructor(e){this.id=Iy++,this.code=e,this.usedTimes=0}};function Dy(r){return r===tn||r===Xa||r===$a}function Fy(r,e,t,i,n,s){let a=new Ar,o=new Du,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,P,R,D,k){let z=R.fog,I=D.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||q,j),ne=d[v.type],K=i.precision;v.precision!==null&&(K=i.getMaxPrecision(v.precision),K!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));let ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,re=ie!==void 0?ie.length:0,Ce=0;I.morphAttributes.position!==void 0&&(Ce=1),I.morphAttributes.normal!==void 0&&(Ce=2),I.morphAttributes.color!==void 0&&(Ce=3);let he,V,te,xe;if(ne){let Se=Fn[ne];he=Se.vertexShader,V=Se.fragmentShader}else{he=v.vertexShader,V=v.fragmentShader;let Se=o.getVertexShaderStage(v),dt=o.getFragmentShaderStage(v);o.update(v,Se,dt),te=Se.id,xe=dt.id}let Fe=r.getRenderTarget(),ue=r.state.buffers.depth.getReversed(),Be=D.isInstancedMesh===!0,Pt=D.isBatchedMesh===!0,Te=!!v.map,at=!!v.matcap,Je=!!B,Xe=Je&&B.isPMREMTexture===!0,wt=!!v.aoMap,zt=!!v.lightMap,hi=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,Ti=!!v.displacementMap,be=!!v.emissiveMap,Ai=!!v.metalnessMap,Ri=!!v.roughnessMap,ri=v.anisotropy>0,O=v.clearcoat>0,ui=v.diffuseRoughness>0,Lt=v.dispersion>0,mt=v.retroreflectivity>0,Me=v.iridescence>0,It=v.sheen>0,Ue=v.transmission>0,Re=ri&&!!v.anisotropyMap,L=O&&!!v.clearcoatMap,E=O&&!!v.clearcoatNormalMap,H=O&&!!v.clearcoatRoughnessMap,oe=ui&&!!v.diffuseRoughnessMap,Q=Me&&!!v.iridescenceMap,le=Me&&!!v.iridescenceThicknessMap,pe=It&&!!v.sheenColorMap,J=It&&!!v.sheenRoughnessMap,ee=!!v.specularMap,ve=!!v.specularColorMap,F=!!v.specularIntensityMap,Z=Ue&&!!v.transmissionMap,Y=Ue&&!!v.thicknessMap,de=!!v.gradientMap,se=!!v.alphaMap,ye=v.alphaTest>0,Le=!!v.alphaHash,et=!!v.extensions,ce=en;v.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ce=r.toneMapping);let Oe=Xe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ze={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:V,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Pt,batchingColor:Pt&&D._colorsTexture!==null,instancing:Be,instancingColor:Be&&D.instanceColor!==null,instancingMorph:Be&&D.morphTexture!==null,outputColorSpace:Fe===null?r.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:at,envMap:Je,envMapMode:Je&&B.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Oe.length-1:null,envMapSize:Xe?Oe[0].width:null,aoMap:wt,lightMap:zt,bumpMap:hi,normalMap:Et,displacementMap:Ti,emissiveMap:be,normalMapObjectSpace:Et&&v.normalMapType===ap,normalMapTangentSpace:Et&&v.normalMapType===Ql,packedNormalMap:Et&&v.normalMapType===Ql&&Dy(v.normalMap.format),metalnessMap:Ai,roughnessMap:Ri,anisotropy:ri,anisotropyMap:Re,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:ui,diffuseRoughnessMap:oe,dispersion:Lt,retroreflection:mt,iridescence:Me,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:It,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:ee,specularColorMap:ve,specularIntensityMap:F,transmission:Ue,transmissionMap:Z,thicknessMap:Y,gradientMap:de,opaque:v.transparent===!1&&v.blending===Fr&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:ye,alphaHash:Le,combine:v.combine,mapUv:Te&&f(v.map.channel),aoMapUv:wt&&f(v.aoMap.channel),lightMapUv:zt&&f(v.lightMap.channel),bumpMapUv:hi&&f(v.bumpMap.channel),normalMapUv:Et&&f(v.normalMap.channel),displacementMapUv:Ti&&f(v.displacementMap.channel),emissiveMapUv:be&&f(v.emissiveMap.channel),metalnessMapUv:Ai&&f(v.metalnessMap.channel),roughnessMapUv:Ri&&f(v.roughnessMap.channel),anisotropyMapUv:Re&&f(v.anisotropyMap.channel),clearcoatMapUv:L&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:ve&&f(v.specularColorMap.channel),specularIntensityMapUv:F&&f(v.specularIntensityMap.channel),transmissionMapUv:Z&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:se&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Et||ri),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Te||se),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:ce,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:be&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ut,flipSided:v.side===Yt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:et&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&v.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(w,v),m(w,v),w.push(r.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let w=d[v.type],P;if(w){let R=Fn[w];P=zr.clone(R.uniforms)}else P=v.uniforms;return P}function y(v,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new Ly(r,w,v,n),c.push(P),h.set(w,P)),P}function _(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:S}}function Ny(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Uy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Op(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function zp(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=r[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},r[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let y=o(d,f,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):t.push(y)}function c(d,f,p,x,g,m){let b=o(d,f,p,x,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?n.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Uy),i.length>1&&i.sort(f||Op),n.length>1&&n.sort(f||Op)}function u(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function ky(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new zp,r.set(i,[a])):n>=s.length?(a=new zp,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Oy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new He};break;case"SpotLight":t={position:new C,direction:new C,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function zy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var By=0;function Hy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Gy(r){let e=new Oy,t=zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let n=new C,s=new Pe,a=new Pe;function o(c){let h=0,u=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,y=0,_=0,M=0,S=0,v=0,w=0,P=0,R=0;c.sort(Hy);for(let k=0,z=c.length;k<z;k++){let I=c[k],q=I.color,j=I.intensity,B=I.distance,ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===tn?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*j,u+=q.g*j,d+=q.b*j;else if(I.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(I.sh.coefficients[K],j);R++}else if(I.isSunLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=ne;let Ce=ie.getViewportCount();for(let he=0;he<Ce;he++)i.sunShadowMatrix[x+he]=ie.getMatrix(he),i.sunShadowCascade[x+he]=ie._cascadeData[he];x+=Ce,p++}i.sun[f]=K,f++}else if(I.isDirectionalLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=ne,i.directionalShadowMatrix[g]=I.shadow.matrix,M++}i.directional[g]=K,g++}else if(I.isSpotLight){let K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(q).multiplyScalar(j),K.distance=B,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,i.spot[b]=K;let ie=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,ie.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[b]=ie.matrix,I.castShadow){let re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.spotShadow[b]=re,i.spotShadowMap[b]=ne,v++}b++}else if(I.isRectAreaLight){let K=e.get(I);K.color.copy(q).multiplyScalar(j),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=K,y++}else if(I.isPointLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let ie=I.shadow,re=t.get(I);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,i.pointShadow[m]=re,i.pointShadowMap[m]=ne,i.pointShadowMatrix[m]=I.shadow.matrix,S++}i.point[m]=K,m++}else if(I.isHemisphereLight){let K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(j),K.groundColor.copy(I.groundColor).multiplyScalar(j),i.hemi[_]=K,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==y||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==v||D.numSpotMaps!==w||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=y,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=b,D.rectAreaLength=y,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=v,D.numSpotMaps=w,D.numLightProbes=R,i.version=By++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let _=c[b];if(_.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(_.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Bp(r){let e=new Gy(r),t=[],i=[],n=[];function s(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vy(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new Bp(r),e.set(n,[o])):s>=a.length?(o=new Bp(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`,jy=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Xy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Hp=new Pe,Ya=new C,Ru=new C;function $y(r,e,t){let i=new Pi,n=new _e,s=new _e,a=new Qe,o=new Pr,l=new rl,c={},h=t.maxTextureSize,u={[Pn]:Yt,[Yt]:Pn,[Ut]:Ut},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Wy,fragmentShader:qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new qe;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(S,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Uf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let P=r.getRenderTarget(),R=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=m!==this.type;z&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=S.length;I<q;I++){let j=S[I],B=j.shadow;if(B===void 0){ke("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let ne=B.getFrameExtents();n.multiply(ne),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ne.x),n.x=s.x*ne.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ne.y),n.y=s.y*ne.y,B.mapSize.y=s.y));let K=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=K,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Dr){if(j.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Oi(n.x,n.y,{format:tn,type:Hi,minFilter:ft,magFilter:ft,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new Zn(n.x,n.y,oi),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=$n,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Nt,B.map.depthTexture.magFilter=Nt}else j.isPointLight?(B.map=new Ys(n.x),B.map.depthTexture=new Ta(n.x,pn)):(B.map=new Oi(n.x,n.y),B.map.depthTexture=new Zn(n.x,n.y,pn)),B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=$n,this.type===Ha?(B.map.depthTexture.compareFunction=K?pu:fu,B.map.depthTexture.minFilter=ft,B.map.depthTexture.magFilter=ft):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Nt,B.map.depthTexture.magFilter=Nt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let ie=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();j.isPointLight!==!0&&B.updateMatrices(j,w);let re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Ce=0;Ce<ie;Ce++){let he=B.getCamera(Ce);if(j.isPointLight){let V=B.camera,te=B.matrix,xe=j.distance||V.far;xe!==V.far&&(V.far=xe,V.updateProjectionMatrix()),Ya.setFromMatrixPosition(j.matrixWorld),V.position.copy(Ya),Ru.copy(V.position),Ru.add(jy[Ce]),V.up.copy(Xy[Ce]),V.lookAt(Ru),V.updateMatrixWorld(),te.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Hp.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Hp,V.coordinateSystem,V.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,Ce),r.clear();else{Ce===0&&(r.setRenderTarget(B.map),r.clear());let V=B.getViewport(Ce);a.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),k.viewport(a)}i=B.getFrustum(Ce),_(v,w,he,j,re,this.type)}B.isPointLightShadow!==!0&&this.type===Dr&&b(B,w),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(P,R,D)};function b(S,v){let w=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Oi(n.x,n.y,{format:tn,type:Hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(v,null,w,f,x,null)}function y(S,v,w,P){let R=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=R.uuid,z=v.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let q=I[z];q===void 0&&(q=R.clone(),I[z]=q,v.addEventListener("dispose",M)),R=q}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Dr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=r.properties.get(R);k.light=w}return R}function _(S,v,w,P,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Dr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=e.update(S),q=S.material;if(Array.isArray(q)){let j=I.groups;for(let B=0,ne=j.length;B<ne;B++){let K=j[B],ie=q[K.materialIndex];if(ie&&ie.visible){let re=y(S,ie,P,D);S.onBeforeShadow(r,S,v,w,I,re,K),r.renderBufferDirect(w,null,I,re,S,K),S.onAfterShadow(r,S,v,w,I,re,K)}}}else if(q.visible){let j=y(S,q,P,D);S.onBeforeShadow(r,S,v,w,I,j,null),r.renderBufferDirect(w,null,I,j,S,null),S.onAfterShadow(r,S,v,w,I,j,null)}}let z=S.children;for(let I=0,q=z.length;I<q;I++)_(z[I],v,w,P,R,D)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let P=c[w],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Ky(r,e){function t(){let F=!1,Z=new Qe,Y=null,de=new Qe(0,0,0,0);return{setMask:function(se){Y!==se&&!F&&(r.colorMask(se,se,se,se),Y=se)},setLocked:function(se){F=se},setClear:function(se,ye,Le,et,ce){ce===!0&&(se*=et,ye*=et,Le*=et),Z.set(se,ye,Le,et),de.equals(Z)===!1&&(r.clearColor(se,ye,Le,et),de.copy(Z))},reset:function(){F=!1,Y=null,de.set(-1,0,0,0)}}}function i(){let F=!1,Z=!1,Y=null,de=null,se=null;return{setReversed:function(ye){if(Z!==ye){let Le=e.get("EXT_clip_control");ye?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Z=ye;let et=se;se=null,this.setClear(et)}},getReversed:function(){return Z},setTest:function(ye){ye?ue(r.DEPTH_TEST):Be(r.DEPTH_TEST)},setMask:function(ye){Y!==ye&&!F&&(r.depthMask(ye),Y=ye)},setFunc:function(ye){if(Z&&(ye=gp[ye]),de!==ye){switch(ye){case Wo:r.depthFunc(r.NEVER);break;case qo:r.depthFunc(r.ALWAYS);break;case jo:r.depthFunc(r.LESS);break;case Sr:r.depthFunc(r.LEQUAL);break;case Xo:r.depthFunc(r.EQUAL);break;case $o:r.depthFunc(r.GEQUAL);break;case Ko:r.depthFunc(r.GREATER);break;case Yo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=ye}},setLocked:function(ye){F=ye},setClear:function(ye){se!==ye&&(se=ye,Z&&(ye=1-ye),r.clearDepth(ye))},reset:function(){F=!1,Y=null,de=null,se=null,Z=!1}}}function n(){let F=!1,Z=null,Y=null,de=null,se=null,ye=null,Le=null,et=null,ce=null;return{setTest:function(Oe){F||(Oe?ue(r.STENCIL_TEST):Be(r.STENCIL_TEST))},setMask:function(Oe){Z!==Oe&&!F&&(r.stencilMask(Oe),Z=Oe)},setFunc:function(Oe,ze,Se){(Y!==Oe||de!==ze||se!==Se)&&(r.stencilFunc(Oe,ze,Se),Y=Oe,de=ze,se=Se)},setOp:function(Oe,ze,Se){(ye!==Oe||Le!==ze||et!==Se)&&(r.stencilOp(Oe,ze,Se),ye=Oe,Le=ze,et=Se)},setLocked:function(Oe){F=Oe},setClear:function(Oe){ce!==Oe&&(r.clearStencil(Oe),ce=Oe)},reset:function(){F=!1,Z=null,Y=null,de=null,se=null,ye=null,Le=null,et=null,ce=null}}}let s=new t,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,M=null,S=null,v=null,w=new He(0,0,0),P=0,R=!1,D=null,k=null,z=null,I=null,q=null,j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ne=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=ne>=1):K.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=ne>=2);let ie=null,re={},Ce=r.getParameter(r.SCISSOR_BOX),he=r.getParameter(r.VIEWPORT),V=new Qe().fromArray(Ce),te=new Qe().fromArray(he);function xe(F,Z,Y,de){let se=new Uint8Array(4),ye=r.createTexture();r.bindTexture(F,ye),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Le=0;Le<Y;Le++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(Z,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,se):r.texImage2D(Z+Le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,se);return ye}let Fe={};Fe[r.TEXTURE_2D]=xe(r.TEXTURE_2D,r.TEXTURE_2D,1),Fe[r.TEXTURE_CUBE_MAP]=xe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[r.TEXTURE_2D_ARRAY]=xe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Fe[r.TEXTURE_3D]=xe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(r.DEPTH_TEST),a.setFunc(Sr),hi(!1),Et(Xh),ue(r.CULL_FACE),wt(Vs);function ue(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Be(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Pt(F,Z){return d[F]!==Z?(r.bindFramebuffer(F,Z),d[F]=Z,F===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Z),F===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Z),!0):!1}function Te(F,Z){let Y=p,de=!1;if(F){Y=f.get(Z),Y===void 0&&(Y=[],f.set(Z,Y));let se=F.textures;if(Y.length!==se.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,Le=se.length;ye<Le;ye++)Y[ye]=r.COLOR_ATTACHMENT0+ye;Y.length=se.length,de=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,de=!0);de&&r.drawBuffers(Y)}function at(F){return x!==F?(r.useProgram(F),x=F,!0):!1}let Je={[qs]:r.FUNC_ADD,[Of]:r.FUNC_SUBTRACT,[zf]:r.FUNC_REVERSE_SUBTRACT};Je[Bf]=r.MIN,Je[Hf]=r.MAX;let Xe={[Gf]:r.ZERO,[Vf]:r.ONE,[Wf]:r.SRC_COLOR,[Yh]:r.SRC_ALPHA,[Yf]:r.SRC_ALPHA_SATURATE,[$f]:r.DST_COLOR,[jf]:r.DST_ALPHA,[qf]:r.ONE_MINUS_SRC_COLOR,[Jh]:r.ONE_MINUS_SRC_ALPHA,[Kf]:r.ONE_MINUS_DST_COLOR,[Xf]:r.ONE_MINUS_DST_ALPHA,[Jf]:r.CONSTANT_COLOR,[Zf]:r.ONE_MINUS_CONSTANT_COLOR,[Qf]:r.CONSTANT_ALPHA,[ep]:r.ONE_MINUS_CONSTANT_ALPHA};function wt(F,Z,Y,de,se,ye,Le,et,ce,Oe){if(F===Vs){g===!0&&(Be(r.BLEND),g=!1);return}if(g===!1&&(ue(r.BLEND),g=!0),F!==kf){if(F!==m||Oe!==R){if((b!==qs||M!==qs)&&(r.blendEquation(r.FUNC_ADD),b=qs,M=qs),Oe)switch(F){case Fr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ws:r.blendFunc(r.ONE,r.ONE);break;case $h:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:We("WebGLState: Invalid blending: ",F);break}else switch(F){case Fr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ws:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case $h:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",F);break}y=null,_=null,S=null,v=null,w.set(0,0,0),P=0,m=F,R=Oe}return}se=se||Z,ye=ye||Y,Le=Le||de,(Z!==b||se!==M)&&(r.blendEquationSeparate(Je[Z],Je[se]),b=Z,M=se),(Y!==y||de!==_||ye!==S||Le!==v)&&(r.blendFuncSeparate(Xe[Y],Xe[de],Xe[ye],Xe[Le]),y=Y,_=de,S=ye,v=Le),(et.equals(w)===!1||ce!==P)&&(r.blendColor(et.r,et.g,et.b,ce),w.copy(et),P=ce),m=F,R=!1}function zt(F,Z){F.side===Ut?Be(r.CULL_FACE):ue(r.CULL_FACE);let Y=F.side===Yt;Z&&(Y=!Y),hi(Y),F.blending===Fr&&F.transparent===!1?wt(Vs):wt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let de=F.stencilWrite;o.setTest(de),de&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(r.SAMPLE_ALPHA_TO_COVERAGE):Be(r.SAMPLE_ALPHA_TO_COVERAGE)}function hi(F){D!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),D=F)}function Et(F){F!==Ff?(ue(r.CULL_FACE),F!==k&&(F===Xh?r.cullFace(r.BACK):F===Nf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Be(r.CULL_FACE),k=F}function Ti(F){F!==z&&(B&&r.lineWidth(F),z=F)}function be(F,Z,Y){F?(ue(r.POLYGON_OFFSET_FILL),(I!==Z||q!==Y)&&(I=Z,q=Y,a.getReversed()&&(Z=-Z,Y=-Y),r.polygonOffset(Z,Y))):Be(r.POLYGON_OFFSET_FILL)}function Ai(F){F?ue(r.SCISSOR_TEST):Be(r.SCISSOR_TEST)}function Ri(F){F===void 0&&(F=r.TEXTURE0+j-1),ie!==F&&(r.activeTexture(F),ie=F)}function ri(F,Z,Y){Y===void 0&&(ie===null?Y=r.TEXTURE0+j-1:Y=ie);let de=re[Y];de===void 0&&(de={type:void 0,texture:void 0},re[Y]=de),(de.type!==F||de.texture!==Z)&&(ie!==Y&&(r.activeTexture(Y),ie=Y),r.bindTexture(F,Z||Fe[F]),de.type=F,de.texture=Z)}function O(){let F=re[ie];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ui(){try{r.compressedTexImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Lt(){try{r.compressedTexImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function mt(){try{r.texSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Me(){try{r.texSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function It(){try{r.compressedTexSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Ue(){try{r.compressedTexSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Re(){try{r.texStorage2D(...arguments)}catch(F){We("WebGLState:",F)}}function L(){try{r.texStorage3D(...arguments)}catch(F){We("WebGLState:",F)}}function E(){try{r.texImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function H(){try{r.texImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function oe(F){return u[F]!==void 0?u[F]:r.getParameter(F)}function Q(F,Z){u[F]!==Z&&(r.pixelStorei(F,Z),u[F]=Z)}function le(F){V.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function pe(F){te.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),te.copy(F))}function J(F,Z){let Y=c.get(Z);Y===void 0&&(Y=new WeakMap,c.set(Z,Y));let de=Y.get(F);de===void 0&&(de=r.getUniformBlockIndex(Z,F.name),r.uniformBlockBinding(Z,de,de),Y.set(F,de))}function ee(F,Z,Y){let se=c.get(Z).get(F);l[se]!==Y&&(r.bindBufferBase(r.UNIFORM_BUFFER,se,Y),l[se]=Y)}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,re={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,M=null,S=null,v=null,w=new He(0,0,0),P=0,R=!1,D=null,k=null,z=null,I=null,q=null,V.set(0,0,r.canvas.width,r.canvas.height),te.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:Be,bindFramebuffer:Pt,drawBuffers:Te,useProgram:at,setBlending:wt,setMaterial:zt,setFlipSided:hi,setCullFace:Et,setLineWidth:Ti,setPolygonOffset:be,setScissorTest:Ai,activeTexture:Ri,bindTexture:ri,unbindTexture:O,compressedTexImage2D:ui,compressedTexImage3D:Lt,texImage2D:E,texImage3D:H,pixelStorei:Q,getParameter:oe,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:Re,texStorage3D:L,texSubImage2D:mt,texSubImage3D:Me,compressedTexSubImage2D:It,compressedTexSubImage3D:Ue,scissor:le,viewport:pe,reset:ve}}function Yy(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return g?new OffscreenCanvas(L,E):Er("canvas")}function b(L,E,H){let oe=1,Q=Re(L);if((Q.width>H||Q.height>H)&&(oe=H/Math.max(Q.width,Q.height)),oe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let le=Math.floor(oe*Q.width),pe=Math.floor(oe*Q.height);d===void 0&&(d=m(le,pe));let J=E?m(le,pe):d;return J.width=le,J.height=pe,J.getContext("2d").drawImage(L,0,0,le,pe),ke("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+pe+")."),J}else return"data"in L&&ke("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function y(L){return L.generateMipmaps}function _(L){r.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(L,E,H,oe,Q,le=!1){if(L!==null){if(r[L]!==void 0)return r[L];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe;oe&&(pe=e.get("EXT_texture_norm16"),pe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===r.RED&&(H===r.FLOAT&&(J=r.R32F),H===r.HALF_FLOAT&&(J=r.R16F),H===r.UNSIGNED_BYTE&&(J=r.R8),H===r.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),H===r.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),E===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.R8UI),H===r.UNSIGNED_SHORT&&(J=r.R16UI),H===r.UNSIGNED_INT&&(J=r.R32UI),H===r.BYTE&&(J=r.R8I),H===r.SHORT&&(J=r.R16I),H===r.INT&&(J=r.R32I)),E===r.RG&&(H===r.FLOAT&&(J=r.RG32F),H===r.HALF_FLOAT&&(J=r.RG16F),H===r.UNSIGNED_BYTE&&(J=r.RG8),H===r.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),H===r.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RG8UI),H===r.UNSIGNED_SHORT&&(J=r.RG16UI),H===r.UNSIGNED_INT&&(J=r.RG32UI),H===r.BYTE&&(J=r.RG8I),H===r.SHORT&&(J=r.RG16I),H===r.INT&&(J=r.RG32I)),E===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RGB8UI),H===r.UNSIGNED_SHORT&&(J=r.RGB16UI),H===r.UNSIGNED_INT&&(J=r.RGB32UI),H===r.BYTE&&(J=r.RGB8I),H===r.SHORT&&(J=r.RGB16I),H===r.INT&&(J=r.RGB32I)),E===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),H===r.UNSIGNED_INT&&(J=r.RGBA32UI),H===r.BYTE&&(J=r.RGBA8I),H===r.SHORT&&(J=r.RGBA16I),H===r.INT&&(J=r.RGBA32I)),E===r.RGB&&(H===r.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),H===r.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),E===r.RGBA){let ee=le?xa:st.getTransfer(Q);H===r.FLOAT&&(J=r.RGBA32F),H===r.HALF_FLOAT&&(J=r.RGBA16F),H===r.UNSIGNED_BYTE&&(J=ee===vt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),H===r.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(L,E){let H;return L?E===null||E===pn||E===$s?H=r.DEPTH24_STENCIL8:E===oi?H=r.DEPTH32F_STENCIL8:E===kr&&(H=r.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pn||E===$s?H=r.DEPTH_COMPONENT24:E===oi?H=r.DEPTH_COMPONENT32F:E===kr&&(H=r.DEPTH_COMPONENT16),H}function w(L,E){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nt&&L.minFilter!==ft?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function P(L){let E=new WeakRef(L);i.get(L).__ref=E,p.add(E),x.register(L,E,E)}function R(L){let E=i.get(L).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function D(L){z(L.target)}function k(L){I(L.target)}function z(L){L.removeEventListener("dispose",D),R(L),j(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function I(L){L.removeEventListener("dispose",k),R(L),ne(L)}function q(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):z(E))}p.clear(),u.clear()}function j(L){let E=i.get(L);if(E.__webglInit===void 0)return;let H=L.source,oe=f.get(H);if(oe){let Q=oe[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(L),Object.keys(oe).length===0&&f.delete(H)}i.remove(L)}function B(L){let E=i.get(L);r.deleteTexture(E.__webglTexture);let H=L.source,oe=f.get(H);delete oe[E.__cacheKey],a.memory.textures--}function ne(L){let E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L&&z(H),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let le=0;le<E.__webglFramebuffer[Q].length;le++)r.deleteFramebuffer(E.__webglFramebuffer[Q][le]);else r.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)r.deleteFramebuffer(E.__webglFramebuffer[Q]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=L.textures;for(let Q=0,le=oe.length;Q<le;Q++){let pe=i.get(oe[Q]);pe.__webglTexture&&(r.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(oe[Q])}i.remove(L)}let K=0;function ie(){K=0}function re(){return K}function Ce(L){K=L}function he(){let L=K;return L>=n.maxTextures&&ke("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),K+=1,L}function V(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function te(L,E){let H=i.get(L);if(L.isVideoTexture&&It(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let oe=L.image;if(oe===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(H,L,E);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+E)}function xe(L,E){let H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){zt(H,L,E);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+E)}function Fe(L,E){let H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){zt(H,L,E);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+E)}function ue(L,E){let H=i.get(L);if(L.version>0&&H.__version!==L.version){hi(H,L,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+E)}let Be={[_n]:r.REPEAT,[Ki]:r.CLAMP_TO_EDGE,[wr]:r.MIRRORED_REPEAT},Pt={[Nt]:r.NEAREST,[gl]:r.NEAREST_MIPMAP_NEAREST,[Xs]:r.NEAREST_MIPMAP_LINEAR,[ft]:r.LINEAR,[Ur]:r.LINEAR_MIPMAP_NEAREST,[Ct]:r.LINEAR_MIPMAP_LINEAR},Te={[lp]:r.NEVER,[mu]:r.ALWAYS,[cp]:r.LESS,[fu]:r.LEQUAL,[hp]:r.EQUAL,[pu]:r.GEQUAL,[up]:r.GREATER,[dp]:r.NOTEQUAL};function at(L,E){if(E.type===oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ft||E.magFilter===Ur||E.magFilter===Xs||E.magFilter===Ct||E.minFilter===ft||E.minFilter===Ur||E.minFilter===Xs||E.minFilter===Ct)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,Be[E.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Be[E.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Be[E.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Pt[E.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Pt[E.minFilter]),E.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nt||E.minFilter!==Xs&&E.minFilter!==Ct||E.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Je(L,E){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",D),P(E));let oe=E.source,Q=f.get(oe);Q===void 0&&(Q={},f.set(oe,Q));let le=V(E);if(le!==L.__cacheKey){Q[le]===void 0&&(Q[le]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[le].usedTimes++;let pe=Q[L.__cacheKey];pe!==void 0&&(Q[L.__cacheKey].usedTimes--,pe.usedTimes===0&&B(E)),L.__cacheKey=le,L.__webglTexture=Q[le].texture}return H}function Xe(L,E,H){return Math.floor(Math.floor(L/H)/E)}function wt(L,E,H,oe){let le=L.updateRanges;if(le.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,H,oe,E.data);else{le.sort((F,Z)=>F.start-Z.start);let pe=0;for(let F=1;F<le.length;F++){let Z=le[pe],Y=le[F],de=Z.start+Z.count,se=Xe(Y.start,E.width,4),ye=Xe(Z.start,E.width,4);Y.start<=de+1&&se===ye&&Xe(Y.start+Y.count-1,E.width,4)===se?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++pe,le[pe]=Y)}le.length=pe+1;let J=t.getParameter(r.UNPACK_ROW_LENGTH),ee=t.getParameter(r.UNPACK_SKIP_PIXELS),ve=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let F=0,Z=le.length;F<Z;F++){let Y=le[F],de=Math.floor(Y.start/4),se=Math.ceil(Y.count/4),ye=de%E.width,Le=Math.floor(de/E.width),et=se,ce=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(r.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(r.TEXTURE_2D,0,ye,Le,et,ce,H,oe,E.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,J),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,ve)}}function zt(L,E,H){let oe=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=r.TEXTURE_3D);let Q=Je(L,E),le=E.source;t.bindTexture(oe,L.__webglTexture,r.TEXTURE0+H);let pe=i.get(le);if(le.version!==pe.__version||Q===!0){if(t.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ce=st.getPrimaries(st.workingColorSpace),Oe=E.colorSpace===ci?null:st.getPrimaries(E.colorSpace),ze=E.colorSpace===ci||ce===Oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=b(E.image,!1,n.maxTextureSize);ee=Ue(E,ee);let ve=s.convert(E.format,E.colorSpace),F=s.convert(E.type),Z=S(E.internalFormat,ve,F,E.normalized,E.colorSpace,E.isVideoTexture);at(oe,E);let Y,de=E.mipmaps,se=E.isVideoTexture!==!0,ye=pe.__version===void 0||Q===!0,Le=le.dataReady,et=w(E,ee);if(E.isDepthTexture)Z=v(E.format===as,E.type),ye&&(se?t.texStorage2D(r.TEXTURE_2D,1,Z,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,Z,ee.width,ee.height,0,ve,F,null));else if(E.isDataTexture)if(de.length>0){se&&ye&&t.texStorage2D(r.TEXTURE_2D,et,Z,de[0].width,de[0].height);for(let ce=0,Oe=de.length;ce<Oe;ce++)Y=de[ce],se?Le&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Y.width,Y.height,ve,F,Y.data):t.texImage2D(r.TEXTURE_2D,ce,Z,Y.width,Y.height,0,ve,F,Y.data);E.generateMipmaps=!1}else se?(ye&&t.texStorage2D(r.TEXTURE_2D,et,Z,ee.width,ee.height),Le&&wt(E,ee,ve,F)):t.texImage2D(r.TEXTURE_2D,0,Z,ee.width,ee.height,0,ve,F,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){se&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,Z,de[0].width,de[0].height,ee.depth);for(let ce=0,Oe=de.length;ce<Oe;ce++)if(Y=de[ce],E.format!==li)if(ve!==null)if(se){if(Le)if(E.layerUpdates.size>0){let ze=Tu(Y.width,Y.height,E.format,E.type);for(let Se of E.layerUpdates){let dt=Y.data.subarray(Se*ze/Y.data.BYTES_PER_ELEMENT,(Se+1)*ze/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,Se,Y.width,Y.height,1,ve,dt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,ee.depth,ve,Y.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,Z,Y.width,Y.height,ee.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Le&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,ee.depth,ve,F,Y.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,Z,Y.width,Y.height,ee.depth,0,ve,F,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{se&&ye&&t.texStorage2D(r.TEXTURE_2D,et,Z,de[0].width,de[0].height);for(let ce=0,Oe=de.length;ce<Oe;ce++)Y=de[ce],E.format!==li?ve!==null?se?Le&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,Y.width,Y.height,ve,Y.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,Z,Y.width,Y.height,0,Y.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Le&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Y.width,Y.height,ve,F,Y.data):t.texImage2D(r.TEXTURE_2D,ce,Z,Y.width,Y.height,0,ve,F,Y.data)}else if(E.isDataArrayTexture)if(se){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,Z,ee.width,ee.height,ee.depth),Le)if(E.layerUpdates.size>0){let ce=Tu(ee.width,ee.height,E.format,E.type);for(let Oe of E.layerUpdates){let ze=ee.data.subarray(Oe*ce/ee.data.BYTES_PER_ELEMENT,(Oe+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Oe,ee.width,ee.height,1,ve,F,ze)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,F,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Z,ee.width,ee.height,ee.depth,0,ve,F,ee.data);else if(E.isData3DTexture)se?(ye&&t.texStorage3D(r.TEXTURE_3D,et,Z,ee.width,ee.height,ee.depth),Le&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,F,ee.data)):t.texImage3D(r.TEXTURE_3D,0,Z,ee.width,ee.height,ee.depth,0,ve,F,ee.data);else if(E.isFramebufferTexture){if(ye)if(se)t.texStorage2D(r.TEXTURE_2D,et,Z,ee.width,ee.height);else{let ce=ee.width,Oe=ee.height;for(let ze=0;ze<et;ze++)t.texImage2D(r.TEXTURE_2D,ze,Z,ce,Oe,0,ve,F,null),ce>>=1,Oe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in r){let ce=r.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),u.add(E),ce.onpaint=Oe=>{let ze=Oe.changedElements;for(let Se of u)ze.includes(Se.image)&&(Se.needsUpdate=!0)},ce.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ee);else{let ze=r.RGBA,Se=r.RGBA,dt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ze,Se,dt,ee)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(de.length>0){if(se&&ye){let ce=Re(de[0]);t.texStorage2D(r.TEXTURE_2D,et,Z,ce.width,ce.height)}for(let ce=0,Oe=de.length;ce<Oe;ce++)Y=de[ce],se?Le&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,ve,F,Y):t.texImage2D(r.TEXTURE_2D,ce,Z,ve,F,Y);E.generateMipmaps=!1}else if(se){if(ye){let ce=Re(ee);t.texStorage2D(r.TEXTURE_2D,et,Z,ce.width,ce.height)}Le&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ve,F,ee)}else t.texImage2D(r.TEXTURE_2D,0,Z,ve,F,ee);y(E)&&E.mipmapsAutoUpdate===!0&&_(oe),pe.__version=le.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function hi(L,E,H){if(E.image.length!==6)return;let oe=Je(L,E),Q=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+H);let le=i.get(Q);if(Q.version!==le.__version||oe===!0){t.activeTexture(r.TEXTURE0+H);let pe=st.getPrimaries(st.workingColorSpace),J=E.colorSpace===ci?null:st.getPrimaries(E.colorSpace),ee=E.colorSpace===ci||pe===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,Z=[];for(let Se=0;Se<6;Se++)!ve&&!F?Z[Se]=b(E.image[Se],!0,n.maxCubemapSize):Z[Se]=F?E.image[Se].image:E.image[Se],Z[Se]=Ue(E,Z[Se]);let Y=Z[0],de=s.convert(E.format,E.colorSpace),se=s.convert(E.type),ye=S(E.internalFormat,de,se,E.normalized,E.colorSpace),Le=E.isVideoTexture!==!0,et=le.__version===void 0||oe===!0,ce=Q.dataReady,Oe=w(E,Y);at(r.TEXTURE_CUBE_MAP,E);let ze;if(E.isDepthTexture){if(ye=v(E.format===as,E.type),et)if(Le)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ye,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,Y.width,Y.height,0,de,se,null)}else if(ve){Le&&et&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,ye,Y.width,Y.height);for(let Se=0;Se<6;Se++){ze=Z[Se].mipmaps;for(let dt=0;dt<ze.length;dt++){let Bt=ze[dt];E.format!==li?de!==null?Le?ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,Bt.width,Bt.height,de,Bt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,ye,Bt.width,Bt.height,0,Bt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,Bt.width,Bt.height,de,se,Bt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,ye,Bt.width,Bt.height,0,de,se,Bt.data)}}}else{if(ze=E.mipmaps,Le&&et){ze.length>0&&Oe++;let Se=Re(Z[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,ye,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){Le?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Z[Se].width,Z[Se].height,de,se,Z[Se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,Z[Se].width,Z[Se].height,0,de,se,Z[Se].data);for(let dt=0;dt<ze.length;dt++){let ti=ze[dt].image[Se].image;Le?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,ti.width,ti.height,de,se,ti.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,ye,ti.width,ti.height,0,de,se,ti.data)}}else{Le?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,de,se,Z[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ye,de,se,Z[Se]);for(let dt=0;dt<ze.length;dt++){let Bt=ze[dt];Le?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,de,se,Bt.image[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,ye,de,se,Bt.image[Se])}}}y(E)&&E.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),le.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Et(L,E,H,oe,Q,le){let pe=s.convert(H.format,H.colorSpace),J=s.convert(H.type),ee=S(H.internalFormat,pe,J,H.normalized,H.colorSpace),ve=i.get(E),F=i.get(H);if(F.__renderTarget=E,!ve.__hasExternalTextures){let Z=Math.max(1,E.width>>le),Y=Math.max(1,E.height>>le);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,ee,Z,Y,E.depth,0,pe,J,null):t.texImage2D(Q,le,ee,Z,Y,0,pe,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Me(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,Q,F.__webglTexture,0,mt(E)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,oe,Q,F.__webglTexture,le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ti(L,E,H){if(r.bindRenderbuffer(r.RENDERBUFFER,L),E.depthBuffer){let oe=E.depthTexture,Q=oe&&oe.isDepthTexture?oe.type:null,le=v(E.stencilBuffer,Q),pe=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Me(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(E),le,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(E),le,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,le,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,L)}else{let oe=E.textures;for(let Q=0;Q<oe.length;Q++){let le=oe[Q],pe=s.convert(le.format,le.colorSpace),J=s.convert(le.type),ee=S(le.internalFormat,pe,J,le.normalized,le.colorSpace);Me(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(E),ee,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(E),ee,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ee,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function be(L,E,H){let oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(E.depthTexture);Q.__renderTarget=E;let le=oe?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),oe?ue(E.depthTexture,0):te(E.depthTexture,0);let pe=Q.__webglTexture,J=mt(E),ee=oe?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,ve=E.depthTexture.format===as?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===$n)Me(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,ee,pe,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ve,ee,pe,0);else if(E.depthTexture.format===as)Me(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,ee,pe,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ve,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ai(L){let E=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let oe=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",Q)};oe.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=oe}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)be(E.__webglFramebuffer[oe],L,oe);else L.texture.mipmaps.length>0?be(E.__webglFramebuffer[0],L,0):be(E.__webglFramebuffer,L,0);else if(H){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=r.createRenderbuffer(),Ti(E.__webglDepthbuffer[oe],L,!1);else{let Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[oe];r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Ti(E.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,le)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ri(L,E,H){let oe=i.get(L);E!==void 0&&Et(oe.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Ai(L)}function ri(L){let E=L.texture,H=i.get(L),oe=i.get(E);L.addEventListener("dispose",k),P(L);let Q=L.textures,le=L.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture()),oe.__version=E.version,a.memory.textures++),le){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let ee=0;ee<E.mipmaps.length;ee++)H.__webglFramebuffer[J][ee]=r.createFramebuffer()}else H.__webglFramebuffer[J]=r.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)H.__webglFramebuffer[J]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(pe)for(let J=0,ee=Q.length;J<ee;J++){let ve=i.get(Q[J]);ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture(),a.memory.textures++)}if(L.samples>0&&Me(L)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let ee=Q[J];H.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let ve=s.convert(ee.format,ee.colorSpace),F=s.convert(ee.type),Z=S(ee.internalFormat,ve,F,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),Y=mt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,Z,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,H.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Ti(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(le){t.bindTexture(r.TEXTURE_CUBE_MAP,oe.__webglTexture),at(r.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Et(H.__webglFramebuffer[J][ee],L,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Et(H.__webglFramebuffer[J],L,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(E)?_(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,ee=Q.length;J<ee;J++){let ve=Q[J],F=i.get(ve),Z=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Z,F.__webglTexture),at(Z,ve),Et(H.__webglFramebuffer,L,ve,r.COLOR_ATTACHMENT0+J,Z,0),y(ve)&&_(Z)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,oe.__webglTexture),at(J,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Et(H.__webglFramebuffer[ee],L,E,r.COLOR_ATTACHMENT0,J,ee);else Et(H.__webglFramebuffer,L,E,r.COLOR_ATTACHMENT0,J,0);y(E)?_(J):E.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ai(L)}function O(L){let E=L.textures;for(let H=0,oe=E.length;H<oe;H++){let Q=E[H];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let le=M(L),pe=i.get(Q).__webglTexture;t.bindTexture(le,pe),_(le),t.unbindTexture()}}}let ui=[];function Lt(L){if(L.samples>0){if(Me(L)===!1){let E=L.textures,H=L.width,oe=L.height,Q=r.COLOR_BUFFER_BIT,le=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=i.get(L),J=E.length>1;if(J)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pe.__webglColorRenderbuffer[ve]);let F=i.get(E[ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,H,oe,0,0,H,oe,Q,r.NEAREST),l===!0&&(ui.length=0,ui.push(r.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ui.push(le),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ui))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,pe.__webglColorRenderbuffer[ve]);let F=i.get(E[ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function mt(L){return Math.min(n.maxSamples,L.samples)}function Me(L){let E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function It(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ue(L,E){let H=L.colorSpace,oe=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Mi&&H!==ci&&(st.getTransfer(H)===vt?(oe!==li||Q!==Gt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",H)),E}function Re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=Ce,this.setTexture2D=te,this.setTexture2DArray=xe,this.setTexture3D=Fe,this.setTextureCube=ue,this.rebindTextures=Ri,this.setupRenderTarget=ri,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ai,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Me,this.dispose=q}function Jy(r,e){function t(i,n=ci){let s,a=st.getTransfer(n);if(i===Gt)return r.UNSIGNED_BYTE;if(i===bl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return r.BYTE;if(i===ou)return r.SHORT;if(i===kr)return r.UNSIGNED_SHORT;if(i===xl)return r.INT;if(i===pn)return r.UNSIGNED_INT;if(i===oi)return r.FLOAT;if(i===Hi)return r.HALF_FLOAT;if(i===hu)return r.ALPHA;if(i===uu)return r.RGB;if(i===li)return r.RGBA;if(i===$n)return r.DEPTH_COMPONENT;if(i===as)return r.DEPTH_STENCIL;if(i===Ln)return r.RED;if(i===yl)return r.RED_INTEGER;if(i===tn)return r.RG;if(i===_l)return r.RG_INTEGER;if(i===Ml)return r.RGBA_INTEGER;if(i===Va||i===Wa||i===qa||i===ja)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===wl||i===El||i===Tl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Xa||i===Il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Al||i===Rl)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pl)return s.COMPRESSED_R11_EAC;if(i===Ll)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Xa)return s.COMPRESSED_RG11_EAC;if(i===Il)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dl||i===Fl||i===Nl||i===Ul||i===kl||i===Ol||i===zl||i===Bl||i===Hl||i===Gl||i===Vl||i===Wl||i===ql||i===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Dl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xl||i===$l||i===Kl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xl)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Jl||i===$a||i===Zl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mt({vertexShader:Zy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends cn{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Nu,m={},b=t.getContextAttributes(),y=null,_=null,M=[],S=[],v=new _e,w=null,P=null,R=new Ht;R.viewport=new Qe;let D=new Ht;D.viewport=new Qe;let k=[R,D],z=new fl,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let te=M[V];return te===void 0&&(te=new Rr,M[V]=te),te.getTargetRaySpace()},this.getControllerGrip=function(V){let te=M[V];return te===void 0&&(te=new Rr,M[V]=te),te.getGripSpace()},this.getHand=function(V){let te=M[V];return te===void 0&&(te=new Rr,M[V]=te),te.getHandSpace()};function j(V){let te=S.indexOf(V.inputSource);if(te===-1)return;let xe=M[te];xe!==void 0&&(xe.update(V.inputSource,V.frame,c||a),xe.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",ne);for(let V=0;V<M.length;V++){let te=S[V];te!==null&&(S[V]=null,M[V].disconnect(te))}I=null,q=null,g.reset();for(let V in m)delete m[V];if(e.setRenderTarget(y),f=null,d=null,u=null,n=null,_=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",B),n.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Fe=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?as:$n,Fe=b.stencil?$s:pn);let Be={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Be),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Oi(d.textureWidth,d.textureHeight,{format:li,type:Gt,depthTexture:new Zn(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,xe),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Oi(f.framebufferWidth,f.framebufferHeight,{format:li,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),he.setContext(n),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(V){for(let te=0;te<V.removed.length;te++){let xe=V.removed[te],Fe=S.indexOf(xe);Fe>=0&&(S[Fe]=null,M[Fe].disconnect(xe))}for(let te=0;te<V.added.length;te++){let xe=V.added[te],Fe=S.indexOf(xe);if(Fe===-1){for(let Be=0;Be<M.length;Be++)if(Be>=S.length){S.push(xe),Fe=Be;break}else if(S[Be]===null){S[Be]=xe,Fe=Be;break}if(Fe===-1)break}let ue=M[Fe];ue&&ue.connect(xe)}}function K(V,te){te===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(te.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let te=V.near,xe=V.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),z.near=D.near=R.near=te,z.far=D.far=R.far=xe,(I!==z.near||q!==z.far)&&(n.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,q=z.far),z.layers.mask=V.layers.mask|6,R.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let Fe=V.parent,ue=z.cameras;K(z,Fe);for(let Be=0;Be<ue.length;Be++)K(ue[Be],Fe);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),ie(V,z,Fe)};function ie(V,te,xe){xe===null?V.matrix.copy(te.matrixWorld):(V.matrix.copy(xe.matrixWorld),V.matrix.invert(),V.matrix.multiply(te.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ds*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(V){return m[V]};let re=null;function Ce(V,te){if(h=te.getViewerPose(c||a),p=te,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Fe=!1;xe.length!==z.cameras.length&&(z.cameras.length=0,Fe=!0);for(let Te=0;Te<xe.length;Te++){let at=xe[Te],Je=null;if(f!==null)Je=f.getViewport(at);else{let wt=u.getViewSubImage(d,at);Je=wt.viewport,Te===0&&(e.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(_))}let Xe=k[Te];Xe===void 0&&(Xe=new Ht,Xe.layers.enable(Te),Xe.viewport=new Qe,k[Te]=Xe),Xe.matrix.fromArray(at.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(at.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Je.x,Je.y,Je.width,Je.height),Te===0&&(z.matrix.copy(Xe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Fe===!0&&z.cameras.push(Xe)}let ue=n.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Te=u.getDepthInformation(xe[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,n.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Te=0;Te<xe.length;Te++){let at=xe[Te].camera;if(at){let Je=m[at];Je||(Je=new Aa,m[at]=Je);let Xe=u.getCameraImage(at);Je.sourceTexture=Xe}}}}for(let xe=0;xe<M.length;xe++){let Fe=S[xe],ue=M[xe];Fe!==null&&ue!==void 0&&ue.update(Fe,te,c||a)}re&&re(V,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let he=new Gp;he.setAnimationLoop(Ce),this.setAnimationLoop=function(V){re=V},this.dispose=function(){}}},e_=new Pe,Zp=new Ke;Zp.set(-1,0,0,0,1,0,0,0,1);function t_(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Su(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,b,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function i_(r,e,t,i){let n={},s={};function a(b,y){let _=y.program;i.uniformBlockBinding(b,_,n[b.id])}function o(b,y){let _=n[b.id];_===void 0&&(p(b),_=l(b),n[b.id]=_,b.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(b,M);let S=e.render.frame;s[b.id]!==S&&(c(b),s[b.id]=S)}function l(b){let y=r.createBuffer(),_=b.__size,M=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,M),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function c(b){let y=n[b.id],_=b.uniforms,M=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,v=_.length;S<v;S++){let w=_[S];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],S,P,M);else h(w,S,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(b,y,_,M){if(d(b,y,_,M)===!0){let S=b.__offset,v=b.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){let R=v[P],D=x(R,!0);u(R,b.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,b.__data)}}function u(b,y,_){typeof b=="number"||typeof b=="boolean"?y[_]=b:b.isMatrix3?(y[_]=b.elements[0],y[_+1]=b.elements[1],y[_+2]=b.elements[2],y[_+3]=0,y[_+4]=b.elements[3],y[_+5]=b.elements[4],y[_+6]=b.elements[5],y[_+7]=0,y[_+8]=b.elements[6],y[_+9]=b.elements[7],y[_+10]=b.elements[8],y[_+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-_),_):b.toArray(y,_)}function d(b,y,_,M){let S=b.value,v=y+"_"+_;if(Array.isArray(S)){M[v]===void 0&&(M[v]=[]);let w=M[v],P=!1;for(let R=0;R<S.length;R++)f(S[R],w,R)===!0&&(P=!0);return P}return f(S,M,v)}function f(b,y,_){if(y[_]===void 0)return typeof b=="number"||typeof b=="boolean"?y[_]=b:ArrayBuffer.isView(b)?y[_]=b.slice():y[_]=b.clone(),!0;{let M=y[_];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return y[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function p(b){let y=b.uniforms,_=0,M=16;for(let v=0,w=y.length;v<w;v++){let P=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,D=P.length;R<D;R++){let k=P[R],z=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(y[v])||Array.isArray(k.value),q=_;for(let B=0,ne=z.length;B<ne;B++){let K=z[B],ie=x(K,I),re=_%M,Ce=re%ie.boundary,he=re+Ce;_+=Ce,he!==0&&M-he<ie.storage&&(_+=M-he),B===0&&(q=_),_+=ie.storage}let j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((_-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let S=_%M;return S>0&&(_+=M-S),b.__size=_,b.__cache={},this}function x(b,y){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let y=b.target;y.removeEventListener("dispose",g),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function m(){for(let b in n)r.deleteBuffer(n[b]);n={},s={}}return{bind:a,update:o,dispose:m}}var n_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function s_(){return Dn===null&&(Dn=new ai(n_,16,16,tn,Hi),Dn.name="DFG_LUT",Dn.minFilter=ft,Dn.magFilter=ft,Dn.wrapS=Ki,Dn.wrapT=Ki,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var rc=class{constructor(e={}){let{canvas:t=fp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gt}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Ml,_l,yl]),m=new Set([Gt,pn,kr,$s,bl,vl]),b=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,v=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,k=null,z=null,I=null,q=null;this._outputColorSpace=bt;let j=0,B=0,ne=null,K=-1,ie=null,re=new Qe,Ce=new Qe,he=null,V=new He(0),te=0,xe=t.width,Fe=t.height,ue=1,Be=null,Pt=null,Te=new Qe(0,0,xe,Fe),at=new Qe(0,0,xe,Fe),Je=!1,Xe=new Pi,wt=new el,zt=!1,hi=!1,Et=new Pe,Ti=new C,be=new Qe,Ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ri=!1;function ri(){return ne===null?ue:1}let O=i;function ui(T,U){return t.getContext(T,U)}let Lt,mt,Me,It,Ue,Re,L,E,H,oe,Q,le,pe,J,ee,ve,F,Z,Y,de,se,ye,Le;try{let T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){let U="webgl2";if(O=ui(U,T),O===null)throw ui(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(T){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),We("WebGLRenderer: "+T.message),T}function et(){Lt=new mv(O),Lt.init(),se=new Jy(O,Lt),mt=new sv(O,Lt,e,se),Me=new Ky(O,Lt),mt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),z=O.createFramebuffer(),I=O.createFramebuffer(),q=O.createFramebuffer(),It=new bv(O),Ue=new Ny,Re=new Yy(O,Lt,Me,Ue,mt,se,It),L=new pv(R),E=new y0(O),ye=new iv(O,E),H=new gv(O,E,It,ye),oe=new yv(O,H,E,ye,It),Z=new vv(O,mt,Re),ee=new rv(Ue),Q=new Fy(R,L,Lt,mt,ye,ee),le=new t_(R,Ue),pe=new ky,J=new Vy(Lt),F=new tv(R,L,Me,oe,p,l),ve=new $y(R,oe,mt),Le=new i_(O,It,mt,Me),Y=new nv(O,Lt,It),de=new xv(O,Lt,It),It.programs=Q.programs,R.capabilities=mt,R.extensions=Lt,R.properties=Ue,R.renderLists=pe,R.shadowMap=ve,R.state=Me,R.info=It}x!==Gt&&(P=new Mv(x,t.width,t.height,o,n,s));let ce=new Uu(R,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(T){T!==void 0&&(ue=T,this.setSize(xe,Fe,!1))},this.getSize=function(T){return T.set(xe,Fe)},this.setSize=function(T,U,$=!0){if(ce.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=T,Fe=U,t.width=Math.floor(T*ue),t.height=Math.floor(U*ue),$===!0&&(t.style.width=T+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(xe*ue,Fe*ue).floor()},this.setDrawingBufferSize=function(T,U,$){xe=T,Fe=U,ue=$,t.width=Math.floor(T*$),t.height=Math.floor(U*$),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===Gt){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(re)},this.getViewport=function(T){return T.copy(Te)},this.setViewport=function(T,U,$,G){T.isVector4?Te.set(T.x,T.y,T.z,T.w):Te.set(T,U,$,G),Me.viewport(re.copy(Te).multiplyScalar(ri()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,U,$,G){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,U,$,G),Me.scissor(Ce.copy(at).multiplyScalar(ri()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){Me.setScissorTest(Je=T)},this.setOpaqueSort=function(T){Be=T},this.setTransparentSort=function(T){Pt=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let G=0;if(T){let W=!1;if(ne!==null){let me=ne.texture.format;W=g.has(me)}if(W){let me=ne.texture.type,Ie=m.has(me),ge=F.getClearColor(),we=F.getClearAlpha(),De=ge.r,je=ge.g,nt=ge.b;Ie?(b[0]=De,b[1]=je,b[2]=nt,b[3]=we,O.clearBufferuiv(O.COLOR,0,b)):(y[0]=De,y[1]=je,y[2]=nt,y[3]=we,O.clearBufferiv(O.COLOR,0,y))}else G|=O.COLOR_BUFFER_BIT}U&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),pe.dispose(),J.dispose(),Re.dispose(),Ue.dispose(),L.dispose(),oe.dispose(),H.dispose(),ye.dispose(),Le.dispose(),Q.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Jr),ce.removeEventListener("sessionend",kn),Ci.stop()};function Oe(T){T.preventDefault(),ba("WebGLRenderer: Context Lost."),D=!0}function ze(){ba("WebGLRenderer: Context Restored."),D=!1;let T=It.autoReset,U=ve.enabled,$=ve.autoUpdate,G=ve.needsUpdate,W=ve.type;et(),It.autoReset=T,ve.enabled=U,ve.autoUpdate=$,ve.needsUpdate=G,ve.type=W}function Se(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let U=T.target;U.removeEventListener("dispose",dt),Bt(U)}function Bt(T){ti(T),Ue.remove(T)}function ti(T){let U=Ue.get(T).programs;U!==void 0&&(U.forEach(function($){Q.releaseProgram($)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,G,W,me){U===null&&(U=Ai);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,ge=fo(T,U,$,G,W);Me.setMaterial(G,Ie);let we=$.index,De=1;if(G.wireframe===!0){if(we=H.getWireframeAttribute($),we===void 0)return;De=2}let je=$.drawRange,nt=$.attributes.position,A=je.start*De,N=(je.start+je.count)*De;me!==null&&(A=Math.max(A,me.start*De),N=Math.min(N,(me.start+me.count)*De)),we!==null?(A=Math.max(A,0),N=Math.min(N,we.count)):nt!=null&&(A=Math.max(A,0),N=Math.min(N,nt.count));let X=N-A;if(X<0||X===1/0)return;ye.setup(W,G,ge,$,we);let ae,Ee=Y;if(we!==null&&(ae=E.get(we),Ee=de,Ee.setIndex(ae)),W.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*ri()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(W.isLine){let $e=G.linewidth;$e===void 0&&($e=1),Me.setLineWidth($e*ri()),W.isLineSegments?Ee.setMode(O.LINES):W.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else W.isPoints?Ee.setMode(O.POINTS):W.isSprite&&Ee.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let $e=W._multiDrawStarts,fe=W._multiDrawCounts,pt=W._multiDrawCount,Ye=we?E.get(we).bytesPerElement:1,$t=Ue.get(G).currentProgram.getUniforms();for(let ut=0;ut<pt;ut++)$t.setValue(O,"_gl_DrawID",ut),Ee.render($e[ut]/Ye,fe[ut])}else if(W.isInstancedMesh)Ee.renderInstances(A,X,W.count);else if($.isInstancedBufferGeometry){let $e=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,fe=Math.min($.instanceCount,$e);Ee.renderInstances(A,X,fe)}else Ee.render(A,X)};function uo(T,U,$,G){k!==null&&T.isNodeMaterial&&k.setObject(G,T),zt===!0&&ee.setState(T,$,!1),T.transparent===!0&&T.side===Ut&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,Xi(T,U,G),T.side=Pn,T.needsUpdate=!0,Xi(T,U,G),T.side=Ut):Xi(T,U,G)}this.compile=function(T,U,$=null){$===null&&($=T),k!==null&&k.renderStart(T,U,$),S=J.get($),S.init(U),w.push(S),$.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),hi=this.localClippingEnabled,zt=ee.init(this.clippingPlanes,hi),zt===!0&&ee.setGlobalState(this.clippingPlanes,U),k!==null&&ve.render(S.state.shadowsArray,$,U);let G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Ie=0;Ie<me.length;Ie++){let ge=me[Ie];uo(ge,$,U,W),G.add(ge)}else uo(me,$,U,W),G.add(me)}),S=w.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(T,U,$=null){let G=this.compile(T,U,$);return new Promise(W=>{function me(){if(G.forEach(function(Ie){let we=Ue.get(Ie).currentProgram;(we===void 0||we.isReady())&&G.delete(Ie)}),G.size===0){W(T);return}setTimeout(me,10)}Lt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ii=null;function Es(T){ii&&ii(T)}function Jr(){Ci.stop()}function kn(){Ci.start()}let Ci=new Gp;Ci.setAnimationLoop(Es),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(T){ii=T,ce.setAnimationLoop(T),T===null?Ci.stop():Ci.start()},ce.addEventListener("sessionstart",Jr),ce.addEventListener("sessionend",kn),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(T,U);let $=ce.enabled===!0&&ce.isPresenting===!0,G=P!==null&&(ne===null||$)&&P.begin(R,ne);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,ne),S=J.get(T,w.length),S.init(U),S.state.textureUnits=Re.getTextureUnits(),w.push(S),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?wt.setFromArrayCamera(U):Xe.setFromProjectionMatrix(Et,Yi,U.reversedDepth),hi=this.localClippingEnabled,zt=ee.init(this.clippingPlanes,hi),M=pe.get(T,v.length),M.init(),v.push(M),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Zr(Ie,U,-1/0,R.sortObjects)}Zr(T,U,0,R.sortObjects),M.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(Be,Pt),Ri=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ri&&F.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),zt===!0&&ee.beginShadows();let W=S.state.shadowsArray;if(ve.render(W,T,U),zt===!0&&ee.endShadows(),(G&&P.hasRenderPass())===!1){let Ie=M.opaque,ge=M.transmissive;if(S.setupLights(),U.isArrayCamera){let we=U.cameras;if(ge.length>0)for(let De=0,je=we.length;De<je;De++){let nt=we[De];hs(Ie,ge,T,nt)}Ri&&F.render(T);for(let De=0,je=we.length;De<je;De++){let nt=we[De];Qr(M,T,nt,nt.viewport)}}else ge.length>0&&hs(Ie,ge,T,U),Ri&&F.render(T),Qr(M,T,U)}ne!==null&&B===0&&(Re.updateMultisampleRenderTarget(ne),Re.updateRenderTargetMipmap(ne)),G&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),ye.resetDefaultState(),K=-1,ie=null,w.pop(),w.length>0?(S=w[w.length-1],Re.setTextureUnits(S.state.textureUnits),zt===!0&&ee.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,k!==null&&k.renderEnd()};function Zr(T,U,$,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ie=U.isArrayCamera?wt:Xe;if(!T.frustumCulled||T.intersectsFrustum(Ie)){G&&be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);let ge=oe.update(T),we=T.material;we.visible&&M.push(T,ge,we,$,be.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ie=U.isArrayCamera?wt:Xe;if(!T.frustumCulled||T.intersectsFrustum(Ie)){let ge=oe.update(T),we=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),be.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),be.copy(ge.boundingSphere.center)),be.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(we)){let De=ge.groups;for(let je=0,nt=De.length;je<nt;je++){let A=De[je],N=we[A.materialIndex];N&&N.visible&&M.push(T,ge,N,$,be.z,A,U)}}else we.visible&&M.push(T,ge,we,$,be.z,null,U)}}}let me=T.children;for(let Ie=0,ge=me.length;Ie<ge;Ie++)Zr(me[Ie],U,$,G)}function Qr(T,U,$,G){let{opaque:W,transmissive:me,transparent:Ie}=T;S.setupLightsView($),zt===!0&&ee.setGlobalState(R.clippingPlanes,$),G&&Me.viewport(re.copy(G)),W.length>0&&Fi(W,U,$),me.length>0&&Fi(me,U,$),Ie.length>0&&Fi(Ie,U,$),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function hs(T,U,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let A=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Oi(1,1,{generateMipmaps:!0,type:A?Hi:Gt,minFilter:Ct,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let me=S.state.transmissionRenderTarget[G.id],Ie=G.viewport||re;me.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),we=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(V),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),Ri&&F.render($);let je=R.toneMapping;R.toneMapping=en;let nt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),zt===!0&&ee.setGlobalState(R.clippingPlanes,G),Fi(T,$,G),Re.updateMultisampleRenderTarget(me),Re.updateRenderTargetMipmap(me),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let A=!1;for(let N=0,X=U.length;N<X;N++){let ae=U[N],{object:Ee,geometry:$e,material:fe,group:pt}=ae;if(fe.side===Ut&&Ee.layers.test(G.layers)){let Ye=fe.side;fe.side=Yt,fe.needsUpdate=!0,Ni(Ee,$,G,$e,fe,pt),fe.side=Ye,fe.needsUpdate=!0,A=!0}}A===!0&&(Re.updateMultisampleRenderTarget(me),Re.updateRenderTargetMipmap(me))}R.setRenderTarget(ge,we,De),R.setClearColor(V,te),nt!==void 0&&(G.viewport=nt),R.toneMapping=je}function Fi(T,U,$){let G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,me=T.length;W<me;W++){let Ie=T[W],{object:ge,geometry:we,group:De}=Ie,je=Ie.material;je.allowOverride===!0&&G!==null&&(je=G),ge.layers.test($.layers)&&Ni(ge,U,$,we,je,De)}}function Ni(T,U,$,G,W,me){k!==null&&W.isNodeMaterial&&k.setObject(T,W),T.onBeforeRender(R,U,$,G,W,me),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,U,$,G,T,me),W.transparent===!0&&W.side===Ut&&W.forceSinglePass===!1?(W.side=Yt,W.needsUpdate=!0,R.renderBufferDirect($,U,G,W,T,me),W.side=Pn,W.needsUpdate=!0,R.renderBufferDirect($,U,G,W,T,me),W.side=Ut):R.renderBufferDirect($,U,G,W,T,me),T.onAfterRender(R,U,$,G,W,me)}function ji(T){let U=0;for(let $ of T)$.texture!==null&&U++;return U}function Xi(T,U,$){U.isScene!==!0&&(U=Ai);let G=Ue.get(T),W=S.state.lights,me=S.state.shadowsArray,Ie=W.state.version,ge=Q.getParameters(T,W.state,me,U,$,S.state.lightProbeGridArray),we=Q.getProgramCacheKey(ge),De=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=L.get(T.envMap||G.environment,je),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",dt),De=new Map,G.programs=De,G.programVariants=new Map);let nt=De.get(we);if(nt!==void 0){if(G.currentProgram===nt&&G.lightsStateVersion===Ie)return ia(T,ge),nt}else ge.uniforms=Q.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,$,ge),T.onBeforeCompile(ge,R),nt=Q.acquireProgram(ge,we),De.set(we,nt),G.uniforms=ge.uniforms;let A=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(A.clippingPlanes=ee.uniform),ia(T,ge),G.needsLights=vi(T),G.lightsStateVersion=Ie,G.needsLights&&(A.ambientLightColor.value=W.state.ambient,A.lightProbe.value=W.state.probe,A.sunLights.value=W.state.sun,A.sunLightShadows.value=W.state.sunShadow,A.directionalLights.value=W.state.directional,A.directionalLightShadows.value=W.state.directionalShadow,A.spotLights.value=W.state.spot,A.spotLightShadows.value=W.state.spotShadow,A.rectAreaLights.value=W.state.rectArea,A.ltc_1.value=W.state.rectAreaLTC1,A.ltc_2.value=W.state.rectAreaLTC2,A.pointLights.value=W.state.point,A.pointLightShadows.value=W.state.pointShadow,A.hemisphereLights.value=W.state.hemi,A.sunShadowMatrix.value=W.state.sunShadowMatrix,A.sunShadowCascade.value=W.state.sunShadowCascade,A.directionalShadowMatrix.value=W.state.directionalShadowMatrix,A.spotLightMatrix.value=W.state.spotLightMatrix,A.spotLightMap.value=W.state.spotLightMap,A.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=ji(S.state.lightProbeGridArray),G.currentProgram=nt,G.uniformsList=null,nt}function ea(T,U,$,G,W){let me=Ue.get(T),Ie=me.currentProgram.id+","+G+","+W,ge=me.programVariants.get(Ie);return ge===void 0?(ge=Xi(T,U,$),me.programVariants.set(Ie,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=W),ge}function ta(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function ia(T,U){let $=Ue.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function fo(T,U,$,G,W){U.isScene!==!0&&(U=Ai),Re.resetTextureUnits();let me=U.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,ge=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:st.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=L.get(G.envMap||Ie,we),je=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,nt=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),A=!!$.morphAttributes.position,N=!!$.morphAttributes.normal,X=!!$.morphAttributes.color,ae=en;G.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ae=R.toneMapping);let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,$e=Ee!==void 0?Ee.length:0,fe=Ue.get(G),pt=S.state.lights;if(zt===!0&&(hi===!0||T!==ie)){let xt=T===ie&&G.id===K;ee.setState(G,T,xt)}let Ye=!1,$t=!1;G.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==pt.state.version||W.isBatchedMesh&&fe.batching===!1||!W.isBatchedMesh&&fe.batching===!0||W.isBatchedMesh&&fe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&fe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&fe.instancing===!1||!W.isInstancedMesh&&fe.instancing===!0||W.isSkinnedMesh&&fe.skinning===!1||!W.isSkinnedMesh&&fe.skinning===!0||W.isInstancedMesh&&fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&fe.instancingMorph===!1&&W.morphTexture!==null||fe.envMap!==De||G.fog===!0&&fe.fog!==me||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ee.numPlanes||fe.numIntersection!==ee.numIntersection)||fe.vertexAlphas!==je||fe.vertexTangents!==nt||fe.morphTargets!==A||fe.morphNormals!==N||fe.morphColors!==X||fe.morphTargetsCount!==$e||fe.numLightProbeGrids!==ji(S.state.lightProbeGridArray)?Ye=!0:(fe.outputColorSpace!==ge||fe.toneMapping!==ae)&&($t=!0):(Ye=!0,fe.__version=G.version);let ut=fe.currentProgram;(Ye===!0||$t===!0)&&(ut=$t===!0?ea(G,U,W,ge,ae):Xi(G,U,W),k&&G.isNodeMaterial&&k.onUpdateProgram(G,ut,fe));let di=!1,ot=!1,Wt=!1,Ze=ut.getUniforms(),_t=fe.uniforms;if(Me.useProgram(ut.program)&&(di=!0,ot=!0,Wt=!0),G.id!==K&&(K=G.id,ot=!0),di||ie!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ze.setValue(O,"projectionMatrix",T.projectionMatrix),Ze.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ft=Ze.map.cameraPosition;Ft!==void 0&&Ft.setValue(O,Ti.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&Ze.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ze.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),ie!==T&&(ie=T,ot=!0,Wt=!0)}if(fe.needsLights&&(pt.state.sunShadowMap.length>0&&Ze.setValue(O,"sunShadowMap",pt.state.sunShadowMap,Re),pt.state.directionalShadowMap.length>0&&Ze.setValue(O,"directionalShadowMap",pt.state.directionalShadowMap,Re),pt.state.spotShadowMap.length>0&&Ze.setValue(O,"spotShadowMap",pt.state.spotShadowMap,Re),pt.state.pointShadowMap.length>0&&Ze.setValue(O,"pointShadowMap",pt.state.pointShadowMap,Re)),W.isSkinnedMesh){Ze.setOptional(O,W,"bindMatrix"),Ze.setOptional(O,W,"bindMatrixInverse");let xt=W.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),Ze.setValue(O,"boneTexture",xt.boneTexture,Re))}W.isBatchedMesh&&(Ze.setOptional(O,W,"batchingTexture"),Ze.setValue(O,"batchingTexture",W._matricesTexture,Re),Ze.setOptional(O,W,"batchingIdTexture"),Ze.setValue(O,"batchingIdTexture",W._indirectTexture,Re),Ze.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Ze.setValue(O,"batchingColorTexture",W._colorsTexture,Re));let jt=$.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&Z.update(W,$,ut),(ot||fe.receiveShadow!==W.receiveShadow)&&(fe.receiveShadow=W.receiveShadow,Ze.setValue(O,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(_t.envMapIntensity.value=U.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=s_()),ot){if(Ze.setValue(O,"toneMappingExposure",R.toneMappingExposure),fe.needsLights&&Dt(_t,Wt),me&&G.fog===!0&&le.refreshFogUniforms(_t,me),le.refreshMaterialUniforms(_t,G,ue,Fe,S.state.transmissionRenderTarget[T.id]),fe.needsLights&&fe.numLightProbeGrids>0){let xt=_,Ft=0;for(let fi of S.state.lightProbeGridArray)fi.texture!==null&&(xt.textures[Ft]=fi.texture,xt.min[Ft]=fi.boundingBox.min,xt.max[Ft]=fi.boundingBox.max,xt.resolution[Ft]=fi.resolution,Ft++);for(let fi in xt)xt[fi].length=Ft;_t.probesSH.value=xt.textures,_t.probesMin.value=xt.min,_t.probesMax.value=xt.max,_t.probesResolution.value=xt.resolution}Br.upload(O,ta(fe),_t,Re)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Br.upload(O,ta(fe),_t,Re),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ze.setValue(O,"center",W.center),Ze.setValue(O,"modelViewMatrix",W.modelViewMatrix),Ze.setValue(O,"normalMatrix",W.normalMatrix),Ze.setValue(O,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let xt=G.uniformsGroups;for(let Ft=0,fi=xt.length;Ft<fi;Ft++){let nr=xt[Ft];Le.update(nr,ut),Le.bind(nr,ut)}}return ut}function Dt(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function vi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(T,U,$){let G=Ue.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=U,Ue.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let $=Ue.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){ne=T,j=U,B=$;let G=null,W=!1,me=!1;if(T){let ge=Ue.get(T);if(ge.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),re.copy(T.viewport),Ce.copy(T.scissor),he=T.scissorTest,Me.viewport(re),Me.scissor(Ce),Me.setScissorTest(he),K=-1;return}else if(ge.__webglFramebuffer===void 0)Re.setupRenderTarget(T);else if(ge.__hasExternalTextures)Re.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let je=T.depthTexture;if(ge.__boundDepthTexture!==je){if(je!==null&&Ue.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(me=!0);let De=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[U])?G=De[U][$]:G=De[U],W=!0):T.samples>0&&Re.useMultisampledRTT(T)===!1?G=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[$]:G=De,re.copy(T.viewport),Ce.copy(T.scissor),he=T.scissorTest}else re.copy(Te).multiplyScalar(ue).floor(),Ce.copy(at).multiplyScalar(ue).floor(),he=Je;if($!==0&&(G=z),Me.bindFramebuffer(O.FRAMEBUFFER,G)&&Me.drawBuffers(T,G),Me.viewport(re),Me.scissor(Ce),Me.setScissorTest(he),W){let ge=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,$)}else if(me){let ge=U;for(let we=0;we<T.textures.length;we++){let De=Ue.get(T.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,De.__webglTexture,$,ge)}}else if(T!==null&&$!==0){let ge=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,$)}K=-1};function On(T){let U=Ue.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=mt.textureFormatReadable(T.format),U.__typeReadable=mt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,G,W,me,Ie,ge=0){if(!(T&&T.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){Me.bindFramebuffer(O.FRAMEBUFFER,we);try{let De=T.textures[ge],je=De.format,nt=De.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let A=On(De);if(A.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(A.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&$>=0&&$<=T.height-W&&O.readPixels(U,$,G,W,se.convert(je),se.convert(nt),me)}finally{let De=ne!==null?Ue.get(ne).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,G,W,me,Ie,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=T.width-G&&$>=0&&$<=T.height-W){Me.bindFramebuffer(O.FRAMEBUFFER,we);let De=T.textures[ge],je=De.format,nt=De.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let A=On(De);if(A.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(A.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let N=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,N),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),O.readPixels(U,$,G,W,se.convert(je),se.convert(nt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let X=ne!==null?Ue.get(ne).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,X);let ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mp(O,ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,N),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(N),O.deleteSync(ae),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){let G=Math.pow(2,-$),W=Math.floor(T.image.width*G),me=Math.floor(T.image.height*G),Ie=U!==null?U.x:0,ge=U!==null?U.y:0;Re.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Ie,ge,W,me),Me.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,G=null,W=0,me=0){let Ie,ge,we,De,je,nt,A,N,X,ae=T.isCompressedTexture?T.mipmaps[me]:T.image;if($!==null)Ie=$.max.x-$.min.x,ge=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,je=$.min.y,nt=$.isBox3?$.min.z:0;else{let Ze=Math.pow(2,-W);Ie=Math.floor(ae.width*Ze),ge=Math.floor(ae.height*Ze),T.isDataArrayTexture?we=ae.depth:T.isData3DTexture?we=Math.floor(ae.depth*Ze):we=1,De=0,je=0,nt=0}G!==null?(A=G.x,N=G.y,X=G.z):(A=0,N=0,X=0);let Ee=se.convert(U.format),$e=se.convert(U.type),fe;U.isData3DTexture?(Re.setTexture3D(U,0),fe=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Re.setTexture2DArray(U,0),fe=O.TEXTURE_2D_ARRAY):(Re.setTexture2D(U,0),fe=O.TEXTURE_2D),Me.activeTexture(O.TEXTURE0),Me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let pt=Me.getParameter(O.UNPACK_ROW_LENGTH),Ye=Me.getParameter(O.UNPACK_IMAGE_HEIGHT),$t=Me.getParameter(O.UNPACK_SKIP_PIXELS),ut=Me.getParameter(O.UNPACK_SKIP_ROWS),di=Me.getParameter(O.UNPACK_SKIP_IMAGES);Me.pixelStorei(O.UNPACK_ROW_LENGTH,ae.width),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae.height),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,De),Me.pixelStorei(O.UNPACK_SKIP_ROWS,je),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,nt);let ot=T.isDataArrayTexture||T.isData3DTexture,Wt=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Ze=Ue.get(T),_t=Ue.get(U),jt=Ue.get(Ze.__renderTarget),xt=Ue.get(_t.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,jt.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ft=0;Ft<we;Ft++)ot&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,W,nt+Ft),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,me,X+Ft)),O.blitFramebuffer(De,je,De+Ie,je+ge,A,N,A+Ie,N+ge,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ue.has(T)){let Ze=Ue.get(T),_t=Ue.get(U);Me.bindFramebuffer(O.READ_FRAMEBUFFER,I),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let jt=0;jt<we;jt++)ot?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,W,nt+jt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,W),Wt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,me,X+jt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,me),W!==0?O.blitFramebuffer(De,je,De+Ie,je+ge,A,N,A+Ie,N+ge,O.COLOR_BUFFER_BIT,O.NEAREST):Wt?O.copyTexSubImage3D(fe,me,A,N,X+jt,De,je,Ie,ge):O.copyTexSubImage2D(fe,me,A,N,De,je,Ie,ge);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Wt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(fe,me,A,N,X,Ie,ge,we,Ee,$e,ae.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(fe,me,A,N,X,Ie,ge,we,Ee,ae.data):O.texSubImage3D(fe,me,A,N,X,Ie,ge,we,Ee,$e,ae):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,A,N,Ie,ge,Ee,$e,ae.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,A,N,ae.width,ae.height,Ee,ae.data):O.texSubImage2D(O.TEXTURE_2D,me,A,N,Ie,ge,Ee,$e,ae);Me.pixelStorei(O.UNPACK_ROW_LENGTH,pt),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ye),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,$t),Me.pixelStorei(O.UNPACK_SKIP_ROWS,ut),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,di),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(fe),Me.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Re.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Re.setTextureCube(T,0):T.isData3DTexture?Re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Re.setTexture2DArray(T,0):Re.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){j=0,B=0,ne=null,Me.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function r_(r){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(r);let e=atob(r),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}var lc=class r{constructor(e,t){this.manifest=e,this.base=t,this.embedded=t===null,this.sceneName=t?t.replace(/^\.\/|\/$/g,""):"embedded",this.loaded=0,this.onProgress=null}static async create(){let e=document.getElementById("asset:manifest");if(e)return new r(JSON.parse(e.textContent),null);{let t=new URLSearchParams(location.search).get("scene"),n=t?{stub:"scene-stub",real:"scene"}[t]||t:"scene";for(let s=0;s<2&&/^[a-z0-9-]+$/.test(n);s++){let a=await fetch(`./${n}/manifest.json`,{cache:"no-cache"});if(!a.ok)break;let o=await a.json();if(!o.alias)return new r(o,`./${n}/`);n=o.alias}}throw new Error("No scene found. Run web/tools/make_stub_scene.py or scripts/30_pack_scene.py.")}has(e){return!!(e&&this.manifest.assets&&this.manifest.assets[e])}async bytes(e){let t=this.manifest.assets[e];if(!t)throw new Error(`unknown asset ${e}`);if(this.embedded){let i=document.getElementById("asset:"+e);if(!i)throw new Error(`asset ${e} is not embedded`);let n=r_(i.textContent.trim());return this.loaded+=n.length,this.onProgress&&this.onProgress(this.loaded),n}{let i=await fetch(this.base+t.url);if(!i.ok)throw new Error(`asset ${e}: HTTP ${i.status}`);if(!i.body){let c=new Uint8Array(await i.arrayBuffer());return this.loaded+=c.length,this.onProgress&&this.onProgress(this.loaded),c}let n=i.body.getReader(),s=[],a=0;for(;;){let{done:c,value:h}=await n.read();if(c)break;s.push(h),a+=h.length,this.loaded+=h.length,this.onProgress&&this.onProgress(this.loaded)}let o=new Uint8Array(a),l=0;for(let c of s)o.set(c,l),l+=c.length;return o}throw new Error(`asset ${e} unavailable`)}async arrayBuffer(e){let t=await this.bytes(e);return t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}async imageBitmap(e,t){let i=this.manifest.assets[e],n=new Blob([await this.bytes(e)],{type:i.mime||"image/webp"});return createImageBitmap(n,t)}async json(e){return JSON.parse(new TextDecoder().decode(await this.bytes(e)))}};async function Ms(r){let e=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Js(r,e,t,i,n){let s=new Uint16Array(await Ms(r));if(s.length!==e*t)throw new Error(`raster size mismatch: ${s.length} != ${e}x${t}`);for(let o=e;o<s.length;o++)s[o]+=s[o-e];let a=new Float32Array(s.length);for(let o=0;o<s.length;o++)a[o]=s[o]*i+n;return a}function cc(r){let t=new OffscreenCanvas(r.width,r.height).getContext("2d",{willReadFrequently:!0});return t.drawImage(r,0,0),t.getImageData(0,0,r.width,r.height)}function bi(r,e){return{x0:r[0]-e.e,z0:-(r[3]-e.n),w:r[2]-r[0],h:r[3]-r[1]}}var Qt=Math.PI/180;function hc(r,e,t){let i=r/864e5+24405875e-1-2451545,n=(357.529+.98560028*i)*Qt,a=(280.459+.98564736*i+1.915*Math.sin(n)+.02*Math.sin(2*n))*Qt,o=(23.439-36e-8*i)*Qt,l=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),u=((18.697374558+24.06570982441908*i)*15+t)*Qt-l,d=e*Qt,f=Math.asin(Math.sin(d)*Math.sin(c)+Math.cos(d)*Math.cos(c)*Math.cos(u));return{azimuth:(Math.atan2(-Math.sin(u),Math.tan(c)*Math.cos(d)-Math.sin(d)*Math.cos(u))+2*Math.PI)%(2*Math.PI),elevation:f}}function ku(r,e){let t=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),i=Object.fromEntries(t.formatToParts(new Date(r)).map(n=>[n.type,+n.value]));return Math.round((Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second)-r)/6e4)}function Qp(r,e,t,i,n){let s=Date.UTC(r,e-1,t,0,i),a=s-ku(s,n)*6e4;return a=s-ku(a,n)*6e4,a}function uc(r,e){let t=new Date(r+ku(r,e)*6e4);return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),minutes:t.getUTCHours()*60+t.getUTCMinutes()}}function dc(r,e,t=0){let i=r-t*Qt,n=Math.cos(e);return[Math.sin(i)*n,Math.sin(e),-Math.cos(i)*n]}function em(r,e,t){let i=r/864e5+24405875e-1-2451545,n=(218.316+13.176396*i)*Qt,s=(134.963+13.064993*i)*Qt,a=(93.272+13.22935*i)*Qt,o=n+6.289*Qt*Math.sin(s),l=5.128*Qt*Math.sin(a),c=23.4397*Qt,h=Math.atan2(Math.sin(o)*Math.cos(c)-Math.tan(l)*Math.sin(c),Math.cos(o)),u=Math.asin(Math.sin(l)*Math.cos(c)+Math.cos(l)*Math.sin(c)*Math.sin(o)),d=(280.16+360.9856235*i)*Qt+t*Qt-h,f=e*Qt,p=Math.asin(Math.sin(f)*Math.sin(u)+Math.cos(f)*Math.cos(u)*Math.cos(d)),x=Math.atan2(-Math.sin(d),Math.tan(u)*Math.cos(f)-Math.sin(f)*Math.cos(d)),g=(357.529+.98560028*i)*Qt,m=(280.459+.98564736*i)*Qt+1.915*Qt*Math.sin(g)+.02*Qt*Math.sin(2*g),b=Math.acos(Math.cos(l)*Math.cos(o-m));return{azimuth:(x+2*Math.PI)%(2*Math.PI),elevation:p,fraction:(1-Math.cos(b))/2,waxing:Math.sin(o-m)>0}}var Gr=class{constructor(e,t,i,n){this.w=t,this.h=i,this.x0=n.x0,this.z0=n.z0,this.cell=n.w/t,this.x1=n.x0+n.w,this.z1=n.z0+n.h,this.mips=[{data:e,w:t,h:i}];let s=this.mips[0];for(;s.w>1||s.h>1;){let d=Math.max(1,s.w>>1),f=Math.max(1,s.h>>1),p=new Float32Array(d*f),x=s.data,g=s.w,m=s.h;for(let b=0;b<f;b++){let y=Math.min(b*2,m-1)*g,_=Math.min(b*2+1,m-1)*g;for(let M=0;M<d;M++){let S=Math.min(M*2,g-1),v=Math.min(M*2+1,g-1);p[b*d+M]=.25*(x[y+S]+x[y+v]+x[_+S]+x[_+v])}}s={data:p,w:d,h:f},this.mips.push(s)}let a=this.bw=Math.ceil(t/128),o=this.bh=Math.ceil(i/128),l=this.bmin=new Float32Array(a*o).fill(1/0),c=this.bmax=new Float32Array(a*o).fill(-1/0),h=1/0,u=-1/0;for(let d=0;d<i;d++){let f=(d/128|0)*a,p=d*t;for(let x=0;x<t;x++){let g=e[p+x],m=f+(x/128|0);g<l[m]&&(l[m]=g),g>c[m]&&(c[m]=g)}}for(let d=0;d<l.length;d++)l[d]<h&&(h=l[d]),c[d]>u&&(u=c[d]);this.min=h,this.max=u}range(e,t,i,n){let s=1/0,a=-1/0,o=Math.max(0,e/128|0),l=Math.min(this.bw-1,i/128|0),c=Math.max(0,t/128|0),h=Math.min(this.bh-1,n/128|0);for(let u=c;u<=h;u++)for(let d=o;d<=l;d++){let f=u*this.bw+d;this.bmin[f]<s&&(s=this.bmin[f]),this.bmax[f]>a&&(a=this.bmax[f])}return[s,a]}contains(e,t){return e>=this.x0&&e<=this.x1&&t>=this.z0&&t<=this.z1}sample(e,t){let i=this.w,n=this.h,s=this.mips[0].data,a=(e-this.x0)/this.cell-.5,o=(t-this.z0)/this.cell-.5;a=a<0?0:a>i-1?i-1:a,o=o<0?0:o>n-1?n-1:o;let l=a|0,c=o|0,h=l+1<i?l+1:l,u=c+1<n?c+1:c,d=a-l,f=o-c,p=s[c*i+l],x=s[c*i+h],g=s[u*i+l],m=s[u*i+h];return(p+(x-p)*d)*(1-f)+(g+(m-g)*d)*f}sampleMip(e,t,i){let n=this.mips[e],s=n.w,a=n.h,o=n.data,l=(t+.5)/this.w*s-.5,c=(i+.5)/this.h*a-.5;l=l<0?0:l>s-1?s-1:l,c=c<0?0:c>a-1?a-1:c;let h=l|0,u=c|0,d=h+1<s?h+1:h,f=u+1<a?u+1:u,p=l-h,x=c-u,g=o[u*s+h],m=o[u*s+d],b=o[f*s+h],y=o[f*s+d];return(g+(m-g)*p)*(1-x)+(b+(y-b)*p)*x}raycast(e,t,i=3e4){let n=0,s=0;e.y>this.max&&t.y<0&&(n=s=(this.max-e.y)/t.y);for(let a=0;a<4e3&&n<i;a++){let o=e.x+t.x*n,l=e.y+t.y*n,c=e.z+t.z*n;if(l<this.min-1)break;if(this.contains(o,c)&&l<=this.sample(o,c)){let h=s,u=n;for(let d=0;d<10;d++){let f=.5*(h+u);e.y+t.y*f<=this.sample(e.x+t.x*f,e.z+t.z*f)?u=f:h=f}return{x:e.x+t.x*u,y:e.y+t.y*u,z:e.z+t.z*u,t:u}}if(l>this.max&&t.y>=0)break;s=n,n+=Math.max(this.cell,n*.01)}return null}};var fc=`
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
`,Gi=`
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
`,pc=`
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
`;var Vi=128,kt=Vi+1;function im(r){let e=new ai(r.mips[0].data,r.w,r.h,Ln,oi);return e.mipmaps=r.mips.map(t=>({data:t.data,width:t.w,height:t.h})),e.generateMipmaps=!1,e.minFilter=Ct,e.magFilter=ft,e.needsUpdate=!0,e}var a_=`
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
`;function nm(r){let e=new wi({color:16777215,roughness:.95,metalness:0,side:Ut});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
`+fc+Gi+pc).replace("#include <map_fragment>",a_).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * mix(1.0, 0.3, tWet);").replace("#include <normal_fragment_begin>",`float faceDirection = 1.0;
vec3 normal = normalize((viewMatrix * vec4(tNW, 0.0)).xyz);
vec3 nonPerturbedNormal = normal;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},e.customProgramCacheKey=()=>"sg-terrain-7",e.shadowSide=Yt,e}function o_(){let r=new Pr;return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aSkirt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += aSkirt;`)},r.customProgramCacheKey=()=>"sg-terrain-depth-1",r}function tm(r=1){let e=Vi/r,t=new Uint16Array(e*e*6+4*e*6),i=0;for(let a=0;a<Vi;a+=r)for(let o=0;o<Vi;o+=r){let l=a*kt+o,c=l+r,h=l+r*kt,u=h+r;t[i++]=l,t[i++]=h,t[i++]=c,t[i++]=c,t[i++]=h,t[i++]=u}let n=kt*kt,s=[a=>a,a=>Vi*kt+a,a=>a*kt,a=>a*kt+Vi];for(let a=0;a<4;a++)for(let o=0;o<Vi;o+=r){let l=s[a](o),c=s[a](o+r),h=n+a*kt+o,u=h+r;t[i++]=l,t[i++]=h,t[i++]=c,t[i++]=c,t[i++]=h,t[i++]=u}return new Ne(t,1)}var mc=class{constructor(e,t){this.hf=e,this.material=t,this.group=new ht,this.group.name="terrain",this.K=1.2,this.cap=260,this.frame=0,this.nodes=new Map,this.visible=[],this.stats={patches:0,cached:0,queued:0,built:0},this.index=tm(),this.stride=1,this.index2=null;let i=new Int8Array((kt*kt+4*kt)*3);for(let a=1;a<i.length;a+=3)i[a]=127;this.normal=new Ne(i,3,!0),this.depthMaterial=o_(),this.skirtAttr=[];let n=Math.max(e.w-1,e.h-1);this.maxLevel=Math.min(Math.max(0,Math.ceil(Math.log2(n/Vi))),e.mips.length-1);let s=Vi<<this.maxLevel;this.roots=[];for(let a=0;a*s<e.h-1;a++)for(let o=0;o*s<e.w-1;o++){let l=this.node(this.maxLevel,o,a);this.build(l),this.roots.push(l)}this._frustum=new Pi,this._m=new Pe,this._queue=[]}node(e,t,i){let n=e*1048576+i*1024+t,s=this.nodes.get(n);if(s)return s;let a=this.hf,o=Vi<<e,l=t*o,c=i*o,h=Math.min(l+o,a.w-1),u=Math.min(c+o,a.h-1),[d,f]=a.range(l,c,h,u),p=a.x0+(l+.5)*a.cell,x=a.z0+(c+.5)*a.cell,g=a.x0+(h+.5)*a.cell,m=a.z0+(u+.5)*a.cell;return s={key:n,k:e,i:t,j:i,c0:l,r0:c,size:o*a.cell,mesh:null,kids:null,used:0,queued:-1,box:new si(new C(p,d,x),new C(g,f,m))},this.nodes.set(n,s),s}kidsOf(e){if(e.kids)return e.kids;let t=Vi<<e.k-1,i=[];for(let n=0;n<2;n++)for(let s=0;s<2;s++){let a=e.i*2+s,o=e.j*2+n;a*t<this.hf.w-1&&o*t<this.hf.h-1&&i.push(this.node(e.k-1,a,o))}return e.kids=i}build(e){let t=this.hf,i=t.w,n=t.h,s=t.cell,a=1<<e.k,o=t.mips[0].data,l=new Float32Array((kt*kt+4*kt)*3),c=0,h=1/0,u=-1/0;for(let m=0;m<kt;m++){let b=Math.min(e.r0+m*a,n-1),y=t.z0+(b+.5)*s;for(let _=0;_<kt;_++){let M=Math.min(e.c0+_*a,i-1),S=e.k===0?o[b*i+M]:t.sampleMip(e.k,M,b);l[c++]=t.x0+(M+.5)*s,l[c++]=S,l[c++]=y,S<h&&(h=S),S>u&&(u=S)}}let d=3*a*s+1,f=[m=>m,m=>Vi*kt+m,m=>m*kt,m=>m*kt+Vi];for(let m=0;m<4;m++)for(let b=0;b<kt;b++){let y=f[m](b)*3;l[c++]=l[y],l[c++]=l[y+1]-d,l[c++]=l[y+2]}if(!this.skirtAttr[e.k]){let m=new Float32Array(kt*kt+4*kt);m.fill(d,kt*kt),this.skirtAttr[e.k]=new Ne(m,1)}let p=new qe;p.setAttribute("position",new Ne(l,3)),p.setAttribute("normal",this.normal),p.setAttribute("aSkirt",this.skirtAttr[e.k]),p.setIndex(this.stride===2?this.index2:this.index);let x=e.box;p.boundingBox=new si(new C(x.min.x,h-d,x.min.z),new C(x.max.x,u,x.max.z)),p.boundingSphere=p.boundingBox.getBoundingSphere(new gi);let g=new Ge(p,this.material);g.matrixAutoUpdate=!1,g.castShadow=g.receiveShadow=!0,g.customDepthMaterial=this.depthMaterial,g.visible=!1,this.group.add(g),e.mesh=g,this.stats.cached++,this.stats.built++}setStride(e){if(e===this.stride)return;this.stride=e,e===2&&!this.index2&&(this.index2=tm(2));let t=e===2?this.index2:this.index;for(let i of this.nodes.values())i.mesh&&i.mesh.geometry.setIndex(t)}update(e,t=5){this.frame++,this._m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(this._m);let i=[],n=this._queue,s=e.position;n.length=0;let a=l=>{l.used=this.frame;let c=l.box.distanceToPoint(s),h=this._frustum.intersectsBox(l.box);if(l.k>0&&c<(h?this.K:this.K*.3)*l.size){let u=this.kidsOf(l),d=!0;for(let f of u)f.mesh||(d=!1,f.queued!==this.frame&&(f.queued=this.frame,n.push({n:f,pri:c/l.size+(h?0:8)})));if(d){for(let f of u)a(f);return}}i.push(l)};for(let l of this.roots)a(l);let o=i.length!==this.visible.length;for(let l of this.visible)l.mesh.visible=!1;for(let l of i)!o&&l.shown!==this.frame-1&&(o=!0),l.mesh.visible=!0,l.shown=this.frame;if(this.visible=i,n.length){n.sort((h,u)=>h.pri-u.pri);let l=performance.now(),c=0;for(;c<n.length&&(c<1||performance.now()-l<t);)this.build(n[c++].n)}return this.stats.patches=i.length,this.stats.queued=n.length,this.frame%45===0&&this.stats.cached>this.cap&&this.evict(),o}warm(e,t){let i=performance.now();do this.update(e,12);while(this.stats.queued>0&&performance.now()-i<t)}evict(){let e=[];for(let t of this.nodes.values())!t.mesh||t.k===this.maxLevel||t.used>this.frame-90||t.kids&&t.kids.some(i=>i.mesh)||e.push(t);e.sort((t,i)=>t.used-i.used);for(let t of e){if(this.stats.cached<=this.cap*.8)break;this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.stats.cached--}}};var gc=class{constructor(e,t,i){this.store=e,this.U=t,this.renderer=i,this.origin=e.manifest.frame.origin,this.tiles=[],this.layers=0,this.loading=0,this.heroFar=1100,this._last=0}async loadMacro(e=0){let t=this.store.manifest.imagery.macro[0],i;if(e&&t.w&&Math.max(t.w,t.h)>e){let o=e/Math.max(t.w,t.h);i={resizeWidth:Math.round(t.w*o),resizeHeight:Math.round(t.h*o),resizeQuality:"high"}}let n=await this.store.imageBitmap(t.asset,i),s=new yt(n);s.colorSpace=bt,s.flipY=!1,s.minFilter=Ct,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),s.needsUpdate=!0;let a=bi(t.bounds,this.origin);this.U.uMacro.value=s,this.U.uMacroRect.value.set(a.x0,a.z0,1/a.w,1/a.h)}initHero(e){let t=this.store.manifest.imagery.hero||[];if(this.tex&&(this.tex.dispose(),this.tex=null),this.U.uHeroInfo.value.z=0,!e||!t.length){this.layers=0;return}let n=bi(t[0].bounds,this.origin).w,s=1/0,a=1/0,o=-1/0,l=-1/0,c=t.map(d=>bi(d.bounds,this.origin));for(let d of c)s=Math.min(s,d.x0),a=Math.min(a,d.z0),o=Math.max(o,d.x0+d.w),l=Math.max(l,d.z0+d.h);this.cols=Math.round((o-s)/n),this.rows=Math.round((l-a)/n),this.px=t[0].w||1024,this.tiles=t.map((d,f)=>{let p=c[f];return{asset:d.asset,col:Math.round((p.x0-s)/n),row:Math.round((p.z0-a)/n),cx:p.x0+n/2,cz:p.z0+n/2,layer:-1,state:0}}),this.tile=n,this.layers=Math.min(e,this.tiles.length),this.slots=new Array(this.layers).fill(null);let h=this.tex=new Ns(new Uint8Array(this.px*this.px*4*this.layers),this.px,this.px,this.layers);h.format=li,h.type=Gt,h.colorSpace=bt,h.minFilter=Ct,h.magFilter=ft,h.generateMipmaps=!0,h.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),h.needsUpdate=!0,this.indexData=new Uint8Array(this.cols*this.rows),this.indexTex&&this.indexTex.dispose();let u=this.indexTex=new ai(this.indexData,this.cols,this.rows,Ln,Gt);u.needsUpdate=!0,this.U.uHero.value=h,this.U.uHeroIndex.value=u,this.U.uHeroGrid.value.set(s,a,1/n,this.heroFar),this.U.uHeroInfo.value.set(this.cols,this.rows,1),this._last=0}update(e,t,i){if(!this.layers||e-this._last<200)return;this._last=e;let n=this.tile/2,s=this.heroFar+this.tile;for(let l of this.tiles){let c=Math.hypot(Math.max(Math.abs(t.x-l.cx)-n,0),Math.max(Math.abs(t.z-l.cz)-n,0)),h=Math.hypot(Math.max(Math.abs(i.x-l.cx)-n,0),Math.max(Math.abs(i.z-l.cz)-n,0),Math.max(i.y-60,0));l.d=h>s?1/0:Math.min(c,h)}let a=this.tiles.filter(l=>l.d<1/0).sort((l,c)=>l.d-c.d).slice(0,this.layers),o=new Set(a);for(let l of a){if(l.state!==0||this.loading>=2)continue;let c=this.slots.indexOf(null);if(c<0){let h=-1;for(let d=0;d<this.layers;d++){let f=this.slots[d];f.state===2&&!o.has(f)&&(h<0||f.d>this.slots[h].d||!(f.d<1/0))&&(h=d)}if(h<0)break;let u=this.slots[h];this.indexData[u.row*this.cols+u.col]=0,this.indexTex.needsUpdate=!0,u.state=0,u.layer=-1,c=h}this.slots[c]=l,l.layer=c,l.state=1,this.load(l,this.tex)}}async load(e,t){this.loading++;try{let i=await this.store.imageBitmap(e.asset);if(t!==this.tex||this.slots[e.layer]!==e)return;let n=cc(i);i.close();let s=this.px*this.px*4;t.image.data.set(n.data.length===s?n.data:n.data.subarray(0,s),e.layer*s),t.addLayerUpdate(e.layer),t.needsUpdate=!0,this.indexData[e.row*this.cols+e.col]=e.layer+1,this.indexTex.needsUpdate=!0,e.state=2}catch(i){console.warn("hero tile failed",e.asset,i),e.state=3}finally{this.loading--}}};var Vr=class r extends Ge{constructor(){let e=r.SkyShader,t=new Mt({name:e.name,uniforms:zr.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Yt,depthWrite:!1});super(new un(1,1,1),t),this.isSky=!0}};Vr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var xc=new Pe,Ou=new Pe,zu=new C,bc=new C,nn=new C,Bu=[new C,new C,new C,new C],Hu=[new C,new C,new C,new C],Wr=[new C,new C,new C,new C,new C,new C,new C,new C],os=2,l_=.1,vc=class extends ys{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(os+1).fill(0),this._cascadeData=[],this._viewportCount=os,this._frameExtents.set(2,1);for(let e=0;e<os;e++)this._cameras.push(new Rn),this._matrices.push(new Pe),this._frustums.push(new Pi),this._cascadeData.push(new Qe);for(;this._viewports.length<os;)this._viewports.push(new Qe)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let g=0;g<os;g++)this._viewports[g].set(g+i,n,1-2*i,1-2*n);let s=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*n),o=Math.min(s,a),l=this.camera,c=t.near,h=Math.max(c+1e-6,Math.min(l.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let g=1;g<os;g++){let m=g/os,b=c+(h-c)*m,y=c>0?c*Math.pow(h/c,m):b;u[g]=(b+y)*.5}u[os]=h,zu.setFromMatrixPosition(e.matrixWorld).negate().normalize(),bc.set(0,1,0),Math.abs(bc.dot(zu))>.99&&bc.set(0,0,1),xc.lookAt(nn.set(0,0,0),zu,bc),Ou.copy(xc).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===xs?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let g=0;g<4;g++){let m=g===0||g===1?1:-1,b=g===0||g===3?1:-1,y=Bu[g].set(m,b,d).applyMatrix4(f),_=Hu[g];t.isPerspectiveCamera===!0?_.copy(y).multiplyScalar(h/c):_.set(y.x,y.y,-h),y.applyMatrix4(Ou),_.applyMatrix4(Ou),p=Math.max(p,y.z,_.z)}p+=h;let x=l.near;for(let g=0;g<os;g++){let m=g===0?u[0]:this._cascadeData[g-1].z,b=u[g+1],y=b-l_*(b-u[g]);this._cascadeData[g].set(g===0?-1e10:m,b,y,0);let _=(m-c)/(h-c),M=(b-c)/(h-c);nn.set(0,0,0);for(let R=0;R<4;R++)Wr[R*2].lerpVectors(Bu[R],Hu[R],_),Wr[R*2+1].lerpVectors(Bu[R],Hu[R],M),nn.add(Wr[R*2]).add(Wr[R*2+1]);nn.multiplyScalar(1/8);let S=0,v=1/0;for(let R=0;R<8;R++)S=Math.max(S,Wr[R].distanceToSquared(nn)),v=Math.min(v,Wr[R].z);let w=Math.sqrt(S);if(o>1){w/=1-1/o;let R=2*w/s,D=2*w/a;nn.x=Math.round(nn.x/R)*R,nn.y=Math.round(nn.y/D)*D}nn.z=p+x,nn.applyMatrix4(xc);let P=this._cameras[g];P.position.copy(nn),P.quaternion.setFromRotationMatrix(xc),P.left=-w,P.right=w,P.top=w,P.bottom=-w,P.near=x,P.far=p-v+2*x,P.coordinateSystem=l.coordinateSystem,P._reversedDepth=l.reversedDepth,P.updateProjectionMatrix(),P.updateMatrixWorld(),this._updateMatrix(P,this._matrices[g],this._frustums[g],this._viewports[g])}}};var yc=class extends ss{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};var Qa=128,_c=r=>.2126*r[0]+.7152*r[1]+.0722*r[2],Mc=class{constructor(e,t,i,n){this.renderer=e,this.U=i,this.site=n,this.sky=new Vr,this.sky.scale.setScalar(4e4),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky),this.envSky=new Vr,this.envSky.scale.setScalar(1e3),this.envSky.material.uniforms.showSunDisc.value=0,this.envScene=new Mn,this.envScene.add(this.envSky),this.cubeRT=new Ys(Qa,{type:Hi,generateMipmaps:!0,minFilter:Ct}),this.cubeCam=new _s(1,5e3,this.cubeRT),i.uSkyCube.value=this.cubeRT.texture,this.sun=new yc(16777215,1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.2,this.sun.shadow.radius=2,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=1500,t.add(this.sun),this.hemi=new Fa(16777215,4473924,1),t.add(this.hemi);let s=(h=>()=>{h=h+1831565813|0;let u=Math.imul(h^h>>>15,1|h);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296})(1117),a=new Float32Array(3600*3),o=new Float32Array(3600*3);for(let h=0;h<3600;h++){let u=s()*1.08-.08,d=Math.sqrt(1-u*u),f=s()*Math.PI*2,p=Math.pow(s(),6)*.9+.1,x=s();a.set([Math.cos(f)*d*15e3,u*15e3,Math.sin(f)*d*15e3],h*3),o.set([p*(.85+.15*x),p*.92,p*(1.05-.15*x)],h*3)}let l=new qe;l.setAttribute("position",new Ne(a,3)),l.setAttribute("color",new Ne(o,3)),this.stars=new Jn(l,new wn({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1})),this.stars.frustumCulled=!1,this.stars.renderOrder=-9,this.stars.visible=!1,t.add(this.stars);let c=document.createElement("canvas");c.width=c.height=128,this.moonCanvas=c,this.moon=new Os(new vs({map:new Bi(c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1})),this.moon.scale.setScalar(620),this.moon.renderOrder=-8,this.moon.visible=!1,this.moon.frustumCulled=!1,t.add(this.moon),this.night=0,this.moonDir=new C(0,-1,0),this.dir=new C(0,1,0),this.elevation=1,this.azimuth=0,this.clouds={coverage:.38,density:.45},this.cover=.35,this.time=0,this.sunRatio=3.2,this.exposureBase=.2,this.changed=!0,this._buf=new Uint16Array(Qa*Qa*4),this._capAt=-1,this._dirty=!0,this._apply(dc(Math.PI,60*Math.PI/180)),this._capture(),this.refSky=this._readTop(),this.refLum=Math.max(_c(this.refSky),1e-4),this.sky.material.uniforms.sunPosition.value.set(0,1,0)}_syncUniforms(){let e=this.sky.material.uniforms,t=this.envSky.material.uniforms;for(let i of["turbidity","rayleigh","mieCoefficient","mieDirectionalG","cloudScale","cloudSpeed","cloudCoverage","cloudDensity","cloudElevation","time"])t[i].value=e[i].value;t.sunPosition.value.copy(e.sunPosition.value)}_apply(e){this.dir.set(e[0],e[1],e[2]).normalize();let t=this.sky.material.uniforms;t.sunPosition.value.copy(this.dir),t.turbidity.value=2.4,t.rayleigh.value=1.15,t.mieCoefficient.value=.004,t.mieDirectionalG.value=.82,t.cloudCoverage.value=this.clouds.coverage,t.cloudDensity.value=this.clouds.density,t.time.value=this.time}_capture(){this._syncUniforms();let e=this.renderer,t=e.toneMapping;e.toneMapping=en,this.cubeCam.update(e,this.envScene),e.toneMapping=t}_readTop(){this.renderer.readRenderTargetPixels(this.cubeRT,0,0,Qa,Qa,this._buf,2);let e=this._buf,t=[0,0,0],i=0;for(let n=0;n<e.length;n+=16)t[0]+=Us.fromHalfFloat(e[n]),t[1]+=Us.fromHalfFloat(e[n+1]),t[2]+=Us.fromHalfFloat(e[n+2]),i++;return t.map(n=>Math.min(Math.max(n/i,0),50))}_drawMoon(e,t){let i=this.moonCanvas.getContext("2d"),n=54;i.clearRect(0,0,128,128);let s=i.createRadialGradient(64,64,n*.8,64,64,64);s.addColorStop(0,"rgba(200,215,255,0.25)"),s.addColorStop(1,"rgba(200,215,255,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),i.fillStyle="rgba(40,46,60,0.9)",i.beginPath(),i.arc(64,64,n,0,7),i.fill(),i.save(),i.beginPath(),i.arc(64,64,n,0,7),i.clip(),i.fillStyle="#f4f1e6";let a=1-2*e;i.beginPath(),i.arc(64,64,n,-Math.PI/2,Math.PI/2,!t),i.ellipse(64,64,Math.abs(a)*n,n,0,Math.PI/2,-Math.PI/2,a>0===t),i.fill(),i.fillStyle="rgba(150,145,130,0.35)";for(let[o,l,c]of[[50,50,9],[75,70,12],[60,82,6],[80,45,7]])i.beginPath(),i.arc(o,l,c,0,7),i.fill();i.restore(),this.moon.material.map.needsUpdate=!0}setTime(e){let t=em(e,this.site.lat,this.site.lon);this.moonDir.fromArray(dc(t.azimuth,t.elevation,this.site.gridConv)),this.moonInfo=t,this._drawMoon(t.fraction,t.waxing);let i=hc(e,this.site.lat,this.site.lon);this.azimuth=i.azimuth,this.elevation=i.elevation,this._apply(dc(i.azimuth,i.elevation,this.site.gridConv)),this._dirty=!0}_relight(){let e=this._readTop(),t=this.elevation,i=t*180/Math.PI,n=Math.max(Math.sin(t),0),s=v=>1/(Math.max(Math.sin(v),0)+.15*Math.pow(Math.max(v*180/Math.PI,0)+3.885,-1.253)),a=[.07,.125,.27],o=s(t),l=s(Math.PI/3),c=a.map(v=>Math.exp(-v*(o-l))),h=Ve.smoothstep(i,-1.2,2.5)*(1-.72*Ve.smoothstep(this.cover,.5,1)),u=this.sunRatio*Math.PI*this.refLum/Math.sin(Math.PI/3),d=c.map(v=>v*u*h);this.night=1-Ve.smoothstep(i,-12,-1);let f=this.dir;if(this.night>.5&&this.moonDir.y>.02){let v=u*.006*(.15+.85*this.moonInfo.fraction)*Ve.smoothstep(this.moonDir.y,.02,.2)*this.night*(1-.72*Ve.smoothstep(this.cover,.5,1));d=[.72*v,.82*v,1*v],f=this.moonDir}let p=Math.max(d[0],d[1],d[2],1e-6);this.sun.color.setRGB(d[0]/p,d[1]/p,d[2]/p),this.sun.intensity=p,this.sun.position.copy(f.y>.02?f:new C(f.x,.02,f.z).normalize()),this.sun.updateMatrixWorld();let x=[.012,.016,.028].map(v=>v*this.refLum/.3),g=e.map((v,w)=>Math.max(v,x[w])*Math.PI),m=_c(g),b=g.map(v=>m+(v-m)*.55),y=Math.max(b[0],b[1],b[2]);this.hemi.color.setRGB(b[0]/y,b[1]/y,b[2]/y),this.hemi.intensity=y;let _=b.map((v,w)=>.2*(v+d[w]*n));this.hemi.groundColor.setRGB(_[0]/y,_[1]/y,_[2]/y),this.U.uSunDir.value.copy(this.sun.position),this.U.uSunColor.value.set(d[0],d[1],d[2]),this.U.uAmbient.value.set(b[0],b[1],b[2]);let M=_c(b)+_c(d)*n,S=Math.PI*this.refLum*(1+this.sunRatio);this.renderer.toneMappingExposure=this.exposureBase*Ve.clamp(Math.pow(S/Math.max(M,1e-4),.72),.8,5+6*this.night)*(1-.5*this.night),this.changed=!0}update(e,t,i){this.time=t,this.sky.position.copy(i.position),this.stars.position.copy(i.position),this.stars.visible=this.night>.02,this.stars.material.opacity=this.night*(1-.8*this.cover),this.moon.visible=this.moonDir.y>-.02&&this.night>.05,this.moon.position.copy(i.position).addScaledVector(this.moonDir,15e3),this.moon.material.opacity=Math.min(1,this.night*1.5),this.U.uNight&&(this.U.uNight.value=this.night),this.sky.material.uniforms.time.value=t,(this._dirty||t-this._capAt>1.5)&&(this._capture(),this._capAt=t,this._dirty&&(this._relight(),this._dirty=!1))}setWeather(e,t){this.cover=e,this.clouds.coverage=.04+.86*e,this.clouds.density=.3+.5*e;let i=this.sky.material.uniforms;i.cloudCoverage.value=this.clouds.coverage,i.cloudDensity.value=this.clouds.density,i.cloudSpeed.value=2e-5*(.4+t/6),this._dirty=!0}setShadows(e,t){let i=this.sun.shadow,n=e>0;n&&i.mapSize.x!==e&&(i.mapSize.set(e,e),i.map&&(i.map.dispose(),i.map=null)),this.sun.castShadow!==n&&(this.sun.castShadow=n),t&&(i.camera.far=t),this.changed=!0}};var eo=12,sm=3;async function rm(r,e){let t=r.manifest,i=t.hydro,n=t.frame.origin.h;if(!i||!r.has(i.baseWse?.asset)||!r.has(i.fill?.asset)||!r.has(i.flow?.asset))return null;let s=i.baseWse,a=i.fill,[o,l,c]=await Promise.all([r.arrayBuffer(s.asset).then(m=>Js(m,s.w,s.h,s.scale,s.offset-n)),r.arrayBuffer(a.asset).then(m=>Js(m,a.w,a.h,a.scale,a.offset)),r.imageBitmap(i.flow.asset,{colorSpaceConversion:"none"})]),h=cc(c).data,u=s.w,d=s.h,f=bi(s.bounds,t.frame.origin);c_(o,u,d,2);let p=new Float32Array(u*d*2),x=h_(l,u,d);for(let m=0;m<u*d;m++)p[m*2]=o[m],p[m*2+1]=x[m];let g=new ai(p,u,d,tn,oi);return g.minFilter=g.magFilter=ft,g.needsUpdate=!0,e.uHydro.value=g,e.uHydroRect.value.set(f.x0,f.z0,1/f.w,1/f.h),e.uWater.value.y=1,{w:u,h:d,rect:f,cell:f.w/u,wse:o,fill:l,flow:h,hasSpeed:!!i.flow.speed}}function c_(r,e,t,i){let n=new Float32Array(r.length);for(let s=0;s<i;s++){for(let a=0;a<t;a++)for(let o=0,l=a*e;o<e;o++,l++)n[l]=.25*r[o>0?l-1:l]+.5*r[l]+.25*r[o<e-1?l+1:l];for(let a=0;a<t;a++)for(let o=0,l=a*e;o<e;o++,l++)r[l]=.25*n[a>0?l-e:l]+.5*n[l]+.25*n[a<t-1?l+e:l]}}function h_(r,e,t){let i=new Float32Array(r.length),n=new Float32Array(r.length);for(let s=0;s<t;s++)for(let a=0,o=s*e;a<e;a++,o++)i[o]=Math.min(r[a>0?o-1:o],r[o],r[a<e-1?o+1:o]);for(let s=0;s<t;s++)for(let a=0,o=s*e;a<e;a++,o++)n[o]=Math.min(i[s>0?o-e:o],i[o],i[s<t-1?o+e:o]);return n}function u_(r){return()=>{r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function d_(r=256){let e=u_(20261115),t=Math.PI*2,i=(x,g,m,b)=>{let y=new Float32Array(r*r),_=new Float32Array(r*r),M=new Float32Array(r*r);for(let S=0;S<x;S++){let v=g+(m-g)*e()*e(),w=e()*t,P=Math.round(v*Math.cos(w)),R=Math.round(v*Math.sin(w));!P&&!R&&(P=1);let D=Math.pow(Math.hypot(P,R),-b),k=e()*t;for(let z=0;z<r;z++)for(let I=0;I<r;I++){let q=t*(P*I+R*z)/r+k,j=Math.sin(q)*D,B=z*r+I;y[B]+=Math.cos(q)*D,_[B]-=j*P,M[B]-=j*R}}return{hgt:y,sx:_,sy:M}},n=i(26,2,30,1.25),s=i(14,2,14,.9),a=0,o=1/0,l=-1/0;for(let x=0;x<r*r;x++)a+=n.sx[x]*n.sx[x]+n.sy[x]*n.sy[x],o=Math.min(o,n.hgt[x]),l=Math.max(l,n.hgt[x]);let c=.33/Math.sqrt(a/(2*r*r)),h=Array.from({length:r*r},(x,g)=>g).sort((x,g)=>s.hgt[x]-s.hgt[g]),u=new Float32Array(r*r);h.forEach((x,g)=>{u[x]=g/(r*r-1)});let d=new Uint8Array(r*r*4),f=x=>Math.max(0,Math.min(255,Math.round(x*255)));for(let x=0;x<r*r;x++)d[x*4]=f(n.sx[x]*c*.5+.5),d[x*4+1]=f(n.sy[x]*c*.5+.5),d[x*4+2]=f((n.hgt[x]-o)/(l-o)),d[x*4+3]=f(u[x]);let p=new ai(d,r,r,li,Gt);return p.wrapS=p.wrapT=_n,p.minFilter=Ct,p.magFilter=ft,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,p}function f_(r){let{w:e,h:t,wse:i,fill:n,flow:s,cell:a}=r,o=e*t,l=new Float32Array(o),c=[],h=(x,g,m)=>{let b=Math.min(Math.max((m-x)/(g-x),0),1);return b*b*(3-2*b)};for(let x=1;x<t-1;x++)for(let g=1;g<e-1;g++){let m=x*e+g;if(n[m]>.6)continue;let b=Math.hypot(i[m+1]-i[m-1],i[m+e]-i[m-e])/(2*a);l[m]=Math.min(1,h(.002,.012,b)*.5+h(.05,.22,b)*.75),c.push(m)}let u=l.slice(),d=new Float32Array(o);for(let x=0;x<48;x++){for(let m of c){let b=s[m*4]/127.5-1,y=s[m*4+1]/127.5-1,_=Math.hypot(b,y)||1,M=m%e-b/_,S=(m/e|0)-y/_,v=Math.min(M|0,e-2),w=Math.min(S|0,t-2),P=M-v,R=S-w,D=w*e+v,k=(u[D]*(1-P)+u[D+1]*P)*(1-R)+(u[D+e]*(1-P)+u[D+e+1]*P)*R;d[m]=Math.max(l[m],.93*k)}let g=u;u=d,d=g}let f=new Uint8Array(o);for(let x of c)f[x]=Math.round(Math.min(u[x],1)*255);let p=new ai(f,e,t,Ln,Gt);return p.minFilter=p.magFilter=ft,p.needsUpdate=!0,p}function p_(r,e,t=12){let{w:i,h:n}=r,s=Math.floor((i-1)/e)+1,a=Math.ceil((s-1)/t),o=[],l=new Int32Array(s*(Math.floor((n-1)/e)+1));for(let c=0;c<t;c++){l.fill(-1);for(let h of m_(r,e,c*a,Math.min((c+1)*a,s-1),l))o.push(h)}return o}function m_(r,e,t,i,n){let{w:s,h:a,wse:o,fill:l,rect:c,cell:h}=r,u=Math.floor((s-1)/e)+1,d=Math.floor((a-1)/e)+1,f=[],p=[],x=[],g=(y,_)=>{let M=_*u+y;return n[M]<0&&(n[M]=f.length/3,f.push(c.x0+(y*e+.5)*h,o[_*e*s+y*e],c.z0+(_*e+.5)*h)),n[M]};for(let y=0;y<d-1;y++)for(let _=t;_<i;_++){let M=1/0;for(let R=0;R<=e;R++){let D=(y*e+R)*s+_*e;for(let k=0;k<=e;k++)l[D+k]<M&&(M=l[D+k])}if(M>eo+.5)continue;let S=g(_,y),v=g(_+1,y),w=g(_,y+1),P=g(_+1,y+1);(M<=sm?p:x).push(S,w,v,v,w,P)}let m=new Ne(new Float32Array(f),3),b=[];for(let[y,_]of[[p,!1],[x,!0]]){if(!y.length)continue;let M=new qe;M.setAttribute("position",m),M.setIndex(new Ne(new Uint32Array(y),1)),M.computeBoundingSphere(),M.boundingSphere.radius+=eo+10,M.userData.high=_,b.push(M)}return b}var g_=`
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
}`,x_=`
#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vWp;
${fc}${Gi}${pc}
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
}`,Sc=class{constructor(e,t){this.hy=e,this.U=t,t.uFlow.value=new ai(new Uint8Array(e.flow.buffer,e.flow.byteOffset,e.flow.length),e.w,e.h,li,Gt),t.uFlow.value.minFilter=t.uFlow.value.magFilter=ft,t.uFlow.value.needsUpdate=!0,t.uFoam.value=f_(e),t.uWaves.value=d_(),t.uFlowP.value.y=e.hasSpeed?1:0;let i=zr.clone(Ae.lights);Object.assign(i,t),this.material=new Mt({uniforms:i,vertexShader:g_,fragmentShader:x_,lights:!0,transparent:!0,depthWrite:!1}),this.mesh=new ht,this.mesh.name="water";for(let n of p_(e,3)){let s=new Ge(n,this.material);s.receiveShadow=!0,s.renderOrder=5,s.matrixAutoUpdate=!1,s.userData.high=n.userData.high,this.mesh.add(s)}this.setRise(0)}setRise(e){for(let t of this.mesh.children)t.userData.high&&(t.visible=e>sm-.1)}minRise(e,t,i,n=20){let s=1/0;for(let f=-n;f<=n;f++)for(let p=-n;p<=n;p++)s=Math.min(s,e.sample(t+p,i+f));let{w:a,h:o,rect:l,cell:c,wse:h}=this.hy,u=Math.min(a-1,Math.max(0,Math.floor((t-l.x0)/c))),d=Math.min(o-1,Math.max(0,Math.floor((i-l.z0)/c)));return s+.08-h[d*a+u]}surfaceAt(e,t){let{w:i,h:n,rect:s,cell:a,wse:o,fill:l}=this.hy,c=Math.floor((e-s.x0)/a),h=Math.floor((t-s.z0)/a);if(c<0||h<0||c>=i||h>=n)return-1/0;let u=h*i+c,d=this.U.uWater.value.x;return l[u]<=Math.max(d,0)?o[u]+d:-1/0}};async function am(r,e,t){let i=r.manifest,n=i.terrain.context,s=i.imagery.context;if(!n||!r.has(n.asset))return null;let[a,o]=await Promise.all([r.arrayBuffer(n.asset).then(b=>Js(b,n.w,n.h,n.scale,n.offset-i.frame.origin.h)),s&&r.has(s.asset)?r.imageBitmap(s.asset):null]),l=bi(n.bounds,i.frame.origin),c=new Gr(a,n.w,n.h,l),h=new wi({color:o?16777215:9079672,roughness:1,metalness:0});if(o){let b=new yt(o);b.colorSpace=bt,b.flipY=!1,b.minFilter=Ct,b.anisotropy=4,b.needsUpdate=!0,h.map=b}let u={value:new Qe(t.x0+6,t.z0+6,t.x0+t.w-6,t.z0+t.h-6)};h.onBeforeCompile=b=>{b.uniforms.uSkyCube=e.uSkyCube,b.uniforms.uHaze=e.uHaze,b.uniforms.uCore=u,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec4 uCore;
`+Gi).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vWp.x > uCore.x && vWp.z > uCore.y && vWp.x < uCore.z && vWp.z < uCore.w) discard;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},h.customProgramCacheKey=()=>"sg-context-1";let d=new ht;d.name="context";let f=4,p=48,x=f*p,g=l.w/x,m=l.h/x;for(let b=0;b<f;b++)for(let y=0;y<f;y++){let _=new Float32Array((p+1)*(p+1)*3),M=new Float32Array((p+1)*(p+1)*2),S=new Uint16Array(p*p*6),v=0,w=0,P=0;for(let k=0;k<=p;k++)for(let z=0;z<=p;z++){let I=y*p+z,q=b*p+k,j=l.x0+I*g,B=l.z0+q*m;_[v++]=j,_[v++]=c.sample(j,B)-.6,_[v++]=B,M[w++]=I/x,M[w++]=q/x}for(let k=0;k<p;k++)for(let z=0;z<p;z++){let I=k*(p+1)+z,q=I+1,j=I+p+1,B=j+1;S[P++]=I,S[P++]=j,S[P++]=q,S[P++]=q,S[P++]=j,S[P++]=B}let R=new qe;R.setAttribute("position",new Ne(_,3)),R.setAttribute("uv",new Ne(M,2)),R.setIndex(new Ne(S,1)),R.computeVertexNormals();let D=new Ge(R,h);D.matrixAutoUpdate=!1,d.add(D)}return{group:d,hf:c}}function om(r){let e=document.createElement("canvas");e.width=e.height=128,r(e.getContext("2d"));let t=new Bi(e);return t.colorSpace=bt,t}var wc=class{constructor(e,t,i,n){this.items=[],this.group=new ht,this.group.name="hotspots",e.add(this.group),this.labelRoot=i;let s=om(c=>{c.fillStyle="#0d2b2a",c.beginPath(),c.arc(64,64,46,0,7),c.fill(),c.lineWidth=9,c.strokeStyle="#ffffff",c.stroke(),c.fillStyle="#5eead4",c.beginPath(),c.arc(64,64,20,0,7),c.fill()}),a=om(c=>{c.lineWidth=7,c.strokeStyle="#5eead4",c.beginPath(),c.arc(64,64,58,0,7),c.stroke()}),o=new Hs(.5,.5,1,8,1,!0).translate(0,.5,0),l=new Rt({color:9434598,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1,fog:!1});for(let c of t){let h=new C().fromArray(c.position),u=new Ge(o,l);u.position.copy(h);let d=(g,m)=>new Os(new vs({map:g,transparent:!0,opacity:m,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1})),f=d(s,1),p=d(a,.8);f.renderOrder=21,p.renderOrder=20,u.renderOrder=19,this.group.add(u,f,p);let x=document.createElement("button");x.className="hs-label",x.type="button",x.textContent=c.title||c.id,x.addEventListener("click",g=>{g.stopPropagation(),n(c.id)}),i.appendChild(x),this.items.push({h:c,pos:h,beam:u,pin:f,ring:p,el:x,head:new C,sx:0,sy:0,on:!1})}this._v=new C,this.active=null}setVisible(e){this.group.visible=e,this.labelRoot.style.display=e?"":"none"}update(e,t,i,n){if(this.group.visible)for(let[s,a]of this.items.entries()){let o=e.position.distanceTo(a.pos),l=Ve.clamp(o*.045,3,90);a.head.copy(a.pos),a.head.y+=l,a.beam.scale.set(Ve.clamp(o*.0022,.12,5),l,Ve.clamp(o*.0022,.12,5)),a.pin.position.copy(a.head),a.ring.position.copy(a.head);let c=a.h.id===this.active?1.25:1;a.pin.scale.setScalar(.042*c);let h=(t*.55+s*.31)%1;a.ring.scale.setScalar(.042*c*(1+h*1.9)),a.ring.material.opacity=.85*(1-h)*(1-h);let u=this._v.copy(a.head).project(e);a.on=u.z>-1&&u.z<1&&Math.abs(u.x)<1.1&&Math.abs(u.y)<1.1,a.sx=(u.x*.5+.5)*i,a.sy=(-u.y*.5+.5)*n,a.el.style.display=a.on?"":"none",a.on&&(a.el.style.transform=`translate(${Math.round(a.sx+20)}px, ${Math.round(a.sy)}px) translateY(-50%)`),a.el.classList.toggle("active",a.h.id===this.active)}}pick(e,t,i=24){if(!this.group.visible)return null;let n=null,s=i;for(let a of this.items){let o=Math.hypot(a.sx-e,a.sy-t);a.on&&o<s&&(s=o,n=a.h.id)}return n}};function lm(r,e,t){let i=document.createElement("canvas");i.width=r,i.height=e;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,r,e),n.globalCompositeOperation="lighter",n.lineCap=n.lineJoin="round",t(n);let s=new Bi(i);return s.flipY=!1,s.colorSpace=ci,s.minFilter=Ct,s.anisotropy=4,s}var Ec=(r,e,t,i,n,s)=>{r.moveTo((e[0]-n)*t,(e[1]-s)*i);for(let a=2;a<e.length;a+=2)r.lineTo((e[a]-n)*t,(e[a+1]-s)*i)},Tc=class{constructor(e,t,i){this.store=e,this.U=t,this.rect=i,this.vec=e.manifest.vectors||{},t.uOverlayRect.value.set(i.x0,i.z0,1/i.w,1/i.h)}has(e){return this.store.has(this.vec[e])}async roads(){return this._roads?this._roads:this._roads=(async()=>{let[e,t]=await Promise.all([this.has("roads")?this.store.json(this.vec.roads):null,this.has("trails")?this.store.json(this.vec.trails):null]),{x0:i,z0:n,w:s,h:a}=this.rect,o=1.5,l=Math.round(s/o),c=Math.round(a/o),h=l/s,u=c/a;this.U.uOverlay.value=lm(l,c,d=>{let f=new Set(["motorway","trunk","primary","motorway_link","trunk_link"]);for(let p of e&&e.roads||[])d.strokeStyle=f.has(e.classes[p.c])?"#ff00ff":"#ff0000",d.lineWidth=Math.max(p.w||6,4.5)*h,d.beginPath(),Ec(d,p.p,h,u,i,n),d.stroke();d.strokeStyle="#00ff00";for(let p of t&&t.trails||[])d.lineWidth=Math.max(p.w||2,3.2)*h,d.beginPath(),Ec(d,p.p,h,u,i,n),d.stroke()})})()}async flood(){return this._flood?this._flood:this._flood=(async()=>{let e=await this.store.json(this.vec.floodZones),{x0:t,z0:i,w:n,h:s}=this.rect,a=3,o=Math.round(n/a),l=Math.round(s/a),c=o/n,h=l/s,u={x500:"#ff0000",sfha:"#00ff00",floodway:"#0000ff"};return this.U.uFlood.value=lm(o,l,d=>{for(let f of e.zones||[])if(u[f.k]){d.fillStyle=u[f.k],d.beginPath(),Ec(d,f.p,c,h,t,i),d.closePath();for(let p of f.h||[])Ec(d,p,c,h,t,i),d.closePath();d.fill("evenodd")}}),e})()}},Ac=class{constructor(e,t,i){this.root=e,this.items=t.filter(n=>n.k!=="hotspot").map(n=>{let s=document.createElement("span");return s.className=`map-label k-${n.k}`,s.textContent=n.t,s.style.display="none",e.appendChild(s),{l:n,el:s,pos:new C(n.x,i(n.x,n.z)+4,n.z),on:!1,w:7*String(n.t).length+14}}).sort((n,s)=>n.l.pr-s.l.pr),this.visible=!1,this._v=new C,this._at=0,this.reach=[0,1e9,6e3,2600,1300,650]}setVisible(e){if(this.visible=e,!e)for(let t of this.items)t.el.style.display="none",t.on=!1}update(e,t,i,n){if(!this.visible)return;let s=n-this._at>150;s&&(this._at=n);let a=[];for(let o of this.items){if(!s&&!o.on)continue;let l=this._v.copy(o.pos).project(e),c=l.z>-1&&l.z<1&&Math.abs(l.x)<1&&Math.abs(l.y)<1,h=(l.x*.5+.5)*t,u=(-l.y*.5+.5)*i;if(c&&s){if(c=e.position.distanceTo(o.pos)<(this.reach[o.l.pr]||650)&&a.length<60,c){for(let d of a)if(Math.abs(d[0]-h)<(d[2]+o.w)/2&&Math.abs(d[1]-u)<18){c=!1;break}}c&&a.push([h,u,o.w])}(s||!c)&&c!==o.on&&(o.on=c,o.el.style.display=c?"":"none"),o.on&&(o.el.style.transform=`translate(${Math.round(h)}px, ${Math.round(u)}px) translate(-50%, -50%)`)}}};var cm={type:"change"},Vu={type:"start"},um={type:"end"},Rc=new Sn,hm=new _i,b_=Math.cos(70*Ve.DEG2RAD),ei=new C,Ii=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gu=1e-6,Cc=class extends Ba{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Kt,this._lastTargetPosition=new C,this._quat=new Kt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cn,this._sphericalDelta=new Cn,this._scale=1,this._panOffset=new C,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new C,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=y_.bind(this),this._onPointerDown=v_.bind(this),this._onPointerUp=__.bind(this),this._onContextMenu=R_.bind(this),this._onMouseWheel=w_.bind(this),this._onKeyDown=E_.bind(this),this._onTouchStart=T_.bind(this),this._onTouchMove=A_.bind(this),this._onMouseDown=M_.bind(this),this._onMouseMove=S_.bind(this),this._interceptControlDown=C_.bind(this),this._interceptControlUp=P_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cm),this.update(),this.state=gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ei.copy(t).sub(this.target),ei.applyQuaternion(this._quat),this._spherical.setFromVector3(ei),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Ii:i>Math.PI&&(i-=Ii),n<-Math.PI?n+=Ii:n>Math.PI&&(n-=Ii),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(ei.setFromSpherical(this._spherical),ei.applyQuaternion(this._quatInverse),t.copy(this.target).add(ei),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ei.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ei.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rc.origin.copy(this.object.position),Rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rc.direction))<b_?this.object.lookAt(this.target):(hm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rc.intersectPlane(hm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Gu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gu||this._lastTargetPosition.distanceToSquared(this.target)>Gu?(this.dispatchEvent(cm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ii/60*this.autoRotateSpeed*e:Ii/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ei.setFromMatrixColumn(t,0),ei.multiplyScalar(-e),this._panOffset.add(ei)}_panUp(e,t){this.screenSpacePanning===!0?ei.setFromMatrixColumn(t,1):(ei.setFromMatrixColumn(t,0),ei.crossVectors(this.object.up,ei)),ei.multiplyScalar(e),this._panOffset.add(ei)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;ei.copy(n).sub(this.target);let s=ei.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ii*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ii*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(n,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ii*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ii*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new _e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function v_(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function y_(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function __(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(um),this.state=gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function M_(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=gt.DOLLY;break;case Qi.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=gt.ROTATE}break;case Qi.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Vu)}function S_(r){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function w_(r){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(r.preventDefault(),this.dispatchEvent(Vu),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(um))}function E_(r){this.enabled!==!1&&this._handleKeyDown(r)}function T_(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case fn.ROTATE:if(this.enableRotate===!1){this.state=gt.NONE;break}this._handleTouchStartRotate(r),this.state=gt.TOUCH_ROTATE;break;case fn.PAN:if(this.enablePan===!1){this.state=gt.NONE;break}this._handleTouchStartPan(r),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case fn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=gt.TOUCH_DOLLY_PAN;break;case fn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Vu)}function A_(r){switch(this._trackPointer(r),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=gt.NONE}}function R_(r){this.enabled!==!1&&r.preventDefault()}function C_(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function P_(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Wu=new _i,Pc=new Zi,qr=new _e,qu=new C,Lc=class extends Cc{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Qi.PAN,MIDDLE:Qi.DOLLY,RIGHT:Qi.ROTATE},this.touches={ONE:fn.PAN,TWO:fn.DOLLY_ROTATE},this._panWorldStart=new C}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Wu.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();qr.x=(e.clientX-i.left)/i.width*2-1,qr.y=-((e.clientY-i.top)/i.height)*2+1,Pc.setFromCamera(qr,this.object),Pc.ray.intersectPlane(Wu,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let i=this.domElement.getBoundingClientRect();qr.x=(e.clientX-i.left)/i.width*2-1,qr.y=-((e.clientY-i.top)/i.height)*2+1,Pc.setFromCamera(qr,this.object),Pc.ray.intersectPlane(Wu,qu)&&(qu.sub(this._panWorldStart),this._panOffset.copy(qu).negate(),this.update())}};var L_=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Ic=class{constructor(e,t,i,n){this.camera=e,this.bounds=i,this.groundAt=n;let s=this.controls=new Lc(e,t);s.enableDamping=!0,s.dampingFactor=.09,s.screenSpacePanning=!1,s.zoomToCursor=!0,s.minDistance=6,s.maxDistance=7e3,s.maxPolarAngle=Math.PI*.492,s.rotateSpeed=.55,s.zoomSpeed=1.1,s.listenToKeyEvents(window),this.clearance=1.7,this.fly=null,this._sph=new Cn,this._o=new C;let a=()=>{this.fly&&this._endFly(!1)};t.addEventListener("pointerdown",a),t.addEventListener("wheel",a,{passive:!0})}get target(){return this.controls.target}set(e,t){this.camera.position.fromArray(e),this.controls.target.fromArray(t),this._constrain(1),this.controls.update()}flyTo(e,t,i){let n=this.camera,s=this.controls.target.clone(),a=new C().fromArray(t),o=new Cn().setFromVector3(this._o.copy(n.position).sub(s)),l=new Cn().setFromVector3(this._o.fromArray(e).sub(a)),c=l.theta-o.theta;c-=Math.round(c/(2*Math.PI))*2*Math.PI;let h=s.distanceTo(a);this.fly={t:0,dur:Ve.clamp(1.3+h/900+Math.abs(Math.log(l.radius/o.radius))*.35,1.4,3.8),t0:s,t1:a,s0:o,s1:l,dth:c,bump:Ve.clamp(h/(o.radius+l.radius)*.55,0,1.6),onDone:i},this.controls.enabled=!1}_endFly(e){let t=this.fly;this.fly=null,this.controls.enabled=!0,this.controls.update(),t.onDone&&t.onDone(e)}northUp(){let e=this.controls.target,t=this._o.copy(this.camera.position).sub(e),i=Math.hypot(t.x,t.z);this.flyTo([e.x,e.y+t.y,e.z+Math.max(i,1)],[e.x,e.y,e.z])}heading(){let e=this.controls.target,t=this.camera.position;return(Math.atan2(e.x-t.x,-(e.z-t.z))*180/Math.PI+360)%360}_constrain(e){let t=this.controls.target,i=this.camera.position,n=this.bounds,s=Ve.clamp(t.x,n.x0,n.x1)-t.x,a=Ve.clamp(t.z,n.z0,n.z1)-t.z;(s||a)&&(t.x+=s,t.z+=a,i.x+=s,i.z+=a);let o=(this.groundAt(t.x,t.z)-t.y)*e;Math.abs(o)>.001&&(t.y+=o,i.y+=o);let l=this.groundAt(i.x,i.z)+this.clearance;i.y<l&&(i.y=l)}update(e,t=e){let i=this.camera,n=this.fly;if(n){n.t=Math.min(1,n.t+t/n.dur);let o=L_(n.t),l=this._sph;this.controls.target.lerpVectors(n.t0,n.t1,o),l.radius=Math.exp(Ve.lerp(Math.log(n.s0.radius),Math.log(n.s1.radius),o))*(1+n.bump*Math.sin(Math.PI*o)),l.theta=n.s0.theta+n.dth*o,l.phi=Ve.lerp(n.s0.phi,n.s1.phi,o),i.position.setFromSpherical(l).add(this.controls.target);let c=this.groundAt(i.position.x,i.position.z)+this.clearance;i.position.y<c&&(i.position.y=c),i.lookAt(this.controls.target),n.t>=1&&this._endFly(!0)}else this.controls.update(e),this._constrain(Math.min(1,e*6)),i.lookAt(this.controls.target);let s=i.position.y-this.groundAt(i.position.x,i.position.z),a=Ve.clamp(Math.min(s,i.position.distanceTo(this.controls.target))*.05,.3,20);Math.abs(a-i.near)>i.near*.08&&(i.near=a,i.updateProjectionMatrix())}};var ct=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function mn(r){return ct(r).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>").replace(/`([^`]+)`/g,"<code>$1</code>")}function Dc(r){return String(r||"").trim().split(/\n\s*\n/).map(e=>{let t=e.split(`
`).map(i=>i.trim()).filter(Boolean);return t.length?t.every(i=>/^[-*]\s+/.test(i))?"<ul>"+t.map(i=>`<li>${mn(i.replace(/^[-*]\s+/,""))}</li>`).join("")+"</ul>":t.every(i=>/^\d+[.)]\s+/.test(i))?"<ol>"+t.map(i=>`<li>${mn(i.replace(/^\d+[.)]\s+/,""))}</li>`).join("")+"</ol>":/^#{1,4}\s+/.test(t[0])&&t.length===1?`<h4>${mn(t[0].replace(/^#{1,4}\s+/,""))}</h4>`:`<p>${t.map(mn).join("<br>")}</p>`:""}).join("")}var I_=[{id:"imagery",label:"Imagery"},{id:"hillshade",label:"Hillshade"},{id:"water",label:"River"},{id:"hotspots",label:"Hotspots"},{id:"green",label:"Green season"},{id:"buildings",label:"Buildings",soon:!0},{id:"trees",label:"Trees",soon:!0},{id:"roads",label:"Roads",soon:!0},{id:"flood",label:"Flood zones",soon:!0},{id:"contours",label:"Contours",soon:!0},{id:"labels",label:"Labels",soon:!0}],D_=r=>{let e=Math.floor(r/60),t=Math.round(r%60);return`${(e+11)%12+1}:${String(t).padStart(2,"0")} ${e<12?"AM":"PM"}`},F_=["N","NE","E","SE","S","SW","W","NW"],ju=r=>typeof r=="string"?r:r&&typeof r=="object"?[r.label||r.title||r.what||r.name,r.note||r.body||r.text||r.detail||r.why].filter(Boolean).join(" — "):String(r??""),Fc=class{constructor(e,t,i,n){this.state=i,this.on=n,this.man=t,e.innerHTML=`
<div class="view"></div>
<div class="labels"></div>
<aside class="panel">
  <header>
    <div><h1>${ct(t.title||"Scene")}</h1><p class="sub">${ct(t.place||"")}</p></div>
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
<div class="stream" hidden></div>`;let s=p=>e.querySelector(p);this.view=s(".view"),this.labels=s(".labels"),this.card=s(".card"),this.stats=s(".stats"),this.needle=s(".c-needle"),this.loading=s(".loading"),this.panel=s(".panel");let a=s(".layers");this.rows={},this.legend=s(".legend");for(let p of I_){let x=document.createElement("label");x.className="layer"+(p.soon?" soon":""),x.innerHTML=`<input type="checkbox" ${p.soon?"disabled":""} ${i.layers[p.id]?"checked":""}><span class="sw"></span><span class="name">${ct(p.label)}</span>`,p.soon&&(x.title="Arrives when its data is in the scene"),p.id==="water"&&(this.waterRow=x),this.rows[p.id]=x,x.querySelector("input").addEventListener("change",g=>{i.layers[p.id]=g.target.checked,n.layer(p.id,g.target.checked)}),a.appendChild(x)}this.time=s("#ui-time"),this.timeOut=s("#ui-time-out"),this.date=s("#ui-date"),this.sunOut=s("#ui-sun"),this.time.addEventListener("input",()=>{i.minutes=+this.time.value,n.time()}),this.date.addEventListener("change",()=>{let p=this.date.value.split("-").map(Number);p.length===3&&p[0]&&([i.y,i.m,i.d]=p,n.time())}),s("#ui-now").addEventListener("click",()=>n.now()),this.rise=s("#ui-rise"),this.riseOut=s("#ui-rise-out"),this.speed=s("#ui-speed"),this.speedOut=s("#ui-speed-out");let o=()=>{i.live&&(i.live=!1,this.liveBox.checked=!1,n.live())};this.rise.addEventListener("input",()=>{i.rise=+this.rise.value,o(),this.syncRiver(),n.river()}),this.speed.addEventListener("input",()=>{i.speed=+this.speed.value,o(),this.syncRiver(),n.river()}),this.liveBox=s("#ui-live"),this.liveOut=s("#ui-live-out"),this.liveBox.checked=i.live,this.liveBox.addEventListener("change",()=>{i.live=this.liveBox.checked,n.live()}),this.clouds=s("#ui-clouds"),this.cloudsOut=s("#ui-clouds-out"),this.wind=s("#ui-wind"),this.windOut=s("#ui-wind-out"),this.clouds.addEventListener("input",()=>{i.clouds=+this.clouds.value,o(),this.syncSky(),n.sky()}),this.wind.addEventListener("input",()=>{i.wind=+this.wind.value,o(),this.syncSky(),n.sky()}),this.syncSky(),this.rise.addEventListener("dblclick",()=>{i.rise=0,this.syncRiver(),n.river()});let l=s(".places"),c=(p,x)=>{let g=document.createElement("button");g.type="button",g.className="chip",g.textContent=p,g.addEventListener("click",x),l.appendChild(g)};c("▶ Tour",()=>n.tour());for(let p of t.events||[]){let x=new Date(Date.parse(p.start)||0).toLocaleString("en-US",{timeZone:"America/Chicago",month:"long",year:"numeric"});p.label=`Flood of ${x}`,c(`▶ ${p.label}`,()=>n.replay(p.id)),l.lastChild.title=`${p.title} — an illustrative replay of the river, rain and sky`}c("Overview",()=>n.overview());for(let p of t.hotspots||[])c(p.title||p.id,()=>n.hotspot(p.id));this.tint=s("#ui-tint"),this.tint.addEventListener("click",p=>{let x=p.target.dataset.t;x!==void 0&&(i.tint=+x,this.syncTint(),n.tint())}),this.syncTint(),this.quality=s("#ui-quality"),this.quality.addEventListener("click",p=>{let x=p.target.dataset.q;x&&(i.quality=x,i.qualityChosen=!0,this.syncQuality(),n.quality())});let h=s("#ui-debug");h.checked=i.debug,h.addEventListener("change",()=>{i.debug=h.checked,this.stats.hidden=!i.debug,n.debug()}),this.stats.hidden=!i.debug,s("[data-act=collapse]").addEventListener("click",p=>{let x=this.panel.classList.toggle("collapsed");p.currentTarget.innerHTML=x?"+":"&#8722;"}),s(".compass").addEventListener("click",()=>n.north()),s("[data-act=help]").addEventListener("click",()=>n.help()),this.vrBtn=s("#ui-vr"),this.vrBtn.addEventListener("click",()=>n.vr()),this.measureBtn=s("#ui-measure"),this.measureHint=s("#ui-measure-hint"),this.measureBtn.addEventListener("click",()=>n.measure()),this.tourEl=s(".tourbar"),this.tourEl.addEventListener("click",p=>{let x=p.target.dataset.tour;x&&n.tourCtl(x)}),this.measureEl=s(".measure"),this.helpEl=s(".help"),this.presetEl=s("#ui-presets"),this.tlEl=s(".timeline"),this.tlSvg=s(".tl-chart"),this.histBtn=s("#ui-history"),this.histBtn.addEventListener("click",()=>n.timeline(!0)),this.tlEl.addEventListener("click",p=>{let x=p.target.closest("[data-tl]")?.dataset.tl;x==="close"&&n.timeline(!1),x==="play"&&n.tlPlay()});let u=p=>{let x=this.tlSvg.getBoundingClientRect();n.scrub(Math.min(Math.max((p.clientX-x.left)/x.width,0),1))};this.tlSvg.addEventListener("pointerdown",p=>{this.tlSvg.setPointerCapture(p.pointerId),this.tlDrag=!0,u(p)}),this.tlSvg.addEventListener("pointermove",p=>{this.tlDrag&&u(p)}),this.tlSvg.addEventListener("pointerup",()=>{this.tlDrag=!1}),this.rpEl=s(".replay"),this.rpSvg=s(".rp-chart"),this.evCard=s(".evcard"),this.rpEl.addEventListener("click",p=>{let x=p.target.closest("[data-rp]")?.dataset.rp;x&&n.replayCtl(x)});let d=(p,x)=>{let g=this.rpSvg.getBoundingClientRect();n.replaySeek(Math.min(Math.max((p.clientX-g.left)/g.width,0),1),x)};this.rpSvg.addEventListener("pointerdown",p=>{this.rpSvg.setPointerCapture(p.pointerId),this.rpDrag=!0,d(p,!1)}),this.rpSvg.addEventListener("pointermove",p=>{this.rpDrag&&d(p,!1)});let f=p=>{this.rpDrag&&(this.rpDrag=!1,d(p,!0))};if(this.rpSvg.addEventListener("pointerup",f),this.rpSvg.addEventListener("pointercancel",f),this.presetEl.addEventListener("click",p=>{let x=p.target.dataset.rise;x!==void 0&&n.preset(+x)}),s(".attr").textContent=(t.attribution||[]).join(" · "),t.stub){let p=s(".badge");p.hidden=!1,p.textContent="Stub terrain — procedural, not real data"}window.innerWidth<720&&(this.panel.classList.add("collapsed"),s("[data-act=collapse]").innerHTML="+"),this.syncRiver(),this.syncQuality()}syncTime(e,t){let i=this.state;this.time.value=i.minutes,this.timeOut.textContent=D_(i.minutes),this.date.value=`${i.y}-${String(i.m).padStart(2,"0")}-${String(i.d).padStart(2,"0")}`,this.sunOut.textContent=e>-.8?`Sun ${Math.round(e)}° up, ${F_[Math.round(t/45)%8]}`:"Sun below the horizon"}syncRiver(){let e=this.state;this.rise.value=e.rise,this.speed.value=e.speed,this.riseOut.textContent=Math.abs(e.rise)<.005?"base level":`${e.rise>0?"+":"−"}${Math.abs(e.rise).toFixed(2)} m`,this.speedOut.textContent=`${e.speed.toFixed(2)} m/s`}setRiverAvailable(e){e||(this.waterRow.classList.add("soon"),this.waterRow.title="No river data in this scene yet",this.waterRow.querySelector("input").disabled=!0,this.waterRow.querySelector("input").checked=!1,this.rise.disabled=this.speed.disabled=!0,this.rise.closest("section").querySelector(".note").textContent="This scene was packed before the river rasters (water surface, fill, flow) existed, so there is no water to draw yet.")}enableLayer(e,t){let i=this.rows[e];i.classList.remove("soon"),i.title=t||"",i.querySelector("input").disabled=!1}tip(e,t,i){let n=this.tipEl||(this.tipEl=this.view.parentElement.querySelector(".tip"));n.hidden=!e,e&&(n.textContent=e,n.style.transform=`translate(${Math.round(t+14)}px, ${Math.round(i-10)}px)`)}setPresets(e){this.presets=e,this.presetEl.innerHTML=e.map(t=>`<button type="button" class="chip small" data-rise="${t.rise}" title="${ct(t.title||"")}">${ct(t.label)}</button>`).join("")}setTimeline(e,t){this.tlChart=e,this.tlMaxLabel=t,this.histBtn.hidden=!1,this.tlSvg.innerHTML=this.chartSvg(e)+`<line class="tl-cursor" x1="0" x2="0" y1="0" y2="${e.h}"/>`}chartSvg(e){return`<path d="${e.band}" class="tl-band"/><path d="${e.line}" class="tl-line"/><circle cx="${e.max[0]}" cy="${e.max[1]}" r="3.5" class="tl-max"/><text x="${Math.min(e.max[0]+6,e.w-4)}" y="${Math.max(e.max[1]+4,11)}" class="tl-maxt" text-anchor="${e.max[0]>e.w*.7?"end":"start"}">${ct(this.tlMaxLabel||"")}</text>`}showTimeline(e){this.tlEl.hidden=!e}tlCursor(e,t,i,n){let s=this.tlSvg.querySelector(".tl-cursor");if(s){let a=(e*this.tlChart.w).toFixed(1);s.setAttribute("x1",a),s.setAttribute("x2",a)}this.tlEl.querySelector(".tl-date").textContent=t,this.tlEl.querySelector(".tl-val").textContent=i,this.tlEl.querySelector("[data-tl=play]").innerHTML=n?"&#10074;&#10074;":"&#9654;"}setLayerHelp(e){for(let[t,i]of Object.entries(e))this.rows[t]&&i&&(this.rows[t].title=String(i).replace(/[*_`#]/g,""));e.tint&&(this.tint.title=String(e.tint).replace(/[*_`#]/g,""))}tour(e,t){this.tourEl.hidden=e===null,e!==null&&(this.tourEl.querySelector(".tour-label").textContent=e,this.tourEl.querySelector("[data-tour=pause]").textContent=t?"Resume":"Pause")}replay(e,t,i){if(this.rpEl.hidden=!e,!e)return;let n=600,s=80,a=e.ms.length,o=e.t1-e.t0,l=Math.max(e.maxRise,t||0,1)*1.1,c=Math.max(e.maxRain,25),h=m=>(m-e.t0)/o*n,u=m=>s-3-Math.max(m,0)/l*(s-10);this.rpX=h;let d="";for(let m=0;m<a;m++){let b=e.rain[m];if(!(b>.05))continue;let y=h(m?(e.ms[m-1]+e.ms[m])/2:e.ms[0]),_=h(m<a-1?(e.ms[m]+e.ms[m+1])/2:e.ms[a-1]);d+=`M${y.toFixed(1)} 0h${Math.max(_-y-.6,.6).toFixed(1)}v${(b/c*s*.4).toFixed(1)}h${(-Math.max(_-y-.6,.6)).toFixed(1)}Z`}let f=e.ms.map((m,b)=>`${h(m).toFixed(1)},${u(e.rise[b]).toFixed(1)}`),p=`<path d="${d}" class="rp-rain"/><path d="M${h(e.ms[0]).toFixed(1)},${s} L${f.join(" L")} L${h(e.ms[a-1]).toFixed(1)},${s}Z" class="rp-area"/><polyline points="${f.join(" ")}" class="rp-line"/>`;t&&(p+=`<line x1="0" x2="${n}" y1="${u(t).toFixed(1)}" y2="${u(t).toFixed(1)}" class="rp-ref"/>`);for(let m of e.beats)p+=`<line x1="${h(m.ms).toFixed(1)}" x2="${h(m.ms).toFixed(1)}" y1="${s-5}" y2="${s}" class="rp-beat"/>`;p+=`<line class="rp-cursor" x1="0" x2="0" y1="0" y2="${s}"/>`,this.rpSvg.innerHTML=p;let x=t?`<span class="rp-reflab${u(t)<s*.3?" below":""}" style="top:${(u(t)/s*100).toFixed(1)}%">1 % flood (FEMA)</span>`:"",g=new Intl.DateTimeFormat("en-US",{timeZone:i,hour:"numeric",hourCycle:"h23"});for(let m=Math.ceil(e.t0/36e5)*36e5;m<e.t1;m+=36e5)+g.format(new Date(m))==0&&(x+=`<span class="rp-day" style="left:${(h(m)/n*100).toFixed(2)}%">${ct(new Date(m).toLocaleDateString("en-US",{timeZone:i,weekday:"short",month:"short",day:"numeric"}))}</span>`);this.rpEl.querySelector(".rp-marks").innerHTML=x}replayState(e,t,i,n,s,a){let o=this.rpSvg.querySelector(".rp-cursor");if(o){let f=(e*600).toFixed(1);o.setAttribute("x1",f),o.setAttribute("x2",f)}let l=this.rpEl.querySelector(".rp-date"),c=this.rpEl.querySelector(".rp-val"),h=this.rpEl.querySelector("[data-rp=play]");l.textContent!==t&&(l.textContent=t),c.textContent!==i&&(c.textContent=i);let u=this.rpEl.querySelector(".rp-gt");u.textContent!==(a||"")&&(u.textContent=a||"");let d=n?"Pause":"Play";h.getAttribute("aria-label")!==d&&(h.setAttribute("aria-label",d),h.innerHTML=n?"&#10074;&#10074;":"&#9654;"),this.rpEl.querySelector("[data-rp=speed]").textContent=`${s}×`}replayCard(e){if(!e){this.evCard.hidden=!0,this.evCard.innerHTML="";return}let t=n=>n&&typeof n.url=="string"&&/^https?:\/\//.test(n.url)?`<a href="${ct(n.url)}" target="_blank" rel="noopener noreferrer">${ct(n.label||n.url)}</a>`:n?ct(n.label||""):"",i=`<header><div><p class="kicker">Illustrative reconstruction</p><h2>${ct(e.title)}</h2><p class="sub">${ct(e.when)}</p></div><button class="icon-btn" data-act="evclose" aria-label="Hide caption" title="Hide caption">&#215;</button></header><div class="card-body">`;i+=Dc(e.caption||""),e.source&&(i+=`<p class="ev-src">Source: ${t(e.source)}</p>`),i+=`<details class="ev-method"${e.open?" open":""}><summary>How this replay was reconstructed</summary>${Dc(e.method||"")}${e.basis?`<p><strong>Peak:</strong> ${mn(e.basis)}</p>`:""}`,e.sources&&e.sources.length&&(i+='<h3>Sources</h3><ol class="sources">'+e.sources.map(n=>`<li>${t(n)}</li>`).join("")+"</ol>"),i+='<p class="note">One water level for the whole reach, not a hydraulic model; times and levels on this reach are estimates.</p></details></div>',this.evCard.innerHTML=i,this.evCard.hidden=!1,this.evCard.querySelector("[data-act=evclose]").addEventListener("click",()=>this.replayCard(null))}setMeasuring(e){this.measureBtn.classList.toggle("on",e),this.measureBtn.setAttribute("aria-pressed",e),this.measureHint.textContent=e?"Click two points on the ground":"",e||(this.measureEl.hidden=!0)}showMeasure(e){if(!e){this.measureEl.hidden=!0;return}let t=c=>Math.round(c/.3048).toLocaleString(),i=280,n=96,s=4,a=e.prof[e.prof.length-1][0]||1,o=Math.max(e.zmax-e.zmin,1),l=e.prof.map(([c,h])=>`${(s+c/a*(i-2*s)).toFixed(1)},${(n-s-(h-e.zmin)/o*(n-2*s)).toFixed(1)}`).join(" ");this.measureEl.innerHTML=`<header><h2>Measurement</h2><button class="icon-btn" data-act="mclose" aria-label="Close">&#215;</button></header>
<dl class="facts"><dt>Straight line</dt><dd>${e.horiz.toFixed(1)} m (${t(e.horiz)} ft)</dd><dt>Over the ground</dt><dd>${e.along.toFixed(1)} m</dd>
<dt>Elevation</dt><dd>${e.z0.toFixed(1)} → ${e.z1.toFixed(1)} m (${e.z1>=e.z0?"+":"−"}${Math.abs(e.z1-e.z0).toFixed(1)} m)</dd>
<dt>Range</dt><dd>${e.zmin.toFixed(1)} – ${e.zmax.toFixed(1)} m</dd><dt>Steepest</dt><dd>${e.maxSlope.toFixed(0)}°</dd></dl>
<svg class="profile" viewBox="0 0 ${i} ${n}" role="img" aria-label="Elevation profile"><polyline points="${s},${n-s} ${l} ${i-s},${n-s}" class="pf-area"/><polyline points="${l}" class="pf-line"/>
<text x="${s+2}" y="12" class="pf-t">${e.zmax.toFixed(0)} m</text><text x="${s+2}" y="${n-7}" class="pf-t">${e.zmin.toFixed(0)} m</text><text x="${i-s-2}" y="${n-7}" class="pf-t" text-anchor="end">${e.horiz.toFixed(0)} m</text></svg>
<p class="note">Elevations NAVD88 from the 1 m lidar ground (bare earth).</p>`,this.measureEl.hidden=!1,this.measureEl.querySelector("[data-act=mclose]").addEventListener("click",()=>this.on.measure(!1))}showHelp(e,t){if(!this.helpEl.hidden){this.helpEl.hidden=!0;return}let i=e||{},n=i.about||{},s=i.sources||[],a={imagery:"Imagery",elevation:"Elevation & slope tint",contours:"Contours",water:"River",buildings:"Buildings",trees:"Trees",roads_trails:"Roads & trails",flood_zones:"Flood zones"},o=`<header><h2>${ct(n.title||"About this scene")}</h2><button class="icon-btn" data-act="hclose" aria-label="Close">&#215;</button></header><div class="card-body">`;o+=Dc(n.body_md||""),i.layers_help&&(o+='<h3>Layers</h3><dl class="facts">'+Object.entries(i.layers_help).map(([l,c])=>`<dt>${ct(a[l]||l)}</dt><dd>${mn(ju(c))}</dd>`).join("")+"</dl>"),o+="<h3>Using the scene</h3><ul><li>Drag to pan, right-drag or two fingers to orbit, scroll to zoom; the compass turns north up.</li><li>Click a pin, or press ▶ Tour, for the stories; click a building for its height.</li>"+(t.events||[]).map(l=>`<li>▶ ${ct(l.label||l.title)} replays the event as an illustrative reconstruction: river level, rain, clouds, wind and sun hour by hour. Pause, change speed, drag the small hydrograph to scrub; End returns to live conditions.</li>`).join("")+"<li>Measure draws a line between two clicks with its elevation profile.</li><li>The address bar keeps the current view — copy it to share.</li></ul>",i.glossary&&i.glossary.length&&(o+='<h3>Glossary</h3><dl class="facts gloss">'+i.glossary.map(l=>`<dt>${ct(l.term)}</dt><dd>${mn(l.definition||"")}</dd>`).join("")+"</dl>"),s.length&&(o+='<h3>Sources</h3><ol class="sources">'+s.map(l=>{let c=typeof l.url=="string"&&/^https?:\/\//.test(l.url)?l.url:null,h=ct(l.title||l.id);return`<li>${c?`<a href="${ct(c)}" target="_blank" rel="noopener noreferrer">${h}</a>`:h}${l.publisher?` <span class="muted">— ${ct(l.publisher)}</span>`:""}</li>`}).join("")+"</ol>"),o+='<h3>Data and credits</h3><ul class="sources">'+(t.attribution||[]).map(l=>`<li>${ct(l)}</li>`).join("")+"<li>Tree and bridge models: made for this scene in Blender</li><li>Rendering: three.js r187 (MIT licence)</li></ul>",t.packed&&(o+=`<p class="muted">Scene packed ${ct(t.packed)}. Flood levels and the river are illustrative, not a hydraulic model.</p>`),this.helpEl.innerHTML=o+"</div>",this.helpEl.hidden=!1,this.helpEl.querySelector("[data-act=hclose]").addEventListener("click",()=>{this.helpEl.hidden=!0})}syncTint(){for(let e of this.tint.children)e.classList.toggle("on",+e.dataset.t===(this.state.tint||0))}setLegend(e){this.legend.hidden=!e,this.legend.innerHTML=e||""}syncSky(){let e=this.state;this.clouds.value=e.clouds,this.wind.value=e.wind,this.cloudsOut.textContent=`${Math.round(e.clouds)} %`,this.windOut.textContent=`${Math.round(e.wind)} mph`}syncLive(e){this.liveBox.checked=this.state.live,this.liveText=e;let t=[e.gauge,e.weather].filter(Boolean).map(ct);this.liveOut.innerHTML=t.length?`${t.join("<br>")}<br><span class="muted">${ct(e.source==="live"?"Live: USGS Water Data, Open-Meteo":"Source: "+e.source)}${this.state.live?"":" — not applied (manual sliders)"}</span>`:ct(e.source==="loading"?"Checking…":"Live data unavailable — using the sliders.")}syncQuality(){for(let e of this.quality.children)e.classList.toggle("on",e.dataset.q===this.state.quality)}setCompass(e){this.needle.setAttribute("transform",`rotate(${(-e).toFixed(1)})`)}setStats(e){this.stats.textContent=e}setLoading(e,t){if(e===null){this.loading.remove();return}this.loading.isConnected&&(this.loading.querySelector("p").textContent=e,t!==void 0&&(this.loading.querySelector(".bar i").style.width=`${Math.round(t*100)}%`))}setStream(e){let t=this.view.parentElement.querySelector(".stream");t.hidden=!e,e&&(t.textContent=e)}hideCard(){this.card.hidden=!0,this.card.innerHTML=""}showCard(e,t,i){let n=t||{},s=i&&i.sources||n.sources||[],a=[],o=h=>{if(!h)return"";let u=a.indexOf(h);return u<0&&(a.push(h),u=a.length-1),`<sup class="ref">${u+1}</sup>`},l=`<header><div><h2>${ct(n.title||e.title||e.id)}</h2>${n.subtitle?`<p class="sub">${ct(n.subtitle)}</p>`:""}</div><button class="icon-btn" data-act="close" aria-label="Close" title="Close">&#215;</button></header><div class="card-body">`;t||(l+='<p class="placeholder">The write-up for this place is still being researched. The marker shows where it is; the text will appear here once it has sources.</p>'),n.summary&&(l+=`<p class="summary">${mn(n.summary)}</p>`),e.live&&this.presets&&this.presets.length&&(l+=`<div class="presets">${this.presets.map(h=>`<button type="button" class="chip small" data-rise="${h.rise}" title="${ct(h.title||"")}">${ct(h.label)}</button>`).join("")}</div><p class="note">Flood levels are illustrative: one level for the whole reach, not a hydraulic model.</p>`),e.live&&this.tlChart&&(l+=`<div class="card-tl" title="Click to scrub the gauge record"><svg viewBox="0 0 ${this.tlChart.w} ${this.tlChart.h}" preserveAspectRatio="none" class="tl-chart small">${this.chartSvg(this.tlChart)}</svg></div><button type="button" class="chip small" data-act="tl">Open the gauge time machine ▸</button>`),e.live&&(l+=`<p class="live">${this.liveText&&this.liveText.gauge?ct(this.liveText.gauge)+(this.liveText.source==="live"?"":" — "+ct(this.liveText.source)):"No gauge reading available right now."}</p>`);for(let h of n.sections||[])l+=`<h3>${ct(h.heading||"")}</h3>${Dc(h.body_md||h.body||"")}`;n.facts&&n.facts.length&&(l+='<h3>Facts</h3><dl class="facts">'+n.facts.map(h=>`<dt>${ct(h.label)}</dt><dd>${mn(String(h.value??""))}${o(h.source_id)}</dd>`).join("")+"</dl>"),n.look_for&&n.look_for.length&&(l+="<h3>Look for</h3><ul>"+n.look_for.map(h=>`<li>${mn(ju(h))}</li>`).join("")+"</ul>"),n.illustrative&&n.illustrative.length&&(l+='<h3>Illustrative in this scene</h3><ul class="illus">'+n.illustrative.map(h=>`<li>${mn(ju(h))}</li>`).join("")+"</ul>"),a.length&&(l+='<h3>Sources</h3><ol class="sources">'+a.map(h=>{let u=s.find(x=>x.id===h)||{title:h},d=ct(u.title||u.name||u.publisher||h),f=[u.publisher&&u.title?u.publisher:"",u.accessed?`accessed ${u.accessed}`:""].filter(Boolean).map(ct).join(", "),p=typeof u.url=="string"&&/^https?:\/\//.test(u.url)?u.url:null;return`<li>${p?`<a href="${ct(p)}" target="_blank" rel="noopener noreferrer">${d}</a>`:d}${f?` <span class="muted">(${f})</span>`:""}</li>`}).join("")+"</ol>"),l+="</div>",this.card.innerHTML=l,this.card.hidden=!1,this.card.querySelector("[data-act=close]").addEventListener("click",()=>this.on.closeCard());let c=this.card.querySelector(".card-tl svg");c&&c.addEventListener("click",h=>{let u=c.getBoundingClientRect();this.on.timeline(!0),this.on.scrub((h.clientX-u.left)/u.width)}),this.card.querySelector("[data-act=tl]")?.addEventListener("click",()=>this.on.timeline(!0)),this.card.querySelectorAll("[data-rise]").forEach(h=>h.addEventListener("click",()=>this.on.preset(+h.dataset.rise))),this.card.querySelector(".card-body").scrollTop=0}};var dm="sg3d.live.v1",N_=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],gn=r=>r==null||r===""||!Number.isFinite(+r)?null:+r,Nc=class{constructor(e,t,i){this.man=e,this.store=t,this.tz=i,this.data={gauge:null,weather:null},this.source="loading"}async fetchAll(){let e=this.man.live||{},t=[];if(e.usgs&&e.usgs.sites&&e.usgs.sites.length&&t.push(fetch(`${e.usgs.base}/collections/latest-continuous/items?monitoring_location_id=USGS-${e.usgs.sites[0]}&f=json`).then(s=>s.json()).then(s=>{let a={site:e.usgs.sites[0]};for(let o of s.features||[]){let l=o.properties||{};l.parameter_code==="00065"&&(a.stage_ft=gn(l.value),a.stage_time=l.time),l.parameter_code==="72254"&&(a.velocity_fps=gn(l.value),a.velocity_time=l.time)}return["gauge",a.stage_ft===void 0&&a.velocity_fps===void 0?null:a]})),e.weather){let s=`latitude=${e.weather.lat}&longitude=${e.weather.lon}&current=temperature_2m,relative_humidity_2m,precipitation,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code,is_day&wind_speed_unit=mph&temperature_unit=fahrenheit&timezone=${encodeURIComponent(this.tz)}`;t.push(fetch(`${e.weather.base}?${s}`).then(a=>a.json()).then(a=>{let o=a.current;return["weather",o?{time:o.time,temp_f:gn(o.temperature_2m),humidity:gn(o.relative_humidity_2m),precip_mm:gn(o.precipitation),cloud:gn(o.cloud_cover),wind_mph:gn(o.wind_speed_10m),wind_dir:gn(o.wind_direction_10m),gust_mph:gn(o.wind_gusts_10m),code:gn(o.weather_code),is_day:gn(o.is_day)}:null]}))}let i=await Promise.allSettled(t),n={fetched:Date.now()};for(let s of i)s.status==="fulfilled"&&s.value[1]&&(n[s.value[0]]=s.value[1]);if(!n.gauge&&!n.weather)throw new Error("no live data reachable");return n}async load(e=!1){let t=null;try{t=JSON.parse(localStorage.getItem(dm)||"null")}catch{}if(t&&!e&&Date.now()-t.fetched<9e5)return this.data=t,this.source="live",this.data;try{let i=await this.fetchAll();t&&(i.gauge=i.gauge||t.gauge,i.weather=i.weather||t.weather),this.data=i,this.source="live";try{localStorage.setItem(dm,JSON.stringify(i))}catch{}}catch{let n=this.man.live&&this.store.has(this.man.live.snapshot)?await this.store.json(this.man.live.snapshot).catch(()=>null):null;t&&(!n||t.fetched>n.fetched)?(this.data=t,this.source="saved earlier (offline)"):n?(this.data=n,this.source="snapshot from when this file was built (offline)"):this.source="unavailable"}return this.data}time(e){if(!e)return"";let t=new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?e:e+":00");return isNaN(t)?"":t.toLocaleString("en-US",{timeZone:/[zZ]|[+-]\d\d:?\d\d$/.test(e)?this.tz:void 0,hour:"numeric",minute:"2-digit",month:"short",day:"numeric"})}describe(){let e=this.data.gauge,t=this.data.weather,i={gauge:"",weather:"",source:this.source};if(e){let n=[];if(e.stage_ft!==void 0&&e.stage_ft!==null&&n.push(`${e.stage_ft.toFixed(2)} ft (${this.time(e.stage_time)})`),e.velocity_fps!==void 0&&e.velocity_fps!==null){let s=e.velocity_time&&e.stage_time&&new Date(e.stage_time)-new Date(e.velocity_time)>108e5;n.push(`${e.velocity_fps.toFixed(2)} ft/s${s?` (older: ${this.time(e.velocity_time)})`:""}`)}i.gauge=`USGS ${e.site}: ${n.join(" · ")}`}return t&&(i.weather=`${Math.round(t.temp_f)} °F · wind ${Math.round(t.wind_mph)} mph ${N_[Math.round((t.wind_dir||0)/22.5)%16]} · clouds ${Math.round(t.cloud)} %`),i}};var Uc=class{constructor(e,t){this.store=e,this.man=t,this.ok=!1}async load(){let e=this.man.live||{};if(!this.store.has(e.history))return!1;let t=this.h=await this.store.json(e.history);this.daily=t.daily.map(i=>({t:Date.parse(i[0]+"T18:00:00Z")/1e3,max:i[1],min:i[2],vmax:i[3],vmin:i[4],date:i[0]})),this.recent=t.recent.map(i=>({t:i[0],s:i[1],v:i[2]})),this.max=t.max,this.ok=!0;try{await this.topUp(e.usgs.base,t.site)}catch{}return!0}async topUp(e,t){let i=new Date((this.recent.length?this.recent[this.recent.length-1].t:this.h.end)*1e3+1e3).toISOString(),n=async c=>{let h=[],u=`${e}/collections/continuous/items?monitoring_location_id=USGS-${t}&parameter_code=${c}&datetime=${i}/..&limit=5000&properties=time,value&f=json`;for(let d=0;d<3&&u;d++){let f=await(await fetch(u)).json();for(let x of f.features||[]){let g=+x.properties.value,m=Date.parse(x.properties.time)/1e3;Number.isFinite(g)&&Number.isFinite(m)&&h.push([m,g])}let p=(f.links||[]).find(x=>x.rel==="next");u=p&&(f.features||[]).length?p.href:null}return h},[s,a]=await Promise.all([n("00065"),n("72254")]);if(!s.length)return;let o=new Map(a.map(([c,h])=>[Math.floor(c/900),h]));for(let[c,h]of s.sort((u,d)=>u[0]-d[0]))this.recent.push({t:c,s:h,v:o.get(Math.floor(c/900))??null}),h>this.max.stage&&(this.max={t:c,stage:h});let l=this.recent[this.recent.length-1].t-14*86400;this.recent=this.recent.filter(c=>c.t>=l),this.live=!0}get start(){return this.daily.length?this.daily[0].t-43200:this.recent[0].t}get end(){return this.recent.length?this.recent[this.recent.length-1].t:this.daily[this.daily.length-1].t}at(e){let t=this.recent;if(t.length&&e>=t[0].t){let n=0,s=t.length-1;for(;s-n>1;){let h=n+s>>1;t[h].t<=e?n=h:s=h}let a=t[n],o=t[s],l=o.t>a.t?Math.min(Math.max((e-a.t)/(o.t-a.t),0),1):0,c=null;for(let h=n;h>=Math.max(0,n-200);h--)if(t[h].v!==null){c=t[h].v;break}return{stage:a.s+(o.s-a.s)*l,vel:c,exact:!0}}let i=this.daily[0];for(let n of this.daily)Math.abs(n.t-e)<Math.abs(i.t-e)&&(i=n);return{stage:i.max,vel:i.vmax,exact:!1,date:i.date}}chart(e,t){let i=this.start,n=this.end,s=[...this.daily.map(x=>[x.max,x.min]),...this.recent.map(x=>[x.s,x.s])].flat().filter(Number.isFinite),a=Math.min(...s)-.1,o=Math.max(...s)+.1,l=x=>((x-i)/(n-i)*e).toFixed(1),c=x=>(t-(x-a)/(o-a)*t).toFixed(1),h=this.recent.length?this.recent[0].t:1/0,u=this.daily.filter(x=>x.t<h&&x.max!==null),d=this.recent.filter((x,g)=>g%3===0),f=[...u.map(x=>`${l(x.t)},${c(x.max)}`),...d.map(x=>`${l(x.t)},${c(x.s)}`)],p=[...u.map(x=>`${l(x.t)},${c(x.min)}`),...d.map(x=>`${l(x.t)},${c(x.s)}`)].reverse();return{band:`M${f.join("L")}L${p.join("L")}Z`,line:`M${f.join("L")}`,max:[+l(this.max.t),+c(this.max.stage)],lo:a,hi:o,t0:i,t1:n,w:e,h:t}}};var Xu=new Float32Array(256).map((r,e)=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}),kc=class r{static async load(e,t){let i=e.manifest.buildings,n=await Ms(await e.arrayBuffer(i.asset));return new r(i,new Uint16Array(n),new Uint8Array(n),t)}constructor(e,t,i,n){this.count=e.count,this.ymin=new Float32Array(e.count).fill(1/0),this.ymax=new Float32Array(e.count).fill(-1/0),this.uPick={value:new _e(-1,-1)};let s=this.material=new wi({vertexColors:!0,roughness:.82,metalness:0});s.onBeforeCompile=a=>{a.uniforms.uPick=this.uPick,a.uniforms.uSkyCube=n.uSkyCube,a.uniforms.uHaze=n.uHaze,a.uniforms.uNight=n.uNight,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
`+Gi).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},s.customProgramCacheKey=()=>"sg-buildings-2",this.group=new ht,this.group.name="buildings";for(let a of e.chunks){let o=a.n,l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Uint16Array(o);for(let f=0;f<o;f++){let p=(a.v0+f)*6,x=(a.v0+f)*12,g=a.min[0]+t[p]*a.scale[0],m=a.min[1]+t[p+1]*a.scale[1],b=a.min[2]+t[p+2]*a.scale[2];l[f*3]=g,l[f*3+1]=m,l[f*3+2]=b,c[f*3]=Xu[i[x+6]],c[f*3+1]=Xu[i[x+7]],c[f*3+2]=Xu[i[x+8]];let y=h[f]=t[p+5];m<this.ymin[y]&&(this.ymin[y]=m),m>this.ymax[y]&&(this.ymax[y]=m)}let u=new qe;u.setAttribute("position",new Ne(l,3)),u.setAttribute("color",new Ne(c,3)),u.setAttribute("aId",new Ne(h,1)),u.computeVertexNormals(),u.computeBoundingSphere();let d=new Ge(u,s);d.castShadow=d.receiveShadow=!0,d.matrixAutoUpdate=!1,this.group.add(d)}this.ray=new Zi}pick(e,t=1/0){this.ray.ray.copy(e),this.ray.far=t;let i=this.ray.intersectObjects(this.group.children,!1)[0];return i?i.object.geometry.attributes.aId.getX(i.face.a):-1}height(e){return e>=0?this.ymax[e]-this.ymin[e]:0}setHover(e){this.uPick.value.y=e}setSelected(e){this.uPick.value.x=e}};function $u(r,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=r.getIndex(),n=r.getAttribute("position"),s=i?i.count:n.count,a=0,o=Object.keys(r.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),x=d*p;for(let m=0;m<s;m++){let b=i?i.getX(m):m,y="";for(let _=0,M=o.length;_<M;_++){let S=o[_],v=r.getAttribute(S),w=v.itemSize;for(let P=0;P<w;P++)y+=`${Math.trunc(v[u[P]](b)*p+x)},`}y in t?h.push(t[y]):(l.push(b),t[y]=a,h.push(a),a++)}let g=r.clone();for(let m in r.attributes)g.setAttribute(m,fm(r.attributes[m],l,c));for(let m in r.morphAttributes)g.morphAttributes[m]=r.morphAttributes[m].map(b=>fm(b,l,c));return g.setIndex(h),g}function Ku(r,e){if(e===du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Or||e===Ka){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===Or)for(let s=1;s<=i;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function fm(r,e,t=new Map){let i=r.isInterleavedBufferAttribute,n=i?r.data:r,s=i?n.stride:r.itemSize,a=i?t.get(n):void 0;if(a===void 0){let l=new n.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=n.array[e[c]*s+h];a=i?new n.constructor(l,s,n.meshPerAttribute):new r.constructor(l,r.itemSize,r.normalized,r.meshPerAttribute),a.setUsage(n.usage),i&&t.set(n,a)}let o=i?new r.constructor(a,r.itemSize,r.offset,r.normalized):a;return o.name=r.name,i||(o.gpuType=r.gpuType),o}function pm(r){let e=new Map,t=new Map,i=r.clone();return mm(r,i,function(n,s){e.set(s,n),t.set(n,s)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let s=n,a=e.get(n),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function mm(r,e,t){t(r,e);for(let i=0;i<r.children.length;i++)mm(r.children[i],e.children[i],t)}var Xr=class extends An{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new id(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Oc(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oc(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new gd(t)})}load(e,t,i,n){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);a=rs.resolveURL(c,this.path)}else a=rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ir(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ym){try{a[rt.KHR_BINARY_GLTF]=new xd(e)}catch(u){n&&n(u);return}s=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new ed;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new bd(s,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new vd;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new yd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function U_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Vt(r,e,t){let i=r.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qu=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Mi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Oa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ka(h),c.distance=u;break;case"spot":c=new Ua(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Nn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},ed=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(e,t,i){let n=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Mi),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(n)}},td=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(s,s)}return Promise.all(n)}},nd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}},sd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},rd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},ad=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Mi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,bt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},od=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},ld=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(s[0],s[1],s[2],Mi),Promise.all(n)}},cd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(s[0],s[1],s[2],Mi),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,bt)),Promise.all(n)}},ud=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},dd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ei:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},fd=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},pd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},md=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Oc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},gd=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==sn.TRIANGLES&&c.mode!==sn.TRIANGLE_STRIP&&c.mode!==sn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Pe,g=new C,m=new Kt,b=new C(1,1,1),y=new Yn(p.geometry,p.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&b.fromBufferAttribute(l.SCALE,M),y.setMatrixAt(M,x.compose(g,m,b));let _=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];y.instanceColor=new hn(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let v=y.geometry;_=new qe,_.name=v.name;for(let w in v.attributes)_.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)_.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)_.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let S=l[M];_.setAttribute(M,new hn(S.array,S.itemSize,S.normalized))}At.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ym="glTF",to=12,gm={JSON:1313821514,BIN:5130562},xd=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,to),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-to,s=new DataView(e,to),a=0;for(;a<n;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===gm.JSON){let c=new Uint8Array(e,to+a,o);this.content=i.decode(c)}else if(l===gm.BIN){let c=to+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Md[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Md[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=jr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},o,c,Mi,d)})})}},vd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},yd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},zc=class extends En{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,b=1-g,y=m-d+u;for(let _=0;_!==o;_++){let M=a[x+_+o],S=a[x+_+l]*h,v=a[p+_+o],w=a[p+_]*h;s[_]=b*M+y*S+g*v+m*w}return s}},k_=new Kt,_d=class extends zc{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return k_.fromArray(s).normalize().toArray(s),s}},sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xm={9728:Nt,9729:ft,9984:gl,9985:Ur,9986:Xs,9987:Ct},bm={33071:Ki,33648:wr,10497:_n},Yu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O_={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ls},Ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function z_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new wi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pn})),r.DefaultMaterial}function Zs(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Nn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function B_(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function H_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(r){let e,t=r.extensions&&r.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zu(t.attributes):e=r.indices+":"+Zu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+Zu(r.targets[i]);return e}function Zu(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Sd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W_=new Pe,wd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new U_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new za(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Zs(s,o,n),Nn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,a){i.load(rs.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Yu[n.type],o=jr[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new Ne(c,a,l))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Yu[n.type],c=jr[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),b="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,y=t.cache.get(b);y||(x=new c(o,m*f,n.count*f/h),y=new ks(x,f/h),t.cache.add(b,y)),g=new bs(y,l,d%f/h,p)}else o===null?x=new c(n.count*l):x=new c(o,d,n.count*l),g=new Ne(x,l,p);if(n.sparse!==void 0){let m=Yu.SCALAR,b=jr[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,M=new b(a[1],y,n.sparse.count*m),S=new c(a[2],_,n.sparse.count*l);o!==null&&(g=new Ne(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,w=M.length;v<w;v++){let P=M[v];if(g.setX(P,S[v*l]),l>=2&&g.setY(P,S[v*l+1]),l>=3&&g.setZ(P,S[v*l+2]),l>=4&&g.setW(P,S[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let n=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=xm[d.magFilter]||ft,h.minFilter=xm[d.minFilter]||Ct,h.wrapS=bm[d.wrapS]||_n,h.wrapT=bm[d.wrapT]||_n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==ft,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new yt(g);m.needsUpdate=!0,f(m)}),t.load(rs.resolveURL(d,s.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Nn(d,a),d.userData.mimeType=a.mimeType||V_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new wn,Si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Ji,Si.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return wi}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=n[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Mi),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ut);let h=s.alphaMode||Ju.OPAQUE;if(h===Ju.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ju.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Rt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Rt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Rt){let u=s.emissiveFactor;o.emissive=new He().setRGB(u[0],u[1],u[2],Mi)}return s.emissiveTexture!==void 0&&a!==Rt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,bt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Nn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Zs(n,u,s),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return vm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=G_(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=vm(new qe,c,t),c.mode===sn.TRIANGLE_STRIP?d=d.then(f=>Ku(f,Ka)):c.mode===sn.TRIANGLE_FAN&&(d=d.then(f=>Ku(f,Or))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?z_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,b=c[f];if(g.mode===sn.TRIANGLES||g.mode===sn.TRIANGLE_STRIP||g.mode===sn.TRIANGLE_FAN||g.mode===void 0){let y=s.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new _a(x,b):new Ge(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===sn.LINES)m=new zs(x,b);else if(g.mode===sn.LINE_STRIP)m=new zi(x,b);else if(g.mode===sn.LINE_LOOP)m=new Sa(x,b);else if(g.mode===sn.POINTS)m=new Jn(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&H_(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Nn(m,s),g.extensions&&Zs(n,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Zs(n,u[0],s),u[0];let d=new ht;s.extensions&&Zs(n,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ht(Ve.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Rn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Nn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Pe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ma(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],p=n.samplers[f.sampler],x=f.target,g=x.node,m=n.parameters!==void 0?n.parameters[p.input]:p.input,b=n.parameters!==void 0?n.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,_=d.length;y<_;y++){let M=d[y],S=f[y],v=p[y],w=x[y],P=g[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=i._createAnimationTracks(M,S,v,w,P);if(R)for(let D=0;D<R.length;D++)m.push(R[D])}let b=new Lr(s,void 0,m);return Nn(b,n),b})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,W_)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Cr:c.length>1?h=new ht:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Nn(h,s),s.extensions&&Zs(i,h,s),s.matrix!==void 0){let u=new Pe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new ht;i.name&&(s.name=n.createUniqueName(i.name)),Nn(s,i),i.extensions&&Zs(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?s.add(pm(d)):s.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof Si||d instanceof yt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ss[s.path]===Ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ss[s.path]){case Ss.weights:h=ts;break;case Ss.rotation:h=Tn;break;case Ss.translation:case Ss.scale:h=ns;break;default:i.itemSize===1?h=ts:h=ns;break}let u=n.interpolation!==void 0?O_[n.interpolation]:Is,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Ss[s.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Sd(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof Tn?_d:zc;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function q_(r,e,t){let i=e.attributes,n=new si;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=Sd(jr[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new C,l=new C;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Sd(jr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new gi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function vm(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in i){let o=Md[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return st.workingColorSpace!==Mi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Nn(r,e),q_(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?B_(r,e.targets,t):r})}var Bc=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(n,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);b[y]=_>96?_-97:_>64?_-39:_+4}for(var M=0,y=0;y<m.length;++y)b[M++]=b[y]<60?i[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,M)}function l(m,b,y,_,M,S,v){var w=m.exports.sbrk,P=_+3&-4,R=w(P*M),D=w(S.length),k=new Uint8Array(m.exports.memory.buffer);k.set(S,D);var z=b(R,_,M,D,S.length);if(z==0&&v&&v(R,P,M),y.set(k.subarray(R,R+_*M)),w(R-w(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(y){var _=y.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(y),M=u.length;M<m;++M)u[M]=f(_);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(_)}function x(m,b,y,_,M){for(var S=u[0],v=1;v<u.length;++v)u[v].pending<S.pending&&(S=u[v]);return new Promise(function(w,P){var R=new Uint8Array(y),D=++d;S.pending+=m,S.requests[D]={resolve:w,reject:P},S.object.postMessage({id:D,count:m,size:b,source:R,mode:_,filter:M},[R.buffer])})}function g(m){var b=m.data;self.ready.then(function(y){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);l(y,y.exports[b.mode],_,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,y,_,M){l(s,s.exports.meshopt_decodeVertexBuffer,m,b,y,_,s.exports[c[M]])},decodeIndexBuffer:function(m,b,y,_){l(s,s.exports.meshopt_decodeIndexBuffer,m,b,y,_)},decodeIndexSequence:function(m,b,y,_){l(s,s.exports.meshopt_decodeIndexSequence,m,b,y,_)},decodeGltfBuffer:function(m,b,y,_,M,S){l(s,s.exports[h[M]],m,b,y,_,s.exports[c[S]])},decodeGltfBufferAsync:function(m,b,y,_,M){return u.length>0?x(m,b,y,h[_],c[M]):a.then(function(){var S=new Uint8Array(m*b);return l(s,s.exports[h[_]],S,m,b,y,s.exports[c[M]]),S})}}})();var _m={live_oak:{base:.22,w:1,cone:0,lump:.2,squash:.85},cedar_elm:{base:.32,w:.92,cone:.15,lump:.18,squash:1},ashe_juniper:{base:.1,w:.85,cone:.55,lump:.26,squash:1},bald_cypress:{base:.22,w:.75,cone:.85,lump:.1,squash:1},pecan:{base:.38,w:.95,cone:.1,lump:.18,squash:1},sycamore:{base:.35,w:1,cone:.05,lump:.24,squash:.95}},Ed=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4);function j_(r,e){let t=e>0?new Pa(1,e):new La(1,0);t.deleteAttribute("normal"),t.deleteAttribute("uv"),t=$u(t);let i=t.attributes.position;for(let n=0;n<i.count;n++){let s=i.getX(n),a=i.getY(n),o=i.getZ(n),l=a*.5+.5,c=1+r.lump*.5*(Math.sin(3.1*s+1.7*a+.5)+Math.sin(2.3*o+4.1*a+1.1))*(e>0?1:.4),h=r.w*c*Ve.lerp(1,Math.max(.05,(1-l)*1.5),r.cone)*(a<-.5?.85:1);i.setXYZ(n,s*h,r.base+l*(1-r.base)*r.squash,o*h)}return t}function Mm(r,e){let t=_m[r]||_m.cedar_elm,i=[j_(t,e?1:0)];if(e){let d=t.base+.12,f=new Hs(.045,.07,d,5,1,!0).translate(0,d/2,0);f.deleteAttribute("uv"),f.deleteAttribute("normal"),i.push($u(f))}let n=0,s=0;for(let d of i)n+=d.attributes.position.count,s+=d.index.count;let a=new Float32Array(n*3),o=new Float32Array(n*3),l=new Uint16Array(s),c=0,h=0;i.forEach((d,f)=>{a.set(d.attributes.position.array,c*3);for(let p=0;p<d.attributes.position.count;p++)o.set(f===0?[1,1,1]:[.45,.36,.3],(c+p)*3);for(let p=0;p<d.index.count;p++)l[h+p]=d.index.array[p]+c;c+=d.attributes.position.count,h+=d.index.count});let u=new qe;return u.setAttribute("position",new Ne(a,3)),u.setAttribute("color",new Ne(o,3)),u.setIndex(new Ne(l,1)),u.computeVertexNormals(),u}var Em="float sgIgn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }";function Sm(r,e,t,i,n,s=e.uTreeFade){return r.onBeforeCompile=a=>{a.uniforms.uWind=e.uWind,a.uniforms.uSkyCube=e.uSkyCube,a.uniforms.uHaze=e.uHaze,a.uniforms.uTreeFade=s,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
`+Em+Gi).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+(n?"if (sgIgn(gl_FragCoord.xy) < vFade) discard;":"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},r.customProgramCacheKey=()=>t,r}var X_=`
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
}`,$_=`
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
${Em}
vec4 cells(sampler2D t) {
  return texture(t, (vCellAB.xy + vQ) / 8.0) * vW.x + texture(t, (vCellAB.zw + vQ) / 8.0) * vW.y + texture(t, (vCellC + vQ) / 8.0) * vW.z;
}
${Gi}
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
}`;function wm(r,e){let t=new yt(r);return t.flipY=!1,t.premultiplyAlpha=!1,t.colorSpace=e?bt:ci,t.minFilter=Ct,t.generateMipmaps=!0,t.needsUpdate=!0,t}function K_(r,e){return new Mt({uniforms:{uAlbedo:{value:e.imp.albedo},uNormal:{value:e.imp.normal},uCentre:{value:new C().fromArray(e.centre)},uRadius:{value:e.radius},uTreeFade:e.fade,uFadeOn:{value:e.prims?1:0},uSunDir:r.uSunDir,uSunColor:r.uSunColor,uAmbient:r.uAmbient,uSkyCube:r.uSkyCube,uHaze:r.uHaze},vertexShader:X_,fragmentShader:$_})}function Hc(r,e,t,i){let n=new Yn(r,e,t);return n.instanceMatrix.setUsage(ec),n.count=0,n.frustumCulled=!1,n.castShadow=i,n.receiveShadow=!0,n}function Gc(r){let e=new hn(new Float32Array(r*3),3);return e.setUsage(ec),e}var Vc=class r{static async load(e,t,i,n){let s=e.manifest.trees,a=new Uint8Array(await Ms(await e.arrayBuffer(s.instances.asset))),o=s.meta&&s.meta.species||{},l={},c=new Xr().setMeshoptDecoder(Bc);for(let h of s.species){let u=o[h.name];if(!u)continue;let d={h_ref:u.h_ref,centre:u.centre,radius:u.radius};try{if(e.has(h.mesh)){let f=await c.parseAsync(await e.arrayBuffer(h.mesh),"");f.scene.updateMatrixWorld(!0),d.prims=[],f.scene.traverse(p=>{p.isMesh&&d.prims.push({geometry:p.geometry.clone().applyMatrix4(p.matrixWorld),material:p.material,leaf:p.material.alphaTest>0||p.material.transparent})}),d.prims.length||delete d.prims}if(d.prims&&e.has(h.lod1)){let f=await c.parseAsync(await e.arrayBuffer(h.lod1),"");f.scene.updateMatrixWorld(!0),d.lod1=[],f.scene.traverse(p=>{p.isMesh&&d.lod1.push({geometry:p.geometry.clone().applyMatrix4(p.matrixWorld),material:p.material,leaf:p.material.alphaTest>0||p.material.transparent||/leaf|leaves|foliage/i.test(p.material.name||"")})}),d.lod1.length||delete d.lod1}if(h.impostor&&e.has(h.impostor.albedo)&&e.has(h.impostor.normal)){let f={premultiplyAlpha:"none",colorSpaceConversion:"none"},[p,x]=await Promise.all([e.imageBitmap(h.impostor.albedo,f),e.imageBitmap(h.impostor.normal,f)]);d.imp={albedo:wm(p,!0),normal:wm(x,!1)}}}catch(f){console.warn("tree assets failed",h.name,f)}l[h.id]=d}return new r(s,a,t,i,n,l)}constructor(e,t,i,n,s,a){let o=e.instances.count,l=bi(e.instances.bounds,s),c=new DataView(t.buffer,t.byteOffset,t.byteLength);this.n=o,this.x=new Float32Array(o),this.y=new Float32Array(o),this.z=new Float32Array(o),this.h=new Float32Array(o),this.r=new Float32Array(o),this.c=new Float32Array(o),this.s=new Float32Array(o),this.col=new Float32Array(o*3),this.tint=new Float32Array(o*3),this.sp=new Uint8Array(o);for(let d=0,f=0;d<o;d++,f+=11){let p=l.x0+c.getUint16(f,!0)/65535*l.w,x=l.z0+c.getUint16(f+2,!0)/65535*l.h;this.x[d]=p,this.z[d]=x,this.y[d]=n.sample(p,x)-.15,this.h[d]=t[f+4]*.25,this.r[d]=t[f+5]*.1,this.sp[d]=t[f+6];let g=t[f+7]/255*Math.PI*2;this.c[d]=Math.cos(g),this.s[d]=Math.sin(g);let m=Ed(t[f+8]/255),b=Ed(t[f+9]/255),y=Ed(t[f+10]/255),_=Math.max(.2126*m+.7152*b+.0722*y,.02);[m,b,y].forEach((M,S)=>{this.col[d*3+S]=Math.max(0,_+(M-_)*1.35)*.8,this.tint[d*3+S]=Ve.clamp(1+.3*(M/_-1),.6,1.6)})}let h=new Uint32Array(256);for(let d=0;d<o;d++)h[this.sp[d]]++;let u=Sm(new wi({vertexColors:!0,roughness:.92,metalness:0}),i,"sg-trees-ph-1",1,!1);this.group=new ht,this.group.name="trees",this.species=[],this.kinds={};for(let d of e.species){let f=Math.max(1,h[d.id]),p=a[d.id]||{},x={href:p.h_ref||1,fade:{value:new _e(70,90)}};p.fade=x.fade;let g=(m,b)=>{let y=m.map(M=>{let S=M.material.clone();return S.map&&(S.map.anisotropy=4),M.leaf&&(S.alphaToCoverage=!0,S.side=Ut),Hc(M.geometry,Sm(S,i,`sg-tree-${b}-${d.name}-${M.leaf?"leaf":"bark"}`,p.h_ref,!!p.imp,x.fade),f,!0)});for(let M of y.slice(1))M.instanceMatrix=y[0].instanceMatrix;let _=Gc(f);return m.forEach((M,S)=>{M.leaf&&(y[S].instanceColor=_)}),{kind:"glb",meshes:y,mat:y[0].instanceMatrix,col:_}};if(p.prims){if(x.near=g(p.prims,"lod0"),p.lod1){let m=p.lod1.map((b,y)=>({...b,material:(p.prims.find(_=>_.leaf===b.leaf)||p.prims[Math.min(y,p.prims.length-1)]).material}));x.mid=g(m,"lod1")}}else{let m=Hc(Mm(d.name,!0),u,f,!0);m.instanceColor=Gc(f),x.near={kind:"ph",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}if(p.imp){let m=Hc(new dn(2,2),K_(i,p),f,!1);m.instanceColor=Gc(f),x.far={kind:"imp",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}else{let m=Hc(Mm(d.name,!1),u,f,!1);m.instanceColor=Gc(f),x.far={kind:"ph",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}for(let m of[x.near,x.mid,x.far])if(m)for(let b of m.meshes)this.group.add(b);this.kinds[d.name]=`${x.near.kind}${x.mid?"+lod1":""}/${x.far.kind}`,this.species[d.id]=x}this.U=i,this.near=230,this.far=1400,this.glb=55,this.glbFar=150,this.last=new C(1e9,0,0),this.at=-1e9,this.visible=!0,this.stats={near:0,far:0}}setRange(e,t,i,n){this.near=e,this.far=t,this.glb=i||this.glb,this.glbFar=n||this.glbFar,this.at=-1e9;for(let s of this.species)if(s){let a=s.mid?this.glbFar:this.glb;s.fade.value.set(a*.78,a)}this.U.uTreeFade.value.set(this.glb*.78,this.glb)}_put(e,t,i,n,s){let a=e.n++,o=e.mat.array,l=a*16,c=(i?this.h[t]/n:this.h[t])*s,h=i?c:this.r[t]*s,u=this.c[t],d=this.s[t];o[l]=u*h,o[l+1]=0,o[l+2]=-d*h,o[l+3]=0,o[l+4]=0,o[l+5]=c,o[l+6]=0,o[l+7]=0,o[l+8]=d*h,o[l+9]=0,o[l+10]=u*h,o[l+11]=0,o[l+12]=this.x[t],o[l+13]=this.y[t],o[l+14]=this.z[t],o[l+15]=1;let f=i?this.tint:this.col,p=e.col.array;p[a*3]=f[t*3],p[a*3+1]=f[t*3+1],p[a*3+2]=f[t*3+2]}update(e,t){if(!this.visible||t-this.at<300&&e.distanceToSquared(this.last)<16)return!1;this.at=t,this.last.copy(e);let i=this.far*.8,n=this.far*this.far;for(let o of this.species)o&&(o.near.n=0,o.far.n=0,o.mid&&(o.mid.n=0));let s=0,a=0;for(let o=0;o<this.n;o++){let l=this.x[o]-e.x,c=this.y[o]-e.y,h=this.z[o]-e.z,u=l*l+c*c+h*h;if(u>n)continue;let d=this.species[this.sp[o]];if(!d)continue;let f=Math.sqrt(u),p=f>i?1-(f-i)/(this.far-i):1,x=d.near.kind==="glb",g=d.mid?this.glbFar:this.glb,m=x?g:this.near,b=x&&d.far.kind==="imp"?g*.78:m;f<m&&(this._put(d.mid&&f>=this.glb?d.mid:d.near,o,x,d.href,1),s++),f>=b&&(this._put(d.far,o,d.far.kind==="imp",d.href,p),a++)}for(let o of this.species)if(o){for(let l of[o.near,o.mid,o.far])if(l){for(let c of l.meshes)c.count=l.n;l.mat.clearUpdateRanges(),l.mat.addUpdateRange(0,l.n*16),l.mat.needsUpdate=!0,l.col.clearUpdateRanges(),l.col.addUpdateRange(0,l.n*3),l.col.needsUpdate=!0}}return this.stats.near=s,this.stats.far=a,!0}setVisible(e){this.visible=e,this.group.visible=e,this.at=-1e9}};function Y_(r,e){let t=r.onBeforeCompile;return r.onBeforeCompile=(i,n)=>{t&&t(i,n),i.uniforms.uSkyCube=e.uSkyCube,i.uniforms.uHaze=e.uHaze,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWpH;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWpH = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWpH;
`+Gi).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWpH);`)},r.customProgramCacheKey=()=>"sg-model-haze-"+r.type+(r.map?"m":"")+(r.alphaTest>0?"a":""),r}async function Tm(r,e,t){let i=(r.manifest.models||[]).filter(a=>r.has(a.asset));if(!i.length)return null;let n=new Xr().setMeshoptDecoder(Bc),s=new ht;s.name="models";for(let a of i)try{let o=await n.parseAsync(await r.arrayBuffer(a.asset),"");o.scene.name=a.id,o.scene.traverse(l=>{l.isMesh&&(l.castShadow=l.receiveShadow=!0,t&&Y_(l.material,t))}),s.add(o.scene)}catch(o){console.warn("model failed",a.id,o)}return e.add(s),s}var J_=`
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
}`,Z_=`
varying float vA;
void main() { gl_FragColor = vec4(0.78, 0.82, 0.86, vA); }`,Wc=class{constructor(e,t,i=9e3,n=45){let s=new Float32Array(i*8),a=new Float32Array(i*2);for(let c=0;c<i;c++){let h=[Math.random(),Math.random(),Math.random(),Math.random()];s.set(h,c*8),s.set(h,c*8+4),a[c*2+1]=1}let o=new qe;o.setAttribute("position",new Ne(new Float32Array(i*6),3)),o.setAttribute("aSeed",new Ne(s,4)),o.setAttribute("aEnd",new Ne(a,1)),this.u={uCam:{value:new C},uTime:{value:0},uAmt:{value:0},uBox:{value:n},uWind:t.uWind,uNight:t.uNight};let l=new Mt({uniforms:this.u,vertexShader:J_,fragmentShader:Z_,transparent:!0,depthWrite:!1});this.mesh=new zs(o,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.visible=!1,e.add(this.mesh)}setRate(e){let t=e>.1?Math.min(1,.06+Math.pow(e/30,.8)):0;this.u.uAmt.value=t,this.mesh.visible=t>0}update(e,t){this.mesh.visible&&(this.u.uCam.value.setFromMatrixPosition(e.matrixWorld),this.u.uTime.value=t%3600)}};var Q_=r=>typeof r=="number"&&Number.isFinite(r)?r:null;function Am(r){let e=(r.series||[]).map(a=>({...a,ms:Date.parse(a.t)})).filter(a=>Number.isFinite(a.ms)).sort((a,o)=>a.ms-o.ms),t=a=>{let o=e.map(c=>Q_(c[a])),l=null;for(let c=0;c<o.length;c++)o[c]===null?o[c]=l:l=o[c];l=null;for(let c=o.length-1;c>=0;c--)o[c]===null?o[c]=l:l=o[c];return o},i=t("cloud"),n=Math.max(0,...i.filter(a=>a!==null)),s={ev:r,ms:e.map(a=>a.ms),rise:t("rise").map(a=>a??0),rain:t("rain_mm_h").map(a=>Math.max(0,a??0)),cloud:i.map(a=>a===null?null:n<=1.0001?a*100:a),wind:t("wind_mph"),windDir:t("wind_dir"),stage:t("stage_ft_georgetown"),q:t("q_cfs_georgetown")};return s.t0=Date.parse(r.start)||s.ms[0],s.t1=Date.parse(r.end)||s.ms[s.ms.length-1],s.t1>s.t0||(s.t0=s.ms[0],s.t1=s.ms[s.ms.length-1]),s.beats=(r.beats||[]).map(a=>({...a,ms:Date.parse(a.t)})).filter(a=>Number.isFinite(a.ms)).sort((a,o)=>a.ms-o.ms),s.maxRise=Math.max(0,...s.rise),s.maxRain=Math.max(0,...s.rain),s.peakMs=Date.parse(r.peak&&r.peak.t)||s.ms[s.rise.indexOf(s.maxRise)],s}function Rm(r,e){let t=r.ms,i=t.length,n=0,s=0;if(e<=t[0])n=0,s=0;else if(e>=t[i-1])n=i-2,s=1;else{let h=0,u=i-1;for(;u-h>1;){let d=h+u>>1;t[d]<=e?h=d:u=d}n=h,s=(e-t[h])/(t[u]-t[h]||1)}n=Math.max(0,Math.min(n,i-2));let a=h=>{let u=h[n],d=h[n+1];return u===null||d===null?(s<.5?u:d)??u??d:u+(d-u)*s},o=null,l=r.windDir[n],c=r.windDir[n+1];if(l!==null&&c!==null){let h=(c-l+540)%360-180;o=(l+h*s+360)%360}else o=l??c;return{rise:a(r.rise),rain:a(r.rain),cloud:a(r.cloud),wind:a(r.wind),windDir:o,stage:a(r.stage),q:a(r.q)}}function Cm(r,e){let t=-1;for(let i=0;i<r.beats.length;i++)r.beats[i].ms<=e+1&&(t=i);return t}function Qs(r,e,t,i,{order:n=990,depthTest:s=!1}={}){let a=document.createElement("canvas");a.width=t,a.height=i;let o=a.getContext("2d"),l=new Bi(a);l.colorSpace=bt,l.anisotropy=4;let c=new Rt({map:l,transparent:!0,depthTest:s,depthWrite:!1,toneMapped:!1}),h=new Ge(new dn(r,e),c);return h.renderOrder=n,h.frustumCulled=!1,{mesh:h,canvas:a,g:o,tex:l,mat:c,w:t,h:i}}function Wi(r,e,t,i,n,s){r.beginPath(),r.moveTo(e+s,t),r.arcTo(e+i,t,e+i,t+n,s),r.arcTo(e+i,t+n,e,t+n,s),r.arcTo(e,t+n,e,t,s),r.arcTo(e,t,e+i,t,s),r.closePath()}var ls=768,$r=1024,Pm=.3,Td=.4,Lm=[["river","River"],["view","View"],["places","Places"],["replay","Replay"]],St={bg:"rgba(11,17,20,0.92)",fg:"#e9eff1",mute:"#a9b8bd",acc:"#5eead4",btn:"#1c262b",hov:"#2b3a41",on:"#115e59"},xn=(r,e)=>`${r} ${e}px system-ui, -apple-system, sans-serif`,Ad=r=>String(r||"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_`#>]/g,"").replace(/\s+/g," ").trim();function rn(r,e,t,i,n,s,a){let o=Ad(e).split(" "),l="",c=0;for(let h=0;h<o.length;h++){let u=l?l+" "+o[h]:o[h];if(r.measureText(u).width>n&&l){if(++c>=a)return r.fillText(l+" …",t,i),i+s;r.fillText(l,t,i),i+=s,l=o[h]}else l=u}return l&&(r.fillText(l,t,i),i+=s),i}var qc=class{constructor(e,t){this.vrm=e,this.ctl=t,this.P=Qs(Pm,Td,ls,$r,{order:995}),this.P.mesh.visible=!1,e.dolly.add(this.P.mesh),this.tab="river",this.items=[],this.hover=null,this.drag=null,this.dirty=!0,this.redrawAt=0,this.sel=0,this.cards=new Map,this.cursor=new Ge(new Bs(.004,16),new Rt({color:6220500,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.cursor.position.z=.001,this.cursor.renderOrder=996,this.cursor.visible=!1,this.P.mesh.add(this.cursor);let i=new qe().setFromPoints([new C(0,0,0),new C(0,0,-1)]);this.ray=new zi(i,new Ji({color:6220500,transparent:!0,opacity:.7,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ray.matrixAutoUpdate=!1,this.ray.visible=!1,this.ray.renderOrder=996,this.ray.frustumCulled=!1,e.dolly.add(this.ray),this.rc=new Zi,this._o=new C,this._d=new C,this._m=new Pe,this.hit=null}get open(){return this.P.mesh.visible}toggle(e=!this.open){this.P.mesh.visible=e,this.ray.visible=!1,this.cursor.visible=!1,this.drag=null,this.hover=null,e&&(this.sel=this.vrm.i,this.ctl.replay.get()&&(this.tab="replay"),this.dirty=!0,this.place(0,!0))}place(e,t){let i=this.vrm.hands.left,n=this.P.mesh;if(!i.ok)return;let s=this._o.setFromMatrixPosition(i.grip);s.y+=Td/2+.06,t?n.position.copy(s):n.position.lerp(s,Math.min(1,e*14)),n.updateMatrixWorld(),n.lookAt(this.vrm.head)}point(e){if(this.hit=null,!this.open||!e.ok)return this.ray.visible=!1,this.cursor.visible=!1,null;let t=this.vrm.dolly.matrixWorld;this._o.setFromMatrixPosition(e.ray).applyMatrix4(t);let i=e.ray.elements;this._d.set(-i[8],-i[9],-i[10]).transformDirection(t),this.rc.set(this._o,this._d),this.rc.near=0,this.rc.far=1/0,this.P.mesh.updateMatrixWorld();let n=this.rc.intersectObject(this.P.mesh,!1)[0],s=.6;if(n&&n.uv){let o=n.uv.x*ls,l=(1-n.uv.y)*$r;this.hit={px:o,py:l,item:this.items.find(c=>o>=c.x&&o<=c.x+c.w&&l>=c.y&&l<=c.y+c.h)||null},s=n.distance/this.vrm.s,this.cursor.position.set((n.uv.x-.5)*Pm,(n.uv.y-.5)*Td,.001),this.cursor.visible=!0}else this.cursor.visible=!1;this.ray.matrix.copy(e.ray).multiply(this._m.makeScale(1,1,s)),this.ray.matrixWorldNeedsUpdate=!0,this.ray.visible=!0;let a=this.hit&&this.hit.item?this.hit.item.key:null;return a!==this.hover&&(this.hover=a,this.dirty=!0),this.hit}press(e){let t=this.hit&&this.hit.item;if(t){if(this.vrm._haptic(e,.2,12),t.slider){this.drag=t,this._slide(t,this.hit.px);return}t.act&&t.act(),this.dirty=!0}}dragTo(){this.drag&&this.hit&&this._slide(this.drag,this.hit.px)}release(){this.drag&&this.drag.slider.done&&this.drag.slider.done(),this.drag=null,this.dirty=!0}_slide(e,t){let i=e.slider,n=Math.min(1,Math.max(0,(t-e.x-14)/(e.w-28))),s=i.min+(i.max-i.min)*n;i.step&&(s=Math.round(s/i.step)*i.step),s!==i.get()&&(i.set(s,n),this.dirty=!0)}update(e){this.open&&(this.place(e,!1),this.redrawAt-=e,(this.redrawAt<=0||this.dirty&&this.redrawAt<.43)&&(this.draw(),this.redrawAt=.5,this.dirty=!1))}draw(){let e=this.P.g,t=this.items=[];e.clearRect(0,0,ls,$r),e.fillStyle=St.bg,Wi(e,4,4,ls-8,$r-8,30),e.fill(),e.textBaseline="middle";let i=(d,f,p,x,g,m,b,y={})=>{let _={key:d,x:f,y:p,w:x,h:g,act:b,slider:y.slider};return t.push(_),e.fillStyle=y.on?St.on:this.hover===d?St.hov:St.btn,Wi(e,f,p,x,g,14),e.fill(),y.on&&(e.strokeStyle=St.acc,e.lineWidth=3,Wi(e,f+1.5,p+1.5,x-3,g-3,13),e.stroke()),e.fillStyle=y.dim?St.mute:St.fg,e.font=xn(600,y.px||28),e.textAlign="center",e.fillText(m,f+x/2,p+g/2+1,x-16),e.textAlign="left",_},n=(d,f,p,x,g,m)=>{let b=i(d,f,p,x,56,"",null,{slider:g}),y=Math.min(1,Math.max(0,(g.get()-g.min)/(g.max-g.min)));if(e.fillStyle="#33434a",Wi(e,f+14,p+24,x-28,8,4),e.fill(),e.fillStyle=St.acc,Wi(e,f+14,p+24,(x-28)*y,8,4),e.fill(),m){e.fillStyle="#f59e0b";for(let _ of m)e.fillRect(f+14+(x-28)*_-1.5,p+12,3,32)}return e.beginPath(),e.arc(f+14+(x-28)*y,p+28,this.drag===b||this.hover===d?17:14,0,Math.PI*2),e.fillStyle=St.fg,e.fill(),b},s=(d,f,p,x=26,g=St.mute,m=600)=>{e.font=xn(m,x),e.fillStyle=g,e.fillText(d,f,p)},a=this.ctl.rain?[...Lm,["rain","Rain"]]:Lm,o=(ls-40-(a.length-1)*10)/a.length;a.forEach(([d,f],p)=>i("tab:"+d,20+p*(o+10),20,o,62,f,()=>{this.tab=d},{on:this.tab===d,px:a.length>4?24:27}));let l=this.ctl,c=28,h=ls-56,u=120;if(this.tab==="river"&&(s("Flood level",c,u,30,St.fg),e.textAlign="right",s(l.rise.text(),ls-c,u,28,St.acc),e.textAlign="left",u+=30,n("rise",c,u,h,{...l.rise}),u+=84,s("Presets",c,u),u+=26,l.presets.forEach((d,f)=>i("pre:"+f,c+f%2*(h/2+6),u+Math.floor(f/2)*76,h/2-6,64,d.label,()=>l.preset(d.rise),{px:26})),u+=Math.ceil(l.presets.length/2)*76+24,i("live",c,u,h,64,l.live.get()?"Live gauge: on":"Live gauge: off",()=>l.live.set(!l.live.get()),{on:l.live.get()}),u+=98,e.font=xn(500,26),e.fillStyle=St.mute,u=rn(e,l.live.text()||"No live gauge reading right now.",c,u,h,36,4),u+=18,e.fillStyle=St.mute,e.font=xn(500,23),rn(e,"Illustrative: one level for the whole reach, not a hydraulic model. Presets follow FEMA flood levels at the gauge.",c,u,h,32,3)),this.tab==="rain"&&l.rain){let d=l.rain,f=d.on();s("Where does my rain go?",c,u,30,St.fg),u+=30,i("rain:on",c,u,h,72,f?"Rain drop tool: on":"Rain drop tool: off",()=>d.set(!f),{on:f,px:28}),u+=92,e.font=xn(500,25),e.fillStyle=St.mute,u=rn(e,f?"Point the right controller at the ground and pull the trigger: a raindrop runs downhill to the river. (Teleport is paused while the tool is on.)":"Switch the tool on, then point at the ground and pull the trigger.",c,u,h,34,4),u+=16;let p=d.lines();if(p.length){e.font=xn(600,27),e.fillStyle=St.fg;for(let x of p)u=rn(e,x,c,u,h,38,3)+6;u+=10,i("rain:clear",c,u,h/2-6,60,"Clear",()=>d.clear(),{px:26})}}if(this.tab==="view"){s("Time of day",c,u,30,St.fg),u+=34,s(l.time.text(),c,u,25),u+=26,n("time",c,u,h-130,{...l.time}),i("now",ls-c-116,u,116,56,"Now",()=>l.time.now(),{px:26}),u+=84,s("Layers",c,u),u+=24;let d=l.layers();d.forEach((p,x)=>i("lay:"+p.id,c+x%2*(h/2+6),u+Math.floor(x/2)*66,h/2-6,56,p.label,()=>l.setLayer(p.id,!p.on),{on:p.on,px:24})),u+=Math.ceil(d.length/2)*66+22,s("Quality (VR)",c,u),u+=24,[["vrlow","Faster"],["vr","Standard"],["vrhigh","Sharper"]].forEach(([p,x],g)=>i("q:"+p,c+g*(h/3+3),u,h/3-6,56,x,()=>l.quality.set(p),{on:l.quality.get()===p,px:25})),u+=88,s("Comfort",c,u),u+=24;let f=this.vrm;i("vig",c,u,h/3-6,56,"Vignette",()=>{f.vignette=!f.vignette},{on:f.vignette,px:25}),i("seat",c+h/3+3,u,h/3-6,56,"Seated",()=>f.toggleSeated(),{on:f.seated,px:25}),i("help",c+2*(h/3+3),u,h/3-6,56,"Controls",()=>f.showHelp(30),{px:25})}if(this.tab==="places"){let d=this.vrm.spots;d.forEach((p,x)=>i("spot:"+x,c,u+x*70,h-170,60,p.title||p.id,()=>{this.sel=x},{on:this.sel===x,px:26})),d.forEach((p,x)=>i("go:"+x,ls-c-160,u+x*70,160,60,"Go there",()=>{this.sel=x,this.vrm.jumpHotspot(x)},{px:25})),u+=d.length*70+20;let f=d[this.sel];if(f){this.cards.has(f.id)||(this.cards.set(f.id,void 0),l.card(f).then(x=>{this.cards.set(f.id,x||null),this.dirty=!0}));let p=this.cards.get(f.id);if(s(Ad(p&&p.title||f.title),c,u,32,St.fg,700),u+=40,p&&p.subtitle&&(e.font=xn(500,25),e.fillStyle=St.acc,u=rn(e,p.subtitle,c,u,h,32,2)+6),e.font=xn(500,26),e.fillStyle=St.fg,p===void 0)rn(e,"Loading…",c,u,h,36,1);else if(!p)rn(e,"The write-up for this place is still being researched.",c,u,h,36,2);else{let x=Math.max(2,Math.floor(($r-30-u)/36)),g=[p.summary,...(p.sections||[]).map(m=>`${m.heading?m.heading+": ":""}${m.body_md||m.body||""}`)].filter(Boolean).join("  ");rn(e,g,c,u,h,36,x)}}}if(this.tab==="replay"){let d=l.replay,f=d.get(),p=this.vrm.rpState,x=this.vrm.rpCard;if(!d.events.length)s("No flood replay in this scene.",c,u+10,28,St.fg);else if(!f)s(d.events[0].title||"Flood replay",c,u,30,St.fg,700),u+=40,e.font=xn(500,25),e.fillStyle=St.mute,u=rn(e,"River level, rain, clouds, wind and sun follow the event hour by hour, pausing at each moment worth a closer look. Illustrative reconstruction. At life size you float on the water.",c,u,h,34,5)+20,i("rp:start",c,u,h,72,"▶  Start the replay",()=>d.start(),{px:30});else{s("Illustrative reconstruction",c,u,23,St.acc),u+=38,s(p?p.date:"",c,u,32,St.fg,700),u+=40,e.font=xn(500,24),e.fillStyle=St.mute,p&&(u=rn(e,p.val,c,u,h,32,2),p.gt&&(u=rn(e,p.gt,c,u,h,32,2))),u+=10;let g=f.E,m=g.beats.map(y=>(y.ms-g.t0)/(g.t1-g.t0));n("rp:seek",c,u,h,{min:0,max:1,get:()=>(f.t-g.t0)/(g.t1-g.t0),set:y=>d.seek(y,!1),done:()=>d.seek((f.t-g.t0)/(g.t1-g.t0),!0)},m),u+=80;let b=(h-20)/3;i("rp:play",c,u,b,64,f.playing?"❚❚ Pause":"▶ Play",()=>d.ctl("play"),{px:27}),i("rp:speed",c+b+10,u,b,64,`Speed ${f.speed}×`,()=>d.ctl("speed"),{px:27}),i("rp:end",c+2*(b+10),u,b,64,"End",()=>d.ctl("end"),{px:27}),u+=96,x&&(s(Ad(x.title),c,u,29,St.fg,700),u+=38,e.font=xn(500,25),e.fillStyle=St.fg,rn(e,x.caption,c,u,h,34,Math.max(2,Math.floor(($r-30-u)/34))))}}this.P.tex.needsUpdate=!0}};var cs=1024,ws=560,Kr=(r,e)=>`${r} ${e}px system-ui, -apple-system, sans-serif`;function Im(r,e,t,i,n,s,a){let o=String(e||"").replace(/\s+/g," ").trim().split(" "),l="",c=0;for(let h of o){let u=l?l+" "+h:h;if(r.measureText(u).width>n&&l){if(++c>=a)return r.fillText(l+" …",t,i),i+s;r.fillText(l,t,i),i+=s,l=h}else l=u}return l&&(r.fillText(l,t,i),i+=s),i}var jc=class{constructor(e){this.vrm=e,this.P=Qs(.92,.92*ws/cs,cs,ws,{order:994}),this.P.mesh.visible=!1,e.dolly.add(this.P.mesh),this.target=new C,this.dirty=!1,this.at=0,this._v=new C}show(e){e&&!this.P.mesh.visible&&(this._retarget(),this.P.mesh.position.copy(this.target),this.dirty=!0),this.P.mesh.visible=e}_retarget(){let e=this.vrm,t=e.headL.elements,i=this._v.set(-t[8],0,-t[10]);i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.target.set(e.hl.x+i.x*1.7,e.hl.y-.28,e.hl.z+i.z*1.7)}update(e){let t=this.P.mesh;if(!t.visible)return;let i=this.vrm,n=i.headL.elements,s=this._v.copy(t.position).sub(i.hl).setY(0).normalize(),a=-n[8],o=-n[10],l=Math.hypot(a,o)||1;(s.x*a+s.z*o)/l<Math.cos(35*Math.PI/180)&&this._retarget(),t.position.lerp(this.target,Math.min(1,e*2.2)),t.updateMatrixWorld(),t.lookAt(i.head),(this.at-=e)<=0&&this.dirty&&(this.draw(),this.at=.25,this.dirty=!1)}draw(){let e=this.P.g,t=this.vrm.rpCard,i=this.vrm.rpState;e.clearRect(0,0,cs,ws),e.fillStyle="rgba(11,17,20,0.86)",Wi(e,4,4,cs-8,ws-8,30),e.fill(),e.textBaseline="middle",e.font=Kr(600,26),e.fillStyle="#5eead4",e.fillText("Illustrative reconstruction",40,46);let n=98;t&&(e.font=Kr(700,44),e.fillStyle="#e9eff1",n=Im(e,t.title,40,n,cs-80,52,2),e.font=Kr(500,27),e.fillStyle="#a9b8bd",e.fillText(t.when||"",40,n),n+=46,e.font=Kr(500,31),e.fillStyle="#e9eff1",Im(e,t.caption,40,n,cs-80,40,6)),i&&(e.fillStyle="#33434a",Wi(e,40,ws-92,cs-80,8,4),e.fill(),e.fillStyle="#5eead4",Wi(e,40,ws-92,(cs-80)*Math.min(1,Math.max(0,i.f)),8,4),e.fill(),e.font=Kr(600,25),e.fillStyle="#e9eff1",e.fillText(`${i.date}${i.playing?"":"  (paused)"}`,40,ws-52,380),e.font=Kr(500,23),e.fillStyle="#a9b8bd",e.fillText(i.val,430,ws-52,cs-470)),this.P.tex.needsUpdate=!0}};var Dm=Math.PI/6,eM=800,Rd=.15,tM=.45,iM=.8,nM=24e3,Fm=.06,Nm=14,Um=48,Xc=.04,io=new C(0,1,0),sM=new Pe,rM=new Kt,aM=new C,km=r=>Math.abs(r)<Rd?0:Math.sign(r)*(Math.abs(r)-Rd)/(1-Rd),oM=(r,e,t)=>{let i=Math.min(1,Math.max(0,(r-e)/(t-e)));return i*i*(3-2*i)},$c=class{constructor(e){Object.assign(this,e);let t=this.dolly=new ht;t.name="vr-dolly",e.scene.add(t),this.p=new C,this.yaw=0,this.s=1,this.seated=!1,this.grounded=!0,this.i=0,this.headL=new Pe,this.headW=new Pe,this.hl=new C,this.head=new C,this.fwd=new C,this.proj=new Pe,this.lodCam=new Ht,this.lodCam.matrixAutoUpdate=!1,this.hands={left:this._hand(8246268),right:this._hand(6220500)},this.grab=null,this.tp=null,this.turnArmed=!0,this.vig=0,this.pulse=0,this.blink=null,this.tier=-1,this.moving=0,this.active=!1,this.pending=!1,this.toastT=0,this.vignette=!0,this.movedAt=-1e9,this.trig=null,this.menu=null,this.board=null,this.rpState=null,this.rpCard=null,this.rpOn=!1,this._t=[new C,new C,new C,new C],this.vigMat=new Mt({uniforms:{uR:{value:.5},uA:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; uniform float uR, uA; void main(){ float a = smoothstep(uR, uR + 0.14, length(vP)); gl_FragColor = vec4(0.0, 0.0, 0.0, max(a, uA)); }",transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.vigMesh=new Ge(new dn(1.8,1.8),this.vigMat),this.vigMesh.position.z=-.5,this.vigMesh.renderOrder=1e3,this.vigMesh.frustumCulled=!1,this.vigMesh.visible=!1,this.toast=Qs(.46,.09,640,125,{order:998}),this.toast.mesh.position.set(0,-.2,-.9),this.toast.mesh.visible=!1,this.help=Qs(.7,.42,840,504,{order:997}),this.help.mesh.visible=!1,this.helpT=0,this.dolly.add(this.help.mesh),this._drawHelp();let i=this.dotMat=new Rt({color:6220500,toneMapped:!1,transparent:!0,opacity:.9,depthWrite:!1});this.dots=new Yn(new Qn(1,8,6),i,Um),this.dots.frustumCulled=!1,this.dots.visible=!1,this.dots.renderOrder=20,this.ring=new Ge(new Gs(.32,.42,40).rotateX(-Math.PI/2),new Rt({color:6220500,toneMapped:!1,transparent:!0,opacity:.95,depthWrite:!1,side:Ut})),this.ring.add(new Ge(new Bs(.32,40).rotateX(-Math.PI/2),new Rt({color:6220500,toneMapped:!1,transparent:!0,opacity:.22,depthWrite:!1,side:Ut}))),this.ring.visible=!1,this.ring.renderOrder=21,this.ring.frustumCulled=!1,e.scene.add(this.dots,this.ring)}_hand(e){let t=new ht;t.matrixAutoUpdate=!1,t.visible=!1;let i=new Ge(new un(.034,.03,.1),new Rt({color:2764854,toneMapped:!1}));i.position.set(0,-.012,.035);let n=new Ge(new un(.014,.012,.02),new Rt({color:e,toneMapped:!1}));return n.position.set(0,-.006,-.025),t.add(i,n),this.dolly.add(t),{g:t,src:null,grip:new Pe,ray:new Pe,btn:new Array(8).fill(!1),prev:new Array(8).fill(!1),val:new Array(8).fill(0),ax:[0,0],ok:!1}}enter(e){let t=this.camera;this.saved={near:t.near,far:t.far,p:t.position.clone(),q:t.quaternion.clone()},this.dolly.add(t),t.position.set(0,1.6,0),t.quaternion.identity(),t.near=Fm,t.add(this.vigMesh,this.toast.mesh),this.board&&this.board.show(!1),this.s=1,this.seated=!1,this.tier=-1,this.grab=null,this.tp=null,this.blink=null,this.i=e,this.pending=!0,this.active=!0,this.cullAt=0,this.terrain.setStride(2),this._apply()}exit(){let e=this.camera,t=this.saved;this.active=!1,this.terrain.setStride(1);let i=this.getBuildings&&this.getBuildings();if(i)for(let n of i.group.children)n.visible=!0;e.remove(this.vigMesh,this.toast.mesh),this.scene.attach(e),e.scale.set(1,1,1),t&&(e.position.copy(t.p),e.quaternion.copy(t.q),e.near=t.near,e.far=t.far,e.updateProjectionMatrix());for(let n of Object.values(this.hands))n.g.visible=!1;this.dots.visible=!1,this.ring.visible=!1,this.help.mesh.visible=!1,this.toast.mesh.visible=!1,this.menu&&(this.menu.toggle(!1),this.menu.ray.visible=!1),this.board&&this.board.show(!1),this.p.set(0,0,0),this.yaw=0,this.s=1,this._apply()}_apply(){let e=this.dolly;e.position.copy(this.p),e.rotation.set(0,this.yaw,0),e.scale.setScalar(this.s),e.updateMatrixWorld(!0),this.headW.multiplyMatrices(e.matrixWorld,this.headL),this.head.setFromMatrixPosition(this.headW);let t=this.headW.elements;this.fwd.set(-t[8],-t[9],-t[10]).normalize()}floorAt(e,t,i=this.s){return this.groundAt(e,t)+(this.seated?tM*i:0)-iM*oM(i,15,80)*i}_anchor(e,t){let i=this._t[3].copy(t).multiplyScalar(this.s).applyAxisAngle(io,this.yaw);this.p.copy(e).sub(i)}_standAt(e,t){let i=this._t[3].set(this.hl.x,0,this.hl.z).multiplyScalar(this.s).applyAxisAngle(io,this.yaw);this.p.set(e-i.x,this.floorAt(e,t),t-i.z),this.grounded=!0,this._apply()}_blinkTo(e){this.blink={t:0,act:e}}_haptic(e,t=.3,i=25){try{e.src?.gamepad?.hapticActuators?.[0]?.pulse?.(t,i)}catch{}}say(e,t=1.8){let i=this.toast,n=i.g;n.clearRect(0,0,i.w,i.h),n.font="600 46px system-ui, -apple-system, sans-serif";let s=Math.min(i.w-8,n.measureText(e).width+64);n.fillStyle="rgba(11,17,20,0.82)",Wi(n,(i.w-s)/2,6,s,i.h-12,26),n.fill(),n.fillStyle="#e9eff1",n.textAlign="center",n.textBaseline="middle",n.fillText(e,i.w/2,i.h/2+2,i.w-40),i.tex.needsUpdate=!0,i.mesh.visible=!0,i.mat.opacity=1,this.toastT=t}_drawHelp(){let e=this.help,t=e.g,i=[["Left stick","glide where you look"],["Right stick","← → turn 30°, ↑ ↓ fly up / down"],["Right trigger","hold: aim, release: teleport"],["Both grips","hands together = shrink the world"],["One grip","grab and drag the world"],["A","life size where you look"],["B","next hotspot"],["Left stick click","seated height on / off"],["X or Y","menu: river, time, layers, places, replay"]];t.clearRect(0,0,e.w,e.h),t.fillStyle="rgba(11,17,20,0.88)",Wi(t,4,4,e.w-8,e.h-8,28),t.fill(),t.fillStyle="#5eead4",t.font="700 38px system-ui, -apple-system, sans-serif",t.textBaseline="middle",t.fillText("VR controls",36,46),t.font="500 29px system-ui, -apple-system, sans-serif",i.forEach(([n,s],a)=>{let o=102+a*44;t.fillStyle="#e9eff1",t.fillText(n,36,o),t.fillStyle="#a9b8bd",t.fillText(s,290,o,e.w-320)}),e.tex.needsUpdate=!0}setControls(e){this.menu=new qc(this,e),this.board=new jc(this)}toggleSeated(){this.seated=!this.seated,this.grounded=!0,this.say(this.seated?"Seated: eye height raised 45 cm":"Standing height")}jumpHotspot(e){this.movedAt=performance.now(),this._blinkTo(()=>this.standHotspot(e))}onReplay(e,t){if(e==="replay"&&(this.rpOn=!!t[0],this.rpOn||(this.rpState=null,this.rpCard=null)),e==="replayState"){let[i,n,s,a,o,l]=t;this.rpState={f:i,date:n,val:s,playing:a,speed:o,gt:l}}e==="replayCard"&&(this.rpCard=t[0]),this.board&&(this.board.dirty=!0,this.active&&this.board.show(this.rpOn)),this.menu&&this.menu.tab==="replay"&&(this.menu.dirty=!0)}beat(e,t){if(!this.active||this.grab||this.tp||performance.now()-this.movedAt<3e3)return;let i=e.target;if(this.s>=20){this._blinkTo(()=>{let s=this.headL.elements,a=this._t[0].set(-s[8],0,-s[10]).normalize(),o=this._t[1].set(this.hl.x+a.x*.6,0,this.hl.z+a.z*.6).multiplyScalar(this.s).applyAxisAngle(io,this.yaw);this.p.x=i[0]-o.x,this.p.z=i[2]-o.z,this._apply()});return}let n=t?this.spots.indexOf(t):-1;n>=0&&this._blinkTo(()=>this.standHotspot(n))}showHelp(e=12){let t=this.headL.elements,i=this._t[3].set(-t[8],0,-t[10]);i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.help.mesh.position.set(this.hl.x+i.x*1.3,Math.max(.9,this.hl.y-.15),this.hl.z+i.z*1.3),this.help.mesh.rotation.set(0,Math.atan2(-i.x,-i.z),0),this.help.mesh.visible=!0,this.help.mat.opacity=1,this.helpT=e}scaleText(){return this.s<1.05?"Life size":`Scale 1 : ${Math.round(this.s)} · you are ${Math.round(1.7*this.s)} m tall`}standHotspot(e){let t=this.spots.length;if(!t)return;this.i=(e%t+t)%t;let i=this.spots[this.i],n=i.camera&&i.camera.position?.length===3?i.camera.position:i.position,s=i.position,a=this.headL.elements,o=Math.atan2(a[8],a[10]);this.yaw=Math.atan2(-(s[0]-n[0]),-(s[2]-n[2]))-o,this.s=1,this._standAt(n[0],n[2]),this.hotspots.active=i.id,this.say(`${i.title} (${this.i+1}/${t})`)}lifeSizeAtGaze(){let e=this.head,t=this.fwd,i=this.hf.raycast(e,t)||(this.ctxHf&&this.ctxHf.raycast?this.ctxHf.raycast(e,t):null)||{x:e.x,z:e.z};this._blinkTo(()=>{this.s=1,this._standAt(i.x,i.z),this.say("Life size")})}tick(e,t){if(!this.active||!t)return;let i=this.renderer.xr.getReferenceSpace(),n=i&&t.getViewerPose(i);if(!n)return;this.headL.fromArray(n.transform.matrix),this.hl.setFromMatrixPosition(this.headL),this.proj.fromArray(n.views[0].projectionMatrix),this._readHands(t,i),this._apply(),this.pending&&(this.pending=!1,this.standHotspot(this.i),this.showHelp(),this.board&&this.board.show(this.rpOn));let s=this.hands.left,a=this.hands.right,o=(w,P)=>w.ok&&w.btn[P]&&!w.prev[P],l=0,c=s.ok&&s.val[1]>.5,h=a.ok&&a.val[1]>.5,u=(c?1:0)+(h?1:0);if(u===0)this.grab&&this._release();else{let w=this._t[0].setFromMatrixPosition(c?s.grip:a.grip),P=this._t[1].setFromMatrixPosition(a.grip),R=this._t[2].copy(w);if(u===2&&R.add(P).multiplyScalar(.5),(!this.grab||this.grab.n!==u)&&(this.grab={n:u,W:R.clone().applyMatrix4(this.dolly.matrixWorld),s0:this.s,d0:u===2?Math.max(w.distanceTo(P),.02):0},this.grounded=!1,this.tp=null,this._haptic(c?s:a,.2,15)),u===2){let D=Ve.clamp(this.grab.s0*this.grab.d0/Math.max(w.distanceTo(P),.02),1,eM);Math.abs(D-this.s)>1e-4*D&&(this.s=D,this.say(this.scaleText(),1.2))}this._anchor(this.grab.W,R),l=.4}let d=(this.head.y-this.groundAt(this.head.x,this.head.z))/this.s,f=Ve.clamp(1+Math.max(0,d-2)/15,1,10),p=2.2*this.s*f,x=s.ok?s.ax[0]:0,g=s.ok?s.ax[1]:0;if(x||g){let w=this._t[0].set(this.fwd.x,0,this.fwd.z);w.lengthSq()<1e-6&&w.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),w.normalize();let P=p*e,R=x*Math.abs(x),D=g*Math.abs(g);this.p.x+=(w.x*-D-w.z*R)*P,this.p.z+=(w.z*-D+w.x*R)*P,l=Math.max(l,Math.min(1,Math.hypot(x,g)))}let m=a.ok?a.ax[0]:0,b=a.ok?a.ax[1]:0;if(Math.abs(m)>.7&&this.turnArmed){this.turnArmed=!1,this._apply();let w=this.head.x,P=this.head.z;this.yaw+=m>0?-Dm:Dm;let R=this._t[3].set(this.hl.x,0,this.hl.z).multiplyScalar(this.s).applyAxisAngle(io,this.yaw);this.p.x=w-R.x,this.p.z=P-R.z,this.pulse=1,this._haptic(a,.15,12)}else Math.abs(m)<.3&&(this.turnArmed=!0);b&&Math.abs(b)>Math.abs(m)&&(this.p.y-=b*Math.abs(b)*1.6*this.s*f*e,b<0&&(this.grounded=!1),l=Math.max(l,Math.abs(b)));let y=this.menu,_=a.ok?a.val[0]:0,M=y?y.point(a):null;if(!this.trig&&_>.6)this.trig=M?"menu":this.grab||this.blink?"none":this.tool()?"tool":"tp",this.trig==="menu"&&y.press(a),this.trig==="tp"&&(this.tp={hit:null});else if(this.trig&&_<.3){if(this.trig==="menu"&&y.release(),this.trig==="tool"&&this.tool()&&this.tool().fire()&&this._haptic(a,.3,25),this.trig==="tp"&&this.tp){let w=this.tp.hit;this.tp=null,this.dots.visible=!1,this.ring.visible=!1,w&&(this._haptic(a,.35,30),this.movedAt=performance.now(),this._blinkTo(()=>this._standAt(w.x,w.z)))}this.trig=null}else this.trig==="menu"?y.dragTo():this.trig==="tool"&&this.tool()&&this.tool().aim(...this._rayW(a));this.tp&&this.trig==="tp"&&(this.grab?(this.tp=null,this.dots.visible=!1,this.ring.visible=!1):this._arc(a)),o(a,4)&&(this.movedAt=performance.now(),this.lifeSizeAtGaze()),o(a,5)&&this.jumpHotspot(this.i+1),(o(s,4)||o(s,5))&&y&&(y.toggle(),this.helpT=Math.min(this.helpT,.3)),o(s,3)&&this.toggleSeated(),y&&y.update(e),this.board&&this.board.update(e);let S=0;if(this.blink){let w=this.blink;if(w.t+=e,w.t>=.09&&w.act){let P=w.act;w.act=null,this._apply(),P()}S=w.t<.09?w.t/.09:Math.max(0,1-(w.t-.09)/.16),w.t>.25&&(this.blink=null)}this._clamp(e,b),this.moving=l,l>0&&(this.movedAt=performance.now()),this.pulse=Math.max(0,this.pulse-e*4);let v=this.vignette?Math.max(l*.85,this.pulse):0;this.vig+=(v-this.vig)*Math.min(1,e*(v>this.vig?10:4)),this.vigMat.uniforms.uR.value=Ve.lerp(.62,.2,this.vig),this.vigMat.uniforms.uA.value=S,this.vigMesh.visible=this.vig>.02||S>0,this.helpT>0&&(this.helpT-=e,this.help.mat.opacity=Math.min(1,this.helpT/.5),this.helpT<=0&&(this.help.mesh.visible=!1)),this.toastT>0&&(this.toastT-=e,this.toast.mat.opacity=Math.min(1,this.toastT/.4),this.toastT<=0&&(this.toast.mesh.visible=!1)),this.camera.near=Fm,this.camera.far=Math.max(40,nM/Math.pow(2,Math.floor(Math.log2(this.s)))),this._lod(),(this.cullAt-=e)<=0&&(this.cullAt=.3,this._cullBuildings())}_cullBuildings(){let e=this.getBuildings&&this.getBuildings();if(!e)return;let t=this.tier===1?1/0:this.getQ().bld||300,i=this.head;for(let n of e.group.children){let s=n.geometry.boundingSphere||(n.geometry.computeBoundingSphere(),n.geometry.boundingSphere);n.visible=i.distanceTo(s.center)-s.radius<t}}_readHands(e,t){for(let i of Object.values(this.hands))i.ok=!1;for(let i of e.session.inputSources){let n=this.hands[i.handedness];if(!n||!i.gamepad)continue;let s=e.getPose(i.targetRaySpace,t),a=i.gripSpace?e.getPose(i.gripSpace,t):null;if(!s)continue;n.ok=!0,n.src=i,n.ray.fromArray(s.transform.matrix),n.grip.fromArray((a||s).transform.matrix);let o=i.gamepad.buttons,l=i.gamepad.axes;for(let c=0;c<n.btn.length;c++)n.prev[c]=n.btn[c],n.btn[c]=!!(o[c]&&o[c].pressed),n.val[c]=o[c]?o[c].value:0;n.ax[0]=km(l.length>3?l[2]:l[0]||0),n.ax[1]=km(l.length>3?l[3]:l[1]||0)}for(let i of Object.values(this.hands))i.g.visible=i.ok,i.ok&&(i.g.matrix.copy(i.grip),i.g.matrixWorldNeedsUpdate=!0)}_release(){if(this.grab=null,this.s<1.06&&this.s!==1){this._apply();let e=this.head.x,t=this.head.y,i=this.head.z;this.s=1,this._anchor(this._t[0].set(e,t,i),this.hl),this.say("Life size",1.2)}}_clamp(e,t){this._apply();let i=this.bounds,n=this.head,s=Ve.clamp(n.x,i.x0,i.x1)-n.x,a=Ve.clamp(n.z,i.z0,i.z1)-n.z;(s||a)&&(this.p.x+=s,this.p.z+=a,this._apply());let o=this.floorAt(n.x,n.z);this.grounded&&!this.grab?this.p.y=this.p.y<o?o:this.p.y+(o-this.p.y)*Math.min(1,e*10):this.p.y<o&&(this.p.y=o,!this.grab&&!(t<0)&&(this.grounded=!0)),this.p.y=Math.min(this.p.y,9e3),this._apply();let l=this.lodCam;l.matrixWorld.copy(this.headW),l.matrixWorldInverse.copy(this.headW).invert(),l.projectionMatrix.copy(this.proj),l.projectionMatrixInverse.copy(this.proj).invert(),l.position.copy(this.head)}tool(){let e=this.menu&&this.menu.ctl.rain;return e&&e.on()?e:null}_rayW(e){let t=this.dolly.matrixWorld,i=e.ray.elements;return[new C().setFromMatrixPosition(e.ray).applyMatrix4(t),new C(-i[8],-i[9],-i[10]).transformDirection(t)]}_arc(e){let t=this._t[0].setFromMatrixPosition(e.ray).applyMatrix4(this.dolly.matrixWorld),i=e.ray.elements,n=this._t[1].set(-i[8],-i[9],-i[10]).applyAxisAngle(io,this.yaw).normalize(),s=this.s,a=Nm*s,o=9.8*s,l=this.bounds,c=sM,h=rM,u=aM,d=(g,m)=>m.set(t.x+n.x*a*g,t.y+n.y*a*g-.5*o*g*g,t.z+n.z*a*g),f=this._t[2],p=null,x=0;for(let g=1;g<=Um&&(d(g*Xc,f),!(f.x<l.x0||f.x>l.x1||f.z<l.z0||f.z>l.z1));g++){if(f.y<=this.groundAt(f.x,f.z)){let b=(g-1)*Xc,y=g*Xc;for(let _=0;_<7;_++){let M=(b+y)/2;d(M,f),f.y<=this.groundAt(f.x,f.z)?y=M:b=M}d(y,f),p={x:f.x,y:this.groundAt(f.x,f.z),z:f.z};break}let m=s*(.006+.0012*(g*Xc*Nm));c.compose(f,h,u.setScalar(m)),this.dots.setMatrixAt(x++,c)}this.dots.count=x,this.dots.instanceMatrix.needsUpdate=!0,this.dots.visible=x>0,this.dotMat.color.set(p?6220500:16096779),this.tp.hit=p,this.ring.visible=!!p,p&&(this.ring.position.set(p.x,p.y+.03*s,p.z),this.ring.scale.setScalar(s))}_lod(){let e=this.head.y-this.groundAt(this.head.x,this.head.z),t=this.tier===1?e>110?1:0:e>160?1:0;if(t===this.tier)return;this.tier=t;let i=this.getQ(),n=this.getTrees();this.terrain.K=t?i.K*.7:i.K;let s=t?[60,450,15,30]:i.tree;n&&n.setRange(s[0],s[1],s[2],s[3])}};var lM=`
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
}`,cM=`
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
}`;function Cd(r=1.2,e=.006){return new Mt({uniforms:{uW:{value:new _e(r,e)},uProg:{value:0},uTime:{value:0},uFade:{value:1}},vertexShader:lM,fragmentShader:cM,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ut})}function Pd(r,e){let t=r.length,i=new Float32Array(t*6),n=new Float32Array(t*2),s=new Float32Array(t*4),a=new Float32Array(t*2),o=new Float32Array(t*2),l=[];for(let u=0;u<t;u++){let d=r[u],f=r[Math.max(0,u-1)],p=r[Math.min(t-1,u+1)],x=p.x-f.x,g=p.z-f.z,m=Math.hypot(x,g)||1;x/=m,g/=m;for(let b=0;b<2;b++){let y=u*2+b;i[y*3]=d.x,i[y*3+1]=d.y,i[y*3+2]=d.z,n[y]=b?1:-1,s[y*2]=x,s[y*2+1]=g,a[y]=d.a,o[y]=d.leg}if(u){let b=(u-1)*2;l.push(b,b+1,b+2,b+1,b+3,b+2)}}let c=new qe;c.setAttribute("position",new Ne(i,3)),c.setAttribute("side",new Ne(n,1)),c.setAttribute("tang",new Ne(s,2)),c.setAttribute("along",new Ne(a,1)),c.setAttribute("leg",new Ne(o,1)),c.setIndex(l),c.computeBoundingSphere(),c.boundingSphere&&(c.boundingSphere.radius+=50);let h=new Ge(c,e);return h.renderOrder=28,h.frustumCulled=!0,h}function Om(r,e,t){let i=r.geometry.attributes.position;for(let n=0;n<e.length;n++){let s=t(e[n].x,e[n].z);e[n].y=s,i.array[n*6+1]=s,i.array[n*6+4]=s}i.needsUpdate=!0}var hM=`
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
.rp-go { background: #8a5a14; border-color: #c08a3e; color: #fde7c2; font-weight: 650; }
@media (max-width: 720px) { .rp-card { left: 14px; right: 14px; width: auto; bottom: 30px; max-height: 55%; } }
`,Di=r=>String(r??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),no=r=>r>=1e3?`${(r/1e3).toFixed(r>=1e4?0:1)} km`:`${Math.round(r)} m`,uM=r=>{let e=r/1609.344;return e>=10?`${Math.round(e)} mi`:e>=.2?`${e.toFixed(1)} mi`:`${Math.round(r/.3048).toLocaleString("en-US")} ft`},so=r=>r>=1e6?`${(r/1e6).toFixed(r>=1e7?0:1)} km² (${(r/259e4).toFixed(r>=259e5?0:1)} sq mi)`:r>=1e4?`${(r/1e4).toFixed(r>=1e5?0:1)} ha (${(r/4046.86).toFixed(r>=4e5?0:1)} acres)`:`${Math.round(r).toLocaleString("en-US")} m² (${Math.round(r*10.764).toLocaleString("en-US")} sq ft)`;function ro(r){if(!Number.isFinite(r))return"a long time";if(r<90)return"about a minute";if(r<3300)return`about ${Math.round(r/60/(r<600?1:5))*(r<600?1:5)} minutes`;if(r<36*3600){let e=r/3600;return`about ${e<3?(Math.round(e*2)/2).toString().replace(".5","½"):Math.round(e)} hour${e>=1.25?"s":""}`}return`about ${Math.round(r/86400)} days`}var Kc=class{constructor(e,t){this.ui=e,this.rp=t,document.getElementById("rp-style")||document.head.appendChild(Object.assign(document.createElement("style"),{id:"rp-style",textContent:hM}));let i=document.createElement("div");i.className="row",i.innerHTML='<button class="chip" type="button" aria-pressed="false" title="Click the ground: follow a raindrop downhill to the river and on to the Gulf">Rain drop</button><span class="muted"></span>';let n=e.measureBtn&&e.measureBtn.closest(".row");n?n.after(i):(e.panel||document.body).appendChild(i),this.btn=i.querySelector("button"),this.hint=i.querySelector("span"),this.btn.addEventListener("click",()=>t.setActive(!t.active)),this.card=document.createElement("aside"),this.card.className="rp-card",this.card.hidden=!0,this.card.setAttribute("aria-live","polite"),(e.measureEl&&e.measureEl.parentElement||document.body).appendChild(this.card),this.card.addEventListener("click",s=>{let a=s.target.closest("[data-rp]")?.dataset.rp;a==="close"&&t.setActive(!1),a==="clear"&&t.clear(),a==="frame"&&t.frame(),a==="gulf"&&t.onGulf&&t.onGulf()})}setActive(e){this.btn.classList.toggle("on",e),this.btn.setAttribute("aria-pressed",e),this.hint.textContent=e?"Click the ground anywhere":"",e&&!this.rp.res?this._intro():e||(this.card.hidden=!0)}_intro(){this.card.innerHTML=`<header><h2>Where does my rain go?</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header>
<p>Click anywhere on the ground. A raindrop runs downhill to the river, then on toward the Gulf. Blue lines show where water collects.</p>`,this.card.hidden=!1}error(e){this.card.innerHTML=`<header><h2>Rain drop</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header><p class="rp-err">${Di(e)}</p>`,this.card.hidden=!1}facts(e){let t=this.rp.d.state,i=this.rp.dd&&this.rp.dd.nldi,n=i&&i.river&&i.river.gnis_name||"the river",s=Math.max(t.speed||0,.05),a=e.river?e.river.len:0;return{river:n,nl:i,v:s,live:!!t.live,rl:a,tRiver:a/s,drop:e.zStart-(e.river?e.river.zEnd:e.zEntry),dropOver:e.zStart-e.zEntry,gulf:i&&i.downstream_km?i.downstream_km:null,names:i&&Array.isArray(i.downstream_names)?i.downstream_names:[],scale:i?dM(i):1}}show(e){if(!e){this.rp.active?this._intro():this.card.hidden=!0;return}let t=this.facts(e),i=[],n=e.paved>.6?"mostly over pavement":e.paved>.15?"partly over pavement":"over the ground";if(e.lenOver<3&&e.river?i.push(`It lands in <b>${Di(t.river)}</b>.`):i.push(`Runs downhill <b>${no(e.lenOver)}</b> (${uM(e.lenOver)}) ${n}, dropping ${Math.max(t.dropOver,0).toFixed(1)} m (${Math.round(Math.max(t.dropOver,0)/.3048)} ft).`),e.river){if(e.lenOver>=3&&i.push(`Reaches <b>${Di(t.river)}</b> after <b>${ro(e.tOver)}</b>.`),i.push(`Rides the river <b>${no(t.rl)}</b> to the edge of the scene — ${ro(t.tRiver)} at ${t.v.toFixed(2)} m/s (${t.live?"live gauge":"flow-speed slider"}).`),t.gulf){let a=this.via(t,.01);i.push(`Then about <b>${Math.round(t.gulf).toLocaleString("en-US")} km</b> (${Math.round(t.gulf/1.609).toLocaleString("en-US")} mi) more${zm(a)} to the <b>${Di(ao(t))}</b>.`)}}else if(e.end==="edge"){i.push(`Leaves the scene on its ${e.exit||""} side after ${ro(e.tOver)}, before it meets ${Di(t.river)} here.`);let a=e.live;if(a&&a.pending)i.push("Looking up where it goes from there (USGS NLDI)…");else if(a&&a.line){let o=a.join?this.via(t,a.join.kmSnap*t.scale):[],l=a.join?` ${Math.round(a.km-a.join.kmLive).toLocaleString("en-US")} km more${zm(o)} to the <b>${Di(ao(t))}</b>.`:"";i.push(a.join&&a.join.kmSnap*t.scale<1?`Outside the view it finds a creek to <b>${Di(t.river)}</b>, which carries it back past the scene (about ${Math.round(a.join.kmLive)} km to the scene's downstream edge), then${l}`:a.join?`Outside the view it joins <b>${Di(t.river)}</b> after about ${Math.round(a.join.kmLive)} km, then${l}`:`From there about <b>${Math.round(a.km).toLocaleString("en-US")} km</b> (${Math.round(a.km/1.609).toLocaleString("en-US")} mi) of creeks and rivers to the sea.`)}else a&&a.error&&i.push("Where it goes beyond the scene could not be looked up right now (offline?).")}else i.push("The path stops in a spot with no elevation data.");let s=[];e.onRiver?(t.nl&&t.nl.basin_area_head_km2&&t.nl.basin_area_km2&&s.push(["The river here drains",`${Math.round(t.nl.basin_area_head_km2)}–${so(t.nl.basin_area_km2*1e6)}`]),s.push(["Shaded: the part inside the scene",so(e.area)])):s.push([e.areaClipped?"Drains to this spot (inside the scene)":"Drains to this spot",so(e.area)]),t.nl&&t.nl.basin_area_km2&&s.push([`${Di(t.river)} at the scene's edge`,so(t.nl.basin_area_km2*1e6)]),s.push(["Start elevation",`${e.zStart.toFixed(1)} m (${Math.round(e.zStart/.3048)} ft)`]),t.drop>.05&&s.push(["Total drop in the scene",`${t.drop.toFixed(1)} m (${Math.round(t.drop/.3048)} ft)`]),this.card.innerHTML=`<header><h2>Where this rain goes</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header>
<ol class="rp-steps">${i.map((a,o)=>`<li${o===i.length-1&&t.gulf&&e.river?' class="rp-gulf"':""}>${a}</li>`).join("")}</ol>
${e.river&&t.nl?Bm({line:t.nl.downstream&&t.nl.downstream.coordinates,basin:t.nl.basin,names:t.names,total:t.gulf},ao(t)):""}${!e.river&&e.live&&e.live.line?Bm({line:e.live.line,names:e.live.join?t.names.map(a=>({...a,km_from_outlet:a.km_from_outlet-e.live.join.kmSnap*t.scale+e.live.join.kmLive,km_to:a.km_to!==void 0?a.km_to-e.live.join.kmSnap*t.scale+e.live.join.kmLive:void 0})).filter(a=>a.km_to===void 0||a.km_to>e.live.join.kmLive):[],total:e.live.km},e.live.join?ao(t):"the sea"):""}
<dl class="rp-facts">${s.map(([a,o])=>`<dt>${a}</dt><dd>${o}</dd>`).join("")}</dl>
<div class="rp-btns">${this.rp.onGulf&&t.gulf&&(e.river||e.live&&e.live.join)?'<button class="chip small rp-go" type="button" data-rp="gulf" title="Fly out of the scene and follow the drop down the rivers to the Gulf (3D, needs a connection)">Follow to the Gulf ▸</button>':""}<button class="chip small" type="button" data-rp="frame">Show the whole path</button><button class="chip small" type="button" data-rp="clear">Clear</button></div>
<p class="rp-note">Rough estimate. Overland times use the NRCS TR-55 shallow-flow speeds on the 2 m lidar ground; the river leg uses the current river speed. Real runoff also depends on how hard it rains, the soil, and storm drains (not mapped here).${t.nl?` Route to the Gulf: USGS NLDI${t.nl.fetched?`, ${Di(String(t.nl.fetched).slice(0,10))}`:""}.`:""}</p>`,this.card.hidden=!1}via(e,t){return e.names.filter(i=>i.name&&!/^gulf/i.test(i.name)&&i.km_from_outlet>=t&&i.name!==e.river).map(i=>Di(i.name))}lines(e){if(!e)return[];let t=this.facts(e),i=[];return e.river?(i.push(e.lenOver<3?`Lands in ${t.river}.`:`Downhill ${no(e.lenOver)}, ${ro(e.tOver)} to ${t.river}.`),i.push(`River ${no(t.rl)} to the scene edge (${ro(t.tRiver)}).`),t.gulf&&i.push(`Then ~${Math.round(t.gulf)} km to the ${ao(t)}.`)):(i.push(`Downhill ${no(e.lenOver)}, then leaves the scene (${e.exit||"edge"}).`),e.live&&e.live.line&&i.push(`Then ~${Math.round(e.live.km)} km to the sea (USGS NLDI).`)),i.push(e.onRiver&&t.nl&&t.nl.basin_area_km2?`The river here drains ~${Math.round(t.nl.basin_area_km2)} km².`:`Area draining here: ${so(e.area)}.`),i.push("Rough estimate (TR-55)."),i}};function dM(r){let e=r.downstream&&r.downstream.coordinates||[],t=0;for(let i=1;i<e.length;i++)t+=fM(e[i-1],e[i]);return t>0&&r.downstream_km?r.downstream_km/t:1}function fM(r,e){let t=Math.PI/180,i=(e[1]-r[1])*t,n=(e[0]-r[0])*t,s=Math.sin(i/2)**2+Math.cos(r[1]*t)*Math.cos(e[1]*t)*Math.sin(n/2)**2;return 2*6371.0088*Math.asin(Math.min(1,Math.sqrt(s)))}function zm(r){if(!r.length)return"";let e=r.every(i=>/ River$/.test(i)),t=r.map(i=>e?i.replace(/ River$/,""):i);return` via the ${t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0]}${e?t.length>1?" rivers":" River":""}`}function pM(r,e){let t=r.map(e),i=t.map(s=>s[0]),n=t.map(s=>s[1]);return Math.max(Math.max(...i)-Math.min(...i),Math.max(...n)-Math.min(...n))}function ao(r){let e=r.names.find(t=>t.name&&/^gulf/i.test(t.name));return e?e.name:"Gulf of Mexico"}function Bm(r,e){let t=r.line||[];if(t.length<2)return"";let i=r.basin,n=(i&&i.type==="Polygon"?i.coordinates[0]:i&&i.type==="MultiPolygon"?i.coordinates[0][0]:null)||[],s=t.concat(n),a=1/0,o=1/0,l=-1/0,c=-1/0,h=s.reduce((he,V)=>he+V[1],0)/s.length,u=Math.cos(h*Math.PI/180);for(let[he,V]of s)a=Math.min(a,he*u),l=Math.max(l,he*u),o=Math.min(o,V),c=Math.max(c,V);let d=300,f=170,p=16,x=Math.min((d-2*p)/Math.max(l-a,1e-6),(f-2*p)/Math.max(c-o,1e-6)),g=(d-(l-a)*x)/2,m=(f-(c-o)*x)/2,b=([he,V])=>[g+(he*u-a)*x,m+(c-V)*x],y=he=>he.map((V,te)=>{let[xe,Fe]=b(V);return`${te?"L":"M"}${xe.toFixed(1)},${Fe.toFixed(1)}`}).join(""),_=6371,M=Math.PI/180,S=[0];for(let he=1;he<t.length;he++){let[V,te]=[t[he-1],t[he]],xe=(te[1]-V[1])*M,Fe=(te[0]-V[0])*M,ue=Math.sin(xe/2)**2+Math.cos(V[1]*M)*Math.cos(te[1]*M)*Math.sin(Fe/2)**2;S.push(S[he-1]+2*_*Math.asin(Math.min(1,Math.sqrt(ue))))}let v=r.total||S[S.length-1],w=S[S.length-1]/(v||1),P=he=>{let V=he*w,te=1;for(;te<S.length-1&&S[te]<V;)te++;let xe=S[te]>S[te-1]?(V-S[te-1])/(S[te]-S[te-1]):0;return[t[te-1][0]+(t[te][0]-t[te-1][0])*Math.min(Math.max(xe,0),1),t[te-1][1]+(t[te][1]-t[te-1][1])*Math.min(Math.max(xe,0),1)]},R=(r.names||[]).filter(he=>he.name&&Number.isFinite(he.km_from_outlet)&&!/^gulf/i.test(he.name)),[D,k]=b(t[0]),[z,I]=b(t[t.length-1]),q=[[D-60,k-16,D+4,k+4],[z-90,I-14,z+6,I+16]],j=R.map(he=>{let V=Number.isFinite(he.km_to)?(Math.max(he.km_from_outlet,0)+he.km_to)/2:he.km_from_outlet,[te,xe]=b(P(V)),Fe=he.name.replace(/ River$/,""),ue=Number.isFinite(he.km_to)?` · ${Math.round(Math.max(he.km_to-Math.max(he.km_from_outlet,0),0))} km`:"",Be=(Fe.length+ue.length)*5.2,Pt=!0,Te=Xe=>Xe?[te+5,xe-8,te+5+Be,xe+4]:[te-5-Be,xe-8,te-5,xe+4],at=Xe=>Xe[0]>=2&&Xe[2]<=d-2&&!q.some(wt=>Xe[0]<wt[2]&&Xe[2]>wt[0]&&Xe[1]<wt[3]&&Xe[3]>wt[1]),Je=te<d*.62;return at(Te(Je))||(Je=!Je),!at(Te(Je))&&ue&&(Pt=!1,Be=Fe.length*5.2,Je=te<d*.62,at(Te(Je))||(Je=!Je)),at(Te(Je))?(q.push(Te(Je)),`<circle cx="${te.toFixed(1)}" cy="${xe.toFixed(1)}" r="2" class="rp-tick"/><text x="${(te+(Je?5:-5)).toFixed(1)}" y="${(xe+3).toFixed(1)}" text-anchor="${Je?"start":"end"}">${Di(Fe)}${Pt?ue:""}</text>`):""}).join(""),[B,ne]=b(t[0]),[K,ie]=b(t[t.length-1]),re=[50,100,200,500].find(he=>he/111.2*x>40)||500,Ce=re/111.2*x;return`<svg class="rp-inset" viewBox="0 0 ${d} ${f}" role="img" aria-label="Route from the scene to the ${Di(e)}">
${n.length>2?`<path d="${y(n)}Z" class="rp-basin"/>`:""}<path d="${y(t)}" class="rp-route"/>${j}
<circle cx="${B.toFixed(1)}" cy="${ne.toFixed(1)}" r="3.6" fill="#7dd3fc" stroke="#0b1114"/><text x="${(B+(B<70?-2:-5)).toFixed(1)}" y="${(ne-6).toFixed(1)}" text-anchor="${B<70?"start":"end"}">This scene</text>
<circle cx="${K.toFixed(1)}" cy="${ie.toFixed(1)}" r="3.6" fill="#f5b84a" stroke="#0b1114"/><text x="${(K-5).toFixed(1)}" y="${(ie+(ie>f-20?-6:12)).toFixed(1)}" text-anchor="end">${Di(e)}</text>
<line x1="${d-p-Ce}" y1="${f-8}" x2="${d-p}" y2="${f-8}" stroke="#cbd5e1" stroke-width="1.5"/><text x="${d-p}" y="${f-11}" text-anchor="end">${re} km</text>
${n.length>2&&pM(n,b)>14?`<text x="${p-6}" y="${p-4}">Shaded (approx.): the river's catchment upstream</text>`:""}
</svg>`}var Hm="https://api.water.usgs.gov/nldi/linked-data";var Gm=.003352810681182319,Yc=.9996,Ot=Gm*(2-Gm),er=Ot/(1-Ot),Un=Math.PI/180,mM=r=>6378137*((1-Ot/4-3*Ot*Ot/64-5*Ot**3/256)*r-(3*Ot/8+3*Ot*Ot/32+45*Ot**3/1024)*Math.sin(2*r)+(15*Ot*Ot/256+45*Ot**3/1024)*Math.sin(4*r)-35*Ot**3/3072*Math.sin(6*r));function Ld(r,e,t=14){let i=(t*6-183)*Un,n=e/Yc/(6378137*(1-Ot/4-3*Ot*Ot/64-5*Ot**3/256)),s=(1-Math.sqrt(1-Ot))/(1+Math.sqrt(1-Ot)),a=n+(3*s/2-27*s**3/32)*Math.sin(2*n)+(21*s*s/16-55*s**4/32)*Math.sin(4*n)+151*s**3/96*Math.sin(6*n),o=Math.sin(a),l=Math.cos(a),c=Math.tan(a),h=6378137/Math.sqrt(1-Ot*o*o),u=er*l*l,d=c*c,f=6378137*(1-Ot)/(1-Ot*o*o)**1.5,p=(r-5e5)/(h*Yc),x=a-h*c/f*(p*p/2-(5+3*d+10*u-4*u*u-9*er)*p**4/24+(61+90*d+298*u+45*d*d-252*er-3*u*u)*p**6/720);return[(i+(p-(1+2*d+u)*p**3/6+(5-2*u+28*d-3*u*u+8*er+24*d*d)*p**5/120)/l)/Un,x/Un]}function Jc(r,e,t=14){let i=(t*6-183)*Un,n=e*Un,s=Math.sin(n),a=Math.cos(n),o=Math.tan(n),l=6378137/Math.sqrt(1-Ot*s*s),c=o*o,h=er*a*a,u=a*(r*Un-i),d=Yc*l*(u+(1-c+h)*u**3/6+(5-18*c+c*c+72*h-58*er)*u**5/120)+5e5,f=Yc*(mM(n)+l*o*(u*u/2+(5-c+9*h+4*h*h)*u**4/24+(61-58*c+c*c+600*h-330*er)*u**6/720));return[d,f]}function Wm(r){let e=r&&r.cors;if(!e)return!1;let t=Object.entries(e).filter(([i])=>/^NLDI/.test(i)).map(([,i])=>i);return t.length>0&&t.every(i=>i==="*")}async function Vm(r,e=15e3){let t=new AbortController,i=setTimeout(()=>t.abort(),e);try{let n=await fetch(r,{signal:t.signal,headers:{Accept:"application/json"}});if(!n.ok)throw new Error(`NLDI HTTP ${n.status}`);return await n.json()}finally{clearTimeout(i)}}var oo=(r,e)=>{let t=(e[1]-r[1])*Un,i=(e[0]-r[0])*Un,n=Math.sin(t/2)**2+Math.cos(r[1]*Un)*Math.cos(e[1]*Un)*Math.sin(i/2)**2;return 2*6371.0088*Math.asin(Math.min(1,Math.sqrt(n)))};function gM(r){let e=r.map(l=>l.geometry).filter(l=>l&&(l.type==="LineString"||l.type==="MultiLineString")).flatMap(l=>l.type==="LineString"?[l.coordinates]:l.coordinates).filter(l=>l.length>1);if(!e.length)return[];let t=l=>`${l[0].toFixed(4)},${l[1].toFixed(4)}`,i=new Map,n=new Set;e.forEach((l,c)=>{i.set(t(l[0]),c),n.add(t(l[l.length-1]))});let s=e.findIndex(l=>!n.has(t(l[0])));s<0&&(s=0);let a=[],o=new Set;for(;s!==void 0&&!o.has(s);)o.add(s),a.push(...a.length?e[s].slice(1):e[s]),s=i.get(t(e[s][e[s].length-1]));return a}async function qm(r,e,t,i){let[n,s]=Ld(r+t.e,t.n-e),a=await Vm(`${Hm}/comid/position?f=json&coords=${encodeURIComponent(`POINT(${n.toFixed(6)} ${s.toFixed(6)})`)}`),o=a&&a.features&&a.features[0],l=o&&(o.properties.comid||o.properties.identifier||o.properties.nhdplus_comid);if(!l)throw new Error("NLDI: no catchment here");let c=await Vm(`${Hm}/comid/${encodeURIComponent(l)}/navigation/DM/flowlines?distance=3000&f=json`,25e3),h=gM(c&&c.features||[]);if(h.length<2)throw new Error("NLDI: empty route");let u=0,d=1/0;for(let m=0;m<Math.min(h.length,2e3);m++){let b=oo([n,s],h[m]);b<d&&(d=b,u=m)}h=[[n,s],...h.slice(u)];let f=0,p=null,x=-1,g=i&&i.downstream&&i.downstream.coordinates||[];for(let m=1;m<h.length;m++)f+=oo(h[m-1],h[m]);if(g.length>1&&l!==(i.river&&i.river.comid)){let m=Math.max(1,Math.floor(h.length/1500));e:for(let b=0;b<h.length;b+=m)for(let y=0;y<g.length;y+=2)if(Math.abs(h[b][1]-g[y][1])<.004&&oo(h[b],g[y])<.3){x=b,p=y;break e}if(x>=0){let b=0;for(let _=1;_<=x;_++)b+=oo(h[_-1],h[_]);let y=0;for(let _=1;_<=p;_++)y+=oo(g[_-1],g[_]);p={kmLive:b,kmSnap:y}}else p=null}return{line:h,km:f,comid:l,join:p}}var Id=[1,1,0,-1,-1,-1,0,1],Dd=[0,1,1,1,0,-1,-1,-1],xM=16,jm=32,bM=.3048,lo=class{static has(e){return!!(e.rainpath&&e.rainpath.d8&&e.assets&&e.assets[e.rainpath.d8.asset])}constructor(e){this.d=e;let t=e.man.rainpath;this.R=t,this.W=t.w,this.H=t.h,this.cell=t.cell,this.rect=bi(t.bounds,e.man.frame.origin),this.oh=e.man.frame.origin.h,this.active=!1,this.dd=null,this._loading=null,this.res=null,this.anim=null,this.onChange=null,e.U.uRainRect.value.set(this.rect.x0,this.rect.z0,1/this.rect.w,1/this.rect.h),this.group=new ht,this.group.name="rainpath",this.group.visible=!1,e.scene.add(this.group),this.mat=Cd(1.8,.009),this.ctxMat=Cd(3,.009),this.drop=new Ge(new Qn(1,16,12),new Rt({color:12577279,toneMapped:!1,depthTest:!1,transparent:!0,opacity:.95})),this.drop.renderOrder=32,this.drop.visible=!1,this.ring=new Ge(new Gs(.75,1,40).rotateX(-Math.PI/2),new Rt({color:12577279,toneMapped:!1,depthTest:!1,transparent:!0,side:Ut})),this.ring.renderOrder=32,this.ring.visible=!1,this.group.add(this.drop,this.ring);let n=new qe().setAttribute("position",new Ne(new Float32Array(6),3));this.laser=new zi(n,new Ji({color:8246268,transparent:!0,opacity:.8,depthTest:!1,toneMapped:!1})),this.laser.frustumCulled=!1,this.laser.renderOrder=33,this.laser.visible=!1,this.aimRing=this.ring.clone(),this.aimRing.material=this.ring.material.clone(),this.aimRing.visible=!1,e.scene.add(this.laser,this.aimRing),this.aimHit=null,this.rise=null,this.panel=new Kc(e.ui,this)}async load(){if(this.dd)return this.dd;this._loading=this._loading||(async()=>{let{store:e}=this.d,t=this.R,i=this.W*this.H,[n,s,a]=await Promise.all([e.arrayBuffer(t.d8.asset).then(Ms).then(u=>new Uint8Array(u)),t.acc&&e.has(t.acc.asset)?e.arrayBuffer(t.acc.asset).then(Ms).then(u=>new Uint8Array(u)):null,t.nldi&&e.has(t.nldi.asset)?e.json(t.nldi.asset).catch(()=>null):null]);if(n.length!==i)throw new Error(`rain path grid ${n.length} != ${this.W}x${this.H}`);let o=new Uint8Array(i*2);if(s){let u=this.W,d=this.H;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let x=0;for(let g=Math.max(0,f-1);g<=Math.min(d-1,f+1);g++)for(let m=Math.max(0,p-1);m<=Math.min(u-1,p+1);m++){let b=s[g*u+m];b>x&&(x=b)}o[(f*u+p)*2+1]=x}}let l=new ai(o,this.W,this.H,tn,Gt);l.flipY=!1,l.minFilter=ft,l.magFilter=ft,l.generateMipmaps=!1,l.unpackAlignment=2,l.colorSpace=ci,l.needsUpdate=!0,this.d.U.uRain.value=l;let c=-1,h=-1;for(let u=0;u<i;u++)(n[u]&15)===8&&n[u]&jm&&s&&s[u]>h&&(h=s[u],c=u);return{code:n,acc:s,nldi:a,tex:o,t:l,outlet:c,seen:new Uint8Array(i),queue:new Int32Array(i)}})();try{this.dd=await this._loading}finally{this._loading=null}return this.dd}async setActive(e){if(e=!!e,e===this.active)return;this.active=e;let{state:t,on:i}=this.d;if(e&&t.measure&&i.measure(!1),e&&i.closeCard&&i.closeCard(),this.panel.setActive(e),this.d.dom&&(this.d.dom.style.cursor=e?"crosshair":""),e){try{await this.load()}catch(n){console.warn("rain path",n),this.panel.error("The rain-path data could not be loaded."),this.active=!1,this.panel.setActive(!1);return}this.group.visible=!0}else this.clear();this._fadeTo=e?1:0,this._changed()}clear(){for(let e of[...this.group.children])e.userData.route&&(this.group.remove(e),e.geometry.dispose());if(this.res=null,this.anim=null,this.drop.visible=!1,this.ring.visible=!1,this.dd){let e=this.dd.tex;for(let t=0;t<e.length;t+=2)e[t]=0;this.dd.t.needsUpdate=!0}this.panel.show(null),this._changed()}_changed(){this.onChange&&this.onChange()}async dropAt(e,t){if(!this.active)return;let i=await this.load(),n=Math.floor((e-this.rect.x0)/this.cell),s=Math.floor((t-this.rect.z0)/this.cell);if(n<0||s<0||n>=this.W||s>=this.H){this.panel.error("Click inside the detailed part of the scene.");return}this.clear();let a=this.res=this._trace(i,n,s,e,t);a.onRiver=!!a.river&&a.lenOver<3&&i.outlet>=0,this._watershed(i,a.onRiver?i.outlet:s*this.W+n,a),this._build(a),this.panel.show(a),this._changed(),a.end==="edge"&&Wm(i.nldi)&&this._live(a)}async _live(e){e.live={pending:!0},this.panel.show(e);let t=e.ov[e.ov.length-1],i=this.d.man.frame.origin;try{let n=await qm(t[0],t[1],i,this.dd.nldi);if(this.res!==e)return;e.live=n;let s=n.line.map(([a,o])=>{let[l,c]=Jc(a,o);return[l-i.e,-(c-i.n)]});this._ctxRibbon(e,s,e.pts.length?e.pts[e.pts.length-1]:null),e.ctx&&(this.anim?this.anim.tC=2.5:this.anim={t:0,tO:0,tR:0,tC:2.5,ctxOnly:!0},this.ctxMat.uniforms.uProg.value=-1)}catch(n){if(console.warn("rain path: live NLDI",n),this.res!==e)return;e.live={error:String(n&&n.message||n)}}this.panel.show(e),this._changed()}_ctxRibbon(e,t,i){let n=this.d.man.bounds&&this.d.man.bounds.context,s=this.d.man.frame.origin,a=n?([c,h])=>c>=n[0]-s.e&&c<=n[2]-s.e&&h>=-(n[3]-s.n)&&h<=-(n[1]-s.n):()=>!0,o=[];for(let c of t)if(a(c))o.push(c);else if(o.length)break;if(i&&o.unshift([i.x,i.z]),o.length<2)return;let l=this._smooth(o.flatMap((c,h)=>h?[c,c]:[c]),6,2,0);if(l.length>1){let c=Pd(l,this.ctxMat);c.userData.route=!0,this.group.add(c),e.ctx={pts:l,mesh:c,len:l[l.length-1].a}}}_xz(e){let t=e%this.W,i=e/this.W|0;return[this.rect.x0+(t+.5)*this.cell,this.rect.z0+(i+.5)*this.cell]}_wet(e,t,i,n){if(e.code[t]&jm)return!0;let s=this.d.getWater();return!s||!this.d.state.layers.water?!1:s.surfaceAt(i,n)>this.d.hf.sample(i,n)+.02}_trace(e,t,i,n,s){let{code:a}=e,o=this.W,l=this.H,c=[],h=i*o+t,u="edge",d=-1,f=0,p=new Set;for(;;){c.push(h);let[S,v]=this._xz(h);if(d<0&&this._wet(e,h,S,v)){d=c.length-1;break}let w=a[h]&15;if(w===8){u="edge";break}if(w>8){u="nodata";break}let P=h%o+Id[w],R=(h/o|0)+Dd[w];if(P<0||R<0||P>=o||R>=l){u="edge";break}if(h=R*o+P,p.has(h)||++f>6e4){u="loop";break}p.add(h)}let x=this.d.hf,g=c.map(S=>this._xz(S));g[0]=[n,s];let m=g.map(([S,v])=>x.sample(S,v)),b=0,y=0,_=0;for(let S=1;S<g.length;S++){let v=Math.hypot(g[S][0]-g[S-1][0],g[S][1]-g[S-1][1]),w=Math.max(0,S-3),P=Math.min(g.length-1,S+2),R=0;for(let z=w+1;z<=P;z++)R+=Math.hypot(g[z][0]-g[z-1][0],g[z][1]-g[z-1][1]);let D=Math.max(.005,(m[w]-m[P])/Math.max(R,1)),k=(a[c[S]]&xM)!==0;b+=v/((k?20.3282:16.1345)*Math.sqrt(D)*bM),y+=v,k&&(_+=v)}let M={x0:n,z0:s,cells:c,ov:g,end:d>=0?"river":u,lenOver:y,tOver:b,paved:y?_/y:0,zStart:m[0]+this.oh,zEntry:(d>=0?this.d.groundAt(g[g.length-1][0],g[g.length-1][1]):m[m.length-1])+this.oh,river:null};return d>=0&&(M.river=this._riverLeg(e,h)),M.end!=="river"&&M.end==="edge"&&(M.exit=this._side(c[c.length-1])),M}_side(e){let t=e%this.W,i=e/this.W|0;return[[i,"north"],[this.H-1-i,"south"],[t,"west"],[this.W-1-t,"east"]].sort((s,a)=>s[0]-a[0])[0][1]}_riverLeg(e,t){let[i,n]=this._xz(t),s=this.d.man.hydro&&this.d.man.hydro.centerline,a=[];if(s&&s.length>2){let c=0,h=1/0;for(let u=0;u<s.length;u++){let d=(s[u][0]-i)**2+(s[u][1]-n)**2;d<h&&(h=d,c=u)}if(c<s.length-1){let u=s[c],d=s[c+1];((i-u[0])*(d[0]-u[0])+(n-u[1])*(d[1]-u[1]))/((d[0]-u[0])**2+(d[1]-u[1])**2||1)>.5&&c++}a.push([i,n]);for(let u=c;u<s.length;u++)a.push([s[u][0],s[u][1]])}else{let{code:c}=e,h=this.W,u=t,d=0;for(;;){a.push(this._xz(u));let f=c[u]&15;if(f>=8||++d>6e4)break;let p=u%h+Id[f],x=(u/h|0)+Dd[f];if(p<0||x<0||p>=h||x>=this.H)break;u=x*h+p}}let o=0;for(let c=1;c<a.length;c++)o+=Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1]);let l=a[a.length-1];return{pts:a,len:o,zEnd:this.d.groundAt(l[0],l[1])+this.oh}}_watershed(e,t,i){let{code:n,seen:s,queue:a,tex:o,t:l}=e,c=this.W,h=this.H;s.fill(0);let u=0,d=0,f=0;a[d++]=t,s[t]=1;let p=c,x=0,g=h,m=0;for(;u<d;){let b=a[u++],y=b%c,_=b/c|0;f++,o[b*2]=255,y<p&&(p=y),y>x&&(x=y),_<g&&(g=_),_>m&&(m=_);for(let M=0;M<8;M++){let S=y+Id[M],v=_+Dd[M];if(S<0||v<0||S>=c||v>=h)continue;let w=v*c+S;!s[w]&&(n[w]&15)===(M+4&7)&&(s[w]=1,a[d++]=w)}}l.needsUpdate=!0,i.area=f*this.cell*this.cell,i.areaClipped=p===0||g===0||x===c-1||m===h-1,i.wsBox=[this.rect.x0+p*this.cell,this.rect.z0+g*this.cell,this.rect.x0+(x+1)*this.cell,this.rect.z0+(m+1)*this.cell]}_yAt(e,t){return this.d.groundAt(e,t)}_smooth(e,t,i,n){if(e.length<2)return[];let s=e.filter((c,h)=>h%2===0||h===e.length-1).map(([c,h])=>new C(c,0,h));s.length<2&&s.push(new C(e[e.length-1][0],0,e[e.length-1][1]));let a=new Ca(s,!1,"centripetal"),o=a.getLength(),l=Math.max(2,Math.min(6e3,Math.ceil(o/t)));return a.getSpacedPoints(l).map((c,h)=>({x:c.x,y:this._yAt(c.x,c.z),z:c.z,a:n+o*h/l,leg:i}))}_build(e){let t=this._smooth(e.ov.length>1?e.ov:[e.ov[0],e.ov[0].map(c=>c+.01)],1,0,0),i=t.length?t[t.length-1].a:0,n=e.river?this._smooth(e.river.pts,2,1,i):[],s=t.concat(n);if(e.pts=s,e.aOver=i,e.aEnd=s.length?s[s.length-1].a:0,s.length>1){let c=Pd(s,this.mat);c.userData.route=!0,this.group.add(c),e.mesh=c}let a=this.dd&&this.dd.nldi;if(e.ctx=null,e.river&&a&&a.downstream_xz&&a.downstream_xz.length>=4){let c=a.downstream_xz,h=[];for(let u=0;u<c.length;u+=2)h.push([c[u],c[u+1]]);this._ctxRibbon(e,h,s[s.length-1])}this.rise=this.d.state.rise;let o=Ve.clamp(2+i/110,2.5,9),l=n.length?Ve.clamp(2+(e.aEnd-i)/700,2,6):0;this.anim={t:0,tO:o,tR:l,tC:e.ctx?2.5:0},this.mat.uniforms.uProg.value=0,this.ctxMat.uniforms.uProg.value=-1,this.ring.position.set(e.x0,this._yAt(e.x0,e.z0),e.z0),this.ring.visible=!0}_at(e,t){let i=0,n=e.length-1;for(;n-i>1;){let l=i+n>>1;e[l].a<=t?i=l:n=l}let s=e[i],a=e[n],o=a.a>s.a?Ve.clamp((t-s.a)/(a.a-s.a),0,1):0;return[s.x+(a.x-s.x)*o,s.y+(a.y-s.y)*o,s.z+(a.z-s.z)*o]}update(e,t){let i=this.d.U,n=i.uRainP.value;if(!this.active&&n.x===0&&n.y===0&&!this.group.visible)return;let s=Math.min(1,e*4);if(n.y+=((this.active?1:0)-n.y)*s,n.x+=((this.active&&this.res?1:0)-n.x)*s,!this.active&&n.x<.01&&n.y<.01){n.set(0,0,0,0),this.group.visible=!1,this.mat.uniforms.uProg.value=0;return}this.mat.uniforms.uTime.value+=e,this.ctxMat.uniforms.uTime.value+=e;let a=this.res,o=this.anim,l=d=>Math.max(.35,t.position.distanceTo(d)*.013);if(a&&this.d.state.rise!==this.rise&&a.pts&&(this.rise=this.d.state.rise,a.mesh&&Om(a.mesh,a.pts,(d,f)=>this._yAt(d,f))),this.ring.visible&&(this.ring.scale.setScalar(l(this.ring.position)*2.2),this.ring.material.opacity=.5+.4*Math.sin(this.mat.uniforms.uTime.value*4)),!a||!o)return;o.t+=e;let c=a.pts,h=null,u=null;if(o.ctxOnly?o.t<o.tC&&(h=a.aEnd,u=a.ctx.len*(o.t/o.tC)):o.t<o.tO?h=a.aOver*vM(o.t/o.tO):o.t<o.tO+o.tR?h=a.aOver+(a.aEnd-a.aOver)*((o.t-o.tO)/o.tR):a.ctx&&o.t<o.tO+o.tR+o.tC&&(h=a.aEnd,u=a.ctx.len*((o.t-o.tO-o.tR)/o.tC)),h!==null){this.mat.uniforms.uProg.value=h;let d=this._at(c,h);if(this.drop.position.set(d[0],d[1]+.3,d[2]),u!==null){this.ctxMat.uniforms.uProg.value=u;let f=this._at(a.ctx.pts,u);this.drop.position.set(f[0],f[1]+.3,f[2])}this.drop.scale.setScalar(l(this.drop.position)),this.drop.visible=!0}else this.mat.uniforms.uProg.value=1e9,this.ctxMat.uniforms.uProg.value=1e9,this.drop.visible=!1,this.anim=null,this._changed()}aim(e,t){let i=this.d.hf.raycast(e,t);this.aimHit=i;let n=this.laser.geometry.attributes.position.array,s=i||{x:e.x+t.x*50,y:e.y+t.y*50,z:e.z+t.z*50};return n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=s.x,n[4]=s.y,n[5]=s.z,this.laser.geometry.attributes.position.needsUpdate=!0,this.laser.visible=!0,this.aimRing.visible=!!i,i&&(this.aimRing.position.set(i.x,this._yAt(i.x,i.z)+.03,i.z),this.aimRing.scale.setScalar(Math.max(.3,Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)*.02))),i}fire(){this.laser.visible=!1,this.aimRing.visible=!1;let e=this.aimHit;return this.aimHit=null,e&&this.dropAt(e.x,e.z),!!e}summary(){return this.panel.lines(this.res)}frame(){let e=this.res;if(!e||!e.pts||!this.d.flyTo)return;let t=1/0,i=1/0,n=-1/0,s=-1/0;for(let h of e.pts)t=Math.min(t,h.x),i=Math.min(i,h.z),n=Math.max(n,h.x),s=Math.max(s,h.z);e.wsBox&&(t=Math.min(t,e.wsBox[0]),i=Math.min(i,e.wsBox[1]),n=Math.max(n,e.wsBox[2]),s=Math.max(s,e.wsBox[3]));let a=(t+n)/2,o=(i+s)/2,l=Math.max(120,Math.hypot(n-t,s-i)*.62),c=this._yAt(a,o);this.d.flyTo([a-l*.25,c+l*1.05,o+l*.75],[a,c,o])}};function vM(r){return r=Math.min(Math.max(r,0),1),r*r*(3-2*r)}var co=63710088e-1,bn=Math.PI/180,Zc=class{constructor(e,t){this.lon0=e,this.lat0=t,this.p0=t*bn}fwd(e,t,i=[0,0]){let n=t*bn,s=(e-this.lon0)*bn,a=Math.cos(n)*Math.sin(s);return i[0]=co*.5*Math.log((1+a)/(1-a)),i[1]=-co*(Math.atan2(Math.tan(n),Math.cos(s))-this.p0),i}inv(e,t,i=[0,0]){let n=-t/co+this.p0,s=e/co;return i[1]=Math.asin(Math.sin(n)/Math.cosh(s))/bn,i[0]=this.lon0+Math.atan2(Math.sinh(s),Math.cos(n))/bn,i}},Fd=(r,e)=>r/2**e*360-180,Nd=(r,e)=>Math.atan(Math.sinh(Math.PI*(1-2*r/2**e)))/bn,Qc=(r,e)=>(r+180)/360*2**e,eh=(r,e)=>{let t=Math.sin(r*bn);return(.5-Math.log((1+t)/(1-t))/(4*Math.PI))*2**e};function Xm(r,e){let t=(e[1]-r[1])*bn,i=(e[0]-r[0])*bn,n=Math.sin(t/2)**2+Math.cos(r[1]*bn)*Math.cos(e[1]*bn)*Math.sin(i/2)**2;return 2*(co/1e3)*Math.asin(Math.min(1,Math.sqrt(n)))}var th=86400,ih=class{constructor(e){this.j=e;let t=e.route.coordinates,i=t.length,n=1/0,s=-1/0,a=1/0,o=-1/0;for(let[h,u]of t)n=Math.min(n,h),s=Math.max(s,h),a=Math.min(a,u),o=Math.max(o,u);this.bbox=[n,a,s,o],this.tm=new Zc((n+s)/2,(a+o)/2),this.n=i,this.x=new Float64Array(i),this.z=new Float64Array(i),this.km=new Float64Array(i),this.el=new Float32Array(i);let l=[0,0],c=0;for(let h=0;h<i;h++)this.tm.fwd(t[h][0],t[h][1],l),this.x[h]=l[0],this.z[h]=l[1],h&&(c+=Xm(t[h-1],t[h])),this.km[h]=Array.isArray(e.km)?e.km[h]:c,this.el[h]=Array.isArray(e.elev_m)?Math.max(e.elev_m[h],0):0;this.total=this.km[i-1],this.segments=(e.segments||[]).filter(h=>Number.isFinite(h.km_from)&&Number.isFinite(h.km_to)).sort((h,u)=>h.km_from-u.km_from),this.reservoirs=(e.reservoirs||[]).filter(h=>Number.isFinite(h.km)).sort((h,u)=>h.km-u.km),this.places=(e.places||[]).filter(h=>Number.isFinite(h.lon)&&Number.isFinite(h.lat)).map(h=>{let[u,d]=this.tm.fwd(h.lon,h.lat);return{...h,x:u,z:d,km:Number.isFinite(h.km)?h.km:this.nearestKm(u,d)}}).sort((h,u)=>h.km-u.km),this.ecoregions=(e.ecoregions||[]).filter(h=>Number.isFinite(h.km_from)&&Number.isFinite(h.km_to)),this.maxEl=Math.max(...this.el,1),this._smooth(),this._clock()}_idx(e){let t=0,i=this.n-1;if(e<=this.km[0])return 0;if(e>=this.km[i])return i-1;for(;i-t>1;){let n=t+i>>1;this.km[n]<=e?t=n:i=n}return t}at(e,t={}){let i=this._idx(e),n=this.km[i+1]-this.km[i],s=n>0?Math.min(Math.max((e-this.km[i])/n,0),1):0;return t.x=this.x[i]+(this.x[i+1]-this.x[i])*s,t.z=this.z[i]+(this.z[i+1]-this.z[i])*s,t.el=this.el[i]+(this.el[i+1]-this.el[i])*s,t.k=i,t.u=s,t}nearestKm(e,t){let i=1/0,n=0;for(let s=0;s<this.n-1;s++){let a=this.x[s],o=this.z[s],l=this.x[s+1]-a,c=this.z[s+1]-o,h=l*l+c*c,u=h>0?Math.min(Math.max(((e-a)*l+(t-o)*c)/h,0),1):0,d=(a+l*u-e)**2+(o+c*u-t)**2;d<i&&(i=d,n=this.km[s]+(this.km[s+1]-this.km[s])*u)}return n}segmentAt(e){return this.segments.find(t=>e>=t.km_from&&e<t.km_to)||this.segments[this.segments.length-1]||null}ecoregionAt(e){return this.ecoregions.find(t=>e>=t.km_from&&e<t.km_to)||null}_smooth(){let t=Math.ceil(this.total/.25)+1,i=new Float64Array(t),n=new Float64Array(t),s={};for(let u=0;u<t;u++)this.at(Math.min(u*.25,this.total),s),i[u]=s.x,n[u]=s.z;let a=10,o=30,l=[];for(let u=-o;u<=o;u++)l.push(Math.exp(-(u*u)/(2*a*a)));let c=new Float64Array(t),h=new Float64Array(t);for(let u=0;u<t;u++){let d=0,f=0,p=0;for(let x=-o;x<=o;x++){let g=Math.min(Math.max(u+x,0),t-1),m=l[x+o];d+=i[g]*m,f+=n[g]*m,p+=m}c[u]=d/p,h[u]=f/p}this.cam={step:.25,m:t,x:c,z:h}}smoothAt(e,t={}){let i=this.cam,n=Math.min(Math.max(e/i.step,0),i.m-1.001),s=Math.floor(n),a=n-s,o=Math.max(s-1,0),l=Math.min(s+1,i.m-1),c=Math.min(s+2,i.m-1),h=(u,d,f,p)=>.5*(2*d+(-u+f)*a+(2*u-5*d+4*f-p)*a*a+(-u+3*d-3*f+p)*a*a*a);return t.x=h(i.x[o],i.x[s],i.x[l],i.x[c]),t.z=h(i.z[o],i.z[s],i.z[l],i.z[c]),t}heading(e,t,i=[1,0]){let n=this.smoothAt(Math.max(e-t,0)),s=this.smoothAt(Math.min(e+t,this.total)),a=s.x-n.x,o=s.z-n.z,l=Math.hypot(a,o)||1;return i[0]=a/l,i[1]=o/l,i}_clock(){this.speedNote=this.segments.some(a=>a.speed_note)?"placeholder speeds":"assumed 0.5 m/s";let t=new Set([0,this.total]);for(let a of this.segments)t.add(Math.min(Math.max(a.km_from,0),this.total)),t.add(Math.min(Math.max(a.km_to,0),this.total));for(let a of this.reservoirs)t.add(a.km);let i=[...t].sort((a,o)=>a-o),n=[0],s=[0];for(let a=1;a<i.length;a++){let o=(i[a-1]+i[a])/2,l=this.segmentAt(o),c=l&&l.speed_ms>0?l.speed_ms:.5;n.push(n[a-1]+(i[a]-i[a-1])*1e3/c),s.push(s[a-1]);let h=this.reservoirs.find(u=>Math.abs(u.km-i[a])<1e-9);h&&h.hold_days_placeholder>0&&(n[a]+=h.hold_days_placeholder*th,s[a]+=h.hold_days_placeholder*th)}this.clockK=i,this.clockT=n,this.totalSec=n[n.length-1]}timeAt(e,t=0,i=null){let n=this.clockK,s=this.clockT,a=1;for(;a<n.length-1&&n[a]<e;)a++;let o=i&&i.hold_days_placeholder>0?i.hold_days_placeholder*th:0,l=s[a]-(this.reservoirs.some(h=>Math.abs(h.km-n[a])<1e-9)?(this.reservoirs.find(h=>Math.abs(h.km-n[a])<1e-9).hold_days_placeholder||0)*th:0),c=n[a]>n[a-1]?Math.min(Math.max((e-n[a-1])/(n[a]-n[a-1]),0),1):1;return s[a-1]+(l-s[a-1])*c+o*t}};var tr=`
#define ER 6371008.8
uniform vec3 uCam;          // camera world position
uniform vec3 uSun;          // unit vector towards the sun
uniform float uExag;        // vertical exaggeration
uniform float uHaze;        // haze density (1/m)
vec3 skyCol(vec3 d) {
  float e = clamp(d.y, -0.05, 1.0);
  vec3 hor = vec3(0.62, 0.70, 0.78), zen = vec3(0.10, 0.25, 0.52);
  vec3 c = mix(hor, zen, pow(max(e, 0.0), 0.55));
  float s = max(dot(d, uSun), 0.0);
  c += vec3(1.0, 0.72, 0.42) * (pow(s, 6.0) * 0.22 + pow(s, 64.0) * 0.35) * (1.0 - 0.6 * max(e, 0.0));
  return c;
}
vec3 haze(vec3 col, vec3 w) {
  vec3 v = w - uCam; float d = length(v);
  vec3 dir = v / max(d, 1.0);
  // thinner haze high up: the optical depth falls off with the mean height of the ray
  float hm = max(0.5 * (w.y + uCam.y), 0.0);
  float k = d * uHaze * exp(-hm / 9000.0);
  float f = 1.0 - exp(-pow(k, 1.15));
  return mix(col, skyCol(vec3(dir.x, max(dir.y, 0.0) * 0.4, dir.z)), clamp(f, 0.0, 1.0));
}
vec3 curved(vec3 p) { vec2 d = p.xz - uCam.xz; p.y -= dot(d, d) / (2.0 * ER); return p; }
`,$m=`
uniform sampler2D uH;
float dec(ivec2 p) {
  vec3 c = texelFetch(uH, clamp(p, ivec2(0), ivec2(255)), 0).rgb * 255.0;
  return c.r * 256.0 + c.g + c.b / 256.0 - 32768.0;
}
float hAt(vec2 uv) {
  vec2 p = uv * 256.0 - 0.5; vec2 f = fract(p); ivec2 i = ivec2(floor(p));
  return mix(mix(dec(i), dec(i + ivec2(1, 0)), f.x), mix(dec(i + ivec2(0, 1)), dec(i + ivec2(1, 1)), f.x), f.y);
}
`,Km=`
${tr}
${$m}
uniform float uSkirt;       // skirt depth (m, before exaggeration)
varying vec2 vUv;
varying vec3 vW;
varying float vH;
void main() {
  vUv = uv;
  float h = hAt(uv);
  vH = h;
  vec3 p = vec3(position.x, (max(h, 0.0) - position.y * uSkirt) * uExag, position.z);
  p = curved(p);
  vW = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Ym=`
${tr}
${$m}
uniform vec2 uTexel;        // metres per texel (east, south)
uniform float uFade;        // 0..1 tile fade-in
varying vec2 vUv;
varying vec3 vW;
varying float vH;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 hypso(float h) {
  // true metres -> tint (coastal marsh green, prairie, oak savanna, limestone hills, high ground)
  vec3 c = vec3(0.13, 0.22, 0.11);
  c = mix(c, vec3(0.17, 0.27, 0.11), smoothstep(2.0, 40.0, h));
  c = mix(c, vec3(0.24, 0.32, 0.13), smoothstep(40.0, 140.0, h));
  c = mix(c, vec3(0.31, 0.34, 0.16), smoothstep(140.0, 260.0, h));
  c = mix(c, vec3(0.40, 0.37, 0.22), smoothstep(260.0, 420.0, h));
  c = mix(c, vec3(0.46, 0.40, 0.30), smoothstep(420.0, 800.0, h));
  c = mix(c, vec3(0.78, 0.76, 0.72), smoothstep(1200.0, 2200.0, h));
  return c;
}
void main() {
  float d = 1.0 / 256.0;
  float hx0 = max(hAt(vUv - vec2(d, 0.0)), 0.0), hx1 = max(hAt(vUv + vec2(d, 0.0)), 0.0);
  float hz0 = max(hAt(vUv - vec2(0.0, d)), 0.0), hz1 = max(hAt(vUv + vec2(0.0, d)), 0.0);
  vec3 n = normalize(vec3(-(hx1 - hx0) / (2.0 * uTexel.x) * uExag, 1.0, -(hz1 - hz0) / (2.0 * uTexel.y) * uExag));
  float h = vH;
  vec3 col;
  if (h < 0.2) {                 // Terrarium sea is 0 m (SRTM areas) or negative (bathymetry)
    // sea: depth colour, sky reflection with Fresnel, a soft sun glint
    vec3 v = normalize(uCam - vW);
    float depth = clamp(-h / 40.0, 0.0, 1.0);
    vec3 water = mix(vec3(0.09, 0.27, 0.30), vec3(0.025, 0.09, 0.17), depth);
    float fr = 0.03 + 0.97 * pow(1.0 - max(v.y, 0.0), 5.0);
    vec3 r = reflect(-v, vec3(0.0, 1.0, 0.0));
    col = mix(water, skyCol(r), fr * 0.55) + vec3(1.0, 0.85, 0.6) * pow(max(dot(r, uSun), 0.0), 220.0) * 0.6;
    col = mix(col, vec3(0.20, 0.30, 0.24), smoothstep(-1.0, 0.2, h) * 0.25);   // shallows
  } else {
    float wobble = vnoise(vW.xz / 2600.0) * 0.6 + vnoise(vW.xz / 700.0) * 0.4;
    vec3 base = hypso(h + (wobble - 0.5) * 40.0);
    float slope = 1.0 - n.y;
    base = mix(base, vec3(0.42, 0.36, 0.27), smoothstep(0.04, 0.30, slope) * 0.6);
    float lam = max(dot(n, uSun), 0.0);
    float sky = 0.5 + 0.5 * n.y;
    col = base * (vec3(1.0, 0.92, 0.80) * pow(lam, 1.2) * 1.25 + vec3(0.32, 0.40, 0.55) * sky * 0.42);
  }
  col = haze(col, vW);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,Jm=`
varying vec2 vNdc;
void main() { vNdc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,Zm=`
${tr}
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
varying vec2 vNdc;
void main() {
  vec4 v = uInvProj * vec4(vNdc, 1.0, 1.0);
  vec3 d = normalize((uCamWorld * vec4(v.xyz / v.w, 0.0)).xyz);
  gl_FragColor = vec4(skyCol(d), 1.0);
  #include <colorspace_fragment>
}`,Qm=`
${tr}
attribute vec2 aDir;        // unit tangent (east, south)
attribute float aSide;      // -1 / +1
attribute float aKm;
attribute float aHalf;      // half width (m)
uniform vec2 uRes;          // drawing-buffer size (px)
uniform float uMinPx;
uniform float uPull;        // fraction of the view distance the ribbon is drawn towards the camera
uniform float uLift;
varying float vKm;
varying float vSide;
varying float vD;
vec4 clipOf(vec3 p) { vec4 v = viewMatrix * vec4(curved(p), 1.0); v.xyz *= (1.0 - uPull); return projectionMatrix * v; }
void main() {
  vKm = aKm; vSide = aSide;
  vec3 c = vec3(position.x, max(position.y, 0.0) * uExag + uLift, position.z);
  vec3 nrm = vec3(-aDir.y, 0.0, aDir.x);
  vec4 cc = clipOf(c), oc = clipOf(c + nrm * aHalf);
  float px = length((oc.xy / oc.w - cc.xy / cc.w) * 0.5 * uRes);
  float k = px < uMinPx * 0.5 ? uMinPx * 0.5 / max(px, 1e-3) : 1.0;
  if (cc.w < 1.0) k = 1.0;
  vec3 p = c + nrm * aHalf * k * aSide;
  vD = length(p - uCam);
  gl_Position = clipOf(p);
}`,eg=`
${tr}
uniform float uDropKm;
uniform float uTrailKm;
uniform float uOpacity;
varying float vKm;
varying float vSide;
varying float vD;
void main() {
  vec3 river = vec3(0.16, 0.42, 0.72);
  vec3 done = vec3(0.30, 0.62, 0.92);
  float behind = step(vKm, uDropKm);
  vec3 col = mix(river, done, behind * 0.8);
  float t = (uDropKm - vKm) / max(uTrailKm, 1e-3);
  float trail = behind * (1.0 - smoothstep(0.0, 1.0, t));
  col = mix(col, vec3(0.95, 1.05, 1.15), trail * 0.55);
  float edge = 1.0 - smoothstep(0.55, 1.0, abs(vSide));
  float far = 1.0 - smoothstep(180000.0, 420000.0, vD);
  gl_FragColor = vec4(col, (0.45 + 0.55 * edge) * uOpacity * max(far, 0.25));
  #include <colorspace_fragment>
}`,tg=`
${tr}
uniform vec3 uPos;
uniform vec2 uRes;
uniform float uPx;
varying vec2 vQ;
void main() {
  vQ = position.xy;
  vec4 c = projectionMatrix * viewMatrix * vec4(curved(uPos), 1.0);
  c.xy += position.xy * uPx / uRes * 2.0 * c.w;
  c.z = -c.w * 0.999;      // always in front: the drop is the subject
  gl_Position = c;
}`,ig=`
uniform float uPulse;
varying vec2 vQ;
void main() {
  float r = length(vQ);
  float core = smoothstep(0.22, 0.12, r);
  float glow = exp(-r * r * 9.0) * (0.75 + 0.25 * uPulse);
  float ring = smoothstep(0.06, 0.0, abs(r - 0.32 - 0.12 * uPulse)) * 0.35 * (1.0 - uPulse);
  vec3 col = vec3(0.55, 0.85, 1.0) * glow * 1.3 + vec3(1.0) * core + vec3(0.7, 0.9, 1.0) * ring;
  gl_FragColor = vec4(col, clamp(glow + core + ring, 0.0, 1.0));
  #include <colorspace_fragment>
}`,ng=`
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,sg=`
uniform sampler2D uTex;
uniform float uA;
varying vec2 vUv;
void main() { gl_FragColor = vec4(texture2D(uTex, vUv).rgb, uA); }`;var yM=900,rg=3e4,Ud=class{constructor(e,t,i){this.z=e,this.x=t,this.y=i,this.key=`${e}/${t}/${i}`,this.state=0,this.kids=null,this.used=0}},nh=class{constructor(e){let t=e.route;this.tm=e.tm,this.route=t,this.url=e.url,this.zmin=e.zmin??6,this.zmax=e.zmax??12,this.U=e.uniforms,this.group=e.group,this.nodes=new Map,this.ready=0,this.inflight=new Map,this.arrived=[],this.frame=0,this.G=64,this.texelPx=1.6,this.cap=260,this.maxInflight=6,this.maxBuild=4,this.stats={drawn:0,cached:0,loading:0,failed:0,requested:0,loaded:0,bytes:0},this.errors=0,this.okCount=0,this._box=new si,this._fr=new Pi,this._m=new Pe,this._v=new C;let i=[];for(let x=0;x<=t.total;x+=1){let g=t.at(x);i.push(g.x,g.z)}this.rpts=i;let[n,s,a,o]=t.bbox,l=this.zmin,c=3.2,h=2.8,u=Math.floor(Qc(n-c,l)),d=Math.floor(Qc(a+c,l)),f=Math.floor(eh(o+h,l)),p=Math.floor(eh(s-h,l));this.roots=[];for(let x=f;x<=p;x++)for(let g=u;g<=d;g++)this.roots.push(this._node(l,g,x))}setQuality(e){Object.assign(this,e)}_node(e,t,i){let n=`${e}/${t}/${i}`,s=this.nodes.get(n);if(s)return s;s=new Ud(e,t,i);let a=1/0,o=1/0,l=-1/0,c=-1/0,h=[0,0];for(let p=0;p<=4;p++)for(let[x,g]of[[p/4,0],[p/4,1],[0,p/4],[1,p/4]])this.tm.fwd(Fd(t+x,e),Nd(i+g,e),h),a=Math.min(a,h[0]),l=Math.max(l,h[0]),o=Math.min(o,h[1]),c=Math.max(c,h[1]);s.ax=a,s.az=o,s.bx=l,s.bz=c,s.w=l-a;let u=1/0,d=this.rpts;for(let p=0;p<d.length;p+=2){let x=Math.max(a-d[p],0,d[p]-l),g=Math.max(o-d[p+1],0,d[p+1]-c);u=Math.min(u,x*x+g*g)}let f=Math.sqrt(u)/1e3;return s.maxZ=f<7?12:f<16?11:f<35?10:f<75?9:f<150?8:7,this.nodes.set(n,s),s}_kids(e){if(!e.kids){let t=e.z+1,i=e.x*2,n=e.y*2;e.kids=[this._node(t,i,n),this._node(t,i+1,n),this._node(t,i,n+1),this._node(t,i+1,n+1)]}return e.kids}update(e,t,i){this.frame++;let n=this.frame,s=this.U,a=s.uExag.value,o=e.position;this._fr.setFromProjectionMatrix(this._m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let l=t/(2*Math.tan(e.fov*Math.PI/360)),c=[],h=[],u=this._box,d=this._v,f=x=>{let g=Math.max(x.ax-o.x,0,o.x-x.bx),m=Math.max(x.az-o.z,0,o.z-x.bz),b=Math.max(Math.abs(x.ax-o.x),Math.abs(x.bx-o.x)),y=Math.max(Math.abs(x.az-o.z),Math.abs(x.bz-o.z));if(u.min.set(x.ax,-(b*b+y*y)/(2*63710088e-1)-50,x.az),u.max.set(x.bx,yM*a-(g*g+m*m)/(2*63710088e-1),x.bz),!this._fr.intersectsBox(u))return;x.used=n;let _=Math.max(u.distanceToPoint(d.copy(o)),1),M=x.w/256*l/_;if(x.z<Math.min(x.maxZ,this.zmax)&&M>this.texelPx){let S=this._kids(x),v=!0;for(let w of S)w.used=n,w.state!==2&&(v=!1,(w.state!==3||performance.now()-w.failedAt>rg)&&c.push([w,_]));if(v){for(let w of S)f(w);return}}x.state===2?h.push(x):(x.state!==3||performance.now()-x.failedAt>rg)&&c.push([x,_])};for(let x of this.roots)f(x);for(let x of this.group.children)x.visible=!1;let p=0;for(let x of h)x.d2=((x.ax+x.bx)/2-o.x)**2+((x.az+x.bz)/2-o.z)**2;h.sort((x,g)=>x.d2-g.d2),h.forEach((x,g)=>{x.mesh.visible=!0,x.mesh.renderOrder=g,x.used=n,p+=x.tris}),this.stats.drawn=h.length,this.stats.tris=p,c.sort((x,g)=>x[0].z-g[0].z||x[1]-g[1]);for(let[x]of c){if(this.inflight.size>=this.maxInflight)break;(x.state===0||x.state===3)&&this._load(x)}for(let[x]of c)x.wanted=n;for(let[x,g]of this.inflight)n-x.wanted>120&&(g.abort(),this.inflight.delete(x),x.state=0);for(let x=0;x<this.maxBuild&&this.arrived.length;x++)this._build(...this.arrived.shift());if(this.ready>this.cap){let x=[...this.nodes.values()].filter(g=>g.state===2&&n-g.used>30&&g.z>this.zmin).sort((g,m)=>g.used-m.used);for(let g=0;g<x.length&&this.ready>this.cap;g++)this._evict(x[g])}this.stats.cached=this.ready,this.stats.loading=this.inflight.size+this.arrived.length}_load(e){let t=new AbortController;e.state=1,e.wanted=this.frame,this.inflight.set(e,t),this.stats.requested++;let i=this.url.replace("{z}",e.z).replace("{x}",e.x).replace("{y}",e.y);fetch(i,{signal:t.signal,mode:"cors",credentials:"omit"}).then(n=>{if(!n.ok)throw new Error(`HTTP ${n.status}`);return n.blob()}).then(n=>(this.stats.bytes+=n.size,createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}))).then(n=>{if(this.inflight.get(e)!==t){n.close();return}this.inflight.delete(e),this.okCount++,this.arrived.push([e,n])}).catch(n=>{t.signal.aborted||(this.inflight.delete(e),e.state=3,e.failedAt=performance.now(),this.errors++,this.stats.failed++,this.errors<=3&&console.warn("journey tile",e.key,n.message||n))})}_build(e,t){if(e.state!==1){t.close();return}let i=this.G,n=i+1,s=n*n+4*i,a=e.z,o=new Float32Array(s*3),l=new Float32Array(s*2),c=[0,0],h=new Float64Array(n),u=new Float64Array(n);for(let M=0;M<n;M++)h[M]=Fd(e.x+M/i,a),u[M]=Nd(e.y+M/i,a);for(let M=0;M<n;M++)for(let S=0;S<n;S++){let v=M*n+S;this.tm.fwd(h[S],u[M],c),o[v*3]=c[0],o[v*3+2]=c[1],l[v*2]=S/i,l[v*2+1]=M/i}let d=[];for(let M=0;M<i;M++)d.push(M);for(let M=0;M<i;M++)d.push(M*n+i);for(let M=i;M>0;M--)d.push(i*n+M);for(let M=i;M>0;M--)d.push(M*n);let f=n*n;d.forEach((M,S)=>{let v=f+S;o[v*3]=o[M*3],o[v*3+1]=1,o[v*3+2]=o[M*3+2],l[v*2]=l[M*2],l[v*2+1]=l[M*2+1]});let p=new Uint16Array(i*i*6+d.length*6),x=0;for(let M=0;M<i;M++)for(let S=0;S<i;S++){let v=M*n+S,w=v+1,P=v+n,R=P+1;p[x++]=v,p[x++]=P,p[x++]=w,p[x++]=w,p[x++]=P,p[x++]=R}for(let M=0;M<d.length;M++){let S=d[M],v=d[(M+1)%d.length],w=f+M,P=f+(M+1)%d.length;p[x++]=S,p[x++]=P,p[x++]=w,p[x++]=S,p[x++]=v,p[x++]=P}let g=new qe;g.setAttribute("position",new Ne(o,3)),g.setAttribute("uv",new Ne(l,2)),g.setIndex(new Ne(p,1));let m=new yt(t);m.flipY=!1,m.premultiplyAlpha=!1,m.generateMipmaps=!1,m.minFilter=m.magFilter=Nt,m.colorSpace=ci,m.needsUpdate=!0;let b=this.U,y=new Mt({vertexShader:Km,fragmentShader:Ym,uniforms:{uCam:b.uCam,uSun:b.uSun,uExag:b.uExag,uHaze:b.uHaze,uH:{value:m},uTexel:{value:new _e(e.w/256,(e.bz-e.az)/256)},uSkirt:{value:Math.max(e.w/i*.6,20)},uFade:{value:1}}}),_=new Ge(g,y);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.visible=!1,this.group.add(_),e.mesh=_,e.tex=m,e.bmp=t,e.state=2,e.tris=p.length/3,e.pix=null,this.ready++,this.stats.loaded++}_evict(e){this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.tex.dispose(),e.bmp&&e.bmp.close(),e.mesh=e.tex=e.bmp=e.pix=null,e.state=0,this.ready--}heightAt(e,t){let i=this.tm.inv(e,t);for(let n=Math.min(11,this.zmax);n>=this.zmin;n--){let s=Qc(i[0],n),a=eh(i[1],n),o=this.nodes.get(`${n}/${Math.floor(s)}/${Math.floor(a)}`);if(!o||o.state!==2)continue;if(!o.pix)try{let g=new OffscreenCanvas(256,256),m=g.getContext("2d",{willReadFrequently:!0});m.drawImage(o.bmp,0,0),o.pix=m.getImageData(0,0,256,256).data}catch{return null}let l=(s-Math.floor(s))*256-.5,c=(a-Math.floor(a))*256-.5,h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,p=o.pix,x=(g,m)=>{g=Math.min(Math.max(g,0),255),m=Math.min(Math.max(m,0),255);let b=(m*256+g)*4;return p[b]*256+p[b+1]+p[b+2]/256-32768};return(x(h,u)*(1-d)+x(h+1,u)*d)*(1-f)+(x(h,u+1)*(1-d)+x(h+1,u+1)*d)*f}return null}dispose(){for(let e of this.nodes.values())e.state===2&&this._evict(e);for(let e of this.inflight.values())e.abort();this.inflight.clear()}};var _M=`
.jr-root { position: absolute; inset: 0; z-index: 30; pointer-events: none; color: var(--text); font-size: 13px; }
.jr-root[hidden] { display: none; }
.jr-on > :not(.view):not(.jr-root) { display: none !important; }
.jr-hit { position: absolute; inset: 0; pointer-events: auto; cursor: grab; touch-action: none; }
.jr-hit:active { cursor: grabbing; }
.jr-glass { background: var(--bg); border: 1px solid var(--line); backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); box-shadow: 0 10px 30px rgba(0,0,0,.35); border-radius: 12px; }
.jr-top { position: absolute; left: 14px; right: 14px; top: 12px; display: flex; gap: 10px; align-items: center; pointer-events: none; }
.jr-top > * { pointer-events: auto; }
.jr-back { font: 600 13px system-ui, sans-serif; color: var(--text); padding: 8px 12px; cursor: pointer; }
.jr-back:hover { background: rgba(94,234,212,.18); }
.jr-title { padding: 7px 12px; }
.jr-title h1 { margin: 0; font-size: 14px; } .jr-title p { margin: 1px 0 0; color: var(--muted); font-size: 11.5px; }
.jr-ex { margin-left: auto; display: flex; gap: 8px; align-items: center; padding: 7px 12px; font-size: 12px; }
.jr-ex input { width: 110px; accent-color: var(--accent); }
.jr-labels { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.jr-lab { position: absolute; left: 0; top: 0; white-space: nowrap; pointer-events: auto; cursor: pointer; font: 600 12px/1 system-ui, sans-serif; color: #f1f5f9; text-shadow: 0 1px 3px rgba(0,0,0,.9), 0 0 8px rgba(0,0,0,.6); transform-origin: 0 100%; transition: opacity .25s; }
.jr-lab i { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 5px; background: #fde68a; box-shadow: 0 0 0 2px rgba(0,0,0,.45); vertical-align: 1px; }
.jr-lab.k-confluence i { background: #7dd3fc; } .jr-lab.k-lake i { background: #38bdf8; border-radius: 2px; } .jr-lab.k-mouth i { background: #f5b84a; }
.jr-lab.k-gauge i { background: #a7f3d0; border-radius: 1px; } .jr-lab.k-ecoregion { font-style: italic; color: #d9f99d; } .jr-lab.k-ecoregion i { display: none; }
.jr-lab.k-city { font-weight: 500; color: #e2e8f0; } .jr-lab.k-city i { width: 5px; height: 5px; background: #e2e8f0; }
.jr-cap { position: absolute; left: 14px; bottom: 188px; width: 330px; padding: 10px 12px; pointer-events: auto; transition: opacity .4s; }
.jr-cap[hidden] { display: none; }
.jr-cap h2 { margin: 0 0 3px; font-size: 14px; text-transform: none; letter-spacing: 0; color: var(--text); }
.jr-cap .k { color: var(--muted); font-size: 10.5px; text-transform: uppercase; letter-spacing: .8px; }
.jr-cap p { margin: 4px 0 0; line-height: 1.45; }
.jr-cap a { color: #7dd3fc; font-size: 11.5px; }
.jr-note { position: absolute; left: 50%; top: 66px; transform: translateX(-50%); padding: 8px 12px; font-size: 12px; pointer-events: auto; max-width: 520px; text-align: center; }
.jr-note[hidden] { display: none; }
.jr-load { position: absolute; right: 14px; top: 62px; font-size: 11px; color: var(--muted); padding: 4px 8px; border-radius: 8px; background: rgba(0,0,0,.35); transition: opacity .4s; opacity: 0; }
.jr-strip { position: absolute; left: 14px; right: 14px; bottom: 26px; padding: 8px 10px 8px; pointer-events: auto; }
.jr-row { display: flex; gap: 10px; align-items: center; margin-bottom: 6px; flex-wrap: wrap; }
.jr-play { width: 34px; height: 30px; border-radius: 8px; border: 1px solid var(--line); background: var(--accent); color: var(--accent-ink); font-size: 14px; cursor: pointer; }
.jr-chip { border: 1px solid var(--line); background: rgba(255,255,255,.06); color: var(--text); border-radius: 999px; padding: 4px 10px; font: 600 12px system-ui, sans-serif; cursor: pointer; }
.jr-clock { font: 650 18px/1 system-ui, sans-serif; font-variant-numeric: tabular-nums; min-width: 128px; }
.jr-tag { font-size: 10.5px; color: #fde68a; border: 1px solid rgba(253,230,138,.4); border-radius: 999px; padding: 2px 8px; cursor: help; }
.jr-info { color: var(--muted); font-variant-numeric: tabular-nums; flex: 1; min-width: 240px; }
.jr-info b { color: var(--text); font-weight: 600; }
.jr-prof { display: block; width: 100%; height: 112px; border-radius: 8px; cursor: ew-resize; touch-action: none; }
.jr-attr { position: absolute; left: 14px; right: 14px; bottom: 6px; font-size: 10.5px; color: rgba(226,232,240,.75); text-shadow: 0 1px 2px #000; pointer-events: auto; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jr-attr a { color: inherit; }
.jr-fade { position: absolute; inset: 0; background: #0b1114; opacity: 0; pointer-events: none; transition: opacity .5s; }
@media (max-width: 720px) { .jr-title p, .jr-ex span { display: none; } .jr-ex input { width: 80px; } .jr-cap { left: 14px; right: 14px; width: auto; bottom: 196px; } .jr-prof { height: 90px; } }
`,qi=r=>String(r??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ag=["rgba(163,230,53,.16)","rgba(250,204,21,.14)","rgba(251,146,60,.13)","rgba(45,212,191,.14)","rgba(167,139,250,.14)","rgba(244,114,182,.12)"],og=["#38bdf8","#60a5fa","#818cf8","#2dd4bf","#22d3ee"],MM={mouth:0,confluence:1,lake:1,gauge:2,city:3,ecoregion:4};function SM(r){let e=r/86400;if(e<1)return`${Math.max(Math.round(r/3600),0)} h`;let t=Math.floor(e),i=Math.round((e-t)*24);return e>=45?`Day ${t+1} (~${Math.round(e/30.4)} months)`:i===24?`Day ${t+2}`:`Day ${t+1} · ${i} h`}var sh=class{constructor(e,t,i,n){this.route=i,this.cb=n,document.getElementById("jr-style")||document.head.appendChild(Object.assign(document.createElement("style"),{id:"jr-style",textContent:_M}));let s=this.el=document.createElement("div");s.className="jr-root",s.hidden=!0;let a=[...new Set(i.segments.map(f=>f.name.replace(/ River$/,"")))].join(" → ");s.innerHTML=`<div class="jr-hit" aria-label="Journey view: drag to look around, scroll to zoom"></div>
<div class="jr-labels"></div>
<div class="jr-top">
  <button class="jr-back jr-glass" type="button" data-j="back">&#8592; Back to Larkspur</button>
  <div class="jr-title jr-glass"><h1>Journey to the Gulf</h1><p>${qi(a||"Downstream")} → Gulf · ${Math.round(i.total)} km (${Math.round(i.total/1.609)} mi)</p></div>
  <label class="jr-ex jr-glass" title="Vertical exaggeration: the relief is stretched so the gentle Texas slopes are visible"><span>Relief</span><input type="range" min="1" max="8" step="0.5" value="4" data-j="ex"><output>4×</output></label>
</div>
<div class="jr-note jr-glass" hidden></div>
<div class="jr-load"></div>
<aside class="jr-cap jr-glass" hidden aria-live="polite"></aside>
<div class="jr-strip jr-glass">
  <div class="jr-row">
    <button class="jr-play" type="button" data-j="play" aria-label="Play">&#9654;</button>
    <button class="jr-chip" type="button" data-j="speed" title="Playback speed">1×</button>
    <div class="jr-clock" title="Time since the drop left the scene (illustrative)">0 h</div>
    <span class="jr-tag" title="">Illustrative times</span>
    <div class="jr-info"></div>
    <button class="jr-chip" type="button" data-j="view" title="Reset the chase camera (double-click the map does the same)">Chase view</button>
  </div>
  <canvas class="jr-prof" aria-label="Elevation profile from the scene to the Gulf; drag to move the drop"></canvas>
</div>
<div class="jr-attr"></div>
<div class="jr-fade"></div>`,e.appendChild(s);let o=f=>s.querySelector(f);this.hit=o(".jr-hit"),this.labelsEl=o(".jr-labels"),this.note=o(".jr-note"),this.load=o(".jr-load"),this.cap=o(".jr-cap"),this.playBtn=o("[data-j=play]"),this.speedBtn=o("[data-j=speed]"),this.clock=o(".jr-clock"),this.info=o(".jr-info"),this.tag=o(".jr-tag"),this.canvas=o(".jr-prof"),this.ex=o("[data-j=ex]"),this.exOut=o(".jr-ex output"),this.attr=o(".jr-attr"),this.fadeEl=o(".jr-fade"),this.strip=o(".jr-strip");let l=i.reservoirs.filter(f=>f.hold_days_placeholder>0).map(f=>`${f.name}: held ~${f.hold_days_placeholder} days`).join("; "),c=new Map;for(let f of i.segments){let p=f.name.replace(/ River$/,"");c.set(p,[...c.get(p)||[],(+f.speed_ms).toFixed(2)])}this.tag.title=`The clock is illustrative: each river uses a placeholder speed (${[...c].map(([f,p])=>`${f} ${[...new Set(p)].join("–")} m/s`).join(", ")})${l?`; ${l}`:""}. Real travel depends on the flow — days in a flood, months in a drought.`,s.addEventListener("click",f=>{let p=f.target.closest("[data-j]")?.dataset.j;p==="back"?n.back():p==="play"?n.play():p==="speed"?n.speed():p==="view"&&n.resetView();let x=f.target.closest(".jr-lab");x&&n.jump(+x.dataset.km,+x.dataset.i)}),this.ex.addEventListener("input",()=>{this.exOut.textContent=`${this.ex.value}×`,n.exag(+this.ex.value)});let h=!1,u=f=>{let p=this.canvas.getBoundingClientRect();n.scrub(Math.min(Math.max((f.clientX-p.left)/p.width,0),1)*i.total,h)};this.canvas.addEventListener("pointerdown",f=>{h=!0,this.canvas.setPointerCapture(f.pointerId),u(f)}),this.canvas.addEventListener("pointermove",f=>{h&&u(f)});let d=f=>{h&&(h=!1,u(f))};this.canvas.addEventListener("pointerup",d),this.canvas.addEventListener("pointercancel",d),this.labels=i.places.map((f,p)=>{let x=document.createElement("div");return x.className=`jr-lab k-${qi(f.kind||"place")}`,x.dataset.km=f.km,x.dataset.i=p,x.innerHTML=`<i></i>${qi(f.name)}`,x.title=f.blurb||"",x.style.display="none",this.labelsEl.appendChild(x),{p:f,d:x,w:0,prio:MM[f.kind]??3,shown:!1}}),this.static=null,this.lastKm=-1,this.capShown=-1}setAttribution(e){this.attr.innerHTML=e}setNote(e){e!==this._n&&(this._n=e,this.note.hidden=!e,e&&(this.note.textContent=e))}setLoading(e){let t=e?`Loading terrain… ${e}`:"";t!==this._l&&(this._l=t,this.load.textContent=t,this.load.style.opacity=e?1:0)}setPlaying(e){this.playBtn.innerHTML=e?"&#10074;&#10074;":"&#9654;",this.playBtn.setAttribute("aria-label",e?"Pause":"Play")}setSpeed(e){this.speedBtn.textContent=`${e}×`}caption(e){if(e===this.capShown)return;if(this.capShown=e,e<0){this.cap.hidden=!0;return}let t=this.route.places[e];this.cap.innerHTML=`<div class="k">${qi(t.kind||"place")} · km ${Math.round(t.km)}</div><h2>${qi(t.name)}</h2>${t.blurb?`<p>${qi(t.blurb)}</p>`:""}${t.source?`<p><a href="${qi(t.source)}" target="_blank" rel="noopener noreferrer">Source</a></p>`:""}`,this.cap.hidden=!1}readout(e,t,i,n){let s=this.route,a=s.segmentAt(e),o=s.ecoregionAt(e),l=SM(t);l!==this._c&&(this.clock.textContent=this._c=l);let c=`<b>${qi(a?a.name:"River")}</b> · km ${Math.round(e)} of ${Math.round(s.total)} · ${Math.round(i)} m (${Math.round(i/.3048)} ft) above sea level${o?` · ${qi(o.name)}`:""}`;c!==this._h&&(this.info.innerHTML=this._h=c)}placeLabels(e){(!this._lim||++this._limN>30)&&(this._limN=0,this._lim=[this.labelsEl.clientWidth,this.strip.offsetTop-6]);let t=[],i=e.filter(s=>s.vis).sort((s,a)=>s.L.prio-a.L.prio||s.dist-a.dist),n=new Set;for(let s of i){let a=s.L;a.w||(a.d.style.display="",a.w=a.d.offsetWidth||80,a.shown||(a.d.style.display="none"));let o=[s.x-4,s.y-16,s.x+a.w+4,s.y+2];o[2]>this._lim[0]-4||o[0]<4||o[1]<70||o[3]>this._lim[1]||t.some(l=>o[0]<l[2]&&o[2]>l[0]&&o[1]<l[3]&&o[3]>l[1])||(t.push(o),n.add(a),a.d.style.transform=`translate(${s.x.toFixed(1)}px, ${(s.y-12).toFixed(1)}px)`,a.d.style.opacity=s.alpha.toFixed(2))}for(let s of this.labels){let a=n.has(s);a!==s.shown&&(s.shown=a,s.d.style.display=a?"":"none")}}drawProfile(e,t){let i=this.canvas,n=Math.min(window.devicePixelRatio||1,2),s=Math.round(i.clientWidth*n),a=Math.round(i.clientHeight*n);if(!s||!a||((i.width!==s||i.height!==a||!this.static)&&(i.width=s,i.height=a,this.static=this._static(s,a,n),t=!0),!t&&Math.abs(e-this.lastKm)<this.route.total/s/4))return;this.lastKm=e;let o=i.getContext("2d"),l=this.route,{x:c,y:h,top:u,bot:d}=this.static;o.clearRect(0,0,s,a),o.drawImage(this.static.can,0,0);let f=c(e);o.save(),o.beginPath(),o.rect(c(0),0,f-c(0),a),o.clip(),o.fillStyle="rgba(125, 211, 252, .28)",o.fill(this.static.area),o.restore();let p=l.at(e);o.strokeStyle="rgba(255,255,255,.85)",o.lineWidth=1.2*n,o.beginPath(),o.moveTo(f,u),o.lineTo(f,d),o.stroke(),o.fillStyle="#e0f2fe",o.shadowColor="#7dd3fc",o.shadowBlur=10*n,o.beginPath(),o.arc(f,h(p.el),4.5*n,0,Math.PI*2),o.fill(),o.shadowBlur=0}_static(e,t,i){let n=this.route,s=document.createElement("canvas");s.width=e,s.height=t;let a=s.getContext("2d"),o=34*i,l=8*i,c=16*i,h=t-18*i,u=Math.max(Math.ceil(n.maxEl/50)*50,50),d=S=>o+S/n.total*(e-o-l),f=S=>h-Math.max(S,0)/u*(h-c-4*i);a.fillStyle="rgba(8, 18, 26, .55)",a.fillRect(0,0,e,t);let p=(S,v=600)=>`${v} ${S*i}px system-ui, sans-serif`,x=[...new Set(n.ecoregions.map(S=>S.name))];n.ecoregions.forEach(S=>{let v=d(Math.max(S.km_from,0)),w=d(Math.min(S.km_to,n.total));a.fillStyle=ag[x.indexOf(S.name)%ag.length],a.fillRect(v,0,w-v,h),a.fillStyle="rgba(226, 232, 240, .78)",a.font=p(10,500);let P=S.name;if(a.measureText(P).width<w-v-6*i)a.fillText(P,v+4*i,11*i);else{let D=P.replace(/^(Texas|Western|East Central Texas|Southern|Central)\s+/,"");a.measureText(D).width<w-v-6*i&&a.fillText(D,v+4*i,11*i)}}),a.strokeStyle="rgba(255,255,255,.08)",a.lineWidth=1,a.fillStyle="rgba(203,213,225,.7)",a.font=p(9,500);let g=u>400?200:u>160?100:50;for(let S=0;S<=u;S+=g)a.beginPath(),a.moveTo(o,f(S)),a.lineTo(e-l,f(S)),a.stroke(),a.fillText(`${S} m`,2*i,f(S)+3*i);let m=new Path2D,b=n.n,y=Math.max(1,Math.floor(b/(e/1.5)));m.moveTo(d(n.km[0]),h);for(let S=0;S<b;S+=y)m.lineTo(d(n.km[S]),f(n.el[S]));m.lineTo(d(n.km[b-1]),f(n.el[b-1])),m.lineTo(d(n.km[b-1]),h),m.closePath();let _=a.createLinearGradient(0,c,0,h);_.addColorStop(0,"rgba(214, 196, 150, .55)"),_.addColorStop(1,"rgba(98, 135, 84, .40)"),a.fillStyle=_,a.fill(m),a.strokeStyle="rgba(241, 245, 249, .85)",a.lineWidth=1.3*i,a.beginPath();for(let S=0;S<b;S+=y){let v=d(n.km[S]),w=f(n.el[S]);S?a.lineTo(v,w):a.moveTo(v,w)}a.stroke();let M=[];for(let S of n.segments){let v=M[M.length-1];v&&v.name===S.name?v.km_to=S.km_to:M.push({name:S.name,km_from:S.km_from,km_to:S.km_to})}M.forEach((S,v)=>{let w=d(Math.max(S.km_from,0)),P=d(Math.min(S.km_to,n.total));a.fillStyle=og[v%og.length],a.fillRect(w,h+3*i,Math.max(P-w-1,1),4*i),a.fillStyle="rgba(226,232,240,.85)",a.font=p(9.5);let R=S.name,D=a.measureText(R).width,k=S.name.replace(/ River$/,""),z=D<P-w-4*i?R:a.measureText(k).width<P-w-4*i?k:"";z&&a.fillText(z,w+2*i,h+16*i)}),a.font=p(9,600);for(let S of n.reservoirs){let v=d(Number.isFinite(S.km_from)?S.km_from:S.km-2),w=d(Number.isFinite(S.km_to)?S.km_to:S.km+2),P=f(n.at(S.km).el);a.fillStyle="rgba(56, 189, 248, .55)",a.fillRect(v,P-3*i,Math.max(w-v,3*i),h-P+3*i),a.fillStyle="#bae6fd",a.font=p(9,600),a.fillText(S.name.replace(/ Lake$/," L."),w+3*i,P-4*i)}for(let S of n.places){let v=d(S.km);a.strokeStyle="rgba(253, 230, 138, .55)",a.lineWidth=1,a.beginPath(),a.moveTo(v,h),a.lineTo(v,h-5*i),a.stroke()}return{can:s,x:d,y:f,top:c,bot:h,area:m}}};var kd=[.5,1,2,4,8],lg=180,cg={mobile:{G:32,texelPx:2.4,cap:140,maxInflight:4,maxBuild:2},low:{G:32,texelPx:2,cap:180,maxInflight:6,maxBuild:3},medium:{G:64,texelPx:1.6,cap:260,maxInflight:6,maxBuild:4},high:{G:64,texelPx:1.15,cap:380,maxInflight:8,maxBuild:4}},Yr=r=>(r=Math.min(Math.max(r,0),1),r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2),hg=63710088e-1,ho=class{static has(e){return!!(e.journey&&e.journey.asset&&e.assets&&e.assets[e.journey.asset])}constructor(e){this.d=e,this.owns=!1,this.phase="off",this.route=null,this.km=0,this.playing=!1,this.speed=1,this.hold=null,this.passed=new Set,this.exTarget=4,this.dist=12e3,this.pitch=.3,this.yawOff=0,this.yawS=null,this.ms=0,this.cpuMs=0,this._keys=this._keys.bind(this)}async load(){if(!this.route){if(this._loading)return this._loading;this._loading=(async()=>{let{store:e,man:t,renderer:i}=this.d,n=t.journey,s=await e.json(n.asset),a=new ih(s);this.j=s;let o=this.U={uCam:{value:new C},uSun:{value:new C(-.72,.58,.38).normalize()},uExag:{value:1},uHaze:{value:1/23e4}},l=this.scene=new Mn;l.matrixWorldAutoUpdate=!1,this.cam=new Ht(45,1,50,12e5);let c=new qe;c.setAttribute("position",new lt([-1,-1,0,3,-1,0,-1,3,0],3)),this.skyMat=new Mt({vertexShader:Jm,fragmentShader:Zm,depthTest:!1,depthWrite:!1,uniforms:{...o,uInvProj:{value:new Pe},uCamWorld:{value:new Pe}}});let h=new Ge(c,this.skyMat);h.frustumCulled=!1,h.renderOrder=-10,l.add(h),this.tgroup=new ht,l.add(this.tgroup);let u=n.tiles||{};this.tiles=new nh({tm:a.tm,route:a,url:u.url,zmin:u.zmin??6,zmax:u.zmax??12,uniforms:o,group:this.tgroup}),this.riverU={...o,uRes:{value:new _e(1,1)},uMinPx:{value:3},uPull:{value:.006},uLift:{value:20},uDropKm:{value:0},uTrailKm:{value:12},uOpacity:{value:1}};let d=new Ge(this._riverGeo(a),new Mt({vertexShader:Qm,fragmentShader:eg,uniforms:this.riverU,transparent:!0,depthWrite:!1,side:Ut}));d.frustumCulled=!1,d.renderOrder=1,l.add(d);let f=new qe;f.setAttribute("position",new lt([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3)),this.dropU={...o,uPos:{value:new C},uRes:this.riverU.uRes,uPx:{value:56},uPulse:{value:0}};let p=new Ge(f,new Mt({vertexShader:tg,fragmentShader:ig,uniforms:this.dropU,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ws}));p.frustumCulled=!1,p.renderOrder=5,l.add(p),this.fadeU={uTex:{value:null},uA:{value:0}},this.fadeScene=new Mn;let x=new Ge(f,new Mt({vertexShader:ng,fragmentShader:sg,uniforms:this.fadeU,transparent:!0,depthTest:!1,depthWrite:!1}));x.frustumCulled=!1,this.fadeScene.add(x),this.panel=new sh(this.d.root,s,a,{back:()=>this.back(),play:()=>this.togglePlay(),speed:()=>this.cycleSpeed(),resetView:()=>this.resetView(),scrub:(m,b)=>this.scrub(m,b),exag:m=>{this.exTarget=m},jump:(m,b)=>{this.scrub(m,!1),this.panel.caption(b),this._capHold=6}});let g=Array.isArray(s.sources)?s.sources.filter(m=>/^https:\/\//.test(typeof m=="string"?m:m.url||"")):[];this.panel.setAttribution(`${qi(u.attribution||"Terrain: AWS Terrain Tiles")}${u.doc?` (<a href="${qi(u.doc)}" target="_blank" rel="noopener noreferrer">sources</a>)`:""} · Route: USGS NLDI / NHDPlus · Ecoregions: US EPA Level III${g.length?` · <a href="${qi(typeof g[0]=="string"?g[0]:g[0].url)}" target="_blank" rel="noopener noreferrer">data</a>`:""} · travel times illustrative${s.stub?" · STUB DATA":""}`),this._wireCamera(),i.compile(l,this.cam),this.route=a})();try{await this._loading}finally{this._loading=null}}}_riverGeo(e){let t=e.n,i=new Float32Array(t*6),n=new Float32Array(t*4),s=new Float32Array(t*2),a=new Float32Array(t*2),o=new Float32Array(t*2),l=[...new Set(e.segments.map(d=>d.name))],c=d=>{let f=e.segmentAt(d);return f?Math.max(l.indexOf(f.name),0):0};for(let d=0;d<t;d++){let f=Math.max(d-1,0),p=Math.min(d+1,t-1),x=e.x[p]-e.x[f],g=e.z[p]-e.z[f],m=Math.hypot(x,g)||1;x/=m,g/=m;let b=30+16*c(e.km[d])+110*(e.km[d]/e.total),y=e.reservoirs.reduce((_,M)=>Number.isFinite(M.km_from)&&Number.isFinite(M.km_to)?Math.max(_,Math.min(e.km[d]-M.km_from,M.km_to-e.km[d],.8)/.8):_,0);for(let _=0;_<2;_++){let M=d*2+_;i[M*3]=e.x[d],i[M*3+1]=e.el[d],i[M*3+2]=e.z[d],n[M*2]=x,n[M*2+1]=g,s[M]=_?1:-1,a[M]=e.km[d],o[M]=(b+Math.max(y,0)*1100)/2}}let h=new Uint32Array((t-1)*6);for(let d=0,f=0;d<t-1;d++){let p=d*2;h[f++]=p,h[f++]=p+2,h[f++]=p+1,h[f++]=p+1,h[f++]=p+2,h[f++]=p+3}let u=new qe;return u.setAttribute("position",new Ne(i,3)),u.setAttribute("aDir",new Ne(n,2)),u.setAttribute("aSide",new Ne(s,1)),u.setAttribute("aKm",new Ne(a,1)),u.setAttribute("aHalf",new Ne(o,1)),u.setIndex(new Ne(h,1)),u}_wireCamera(){let e=this.panel.hit,t=new Map,i=0;e.addEventListener("pointerdown",s=>{t.set(s.pointerId,[s.clientX,s.clientY]),e.setPointerCapture(s.pointerId),this.phase==="in"&&(this.intro=null),i=0}),e.addEventListener("pointermove",s=>{let a=t.get(s.pointerId);if(!a)return;if(t.size===2){t.set(s.pointerId,[s.clientX,s.clientY]);let[c,h]=[...t.values()],u=Math.hypot(c[0]-h[0],c[1]-h[1]);i&&(this.dist=Math.min(Math.max(this.dist*i/Math.max(u,1),1500),45e4)),i=u;return}let o=s.clientX-a[0],l=s.clientY-a[1];t.set(s.pointerId,[s.clientX,s.clientY]),this.yawOff-=o*.005,this.pitch=Math.min(Math.max(this.pitch+l*.004,.1),1.45)});let n=s=>{t.delete(s.pointerId),i=0};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("wheel",s=>{s.preventDefault(),this.dist=Math.min(Math.max(this.dist*Math.exp(s.deltaY*.0012),1500),45e4)},{passive:!1}),e.addEventListener("dblclick",()=>this.resetView())}resetView(){this.yawOff=0,this.pitch=.3,this.dist=12e3}_toJ(e,t,i,n=1){let s=this.d.man.frame.origin,[a,o]=Ld(e+s.e,s.n-i),[l,c]=this.route.tm.fwd(a,o);return new C(l,(t+s.h)*n,c)}_localRise(){let e=this.d.man.frame.origin,t=this.route,i=this.j.route.coordinates,n=(g,m)=>{let[b,y]=Jc(g,m);return[b-e.e,e.n-y]},[s,a]=n(i[0][0],i[0][1]),o=t.at(3),l=t.tm.inv(o.x,o.z),[c,h]=n(l[0],l[1]),u=c-s,d=h-a,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=this.d.groundAt?this.d.groundAt(s,a):t.el[0]-e.h,x=Number.isFinite(p)?p:t.el[0]-e.h;return{pos:[s-u*2600,x+2300,a-d*2600],tgt:[s,x,a]}}async enter(){if(this.phase!=="off")return;this.phase="loading";try{await this.load()}catch(i){console.warn("journey",i),this.phase="off";return}let{rig:e,camera:t}=this.d;this.saved={pos:t.position.toArray(),tgt:e.target.toArray()},this.rise=this._localRise(),this.phase="rise",e.flyTo(this.rise.pos,this.rise.tgt,i=>{if(!i){this.phase="off";return}this.phase="capture"})}back(){if(this.phase!=="on"&&this.phase!=="in")return;this.playing=!1,this.panel.setPlaying(!1);let e=this.rise;this.outro={t:0,dur:2.6,p0:this.cam.position.clone(),t0:this.look.clone(),ex0:this.U.uExag.value,p1:this._toJ(...e.pos),t1:this._toJ(...e.tgt)},this.phase="out"}after(){if((this.phase==="rise"||this.phase==="capture")&&this._prefetch(),this.phase==="capture"){this._capture(),this.owns=!0,this.phase="in",this.km=0,this.hold=null,this.passed.clear(),this.yawS=null,this.yawOff=0,this.U.uExag.value=1;let e=this.rise;this.intro={t:0,dur:3.6,p0:this._toJ(...e.pos),t0:this._toJ(...e.tgt)},this.fadeU.uA.value=1,this.fadeT=0,this.d.root.classList.add("jr-on"),this.panel.el.hidden=!1,window.addEventListener("keydown",this._keys,!0),this.panel.caption(-1),this.panel.drawProfile(0,!0)}else if(this.phase==="fadeback"){let e=this.d.renderer;this.fadeT+=this._dt||.016,this.fadeU.uA.value=1-Yr(this.fadeT/.9),this._overlay(e),this.fadeT>=.9&&(this.phase="off",this.d.rig.flyTo(this.saved.pos,this.saved.tgt))}}_prefetch(){let e=this.d.renderer,t=this.rise,i=this.cam,n=e.getDrawingBufferSize(new _e);this.U.uExag.value=1,i.position.copy(this._toJ(...t.pos)),i.lookAt(this._toJ(...t.tgt)),i.aspect=n.x/Math.max(n.y,1),i.near=100,i.far=6e5,i.updateProjectionMatrix(),i.updateMatrixWorld(),this.tiles.update(i,n.y,performance.now())}_capture(){let e=this.d.renderer,t=e.getDrawingBufferSize(new _e);(!this.fadeTex||this.fadeTex.image.width!==t.x||this.fadeTex.image.height!==t.y)&&(this.fadeTex&&this.fadeTex.dispose(),this.fadeTex=new wa(t.x,t.y)),e.copyFramebufferToTexture(this.fadeTex),this.fadeU.uTex.value=this.fadeTex}_overlay(e){if(this.fadeU.uA.value<=.001)return;let t=e.autoClear;e.autoClear=!1,e.render(this.fadeScene,this.cam),e.autoClear=t}_keys(e){if(!this.owns)return;let t=e.key;if(t==="Escape")this.back();else if(t===" ")this.togglePlay();else if(t==="ArrowRight"||t==="ArrowLeft")this.scrub(this.km+(t==="ArrowRight"?5:-5),!1);else if(t==="+"||t==="=")this.dist=Math.max(this.dist/1.25,1500);else if(t==="-")this.dist=Math.min(this.dist*1.25,45e4);else return;e.preventDefault(),e.stopPropagation()}togglePlay(){this.km>=this.route.total-1e-6&&(this.km=0,this.passed.clear(),this.yawS=null),this.playing=!this.playing,this.panel.setPlaying(this.playing)}cycleSpeed(){this.speed=kd[(kd.indexOf(this.speed)+1)%kd.length],this.panel.setSpeed(this.speed)}scrub(e,t){let i=this.route;this.km=Math.min(Math.max(e,0),i.total),this.hold=null,this.passed=new Set(i.reservoirs.filter(n=>n.km<this.km).map(n=>n.name)),t||(this._snap=!0),this._capHold=0}_advance(e){let t=this.route;if(this.hold){this.hold.t+=e,this.hold.t>=this.hold.dur&&(this.passed.add(this.hold.r.name),this.hold=null);return}if(!this.playing)return;let i=this.km+e*(t.total/lg)*this.speed,n=t.reservoirs.find(s=>!this.passed.has(s.name)&&s.km>this.km-1e-9&&s.km<=i&&s.hold_days_placeholder>0);if(n){this.km=n.km,this.hold={r:n,t:0,dur:2.8/Math.sqrt(this.speed)};return}this.km=Math.min(i,t.total),this.km>=t.total&&(this.playing=!1,this.panel.setPlaying(!1))}_chase(e,t,i){let n=this.route,s=n.at(this.km),a=Math.min(Math.max(this.dist/1e3*.7,1.5),40),[o,l]=n.heading(this.km,a),c=Math.atan2(l,o);if(this.yawS===null||i)this.yawS=c;else{let g=c-this.yawS;g-=Math.round(g/(2*Math.PI))*2*Math.PI,this.yawS+=g*Math.min(1,e*1.4)}let h=this.yawS+this.yawOff,u=8*t,d=new C(s.x,s.el*t+u,s.z),f=new C(d.x-Math.cos(h)*this.dist*Math.cos(this.pitch),d.y+this.dist*Math.sin(this.pitch),d.z-Math.sin(h)*this.dist*Math.cos(this.pitch)),p=this.tiles.heightAt(f.x,f.z),x=Math.max(p??s.el,0)*t+120+this.dist*.03;return f.y<x&&(f.y=x),{pos:f,look:d}}frame(e,t){let i=performance.now(),n=this.d.renderer,s=this.route,a=this.U;this._dt=e;let o=this.d.getQuality?this.d.getQuality():"medium";this.tiles.setQuality(cg[o]||cg.medium);let l=a.uExag.value;this.phase==="on"?l+=(this.exTarget-l)*Math.min(1,e*4):this.phase==="in"&&this.intro?l=1+(this.exTarget-1)*Yr(this.intro.t/this.intro.dur):this.phase==="out"&&(l=this.outro.ex0+(1-this.outro.ex0)*Yr(this.outro.t/this.outro.dur)),a.uExag.value=l,this._advance(this.phase==="on"||this.phase==="in"?e:0);let c=this.cam,h=n.getSize(new _e),u=n.getDrawingBufferSize(new _e),d=this._snap;this._snap=!1;let f=this._chase(e,l,d),p=f.pos,x=f.look;if(this.phase==="in"&&this.intro){let S=this.intro;S.t+=e;let v=Yr(S.t/S.dur);p=S.p0.clone().lerp(f.pos,v),x=S.t0.clone().lerp(f.look,v),S.t>=S.dur&&(this.intro=null)}if(this.phase==="in"&&!this.intro&&(this.phase="on"),this.phase==="out"){let S=this.outro;S.t+=e;let v=Yr(S.t/S.dur);p=S.p0.clone().lerp(S.p1,v),x=S.t0.clone().lerp(S.t1,v)}this.look=x,c.position.copy(p),c.up.set(0,1,0),c.lookAt(x),c.aspect=h.x/Math.max(h.y,1);let g=this.tiles.heightAt(p.x,p.z),m=p.y-Math.max(g??0,0)*l;c.near=Math.min(Math.max(m*.3,5),3e3),c.far=Math.max(Math.sqrt(2*hg*Math.max(p.y,100))*1.6+2e5,4e5),c.updateProjectionMatrix(),c.updateMatrixWorld(),a.uCam.value.copy(p),this.skyMat.uniforms.uInvProj.value.copy(c.projectionMatrixInverse),this.skyMat.uniforms.uCamWorld.value.copy(c.matrixWorld),this.tiles.update(c,u.y,t),this.riverU.uRes.value.copy(u),this.riverU.uMinPx.value=3*(u.x/Math.max(h.x,1)),this.riverU.uLift.value=6*l,this.riverU.uDropKm.value=this.km,this.riverU.uTrailKm.value=Math.min(Math.max(this.dist/1e3*.5,3),40);let b=s.at(this.km);this.dropU.uPos.value.set(b.x,b.el*l+8*l,b.z),this.dropU.uPx.value=58*(u.x/Math.max(h.x,1)),this.dropU.uPulse.value=.5+.5*Math.sin(t/260);let y=s.timeAt(this.km,this.hold?this.hold.t/this.hold.dur:0,this.hold?this.hold.r:null);this.panel.readout(this.km,y,b.el,l),this.panel.drawProfile(this.km,!1),this._captions(e),this._labels(c,h,l);let _=this.tiles.stats;this.panel.setLoading(_.loading);let M=typeof navigator<"u"&&navigator.onLine===!1||this.tiles.okCount===0&&this.tiles.errors>=3;this.panel.setNote(M?"The 3D terrain needs an internet connection (AWS Terrain Tiles). The route, profile and clock still work.":""),n.setRenderTarget(null),n.render(this.scene,c),(this.phase==="in"||this.phase==="on")&&this.fadeU.uA.value>0&&(this.fadeT+=e,this.fadeU.uA.value=1-Yr(this.fadeT/1.3),this._overlay(n)),this.phase==="out"&&this.outro.t>=this.outro.dur&&(this._capture(),this.owns=!1,this.phase="fadeback",this.fadeT=0,this.fadeU.uA.value=1,this.d.root.classList.remove("jr-on"),this.panel.el.hidden=!0,window.removeEventListener("keydown",this._keys,!0),this.d.rig.set(this.rise.pos,this.rise.tgt)),this.cpuMs+=(performance.now()-i-this.cpuMs)*.1,this.stats={..._,cpuMs:+this.cpuMs.toFixed(2),calls:n.info.render.calls,triangles:n.info.render.triangles,km:+this.km.toFixed(1),exag:+l.toFixed(2),dist:Math.round(this.dist)}}_captions(e){let t=this.route,i=this.km;if(this._capHold>0){this._capHold-=e;return}let n=Math.max(10,t.total/lg*this.speed*5),s=-1;if(t.places.forEach((a,o)=>{a.km<=i+.5&&i-a.km<n&&a.blurb&&(s=o)}),this.hold){let a=t.places.findIndex(o=>o.kind==="lake"&&Math.abs(o.km-this.hold.r.km)<15);a>=0&&(s=a)}this.panel.caption(s)}_labels(e,t,i){let n=this.route,s=new C,a=[];for(let o of this.panel.labels){let l=o.p;if(l.h===void 0||l.h===null){let g=Number.isFinite(l.elev_m)?l.elev_m:this.tiles.heightAt(l.x,l.z);g!==null&&(l.h=Math.max(g,0))}let c=l.h??n.at(l.km).el,h=l.x-e.position.x,u=l.z-e.position.z,d=h*h+u*u;s.set(l.x,c*i+60*i-d/(2*hg),l.z);let f=Math.sqrt(d+(s.y-e.position.y)**2);s.project(e);let p=l.kind==="city"?16e4:l.kind==="ecoregion"?26e4:32e4,x=s.z<1&&s.z>-1&&Math.abs(s.x)<1.05&&Math.abs(s.y)<1.05&&f<p;a.push({L:o,vis:x,dist:f,x:(s.x*.5+.5)*t.x,y:(-s.y*.5+.5)*t.y,alpha:Math.min(1,(p-f)/(p*.35))})}this.panel.placeLabels(a)}bench(e=40){let t=this.d.renderer,i=t.getContext(),n=new Uint8Array(4),s=performance.now();for(let a=0;a<e;a++)t.render(this.scene,this.cam);return i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,n),+((performance.now()-s)/e).toFixed(2)}};var ir={low:{pr:[.6,1],K:.45,shadow:0,hero:6,refl:0,caustics:0,detail:0,tree:[150,900,30,60]},medium:{pr:[.75,1.25],K:.6,shadow:1024,hero:12,refl:1,caustics:1,detail:1,tree:[230,1400,45,120]},mobile:{pr:[1,1],K:.45,shadow:0,hero:4,refl:0,caustics:0,detail:0,tree:[150,700,40,40],cache:140,macroPx:2048},vrlow:{pr:[1,1],K:.35,shadow:0,hero:6,refl:0,caustics:0,detail:0,tree:[60,500,15,30],bld:200},vr:{pr:[1,1],K:.5,shadow:0,hero:6,refl:0,caustics:0,detail:1,tree:[120,900,25,50],bld:300},vrhigh:{pr:[1,1],K:.75,shadow:0,hero:6,refl:0,caustics:0,detail:1,tree:[160,1300,40,80],bld:600},high:{pr:[1,1.5],K:1,shadow:2048,hero:16,refl:1,caustics:1,detail:1,tree:[450,2600,80,200]}},wM="America/Chicago",Od=r=>String(r).startsWith("vr");function EM(){try{return JSON.parse(localStorage.getItem("sg3d.prefs")||"{}")}catch{return{}}}function zd(r){try{localStorage.setItem("sg3d.prefs",JSON.stringify(r))}catch{}}async function ug(r){let e={t0:performance.now()},t=A=>{e[A]=Math.round(performance.now()-e.t0)},i=await lc.create();t("manifest");let n=i.manifest,s=n.frame.origin,a=n.frame.timezone||wM,o={lat:n.live?.weather?.lat??30.626,lon:n.live?.weather?.lon??-97.855,gridConv:n.frame.gridConvergenceDeg||0},l=EM(),c=uc(Date.now(),a),h={layers:{imagery:!0,hillshade:!1,water:!0,hotspots:!0,roads:!1,flood:!1,contours:!1,labels:!1},tint:0,y:c.y,m:c.m,d:c.d,minutes:c.minutes,rise:0,speed:.6,clouds:35,wind:6,live:l.live!==!1,quality:ir[l.quality]&&!Od(l.quality)?l.quality:/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<1100?"mobile":"medium",debug:!!l.debug,qualityChosen:!!ir[l.quality]&&!Od(l.quality)};hc(Date.now(),o.lat,o.lon).elevation<10*Math.PI/180&&(h.minutes=630);let u={},d=new Fc(r,n,h,u),f=n.assets||{},p=A=>A&&f[A]?f[A].bytes:0,x=[n.terrain.height.asset,n.terrain.context?.asset,n.imagery.macro[0].asset,n.imagery.context?.asset,n.masks?.landcover?.asset,n.hydro?.baseWse?.asset,n.hydro?.fill?.asset,n.hydro?.flow?.asset].reduce((A,N)=>A+p(N),0)||1,g=A=>(A/1e6).toFixed(1);i.onProgress=A=>d.setLoading(`Loading terrain and imagery… ${g(Math.min(A,x))} of ${g(x)} MB`,Math.min(A/x,1)),d.setLoading("Loading terrain and imagery…",0);let m=new rc({antialias:!0,powerPreference:"high-performance"});m.toneMapping=Ga,m.shadowMap.enabled=!0,m.shadowMap.autoUpdate=!1,d.view.appendChild(m.domElement),m.domElement.tabIndex=0;let b=new Mn,y=new Ht(50,1,1,6e4),_=()=>new Qe,M={uHeight:{value:null},uHeightRect:{value:_()},uCell:{value:1},uMacro:{value:null},uMacroRect:{value:_()},uHero:{value:null},uHeroIndex:{value:null},uHeroGrid:{value:_()},uHeroInfo:{value:new C},uHydro:{value:null},uHydroRect:{value:_()},uWater:{value:new C(0,0,1)},uBed:{value:1},uGreen:{value:0},uLayers:{value:new Qe(1,0,1,0)},uLandcover:{value:null},uLandcoverRect:{value:_()},uOverlay:{value:null},uOverlayRect:{value:_()},uFlood:{value:null},uVec:{value:new Qe(0,0,0,s.h)},uTint:{value:new Qe(0,.78,0,60)},uSkyCube:{value:null},uHaze:{value:new Qe(36e-6,3.2,5600,8600)},uSunDir:{value:new C(0,1,0)},uSunColor:{value:new C(1,1,1)},uAmbient:{value:new C(1,1,1)},uFlow:{value:null},uFoam:{value:null},uWaves:{value:null},uFlowP:{value:new Qe(h.speed,0,0,1)},uWaterFx:{value:new Qe(1,1,.5,0)},uWind:{value:new Qe(.34,-.94,.6,0)},uTreeFade:{value:new _e(70,90)},uNight:{value:0},uRain:{value:null},uRainRect:{value:_()},uRainP:{value:_()}},S=n.terrain.height,v=bi(S.bounds,s),w=new gc(i,M,m),P=new Mc(m,b,M,o),R=async()=>{let A=n.masks?.landcover;if(!A||!i.has(A.asset))return;let N=await i.imageBitmap(A.asset,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),X=new yt(N);X.flipY=!1,X.premultiplyAlpha=!1,X.generateMipmaps=!1,X.minFilter=ft,X.needsUpdate=!0;let ae=bi(A.bounds||S.bounds,s);M.uLandcover.value=X,M.uLandcoverRect.value.set(ae.x0,ae.z0,1/ae.w,1/ae.h),M.uLayers.value.w=1},[D,,k,z]=await Promise.all([i.arrayBuffer(S.asset).then(A=>Js(A,S.w,S.h,S.scale,S.offset-s.h)),w.loadMacro(ir[h.quality].macroPx||0),rm(i,M),am(i,M,v).catch(A=>(console.warn("context terrain skipped",A),null)),R().catch(A=>console.warn("landcover skipped",A))]);t("assets"),d.setLoading("Building the scene…");let I=new Gr(D,S.w,S.h,v);M.uHeight.value=im(I),M.uHeightRect.value.set(v.x0,v.z0,1/v.w,1/v.h),M.uCell.value=I.cell,m.extensions.has("OES_texture_float_linear")||console.warn("float texture filtering is unavailable: terrain shading and water depth will look blocky"),t("heightfield");let q=new mc(I,nm(M));b.add(q.group),z&&b.add(z.group);let j=k?new Sc(k,M):null;j&&b.add(j.mesh),d.setRiverAvailable(!!j),t("water");let B=null,ne=null,K=!1,ie=()=>{K||(K=!0,re().catch(A=>{console.warn("streaming",A),d.setStream(null)}))},re=async()=>{let A=i.loaded;if(i.onProgress=N=>d.setStream(`Loading buildings, trees and bridges… ${g(N-A)} MB`),d.setStream("Loading buildings, trees and bridges…"),[B,ne]=await Promise.all([n.buildings&&i.has(n.buildings.asset)?kc.load(i,M).catch(N=>(console.warn("buildings skipped",N),null)):null,n.trees&&i.has(n.trees.instances?.asset)?Vc.load(i,M,I,s).catch(N=>(console.warn("trees skipped",N),null)):null]),B&&(b.add(B.group),d.enableLayer("buildings",`${B.count} buildings: hover or click one`)),ne){let N=ir[h.quality];ne.setRange(N.tree[0],N.tree[1],N.tree[2],N.tree[3]),ii.tier=-1,b.add(ne.group),d.enableLayer("trees",`${ne.n} trees`)}for(let[N,X]of[["buildings",!!B],["trees",!!ne]])h.layers[N]=X,d.rows[N].querySelector("input").checked=X;Dt.trees=ne,Dt.buildings=B,Dt.vr=ii,await Tm(i,b,M).catch(N=>console.warn("models skipped",N)),i.onProgress=null,d.setStream(null),P.changed=!0,t("objects")};t("water");let Ce=(A,N)=>{let X=I.contains(A,N)?I.sample(A,N):z?z.hf.sample(A,N):I.sample(A,N);return j&&h.layers.water?Math.max(X,j.surfaceAt(A,N)):X},he=n.bounds?.core?bi(n.bounds.core,s):v,V=new Ic(y,m.domElement,{x0:he.x0+10,z0:he.z0+10,x1:he.x0+he.w-10,z1:he.z0+he.h-10},Ce),te=n.hotspots||[],xe=null;n.content&&i.has(n.content.asset)&&i.json(n.content.asset).then(A=>{xe=A;let N=A.layers_help||{};d.setLayerHelp({imagery:N.imagery,water:N.water,buildings:N.buildings,trees:N.trees,roads:N.roads_trails,flood:N.flood_zones,contours:N.contours,tint:N.elevation})}).catch(()=>{});let Fe=new Map,ue=new wc(b,te,d.labels,A=>u.hotspot(A)),Be=()=>{let A=te.length?te.reduce((N,X)=>N.add(new C().fromArray(X.position)),new C).multiplyScalar(1/te.length):new C(he.x0+he.w/2,0,he.z0+he.h/2);return A.y=Ce(A.x,A.z),{position:[A.x-380,A.y+1050,A.z+1650],target:[A.x,A.y,A.z]}};u.hotspot=async A=>{let N=te.find(Ee=>Ee.id===A);if(!N)return;ue.active=A;let X=N.camera&&N.camera.position?.length===3?N.camera:{position:[N.position[0]-95,N.position[1]+70,N.position[2]+150],target:N.position};V.flyTo(X.position,X.target);let ae=await Pt(N);ue.active===A&&d.showCard(N,ae,xe)};let Pt=async A=>(Fe.has(A.id)||Fe.set(A.id,i.has(A.card)?await i.json(A.card).catch(()=>null):null),Fe.get(A.id));u.closeCard=()=>{ue.active=null,d.hideCard()},u.overview=()=>{u.closeCard();let A=Be();V.flyTo(A.position,A.target)},u.north=()=>V.northUp(),u.help=()=>d.showHelp(xe,n);let Te=null,at=["overview",...te.map(A=>A.id),"overview"],Je=()=>{let A=at[Te.i];A==="overview"?u.overview():u.hotspot(A),Te.wait=A==="overview"?4:13;let N=te.find(X=>X.id===A);d.tour(`Tour ${Te.i+1}/${at.length} · ${N?N.title:"Overview"}`,Te.paused)};u.tour=()=>{be&&u.replayCtl("end"),Te={i:0,paused:!1,wait:0},Je()},u.tourCtl=A=>{if(Te){if(A==="stop"){Te=null,d.tour(null);return}if(A==="pause"){Te.paused=!Te.paused,d.tour(d.tourEl.querySelector(".tour-label").textContent,Te.paused);return}A==="next"&&(Te.paused=!1,++Te.i>=at.length?u.tourCtl("stop"):Je())}};let Xe=A=>{!Te||Te.paused||V.fly||(Te.wait-=A)<=0&&u.tourCtl("next")},wt=n.events||[],zt=new Map,hi=9e5,Et=[1,2,4,.5],Ti=new Wc(b,M,h.quality==="mobile"?3e3:9e3),be=null,Ai=A=>A.camera&&A.camera.position?.length===3?A.camera:{position:[A.position[0]-95,A.position[1]+70,A.position[2]+150],target:A.position},Ri=A=>{if(A&&A.camera&&A.camera.position?.length===3)return A.camera;let N=A&&te.find(fe=>fe.id===A.hotspot);if(!N)return Be();let X=Ai(N),ae=X.position,Ee=X.target,$e=2.3;return{position:[Ee[0]+(ae[0]-Ee[0])*$e,Ee[1]+(ae[1]-Ee[1])*$e+25,Ee[2]+(ae[2]-Ee[2])*$e],target:Ee}},ri=A=>new Date(A).toLocaleString("en-US",{timeZone:be.tz,weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),O=(A,N)=>{let X=be.E,ae=X.ev,Ee=X.beats[A],$e=ae.sources||[];d.replayCard({title:Ee?Ee.title:ae.title,when:Ee?ri(Ee.ms):`${ri(X.t0)} – ${ri(X.t1)}`,caption:Ee?Ee.caption:"The river level, rain, clouds, wind and sun follow the event hour by hour, pausing at each moment worth a closer look. Open the note below for how it was put together.",source:Ee&&Number.isInteger(Ee.source)?$e[Ee.source]:null,method:ae.method,basis:ae.peak&&ae.peak.basis,sources:$e,open:N})},ui=A=>{be.flown=A;let N=be.E.beats[A],X=N&&te.find(Ee=>Ee.id===N.hotspot),ae=Ri(N);if(ue.active=X?X.id:null,m.xr.isPresenting&&ii.active){ii.beat(ae,X);return}V.flyTo(ae.position,ae.target)},Lt=(A,N)=>{h.layers[A]!==N&&(be.changed[A]=h.layers[A],h.layers[A]=N,d.rows[A].querySelector("input").checked=N,u.layer(A,N))},mt=(A,N)=>{let X=be.E,ae=Rm(X,A);be.t=A,h.rise=Ve.clamp(ae.rise??0,-.3,eo),h.speed=Ve.clamp(.35+.3*Math.max(h.rise,0),.3,3),d.syncRiver(),u.river(),h.rise>2&&le.has("floodZones")&&Lt("flood",!0),Ti.setRate(ae.rain??0);let Ee=performance.now();(N||Ee-be.skyAt>250)&&(be.skyAt=Ee,Object.assign(h,uc(A,a)),ae.cloud!==null&&(h.clouds=Ve.clamp(ae.cloud,0,100)),ae.wind!==null&&(h.wind=Ve.clamp(ae.wind,0,40)),ae.windDir!==null&&(h.windDir=ae.windDir),u.time(),d.syncSky(),u.sky());let $e=Cm(X,A);$e!==be.beat&&(be.beat=$e,O($e,!1),be.playing&&!be.drag&&$e!==be.flown&&ui($e));let fe=$t=>Math.round($t/.3048),pt=`River ${h.rise>=.005?`+${h.rise.toFixed(1)} m (${fe(h.rise)} ft)`:"base level"} · rain ${(ae.rain??0).toFixed(0)} mm/h${ae.wind!==null?` · wind ${Math.round(ae.wind)} mph`:""}`,Ye=ae.stage!==null?`Georgetown gauge (downstream): ${ae.stage.toFixed(1)} ft${ae.q!==null?` · ${Math.round(ae.q).toLocaleString("en-US")} ft³/s`:""}`:"";d.replayState((A-X.t0)/(X.t1-X.t0),ri(A),pt,be.playing,be.speed,Ye)};u.replay=async A=>{let N=wt.find(Ee=>Ee.id===A)||wt[0];if(!N||!j||be)return;zt.has(N.id)||zt.set(N.id,Am(await i.json(N.asset)));let X=zt.get(N.id);if(X.ms.length<2||be)return;Te&&u.tourCtl("stop"),h.measure&&u.measure(!1),se.playing=!1,d.showTimeline(!1);let ae={live:h.live,rise:h.rise,speed:h.speed,clouds:h.clouds,wind:h.wind,windDir:h.windDir,y:h.y,m:h.m,d:h.d,minutes:h.minutes,active:ue.active,cam:[y.position.toArray(),V.target.toArray()]};u.closeCard(),h.live=!1,d.syncLive(Z.describe()),be={E:X,meta:N,saved:ae,tz:X.ev.tz||a,t:X.t0,beat:-2,flown:-1,playing:!0,speed:1,hold:2.5,skyAt:0,changed:{},drag:!1},d.replay(X,H&&Number.isFinite(H.r100)?H.r100:null,be.tz),ui(-1),mt(X.t0,!0),Dt.replay=be,Dt.replayTick=Me},u.replaySeek=(A,N)=>{be&&(be.drag=!N,be.hold=0,mt(be.E.t0+(be.E.t1-be.E.t0)*A,N),N&&be.beat!==be.flown&&ui(be.beat))},u.replayCtl=A=>{if(be&&(A==="play"&&(be.playing=!be.playing,be.playing&&be.t>=be.E.t1?(be.beat=-2,be.flown=-2,mt(be.E.t0,!0)):mt(be.t,!0)),A==="speed"&&(be.speed=Et[(Et.indexOf(be.speed)+1)%Et.length],mt(be.t,!1)),A==="method"&&O(be.beat,!0),A==="end")){let N=be.saved;for(let[X,ae]of Object.entries(be.changed))h.layers[X]=ae,d.rows[X].querySelector("input").checked=ae,u.layer(X,ae);if(be=null,Dt.replay=null,Ti.setRate(0),d.replay(null),d.replayCard(null),Object.assign(h,{live:N.live,rise:N.rise,speed:N.speed,clouds:N.clouds,wind:N.wind,windDir:N.windDir,y:N.y,m:N.m,d:N.d,minutes:N.minutes}),u.time(),d.syncRiver(),d.syncSky(),u.river(),u.sky(),V.fly&&V._endFly(!1),V.set(N.cam[0],N.cam[1]),ue.active=null,N.active){let X=te.find(ae=>ae.id===N.active);X&&(ue.active=X.id,d.showCard(X,Fe.get(X.id),xe))}Y()}};let Me=A=>{if(!be)return;if(h.live){be.saved.live=!0,u.replayCtl("end");return}if(!be.playing||be.drag)return;if(be.hold>0){V.fly||(be.hold-=A);return}let N=be.E,X=N.beats[be.beat+1],ae=be.t+A*hi*be.speed;X&&ae>=X.ms&&(ae=X.ms,be.hold=Ve.clamp(String(X.caption||"").split(/\s+/).length/3.3,5,14)/Math.sqrt(be.speed)),ae>=N.t1&&(ae=N.t1,be.playing=!1),mt(ae,!be.playing)},It=new ht;It.renderOrder=30,b.add(It);let Ue=[],Re=null,L=()=>{for(let A of[...It.children])It.remove(A),A.geometry.dispose()};u.measure=A=>{h.measure=A===void 0?!h.measure:A,h.measure&&Re&&Re.setActive(!1),Ue=[],L(),d.setMeasuring(h.measure),d.showMeasure(null)};let E=A=>{Ue.length>=2&&(Ue=[],L()),Ue.push(new C(A.x,A.y,A.z));let N=new Ge(new Qn(1,12,8),new Rt({color:16639626,depthTest:!1,toneMapped:!1}));if(N.position.copy(Ue[Ue.length-1]),N.scale.setScalar(Math.max(.6,y.position.distanceTo(N.position)*.006)),N.renderOrder=31,It.add(N),Ue.length<2)return;let[X,ae]=Ue,Ee=Math.hypot(ae.x-X.x,ae.z-X.z),$e=Math.max(2,Math.min(600,Math.ceil(Ee/I.cell))),fe=[],pt=[],Ye=0,$t=1/0,ut=-1/0,di=0,ot=null;for(let _t=0;_t<=$e;_t++){let jt=_t/$e,xt=X.x+(ae.x-X.x)*jt,Ft=X.z+(ae.z-X.z)*jt,fi=I.sample(xt,Ft),nr=Ee*jt;if(ot){let rh=nr-ot[0],Bd=fi-ot[1];Ye+=Math.hypot(rh,Bd),rh>0&&(di=Math.max(di,Math.atan2(Math.abs(Bd),rh)*180/Math.PI))}ot=[nr,fi],fe.push([nr,fi+s.h]),pt.push(xt,fi+.4,Ft),$t=Math.min($t,fi+s.h),ut=Math.max(ut,fi+s.h)}let Wt=new qe;Wt.setAttribute("position",new lt(pt,3));let Ze=new zi(Wt,new Ji({color:16639626,depthTest:!1,toneMapped:!1}));Ze.renderOrder=30,It.add(Ze),d.showMeasure({horiz:Ee,along:Ye,z0:fe[0][1],z1:fe[$e][1],zmin:$t,zmax:ut,maxSlope:di,prof:fe})},H=n.hydro&&n.hydro.floodProfile,oe=[{label:"Today",rise:null,title:"Follow the live gauge again"}];j&&oe.push({label:"Base level",rise:0,title:"The water surface the lidar saw"}),j&&H&&Number.isFinite(H.r100)&&oe.push({label:"1 % flood (100-yr)",rise:H.r100,title:"FEMA 1 % annual-chance water surface at the gauge (cross-sections) — illustrative"}),j&&H&&Number.isFinite(H.r500)&&oe.push({label:"0.2 % flood (500-yr)",rise:Math.min(H.r500,12),title:"Level whose flooded area matches FEMA's 0.2 % zone — illustrative"}),oe.length>1&&d.setPresets(oe),u.preset=A=>{if(A===null||Number.isNaN(A)){h.live=!0,u.live();return}h.live=!1,h.rise=A,d.syncRiver(),u.river(),u.live(),A>2&&!h.layers.flood&&le.has("floodZones")&&(h.layers.flood=!0,d.rows.flood.querySelector("input").checked=!0,u.layer("flood",!0))};let Q={imagery:1,hillshade:0,roads:0,flood:0,contours:0},le=new Tc(i,M,v),pe=null,J=null,ee=()=>xe&&xe.layers_help&&!Array.isArray(xe.layers_help)?xe.layers_help:{};(le.has("roads")||le.has("trails"))&&d.enableLayer("roads","Roads (amber = highways) and trails (red)"),le.has("floodZones")&&d.enableLayer("flood","FEMA National Flood Hazard Layer zones"),le.has("labels")&&d.enableLayer("labels","Place, road and river names"),d.enableLayer("contours","Contour lines every 2 m, heavier every 10 m");let ve=A=>Math.round(A/.3048),F=()=>{let A="";h.layers.flood&&(A+='<div><i style="background:#3a1f9e"></i>Floodway</div><div><i style="background:#1f55cc"></i>1 % annual chance (100-year)</div><div><i style="background:#d9731a"></i>0.2 % annual chance (500-year)</div><div>Source: FEMA flood hazard layer</div>'),h.layers.roads&&(A+='<div><i style="background:#ffb035"></i>Highways <i style="background:#dcdcdc;margin-left:8px"></i>Streets <i style="background:#cc2545;margin-left:8px"></i>Trails</div>'),h.tint===1&&(A+=`<div class="ramp" style="background:linear-gradient(90deg,#0d3a20,#566b1c,#9e8034,#73391c,#d9d1c7)"></div><div class="ends"><span>${Math.round(I.min+s.h)} m (${ve(I.min+s.h)} ft)</span><span>${Math.round(I.max+s.h)} m (${ve(I.max+s.h)} ft)</span></div>`),h.tint===2&&(A+='<div class="ramp" style="background:linear-gradient(90deg,#1c5c26,#bfae1c,#d9520d,#8c0820)"></div><div class="ends"><span>flat</span><span>12°</span><span>25°</span><span>45°+</span></div>'),d.setLegend(A)};u.tint=()=>{M.uTint.value.set(h.tint,.78,I.min,I.max),F()},u.layer=async(A,N)=>{if(A==="roads"&&N&&await le.roads(),A==="flood"&&N&&(J=await le.flood()),A==="labels"){if(N&&!pe){let X=document.createElement("div");X.className="labels",d.labels.before(X),pe=new Ac(X,(await i.json(le.vec.labels)).labels||[],Ce)}pe&&pe.setVisible(N)}A in Q&&(Q[A]=N?1:0),F(),A==="water"&&j&&(j.mesh.visible=N,M.uWater.value.z=N?1:0),A==="hotspots"&&(ue.setVisible(N),N||u.closeCard()),A==="buildings"&&B&&(B.group.visible=N,N||(B.setHover(-1),B.setSelected(-1),d.tip(null))),A==="trees"&&ne&&ne.setVisible(N),A==="green"&&(M.uGreen.value=N?1:0),P.changed=!0},u.time=()=>{P.setTime(Qp(h.y,h.m,h.d,h.minutes,a)),d.syncTime(P.elevation*180/Math.PI,P.azimuth*180/Math.PI)},u.now=()=>{Object.assign(h,uc(Date.now(),a)),u.time()},u.river=()=>{M.uWater.value.x=h.rise,M.uFlowP.value.x=h.speed,M.uWaterFx.value.w=Ve.smoothstep(h.rise,.8,4.5)*.85,j&&j.setRise(h.rise)},u.sky=()=>{let A=(h.windDir??160)*Math.PI/180;M.uWind.value.x=-Math.sin(A),M.uWind.value.y=Math.cos(A),M.uWind.value.z=h.wind/10,P.setWeather(h.clouds/100,h.wind),M.uWaterFx.value.z=Math.min(h.wind/16,1.6)};let Z=new Nc(n,i,a),Y=()=>{let A=Z.data.gauge,N=Z.data.weather,X=n.hydro&&n.hydro.gauge;h.live&&(A&&j&&X&&Number.isFinite(A.stage_ft)&&(h.rise=Ve.clamp(Math.max(A.stage_ft*.3048-X.wse0,j.minRise(I,X.x,X.z)),-.3,eo)),A&&Number.isFinite(A.velocity_fps)&&(h.speed=Ve.clamp(A.velocity_fps*.3048,0,3)),N&&Number.isFinite(N.cloud)&&(h.clouds=N.cloud),N&&Number.isFinite(N.wind_mph)&&(h.wind=Math.min(N.wind_mph,40)),N&&Number.isFinite(N.wind_dir)&&(h.windDir=N.wind_dir),d.syncRiver(),d.syncSky(),u.river(),u.sky()),d.syncLive(Z.describe())};u.live=()=>{zd({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),Y()};let de=new Uc(i,n),se={f:1,playing:!1},ye=A=>new Date(A*1e3).toLocaleString("en-US",{timeZone:a,month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});de.load().then(A=>{if(!A)return;let N=de.max;d.setTimeline(de.chart(600,64),`Record ${N.stage.toFixed(2)} ft · ${new Date(N.t*1e3).toLocaleDateString("en-US",{timeZone:a,month:"short",day:"numeric"})}`)}).catch(A=>console.warn("gauge history",A)),u.timeline=A=>{A&&be&&u.replayCtl("end"),d.showTimeline(A),A?u.scrub(se.f):se.playing=!1},u.scrub=A=>{if(!de.ok)return;se.f=Math.min(Math.max(A,0),1);let N=de.start+(de.end-de.start)*se.f,X=de.at(N),ae=n.hydro&&n.hydro.gauge;h.live&&(h.live=!1,u.live()),j&&ae&&Number.isFinite(X.stage)&&(h.rise=Ve.clamp(Math.max(X.stage*.3048-ae.wse0,j.minRise(I,ae.x,ae.z)),-.3,12)),Number.isFinite(X.vel)&&X.vel!==null&&(h.speed=Ve.clamp(X.vel*.3048,0,3)),d.syncRiver(),u.river(),d.tlCursor(se.f,X.exact?ye(N):`${X.date} (daily max)`,`${X.stage.toFixed(2)} ft${X.vel!==null&&Number.isFinite(X.vel)?` · ${X.vel.toFixed(2)} ft/s`:""}`,se.playing)},u.tlPlay=()=>{se.playing=!se.playing,se.playing&&se.f>=.999&&(se.f=0),u.scrub(se.f)};let Le=null,et=async()=>{if(Le||!le.has("roads"))return;Le=new ht;let A=await i.json(le.vec.roads),N=[];for(let pt of A.roads||[]){let Ye=pt.p,$t=20;for(let ut=2;ut<Ye.length;ut+=2){let di=Ye[ut-2],ot=Ye[ut-1],Wt=Ye[ut]-di,Ze=Ye[ut+1]-ot,_t=Math.hypot(Wt,Ze);for(let jt=$t;jt<_t;jt+=40){let xt=di+Wt*jt/_t,Ft=ot+Ze*jt/_t;I.contains(xt,Ft)&&N.push(xt,I.sample(xt,Ft)+7,Ft)}$t=(($t-_t)%40+40)%40}}let X=document.createElement("canvas");X.width=X.height=64;let ae=X.getContext("2d"),Ee=ae.createRadialGradient(32,32,0,32,32,32);Ee.addColorStop(0,"rgba(255,236,200,1)"),Ee.addColorStop(.18,"rgba(255,190,110,0.85)"),Ee.addColorStop(1,"rgba(255,150,60,0)"),ae.fillStyle=Ee,ae.fillRect(0,0,64,64);let $e=new qe;$e.setAttribute("position",new lt(N,3));let fe=new wn({size:9,map:new Bi(X),transparent:!0,depthWrite:!1,blending:Ws,opacity:0});Le.add(new Jn($e,fe)),Le.mat=fe,b.add(Le)},ce=A=>{se.playing&&(se.f+=A/40,se.f>=1&&(se.f=1,se.playing=!1),u.scrub(se.f))},Oe=()=>Z.load().then(Y).catch(A=>console.warn("live data",A));Oe(),setInterval(Oe,15*6e4);let ze=1,Se=1,dt=.6,Bt=()=>{if(m.xr.isPresenting)return;let A=d.view.clientWidth||1,N=d.view.clientHeight||1;m.setPixelRatio(ze),m.setSize(A,N,!1),y.aspect=A/N,y.updateProjectionMatrix()};u.quality=()=>{let A=ir[h.quality],N=window.devicePixelRatio||1;dt=Math.min(A.pr[0],N),Se=Math.min(A.pr[1],N),ze=Se,q.K=A.K,q.cap=A.cache||260,ne&&ne.setRange(A.tree[0],A.tree[1],A.tree[2],A.tree[3]),P.setShadows(A.shadow),w.layers!==Math.min(A.hero,(n.imagery.hero||[]).length)&&w.initHero(A.hero),M.uWaterFx.value.x=A.refl,M.uWaterFx.value.y=A.caustics,M.uLayers.value.z=A.detail,Od(h.quality)||zd({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),Bt()},lo.has(n)&&(Re=new lo({store:i,man:n,scene:b,U:M,hf:I,groundAt:Ce,getWater:()=>j,state:h,ui:d,on:u,dom:m.domElement,flyTo:(A,N)=>V.flyTo(A,N)}));let ti=ho.has(n)?new ho({store:i,man:n,renderer:m,root:d.view.parentElement,rig:V,camera:y,groundAt:Ce,getQuality:()=>h.quality}):null;ti&&Re&&(Re.onGulf=()=>ti.enter());let uo=z&&z.hf?{x0:z.hf.x0+150,z0:z.hf.z0+150,x1:z.hf.x1-150,z1:z.hf.z1-150}:{x0:he.x0,z0:he.z0,x1:he.x0+he.w,z1:he.z0+he.h},ii=new $c({renderer:m,scene:b,camera:y,hf:I,ctxHf:z?z.hf:null,groundAt:Ce,spots:te,hotspots:ue,terrain:q,getTrees:()=>ne,getBuildings:()=>B,getQ:()=>ir[h.quality]||ir.vr,bounds:uo}),Es=(A,N)=>A.dispatchEvent(new Event(N)),Jr=0,kn=null;ii.setControls({presets:oe,spots:te,rise:{min:+d.rise.min,max:+d.rise.max,step:.05,get:()=>h.rise,set:A=>{d.rise.value=A,Es(d.rise,"input")},text:()=>d.riseOut.textContent},time:{min:+d.time.min,max:+d.time.max,step:5,get:()=>kn??h.minutes,text:()=>`${d.timeOut.textContent} · ${d.sunOut.textContent}`,now:()=>u.now(),set:A=>{kn=A;let N=performance.now();N-Jr>150&&(Jr=N,d.time.value=A,Es(d.time,"input"),kn=null)},done:()=>{kn!==null&&(d.time.value=kn,Es(d.time,"input"),kn=null)}},preset:A=>u.preset(A),live:{get:()=>h.live,set:A=>{d.liveBox.checked=A,Es(d.liveBox,"change")},text:()=>d.liveText&&d.liveText.gauge||""},layers:()=>Object.entries(d.rows).filter(([A,N])=>A!=="labels"&&!N.querySelector("input").disabled).map(([A,N])=>({id:A,label:N.querySelector(".name").textContent,on:!!h.layers[A]})),setLayer:(A,N)=>{let X=d.rows[A].querySelector("input");X.checked=N,Es(X,"change")},quality:{get:()=>h.quality,set:A=>{h.quality=A,u.quality(),ii.tier=-1}},card:A=>Pt(A),replay:{events:wt,get:()=>be,start:()=>u.replay(wt[0]&&wt[0].id),ctl:A=>u.replayCtl(A),seek:(A,N)=>u.replaySeek(A,N)},rain:Re&&{on:()=>Re.active,set:A=>Re.setActive(A),clear:()=>Re.clear(),lines:()=>Re.summary(),aim:(A,N)=>Re.aim(A,N),fire:()=>Re.fire()}}),Re&&(Re.onChange=()=>{ii.menu&&(ii.menu.dirty=!0)});for(let A of["replay","replayState","replayCard"]){let N=d[A].bind(d);d[A]=(...X)=>{let ae=N(...X);return ii.onReplay(A,X),ae}}let Ci={session:null,prevQuality:null};navigator.xr&&navigator.xr.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(A=>{A&&(m.xr.enabled=!0,d.vrBtn.hidden=!1)}).catch(()=>{}),u.vr=async()=>{if(Ci.session){Ci.session.end();return}let A=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]});Ci.session=A,Te&&u.tourCtl("stop"),V.fly&&V._endFly(!1),Ci.prevQuality=h.quality,h.quality="vr",u.quality(),m.xr.setFramebufferScaleFactor(.9),m.xr.setReferenceSpaceType("local-floor");let N=te.findIndex(X=>X.id===ue.active);ii.enter(N>=0?N:0),await m.xr.setSession(A),m.xr.setFoveation(1),d.vrBtn.textContent="Exit VR",A.addEventListener("end",()=>{Ci.session=null,d.vrBtn.textContent="Enter VR",ii.exit(),h.quality=Ci.prevQuality||"medium",u.quality(),d.syncQuality()})};let Zr=()=>m.xr.isPresenting&&ii.active?ii.lodCam:y;u.debug=()=>zd({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),u.quality(),u.time(),u.river(),u.tint(),u.sky(),new ResizeObserver(Bt).observe(d.view);let Qr=Be(),hs=(location.hash.match(/cam=([-\d.,]+)/)||[])[1]?.split(",").map(Number);hs&&hs.length===6&&hs.every(Number.isFinite)?V.set(hs.slice(0,3),hs.slice(3)):V.set(Qr.position,Qr.target),y.updateMatrixWorld(),q.warm(y,220),t("warm"),m.compile(b,y),t("compiled"),setTimeout(ie,1500);let Fi=m.domElement,Ni=new Zi,ji=new _e,Xi=null,ea="";Fi.addEventListener("pointerdown",A=>{Xi=[A.clientX,A.clientY],Te&&!Te.paused&&(Te.paused=!0,d.tour(d.tourEl.querySelector(".tour-label").textContent,!0)),be&&be.playing&&u.replayCtl("play")}),window.addEventListener("keydown",A=>{A.key==="Escape"&&(Re&&Re.active?Re.setActive(!1):h.measure?u.measure(!1):Te?u.tourCtl("stop"):be&&u.replayCtl("end"))});let ta=A=>{if(!B||!h.layers.buildings)return-1;let N=Fi.getBoundingClientRect();ji.set((A.clientX-N.left)/N.width*2-1,-((A.clientY-N.top)/N.height)*2+1),Ni.setFromCamera(ji,y);let X=I.raycast(Ni.ray.origin,Ni.ray.direction);return B.pick(Ni.ray,X?X.t+2:1/0)};Fi.addEventListener("pointerup",A=>{let N=Xi&&Math.hypot(A.clientX-Xi[0],A.clientY-Xi[1])<=5;if(Xi=null,!N)return;let X=Fi.getBoundingClientRect(),ae=ue.pick(A.clientX-X.left,A.clientY-X.top);if(Re&&Re.active){ji.set((A.clientX-X.left)/X.width*2-1,-((A.clientY-X.top)/X.height)*2+1),Ni.setFromCamera(ji,y);let fe=I.raycast(Ni.ray.origin,Ni.ray.direction);fe&&Re.dropAt(fe.x,fe.z);return}if(h.measure){let fe=new Zi;ji.set((A.clientX-X.left)/X.width*2-1,-((A.clientY-X.top)/X.height)*2+1),fe.setFromCamera(ji,y);let pt=I.raycast(fe.ray.origin,fe.ray.direction);pt&&E(pt);return}if(ae){u.hotspot(ae);return}if(!B)return;let Ee=ta(A),$e=B.height(Ee);B.setSelected(Ee),d.tip(Ee>=0?`Building · about ${Math.round($e)} m tall${$e>2?` · roughly ${Math.max(1,Math.round(($e-1)/3.2))} storey${Math.round(($e-1)/3.2)>1?"s":""}`:""}`:null,A.clientX-X.left,A.clientY-X.top)});let ia=0;Fi.addEventListener("pointermove",A=>{if(!B||Xi||h.measure||Re&&Re.active||A.timeStamp-ia<90)return;ia=A.timeStamp;let N=ta(A);B.setHover(N),Fi.style.cursor=N>=0?"pointer":""});let fo=0;Fi.addEventListener("pointermove",A=>{if(!h.debug||A.timeStamp-fo<120)return;fo=A.timeStamp;let N=Fi.getBoundingClientRect();ji.set((A.clientX-N.left)/N.width*2-1,-((A.clientY-N.top)/N.height)*2+1),Ni.setFromCamera(ji,y);let X=I.raycast(Ni.ray.origin,Ni.ray.direction);ea=X?`E ${(X.x+s.e).toFixed(1)}  N ${(s.n-X.z).toFixed(1)}  elev ${(X.y+s.h).toFixed(2)} m`:""});let Dt={store:i,renderer:m,scene:b,camera:y,terrain:q,water:j,sky:P,rig:V,imagery:w,hotspots:ue,ui:d,state:h,U:M,on:u,hf:I,rainpath:Re,journey:ti,firstFrameMs:null,fps:0,gpuMs:0,timings:e,info:{}};window.__sg3d=Dt;let vi=m.getContext(),On=vi.getExtension("EXT_disjoint_timer_query_webgl2"),T=[];Dt.bench=(A=40,N=!0)=>{let X=new Uint8Array(4),ae=performance.now();for(let Ee=0;Ee<A;Ee++)m.shadowMap.needsUpdate=N,M.uFlowP.value.z+=.016,m.render(b,y);return vi.readPixels(0,0,1,1,vi.RGBA,vi.UNSIGNED_BYTE,X),+((performance.now()-ae)/A).toFixed(2)};let U=new Pe,$=0,G=!1,W=performance.now(),me=0,Ie=0,ge=0,we=60,De=0,je=0,nt=0;return m.setAnimationLoop(A=>{let N=(A-W)/1e3;W=A;let X=Math.min(N,.1);if(me+=X,ti&&ti.owns){ti.frame(X,A);return}let ae=m.xr.isPresenting;ae?ii.tick(X,m.xr.getFrame()):V.update(X,Math.min(N,.5));let Ee=Zr();y.updateMatrixWorld();let $e=M.uLayers.value,fe=Math.min(1,X*7);$e.x+=(Q.imagery-$e.x)*fe,$e.y+=(Q.hillshade-$e.y)*fe;let pt=M.uVec.value;pt.x+=(Q.roads-pt.x)*fe,pt.y+=(Q.flood-pt.y)*fe,pt.z+=(Q.contours-pt.z)*fe,M.uFlowP.value.z=me;let Ye=q.update(Ee,ae?3:5);M.uWind.value.w=me,Xe(X),Me(X),Ti.update(Ee,me),Re&&Re.update(X,Ee),ce(X),M.uNight.value>.02&&!Le&&et().catch(ot=>console.warn("street lights",ot)),Le&&Le.mat&&(Le.mat.opacity=Math.min(1,M.uNight.value*1.3),Le.visible=M.uNight.value>.02),ne&&ne.update(Ee.position,A)&&(P.changed=!0),w.update(A,m.xr.isPresenting?Ee.position:V.target,Ee.position),P.update(X,me,Ee);let $t=y.position.distanceTo(V.target);if(P.sun.shadow.camera.far=Ve.clamp($t*2.6,500,7e3),Ye||P.changed||!U.equals(y.matrixWorld))m.shadowMap.needsUpdate=!0,U.copy(y.matrixWorld),P.changed=!1,G=!0,$=A;else if(G&&!ae&&A-$>600){G=!1;let ot=_t=>_t.toFixed(1),Wt=y.position,Ze=V.target;try{de.replaceState(null,"",`#cam=${ot(Wt.x)},${ot(Wt.y)},${ot(Wt.z)},${ot(Ze.x)},${ot(Ze.y)},${ot(Ze.z)}`)}catch{}}let ut=m.getSize(ji);ue.update(Ee,me,ut.x,ut.y),pe&&pe.update(y,ut.x,ut.y,A),d.setCompass(V.heading());let di=null;if(On&&T.length<3&&(di=vi.createQuery(),vi.beginQuery(On.TIME_ELAPSED_EXT,di)),m.render(b,y),ti&&ti.phase!=="off"&&ti.after(),di&&(vi.endQuery(On.TIME_ELAPSED_EXT),T.push(di)),T.length&&vi.getQueryParameter(T[0],vi.QUERY_RESULT_AVAILABLE)){let ot=T.shift();if(!vi.getParameter(On.GPU_DISJOINT_EXT)){let Wt=vi.getQueryParameter(ot,vi.QUERY_RESULT)/1e6;Dt.gpuMs+=(Wt-Dt.gpuMs)*(Dt.gpuMs?.12:1)}vi.deleteQuery(ot)}if(Dt.firstFrameMs===null&&(Dt.firstFrameMs=Math.round(performance.now()),d.setLoading(null),t("firstFrame"),setTimeout(ie,30),console.info(`[sg3d] first frame at ${Dt.firstFrameMs} ms (${i.sceneName})`,JSON.stringify(e))),N<.25&&(Ie++,ge+=N),ge>=.75){we=Ie/ge,Ie=0,ge=0,Dt.fps=we;let ot=On&&Dt.gpuMs?Dt.gpuMs>19:we<38,Wt=On&&Dt.gpuMs?Dt.gpuMs<10.5:we>56;ae||(ot&&ze>dt+.001?(De=0,++je>=2&&(ze=Math.max(dt,ze-.125),je=0,Bt())):Wt&&ze<Se-.001?++De>=3&&(ze=Math.min(Se,ze+.125),De=0,Bt()):(De=0,je=0))}if(A-nt>400){nt=A;let ot=m.info;Dt.info={fps:Math.round(we),gpuMs:+Dt.gpuMs.toFixed(1),triangles:ot.render.triangles,calls:ot.render.calls,patches:q.stats.patches,cached:q.stats.cached,pixelRatio:ze,textures:ot.memory.textures,geometries:ot.memory.geometries},h.debug&&d.setStats(`${Math.round(we)} fps · GPU ${Dt.gpuMs.toFixed(1)} ms · ${(ot.render.triangles/1e6).toFixed(2)} M tris · ${ot.render.calls} calls · ${q.stats.patches} patches (${q.stats.cached} cached)${ne?` · trees ${ne.stats.near} + ${ne.stats.far}`:""} · ×${ze.toFixed(2)} · ${Math.round(ut.x*ze)}×${Math.round(ut.y*ze)}${ea?`
`+ea:""}`)}}),Dt}ug(document.getElementById("app")).catch(r=>{console.error(r);let e=document.querySelector(".loading")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"loading",innerHTML:"<p></p>"}));e.classList.add("error"),e.querySelector("p").textContent="Could not start the scene: "+(r&&r.message?r.message:r)});})();
