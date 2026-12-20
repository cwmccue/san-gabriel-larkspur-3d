(()=>{var sn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ap=0,pu=1,op=2;var Za=1,lp=2,Or=3,Ln=0,ei=1,Pt=2,qs=0,zr=1,Xs=2,mu=3,gu=4,Pl=5;var $s=100,cp=101,hp=102,up=103,Qa=104,dp=200,Ks=201,fp=202,pp=203,xu=204,bu=205,mp=206,gp=207,xp=208,bp=209,vp=210,yp=211,_p=212,Mp=213,Sp=214,al=0,ol=1,ll=2,Ar=3,cl=4,hl=5,ul=6,dl=7,vu=0,wp=1,Ep=2,rn=0,yu=1,_u=2,Mu=3,eo=4,Su=5,wu=6,Eu=7,Zh="attached",Tp="detached",Tu=300,Ys=301,Br=302,Ll=303,Il=304,wn=1e3,Ji=1001,Rr=1002,Ut=1003,Dl=1004;var Js=1005;var lt=1006,Hr=1007;var St=1008;var Lt=1009,Au=1010,Ru=1011,Gr=1012,Fl=1013,xn=1014,ui=1015,Wi=1016,Nl=1017,kl=1018,Zs=1020,Cu=35902,Pu=35899,Lu=1021,Iu=1022,Xt=1023,Kn=1026,os=1027,In=1028,Ul=1029,an=1030,Ol=1031;var zl=1033,to=33776,io=33777,no=33778,so=33779,Bl=35840,Hl=35841,Gl=35842,Vl=35843,Wl=36196,jl=37492,ql=37496,Xl=37488,$l=37489,ro=37490,Kl=37491,Yl=37808,Jl=37809,Zl=37810,Ql=37811,ec=37812,tc=37813,ic=37814,nc=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,hc=36492,uc=36494,dc=36495,fc=36283,pc=36284,ao=36285,mc=36286;var Ds=2300,Fs=2301,sl=2302,Qh=2303,eu=2400,tu=2401,iu=2402,Ap=2500;var Du=0,oo=1,Vr=2,Rp=3200;var gc=0,Cp=1,$t="",vt="srgb",wi="srgb-linear",Sa="linear",yt="srgb";var rl=7680;var Pp=519,Lp=512,Ip=513,Dp=514,Fu=515,Fp=516,Np=517,Nu=518,ku=519,Uu=35044,xc=35048;var Ou="300 es",Zi=2e3,bs=2001;function jg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function qg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Cr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function kp(){let r=Cr("canvas");return r.style.display="block",r}var uf={},Pr=null;function wa(...r){let e="THREE."+r.shift();Pr?Pr("log",e,...r):console.log(e,...r)}function Up(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ue(...r){r=Up(r);let e="THREE."+r.shift();if(Pr)Pr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function qe(...r){r=Up(r);let e="THREE."+r.shift();if(Pr)Pr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Is(...r){let e=r.join(" ");e in uf||(uf[e]=!0,Ue(...r))}function Op(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var zp={[al]:al,[ll]:ul,[cl]:cl,[Ar]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:Ar},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,_a=Math.PI/180,Ns=180/Math.PI;function Dn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]+"-"+gi[e&255]+gi[e>>8&255]+"-"+gi[e>>16&15|64]+gi[e>>24&255]+"-"+gi[t&63|128]+gi[t>>8&255]+"-"+gi[t>>16&255]+gi[t>>24&255]+gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function zu(r,e){return(r%e+e)%e}function Xg(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function $g(r,e,t){return r!==e?(t-r)/(e-r):0}function Ma(r,e,t){return(1-t)*r+t*e}function Kg(r,e,t,i){return Ma(r,e,1-Math.exp(-t*i))}function Yg(r,e=1){return e-Math.abs(zu(r,e*2)-e)}function Jg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Zg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Qg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function e0(r,e){return r+Math.random()*(e-r)}function t0(r){return r*(.5-Math.random())}function i0(r){r!==void 0&&(df=r);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n0(r){return r*_a}function s0(r){return r*Ns}function r0(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function a0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Bu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function o0(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*f,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function bc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(r,e){if(e.constructor===Float32Array)return r;let t=bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Gu(r,e){if(e.constructor===Float32Array)return r;let t=bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var je={DEG2RAD:_a,RAD2DEG:Ns,generateUUID:Dn,clamp:tt,euclideanModulo:zu,mapLinear:Xg,inverseLerp:$g,lerp:Ma,damp:Kg,pingpong:Yg,smoothstep:Jg,smootherstep:Zg,randInt:Qg,randFloat:e0,randFloatSpread:t0,seededRandom:i0,degToRad:n0,radToDeg:s0,isPowerOfTwo:r0,ceilPowerOfTwo:a0,floorPowerOfTwo:Bu,setQuaternionFromProperEuler:o0,normalize:Gu,denormalize:Hu},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),y=Math.sin(b);m=Math.sin(m*b)/y,o=Math.sin(o*b)/y,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new P,ff=new Zt,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],g=n[3],m=n[6],b=n[1],y=n[4],_=n[7],S=n[2],M=n[5],v=n[8];return s[0]=a*x+o*b+l*S,s[3]=a*g+o*y+l*M,s[6]=a*m+o*_+l*v,s[1]=c*x+h*b+u*S,s[4]=c*g+h*y+u*M,s[7]=c*m+h*_+u*v,s[2]=d*x+f*b+p*S,s[5]=d*g+f*y+p*M,s[8]=d*m+f*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*s-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new Ye,pf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l0(){let r={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===yt&&(n.r=$n(n.r),n.g=$n(n.g),n.b=$n(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(n.r=Tr(n.r),n.g=Tr(n.g),n.b=Tr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$t?Sa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[wi]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),r}var st=l0();function $n(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Tr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var lr,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lr===void 0&&(lr=Cr("canvas")),lr.width=e.width,lr.height=e.height;let n=lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=$n(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c0=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Th(n[a].image)):s.push(Th(n[a]))}else s=Th(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Th(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var h0=0,Ah=new P,_t=class r extends fn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Ji,n=Ji,s=lt,a=St,o=Xt,l=Lt,c=r.DEFAULT_ANISOTROPY,h=$t){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Dn(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_t.DEFAULT_IMAGE=null;_t.DEFAULT_MAPPING=Tu;_t.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,S=(m+1)/2,M=(h+d)/4,v=(u+x)/4,w=(p+g)/4;return y>_&&y>S?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=M/i,s=v/i):_>S?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=M/n,s=w/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=v/s,n=w/s),this.set(i,n,s,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends fn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new _t({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Us=class extends _t{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends _t{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pe=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,s,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u0,e,d0)}lookAt(e,t,i){let n=this.elements;return Bi.subVectors(e,t),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),ds.crossVectors(i,Bi),ds.lengthSq()===0&&(Math.abs(i.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),ds.crossVectors(i,Bi)),ds.normalize(),Ro.crossVectors(Bi,ds),n[0]=ds.x,n[4]=Ro.x,n[8]=Bi.x,n[1]=ds.y,n[5]=Ro.y,n[9]=Bi.y,n[2]=ds.z,n[6]=Ro.z,n[10]=Bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],b=i[3],y=i[7],_=i[11],S=i[15],M=n[0],v=n[4],w=n[8],C=n[12],E=n[1],D=n[5],N=n[9],O=n[13],I=n[2],H=n[6],G=n[10],B=n[14],Z=n[3],X=n[7],Y=n[11],te=n[15];return s[0]=a*M+o*E+l*I+c*Z,s[4]=a*v+o*D+l*H+c*X,s[8]=a*w+o*N+l*G+c*Y,s[12]=a*C+o*O+l*B+c*te,s[1]=h*M+u*E+d*I+f*Z,s[5]=h*v+u*D+d*H+f*X,s[9]=h*w+u*N+d*G+f*Y,s[13]=h*C+u*O+d*B+f*te,s[2]=p*M+x*E+g*I+m*Z,s[6]=p*v+x*D+g*H+m*X,s[10]=p*w+x*N+g*G+m*Y,s[14]=p*C+x*O+g*B+m*te,s[3]=b*M+y*E+_*I+S*Z,s[7]=b*v+y*D+_*H+S*X,s[11]=b*w+y*N+_*G+S*Y,s[15]=b*C+y*O+_*B+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=l*f-c*d,y=o*f-c*u,_=o*d-l*u,S=a*f-c*h,M=a*d-l*h,v=a*u-o*h;return t*(x*b-g*y+m*_)-i*(p*b-g*S+m*M)+n*(p*y-x*S+m*v)-s*(p*_-x*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-i*a,y=t*l-n*a,_=t*c-s*a,S=i*l-n*o,M=i*c-s*o,v=n*c-s*l,w=h*x-u*p,C=h*g-d*p,E=h*m-f*p,D=u*g-d*x,N=u*m-f*x,O=d*m-f*g,I=b*O-y*N+_*D+S*E-M*C+v*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return e[0]=(o*O-l*N+c*D)*H,e[1]=(n*N-i*O-s*D)*H,e[2]=(x*v-g*M+m*S)*H,e[3]=(d*M-u*v-f*S)*H,e[4]=(l*E-a*O-c*C)*H,e[5]=(t*O-n*E+s*C)*H,e[6]=(g*_-p*v-m*y)*H,e[7]=(h*v-d*_+f*y)*H,e[8]=(a*N-o*E+c*w)*H,e[9]=(i*E-t*N-s*w)*H,e[10]=(p*M-x*_+m*b)*H,e[11]=(u*_-h*M-f*b)*H,e[12]=(o*C-a*D-l*w)*H,e[13]=(t*D-i*C+n*w)*H,e[14]=(x*y-p*S-g*b)*H,e[15]=(h*S-u*y+d*b)*H,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,x=a*h,g=a*u,m=o*u,b=l*c,y=l*h,_=l*u,S=i.x,M=i.y,v=i.z;return n[0]=(1-(x+m))*S,n[1]=(f+_)*S,n[2]=(p-y)*S,n[3]=0,n[4]=(f-_)*M,n[5]=(1-(d+m))*M,n[6]=(g+b)*M,n[7]=0,n[8]=(p+y)*v,n[9]=(g-b)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=cr.set(n[0],n[1],n[2]).length(),o=cr.set(n[4],n[5],n[6]).length(),l=cr.set(n[8],n[9],n[10]).length();s<0&&(a=-a),hn.copy(this);let c=1/a,h=1/o,u=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=Zi,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Zi)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===bs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Zi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Zi)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===bs)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new P,hn=new Pe,u0=new P(0,0,0),d0=new P(1,1,1),ds=new P,Ro=new P,Bi=new P,gf=new Pe,xf=new Zt,Yn=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xf.setFromEuler(this),this.setFromQuaternion(xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f0=0,bf=new P,hr=new Zt,Bn=new Pe,Co=new P,la=new P,p0=new P,m0=new Zt,vf=new P(1,0,0),yf=new P(0,1,0),_f=new P(0,0,1),Mf={type:"added"},g0={type:"removed"},ur={type:"childadded",child:null},Rh={type:"childremoved",child:null},Rt=class r extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Yn,i=new Zt,n=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ye}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(yf,e)}rotateZ(e){return this.rotateOnAxis(_f,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(yf,e)}translateZ(e){return this.translateOnAxis(_f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Co.copy(e):Co.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(la,Co,this.up):Bn.lookAt(Co,la,this.up),this.quaternion.setFromRotationMatrix(Bn),n&&(Bn.extractRotation(n.matrixWorld),hr.setFromRotationMatrix(Bn),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),ur.child=e,this.dispatchEvent(ur),ur.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new P(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Ch(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=zu(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ch(a,s,e+1/3),this.g=Ch(a,s,e),this.b=Ch(a,s,e-1/3)}return st.colorSpaceToWorking(this,n),this}setStyle(e,t=vt){function i(s){s!==void 0&&parseFloat(s)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let i=Bp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return st.workingToColorSpace(xi.copy(this),e),Math.round(tt(xi.r*255,0,255))*65536+Math.round(tt(xi.g*255,0,255))*256+Math.round(tt(xi.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(xi.copy(this),t);let i=xi.r,n=xi.g,s=xi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=vt){st.workingToColorSpace(xi.copy(this),e);let t=xi.r,i=xi.g,n=xi.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Po);let i=Ma(fs.h,Po.h,t),n=Ma(fs.s,Po.s,t),s=Ma(fs.l,Po.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new He;He.NAMES=Bp;var Qi=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},un=new P,Hn=new P,Ph=new P,Gn=new P,dr=new P,fr=new P,Sf=new P,Lh=new P,Ih=new P,Dh=new P,Fh=new We,Nh=new We,kh=new We,qn=class r{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),un.subVectors(e,t),n.cross(un);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){un.subVectors(n,t),Hn.subVectors(i,t),Ph.subVectors(e,t);let a=un.dot(un),o=un.dot(Hn),l=un.dot(Ph),c=Hn.dot(Hn),h=Hn.dot(Ph),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Fh.setScalar(0),Nh.setScalar(0),kh.setScalar(0),Fh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,i),kh.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Fh,s.x),a.addScaledVector(Nh,s.y),a.addScaledVector(kh,s.z),a}static isFrontFacing(e,t,i,n){return un.subVectors(i,t),Hn.subVectors(e,t),un.cross(Hn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),un.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;dr.subVectors(n,i),fr.subVectors(s,i),Lh.subVectors(e,i);let l=dr.dot(Lh),c=fr.dot(Lh);if(l<=0&&c<=0)return t.copy(i);Ih.subVectors(e,n);let h=dr.dot(Ih),u=fr.dot(Ih);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(dr,a);Dh.subVectors(e,s);let f=dr.dot(Dh),p=fr.dot(Dh);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(fr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Sf.subVectors(s,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(Sf,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Io.subVectors(this.max,ca),pr.subVectors(e.a,ca),mr.subVectors(e.b,ca),gr.subVectors(e.c,ca),ps.subVectors(mr,pr),ms.subVectors(gr,mr),Rs.subVectors(pr,gr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Rs.z,Rs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Rs.z,0,-Rs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Rs.y,Rs.x,0];return!Uh(t,pr,mr,gr,Io)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,pr,mr,gr,Io))?!1:(Do.crossVectors(ps,ms),t=[Do.x,Do.y,Do.z],Uh(t,pr,mr,gr,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new P,new P,new P,new P,new P,new P,new P,new P],dn=new P,Lo=new li,pr=new P,mr=new P,gr=new P,ps=new P,ms=new P,Rs=new P,ca=new P,Io=new P,Do=new P,Cs=new P;function Uh(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Cs.fromArray(r,s);let o=n.x*Math.abs(Cs.x)+n.y*Math.abs(Cs.y)+n.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xn=b0();function b0(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function v0(r){Math.abs(r)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),r=tt(r,-65504,65504),Xn.floatView[0]=r;let e=Xn.uint32View[0],t=e>>23&511;return Xn.baseTable[t]+((e&8388607)>>Xn.shiftTable[t])}function y0(r){let e=r>>10;return Xn.uint32View[0]=Xn.mantissaTable[Xn.offsetTable[e]+(r&1023)]+Xn.exponentTable[e],Xn.floatView[0]}var Os=class{static toHalfFloat(e){return v0(e)}static fromHalfFloat(e){return y0(e)}},Yt=new P,Fo=new be,_0=0,De=class extends fn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uu,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?bc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.array)}};var Ea=class extends De{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ta=class extends De{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends De{constructor(e,t,i){super(new Float32Array(e),t,i)}},M0=new li,ha=new P,Oh=new P,bi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):M0.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ha,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Oh)),this.expandByPoint(ha.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},S0=0,Yi=new Pe,zh=new Rt,xr=new P,Hi=new li,ua=new li,oi=new P,Ge=class r extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jg(e)?Ta:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,t,i){return Yi.makeTranslation(e,t,i),this.applyMatrix4(Yi),this}scale(e,t,i){return Yi.makeScale(e,t,i),this.applyMatrix4(Yi),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Hi.setFromBufferAttribute(s),this.morphTargetsRelative?(oi.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(oi),oi.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(oi)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(oi.addVectors(Hi.min,ua.min),Hi.expandByPoint(oi),oi.addVectors(Hi.max,ua.max),Hi.expandByPoint(oi)):(Hi.expandByPoint(ua.min),Hi.expandByPoint(ua.max))}Hi.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)oi.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(oi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)oi.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),oi.add(xr)),n=Math.max(n,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new De(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new P,l[C]=new P;let h=new P,u=new P,d=new P,f=new be,p=new be,x=new be,g=new P,m=new P;function b(C,E,D){c[C]=c[E]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,D),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[C].add(g),o[E].add(g),o[D].add(g),l[C].add(m),l[E].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let D=y[C],N=D.start,O=D.count;for(let I=N,H=N+O;I<H;I+=3)b(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new P,S=new P,M=new P,v=new P;function w(C){M.fromBufferAttribute(n,C),v.copy(M);let E=o[C];_.copy(E),_.sub(M.multiplyScalar(M.dot(E))).normalize(),S.crossVectors(v,E);let N=S.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,N)}for(let C=0,E=i.count;C<E;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new De(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new De(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function wf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Dn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Mi=new P,vs=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?bc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix4(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyNormalMatrix(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.transformDirection(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new De(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.data.array)}},Bh=new P,w0=new P,E0=new Ye,Si=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Bh.subVectors(i,t).cross(w0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Bh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||E0.getNormalMatrix(e),n=this.coplanarPoint(Bh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},T0=0,Ti=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=zr,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=bu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ys=class extends Ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},br,da=new P,vr=new P,yr=new P,_r=new be,fa=new be,Hp=new Pe,No=new P,pa=new P,ko=new P,Ef=new be,Hh=new be,Tf=new be,Bs=class extends Rt{constructor(e=new ys){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new Ge;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zs(t,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new vs(i,3,0,!1)),br.setAttribute("uv",new vs(i,2,3,!1))}this.geometry=br,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),Hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Uo(No.set(-.5,-.5,0),yr,a,vr,n,s),Uo(pa.set(.5,-.5,0),yr,a,vr,n,s),Uo(ko.set(.5,.5,0),yr,a,vr,n,s),Ef.set(0,0),Hh.set(1,0),Tf.set(1,1);let o=e.ray.intersectTriangle(No,pa,ko,!1,da);if(o===null&&(Uo(pa.set(-.5,.5,0),yr,a,vr,n,s),Hh.set(0,1),o=e.ray.intersectTriangle(No,ko,pa,!1,da),o===null))return;let l=e.ray.origin.distanceTo(da);l<e.near||l>e.far||t.push({distance:l,point:da.clone(),uv:qn.getInterpolation(da,No,pa,ko,Ef,Hh,Tf,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Uo(r,e,t,i,n,s){_r.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(fa.x=s*_r.x-n*_r.y,fa.y=n*_r.x+s*_r.y):fa.copy(_r),r.copy(e),r.x+=fa.x,r.y+=fa.y,r.applyMatrix4(Hp)}var Wn=new P,Gh=new P,Oo=new P,zo=new P,En=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Gh.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(Gh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Oo),o=zo.dot(this.direction),l=-zo.dot(Oo),c=zo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Gh).addScaledVector(Oo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let i=Wn.dot(this.direction),n=Wn.dot(Wn)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,b=i.y-a.y,y=i.z-a.z,_=Math.abs(l),S=Math.abs(c),M=Math.abs(h),v,w,C,E,D,N,O,I,H,G,B,Z;if(_>=S&&_>=M?(C=l,N=u,H=p,Z=m,l>=0?(v=c,w=h,E=d,D=f,O=x,I=g,G=b,B=y):(v=h,w=c,E=f,D=d,O=g,I=x,G=y,B=b)):S>=M?(C=c,N=d,H=x,Z=b,c>=0?(v=h,w=l,E=f,D=u,O=g,I=p,G=y,B=m):(v=l,w=h,E=u,D=f,O=p,I=g,G=m,B=y)):(C=h,N=f,H=g,Z=y,h>=0?(v=l,w=c,E=u,D=d,O=p,I=x,G=m,B=b):(v=c,w=l,E=d,D=u,O=x,I=p,G=b,B=m)),C===0)return null;let X=v/C,Y=w/C,te=1/C,Re=E-X*N,ae=D-Y*N,j=O-X*H,ie=I-Y*H,fe=G-X*Z,Ne=B-Y*Z,ue=fe*ie-Ne*j,Ve=Re*Ne-ae*fe,It=j*ae-ie*Re;if(n){if(ue<0||Ve<0||It<0)return null}else if((ue<0||Ve<0||It<0)&&(ue>0||Ve>0||It>0))return null;let Te=ue+Ve+It;if(Te===0)return null;let at=te*(ue*N+Ve*H+It*Z);return(Te>0?at<0:at>0)?null:this.at(at/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Af=new Pe,Ps=new En,Bo=new bi,Rf=new P,Ho=new P,Go=new P,Vo=new P,Vh=new P,Wo=new P,Cf=new P,jo=new P,Be=class extends Rt{constructor(e=new Ge,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Wo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Vh.fromBufferAttribute(u,e),a?Wo.addScaledVector(Vh,h):Wo.addScaledVector(Vh.sub(t),h))}t.add(Wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Ps.copy(e.ray).recast(e.near),!(Bo.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Bo,Rf)===null||Ps.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Af.copy(s).invert(),Ps.copy(e.ray).applyMatrix4(Af),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,S=y;_<S;_+=3){let M=o.getX(_),v=o.getX(_+1),w=o.getX(_+2);n=qo(this,m,e,i,c,h,u,M,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);n=qo(this,a,e,i,c,h,u,b,y,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,S=y;_<S;_+=3){let M=_,v=_+1,w=_+2;n=qo(this,m,e,i,c,h,u,M,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,y=g+1,_=g+2;n=qo(this,a,e,i,c,h,u,b,y,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function A0(r,e,t,i,n,s,a,o){let l;if(e.side===ei?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===Ln,o),l===null)return null;jo.copy(o),jo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:r}}function qo(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Ho),r.getVertexPosition(l,Go),r.getVertexPosition(c,Vo);let h=A0(r,e,t,i,Ho,Go,Vo,Cf);if(h){let u=new P;qn.getBarycoord(Cf,Ho,Go,Vo,u),n&&(h.uv=qn.getInterpolatedAttribute(n,o,l,c,u,new be)),s&&(h.uv1=qn.getInterpolatedAttribute(s,o,l,c,u,new be)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};qn.getNormal(Ho,Go,Vo,d.normal),h.face=d,h.barycoord=u}return h}var ma=new We,Pf=new We,Lf=new We,R0=new We,If=new Pe,Xo=new P,Wh=new bi,Df=new Pe,jh=new En,Aa=class extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xo),this.boundingSphere.expandByPoint(Xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wh.copy(this.boundingSphere),Wh.applyMatrix4(n),e.ray.intersectsSphere(Wh)!==!1&&(Df.copy(n).invert(),jh.copy(e.ray).applyMatrix4(Df),!(this.boundingBox!==null&&jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Pf.fromBufferAttribute(n.attributes.skinIndex,e),Lf.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(ma.copy(t),t.set(0,0,0,0)):(ma.set(t.x,t.y,t.z,1),t.set(0,0,0)),ma.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Lf.getComponent(s);if(a!==0){let o=Pf.getComponent(s);If.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(R0.copy(ma).applyMatrix4(If),a)}}return t.isVector4&&(t.w=ma.w),t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qt=class extends _t{constructor(e=null,t=1,i=1,n,s,a,o,l,c=Ut,h=Ut,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Pe,C0=new Pe,Ra=class r{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Pe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:C0;Ff.multiplyMatrices(o,t[s]),Ff.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Qt(t,e,e,Xt,ui);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(Ue("Skeleton: No bone found with UUID:",s),a=new Dr),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},Di=class extends De{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new Pe,Nf=new Pe,$o=[],kf=new li,P0=new Pe,ga=new Be,xa=new bi,Jn=class extends Be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,P0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),kf.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),xa.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),e.ray.intersectsSphere(xa)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Mr),Nf.multiplyMatrices(i,Mr),ga.matrixWorld=Nf,ga.raycast(e,$o);for(let a=0,o=$o.length;a<o;a++){let l=$o[a];l.instanceId=s,l.object=this,t.push(l)}$o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qt(new Float32Array(n*this.count),n,this.count,In,ui));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ls=new bi,L0=new be(.5,.5),Ko=new P,Fi=class{constructor(e=new Si,t=new Si,i=new Si,n=new Si,s=new Si,a=new Si){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],b=s[12],y=s[13],_=s[14],S=s[15];if(n[0].setComponents(c-a,f-h,m-p,S-b).normalize(),n[1].setComponents(c+a,f+h,m+p,S+b).normalize(),n[2].setComponents(c+o,f+u,m+x,S+y).normalize(),n[3].setComponents(c-o,f-u,m-x,S-y).normalize(),i)n[4].setComponents(l,d,g,_).normalize(),n[5].setComponents(c-l,f-d,m-g,S-_).normalize();else if(n[4].setComponents(c-l,f-d,m-g,S-_).normalize(),t===Zi)n[5].setComponents(c+l,f+d,m+g,S+_).normalize();else if(t===bs)n[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=L0.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ko.x=n.normal.x>0?e.max.x:e.min.x,Ko.y=n.normal.y>0?e.max.y:e.min.y,Ko.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new Pe,gl=class r{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Uf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Fi),i[n].setFromProjectionMatrix(Uf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Fi),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var en=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new P,bl=new P,Of=new Pe,ba=new En,Yo=new bi,qh=new P,zf=new P,Gi=class extends Rt{constructor(e=new Ge,t=new en){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)xl.fromBufferAttribute(t,n-1),bl.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=xl.distanceTo(bl);e.setAttribute("lineDistance",new ot(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(n),Yo.radius+=s,e.ray.intersectsSphere(Yo)===!1)return;Of.copy(n).invert(),ba.copy(e.ray).applyMatrix4(Of);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),b=h.getX(x+1),y=Jo(this,e,ba,l,m,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Jo(this,e,ba,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Jo(this,e,ba,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Jo(this,e,ba,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Jo(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(xl.fromBufferAttribute(o,n),bl.fromBufferAttribute(o,s),t.distanceSqToSegment(xl,bl,qh,zf)>i)return;qh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(qh);if(!(c<e.near||c>e.far))return{distance:c,point:zf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Bf=new P,Hf=new P,Hs=class extends Gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Bf.fromBufferAttribute(t,n),Hf.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Bf.distanceTo(Hf);e.setAttribute("lineDistance",new ot(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ca=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tn=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gf=new Pe,nu=new En,Zo=new bi,Qo=new P,Zn=class extends Rt{constructor(e=new Ge,t=new Tn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(n),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;Gf.copy(n).invert(),nu.copy(e.ray).applyMatrix4(Gf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Qo.fromBufferAttribute(u,g),Vf(Qo,g,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Qo.fromBufferAttribute(u,p),Vf(Qo,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Vf(r,e,t,i,n,s,a){let o=nu.distanceSqToPoint(r);if(o<t){let l=new P;nu.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends _t{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ut,this.minFilter=Ut,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this}};var La=class extends _t{constructor(e=[],t=Ys,i,n,s,a,o,l,c,h){super(e,t,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends _t{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends _t{constructor(e,t,i=xn,n,s,a,o=Ut,l=Ut,c,h=Kn,u=1){if(h!==Kn&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Qn{constructor(e,t=xn,i=Ys,n,s,a=Ut,o=Ut,l,c=Kn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends _t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class r extends Ge{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function p(x,g,m,b,y,_,S,M,v,w,C){let E=_/v,D=S/w,N=_/2,O=S/2,I=M/2,H=v+1,G=w+1,B=0,Z=0,X=new P;for(let Y=0;Y<G;Y++){let te=Y*D-O;for(let Re=0;Re<H;Re++){let ae=Re*E-N;X[x]=ae*b,X[g]=te*y,X[m]=I,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(Re/v),u.push(1-Y/w),B+=1}}for(let Y=0;Y<w;Y++)for(let te=0;te<v;te++){let Re=d+te+H*Y,ae=d+te+H*(Y+1),j=d+(te+1)+H*(Y+1),ie=d+(te+1)+H*Y;l.push(Re,ae,ie),l.push(ae,j,ie),Z+=6}o.addGroup(f,Z,C),f+=Z,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gs=class r extends Ge{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vs=class r extends Ge{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function b(){let _=new P,S=new P,M=0,v=(t-e)/i;for(let w=0;w<=s;w++){let C=[],E=w/s,D=E*(t-e)+e;for(let N=0;N<=n;N++){let O=N/n,I=O*l+o,H=Math.sin(I),G=Math.cos(I);S.x=D*H,S.y=-E*i+g,S.z=D*G,u.push(S.x,S.y,S.z),_.set(H,v,G).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-E),C.push(p++)}x.push(C)}for(let w=0;w<n;w++)for(let C=0;C<s;C++){let E=x[C][w],D=x[C+1][w],N=x[C+1][w+1],O=x[C][w+1];(e>0||C!==0)&&(h.push(E,D,O),M+=3),(t>0||C!==s-1)&&(h.push(D,N,O),M+=3)}c.addGroup(m,M,0),m+=M}function y(_){let S=p,M=new be,v=new P,w=0,C=_===!0?e:t,E=_===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let D=p;for(let N=0;N<=n;N++){let I=N/n*l+o,H=Math.cos(I),G=Math.sin(I);v.x=C*G,v.y=g*E,v.z=C*H,u.push(v.x,v.y,v.z),d.push(0,E,0),M.x=H*.5+.5,M.y=G*.5*E+.5,f.push(M.x,M.y),p++}for(let N=0;N<n;N++){let O=S+N,I=D+N;_===!0?h.push(I,I+1,O):h.push(I+1,I,O),w+=3}c.addGroup(m,w,_===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class r extends Ge{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new P,_=new P,S=new P;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],_),f(t[M+2],S),l(y,_,S,b)}function l(b,y,_,S){let M=S+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let C=b.clone().lerp(_,w/M),E=y.clone().lerp(_,w/M),D=M-w;for(let N=0;N<=D;N++)N===0&&w===M?v[w][N]=C:v[w][N]=C.clone().lerp(E,N/D)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let E=Math.floor(C/2);C%2===0?(d(v[w][E+1]),d(v[w+1][E]),d(v[w][E])):(d(v[w][E+1]),d(v[w+1][E+1]),d(v[w+1][E]))}}function c(b){let y=new P;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(b),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){let b=new P;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let _=g(b)/2/Math.PI+.5,S=m(b)/Math.PI+.5;a.push(_,1-S)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],_=a[b+2],S=a[b+4],M=Math.max(y,_,S),v=Math.min(y,_,S);M>.9&&v<.1&&(y<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,y){let _=b*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let b=new P,y=new P,_=new P,S=new P,M=new be,v=new be,w=new be;for(let C=0,E=0;C<s.length;C+=9,E+=6){b.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),_.set(s[C+6],s[C+7],s[C+8]),M.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),S.copy(b).add(y).add(_).divideScalar(3);let D=g(S);x(M,E+0,b,D),x(v,E+2,y,D),x(w,E+4,_,D)}}function x(b,y,_,S){S<0&&b.x===1&&(a[y]=b.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var vl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new be:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,n=[],s=[],a=[],o=new P,l=new Pe;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(tt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Vu(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+i*o}}}var Wf=new P,jf=new P,Xh=new Vu,$h=new Vu,Kh=new Vu,Na=class extends vl{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new P){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(jf.subVectors(n[0],n[1]).add(n[0]),c=jf);let u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Wf.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Xh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),$h.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Kh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$h.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Xh.calc(l),$h.calc(l),Kh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function I0(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Gp(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=U0(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,u=l;for(let d=t;d<n;d+=t){let f=r[d],p=r[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ka(s,a,t,o,l,c,0),a}function Gp(r,e,t,i,n){let s;if(n===$0(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=qf(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=qf(a/i|0,r[a],r[a+1],s);return s&&Fr(s,s.next)&&(Oa(s),s=s.next),s}function Ws(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Fr(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Oa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ka(r,e,t,i,n,s,a){if(!r)return;!a&&s&&G0(r,i,n,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?F0(r,i,n,s):D0(r)){e.push(l.i,r.i,c.i),Oa(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=N0(Ws(r),e),ka(r,e,t,i,n,s,2)):a===2&&k0(r,e,t,i,n,s):ka(Ws(r),e,t,i,n,s,1);break}}}function D0(r){let e=r.prev,t=r,i=r.next;if(Vt(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(n,s,a),u=Math.min(o,l,c),d=Math.max(n,s,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&va(n,o,s,l,a,c,p.x,p.y)&&Vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function F0(r,e,t,i){let n=r.prev,s=r,a=r.next;if(Vt(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=su(f,p,e,t,i),b=su(x,g,e,t,i),y=r.prevZ,_=r.nextZ;for(;y&&y.z>=m&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&va(o,h,l,u,c,d,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==a&&va(o,h,l,u,c,d,_.x,_.y)&&Vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&va(o,h,l,u,c,d,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==a&&va(o,h,l,u,c,d,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function N0(r,e){let t=r;do{let i=t.prev,n=t.next.next;!Fr(i,n)&&Wp(i,t,t.next,n)&&Ua(i,n)&&Ua(n,i)&&(e.push(i.i,t.i,n.i),Oa(t),Oa(t.next),t=r=n),t=t.next}while(t!==r);return Ws(t)}function k0(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&j0(a,o)){let l=jp(a,o);a=Ws(a,a.next),l=Ws(l,l.next),ka(a,e,t,i,n,s,0),ka(l,e,t,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function U0(r,e,t,i){let n=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:r.length,c=Gp(r,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(W0(c))}n.sort(O0);for(let s=0;s<n.length;s++)t=z0(n[s],t);return t}function O0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function z0(r,e){let t=B0(r,e);if(!t)return e;let i=jp(t,r);return Ws(i,i.next),Ws(t,t.next)}function B0(r,e){let t=e,i=r.x,n=r.y,s=-1/0,a;if(Fr(r,t))return t;do{if(Fr(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let u=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Vp(n<c?i:s,n,l,c,n<c?s:i,n,t.x,t.y)){let u=Math.abs(n-t.y)/(i-t.x);Ua(t,r)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&H0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function H0(r,e){return Vt(r.prev,r,e.prev)<0&&Vt(e.next,r,r.next)<0}function G0(r,e,t,i){let n=r;do n.z===0&&(n.z=su(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,V0(n)}function V0(r){let e,t=1;do{let i=r,n;r=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,t*=2}while(e>1);return r}function su(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function W0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Vp(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function va(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&Vp(r,e,t,i,n,s,a,o)}function j0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!q0(r,e)&&(Ua(r,e)&&Ua(e,r)&&X0(r,e)&&(Vt(r.prev,r,e.prev)||Vt(r,e.prev,e))||Fr(r,e)&&Vt(r.prev,r,r.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Fr(r,e){return r.x===e.x&&r.y===e.y}function Wp(r,e,t,i){let n=tl(Vt(r,e,t)),s=tl(Vt(r,e,i)),a=tl(Vt(t,i,r)),o=tl(Vt(t,i,e));return!!(n!==s&&a!==o||n===0&&el(r,t,e)||s===0&&el(r,i,e)||a===0&&el(t,r,i)||o===0&&el(t,e,i))}function el(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function tl(r){return r>0?1:r<0?-1:0}function q0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Wp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ua(r,e){return Vt(r.prev,r,r.next)<0?Vt(r,e,r.next)>=0&&Vt(r,r.prev,e)>=0:Vt(r,e,r.prev)<0||Vt(r,r.next,e)<0}function X0(r,e){let t=r,i=!1,n=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&n<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function jp(r,e){let t=ru(r.i,r.x,r.y),i=ru(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function qf(r,e,t,i){let n=ru(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Oa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ru(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $0(r,e,t,i){let n=0;for(let s=e,a=t-i;s<t;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}var au=class{static triangulate(e,t,i=2){return I0(e,t,i)}},za=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Xf(e),$f(i,e);let a=e.length;t.forEach(Xf);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,$f(i,t[l]);let o=au.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Xf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function $f(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ba=class r extends Fa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Ha=class r extends Fa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},mn=class r extends Ge{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*d-a;for(let y=0;y<c;y++){let _=y*u-s;p.push(_,-b,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let y=b+c*m,_=b+c*(m+1),S=b+1+c*(m+1),M=b+1+c*m;f.push(y,_,M),f.push(_,S,M)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},js=class r extends Ge{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,f=new P,p=new be;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=s+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let b=m+g,y=b,_=b+i+1,S=b+i+2,M=b+1;o.push(y,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var es=class r extends Ge{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let b=[],y=m/i,_=a+y*o,S=e*Math.cos(_),M=Math.sqrt(e*e-S*S),v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let C=w/t,E=n+C*s;u.x=-M*Math.cos(E),u.y=S,u.z=M*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(C+v,1-y),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let y=h[m][b+1],_=h[m][b],S=h[m+1][b],M=h[m+1][b+1];(m!==0||a>0)&&f.push(y,_,M),(m!==i-1||l<Math.PI)&&f.push(_,S,M)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Qs(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Kf(n))n.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Kf(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function vi(r){let e={};for(let t=0;t<r.length;t++){let i=Qs(r[t]);for(let n in i)e[n]=i[n]}return e}function Kf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function K0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Wr={clone:Qs,merge:vi},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=K0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(n.value);break;case"v2":this.uniforms[i].value=new be().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new We().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yl=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ri=class extends Ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nr=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ya(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Z0(r){function e(n,s){return r[n]-r[s]}let t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Yf(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function Q0(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var An=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break t}a=t.length;break i}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break t}a=i,i=0;break i}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends An{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:s=e,o=2*t-i;break;case iu:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:a=e,l=2*i-t;break;case iu:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let S=0;S!==o;++S)s[S]=m*a[h+S]+b*a[c+S]+y*a[l+S]+_*a[u+S];return s}},Sl=class extends An{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},wl=class extends An{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends An{interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(n-t),x=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*x+a[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,b=u[m],y=u[m+1],_=e*d+p*2,S=h[_],M=h[_+1],v=tx(i,t,b,S,n);s[p]=qp(v,x,y,M,g)}return s}};function qp(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function ex(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function tx(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){let o=qp(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let l=ex(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ni=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),ya(e.settings)&&(i.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;ya(this.settings)&&(Jf(this.settings.inTangents,e),Jf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;ya(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&qg(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===sl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,ya(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Jf(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Zf(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Fs;var ts=class extends Ni{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ds;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}};Ga.prototype.ValueTypeName="color";var is=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}};is.prototype.ValueTypeName="number";var Tl=class extends An{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Zt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Rn=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};Rn.prototype.ValueTypeName="quaternion";Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Ni{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ds;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}};ss.prototype.ValueTypeName="vector";var kr=class{constructor(e="",t=-1,i=[],n=Ap){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(nx(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(Ni.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Z0(l);l=Yf(l,1,h),c=Yf(c,1,h),!n&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new is(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ix(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return ss;case"color":return Ga;case"quaternion":return Rn;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function nx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ix(r.type);if(r.times===void 0){let i=[],n=[];Q0(r.keys,i,n,"value"),r.times=i,r.values=n}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),ya(r.settings)&&(t.settings={inTangents:xs(r.settings.inTangents,Float32Array),outTangents:xs(r.settings.outTangents,Float32Array)}),t}var Sn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Qf(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Qf(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Qf(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Al=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new Al,Cn=class{constructor(e){this.manager=e!==void 0?e:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},ou=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends Cn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Sn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:i,onError:n});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=jn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,v=h.length;M<v;M++){let w=h[M];w.onProgress&&w.onProgress(S)}m.enqueue(_),b()}},y=>{m.error(y)})}}});return new Response(g)}else throw new ou(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Sn.add(`file:${e}`,c);let h=jn[e];delete jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,Rl=class extends Cn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Sn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Sr.get(a);u===void 0&&(u=[],Sr.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=Cr("img");function l(){h(),t&&t(this);let u=Sr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Sr.delete(this),s.manager.itemEnd(e)}function c(u){h(),n&&n(u),Sn.remove(`image:${e}`);let d=Sr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Sr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Va=class extends Cn{constructor(e){super(e)}load(e,t,i,n){let s=new _t,a=new Rl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}},rs=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wa=class extends rs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yh=new Pe,ep=new P,tp=new P,_s=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Lt,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Yh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===bs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new P,nl=new Zt,Mn=new P,ja=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,nl,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(il,nl,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new P,ip=new be,np=new be,Gt=class extends ja{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,ip,np),t.subVectors(np,ip)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lu=class extends _s{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ns*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qa=class extends rs{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cu=class extends _s{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},Xa=class extends rs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tn=class extends ja{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends _s{constructor(){super(new tn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ka=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Jh=new WeakMap,Ya=class extends Cn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Sn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{Jh.has(a)===!0?(n&&n(Jh.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Sn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Jh.set(l,c),Sn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Sn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=-90,Er=1,Ms=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Gt(wr,Er,e,t);n.layers=this.layers,this.add(n);let s=new Gt(wr,Er,e,t);s.layers=this.layers,this.add(s);let a=new Gt(wr,Er,e,t);a.layers=this.layers,this.add(a);let o=new Gt(wr,Er,e,t);o.layers=this.layers,this.add(o);let l=new Gt(wr,Er,e,t);l.layers=this.layers,this.add(l);let c=new Gt(wr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Cl=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ju="\\[\\]\\.:\\/",sx=new RegExp("["+ju+"]","g"),qu="[^"+ju+"]",rx="[^"+ju.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",qu),ox=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),hx=new RegExp("^"+ax+ox+lx+cx+"$"),ux=["material","materials","bones","map"],uu=class{constructor(e,t,i){let n=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(e){let t=hx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ux.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=uu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var sp=new Pe,nn=class{constructor(e,t,i=0,n=1/0){this.ray=new En(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(e,t=!0,i=[]){return du(e,this,i,t),i.sort(rp),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)du(e[n],this,i,t);return i.sort(rp),i}};function rp(r,e){return r.distance-e.distance}function du(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)du(s[a],e,t,!0)}}var Pn=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};var Ja=class extends fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xu(r,e,t,i){let n=dx(i);switch(t){case Lu:return r*e;case In:return r*e/n.components*n.byteLength;case Ul:return r*e/n.components*n.byteLength;case an:return r*e*2/n.components*n.byteLength;case Ol:return r*e*2/n.components*n.byteLength;case Iu:return r*e*3/n.components*n.byteLength;case Xt:return r*e*4/n.components*n.byteLength;case zl:return r*e*4/n.components*n.byteLength;case to:case io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case no:case so:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Vl:return Math.max(r,16)*Math.max(e,8)/4;case Bl:case Gl:return Math.max(r,8)*Math.max(e,8)/2;case Wl:case jl:case Xl:case $l:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ql:case ro:case Kl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case hc:case uc:case dc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case fc:case pc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ao:case mc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dx(r){switch(r){case Lt:case Au:return{byteLength:1,components:1};case Gr:case Ru:case Wi:return{byteLength:2,components:1};case Nl:case kl:return{byteLength:2,components:4};case xn:case Fl:case ui:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mm(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function gx(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ib=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nb=`#ifdef USE_GRADIENTMAP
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
}`,sb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ob=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lb=`#ifdef USE_ENVMAP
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
#endif`,cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ub=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fb=`PhysicalMaterial material;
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
#endif`,pb=`uniform sampler2D dfgLUT;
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
}`,mb=`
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
#endif`,gb=`#if defined( RE_IndirectDiffuse )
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
#endif`,xb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tb=`#if defined( USE_POINTS_UV )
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
#endif`,Ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`#ifdef USE_MORPHTARGETS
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
#endif`,Db=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zb=`#ifdef USE_NORMALMAP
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
#endif`,Bb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform float backgroundBlurriness;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Iv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,kv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,Hv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Vv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Xv=`uniform vec3 color;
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
}`,$v=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:xx,alphahash_pars_fragment:bx,alphamap_fragment:vx,alphamap_pars_fragment:yx,alphatest_fragment:_x,alphatest_pars_fragment:Mx,aomap_fragment:Sx,aomap_pars_fragment:wx,batching_pars_vertex:Ex,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Nx,color_fragment:kx,color_pars_fragment:Ux,color_pars_vertex:Ox,color_vertex:zx,common:Bx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:jx,colorspace_fragment:qx,colorspace_pars_fragment:Xx,envmap_fragment:$x,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Yx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:lb,envmap_vertex:Zx,fog_vertex:Qx,fog_pars_vertex:eb,fog_fragment:tb,fog_pars_fragment:ib,gradientmap_pars_fragment:nb,lightmap_pars_fragment:sb,lights_lambert_fragment:rb,lights_lambert_pars_fragment:ab,lights_pars_begin:ob,lights_toon_fragment:cb,lights_toon_pars_fragment:hb,lights_phong_fragment:ub,lights_phong_pars_fragment:db,lights_physical_fragment:fb,lights_physical_pars_fragment:pb,lights_fragment_begin:mb,lights_fragment_maps:gb,lights_fragment_end:xb,lightprobes_pars_fragment:bb,logdepthbuf_fragment:vb,logdepthbuf_pars_fragment:yb,logdepthbuf_pars_vertex:_b,logdepthbuf_vertex:Mb,map_fragment:Sb,map_pars_fragment:wb,map_particle_fragment:Eb,map_particle_pars_fragment:Tb,metalnessmap_fragment:Ab,metalnessmap_pars_fragment:Rb,morphinstance_vertex:Cb,morphcolor_vertex:Pb,morphnormal_vertex:Lb,morphtarget_pars_vertex:Ib,morphtarget_vertex:Db,normal_fragment_begin:Fb,normal_fragment_maps:Nb,normal_pars_fragment:kb,normal_pars_vertex:Ub,normal_vertex:Ob,normalmap_pars_fragment:zb,clearcoat_normal_fragment_begin:Bb,clearcoat_normal_fragment_maps:Hb,clearcoat_pars_fragment:Gb,iridescence_pars_fragment:Vb,opaque_fragment:Wb,packing:jb,premultiplied_alpha_fragment:qb,project_vertex:Xb,dithering_fragment:$b,dithering_pars_fragment:Kb,roughnessmap_fragment:Yb,roughnessmap_pars_fragment:Jb,shadowmap_pars_fragment:Zb,shadowmap_pars_vertex:Qb,shadowmap_vertex:ev,shadowmask_pars_fragment:tv,skinbase_vertex:iv,skinning_pars_vertex:nv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:av,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:hv,transmission_pars_fragment:uv,uv_pars_fragment:dv,uv_pars_vertex:fv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:xv,backgroundCube_vert:bv,backgroundCube_frag:vv,cube_vert:yv,cube_frag:_v,depth_vert:Mv,depth_frag:Sv,distance_vert:wv,distance_frag:Ev,equirect_vert:Tv,equirect_frag:Av,linedashed_vert:Rv,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Lv,meshlambert_vert:Iv,meshlambert_frag:Dv,meshmatcap_vert:Fv,meshmatcap_frag:Nv,meshnormal_vert:kv,meshnormal_frag:Uv,meshphong_vert:Ov,meshphong_frag:zv,meshphysical_vert:Bv,meshphysical_frag:Hv,meshtoon_vert:Gv,meshtoon_frag:Vv,points_vert:Wv,points_frag:jv,shadow_vert:qv,shadow_frag:Xv,sprite_vert:$v,sprite_frag:Kv},Ae={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Nn={basic:{uniforms:vi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:vi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:vi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:vi([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:vi([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:vi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:vi([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:vi([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:vi([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:vi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:vi([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:vi([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:vi([Ae.lights,Ae.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Nn.physical={uniforms:vi([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var vc={r:0,b:0,g:0},Yv=new Pe,gm=new Ye;gm.set(-1,0,0,0,1,0,0,0,1);function Jv(r,e,t,i,n,s){let a=new He(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=b.backgroundBlurriness>0;y=e.get(y,_)}return y}function p(b){let y=!1,_=f(b);_===null?g(a,o):_&&_.isColor&&(g(_,1),y=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(b,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new Be(new pn(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:Qs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=st.getTransfer(_.colorSpace)!==yt,(h!==_||u!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Be(new mn(2,2),new mt({name:"BackgroundMaterial",uniforms:Qs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,y){b.getRGB(vc,Wu(r)),t.buffers.color.setClear(vc.r,vc.g,vc.b,y,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function Zv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(D,N,O,I,H){let G=!1,B=u(D,I,O,N);s!==B&&(s=B,c(s.object)),G=f(D,I,O,H),G&&p(D,I,O,H),H!==null&&e.update(H,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(D,N,O,I),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,N,O,I){let H=I.wireframe===!0,G=i[N.id];G===void 0&&(G={},i[N.id]=G);let B=D.isInstancedMesh===!0?D.id:0,Z=G[B];Z===void 0&&(Z={},G[B]=Z);let X=Z[O.id];X===void 0&&(X={},Z[O.id]=X);let Y=X[H];return Y===void 0&&(Y=d(l()),X[H]=Y),Y}function d(D){let N=[],O=[],I=[];for(let H=0;H<t;H++)N[H]=0,O[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,N,O,I){let H=s.attributes,G=N.attributes,B=0,Z=O.getAttributes();for(let X in Z)if(Z[X].location>=0){let te=H[X],Re=G[X];if(Re===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Re=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Re=D.instanceColor)),te===void 0||te.attribute!==Re||Re&&te.data!==Re.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function p(D,N,O,I){let H={},G=N.attributes,B=0,Z=O.getAttributes();for(let X in Z)if(Z[X].location>=0){let te=G[X];te===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let Re={};Re.attribute=te,te&&te.data&&(Re.data=te.data),H[X]=Re,B++}s.attributes=H,s.attributesNum=B,s.index=I}function x(){let D=s.newAttributes;for(let N=0,O=D.length;N<O;N++)D[N]=0}function g(D){m(D,0)}function m(D,N){let O=s.newAttributes,I=s.enabledAttributes,H=s.attributeDivisors;O[D]=1,I[D]===0&&(r.enableVertexAttribArray(D),I[D]=1),H[D]!==N&&(r.vertexAttribDivisor(D,N),H[D]=N)}function b(){let D=s.newAttributes,N=s.enabledAttributes;for(let O=0,I=N.length;O<I;O++)N[O]!==D[O]&&(r.disableVertexAttribArray(O),N[O]=0)}function y(D,N,O,I,H,G,B){B===!0?r.vertexAttribIPointer(D,N,O,H,G):r.vertexAttribPointer(D,N,O,I,H,G)}function _(D,N,O,I){x();let H=I.attributes,G=O.getAttributes(),B=N.defaultAttributeValues;for(let Z in G){let X=G[Z];if(X.location>=0){let Y=H[Z];if(Y===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let te=Y.normalized,Re=Y.itemSize,ae=e.get(Y);if(ae===void 0)continue;let j=ae.buffer,ie=ae.type,fe=ae.bytesPerElement,Ne=ie===r.INT||ie===r.UNSIGNED_INT||Y.gpuType===Fl;if(Y.isInterleavedBufferAttribute){let ue=Y.data,Ve=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,It=Y.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Te=0;Te<X.locationSize;Te++)m(X.location+Te,ue.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Te=0;Te<X.locationSize;Te++)g(X.location+Te);r.bindBuffer(r.ARRAY_BUFFER,j);for(let Te=0;Te<X.locationSize;Te++)y(X.location+Te,Re/X.locationSize,ie,te,Ve*fe,(It+Re/X.locationSize*Te)*fe,Ne)}else{if(Y.isInstancedBufferAttribute){for(let ue=0;ue<X.locationSize;ue++)m(X.location+ue,Y.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ue=0;ue<X.locationSize;ue++)g(X.location+ue);r.bindBuffer(r.ARRAY_BUFFER,j);for(let ue=0;ue<X.locationSize;ue++)y(X.location+ue,Re/X.locationSize,ie,te,Re*fe,Re/X.locationSize*ue*fe,Ne)}}else if(B!==void 0){let te=B[Z];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(X.location,te);break;case 3:r.vertexAttrib3fv(X.location,te);break;case 4:r.vertexAttrib4fv(X.location,te);break;default:r.vertexAttrib1fv(X.location,te)}}}}b()}function S(){C();for(let D in i){let N=i[D];for(let O in N){let I=N[O];for(let H in I){let G=I[H];for(let B in G)h(G[B].object),delete G[B];delete I[H]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let O in N){let I=N[O];for(let H in I){let G=I[H];for(let B in G)h(G[B].object),delete G[B];delete I[H]}}delete i[D.id]}function v(D){for(let N in i){let O=i[N];for(let I in O){let H=O[I];if(H[D.id]===void 0)continue;let G=H[D.id];for(let B in G)h(G[B].object),delete G[B];delete H[D.id]}}}function w(D){for(let N in i){let O=i[N],I=D.isInstancedMesh===!0?D.id:0,H=O[I];if(H!==void 0){for(let G in H){let B=H[G];for(let Z in B)h(B[Z].object),delete B[Z];delete H[G]}delete O[I],Object.keys(O).length===0&&delete i[N]}}}function C(){E(),a=!0,s!==n&&(s=n,c(s.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Qv(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ey(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Xt&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Lt&&v!==ui&&!w&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:M}}function ty(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Si,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!n||p===null||p.length===0||s&&!g)s?h(null):c();else{let b=s?0:i,y=b*4,_=m.clippingState||null;l.value=_,_=h(p,d,y,f);for(let S=0;S!==y;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var er=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new La(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new pn(5,5,5),s=new mt({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:qs});s.uniforms.tEquirect.value=t;let a=new Be(n,s),o=t.minFilter;return t.minFilter===St&&(t.minFilter=lt),new Ms(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},$p=256,iy=3,ny=20,xm=256,bm=16,sy=3,ry=new P,ay=new He,_c=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new Be(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=ry}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ay));let g=new Ms(i,n,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($p,Bu(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===Br?this._setSize(e.image.length===0?$p:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kp(e,!1,!1),i=Math.log2(e)-iy;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ys||e.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oy(),this._integrationMaterial=ly());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/bm);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-sy)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(xm*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cy());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function Kp(r,e,t){return new er(r,{minFilter:St,generateMipmaps:e,type:Wi,colorSpace:wi,depthBuffer:t})}function ho(r,e,t){return new mt({name:r,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:ei,blending:qs,depthTest:!1,depthWrite:!1})}function oy(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`)}function ly(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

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
	`)}function cy(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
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
	`)}function Yp(){return ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jp(){return ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hy(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ll||f===Il)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new er(p.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ll||f===Il,x=f===Ys||f===Br;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new _c(r)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new _c(r)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ll?d.mapping=Ys:f===Il&&(d.mapping=Br),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function uy(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Is("WebGLRenderer: "+i+" extension not supported."),n}}}function dy(r,e,t,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],r.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?Ta:Ea,_=new y(Math.ceil(b/3)*6,1),S=_.array;if(x!==null){let v=x.array;m=x.version;for(let w=0,C=0;w<b;w+=3){let E=v[w+0],D=v[w+1],N=v[w+2];S[C++]=E,S[C++]=D,S[C++]=D,S[C++]=N,S[C++]=N,S[C++]=E}}else{m=g.version;for(let v=0,w=0;v<b;v+=3){let C=v+0,E=v+1,D=v+2;S[w++]=C,S[w++]=E,S[w++]=E,S[w++]=D,S[w++]=D,S[w++]=C}}_.version=m;let M=s.get(p);M&&e.remove(M),s.set(p,_)}function d(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function fy(r,e,t){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(i,d,s,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function py(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function my(r,e,t){let i=new WeakMap,n=new We;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*S*4*u),v=new Us(M,_,S,u);v.type=ui,v.needsUpdate=!0;let w=y*4;for(let E=0;E<u;E++){let D=g[E],N=m[E],O=b[E],I=_*S*4*E;for(let H=0;H<D.count;H++){let G=H*w;f===!0&&(n.fromBufferAttribute(D,H),M[I+G+0]=n.x,M[I+G+1]=n.y,M[I+G+2]=n.z,M[I+G+3]=0),p===!0&&(n.fromBufferAttribute(N,H),M[I+G+4]=n.x,M[I+G+5]=n.y,M[I+G+6]=n.z,M[I+G+7]=0),x===!0&&(n.fromBufferAttribute(O,H),M[I+G+8]=n.x,M[I+G+9]=n.y,M[I+G+10]=n.z,M[I+G+11]=O.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new be(_,S)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function gy(r,e,t,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var xy={[yu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function by(r,e,t,i,n,s){let a=new Ei(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let u=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Be(h,u),f=new tn(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,y=[],_=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let v=0;v<y.length;v++){let w=y[v];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;let M=a.width,v=a.height;y.length>0&&o===null&&(o=new Ei(M,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new Ei(M,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&y.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Qn(M,v),s===!0&&(c.format=os,c.type=Zs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<y.length;C++){let E=y[C];E.setSize&&E.setSize(M,v),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===rn&&y.length===0)return!1;if(b=M,M!==null){let v=M.width,w=M.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return _===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=rn,!0},this.hasRenderPass=function(){return _},this.end=function(S,M){S.toneMapping=m,g=!0;let v=a,w=o;for(let C=0;C<y.length;C++){let E=y[C];E.enabled!==!1&&(E.render(S,w,v,M),E.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},st.getTransfer(p)===yt&&(u.defines.SRGB_TRANSFER="");let C=xy[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(b),S.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var vm=new _t,ym=new Qn(1,1),_m=new Ia(1),Mm=new Us,Sm=new ml,wm=new La,Zp=[],Qp=[],em=new Float32Array(16),tm=new Float32Array(9),im=new Float32Array(4);function qr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Zp[n];if(s===void 0&&(s=new Float32Array(n),Zp[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ti(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ii(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Sc(r,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function vy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function yy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;r.uniform2fv(this.addr,e),ii(t,e)}}function _y(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ti(t,e))return;r.uniform3fv(this.addr,e),ii(t,e)}}function My(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;r.uniform4fv(this.addr,e),ii(t,e)}}function Sy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;im.set(i),r.uniformMatrix2fv(this.addr,!1,im),ii(t,i)}}function wy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;tm.set(i),r.uniformMatrix3fv(this.addr,!1,tm),ii(t,i)}}function Ey(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ii(t,e)}else{if(ti(t,i))return;em.set(i),r.uniformMatrix4fv(this.addr,!1,em),ii(t,i)}}function Ty(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ay(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;r.uniform2iv(this.addr,e),ii(t,e)}}function Ry(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;r.uniform3iv(this.addr,e),ii(t,e)}}function Cy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;r.uniform4iv(this.addr,e),ii(t,e)}}function Py(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ly(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;r.uniform2uiv(this.addr,e),ii(t,e)}}function Iy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;r.uniform3uiv(this.addr,e),ii(t,e)}}function Dy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;r.uniform4uiv(this.addr,e),ii(t,e)}}function wc(r){return r.version===0&&(r.compareFunction=ku,r.needsUpdate=!0),r}function Fy(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=wc(ym):s=vm,t.setTexture2D(e||s,n)}function Ny(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Sm,n)}function ky(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=wc(_m):s=wm,t.setTextureCube(e||s,n)}function Uy(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Mm,n)}function Oy(r){switch(r){case 5126:return vy;case 35664:return yy;case 35665:return _y;case 35666:return My;case 35674:return Sy;case 35675:return wy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Ly;case 36295:return Iy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Uy}}function zy(r,e){r.uniform1fv(this.addr,e)}function By(r,e){let t=qr(e,this.size,2);r.uniform2fv(this.addr,t)}function Hy(r,e){let t=qr(e,this.size,3);r.uniform3fv(this.addr,t)}function Gy(r,e){let t=qr(e,this.size,4);r.uniform4fv(this.addr,t)}function Vy(r,e){let t=qr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Wy(r,e){let t=qr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function jy(r,e){let t=qr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qy(r,e){r.uniform1iv(this.addr,e)}function Xy(r,e){r.uniform2iv(this.addr,e)}function $y(r,e){r.uniform3iv(this.addr,e)}function Ky(r,e){r.uniform4iv(this.addr,e)}function Yy(r,e){r.uniform1uiv(this.addr,e)}function Jy(r,e){r.uniform2uiv(this.addr,e)}function Zy(r,e){r.uniform3uiv(this.addr,e)}function Qy(r,e){r.uniform4uiv(this.addr,e)}function e_(r,e,t){let i=this.cache,n=e.length,s=Sc(t,n);ti(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=wc(ym):a=vm;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function t_(r,e,t){let i=this.cache,n=e.length,s=Sc(t,n);ti(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Sm,s[a])}function i_(r,e,t){let i=this.cache,n=e.length,s=Sc(t,n);ti(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=wc(_m):a=wm;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function n_(r,e,t){let i=this.cache,n=e.length,s=Sc(t,n);ti(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Mm,s[a])}function s_(r){switch(r){case 5126:return zy;case 35664:return By;case 35665:return Hy;case 35666:return Gy;case 35674:return Vy;case 35675:return Wy;case 35676:return jy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return $y;case 35669:case 35673:return Ky;case 5125:return Yy;case 36294:return Jy;case 36295:return Zy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return n_}}var Yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s_(t.type)}},Zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},$u=/(\w+)(\])?(\[|\.)?/g;function nm(r,e){r.seq.push(e),r.map[e.id]=e}function r_(r,e,t){let i=r.name,n=i.length;for($u.lastIndex=0;;){let s=$u.exec(i),a=$u.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){nm(t,c===void 0?new Yu(o,r,e):new Ju(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Zu(o),nm(t,u)),t=u}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);r_(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function sm(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var a_=37297,o_=0;function l_(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var rm=new Ye;function c_(r){st._getMatrix(rm,st.workingColorSpace,r);let e=`mat3( ${rm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case Sa:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function am(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+l_(r.getShaderSource(e),o)}else return s}function h_(r,e){let t=c_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u_={[yu]:"Linear",[_u]:"Reinhard",[Mu]:"Cineon",[eo]:"ACESFilmic",[wu]:"AgX",[Eu]:"Neutral",[Su]:"Custom"};function d_(r,e){let t=u_[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new P;function f_(){st.getLuminanceCoefficients(yc);let r=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function m_(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g_(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function co(r){return r!==""}function om(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(r){return r.replace(x_,b_)}function b_(r,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qu(t)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(r){return r.replace(v_,y_)}function y_(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function hm(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var __={[Za]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function M_(r){return __[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S_={[Br]:"ENVMAP_MODE_REFRACTION"};function w_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E_={[vu]:"ENVMAP_BLENDING_MULTIPLY",[wp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function T_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":E_[r.combine]||"ENVMAP_BLENDING_NONE"}function A_(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=M_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=w_(t),u=T_(t),d=p_(t),f=m_(s),p=n.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(co).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(co).join(`
`),g.length>0&&(g+=`
`)):(x=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),g=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rn?"#define TONE_MAPPING":"",t.toneMapping!==rn?it.tonemapping_pars_fragment:"",t.toneMapping!==rn?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,h_("linearToOutputTexel",t.outputColorSpace),f_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=Qu(a),a=om(a,t),a=lm(a,t),o=Qu(o),o=om(o,t),o=lm(o,t),a=cm(a),o=cm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,y=m+g+o,_=sm(n,n.VERTEX_SHADER,b),S=sm(n,n.FRAGMENT_SHADER,y);n.attachShader(p,_),n.attachShader(p,S),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(E){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(_)||"",O=n.getShaderInfoLog(S)||"",I=D.trim(),H=N.trim(),G=O.trim(),B=!0,Z=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,_,S);else{let X=am(n,_,"vertex"),Y=am(n,S,"fragment");qe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+X+`
`+Y)}else I!==""?Ue("WebGLProgram: Program Info Log:",I):(H===""||G==="")&&(Z=!1);Z&&(E.diagnostics={runnable:B,programLog:I,vertexShader:{log:H,prefix:x},fragmentShader:{log:G,prefix:g}})}n.deleteShader(_),n.deleteShader(S),v=new jr(n,p),w=g_(n,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,a_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var R_=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=R_++,this.code=e,this.usedTimes=0}};function C_(r){return r===an||r===ro||r===ao}function P_(r,e,t,i,n,s){let a=new Lr,o=new ed,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,C,E,D,N){let O=E.fog,I=D.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||H,G),Z=d[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=Y!==void 0?Y.length:0,Re=0;I.morphAttributes.position!==void 0&&(Re=1),I.morphAttributes.normal!==void 0&&(Re=2),I.morphAttributes.color!==void 0&&(Re=3);let ae,j,ie,fe;if(Z){let Se=Nn[Z];ae=Se.vertexShader,j=Se.fragmentShader}else{ae=v.vertexShader,j=v.fragmentShader;let Se=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,Se,ft),ie=Se.id,fe=ft.id}let Ne=r.getRenderTarget(),ue=r.state.buffers.depth.getReversed(),Ve=D.isInstancedMesh===!0,It=D.isBatchedMesh===!0,Te=!!v.map,at=!!v.matcap,Ze=!!B,$e=Ze&&B.isPMREMTexture===!0,Et=!!v.aoMap,Bt=!!v.lightMap,di=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,Ci=!!v.displacementMap,ve=!!v.emissiveMap,Pi=!!v.metalnessMap,Li=!!v.roughnessMap,hi=v.anisotropy>0,z=v.clearcoat>0,fi=v.diffuseRoughness>0,Dt=v.dispersion>0,gt=v.retroreflectivity>0,Me=v.iridescence>0,Ft=v.sheen>0,ke=v.transmission>0,Ce=hi&&!!v.anisotropyMap,L=z&&!!v.clearcoatMap,T=z&&!!v.clearcoatNormalMap,V=z&&!!v.clearcoatRoughnessMap,le=fi&&!!v.diffuseRoughnessMap,ne=Me&&!!v.iridescenceMap,ce=Me&&!!v.iridescenceThicknessMap,me=Ft&&!!v.sheenColorMap,Q=Ft&&!!v.sheenRoughnessMap,se=!!v.specularMap,ye=!!v.specularColorMap,F=!!v.specularIntensityMap,ee=ke&&!!v.transmissionMap,J=ke&&!!v.thicknessMap,de=!!v.gradientMap,re=!!v.alphaMap,_e=v.alphaTest>0,Le=!!v.alphaHash,et=!!v.extensions,he=rn;v.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(he=r.toneMapping);let Oe=$e?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ze={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:ae,fragmentShader:j,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:It,batchingColor:It&&D._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&D.instanceColor!==null,instancingMorph:Ve&&D.morphTexture!==null,outputColorSpace:Ne===null?r.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:at,envMap:Ze,envMapMode:Ze&&B.mapping,envMapPMREM:$e,envMapMaxLod:$e?Oe.length-1:null,envMapSize:$e?Oe[0].width:null,aoMap:Et,lightMap:Bt,bumpMap:di,normalMap:Tt,displacementMap:Ci,emissiveMap:ve,normalMapObjectSpace:Tt&&v.normalMapType===Cp,normalMapTangentSpace:Tt&&v.normalMapType===gc,packedNormalMap:Tt&&v.normalMapType===gc&&C_(v.normalMap.format),metalnessMap:Pi,roughnessMap:Li,anisotropy:hi,anisotropyMap:Ce,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:fi,diffuseRoughnessMap:le,dispersion:Dt,retroreflection:gt,iridescence:Me,iridescenceMap:ne,iridescenceThicknessMap:ce,sheen:Ft,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:se,specularColorMap:ye,specularIntensityMap:F,transmission:ke,transmissionMap:ee,thicknessMap:J,gradientMap:de,opaque:v.transparent===!1&&v.blending===zr&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:_e,alphaHash:Le,combine:v.combine,mapUv:Te&&f(v.map.channel),aoMapUv:Et&&f(v.aoMap.channel),lightMapUv:Bt&&f(v.lightMap.channel),bumpMapUv:di&&f(v.bumpMap.channel),normalMapUv:Tt&&f(v.normalMap.channel),displacementMapUv:Ci&&f(v.displacementMap.channel),emissiveMapUv:ve&&f(v.emissiveMap.channel),metalnessMapUv:Pi&&f(v.metalnessMap.channel),roughnessMapUv:Li&&f(v.roughnessMap.channel),anisotropyMapUv:Ce&&f(v.anisotropyMap.channel),clearcoatMapUv:L&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:se&&f(v.specularMap.channel),specularColorMapUv:ye&&f(v.specularColorMap.channel),specularIntensityMapUv:F&&f(v.specularIntensityMap.channel),transmissionMapUv:ee&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:re&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Tt||hi),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Te||re),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:he,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:ve&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pt,flipSided:v.side===ei,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:et&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&v.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(w,v),m(w,v),w.push(r.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let w=d[v.type],C;if(w){let E=Nn[w];C=Wr.clone(E.uniforms)}else C=v.uniforms;return C}function y(v,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new A_(r,w,v,n),c.push(C),h.set(w,C)),C}function _(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:M}}function L_(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function I_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function um(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dm(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=r[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},r[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let y=o(d,f,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):t.push(y)}function c(d,f,p,x,g,m){let b=o(d,f,p,x,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?n.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||I_),i.length>1&&i.sort(f||um),n.length>1&&n.sort(f||um)}function u(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function D_(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new dm,r.set(i,[a])):n>=s.length?(a=new dm,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function F_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new He};break;case"SpotLight":t={position:new P,direction:new P,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function N_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var k_=0;function U_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function O_(r){let e=new F_,t=N_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let n=new P,s=new Pe,a=new Pe;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,y=0,_=0,S=0,M=0,v=0,w=0,C=0,E=0;c.sort(U_);for(let N=0,O=c.length;N<O;N++){let I=c[N],H=I.color,G=I.intensity,B=I.distance,Z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===an?Z=I.shadow.map.texture:Z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*G,u+=H.g*G,d+=H.b*G;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],G);E++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=Z;let Re=Y.getViewportCount();for(let ae=0;ae<Re;ae++)i.sunShadowMatrix[x+ae]=Y.getMatrix(ae),i.sunShadowCascade[x+ae]=Y._cascadeData[ae];x+=Re,p++}i.sun[f]=X,f++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=I.shadow.matrix,S++}i.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(H).multiplyScalar(G),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[b]=X;let Y=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Y.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[b]=Y.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.spotShadow[b]=te,i.spotShadowMap[b]=Z,v++}b++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(H).multiplyScalar(G),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=X,y++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=I.shadow.matrix,M++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(G),X.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[_]=X,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==y||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==w||D.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=y,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=E,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=b,D.rectAreaLength=y,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=w,D.numLightProbes=E,i.version=k_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let _=c[b];if(_.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),d++}else if(_.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function fm(r){let e=new O_(r),t=[],i=[],n=[];function s(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function z_(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new fm(r),e.set(n,[o])):s>=a.length?(o=new fm(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,G_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],V_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],pm=new Pe,lo=new P,Ku=new P;function W_(r,e,t){let i=new Fi,n=new be,s=new be,a=new We,o=new Nr,l=new _l,c={},h=t.maxTextureSize,u={[Ln]:ei,[ei]:Ln,[Pt]:Pt},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:B_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let m=this.type;this.render=function(M,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===lp&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Za);let C=r.getRenderTarget(),E=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),N=r.state;N.setBlending(qs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=M.length;I<H;I++){let G=M[I],B=G.shadow;if(B===void 0){Ue("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let Z=B.getFrameExtents();n.multiply(Z),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Z.x),n.x=s.x*Z.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Z.y),n.y=s.y*Z.y,B.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Or){if(G.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ei(n.x,n.y,{format:an,type:Wi,minFilter:lt,magFilter:lt,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new Qn(n.x,n.y,ui),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=Kn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ut,B.map.depthTexture.magFilter=Ut}else G.isPointLight?(B.map=new er(n.x),B.map.depthTexture=new Ia(n.x,xn)):(B.map=new Ei(n.x,n.y),B.map.depthTexture=new Qn(n.x,n.y,xn)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=Kn,this.type===Za?(B.map.depthTexture.compareFunction=X?Nu:Fu,B.map.depthTexture.minFilter=lt,B.map.depthTexture.magFilter=lt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ut,B.map.depthTexture.magFilter=Ut);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,w);let te=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Re=0;Re<Y;Re++){let ae=B.getCamera(Re);if(G.isPointLight){let j=B.camera,ie=B.matrix,fe=G.distance||j.far;fe!==j.far&&(j.far=fe,j.updateProjectionMatrix()),lo.setFromMatrixPosition(G.matrixWorld),j.position.copy(lo),Ku.copy(j.position),Ku.add(G_[Re]),j.up.copy(V_[Re]),j.lookAt(Ku),j.updateMatrixWorld(),ie.makeTranslation(-lo.x,-lo.y,-lo.z),pm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(pm,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,Re),r.clear();else{Re===0&&(r.setRenderTarget(B.map),r.clear());let j=B.getViewport(Re);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),N.viewport(a)}i=B.getFrustum(Re),_(v,w,ae,G,te,this.type)}B.isPointLightShadow!==!0&&this.type===Or&&b(B,w),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(C,E,D)};function b(M,v){let w=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ei(n.x,n.y,{format:an,type:Wi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(v,null,w,f,x,null)}function y(M,v,w,C){let E=null,D=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)E=D;else if(E=w.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=E.uuid,O=v.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let H=I[O];H===void 0&&(H=E.clone(),I[O]=H,v.addEventListener("dispose",S)),E=H}if(E.visible=v.visible,E.wireframe=v.wireframe,C===Or?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:u[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=r.properties.get(E);N.light=w}return E}function _(M,v,w,C,E,D){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Or)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let I=e.update(M),H=M.material;if(Array.isArray(H)){let G=I.groups;for(let B=0,Z=G.length;B<Z;B++){let X=G[B],Y=H[X.materialIndex];if(Y&&Y.visible){let te=y(M,Y,C,D);M.onBeforeShadow(r,M,v,w,I,te,X),r.renderBufferDirect(w,null,I,te,M,X),M.onAfterShadow(r,M,v,w,I,te,X)}}}else if(H.visible){let G=y(M,H,C,D);M.onBeforeShadow(r,M,v,w,I,G,null),r.renderBufferDirect(w,null,I,G,M,null),M.onAfterShadow(r,M,v,w,I,G,null)}}let O=M.children;for(let I=0,H=O.length;I<H;I++)_(O[I],v,w,C,E,D)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function j_(r,e){function t(){let F=!1,ee=new We,J=null,de=new We(0,0,0,0);return{setMask:function(re){J!==re&&!F&&(r.colorMask(re,re,re,re),J=re)},setLocked:function(re){F=re},setClear:function(re,_e,Le,et,he){he===!0&&(re*=et,_e*=et,Le*=et),ee.set(re,_e,Le,et),de.equals(ee)===!1&&(r.clearColor(re,_e,Le,et),de.copy(ee))},reset:function(){F=!1,J=null,de.set(-1,0,0,0)}}}function i(){let F=!1,ee=!1,J=null,de=null,re=null;return{setReversed:function(_e){if(ee!==_e){let Le=e.get("EXT_clip_control");_e?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ee=_e;let et=re;re=null,this.setClear(et)}},getReversed:function(){return ee},setTest:function(_e){_e?ue(r.DEPTH_TEST):Ve(r.DEPTH_TEST)},setMask:function(_e){J!==_e&&!F&&(r.depthMask(_e),J=_e)},setFunc:function(_e){if(ee&&(_e=zp[_e]),de!==_e){switch(_e){case al:r.depthFunc(r.NEVER);break;case ol:r.depthFunc(r.ALWAYS);break;case ll:r.depthFunc(r.LESS);break;case Ar:r.depthFunc(r.LEQUAL);break;case cl:r.depthFunc(r.EQUAL);break;case hl:r.depthFunc(r.GEQUAL);break;case ul:r.depthFunc(r.GREATER);break;case dl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=_e}},setLocked:function(_e){F=_e},setClear:function(_e){re!==_e&&(re=_e,ee&&(_e=1-_e),r.clearDepth(_e))},reset:function(){F=!1,J=null,de=null,re=null,ee=!1}}}function n(){let F=!1,ee=null,J=null,de=null,re=null,_e=null,Le=null,et=null,he=null;return{setTest:function(Oe){F||(Oe?ue(r.STENCIL_TEST):Ve(r.STENCIL_TEST))},setMask:function(Oe){ee!==Oe&&!F&&(r.stencilMask(Oe),ee=Oe)},setFunc:function(Oe,ze,Se){(J!==Oe||de!==ze||re!==Se)&&(r.stencilFunc(Oe,ze,Se),J=Oe,de=ze,re=Se)},setOp:function(Oe,ze,Se){(_e!==Oe||Le!==ze||et!==Se)&&(r.stencilOp(Oe,ze,Se),_e=Oe,Le=ze,et=Se)},setLocked:function(Oe){F=Oe},setClear:function(Oe){he!==Oe&&(r.clearStencil(Oe),he=Oe)},reset:function(){F=!1,ee=null,J=null,de=null,re=null,_e=null,Le=null,et=null,he=null}}}let s=new t,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,S=null,M=null,v=null,w=new He(0,0,0),C=0,E=!1,D=null,N=null,O=null,I=null,H=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Z>=2);let Y=null,te={},Re=r.getParameter(r.SCISSOR_BOX),ae=r.getParameter(r.VIEWPORT),j=new We().fromArray(Re),ie=new We().fromArray(ae);function fe(F,ee,J,de){let re=new Uint8Array(4),_e=r.createTexture();r.bindTexture(F,_e),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Le=0;Le<J;Le++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,re):r.texImage2D(ee+Le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,re);return _e}let Ne={};Ne[r.TEXTURE_2D]=fe(r.TEXTURE_2D,r.TEXTURE_2D,1),Ne[r.TEXTURE_CUBE_MAP]=fe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[r.TEXTURE_2D_ARRAY]=fe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ne[r.TEXTURE_3D]=fe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(r.DEPTH_TEST),a.setFunc(Ar),di(!1),Tt(pu),ue(r.CULL_FACE),Et(qs);function ue(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Ve(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function It(F,ee){return d[F]!==ee?(r.bindFramebuffer(F,ee),d[F]=ee,F===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ee),F===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function Te(F,ee){let J=p,de=!1;if(F){J=f.get(ee),J===void 0&&(J=[],f.set(ee,J));let re=F.textures;if(J.length!==re.length||J[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,Le=re.length;_e<Le;_e++)J[_e]=r.COLOR_ATTACHMENT0+_e;J.length=re.length,de=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,de=!0);de&&r.drawBuffers(J)}function at(F){return x!==F?(r.useProgram(F),x=F,!0):!1}let Ze={[$s]:r.FUNC_ADD,[cp]:r.FUNC_SUBTRACT,[hp]:r.FUNC_REVERSE_SUBTRACT};Ze[up]=r.MIN,Ze[Qa]=r.MAX;let $e={[dp]:r.ZERO,[Ks]:r.ONE,[fp]:r.SRC_COLOR,[xu]:r.SRC_ALPHA,[vp]:r.SRC_ALPHA_SATURATE,[xp]:r.DST_COLOR,[mp]:r.DST_ALPHA,[pp]:r.ONE_MINUS_SRC_COLOR,[bu]:r.ONE_MINUS_SRC_ALPHA,[bp]:r.ONE_MINUS_DST_COLOR,[gp]:r.ONE_MINUS_DST_ALPHA,[yp]:r.CONSTANT_COLOR,[_p]:r.ONE_MINUS_CONSTANT_COLOR,[Mp]:r.CONSTANT_ALPHA,[Sp]:r.ONE_MINUS_CONSTANT_ALPHA};function Et(F,ee,J,de,re,_e,Le,et,he,Oe){if(F===qs){g===!0&&(Ve(r.BLEND),g=!1);return}if(g===!1&&(ue(r.BLEND),g=!0),F!==Pl){if(F!==m||Oe!==E){if((b!==$s||S!==$s)&&(r.blendEquation(r.FUNC_ADD),b=$s,S=$s),Oe)switch(F){case zr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xs:r.blendFunc(r.ONE,r.ONE);break;case mu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qe("WebGLState: Invalid blending: ",F);break}else switch(F){case zr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case mu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",F);break}y=null,_=null,M=null,v=null,w.set(0,0,0),C=0,m=F,E=Oe}return}re=re||ee,_e=_e||J,Le=Le||de,(ee!==b||re!==S)&&(r.blendEquationSeparate(Ze[ee],Ze[re]),b=ee,S=re),(J!==y||de!==_||_e!==M||Le!==v)&&(r.blendFuncSeparate($e[J],$e[de],$e[_e],$e[Le]),y=J,_=de,M=_e,v=Le),(et.equals(w)===!1||he!==C)&&(r.blendColor(et.r,et.g,et.b,he),w.copy(et),C=he),m=F,E=!1}function Bt(F,ee){F.side===Pt?Ve(r.CULL_FACE):ue(r.CULL_FACE);let J=F.side===ei;ee&&(J=!J),di(J),F.blending===zr&&F.transparent===!1?Et(qs):Et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let de=F.stencilWrite;o.setTest(de),de&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ve(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(r.SAMPLE_ALPHA_TO_COVERAGE):Ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function di(F){D!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),D=F)}function Tt(F){F!==ap?(ue(r.CULL_FACE),F!==N&&(F===pu?r.cullFace(r.BACK):F===op?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ve(r.CULL_FACE),N=F}function Ci(F){F!==O&&(B&&r.lineWidth(F),O=F)}function ve(F,ee,J){F?(ue(r.POLYGON_OFFSET_FILL),(I!==ee||H!==J)&&(I=ee,H=J,a.getReversed()&&(ee=-ee,J=-J),r.polygonOffset(ee,J))):Ve(r.POLYGON_OFFSET_FILL)}function Pi(F){F?ue(r.SCISSOR_TEST):Ve(r.SCISSOR_TEST)}function Li(F){F===void 0&&(F=r.TEXTURE0+G-1),Y!==F&&(r.activeTexture(F),Y=F)}function hi(F,ee,J){J===void 0&&(Y===null?J=r.TEXTURE0+G-1:J=Y);let de=te[J];de===void 0&&(de={type:void 0,texture:void 0},te[J]=de),(de.type!==F||de.texture!==ee)&&(Y!==J&&(r.activeTexture(J),Y=J),r.bindTexture(F,ee||Ne[F]),de.type=F,de.texture=ee)}function z(){let F=te[Y];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function fi(){try{r.compressedTexImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function Dt(){try{r.compressedTexImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function gt(){try{r.texSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function Me(){try{r.texSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function Ft(){try{r.compressedTexSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function ke(){try{r.compressedTexSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function Ce(){try{r.texStorage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function L(){try{r.texStorage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function T(){try{r.texImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function V(){try{r.texImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function le(F){return u[F]!==void 0?u[F]:r.getParameter(F)}function ne(F,ee){u[F]!==ee&&(r.pixelStorei(F,ee),u[F]=ee)}function ce(F){j.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function me(F){ie.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),ie.copy(F))}function Q(F,ee){let J=c.get(ee);J===void 0&&(J=new WeakMap,c.set(ee,J));let de=J.get(F);de===void 0&&(de=r.getUniformBlockIndex(ee,F.name),r.uniformBlockBinding(ee,de,de),J.set(F,de))}function se(F,ee,J){let re=c.get(ee).get(F);l[re]!==J&&(r.bindBufferBase(r.UNIFORM_BUFFER,re,J),l[re]=J)}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,te={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,S=null,M=null,v=null,w=new He(0,0,0),C=0,E=!1,D=null,N=null,O=null,I=null,H=null,j.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:Ve,bindFramebuffer:It,drawBuffers:Te,useProgram:at,setBlending:Et,setMaterial:Bt,setFlipSided:di,setCullFace:Tt,setLineWidth:Ci,setPolygonOffset:ve,setScissorTest:Pi,activeTexture:Li,bindTexture:hi,unbindTexture:z,compressedTexImage2D:fi,compressedTexImage3D:Dt,texImage2D:T,texImage3D:V,pixelStorei:ne,getParameter:le,updateUBOMapping:Q,uniformBlockBinding:se,texStorage2D:Ce,texStorage3D:L,texSubImage2D:gt,texSubImage3D:Me,compressedTexSubImage2D:Ft,compressedTexSubImage3D:ke,scissor:ce,viewport:me,reset:ye}}function q_(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return g?new OffscreenCanvas(L,T):Cr("canvas")}function b(L,T,V){let le=1,ne=Ce(L);if((ne.width>V||ne.height>V)&&(le=V/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ce=Math.floor(le*ne.width),me=Math.floor(le*ne.height);d===void 0&&(d=m(ce,me));let Q=T?m(ce,me):d;return Q.width=ce,Q.height=me,Q.getContext("2d").drawImage(L,0,0,ce,me),Ue("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ce+"x"+me+")."),Q}else return"data"in L&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function y(L){return L.generateMipmaps}function _(L){r.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(L,T,V,le,ne,ce=!1){if(L!==null){if(r[L]!==void 0)return r[L];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me;le&&(me=e.get("EXT_texture_norm16"),me||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===r.RED&&(V===r.FLOAT&&(Q=r.R32F),V===r.HALF_FLOAT&&(Q=r.R16F),V===r.UNSIGNED_BYTE&&(Q=r.R8),V===r.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),V===r.SHORT&&me&&(Q=me.R16_SNORM_EXT)),T===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.R8UI),V===r.UNSIGNED_SHORT&&(Q=r.R16UI),V===r.UNSIGNED_INT&&(Q=r.R32UI),V===r.BYTE&&(Q=r.R8I),V===r.SHORT&&(Q=r.R16I),V===r.INT&&(Q=r.R32I)),T===r.RG&&(V===r.FLOAT&&(Q=r.RG32F),V===r.HALF_FLOAT&&(Q=r.RG16F),V===r.UNSIGNED_BYTE&&(Q=r.RG8),V===r.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),V===r.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RG8UI),V===r.UNSIGNED_SHORT&&(Q=r.RG16UI),V===r.UNSIGNED_INT&&(Q=r.RG32UI),V===r.BYTE&&(Q=r.RG8I),V===r.SHORT&&(Q=r.RG16I),V===r.INT&&(Q=r.RG32I)),T===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),V===r.UNSIGNED_INT&&(Q=r.RGB32UI),V===r.BYTE&&(Q=r.RGB8I),V===r.SHORT&&(Q=r.RGB16I),V===r.INT&&(Q=r.RGB32I)),T===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),V===r.UNSIGNED_INT&&(Q=r.RGBA32UI),V===r.BYTE&&(Q=r.RGBA8I),V===r.SHORT&&(Q=r.RGBA16I),V===r.INT&&(Q=r.RGBA32I)),T===r.RGB&&(V===r.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),V===r.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),T===r.RGBA){let se=ce?Sa:st.getTransfer(ne);V===r.FLOAT&&(Q=r.RGBA32F),V===r.HALF_FLOAT&&(Q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(Q=se===yt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),V===r.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(L,T){let V;return L?T===null||T===xn||T===Zs?V=r.DEPTH24_STENCIL8:T===ui?V=r.DEPTH32F_STENCIL8:T===Gr&&(V=r.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xn||T===Zs?V=r.DEPTH_COMPONENT24:T===ui?V=r.DEPTH_COMPONENT32F:T===Gr&&(V=r.DEPTH_COMPONENT16),V}function w(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ut&&L.minFilter!==lt?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){let T=new WeakRef(L);i.get(L).__ref=T,p.add(T),x.register(L,T,T)}function E(L){let T=i.get(L).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function D(L){O(L.target)}function N(L){I(L.target)}function O(L){L.removeEventListener("dispose",D),E(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function I(L){L.removeEventListener("dispose",N),E(L),Z(L)}function H(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):O(T))}p.clear(),u.clear()}function G(L){let T=i.get(L);if(T.__webglInit===void 0)return;let V=L.source,le=f.get(V);if(le){let ne=le[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(L),Object.keys(le).length===0&&f.delete(V)}i.remove(L)}function B(L){let T=i.get(L);r.deleteTexture(T.__webglTexture);let V=L.source,le=f.get(V);delete le[T.__cacheKey],a.memory.textures--}function Z(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&O(V),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let ce=0;ce<T.__webglFramebuffer[ne].length;ce++)r.deleteFramebuffer(T.__webglFramebuffer[ne][ce]);else r.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)r.deleteFramebuffer(T.__webglFramebuffer[ne]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=L.textures;for(let ne=0,ce=le.length;ne<ce;ne++){let me=i.get(le[ne]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(le[ne])}i.remove(L)}let X=0;function Y(){X=0}function te(){return X}function Re(L){X=L}function ae(){let L=X;return L>=n.maxTextures&&Ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,L}function j(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ie(L,T){let V=i.get(L);if(L.isVideoTexture&&Ft(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let le=L.image;if(le===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+T)}function fe(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Bt(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+T)}function Ne(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Bt(V,L,T);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+T)}function ue(L,T){let V=i.get(L);if(L.version>0&&V.__version!==L.version){di(V,L,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+T)}let Ve={[wn]:r.REPEAT,[Ji]:r.CLAMP_TO_EDGE,[Rr]:r.MIRRORED_REPEAT},It={[Ut]:r.NEAREST,[Dl]:r.NEAREST_MIPMAP_NEAREST,[Js]:r.NEAREST_MIPMAP_LINEAR,[lt]:r.LINEAR,[Hr]:r.LINEAR_MIPMAP_NEAREST,[St]:r.LINEAR_MIPMAP_LINEAR},Te={[Lp]:r.NEVER,[ku]:r.ALWAYS,[Ip]:r.LESS,[Fu]:r.LEQUAL,[Dp]:r.EQUAL,[Nu]:r.GEQUAL,[Fp]:r.GREATER,[Np]:r.NOTEQUAL};function at(L,T){if(T.type===ui&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===lt||T.magFilter===Hr||T.magFilter===Js||T.magFilter===St||T.minFilter===lt||T.minFilter===Hr||T.minFilter===Js||T.minFilter===St)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,Ve[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Ve[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Ve[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,It[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,It[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ut||T.minFilter!==Js&&T.minFilter!==St||T.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ze(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",D),C(T));let le=T.source,ne=f.get(le);ne===void 0&&(ne={},f.set(le,ne));let ce=j(T);if(ce!==L.__cacheKey){ne[ce]===void 0&&(ne[ce]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[ce].usedTimes++;let me=ne[L.__cacheKey];me!==void 0&&(ne[L.__cacheKey].usedTimes--,me.usedTimes===0&&B(T)),L.__cacheKey=ce,L.__webglTexture=ne[ce].texture}return V}function $e(L,T,V){return Math.floor(Math.floor(L/V)/T)}function Et(L,T,V,le){let ce=L.updateRanges;if(ce.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,V,le,T.data);else{ce.sort((F,ee)=>F.start-ee.start);let me=0;for(let F=1;F<ce.length;F++){let ee=ce[me],J=ce[F],de=ee.start+ee.count,re=$e(J.start,T.width,4),_e=$e(ee.start,T.width,4);J.start<=de+1&&re===_e&&$e(J.start+J.count-1,T.width,4)===re?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++me,ce[me]=J)}ce.length=me+1;let Q=t.getParameter(r.UNPACK_ROW_LENGTH),se=t.getParameter(r.UNPACK_SKIP_PIXELS),ye=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let F=0,ee=ce.length;F<ee;F++){let J=ce[F],de=Math.floor(J.start/4),re=Math.ceil(J.count/4),_e=de%T.width,Le=Math.floor(de/T.width),et=re,he=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(r.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(r.TEXTURE_2D,0,_e,Le,et,he,V,le,T.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,se),t.pixelStorei(r.UNPACK_SKIP_ROWS,ye)}}function Bt(L,T,V){let le=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=r.TEXTURE_3D);let ne=Ze(L,T),ce=T.source;t.bindTexture(le,L.__webglTexture,r.TEXTURE0+V);let me=i.get(ce);if(ce.version!==me.__version||ne===!0){if(t.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let he=st.getPrimaries(st.workingColorSpace),Oe=T.colorSpace===$t?null:st.getPrimaries(T.colorSpace),ze=T.colorSpace===$t||he===Oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let se=b(T.image,!1,n.maxTextureSize);se=ke(T,se);let ye=s.convert(T.format,T.colorSpace),F=s.convert(T.type),ee=M(T.internalFormat,ye,F,T.normalized,T.colorSpace,T.isVideoTexture);at(le,T);let J,de=T.mipmaps,re=T.isVideoTexture!==!0,_e=me.__version===void 0||ne===!0,Le=ce.dataReady,et=w(T,se);if(T.isDepthTexture)ee=v(T.format===os,T.type),_e&&(re?t.texStorage2D(r.TEXTURE_2D,1,ee,se.width,se.height):t.texImage2D(r.TEXTURE_2D,0,ee,se.width,se.height,0,ye,F,null));else if(T.isDataTexture)if(de.length>0){re&&_e&&t.texStorage2D(r.TEXTURE_2D,et,ee,de[0].width,de[0].height);for(let he=0,Oe=de.length;he<Oe;he++)J=de[he],re?Le&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,J.width,J.height,ye,F,J.data):t.texImage2D(r.TEXTURE_2D,he,ee,J.width,J.height,0,ye,F,J.data);T.generateMipmaps=!1}else re?(_e&&t.texStorage2D(r.TEXTURE_2D,et,ee,se.width,se.height),Le&&Et(T,se,ye,F)):t.texImage2D(r.TEXTURE_2D,0,ee,se.width,se.height,0,ye,F,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&_e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,ee,de[0].width,de[0].height,se.depth);for(let he=0,Oe=de.length;he<Oe;he++)if(J=de[he],T.format!==Xt)if(ye!==null)if(re){if(Le)if(T.layerUpdates.size>0){let ze=Xu(J.width,J.height,T.format,T.type);for(let Se of T.layerUpdates){let ft=J.data.subarray(Se*ze/J.data.BYTES_PER_ELEMENT,(Se+1)*ze/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,Se,J.width,J.height,1,ye,ft)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,se.depth,ye,J.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,he,ee,J.width,J.height,se.depth,0,J.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Le&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,se.depth,ye,F,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,he,ee,J.width,J.height,se.depth,0,ye,F,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&_e&&t.texStorage2D(r.TEXTURE_2D,et,ee,de[0].width,de[0].height);for(let he=0,Oe=de.length;he<Oe;he++)J=de[he],T.format!==Xt?ye!==null?re?Le&&t.compressedTexSubImage2D(r.TEXTURE_2D,he,0,0,J.width,J.height,ye,J.data):t.compressedTexImage2D(r.TEXTURE_2D,he,ee,J.width,J.height,0,J.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Le&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,J.width,J.height,ye,F,J.data):t.texImage2D(r.TEXTURE_2D,he,ee,J.width,J.height,0,ye,F,J.data)}else if(T.isDataArrayTexture)if(re){if(_e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,et,ee,se.width,se.height,se.depth),Le)if(T.layerUpdates.size>0){let he=Xu(se.width,se.height,T.format,T.type);for(let Oe of T.layerUpdates){let ze=se.data.subarray(Oe*he/se.data.BYTES_PER_ELEMENT,(Oe+1)*he/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Oe,se.width,se.height,1,ye,F,ze)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,F,se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,se.width,se.height,se.depth,0,ye,F,se.data);else if(T.isData3DTexture)re?(_e&&t.texStorage3D(r.TEXTURE_3D,et,ee,se.width,se.height,se.depth),Le&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,F,se.data)):t.texImage3D(r.TEXTURE_3D,0,ee,se.width,se.height,se.depth,0,ye,F,se.data);else if(T.isFramebufferTexture){if(_e)if(re)t.texStorage2D(r.TEXTURE_2D,et,ee,se.width,se.height);else{let he=se.width,Oe=se.height;for(let ze=0;ze<et;ze++)t.texImage2D(r.TEXTURE_2D,ze,ee,he,Oe,0,ye,F,null),he>>=1,Oe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let he=r.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),se.parentNode!==he){he.appendChild(se),u.add(T),he.onpaint=Oe=>{let ze=Oe.changedElements;for(let Se of u)ze.includes(Se.image)&&(Se.needsUpdate=!0)},he.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,se);else{let ze=r.RGBA,Se=r.RGBA,ft=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ze,Se,ft,se)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(de.length>0){if(re&&_e){let he=Ce(de[0]);t.texStorage2D(r.TEXTURE_2D,et,ee,he.width,he.height)}for(let he=0,Oe=de.length;he<Oe;he++)J=de[he],re?Le&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,ye,F,J):t.texImage2D(r.TEXTURE_2D,he,ee,ye,F,J);T.generateMipmaps=!1}else if(re){if(_e){let he=Ce(se);t.texStorage2D(r.TEXTURE_2D,et,ee,he.width,he.height)}Le&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ye,F,se)}else t.texImage2D(r.TEXTURE_2D,0,ee,ye,F,se);y(T)&&T.mipmapsAutoUpdate===!0&&_(le),me.__version=ce.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function di(L,T,V){if(T.image.length!==6)return;let le=Ze(L,T),ne=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+V);let ce=i.get(ne);if(ne.version!==ce.__version||le===!0){t.activeTexture(r.TEXTURE0+V);let me=st.getPrimaries(st.workingColorSpace),Q=T.colorSpace===$t?null:st.getPrimaries(T.colorSpace),se=T.colorSpace===$t||me===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!ye&&!F?ee[Se]=b(T.image[Se],!0,n.maxCubemapSize):ee[Se]=F?T.image[Se].image:T.image[Se],ee[Se]=ke(T,ee[Se]);let J=ee[0],de=s.convert(T.format,T.colorSpace),re=s.convert(T.type),_e=M(T.internalFormat,de,re,T.normalized,T.colorSpace),Le=T.isVideoTexture!==!0,et=ce.__version===void 0||le===!0,he=ne.dataReady,Oe=w(T,J);at(r.TEXTURE_CUBE_MAP,T);let ze;if(T.isDepthTexture){if(_e=v(T.format===os,T.type),et)if(Le)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,_e,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,J.width,J.height,0,de,re,null)}else if(ye){Le&&et&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,_e,J.width,J.height);for(let Se=0;Se<6;Se++){ze=ee[Se].mipmaps;for(let ft=0;ft<ze.length;ft++){let Ht=ze[ft];T.format!==Xt?de!==null?Le?he&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,Ht.width,Ht.height,de,Ht.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,_e,Ht.width,Ht.height,0,Ht.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,Ht.width,Ht.height,de,re,Ht.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,_e,Ht.width,Ht.height,0,de,re,Ht.data)}}}else{if(ze=T.mipmaps,Le&&et){ze.length>0&&Oe++;let Se=Ce(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){Le?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,de,re,ee[Se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ee[Se].width,ee[Se].height,0,de,re,ee[Se].data);for(let ft=0;ft<ze.length;ft++){let ri=ze[ft].image[Se].image;Le?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,ri.width,ri.height,de,re,ri.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,_e,ri.width,ri.height,0,de,re,ri.data)}}else{Le?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,de,re,ee[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,de,re,ee[Se]);for(let ft=0;ft<ze.length;ft++){let Ht=ze[ft];Le?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,de,re,Ht.image[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,_e,de,re,Ht.image[Se])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),ce.__version=ne.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Tt(L,T,V,le,ne,ce){let me=s.convert(V.format,V.colorSpace),Q=s.convert(V.type),se=M(V.internalFormat,me,Q,V.normalized,V.colorSpace),ye=i.get(T),F=i.get(V);if(F.__renderTarget=T,!ye.__hasExternalTextures){let ee=Math.max(1,T.width>>ce),J=Math.max(1,T.height>>ce);ne===r.TEXTURE_3D||ne===r.TEXTURE_2D_ARRAY?t.texImage3D(ne,ce,se,ee,J,T.depth,0,me,Q,null):t.texImage2D(ne,ce,se,ee,J,0,me,Q,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Me(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,ne,F.__webglTexture,0,gt(T)):(ne===r.TEXTURE_2D||ne>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,ne,F.__webglTexture,ce),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ci(L,T,V){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){let le=T.depthTexture,ne=le&&le.isDepthTexture?le.type:null,ce=v(T.stencilBuffer,ne),me=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Me(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt(T),ce,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt(T),ce,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ce,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,L)}else{let le=T.textures;for(let ne=0;ne<le.length;ne++){let ce=le[ne],me=s.convert(ce.format,ce.colorSpace),Q=s.convert(ce.type),se=M(ce.internalFormat,me,Q,ce.normalized,ce.colorSpace);Me(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt(T),se,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt(T),se,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,se,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(L,T,V){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(T.depthTexture);ne.__renderTarget=T;let ce=le?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||ce.width!==T.width||ce.height!==T.height)&&(ce.width=T.width,ce.height=T.height,T.depthTexture.needsUpdate=!0),le?ue(T.depthTexture,0):ie(T.depthTexture,0);let me=ne.__webglTexture,Q=gt(T),se=le?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,ye=T.depthTexture.format===os?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Kn)Me(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ye,se,me,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ye,se,me,0);else if(T.depthTexture.format===os)Me(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ye,se,me,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ye,se,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pi(L){let T=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=le}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)ve(T.__webglFramebuffer[le],L,le);else L.texture.mipmaps.length>0?ve(T.__webglFramebuffer[0],L,0):ve(T.__webglFramebuffer,L,0);else if(V){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=r.createRenderbuffer(),Ci(T.__webglDepthbuffer[le],L,!1);else{let ne=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,ce)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Ci(T.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,ce)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Li(L,T,V){let le=i.get(L);T!==void 0&&Tt(le.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Pi(L)}function hi(L){let T=L.texture,V=i.get(L),le=i.get(T);L.addEventListener("dispose",N),C(L);let ne=L.textures,ce=L.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=T.version,a.memory.textures++),ce){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let se=0;se<T.mipmaps.length;se++)V.__webglFramebuffer[Q][se]=r.createFramebuffer()}else V.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[Q]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(me)for(let Q=0,se=ne.length;Q<se;Q++){let ye=i.get(ne[Q]);ye.__webglTexture===void 0&&(ye.__webglTexture=r.createTexture(),a.memory.textures++)}if(L.samples>0&&Me(L)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let se=ne[Q];V.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ye=s.convert(se.format,se.colorSpace),F=s.convert(se.type),ee=M(se.internalFormat,ye,F,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),J=gt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,ee,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Ci(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ce){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),at(r.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Tt(V.__webglFramebuffer[Q][se],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,se);else Tt(V.__webglFramebuffer[Q],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(T)?_(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,se=ne.length;Q<se;Q++){let ye=ne[Q],F=i.get(ye),ee=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,F.__webglTexture),at(ee,ye),Tt(V.__webglFramebuffer,L,ye,r.COLOR_ATTACHMENT0+Q,ee,0),y(ye)&&_(ee)}t.unbindTexture()}else{let Q=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,le.__webglTexture),at(Q,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Tt(V.__webglFramebuffer[se],L,T,r.COLOR_ATTACHMENT0,Q,se);else Tt(V.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,Q,0);y(T)?_(Q):T.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Pi(L)}function z(L){let T=L.textures;for(let V=0,le=T.length;V<le;V++){let ne=T[V];if(y(ne)&&ne.mipmapsAutoUpdate===!0){let ce=S(L),me=i.get(ne).__webglTexture;t.bindTexture(ce,me),_(ce),t.unbindTexture()}}}let fi=[];function Dt(L){if(L.samples>0){if(Me(L)===!1){let T=L.textures,V=L.width,le=L.height,ne=r.COLOR_BUFFER_BIT,ce=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=i.get(L),Q=T.length>1;if(Q)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[ye]);let F=i.get(T[ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,V,le,0,0,V,le,ne,r.NEAREST),l===!0&&(fi.length=0,fi.push(r.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&fi.push(ce),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,fi))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,me.__webglColorRenderbuffer[ye]);let F=i.get(T[ye]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function gt(L){return Math.min(n.maxSamples,L.samples)}function Me(L){let T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function ke(L,T){let V=L.colorSpace,le=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==wi&&V!==$t&&(st.getTransfer(V)===yt?(le!==Xt||ne!==Lt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",V)),T}function Ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=Y,this.getTextureUnits=te,this.setTextureUnits=Re,this.setTexture2D=ie,this.setTexture2DArray=fe,this.setTexture3D=Ne,this.setTextureCube=ue,this.rebindTextures=Li,this.setupRenderTarget=hi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Pi,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Me,this.dispose=H}function X_(r,e){function t(i,n=$t){let s,a=st.getTransfer(n);if(i===Lt)return r.UNSIGNED_BYTE;if(i===Nl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return r.BYTE;if(i===Ru)return r.SHORT;if(i===Gr)return r.UNSIGNED_SHORT;if(i===Fl)return r.INT;if(i===xn)return r.UNSIGNED_INT;if(i===ui)return r.FLOAT;if(i===Wi)return r.HALF_FLOAT;if(i===Lu)return r.ALPHA;if(i===Iu)return r.RGB;if(i===Xt)return r.RGBA;if(i===Kn)return r.DEPTH_COMPONENT;if(i===os)return r.DEPTH_STENCIL;if(i===In)return r.RED;if(i===Ul)return r.RED_INTEGER;if(i===an)return r.RG;if(i===Ol)return r.RG_INTEGER;if(i===zl)return r.RGBA_INTEGER;if(i===to||i===io||i===no||i===so)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===Hl||i===Gl||i===Vl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wl||i===jl||i===ql||i===Xl||i===$l||i===ro||i===Kl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wl||i===jl)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ql)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xl)return s.COMPRESSED_R11_EAC;if(i===$l)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return s.COMPRESSED_RG11_EAC;if(i===Kl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yl||i===Jl||i===Zl||i===Ql||i===ec||i===tc||i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yl)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===uc||i===dc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===hc)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fc||i===pc||i===ao||i===mc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mt({vertexShader:$_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends fn{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new id,m={},b=t.getContextAttributes(),y=null,_=null,S=[],M=[],v=new be,w=null,C=null,E=new Gt;E.viewport=new We;let D=new Gt;D.viewport=new We;let N=[E,D],O=new Cl,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=S[j];return ie===void 0&&(ie=new Ir,S[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=S[j];return ie===void 0&&(ie=new Ir,S[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=S[j];return ie===void 0&&(ie=new Ir,S[j]=ie),ie.getHandSpace()};function G(j){let ie=M.indexOf(j.inputSource);if(ie===-1)return;let fe=S[ie];fe!==void 0&&(fe.update(j.inputSource,j.frame,c||a),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",Z);for(let j=0;j<S.length;j++){let ie=M[j];ie!==null&&(M[j]=null,S[j].disconnect(ie))}I=null,H=null,g.reset();for(let j in m)delete m[j];if(e.setRenderTarget(y),f=null,d=null,u=null,n=null,_=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",B),n.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ne=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=b.stencil?os:Kn,Ne=b.stencil?Zs:xn);let Ve={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ve),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ei(d.textureWidth,d.textureHeight,{format:Xt,type:Lt,depthTexture:new Qn(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,fe),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ei(f.framebufferWidth,f.framebufferHeight,{format:Xt,type:Lt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ae.setContext(n),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(j){for(let ie=0;ie<j.removed.length;ie++){let fe=j.removed[ie],Ne=M.indexOf(fe);Ne>=0&&(M[Ne]=null,S[Ne].disconnect(fe))}for(let ie=0;ie<j.added.length;ie++){let fe=j.added[ie],Ne=M.indexOf(fe);if(Ne===-1){for(let Ve=0;Ve<S.length;Ve++)if(Ve>=M.length){M.push(fe),Ne=Ve;break}else if(M[Ve]===null){M[Ve]=fe,Ne=Ve;break}if(Ne===-1)break}let ue=S[Ne];ue&&ue.connect(fe)}}function X(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let ie=j.near,fe=j.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),O.near=D.near=E.near=ie,O.far=D.far=E.far=fe,(I!==O.near||H!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,H=O.far),O.layers.mask=j.layers.mask|6,E.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let Ne=j.parent,ue=O.cameras;X(O,Ne);for(let Ve=0;Ve<ue.length;Ve++)X(ue[Ve],Ne);O.projectionMatrix.copy(E.projectionMatrix),O.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,O,Ne)};function Y(j,ie,fe){fe===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ns*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(j){return m[j]};let te=null;function Re(j,ie){if(h=ie.getViewerPose(c||a),p=ie,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ne=!1;fe.length!==O.cameras.length&&(O.cameras.length=0,Ne=!0);for(let Te=0;Te<fe.length;Te++){let at=fe[Te],Ze=null;if(f!==null)Ze=f.getViewport(at);else{let Et=u.getViewSubImage(d,at);Ze=Et.viewport,Te===0&&(e.setRenderTargetTextures(_,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(_))}let $e=N[Te];$e===void 0&&($e=new Gt,$e.layers.enable(Te),$e.viewport=new We,N[Te]=$e),$e.matrix.fromArray(at.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(at.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Te===0&&(O.matrix.copy($e.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ne===!0&&O.cameras.push($e)}let ue=n.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Te=u.getDepthInformation(fe[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,n.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Te=0;Te<fe.length;Te++){let at=fe[Te].camera;if(at){let Ze=m[at];Ze||(Ze=new Da,m[at]=Ze);let $e=u.getCameraImage(at);Ze.sourceTexture=$e}}}}for(let fe=0;fe<S.length;fe++){let Ne=M[fe],ue=S[fe];Ne!==null&&ue!==void 0&&ue.update(Ne,ie,c||a)}te&&te(j,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),p=null}let ae=new mm;ae.setAnimationLoop(Re),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}},Y_=new Pe,Em=new Ye;Em.set(-1,0,0,0,1,0,0,0,1);function J_(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Wu(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,b,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ei&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ei&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Em),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Z_(r,e,t,i){let n={},s={};function a(b,y){let _=y.program;i.uniformBlockBinding(b,_,n[b.id])}function o(b,y){let _=n[b.id];_===void 0&&(p(b),_=l(b),n[b.id]=_,b.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(b,S);let M=e.render.frame;s[b.id]!==M&&(c(b),s[b.id]=M)}function l(b){let y=r.createBuffer(),_=b.__size,S=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,S),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function c(b){let y=n[b.id],_=b.uniforms,S=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let w=_[M];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)h(w[C],M,C,S);else h(w,M,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(b,y,_,S){if(d(b,y,_,S)===!0){let M=b.__offset,v=b.value;if(Array.isArray(v)){let w=0;for(let C=0;C<v.length;C++){let E=v[C],D=x(E,!0);u(E,b.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,b.__data)}}function u(b,y,_){typeof b=="number"||typeof b=="boolean"?y[_]=b:b.isMatrix3?(y[_]=b.elements[0],y[_+1]=b.elements[1],y[_+2]=b.elements[2],y[_+3]=0,y[_+4]=b.elements[3],y[_+5]=b.elements[4],y[_+6]=b.elements[5],y[_+7]=0,y[_+8]=b.elements[6],y[_+9]=b.elements[7],y[_+10]=b.elements[8],y[_+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-_),_):b.toArray(y,_)}function d(b,y,_,S){let M=b.value,v=y+"_"+_;if(Array.isArray(M)){S[v]===void 0&&(S[v]=[]);let w=S[v],C=!1;for(let E=0;E<M.length;E++)f(M[E],w,E)===!0&&(C=!0);return C}return f(M,S,v)}function f(b,y,_){if(y[_]===void 0)return typeof b=="number"||typeof b=="boolean"?y[_]=b:ArrayBuffer.isView(b)?y[_]=b.slice():y[_]=b.clone(),!0;{let S=y[_];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return y[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(b){let y=b.uniforms,_=0,S=16;for(let v=0,w=y.length;v<w;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let E=0,D=C.length;E<D;E++){let N=C[E],O=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(y[v])||Array.isArray(N.value),H=_;for(let B=0,Z=O.length;B<Z;B++){let X=O[B],Y=x(X,I),te=_%S,Re=te%Y.boundary,ae=te+Re;_+=Re,ae!==0&&S-ae<Y.storage&&(_+=S-ae),B===0&&(H=_),_+=Y.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((_-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let M=_%S;return M>0&&(_+=S-M),b.__size=_,b.__cache={},this}function x(b,y){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let y=b.target;y.removeEventListener("dispose",g),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function m(){for(let b in n)r.deleteBuffer(n[b]);n={},s={}}return{bind:a,update:o,dispose:m}}var Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function eM(){return Fn===null&&(Fn=new Qt(Q_,16,16,an,Wi),Fn.name="DFG_LUT",Fn.minFilter=lt,Fn.magFilter=lt,Fn.wrapS=Ji,Fn.wrapT=Ji,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var Mc=class{constructor(e={}){let{canvas:t=kp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Lt}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([zl,Ol,Ul]),m=new Set([Lt,xn,Gr,Zs,Nl,kl]),b=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,M=null,v=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,N=null,O=null,I=null,H=null;this._outputColorSpace=vt;let G=0,B=0,Z=null,X=-1,Y=null,te=new We,Re=new We,ae=null,j=new He(0),ie=0,fe=t.width,Ne=t.height,ue=1,Ve=null,It=null,Te=new We(0,0,fe,Ne),at=new We(0,0,fe,Ne),Ze=!1,$e=new Fi,Et=new gl,Bt=!1,di=!1,Tt=new Pe,Ci=new P,ve=new We,Pi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Li=!1;function hi(){return Z===null?ue:1}let z=i;function fi(A,U){return t.getContext(A,U)}let Dt,gt,Me,Ft,ke,Ce,L,T,V,le,ne,ce,me,Q,se,ye,F,ee,J,de,re,_e,Le;try{let A={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Se,!1),z===null){let U="webgl2";if(z=fi(U,A),z===null)throw fi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(A){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),qe("WebGLRenderer: "+A.message),A}function et(){Dt=new uy(z),Dt.init(),re=new X_(z,Dt),gt=new ey(z,Dt,e,re),Me=new j_(z,Dt),gt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),O=z.createFramebuffer(),I=z.createFramebuffer(),H=z.createFramebuffer(),Ft=new py(z),ke=new L_,Ce=new q_(z,Dt,Me,ke,gt,re,Ft),L=new hy(E),T=new gx(z),_e=new Zv(z,T),V=new dy(z,T,Ft,_e),le=new gy(z,V,T,_e,Ft),ee=new my(z,gt,Ce),se=new ty(ke),ne=new P_(E,L,Dt,gt,_e,se),ce=new J_(E,ke),me=new D_,Q=new z_(Dt),F=new Jv(E,L,Me,le,p,l),ye=new W_(E,le,gt),Le=new Z_(z,Ft,gt,Me),J=new Qv(z,Dt,Ft),de=new fy(z,Dt,Ft),Ft.programs=ne.programs,E.capabilities=gt,E.extensions=Dt,E.properties=ke,E.renderLists=me,E.shadowMap=ye,E.state=Me,E.info=Ft}x!==Lt&&(C=new by(x,t.width,t.height,o,n,s));let he=new nd(E,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A!==void 0&&(ue=A,this.setSize(fe,Ne,!1))},this.getSize=function(A){return A.set(fe,Ne)},this.setSize=function(A,U,K=!0){if(he.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=A,Ne=U,t.width=Math.floor(A*ue),t.height=Math.floor(U*ue),K===!0&&(t.style.width=A+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(fe*ue,Ne*ue).floor()},this.setDrawingBufferSize=function(A,U,K){fe=A,Ne=U,ue=K,t.width=Math.floor(A*K),t.height=Math.floor(U*K),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===Lt){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,U,K,W){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,U,K,W),Me.viewport(te.copy(Te).multiplyScalar(hi()).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,U,K,W){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,U,K,W),Me.scissor(Re.copy(at).multiplyScalar(hi()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(A){Me.setScissorTest(Ze=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){It=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,K=!0){let W=0;if(A){let q=!1;if(Z!==null){let ge=Z.texture.format;q=g.has(ge)}if(q){let ge=Z.texture.type,Ie=m.has(ge),xe=F.getClearColor(),we=F.getClearAlpha(),Fe=xe.r,Xe=xe.g,nt=xe.b;Ie?(b[0]=Fe,b[1]=Xe,b[2]=nt,b[3]=we,z.clearBufferuiv(z.COLOR,0,b)):(y[0]=Fe,y[1]=Xe,y[2]=nt,y[3]=we,z.clearBufferiv(z.COLOR,0,y))}else W|=z.COLOR_BUFFER_BIT}U&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),me.dispose(),Q.dispose(),Ce.dispose(),ke.dispose(),L.dispose(),le.dispose(),V.dispose(),_e.dispose(),Le.dispose(),ne.dispose(),he.dispose(),he.removeEventListener("sessionstart",ia),he.removeEventListener("sessionend",On),Ii.stop()};function Oe(A){A.preventDefault(),wa("WebGLRenderer: Context Lost."),D=!0}function ze(){wa("WebGLRenderer: Context Restored."),D=!1;let A=Ft.autoReset,U=ye.enabled,K=ye.autoUpdate,W=ye.needsUpdate,q=ye.type;et(),Ft.autoReset=A,ye.enabled=U,ye.autoUpdate=K,ye.needsUpdate=W,ye.type=q}function Se(A){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let U=A.target;U.removeEventListener("dispose",ft),Ht(U)}function Ht(A){ri(A),ke.remove(A)}function ri(A){let U=ke.get(A).programs;U!==void 0&&(U.forEach(function(K){ne.releaseProgram(K)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,K,W,q,ge){U===null&&(U=Pi);let Ie=q.isMesh&&q.matrixWorld.determinantAffine()<0,xe=Ao(A,U,K,W,q);Me.setMaterial(W,Ie);let we=K.index,Fe=1;if(W.wireframe===!0){if(we=V.getWireframeAttribute(K),we===void 0)return;Fe=2}let Xe=K.drawRange,nt=K.attributes.position,R=Xe.start*Fe,k=(Xe.start+Xe.count)*Fe;ge!==null&&(R=Math.max(R,ge.start*Fe),k=Math.min(k,(ge.start+ge.count)*Fe)),we!==null?(R=Math.max(R,0),k=Math.min(k,we.count)):nt!=null&&(R=Math.max(R,0),k=Math.min(k,nt.count));let $=k-R;if($<0||$===1/0)return;_e.setup(q,W,xe,K,we);let oe,Ee=J;if(we!==null&&(oe=T.get(we),Ee=de,Ee.setIndex(oe)),q.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*hi()),Ee.setMode(z.LINES)):Ee.setMode(z.TRIANGLES);else if(q.isLine){let Ke=W.linewidth;Ke===void 0&&(Ke=1),Me.setLineWidth(Ke*hi()),q.isLineSegments?Ee.setMode(z.LINES):q.isLineLoop?Ee.setMode(z.LINE_LOOP):Ee.setMode(z.LINE_STRIP)}else q.isPoints?Ee.setMode(z.POINTS):q.isSprite&&Ee.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ke=q._multiDrawStarts,pe=q._multiDrawCounts,pt=q._multiDrawCount,Je=we?T.get(we).bytesPerElement:1,Jt=ke.get(W).currentProgram.getUniforms();for(let dt=0;dt<pt;dt++)Jt.setValue(z,"_gl_DrawID",dt),Ee.render(Ke[dt]/Je,pe[dt])}else if(q.isInstancedMesh)Ee.renderInstances(R,$,q.count);else if(K.isInstancedBufferGeometry){let Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,pe=Math.min(K.instanceCount,Ke);Ee.renderInstances(R,$,pe)}else Ee.render(R,$)};function To(A,U,K,W){N!==null&&A.isNodeMaterial&&N.setObject(W,A),Bt===!0&&se.setState(A,K,!1),A.transparent===!0&&A.side===Pt&&A.forceSinglePass===!1?(A.side=ei,A.needsUpdate=!0,Ki(A,U,W),A.side=Ln,A.needsUpdate=!0,Ki(A,U,W),A.side=Pt):Ki(A,U,W)}this.compile=function(A,U,K=null){K===null&&(K=A),N!==null&&N.renderStart(A,U,K),M=Q.get(K),M.init(U),w.push(M),K.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),A!==K&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),di=this.localClippingEnabled,Bt=se.init(this.clippingPlanes,di),Bt===!0&&se.setGlobalState(this.clippingPlanes,U),N!==null&&ye.render(M.state.shadowsArray,K,U);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){let xe=ge[Ie];To(xe,K,U,q),W.add(xe)}else To(ge,K,U,q),W.add(ge)}),M=w.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(A,U,K=null){let W=this.compile(A,U,K);return new Promise(q=>{function ge(){if(W.forEach(function(Ie){let we=ke.get(Ie).currentProgram;(we===void 0||we.isReady())&&W.delete(Ie)}),W.size===0){q(A);return}setTimeout(ge,10)}Dt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ai=null;function As(A){ai&&ai(A)}function ia(){Ii.stop()}function On(){Ii.start()}let Ii=new mm;Ii.setAnimationLoop(As),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(A){ai=A,he.setAnimationLoop(A),A===null?Ii.stop():Ii.start()},he.addEventListener("sessionstart",ia),he.addEventListener("sessionend",On),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(A,U);let K=he.enabled===!0&&he.isPresenting===!0,W=C!==null&&(Z===null||K)&&C.begin(E,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,U,Z),M=Q.get(A,w.length),M.init(U),M.state.textureUnits=Ce.getTextureUnits(),w.push(M),Tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Et.setFromArrayCamera(U):$e.setFromProjectionMatrix(Tt,Zi,U.reversedDepth),di=this.localClippingEnabled,Bt=se.init(this.clippingPlanes,di),S=me.get(A,v.length),S.init(),v.push(S),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ie=E.xr.getDepthSensingMesh();Ie!==null&&na(Ie,U,-1/0,E.sortObjects)}na(A,U,0,E.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),E.sortObjects===!0&&S.sort(Ve,It),Li=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Li&&F.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&se.beginShadows();let q=M.state.shadowsArray;if(ye.render(q,A,U),Bt===!0&&se.endShadows(),(W&&C.hasRenderPass())===!1){let Ie=S.opaque,xe=S.transmissive;if(M.setupLights(),U.isArrayCamera){let we=U.cameras;if(xe.length>0)for(let Fe=0,Xe=we.length;Fe<Xe;Fe++){let nt=we[Fe];us(Ie,xe,A,nt)}Li&&F.render(A);for(let Fe=0,Xe=we.length;Fe<Xe;Fe++){let nt=we[Fe];sa(S,A,nt,nt.viewport)}}else xe.length>0&&us(Ie,xe,A,U),Li&&F.render(A),sa(S,A,U)}Z!==null&&B===0&&(Ce.updateMultisampleRenderTarget(Z),Ce.updateRenderTargetMipmap(Z)),W&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,U),_e.resetDefaultState(),X=-1,Y=null,w.pop(),w.length>0?(M=w[w.length-1],Ce.setTextureUnits(M.state.textureUnits),Bt===!0&&se.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,N!==null&&N.renderEnd()};function na(A,U,K,W){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ie=U.isArrayCamera?Et:$e;if(!A.frustumCulled||A.intersectsFrustum(Ie)){W&&ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);let xe=le.update(A),we=A.material;we.visible&&S.push(A,xe,we,K,ve.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ie=U.isArrayCamera?Et:$e;if(!A.frustumCulled||A.intersectsFrustum(Ie)){let xe=le.update(A),we=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ve.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ve.copy(xe.boundingSphere.center)),ve.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(we)){let Fe=xe.groups;for(let Xe=0,nt=Fe.length;Xe<nt;Xe++){let R=Fe[Xe],k=we[R.materialIndex];k&&k.visible&&S.push(A,xe,k,K,ve.z,R,U)}}else we.visible&&S.push(A,xe,we,K,ve.z,null,U)}}}let ge=A.children;for(let Ie=0,xe=ge.length;Ie<xe;Ie++)na(ge[Ie],U,K,W)}function sa(A,U,K,W){let{opaque:q,transmissive:ge,transparent:Ie}=A;M.setupLightsView(K),Bt===!0&&se.setGlobalState(E.clippingPlanes,K),W&&Me.viewport(te.copy(W)),q.length>0&&Oi(q,U,K),ge.length>0&&Oi(ge,U,K),Ie.length>0&&Oi(Ie,U,K),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function us(A,U,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let R=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Ei(1,1,{generateMipmaps:!0,type:R?Wi:Lt,minFilter:St,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ge=M.state.transmissionRenderTarget[W.id],Ie=W.viewport||te;ge.setSize(Ie.z*E.transmissionResolutionScale,Ie.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),we=E.getActiveCubeFace(),Fe=E.getActiveMipmapLevel();E.setRenderTarget(ge),E.getClearColor(j),ie=E.getClearAlpha(),ie<1&&E.setClearColor(16777215,.5),E.clear(),Li&&F.render(K);let Xe=E.toneMapping;E.toneMapping=rn;let nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),Bt===!0&&se.setGlobalState(E.clippingPlanes,W),Oi(A,K,W),Ce.updateMultisampleRenderTarget(ge),Ce.updateRenderTargetMipmap(ge),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let R=!1;for(let k=0,$=U.length;k<$;k++){let oe=U[k],{object:Ee,geometry:Ke,material:pe,group:pt}=oe;if(pe.side===Pt&&Ee.layers.test(W.layers)){let Je=pe.side;pe.side=ei,pe.needsUpdate=!0,zi(Ee,K,W,Ke,pe,pt),pe.side=Je,pe.needsUpdate=!0,R=!0}}R===!0&&(Ce.updateMultisampleRenderTarget(ge),Ce.updateRenderTargetMipmap(ge))}E.setRenderTarget(xe,we,Fe),E.setClearColor(j,ie),nt!==void 0&&(W.viewport=nt),E.toneMapping=Xe}function Oi(A,U,K){let W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,ge=A.length;q<ge;q++){let Ie=A[q],{object:xe,geometry:we,group:Fe}=Ie,Xe=Ie.material;Xe.allowOverride===!0&&W!==null&&(Xe=W),xe.layers.test(K.layers)&&zi(xe,U,K,we,Xe,Fe)}}function zi(A,U,K,W,q,ge){N!==null&&q.isNodeMaterial&&N.setObject(A,q),A.onBeforeRender(E,U,K,W,q,ge),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,U,K,W,A,ge),q.transparent===!0&&q.side===Pt&&q.forceSinglePass===!1?(q.side=ei,q.needsUpdate=!0,E.renderBufferDirect(K,U,W,q,A,ge),q.side=Ln,q.needsUpdate=!0,E.renderBufferDirect(K,U,W,q,A,ge),q.side=Pt):E.renderBufferDirect(K,U,W,q,A,ge),A.onAfterRender(E,U,K,W,q,ge)}function $i(A){let U=0;for(let K of A)K.texture!==null&&U++;return U}function Ki(A,U,K){U.isScene!==!0&&(U=Pi);let W=ke.get(A),q=M.state.lights,ge=M.state.shadowsArray,Ie=q.state.version,xe=ne.getParameters(A,q.state,ge,U,K,M.state.lightProbeGridArray),we=ne.getProgramCacheKey(xe),Fe=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=L.get(A.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",ft),Fe=new Map,W.programs=Fe,W.programVariants=new Map);let nt=Fe.get(we);if(nt!==void 0){if(W.currentProgram===nt&&W.lightsStateVersion===Ie)return oa(A,xe),nt}else xe.uniforms=ne.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,K,xe),A.onBeforeCompile(xe,E),nt=ne.acquireProgram(xe,we),Fe.set(we,nt),W.uniforms=xe.uniforms;let R=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(R.clippingPlanes=se.uniform),oa(A,xe),W.needsLights=_i(A),W.lightsStateVersion=Ie,W.needsLights&&(R.ambientLightColor.value=q.state.ambient,R.lightProbe.value=q.state.probe,R.sunLights.value=q.state.sun,R.sunLightShadows.value=q.state.sunShadow,R.directionalLights.value=q.state.directional,R.directionalLightShadows.value=q.state.directionalShadow,R.spotLights.value=q.state.spot,R.spotLightShadows.value=q.state.spotShadow,R.rectAreaLights.value=q.state.rectArea,R.ltc_1.value=q.state.rectAreaLTC1,R.ltc_2.value=q.state.rectAreaLTC2,R.pointLights.value=q.state.point,R.pointLightShadows.value=q.state.pointShadow,R.hemisphereLights.value=q.state.hemi,R.sunShadowMatrix.value=q.state.sunShadowMatrix,R.sunShadowCascade.value=q.state.sunShadowCascade,R.directionalShadowMatrix.value=q.state.directionalShadowMatrix,R.spotLightMatrix.value=q.state.spotLightMatrix,R.spotLightMap.value=q.state.spotLightMap,R.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=$i(M.state.lightProbeGridArray),W.currentProgram=nt,W.uniformsList=null,nt}function ra(A,U,K,W,q){let ge=ke.get(A),Ie=ge.currentProgram.id+","+W+","+q,xe=ge.programVariants.get(Ie);return xe===void 0?(xe=Ki(A,U,K),ge.programVariants.set(Ie,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=W,ge.toneMapping=q),xe}function aa(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=jr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function oa(A,U){let K=ke.get(A);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Ao(A,U,K,W,q){U.isScene!==!0&&(U=Pi),Ce.resetTextureUnits();let ge=U.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,xe=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:st.workingColorSpace,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Fe=L.get(W.envMap||Ie,we),Xe=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,nt=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),R=!!K.morphAttributes.position,k=!!K.morphAttributes.normal,$=!!K.morphAttributes.color,oe=rn;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(oe=E.toneMapping);let Ee=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ke=Ee!==void 0?Ee.length:0,pe=ke.get(W),pt=M.state.lights;if(Bt===!0&&(di===!0||A!==Y)){let bt=A===Y&&W.id===X;se.setState(W,A,bt)}let Je=!1,Jt=!1;W.version===pe.__version?pe.needsLights&&pe.lightsStateVersion!==pt.state.version||q.isBatchedMesh&&pe.batching===!1||!q.isBatchedMesh&&pe.batching===!0||q.isBatchedMesh&&pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&pe.instancing===!1||!q.isInstancedMesh&&pe.instancing===!0||q.isSkinnedMesh&&pe.skinning===!1||!q.isSkinnedMesh&&pe.skinning===!0||q.isInstancedMesh&&pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&pe.instancingMorph===!1&&q.morphTexture!==null||pe.envMap!==Fe||W.fog===!0&&pe.fog!==ge||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==se.numPlanes||pe.numIntersection!==se.numIntersection)||pe.vertexAlphas!==Xe||pe.vertexTangents!==nt||pe.morphTargets!==R||pe.morphNormals!==k||pe.morphColors!==$||pe.morphTargetsCount!==Ke||pe.numLightProbeGrids!==$i(M.state.lightProbeGridArray)?Je=!0:(pe.outputColorSpace!==xe||pe.toneMapping!==oe)&&(Jt=!0):(Je=!0,pe.__version=W.version);let dt=pe.currentProgram;(Je===!0||Jt===!0)&&(dt=Jt===!0?ra(W,U,q,xe,oe):Ki(W,U,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,dt,pe));let pi=!1,ct=!1,qt=!1,Qe=dt.getUniforms(),Mt=pe.uniforms;if(Me.useProgram(dt.program)&&(pi=!0,ct=!0,qt=!0),W.id!==X&&(X=W.id,ct=!0),pi||Y!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Qe.setValue(z,"projectionMatrix",A.projectionMatrix),Qe.setValue(z,"viewMatrix",A.matrixWorldInverse);let kt=Qe.map.cameraPosition;kt!==void 0&&kt.setValue(z,Ci.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&Qe.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Qe.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,ct=!0,qt=!0)}if(pe.needsLights&&(pt.state.sunShadowMap.length>0&&Qe.setValue(z,"sunShadowMap",pt.state.sunShadowMap,Ce),pt.state.directionalShadowMap.length>0&&Qe.setValue(z,"directionalShadowMap",pt.state.directionalShadowMap,Ce),pt.state.spotShadowMap.length>0&&Qe.setValue(z,"spotShadowMap",pt.state.spotShadowMap,Ce),pt.state.pointShadowMap.length>0&&Qe.setValue(z,"pointShadowMap",pt.state.pointShadowMap,Ce)),q.isSkinnedMesh){Qe.setOptional(z,q,"bindMatrix"),Qe.setOptional(z,q,"bindMatrixInverse");let bt=q.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),Qe.setValue(z,"boneTexture",bt.boneTexture,Ce))}q.isBatchedMesh&&(Qe.setOptional(z,q,"batchingTexture"),Qe.setValue(z,"batchingTexture",q._matricesTexture,Ce),Qe.setOptional(z,q,"batchingIdTexture"),Qe.setValue(z,"batchingIdTexture",q._indirectTexture,Ce),Qe.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Qe.setValue(z,"batchingColorTexture",q._colorsTexture,Ce));let Kt=K.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&ee.update(q,K,dt),(ct||pe.receiveShadow!==q.receiveShadow)&&(pe.receiveShadow=q.receiveShadow,Qe.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Mt.envMapIntensity.value=U.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=eM()),ct){if(Qe.setValue(z,"toneMappingExposure",E.toneMappingExposure),pe.needsLights&&Nt(Mt,qt),ge&&W.fog===!0&&ce.refreshFogUniforms(Mt,ge),ce.refreshMaterialUniforms(Mt,W,ue,Ne,M.state.transmissionRenderTarget[A.id]),pe.needsLights&&pe.numLightProbeGrids>0){let bt=_,kt=0;for(let mi of M.state.lightProbeGridArray)mi.texture!==null&&(bt.textures[kt]=mi.texture,bt.min[kt]=mi.boundingBox.min,bt.max[kt]=mi.boundingBox.max,bt.resolution[kt]=mi.resolution,kt++);for(let mi in bt)bt[mi].length=kt;Mt.probesSH.value=bt.textures,Mt.probesMin.value=bt.min,Mt.probesMax.value=bt.max,Mt.probesResolution.value=bt.resolution}jr.upload(z,aa(pe),Mt,Ce)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(jr.upload(z,aa(pe),Mt,Ce),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Qe.setValue(z,"center",q.center),Qe.setValue(z,"modelViewMatrix",q.modelViewMatrix),Qe.setValue(z,"normalMatrix",q.normalMatrix),Qe.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let bt=W.uniformsGroups;for(let kt=0,mi=bt.length;kt<mi;kt++){let or=bt[kt];Le.update(or,dt),Le.bind(or,dt)}}return dt}function Nt(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function _i(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,U,K){let W=ke.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=U,ke.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let K=ke.get(A);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,K=0){Z=A,G=U,B=K;let W=null,q=!1,ge=!1;if(A){let xe=ke.get(A);if(xe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(z.FRAMEBUFFER,xe.__webglFramebuffer),te.copy(A.viewport),Re.copy(A.scissor),ae=A.scissorTest,Me.viewport(te),Me.scissor(Re),Me.setScissorTest(ae),X=-1;return}else if(xe.__webglFramebuffer===void 0)Ce.setupRenderTarget(A);else if(xe.__hasExternalTextures)Ce.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xe=A.depthTexture;if(xe.__boundDepthTexture!==Xe){if(Xe!==null&&ke.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let Fe=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?W=Fe[U][K]:W=Fe[U],q=!0):A.samples>0&&Ce.useMultisampledRTT(A)===!1?W=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?W=Fe[K]:W=Fe,te.copy(A.viewport),Re.copy(A.scissor),ae=A.scissorTest}else te.copy(Te).multiplyScalar(ue).floor(),Re.copy(at).multiplyScalar(ue).floor(),ae=Ze;if(K!==0&&(W=O),Me.bindFramebuffer(z.FRAMEBUFFER,W)&&Me.drawBuffers(A,W),Me.viewport(te),Me.scissor(Re),Me.setScissorTest(ae),q){let xe=ke.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,K)}else if(ge){let xe=U;for(let we=0;we<A.textures.length;we++){let Fe=ke.get(A.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,Fe.__webglTexture,K,xe)}}else if(A!==null&&K!==0){let xe=ke.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,K)}X=-1};function zn(A){let U=ke.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=gt.textureFormatReadable(A.format),U.__typeReadable=gt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,K,W,q,ge,Ie,xe=0){if(!(A&&A.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){Me.bindFramebuffer(z.FRAMEBUFFER,we);try{let Fe=A.textures[xe],Xe=Fe.format,nt=Fe.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let R=zn(Fe);if(R.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(R.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-W&&K>=0&&K<=A.height-q&&z.readPixels(U,K,W,q,re.convert(Xe),re.convert(nt),ge)}finally{let Fe=Z!==null?ke.get(Z).__webglFramebuffer:null;Me.bindFramebuffer(z.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,U,K,W,q,ge,Ie,xe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=A.width-W&&K>=0&&K<=A.height-q){Me.bindFramebuffer(z.FRAMEBUFFER,we);let Fe=A.textures[xe],Xe=Fe.format,nt=Fe.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let R=zn(Fe);if(R.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(R.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let k=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,k),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(U,K,W,q,re.convert(Xe),re.convert(nt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let $=Z!==null?ke.get(Z).__webglFramebuffer:null;Me.bindFramebuffer(z.FRAMEBUFFER,$);let oe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Op(z,oe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,k),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(k),z.deleteSync(oe),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,K=0){let W=Math.pow(2,-K),q=Math.floor(A.image.width*W),ge=Math.floor(A.image.height*W),Ie=U!==null?U.x:0,xe=U!==null?U.y:0;Ce.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Ie,xe,q,ge),Me.unbindTexture()},this.copyTextureToTexture=function(A,U,K=null,W=null,q=0,ge=0){let Ie,xe,we,Fe,Xe,nt,R,k,$,oe=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(K!==null)Ie=K.max.x-K.min.x,xe=K.max.y-K.min.y,we=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,Xe=K.min.y,nt=K.isBox3?K.min.z:0;else{let Qe=Math.pow(2,-q);Ie=Math.floor(oe.width*Qe),xe=Math.floor(oe.height*Qe),A.isDataArrayTexture?we=oe.depth:A.isData3DTexture?we=Math.floor(oe.depth*Qe):we=1,Fe=0,Xe=0,nt=0}W!==null?(R=W.x,k=W.y,$=W.z):(R=0,k=0,$=0);let Ee=re.convert(U.format),Ke=re.convert(U.type),pe;U.isData3DTexture?(Ce.setTexture3D(U,0),pe=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ce.setTexture2DArray(U,0),pe=z.TEXTURE_2D_ARRAY):(Ce.setTexture2D(U,0),pe=z.TEXTURE_2D),Me.activeTexture(z.TEXTURE0),Me.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let pt=Me.getParameter(z.UNPACK_ROW_LENGTH),Je=Me.getParameter(z.UNPACK_IMAGE_HEIGHT),Jt=Me.getParameter(z.UNPACK_SKIP_PIXELS),dt=Me.getParameter(z.UNPACK_SKIP_ROWS),pi=Me.getParameter(z.UNPACK_SKIP_IMAGES);Me.pixelStorei(z.UNPACK_ROW_LENGTH,oe.width),Me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe.height),Me.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),Me.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),Me.pixelStorei(z.UNPACK_SKIP_IMAGES,nt);let ct=A.isDataArrayTexture||A.isData3DTexture,qt=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let Qe=ke.get(A),Mt=ke.get(U),Kt=ke.get(Qe.__renderTarget),bt=ke.get(Mt.__renderTarget);Me.bindFramebuffer(z.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let kt=0;kt<we;kt++)ct&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,q,nt+kt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,ge,$+kt)),z.blitFramebuffer(Fe,Xe,Fe+Ie,Xe+xe,R,k,R+Ie,k+xe,z.DEPTH_BUFFER_BIT,z.NEAREST);Me.bindFramebuffer(z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||ke.has(A)){let Qe=ke.get(A),Mt=ke.get(U);Me.bindFramebuffer(z.READ_FRAMEBUFFER,I),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Kt=0;Kt<we;Kt++)ct?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.__webglTexture,q,nt+Kt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qe.__webglTexture,q),qt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.__webglTexture,ge,$+Kt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,ge),q!==0?z.blitFramebuffer(Fe,Xe,Fe+Ie,Xe+xe,R,k,R+Ie,k+xe,z.COLOR_BUFFER_BIT,z.NEAREST):qt?z.copyTexSubImage3D(pe,ge,R,k,$+Kt,Fe,Xe,Ie,xe):z.copyTexSubImage2D(pe,ge,R,k,Fe,Xe,Ie,xe);Me.bindFramebuffer(z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else qt?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(pe,ge,R,k,$,Ie,xe,we,Ee,Ke,oe.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(pe,ge,R,k,$,Ie,xe,we,Ee,oe.data):z.texSubImage3D(pe,ge,R,k,$,Ie,xe,we,Ee,Ke,oe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,R,k,Ie,xe,Ee,Ke,oe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,R,k,oe.width,oe.height,Ee,oe.data):z.texSubImage2D(z.TEXTURE_2D,ge,R,k,Ie,xe,Ee,Ke,oe);Me.pixelStorei(z.UNPACK_ROW_LENGTH,pt),Me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Je),Me.pixelStorei(z.UNPACK_SKIP_PIXELS,Jt),Me.pixelStorei(z.UNPACK_SKIP_ROWS,dt),Me.pixelStorei(z.UNPACK_SKIP_IMAGES,pi),ge===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(pe),Me.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ce.setTextureCube(A,0):A.isData3DTexture?Ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ce.setTexture2DArray(A,0):Ce.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){G=0,B=0,Z=null,Me.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function tM(r){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(r);let e=atob(r),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}var Ec=class r{constructor(e,t){this.manifest=e,this.base=t,this.embedded=t===null,this.sceneName=t?t.replace(/^\.\/|\/$/g,""):"embedded",this.loaded=0,this.onProgress=null}static async create(){let e=document.getElementById("asset:manifest");if(e)return new r(JSON.parse(e.textContent),null);{let t=new URLSearchParams(location.search).get("scene"),n=t?{stub:"scene-stub",real:"scene"}[t]||t:"scene";for(let s=0;s<2&&/^[a-z0-9-]+$/.test(n);s++){let a=await fetch(`./${n}/manifest.json`,{cache:"no-cache"});if(!a.ok)break;let o=await a.json();if(!o.alias)return new r(o,`./${n}/`);n=o.alias}}throw new Error("No scene found. Run web/tools/make_stub_scene.py or scripts/30_pack_scene.py.")}has(e){return!!(e&&this.manifest.assets&&this.manifest.assets[e])}async bytes(e){let t=this.manifest.assets[e];if(!t)throw new Error(`unknown asset ${e}`);if(this.embedded){let i=document.getElementById("asset:"+e);if(!i)throw new Error(`asset ${e} is not embedded`);let n=tM(i.textContent.trim());return this.loaded+=n.length,this.onProgress&&this.onProgress(this.loaded),n}{let i=await fetch(this.base+t.url);if(!i.ok)throw new Error(`asset ${e}: HTTP ${i.status}`);if(!i.body){let c=new Uint8Array(await i.arrayBuffer());return this.loaded+=c.length,this.onProgress&&this.onProgress(this.loaded),c}let n=i.body.getReader(),s=[],a=0;for(;;){let{done:c,value:h}=await n.read();if(c)break;s.push(h),a+=h.length,this.loaded+=h.length,this.onProgress&&this.onProgress(this.loaded)}let o=new Uint8Array(a),l=0;for(let c of s)o.set(c,l),l+=c.length;return o}throw new Error(`asset ${e} unavailable`)}async arrayBuffer(e){let t=await this.bytes(e);return t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}async imageBitmap(e,t){let i=this.manifest.assets[e],n=new Blob([await this.bytes(e)],{type:i.mime||"image/webp"});return createImageBitmap(n,t)}async json(e){return JSON.parse(new TextDecoder().decode(await this.bytes(e)))}};async function Ss(r){let e=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function tr(r,e,t,i,n){let s=new Uint16Array(await Ss(r));if(s.length!==e*t)throw new Error(`raster size mismatch: ${s.length} != ${e}x${t}`);for(let o=e;o<s.length;o++)s[o]+=s[o-e];let a=new Float32Array(s.length);for(let o=0;o<s.length;o++)a[o]=s[o]*i+n;return a}function Tc(r){let t=new OffscreenCanvas(r.width,r.height).getContext("2d",{willReadFrequently:!0});return t.drawImage(r,0,0),t.getImageData(0,0,r.width,r.height)}function yi(r,e){return{x0:r[0]-e.e,z0:-(r[3]-e.n),w:r[2]-r[0],h:r[3]-r[1]}}var ni=Math.PI/180;function Ac(r,e,t){let i=r/864e5+24405875e-1-2451545,n=(357.529+.98560028*i)*ni,a=(280.459+.98564736*i+1.915*Math.sin(n)+.02*Math.sin(2*n))*ni,o=(23.439-36e-8*i)*ni,l=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),u=((18.697374558+24.06570982441908*i)*15+t)*ni-l,d=e*ni,f=Math.asin(Math.sin(d)*Math.sin(c)+Math.cos(d)*Math.cos(c)*Math.cos(u));return{azimuth:(Math.atan2(-Math.sin(u),Math.tan(c)*Math.cos(d)-Math.sin(d)*Math.cos(u))+2*Math.PI)%(2*Math.PI),elevation:f}}function sd(r,e){let t=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),i=Object.fromEntries(t.formatToParts(new Date(r)).map(n=>[n.type,+n.value]));return Math.round((Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second)-r)/6e4)}function Tm(r,e,t,i,n){let s=Date.UTC(r,e-1,t,0,i),a=s-sd(s,n)*6e4;return a=s-sd(a,n)*6e4,a}function Rc(r,e){let t=new Date(r+sd(r,e)*6e4);return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),minutes:t.getUTCHours()*60+t.getUTCMinutes()}}function Cc(r,e,t=0){let i=r-t*ni,n=Math.cos(e);return[Math.sin(i)*n,Math.sin(e),-Math.cos(i)*n]}function Am(r,e,t){let i=r/864e5+24405875e-1-2451545,n=(218.316+13.176396*i)*ni,s=(134.963+13.064993*i)*ni,a=(93.272+13.22935*i)*ni,o=n+6.289*ni*Math.sin(s),l=5.128*ni*Math.sin(a),c=23.4397*ni,h=Math.atan2(Math.sin(o)*Math.cos(c)-Math.tan(l)*Math.sin(c),Math.cos(o)),u=Math.asin(Math.sin(l)*Math.cos(c)+Math.cos(l)*Math.sin(c)*Math.sin(o)),d=(280.16+360.9856235*i)*ni+t*ni-h,f=e*ni,p=Math.asin(Math.sin(f)*Math.sin(u)+Math.cos(f)*Math.cos(u)*Math.cos(d)),x=Math.atan2(-Math.sin(d),Math.tan(u)*Math.cos(f)-Math.sin(f)*Math.cos(d)),g=(357.529+.98560028*i)*ni,m=(280.459+.98564736*i)*ni+1.915*ni*Math.sin(g)+.02*ni*Math.sin(2*g),b=Math.acos(Math.cos(l)*Math.cos(o-m));return{azimuth:(x+2*Math.PI)%(2*Math.PI),elevation:p,fraction:(1-Math.cos(b))/2,waxing:Math.sin(o-m)>0}}var Xr=class{constructor(e,t,i,n){this.w=t,this.h=i,this.x0=n.x0,this.z0=n.z0,this.cell=n.w/t,this.x1=n.x0+n.w,this.z1=n.z0+n.h,this.mips=[{data:e,w:t,h:i}];let s=this.mips[0];for(;s.w>1||s.h>1;){let d=Math.max(1,s.w>>1),f=Math.max(1,s.h>>1),p=new Float32Array(d*f),x=s.data,g=s.w,m=s.h;for(let b=0;b<f;b++){let y=Math.min(b*2,m-1)*g,_=Math.min(b*2+1,m-1)*g;for(let S=0;S<d;S++){let M=Math.min(S*2,g-1),v=Math.min(S*2+1,g-1);p[b*d+S]=.25*(x[y+M]+x[y+v]+x[_+M]+x[_+v])}}s={data:p,w:d,h:f},this.mips.push(s)}let a=this.bw=Math.ceil(t/128),o=this.bh=Math.ceil(i/128),l=this.bmin=new Float32Array(a*o).fill(1/0),c=this.bmax=new Float32Array(a*o).fill(-1/0),h=1/0,u=-1/0;for(let d=0;d<i;d++){let f=(d/128|0)*a,p=d*t;for(let x=0;x<t;x++){let g=e[p+x],m=f+(x/128|0);g<l[m]&&(l[m]=g),g>c[m]&&(c[m]=g)}}for(let d=0;d<l.length;d++)l[d]<h&&(h=l[d]),c[d]>u&&(u=c[d]);this.min=h,this.max=u}range(e,t,i,n){let s=1/0,a=-1/0,o=Math.max(0,e/128|0),l=Math.min(this.bw-1,i/128|0),c=Math.max(0,t/128|0),h=Math.min(this.bh-1,n/128|0);for(let u=c;u<=h;u++)for(let d=o;d<=l;d++){let f=u*this.bw+d;this.bmin[f]<s&&(s=this.bmin[f]),this.bmax[f]>a&&(a=this.bmax[f])}return[s,a]}contains(e,t){return e>=this.x0&&e<=this.x1&&t>=this.z0&&t<=this.z1}sample(e,t){let i=this.w,n=this.h,s=this.mips[0].data,a=(e-this.x0)/this.cell-.5,o=(t-this.z0)/this.cell-.5;a=a<0?0:a>i-1?i-1:a,o=o<0?0:o>n-1?n-1:o;let l=a|0,c=o|0,h=l+1<i?l+1:l,u=c+1<n?c+1:c,d=a-l,f=o-c,p=s[c*i+l],x=s[c*i+h],g=s[u*i+l],m=s[u*i+h];return(p+(x-p)*d)*(1-f)+(g+(m-g)*d)*f}sampleMip(e,t,i){let n=this.mips[e],s=n.w,a=n.h,o=n.data,l=(t+.5)/this.w*s-.5,c=(i+.5)/this.h*a-.5;l=l<0?0:l>s-1?s-1:l,c=c<0?0:c>a-1?a-1:c;let h=l|0,u=c|0,d=h+1<s?h+1:h,f=u+1<a?u+1:u,p=l-h,x=c-u,g=o[u*s+h],m=o[u*s+d],b=o[f*s+h],y=o[f*s+d];return(g+(m-g)*p)*(1-x)+(b+(y-b)*p)*x}raycast(e,t,i=3e4){let n=0,s=0;e.y>this.max&&t.y<0&&(n=s=(this.max-e.y)/t.y);for(let a=0;a<4e3&&n<i;a++){let o=e.x+t.x*n,l=e.y+t.y*n,c=e.z+t.z*n;if(l<this.min-1)break;if(this.contains(o,c)&&l<=this.sample(o,c)){let h=s,u=n;for(let d=0;d<10;d++){let f=.5*(h+u);e.y+t.y*f<=this.sample(e.x+t.x*f,e.z+t.z*f)?u=f:h=f}return{x:e.x+t.x*u,y:e.y+t.y*u,z:e.z+t.z*u,t:u}}if(l>this.max&&t.y>=0)break;s=n,n+=Math.max(this.cell,n*.01)}return null}};var Pc=`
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
`,ji=`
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
`,Lc=`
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
`;var qi=128,Ot=qi+1;function Cm(r){let e=new Qt(r.mips[0].data,r.w,r.h,In,ui);return e.mipmaps=r.mips.map(t=>({data:t.data,width:t.w,height:t.h})),e.generateMipmaps=!1,e.minFilter=St,e.magFilter=lt,e.needsUpdate=!0,e}var iM=`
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
`;function Pm(r){let e=new Ai({color:16777215,roughness:.95,metalness:0,side:Pt});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
`+Pc+ji+Lc).replace("#include <map_fragment>",iM).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * mix(1.0, 0.3, tWet);").replace("#include <normal_fragment_begin>",`float faceDirection = 1.0;
vec3 normal = normalize((viewMatrix * vec4(tNW, 0.0)).xyz);
vec3 nonPerturbedNormal = normal;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},e.customProgramCacheKey=()=>"sg-terrain-7",e.shadowSide=ei,e}function nM(){let r=new Nr;return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aSkirt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += aSkirt;`)},r.customProgramCacheKey=()=>"sg-terrain-depth-1",r}function Rm(r=1){let e=qi/r,t=new Uint16Array(e*e*6+4*e*6),i=0;for(let a=0;a<qi;a+=r)for(let o=0;o<qi;o+=r){let l=a*Ot+o,c=l+r,h=l+r*Ot,u=h+r;t[i++]=l,t[i++]=h,t[i++]=c,t[i++]=c,t[i++]=h,t[i++]=u}let n=Ot*Ot,s=[a=>a,a=>qi*Ot+a,a=>a*Ot,a=>a*Ot+qi];for(let a=0;a<4;a++)for(let o=0;o<qi;o+=r){let l=s[a](o),c=s[a](o+r),h=n+a*Ot+o,u=h+r;t[i++]=l,t[i++]=h,t[i++]=c,t[i++]=c,t[i++]=h,t[i++]=u}return new De(t,1)}var Ic=class{constructor(e,t){this.hf=e,this.material=t,this.group=new ut,this.group.name="terrain",this.K=1.2,this.cap=260,this.frame=0,this.nodes=new Map,this.visible=[],this.stats={patches:0,cached:0,queued:0,built:0},this.index=Rm(),this.stride=1,this.index2=null;let i=new Int8Array((Ot*Ot+4*Ot)*3);for(let a=1;a<i.length;a+=3)i[a]=127;this.normal=new De(i,3,!0),this.depthMaterial=nM(),this.skirtAttr=[];let n=Math.max(e.w-1,e.h-1);this.maxLevel=Math.min(Math.max(0,Math.ceil(Math.log2(n/qi))),e.mips.length-1);let s=qi<<this.maxLevel;this.roots=[];for(let a=0;a*s<e.h-1;a++)for(let o=0;o*s<e.w-1;o++){let l=this.node(this.maxLevel,o,a);this.build(l),this.roots.push(l)}this._frustum=new Fi,this._m=new Pe,this._queue=[]}node(e,t,i){let n=e*1048576+i*1024+t,s=this.nodes.get(n);if(s)return s;let a=this.hf,o=qi<<e,l=t*o,c=i*o,h=Math.min(l+o,a.w-1),u=Math.min(c+o,a.h-1),[d,f]=a.range(l,c,h,u),p=a.x0+(l+.5)*a.cell,x=a.z0+(c+.5)*a.cell,g=a.x0+(h+.5)*a.cell,m=a.z0+(u+.5)*a.cell;return s={key:n,k:e,i:t,j:i,c0:l,r0:c,size:o*a.cell,mesh:null,kids:null,used:0,queued:-1,box:new li(new P(p,d,x),new P(g,f,m))},this.nodes.set(n,s),s}kidsOf(e){if(e.kids)return e.kids;let t=qi<<e.k-1,i=[];for(let n=0;n<2;n++)for(let s=0;s<2;s++){let a=e.i*2+s,o=e.j*2+n;a*t<this.hf.w-1&&o*t<this.hf.h-1&&i.push(this.node(e.k-1,a,o))}return e.kids=i}build(e){let t=this.hf,i=t.w,n=t.h,s=t.cell,a=1<<e.k,o=t.mips[0].data,l=new Float32Array((Ot*Ot+4*Ot)*3),c=0,h=1/0,u=-1/0;for(let m=0;m<Ot;m++){let b=Math.min(e.r0+m*a,n-1),y=t.z0+(b+.5)*s;for(let _=0;_<Ot;_++){let S=Math.min(e.c0+_*a,i-1),M=e.k===0?o[b*i+S]:t.sampleMip(e.k,S,b);l[c++]=t.x0+(S+.5)*s,l[c++]=M,l[c++]=y,M<h&&(h=M),M>u&&(u=M)}}let d=3*a*s+1,f=[m=>m,m=>qi*Ot+m,m=>m*Ot,m=>m*Ot+qi];for(let m=0;m<4;m++)for(let b=0;b<Ot;b++){let y=f[m](b)*3;l[c++]=l[y],l[c++]=l[y+1]-d,l[c++]=l[y+2]}if(!this.skirtAttr[e.k]){let m=new Float32Array(Ot*Ot+4*Ot);m.fill(d,Ot*Ot),this.skirtAttr[e.k]=new De(m,1)}let p=new Ge;p.setAttribute("position",new De(l,3)),p.setAttribute("normal",this.normal),p.setAttribute("aSkirt",this.skirtAttr[e.k]),p.setIndex(this.stride===2?this.index2:this.index);let x=e.box;p.boundingBox=new li(new P(x.min.x,h-d,x.min.z),new P(x.max.x,u,x.max.z)),p.boundingSphere=p.boundingBox.getBoundingSphere(new bi);let g=new Be(p,this.material);g.matrixAutoUpdate=!1,g.castShadow=g.receiveShadow=!0,g.customDepthMaterial=this.depthMaterial,g.visible=!1,this.group.add(g),e.mesh=g,this.stats.cached++,this.stats.built++}setStride(e){if(e===this.stride)return;this.stride=e,e===2&&!this.index2&&(this.index2=Rm(2));let t=e===2?this.index2:this.index;for(let i of this.nodes.values())i.mesh&&i.mesh.geometry.setIndex(t)}update(e,t=5){this.frame++,this._m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(this._m);let i=[],n=this._queue,s=e.position;n.length=0;let a=l=>{l.used=this.frame;let c=l.box.distanceToPoint(s),h=this._frustum.intersectsBox(l.box);if(l.k>0&&c<(h?this.K:this.K*.3)*l.size){let u=this.kidsOf(l),d=!0;for(let f of u)f.mesh||(d=!1,f.queued!==this.frame&&(f.queued=this.frame,n.push({n:f,pri:c/l.size+(h?0:8)})));if(d){for(let f of u)a(f);return}}i.push(l)};for(let l of this.roots)a(l);let o=i.length!==this.visible.length;for(let l of this.visible)l.mesh.visible=!1;for(let l of i)!o&&l.shown!==this.frame-1&&(o=!0),l.mesh.visible=!0,l.shown=this.frame;if(this.visible=i,n.length){n.sort((h,u)=>h.pri-u.pri);let l=performance.now(),c=0;for(;c<n.length&&(c<1||performance.now()-l<t);)this.build(n[c++].n)}return this.stats.patches=i.length,this.stats.queued=n.length,this.frame%45===0&&this.stats.cached>this.cap&&this.evict(),o}warm(e,t){let i=performance.now();do this.update(e,12);while(this.stats.queued>0&&performance.now()-i<t)}evict(){let e=[];for(let t of this.nodes.values())!t.mesh||t.k===this.maxLevel||t.used>this.frame-90||t.kids&&t.kids.some(i=>i.mesh)||e.push(t);e.sort((t,i)=>t.used-i.used);for(let t of e){if(this.stats.cached<=this.cap*.8)break;this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.stats.cached--}}};var Dc=class{constructor(e,t,i){this.store=e,this.U=t,this.renderer=i,this.origin=e.manifest.frame.origin,this.tiles=[],this.layers=0,this.loading=0,this.heroFar=1100,this._last=0}async loadMacro(e=0){let t=this.store.manifest.imagery.macro[0],i;if(e&&t.w&&Math.max(t.w,t.h)>e){let o=e/Math.max(t.w,t.h);i={resizeWidth:Math.round(t.w*o),resizeHeight:Math.round(t.h*o),resizeQuality:"high"}}let n=await this.store.imageBitmap(t.asset,i),s=new _t(n);s.colorSpace=vt,s.flipY=!1,s.minFilter=St,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),s.needsUpdate=!0;let a=yi(t.bounds,this.origin);this.U.uMacro.value=s,this.U.uMacroRect.value.set(a.x0,a.z0,1/a.w,1/a.h)}initHero(e){let t=this.store.manifest.imagery.hero||[];if(this.tex&&(this.tex.dispose(),this.tex=null),this.U.uHeroInfo.value.z=0,!e||!t.length){this.layers=0;return}let n=yi(t[0].bounds,this.origin).w,s=1/0,a=1/0,o=-1/0,l=-1/0,c=t.map(d=>yi(d.bounds,this.origin));for(let d of c)s=Math.min(s,d.x0),a=Math.min(a,d.z0),o=Math.max(o,d.x0+d.w),l=Math.max(l,d.z0+d.h);this.cols=Math.round((o-s)/n),this.rows=Math.round((l-a)/n),this.px=t[0].w||1024,this.tiles=t.map((d,f)=>{let p=c[f];return{asset:d.asset,col:Math.round((p.x0-s)/n),row:Math.round((p.z0-a)/n),cx:p.x0+n/2,cz:p.z0+n/2,layer:-1,state:0}}),this.tile=n,this.layers=Math.min(e,this.tiles.length),this.slots=new Array(this.layers).fill(null);let h=this.tex=new Us(new Uint8Array(this.px*this.px*4*this.layers),this.px,this.px,this.layers);h.format=Xt,h.type=Lt,h.colorSpace=vt,h.minFilter=St,h.magFilter=lt,h.generateMipmaps=!0,h.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),h.needsUpdate=!0,this.indexData=new Uint8Array(this.cols*this.rows),this.indexTex&&this.indexTex.dispose();let u=this.indexTex=new Qt(this.indexData,this.cols,this.rows,In,Lt);u.needsUpdate=!0,this.U.uHero.value=h,this.U.uHeroIndex.value=u,this.U.uHeroGrid.value.set(s,a,1/n,this.heroFar),this.U.uHeroInfo.value.set(this.cols,this.rows,1),this._last=0}update(e,t,i){if(!this.layers||e-this._last<200)return;this._last=e;let n=this.tile/2,s=this.heroFar+this.tile;for(let l of this.tiles){let c=Math.hypot(Math.max(Math.abs(t.x-l.cx)-n,0),Math.max(Math.abs(t.z-l.cz)-n,0)),h=Math.hypot(Math.max(Math.abs(i.x-l.cx)-n,0),Math.max(Math.abs(i.z-l.cz)-n,0),Math.max(i.y-60,0));l.d=h>s?1/0:Math.min(c,h)}let a=this.tiles.filter(l=>l.d<1/0).sort((l,c)=>l.d-c.d).slice(0,this.layers),o=new Set(a);for(let l of a){if(l.state!==0||this.loading>=2)continue;let c=this.slots.indexOf(null);if(c<0){let h=-1;for(let d=0;d<this.layers;d++){let f=this.slots[d];f.state===2&&!o.has(f)&&(h<0||f.d>this.slots[h].d||!(f.d<1/0))&&(h=d)}if(h<0)break;let u=this.slots[h];this.indexData[u.row*this.cols+u.col]=0,this.indexTex.needsUpdate=!0,u.state=0,u.layer=-1,c=h}this.slots[c]=l,l.layer=c,l.state=1,this.load(l,this.tex)}}async load(e,t){this.loading++;try{let i=await this.store.imageBitmap(e.asset);if(t!==this.tex||this.slots[e.layer]!==e)return;let n=Tc(i);i.close();let s=this.px*this.px*4;t.image.data.set(n.data.length===s?n.data:n.data.subarray(0,s),e.layer*s),t.addLayerUpdate(e.layer),t.needsUpdate=!0,this.indexData[e.row*this.cols+e.col]=e.layer+1,this.indexTex.needsUpdate=!0,e.state=2}catch(i){console.warn("hero tile failed",e.asset,i),e.state=3}finally{this.loading--}}};var $r=class r extends Be{constructor(){let e=r.SkyShader,t=new mt({name:e.name,uniforms:Wr.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:ei,depthWrite:!1});super(new pn(1,1,1),t),this.isSky=!0}};$r.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new P},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Fc=new Pe,rd=new Pe,ad=new P,Nc=new P,on=new P,od=[new P,new P,new P,new P],ld=[new P,new P,new P,new P],Kr=[new P,new P,new P,new P,new P,new P,new P,new P],ls=2,sM=.1,kc=class extends _s{constructor(){super(new tn(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(ls+1).fill(0),this._cascadeData=[],this._viewportCount=ls,this._frameExtents.set(2,1);for(let e=0;e<ls;e++)this._cameras.push(new tn),this._matrices.push(new Pe),this._frustums.push(new Fi),this._cascadeData.push(new We);for(;this._viewports.length<ls;)this._viewports.push(new We)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let g=0;g<ls;g++)this._viewports[g].set(g+i,n,1-2*i,1-2*n);let s=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*n),o=Math.min(s,a),l=this.camera,c=t.near,h=Math.max(c+1e-6,Math.min(l.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let g=1;g<ls;g++){let m=g/ls,b=c+(h-c)*m,y=c>0?c*Math.pow(h/c,m):b;u[g]=(b+y)*.5}u[ls]=h,ad.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Nc.set(0,1,0),Math.abs(Nc.dot(ad))>.99&&Nc.set(0,0,1),Fc.lookAt(on.set(0,0,0),ad,Nc),rd.copy(Fc).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===bs?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let g=0;g<4;g++){let m=g===0||g===1?1:-1,b=g===0||g===3?1:-1,y=od[g].set(m,b,d).applyMatrix4(f),_=ld[g];t.isPerspectiveCamera===!0?_.copy(y).multiplyScalar(h/c):_.set(y.x,y.y,-h),y.applyMatrix4(rd),_.applyMatrix4(rd),p=Math.max(p,y.z,_.z)}p+=h;let x=l.near;for(let g=0;g<ls;g++){let m=g===0?u[0]:this._cascadeData[g-1].z,b=u[g+1],y=b-sM*(b-u[g]);this._cascadeData[g].set(g===0?-1e10:m,b,y,0);let _=(m-c)/(h-c),S=(b-c)/(h-c);on.set(0,0,0);for(let E=0;E<4;E++)Kr[E*2].lerpVectors(od[E],ld[E],_),Kr[E*2+1].lerpVectors(od[E],ld[E],S),on.add(Kr[E*2]).add(Kr[E*2+1]);on.multiplyScalar(1/8);let M=0,v=1/0;for(let E=0;E<8;E++)M=Math.max(M,Kr[E].distanceToSquared(on)),v=Math.min(v,Kr[E].z);let w=Math.sqrt(M);if(o>1){w/=1-1/o;let E=2*w/s,D=2*w/a;on.x=Math.round(on.x/E)*E,on.y=Math.round(on.y/D)*D}on.z=p+x,on.applyMatrix4(Fc);let C=this._cameras[g];C.position.copy(on),C.quaternion.setFromRotationMatrix(Fc),C.left=-w,C.right=w,C.top=w,C.bottom=-w,C.near=x,C.far=p-v+2*x,C.coordinateSystem=l.coordinateSystem,C._reversedDepth=l.reversedDepth,C.updateProjectionMatrix(),C.updateMatrixWorld(),this._updateMatrix(C,this._matrices[g],this._frustums[g],this._viewports[g])}}};var Uc=class extends rs{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};var uo=128,Oc=r=>.2126*r[0]+.7152*r[1]+.0722*r[2],zc=class{constructor(e,t,i,n){this.renderer=e,this.U=i,this.site=n,this.sky=new $r,this.sky.scale.setScalar(4e4),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky),this.envSky=new $r,this.envSky.scale.setScalar(1e3),this.envSky.material.uniforms.showSunDisc.value=0,this.envScene=new Qi,this.envScene.add(this.envSky),this.cubeRT=new er(uo,{type:Wi,generateMipmaps:!0,minFilter:St}),this.cubeCam=new Ms(1,5e3,this.cubeRT),i.uSkyCube.value=this.cubeRT.texture,this.sun=new Uc(16777215,1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.2,this.sun.shadow.radius=2,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=1500,t.add(this.sun),this.hemi=new Wa(16777215,4473924,1),t.add(this.hemi);let s=(h=>()=>{h=h+1831565813|0;let u=Math.imul(h^h>>>15,1|h);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296})(1117),a=new Float32Array(3600*3),o=new Float32Array(3600*3);for(let h=0;h<3600;h++){let u=s()*1.08-.08,d=Math.sqrt(1-u*u),f=s()*Math.PI*2,p=Math.pow(s(),6)*.9+.1,x=s();a.set([Math.cos(f)*d*15e3,u*15e3,Math.sin(f)*d*15e3],h*3),o.set([p*(.85+.15*x),p*.92,p*(1.05-.15*x)],h*3)}let l=new Ge;l.setAttribute("position",new De(a,3)),l.setAttribute("color",new De(o,3)),this.stars=new Zn(l,new Tn({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1})),this.stars.frustumCulled=!1,this.stars.renderOrder=-9,this.stars.visible=!1,t.add(this.stars);let c=document.createElement("canvas");c.width=c.height=128,this.moonCanvas=c,this.moon=new Bs(new ys({map:new Vi(c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1})),this.moon.scale.setScalar(620),this.moon.renderOrder=-8,this.moon.visible=!1,this.moon.frustumCulled=!1,t.add(this.moon),this.night=0,this.moonDir=new P(0,-1,0),this.dir=new P(0,1,0),this.elevation=1,this.azimuth=0,this.clouds={coverage:.38,density:.45},this.cover=.35,this.time=0,this.sunRatio=3.2,this.exposureBase=.2,this.changed=!0,this._buf=new Uint16Array(uo*uo*4),this._capAt=-1,this._dirty=!0,this._apply(Cc(Math.PI,60*Math.PI/180)),this._capture(),this.refSky=this._readTop(),this.refLum=Math.max(Oc(this.refSky),1e-4),this.sky.material.uniforms.sunPosition.value.set(0,1,0)}_syncUniforms(){let e=this.sky.material.uniforms,t=this.envSky.material.uniforms;for(let i of["turbidity","rayleigh","mieCoefficient","mieDirectionalG","cloudScale","cloudSpeed","cloudCoverage","cloudDensity","cloudElevation","time"])t[i].value=e[i].value;t.sunPosition.value.copy(e.sunPosition.value)}_apply(e){this.dir.set(e[0],e[1],e[2]).normalize();let t=this.sky.material.uniforms;t.sunPosition.value.copy(this.dir),t.turbidity.value=2.4,t.rayleigh.value=1.15,t.mieCoefficient.value=.004,t.mieDirectionalG.value=.82,t.cloudCoverage.value=this.clouds.coverage,t.cloudDensity.value=this.clouds.density,t.time.value=this.time}_capture(){this._syncUniforms();let e=this.renderer,t=e.toneMapping;e.toneMapping=rn,this.cubeCam.update(e,this.envScene),e.toneMapping=t}_readTop(){this.renderer.readRenderTargetPixels(this.cubeRT,0,0,uo,uo,this._buf,2);let e=this._buf,t=[0,0,0],i=0;for(let n=0;n<e.length;n+=16)t[0]+=Os.fromHalfFloat(e[n]),t[1]+=Os.fromHalfFloat(e[n+1]),t[2]+=Os.fromHalfFloat(e[n+2]),i++;return t.map(n=>Math.min(Math.max(n/i,0),50))}_drawMoon(e,t){let i=this.moonCanvas.getContext("2d"),n=54;i.clearRect(0,0,128,128);let s=i.createRadialGradient(64,64,n*.8,64,64,64);s.addColorStop(0,"rgba(200,215,255,0.25)"),s.addColorStop(1,"rgba(200,215,255,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),i.fillStyle="rgba(40,46,60,0.9)",i.beginPath(),i.arc(64,64,n,0,7),i.fill(),i.save(),i.beginPath(),i.arc(64,64,n,0,7),i.clip(),i.fillStyle="#f4f1e6";let a=1-2*e;i.beginPath(),i.arc(64,64,n,-Math.PI/2,Math.PI/2,!t),i.ellipse(64,64,Math.abs(a)*n,n,0,Math.PI/2,-Math.PI/2,a>0===t),i.fill(),i.fillStyle="rgba(150,145,130,0.35)";for(let[o,l,c]of[[50,50,9],[75,70,12],[60,82,6],[80,45,7]])i.beginPath(),i.arc(o,l,c,0,7),i.fill();i.restore(),this.moon.material.map.needsUpdate=!0}setTime(e){let t=Am(e,this.site.lat,this.site.lon);this.moonDir.fromArray(Cc(t.azimuth,t.elevation,this.site.gridConv)),this.moonInfo=t,this._drawMoon(t.fraction,t.waxing);let i=Ac(e,this.site.lat,this.site.lon);this.azimuth=i.azimuth,this.elevation=i.elevation,this._apply(Cc(i.azimuth,i.elevation,this.site.gridConv)),this._dirty=!0}_relight(){let e=this._readTop(),t=this.elevation,i=t*180/Math.PI,n=Math.max(Math.sin(t),0),s=v=>1/(Math.max(Math.sin(v),0)+.15*Math.pow(Math.max(v*180/Math.PI,0)+3.885,-1.253)),a=[.07,.125,.27],o=s(t),l=s(Math.PI/3),c=a.map(v=>Math.exp(-v*(o-l))),h=je.smoothstep(i,-1.2,2.5)*(1-.72*je.smoothstep(this.cover,.5,1)),u=this.sunRatio*Math.PI*this.refLum/Math.sin(Math.PI/3),d=c.map(v=>v*u*h);this.night=1-je.smoothstep(i,-12,-1);let f=this.dir;if(this.night>.5&&this.moonDir.y>.02){let v=u*.006*(.15+.85*this.moonInfo.fraction)*je.smoothstep(this.moonDir.y,.02,.2)*this.night*(1-.72*je.smoothstep(this.cover,.5,1));d=[.72*v,.82*v,1*v],f=this.moonDir}let p=Math.max(d[0],d[1],d[2],1e-6);this.sun.color.setRGB(d[0]/p,d[1]/p,d[2]/p),this.sun.intensity=p,this.sun.position.copy(f.y>.02?f:new P(f.x,.02,f.z).normalize()),this.sun.updateMatrixWorld();let x=[.012,.016,.028].map(v=>v*this.refLum/.3),g=e.map((v,w)=>Math.max(v,x[w])*Math.PI),m=Oc(g),b=g.map(v=>m+(v-m)*.55),y=Math.max(b[0],b[1],b[2]);this.hemi.color.setRGB(b[0]/y,b[1]/y,b[2]/y),this.hemi.intensity=y;let _=b.map((v,w)=>.2*(v+d[w]*n));this.hemi.groundColor.setRGB(_[0]/y,_[1]/y,_[2]/y),this.U.uSunDir.value.copy(this.sun.position),this.U.uSunColor.value.set(d[0],d[1],d[2]),this.U.uAmbient.value.set(b[0],b[1],b[2]);let S=Oc(b)+Oc(d)*n,M=Math.PI*this.refLum*(1+this.sunRatio);this.renderer.toneMappingExposure=this.exposureBase*je.clamp(Math.pow(M/Math.max(S,1e-4),.72),.8,5+6*this.night)*(1-.5*this.night),this.changed=!0}update(e,t,i){this.time=t,this.sky.position.copy(i.position),this.stars.position.copy(i.position),this.stars.visible=this.night>.02,this.stars.material.opacity=this.night*(1-.8*this.cover),this.moon.visible=this.moonDir.y>-.02&&this.night>.05,this.moon.position.copy(i.position).addScaledVector(this.moonDir,15e3),this.moon.material.opacity=Math.min(1,this.night*1.5),this.U.uNight&&(this.U.uNight.value=this.night),this.sky.material.uniforms.time.value=t,(this._dirty||t-this._capAt>1.5)&&(this._capture(),this._capAt=t,this._dirty&&(this._relight(),this._dirty=!1))}setWeather(e,t){this.cover=e,this.clouds.coverage=.04+.86*e,this.clouds.density=.3+.5*e;let i=this.sky.material.uniforms;i.cloudCoverage.value=this.clouds.coverage,i.cloudDensity.value=this.clouds.density,i.cloudSpeed.value=2e-5*(.4+t/6),this._dirty=!0}setShadows(e,t){let i=this.sun.shadow,n=e>0;n&&i.mapSize.x!==e&&(i.mapSize.set(e,e),i.map&&(i.map.dispose(),i.map=null)),this.sun.castShadow!==n&&(this.sun.castShadow=n),t&&(i.camera.far=t),this.changed=!0}};var fo=12,Lm=3;async function Im(r,e){let t=r.manifest,i=t.hydro,n=t.frame.origin.h;if(!i||!r.has(i.baseWse?.asset)||!r.has(i.fill?.asset)||!r.has(i.flow?.asset))return null;let s=i.baseWse,a=i.fill,[o,l,c]=await Promise.all([r.arrayBuffer(s.asset).then(m=>tr(m,s.w,s.h,s.scale,s.offset-n)),r.arrayBuffer(a.asset).then(m=>tr(m,a.w,a.h,a.scale,a.offset)),r.imageBitmap(i.flow.asset,{colorSpaceConversion:"none"})]),h=Tc(c).data,u=s.w,d=s.h,f=yi(s.bounds,t.frame.origin);rM(o,u,d,2);let p=new Float32Array(u*d*2),x=aM(l,u,d);for(let m=0;m<u*d;m++)p[m*2]=o[m],p[m*2+1]=x[m];let g=new Qt(p,u,d,an,ui);return g.minFilter=g.magFilter=lt,g.needsUpdate=!0,e.uHydro.value=g,e.uHydroRect.value.set(f.x0,f.z0,1/f.w,1/f.h),e.uWater.value.y=1,{w:u,h:d,rect:f,cell:f.w/u,wse:o,fill:l,flow:h,hasSpeed:!!i.flow.speed}}function rM(r,e,t,i){let n=new Float32Array(r.length);for(let s=0;s<i;s++){for(let a=0;a<t;a++)for(let o=0,l=a*e;o<e;o++,l++)n[l]=.25*r[o>0?l-1:l]+.5*r[l]+.25*r[o<e-1?l+1:l];for(let a=0;a<t;a++)for(let o=0,l=a*e;o<e;o++,l++)r[l]=.25*n[a>0?l-e:l]+.5*n[l]+.25*n[a<t-1?l+e:l]}}function aM(r,e,t){let i=new Float32Array(r.length),n=new Float32Array(r.length);for(let s=0;s<t;s++)for(let a=0,o=s*e;a<e;a++,o++)i[o]=Math.min(r[a>0?o-1:o],r[o],r[a<e-1?o+1:o]);for(let s=0;s<t;s++)for(let a=0,o=s*e;a<e;a++,o++)n[o]=Math.min(i[s>0?o-e:o],i[o],i[s<t-1?o+e:o]);return n}function oM(r){return()=>{r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function lM(r=256){let e=oM(20261115),t=Math.PI*2,i=(x,g,m,b)=>{let y=new Float32Array(r*r),_=new Float32Array(r*r),S=new Float32Array(r*r);for(let M=0;M<x;M++){let v=g+(m-g)*e()*e(),w=e()*t,C=Math.round(v*Math.cos(w)),E=Math.round(v*Math.sin(w));!C&&!E&&(C=1);let D=Math.pow(Math.hypot(C,E),-b),N=e()*t;for(let O=0;O<r;O++)for(let I=0;I<r;I++){let H=t*(C*I+E*O)/r+N,G=Math.sin(H)*D,B=O*r+I;y[B]+=Math.cos(H)*D,_[B]-=G*C,S[B]-=G*E}}return{hgt:y,sx:_,sy:S}},n=i(26,2,30,1.25),s=i(14,2,14,.9),a=0,o=1/0,l=-1/0;for(let x=0;x<r*r;x++)a+=n.sx[x]*n.sx[x]+n.sy[x]*n.sy[x],o=Math.min(o,n.hgt[x]),l=Math.max(l,n.hgt[x]);let c=.33/Math.sqrt(a/(2*r*r)),h=Array.from({length:r*r},(x,g)=>g).sort((x,g)=>s.hgt[x]-s.hgt[g]),u=new Float32Array(r*r);h.forEach((x,g)=>{u[x]=g/(r*r-1)});let d=new Uint8Array(r*r*4),f=x=>Math.max(0,Math.min(255,Math.round(x*255)));for(let x=0;x<r*r;x++)d[x*4]=f(n.sx[x]*c*.5+.5),d[x*4+1]=f(n.sy[x]*c*.5+.5),d[x*4+2]=f((n.hgt[x]-o)/(l-o)),d[x*4+3]=f(u[x]);let p=new Qt(d,r,r,Xt,Lt);return p.wrapS=p.wrapT=wn,p.minFilter=St,p.magFilter=lt,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,p}function cM(r){let{w:e,h:t,wse:i,fill:n,flow:s,cell:a}=r,o=e*t,l=new Float32Array(o),c=[],h=(x,g,m)=>{let b=Math.min(Math.max((m-x)/(g-x),0),1);return b*b*(3-2*b)};for(let x=1;x<t-1;x++)for(let g=1;g<e-1;g++){let m=x*e+g;if(n[m]>.6)continue;let b=Math.hypot(i[m+1]-i[m-1],i[m+e]-i[m-e])/(2*a);l[m]=Math.min(1,h(.002,.012,b)*.5+h(.05,.22,b)*.75),c.push(m)}let u=l.slice(),d=new Float32Array(o);for(let x=0;x<48;x++){for(let m of c){let b=s[m*4]/127.5-1,y=s[m*4+1]/127.5-1,_=Math.hypot(b,y)||1,S=m%e-b/_,M=(m/e|0)-y/_,v=Math.min(S|0,e-2),w=Math.min(M|0,t-2),C=S-v,E=M-w,D=w*e+v,N=(u[D]*(1-C)+u[D+1]*C)*(1-E)+(u[D+e]*(1-C)+u[D+e+1]*C)*E;d[m]=Math.max(l[m],.93*N)}let g=u;u=d,d=g}let f=new Uint8Array(o);for(let x of c)f[x]=Math.round(Math.min(u[x],1)*255);let p=new Qt(f,e,t,In,Lt);return p.minFilter=p.magFilter=lt,p.needsUpdate=!0,p}function hM(r,e,t=12){let{w:i,h:n}=r,s=Math.floor((i-1)/e)+1,a=Math.ceil((s-1)/t),o=[],l=new Int32Array(s*(Math.floor((n-1)/e)+1));for(let c=0;c<t;c++){l.fill(-1);for(let h of uM(r,e,c*a,Math.min((c+1)*a,s-1),l))o.push(h)}return o}function uM(r,e,t,i,n){let{w:s,h:a,wse:o,fill:l,rect:c,cell:h}=r,u=Math.floor((s-1)/e)+1,d=Math.floor((a-1)/e)+1,f=[],p=[],x=[],g=(y,_)=>{let S=_*u+y;return n[S]<0&&(n[S]=f.length/3,f.push(c.x0+(y*e+.5)*h,o[_*e*s+y*e],c.z0+(_*e+.5)*h)),n[S]};for(let y=0;y<d-1;y++)for(let _=t;_<i;_++){let S=1/0;for(let E=0;E<=e;E++){let D=(y*e+E)*s+_*e;for(let N=0;N<=e;N++)l[D+N]<S&&(S=l[D+N])}if(S>fo+.5)continue;let M=g(_,y),v=g(_+1,y),w=g(_,y+1),C=g(_+1,y+1);(S<=Lm?p:x).push(M,w,v,v,w,C)}let m=new De(new Float32Array(f),3),b=[];for(let[y,_]of[[p,!1],[x,!0]]){if(!y.length)continue;let S=new Ge;S.setAttribute("position",m),S.setIndex(new De(new Uint32Array(y),1)),S.computeBoundingSphere(),S.boundingSphere.radius+=fo+10,S.userData.high=_,b.push(S)}return b}var dM=`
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
}`,fM=`
#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vWp;
${Pc}${ji}${Lc}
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
}`,Bc=class{constructor(e,t){this.hy=e,this.U=t,t.uFlow.value=new Qt(new Uint8Array(e.flow.buffer,e.flow.byteOffset,e.flow.length),e.w,e.h,Xt,Lt),t.uFlow.value.minFilter=t.uFlow.value.magFilter=lt,t.uFlow.value.needsUpdate=!0,t.uFoam.value=cM(e),t.uWaves.value=lM(),t.uFlowP.value.y=e.hasSpeed?1:0;let i=Wr.clone(Ae.lights);Object.assign(i,t),this.material=new mt({uniforms:i,vertexShader:dM,fragmentShader:fM,lights:!0,transparent:!0,depthWrite:!1}),this.mesh=new ut,this.mesh.name="water";for(let n of hM(e,3)){let s=new Be(n,this.material);s.receiveShadow=!0,s.renderOrder=5,s.matrixAutoUpdate=!1,s.userData.high=n.userData.high,this.mesh.add(s)}this.setRise(0)}setRise(e){for(let t of this.mesh.children)t.userData.high&&(t.visible=e>Lm-.1)}minRise(e,t,i,n=20){let s=1/0;for(let f=-n;f<=n;f++)for(let p=-n;p<=n;p++)s=Math.min(s,e.sample(t+p,i+f));let{w:a,h:o,rect:l,cell:c,wse:h}=this.hy,u=Math.min(a-1,Math.max(0,Math.floor((t-l.x0)/c))),d=Math.min(o-1,Math.max(0,Math.floor((i-l.z0)/c)));return s+.08-h[d*a+u]}surfaceAt(e,t){let{w:i,h:n,rect:s,cell:a,wse:o,fill:l}=this.hy,c=Math.floor((e-s.x0)/a),h=Math.floor((t-s.z0)/a);if(c<0||h<0||c>=i||h>=n)return-1/0;let u=h*i+c,d=this.U.uWater.value.x;return l[u]<=Math.max(d,0)?o[u]+d:-1/0}};async function Dm(r,e,t){let i=r.manifest,n=i.terrain.context,s=i.imagery.context;if(!n||!r.has(n.asset))return null;let[a,o]=await Promise.all([r.arrayBuffer(n.asset).then(b=>tr(b,n.w,n.h,n.scale,n.offset-i.frame.origin.h)),s&&r.has(s.asset)?r.imageBitmap(s.asset):null]),l=yi(n.bounds,i.frame.origin),c=new Xr(a,n.w,n.h,l),h=new Ai({color:o?16777215:9079672,roughness:1,metalness:0});if(o){let b=new _t(o);b.colorSpace=vt,b.flipY=!1,b.minFilter=St,b.anisotropy=4,b.needsUpdate=!0,h.map=b}let u={value:new We(t.x0+6,t.z0+6,t.x0+t.w-6,t.z0+t.h-6)};h.onBeforeCompile=b=>{b.uniforms.uSkyCube=e.uSkyCube,b.uniforms.uHaze=e.uHaze,b.uniforms.uCore=u,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform vec4 uCore;
`+ji).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vWp.x > uCore.x && vWp.z > uCore.y && vWp.x < uCore.z && vWp.z < uCore.w) discard;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},h.customProgramCacheKey=()=>"sg-context-1";let d=new ut;d.name="context";let f=4,p=48,x=f*p,g=l.w/x,m=l.h/x;for(let b=0;b<f;b++)for(let y=0;y<f;y++){let _=new Float32Array((p+1)*(p+1)*3),S=new Float32Array((p+1)*(p+1)*2),M=new Uint16Array(p*p*6),v=0,w=0,C=0;for(let N=0;N<=p;N++)for(let O=0;O<=p;O++){let I=y*p+O,H=b*p+N,G=l.x0+I*g,B=l.z0+H*m;_[v++]=G,_[v++]=c.sample(G,B)-.6,_[v++]=B,S[w++]=I/x,S[w++]=H/x}for(let N=0;N<p;N++)for(let O=0;O<p;O++){let I=N*(p+1)+O,H=I+1,G=I+p+1,B=G+1;M[C++]=I,M[C++]=G,M[C++]=H,M[C++]=H,M[C++]=G,M[C++]=B}let E=new Ge;E.setAttribute("position",new De(_,3)),E.setAttribute("uv",new De(S,2)),E.setIndex(new De(M,1)),E.computeVertexNormals();let D=new Be(E,h);D.matrixAutoUpdate=!1,d.add(D)}return{group:d,hf:c}}function Fm(r){let e=document.createElement("canvas");e.width=e.height=128,r(e.getContext("2d"));let t=new Vi(e);return t.colorSpace=vt,t}var Hc=class{constructor(e,t,i,n){this.items=[],this.group=new ut,this.group.name="hotspots",e.add(this.group),this.labelRoot=i;let s=Fm(c=>{c.fillStyle="#0d2b2a",c.beginPath(),c.arc(64,64,46,0,7),c.fill(),c.lineWidth=9,c.strokeStyle="#ffffff",c.stroke(),c.fillStyle="#5eead4",c.beginPath(),c.arc(64,64,20,0,7),c.fill()}),a=Fm(c=>{c.lineWidth=7,c.strokeStyle="#5eead4",c.beginPath(),c.arc(64,64,58,0,7),c.stroke()}),o=new Vs(.5,.5,1,8,1,!0).translate(0,.5,0),l=new Ct({color:9434598,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1,fog:!1});for(let c of t){let h=new P().fromArray(c.position),u=new Be(o,l);u.position.copy(h);let d=(g,m)=>new Bs(new ys({map:g,transparent:!0,opacity:m,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1,fog:!1})),f=d(s,1),p=d(a,.8);f.renderOrder=21,p.renderOrder=20,u.renderOrder=19,this.group.add(u,f,p);let x=document.createElement("button");x.className="hs-label",x.type="button",x.textContent=c.title||c.id,x.addEventListener("click",g=>{g.stopPropagation(),n(c.id)}),i.appendChild(x),this.items.push({h:c,pos:h,beam:u,pin:f,ring:p,el:x,head:new P,sx:0,sy:0,on:!1})}this._v=new P,this.active=null}setVisible(e){this.group.visible=e,this.labelRoot.style.display=e?"":"none"}update(e,t,i,n){if(this.group.visible)for(let[s,a]of this.items.entries()){let o=e.position.distanceTo(a.pos),l=je.clamp(o*.045,3,90);a.head.copy(a.pos),a.head.y+=l,a.beam.scale.set(je.clamp(o*.0022,.12,5),l,je.clamp(o*.0022,.12,5)),a.pin.position.copy(a.head),a.ring.position.copy(a.head);let c=a.h.id===this.active?1.25:1;a.pin.scale.setScalar(.042*c);let h=(t*.55+s*.31)%1;a.ring.scale.setScalar(.042*c*(1+h*1.9)),a.ring.material.opacity=.85*(1-h)*(1-h);let u=this._v.copy(a.head).project(e);a.on=u.z>-1&&u.z<1&&Math.abs(u.x)<1.1&&Math.abs(u.y)<1.1,a.sx=(u.x*.5+.5)*i,a.sy=(-u.y*.5+.5)*n,a.el.style.display=a.on?"":"none",a.on&&(a.el.style.transform=`translate(${Math.round(a.sx+20)}px, ${Math.round(a.sy)}px) translateY(-50%)`),a.el.classList.toggle("active",a.h.id===this.active)}}pick(e,t,i=24){if(!this.group.visible)return null;let n=null,s=i;for(let a of this.items){let o=Math.hypot(a.sx-e,a.sy-t);a.on&&o<s&&(s=o,n=a.h.id)}return n}};function Nm(r,e,t){let i=document.createElement("canvas");i.width=r,i.height=e;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,r,e),n.globalCompositeOperation="lighter",n.lineCap=n.lineJoin="round",t(n);let s=new Vi(i);return s.flipY=!1,s.colorSpace=$t,s.minFilter=St,s.anisotropy=4,s}var Gc=(r,e,t,i,n,s)=>{r.moveTo((e[0]-n)*t,(e[1]-s)*i);for(let a=2;a<e.length;a+=2)r.lineTo((e[a]-n)*t,(e[a+1]-s)*i)},Vc=class{constructor(e,t,i){this.store=e,this.U=t,this.rect=i,this.vec=e.manifest.vectors||{},t.uOverlayRect.value.set(i.x0,i.z0,1/i.w,1/i.h)}has(e){return this.store.has(this.vec[e])}async roads(){return this._roads?this._roads:this._roads=(async()=>{let[e,t]=await Promise.all([this.has("roads")?this.store.json(this.vec.roads):null,this.has("trails")?this.store.json(this.vec.trails):null]),{x0:i,z0:n,w:s,h:a}=this.rect,o=1.5,l=Math.round(s/o),c=Math.round(a/o),h=l/s,u=c/a;this.U.uOverlay.value=Nm(l,c,d=>{let f=new Set(["motorway","trunk","primary","motorway_link","trunk_link"]);for(let p of e&&e.roads||[])d.strokeStyle=f.has(e.classes[p.c])?"#ff00ff":"#ff0000",d.lineWidth=Math.max(p.w||6,4.5)*h,d.beginPath(),Gc(d,p.p,h,u,i,n),d.stroke();d.strokeStyle="#00ff00";for(let p of t&&t.trails||[])d.lineWidth=Math.max(p.w||2,3.2)*h,d.beginPath(),Gc(d,p.p,h,u,i,n),d.stroke()})})()}async flood(){return this._flood?this._flood:this._flood=(async()=>{let e=await this.store.json(this.vec.floodZones),{x0:t,z0:i,w:n,h:s}=this.rect,a=3,o=Math.round(n/a),l=Math.round(s/a),c=o/n,h=l/s,u={x500:"#ff0000",sfha:"#00ff00",floodway:"#0000ff"};return this.U.uFlood.value=Nm(o,l,d=>{for(let f of e.zones||[])if(u[f.k]){d.fillStyle=u[f.k],d.beginPath(),Gc(d,f.p,c,h,t,i),d.closePath();for(let p of f.h||[])Gc(d,p,c,h,t,i),d.closePath();d.fill("evenodd")}}),e})()}},Wc=class{constructor(e,t,i){this.root=e,this.items=t.filter(n=>n.k!=="hotspot").map(n=>{let s=document.createElement("span");return s.className=`map-label k-${n.k}`,s.textContent=n.t,s.style.display="none",e.appendChild(s),{l:n,el:s,pos:new P(n.x,i(n.x,n.z)+4,n.z),on:!1,w:7*String(n.t).length+14}}).sort((n,s)=>n.l.pr-s.l.pr),this.visible=!1,this._v=new P,this._at=0,this.reach=[0,1e9,6e3,2600,1300,650]}setVisible(e){if(this.visible=e,!e)for(let t of this.items)t.el.style.display="none",t.on=!1}update(e,t,i,n){if(!this.visible)return;let s=n-this._at>150;s&&(this._at=n);let a=[];for(let o of this.items){if(!s&&!o.on)continue;let l=this._v.copy(o.pos).project(e),c=l.z>-1&&l.z<1&&Math.abs(l.x)<1&&Math.abs(l.y)<1,h=(l.x*.5+.5)*t,u=(-l.y*.5+.5)*i;if(c&&s){if(c=e.position.distanceTo(o.pos)<(this.reach[o.l.pr]||650)&&a.length<60,c){for(let d of a)if(Math.abs(d[0]-h)<(d[2]+o.w)/2&&Math.abs(d[1]-u)<18){c=!1;break}}c&&a.push([h,u,o.w])}(s||!c)&&c!==o.on&&(o.on=c,o.el.style.display=c?"":"none"),o.on&&(o.el.style.transform=`translate(${Math.round(h)}px, ${Math.round(u)}px) translate(-50%, -50%)`)}}};var km={type:"change"},hd={type:"start"},Om={type:"end"},jc=new En,Um=new Si,pM=Math.cos(70*je.DEG2RAD),si=new P,ki=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cd=1e-6,qc=class extends Ja{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:sn.ROTATE,MIDDLE:sn.DOLLY,RIGHT:sn.PAN},this.touches={ONE:gn.ROTATE,TWO:gn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Zt,this._lastTargetPosition=new P,this._quat=new Zt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pn,this._sphericalDelta=new Pn,this._scale=1,this._panOffset=new P,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new P,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gM.bind(this),this._onPointerDown=mM.bind(this),this._onPointerUp=xM.bind(this),this._onContextMenu=wM.bind(this),this._onMouseWheel=yM.bind(this),this._onKeyDown=_M.bind(this),this._onTouchStart=MM.bind(this),this._onTouchMove=SM.bind(this),this._onMouseDown=bM.bind(this),this._onMouseMove=vM.bind(this),this._interceptControlDown=EM.bind(this),this._interceptControlUp=TM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(km),this.update(),this.state=xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;si.copy(t).sub(this.target),si.applyQuaternion(this._quat),this._spherical.setFromVector3(si),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=ki:i>Math.PI&&(i-=ki),n<-Math.PI?n+=ki:n>Math.PI&&(n-=ki),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(si.setFromSpherical(this._spherical),si.applyQuaternion(this._quatInverse),t.copy(this.target).add(si),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=si.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=si.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(jc.origin.copy(this.object.position),jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jc.direction))<pM?this.object.lookAt(this.target):(Um.setFromNormalAndCoplanarPoint(this.object.up,this.target),jc.intersectPlane(Um,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cd||this._lastTargetPosition.distanceToSquared(this.target)>cd?(this.dispatchEvent(km),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ki/60*this.autoRotateSpeed*e:ki/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){si.setFromMatrixColumn(t,0),si.multiplyScalar(-e),this._panOffset.add(si)}_panUp(e,t){this.screenSpacePanning===!0?si.setFromMatrixColumn(t,1):(si.setFromMatrixColumn(t,0),si.crossVectors(this.object.up,si)),si.multiplyScalar(e),this._panOffset.add(si)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;si.copy(n).sub(this.target);let s=si.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/t.clientHeight),this._rotateUp(ki*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(n,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/t.clientHeight),this._rotateUp(ki*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function mM(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gM(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function xM(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Om),this.state=xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function bM(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case sn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=xt.DOLLY;break;case sn.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=xt.ROTATE}break;case sn.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(hd)}function vM(r){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function yM(r){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(r.preventDefault(),this.dispatchEvent(hd),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Om))}function _M(r){this.enabled!==!1&&this._handleKeyDown(r)}function MM(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case gn.ROTATE:if(this.enableRotate===!1){this.state=xt.NONE;break}this._handleTouchStartRotate(r),this.state=xt.TOUCH_ROTATE;break;case gn.PAN:if(this.enablePan===!1){this.state=xt.NONE;break}this._handleTouchStartPan(r),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case gn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=xt.TOUCH_DOLLY_PAN;break;case gn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(hd)}function SM(r){switch(this._trackPointer(r),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=xt.NONE}}function wM(r){this.enabled!==!1&&r.preventDefault()}function EM(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function TM(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ud=new Si,Xc=new nn,Yr=new be,dd=new P,$c=class extends qc{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:sn.PAN,MIDDLE:sn.DOLLY,RIGHT:sn.ROTATE},this.touches={ONE:gn.PAN,TWO:gn.DOLLY_ROTATE},this._panWorldStart=new P}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;ud.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();Yr.x=(e.clientX-i.left)/i.width*2-1,Yr.y=-((e.clientY-i.top)/i.height)*2+1,Xc.setFromCamera(Yr,this.object),Xc.ray.intersectPlane(ud,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let i=this.domElement.getBoundingClientRect();Yr.x=(e.clientX-i.left)/i.width*2-1,Yr.y=-((e.clientY-i.top)/i.height)*2+1,Xc.setFromCamera(Yr,this.object),Xc.ray.intersectPlane(ud,dd)&&(dd.sub(this._panWorldStart),this._panOffset.copy(dd).negate(),this.update())}};var AM=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Kc=class{constructor(e,t,i,n){this.camera=e,this.bounds=i,this.groundAt=n;let s=this.controls=new $c(e,t);s.enableDamping=!0,s.dampingFactor=.09,s.screenSpacePanning=!1,s.zoomToCursor=!0,s.minDistance=6,s.maxDistance=7e3,s.maxPolarAngle=Math.PI*.492,s.rotateSpeed=.55,s.zoomSpeed=1.1,s.listenToKeyEvents(window),this.clearance=1.7,this.fly=null,this._sph=new Pn,this._o=new P;let a=()=>{this.fly&&this._endFly(!1)};t.addEventListener("pointerdown",a),t.addEventListener("wheel",a,{passive:!0})}get target(){return this.controls.target}set(e,t){this.camera.position.fromArray(e),this.controls.target.fromArray(t),this._constrain(1),this.controls.update()}flyTo(e,t,i){let n=this.camera,s=this.controls.target.clone(),a=new P().fromArray(t),o=new Pn().setFromVector3(this._o.copy(n.position).sub(s)),l=new Pn().setFromVector3(this._o.fromArray(e).sub(a)),c=l.theta-o.theta;c-=Math.round(c/(2*Math.PI))*2*Math.PI;let h=s.distanceTo(a);this.fly={t:0,dur:je.clamp(1.3+h/900+Math.abs(Math.log(l.radius/o.radius))*.35,1.4,3.8),t0:s,t1:a,s0:o,s1:l,dth:c,bump:je.clamp(h/(o.radius+l.radius)*.55,0,1.6),onDone:i},this.controls.enabled=!1}_endFly(e){let t=this.fly;this.fly=null,this.controls.enabled=!0,this.controls.update(),t.onDone&&t.onDone(e)}northUp(){let e=this.controls.target,t=this._o.copy(this.camera.position).sub(e),i=Math.hypot(t.x,t.z);this.flyTo([e.x,e.y+t.y,e.z+Math.max(i,1)],[e.x,e.y,e.z])}heading(){let e=this.controls.target,t=this.camera.position;return(Math.atan2(e.x-t.x,-(e.z-t.z))*180/Math.PI+360)%360}_constrain(e){let t=this.controls.target,i=this.camera.position,n=this.bounds,s=je.clamp(t.x,n.x0,n.x1)-t.x,a=je.clamp(t.z,n.z0,n.z1)-t.z;(s||a)&&(t.x+=s,t.z+=a,i.x+=s,i.z+=a);let o=(this.groundAt(t.x,t.z)-t.y)*e;Math.abs(o)>.001&&(t.y+=o,i.y+=o);let l=this.groundAt(i.x,i.z)+this.clearance;i.y<l&&(i.y=l)}update(e,t=e){let i=this.camera,n=this.fly;if(n){n.t=Math.min(1,n.t+t/n.dur);let o=AM(n.t),l=this._sph;this.controls.target.lerpVectors(n.t0,n.t1,o),l.radius=Math.exp(je.lerp(Math.log(n.s0.radius),Math.log(n.s1.radius),o))*(1+n.bump*Math.sin(Math.PI*o)),l.theta=n.s0.theta+n.dth*o,l.phi=je.lerp(n.s0.phi,n.s1.phi,o),i.position.setFromSpherical(l).add(this.controls.target);let c=this.groundAt(i.position.x,i.position.z)+this.clearance;i.position.y<c&&(i.position.y=c),i.lookAt(this.controls.target),n.t>=1&&this._endFly(!0)}else this.controls.update(e),this._constrain(Math.min(1,e*6)),i.lookAt(this.controls.target);let s=i.position.y-this.groundAt(i.position.x,i.position.z),a=je.clamp(Math.min(s,i.position.distanceTo(this.controls.target))*.05,.3,20);Math.abs(a-i.near)>i.near*.08&&(i.near=a,i.updateProjectionMatrix())}};var ht=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function bn(r){return ht(r).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>").replace(/`([^`]+)`/g,"<code>$1</code>")}function Yc(r){return String(r||"").trim().split(/\n\s*\n/).map(e=>{let t=e.split(`
`).map(i=>i.trim()).filter(Boolean);return t.length?t.every(i=>/^[-*]\s+/.test(i))?"<ul>"+t.map(i=>`<li>${bn(i.replace(/^[-*]\s+/,""))}</li>`).join("")+"</ul>":t.every(i=>/^\d+[.)]\s+/.test(i))?"<ol>"+t.map(i=>`<li>${bn(i.replace(/^\d+[.)]\s+/,""))}</li>`).join("")+"</ol>":/^#{1,4}\s+/.test(t[0])&&t.length===1?`<h4>${bn(t[0].replace(/^#{1,4}\s+/,""))}</h4>`:`<p>${t.map(bn).join("<br>")}</p>`:""}).join("")}var RM=[{id:"imagery",label:"Imagery"},{id:"hillshade",label:"Hillshade"},{id:"water",label:"River"},{id:"hotspots",label:"Hotspots"},{id:"green",label:"Green season"},{id:"buildings",label:"Buildings",soon:!0},{id:"trees",label:"Trees",soon:!0},{id:"roads",label:"Roads",soon:!0},{id:"flood",label:"Flood zones",soon:!0},{id:"contours",label:"Contours",soon:!0},{id:"labels",label:"Labels",soon:!0}],CM=r=>{let e=Math.floor(r/60),t=Math.round(r%60);return`${(e+11)%12+1}:${String(t).padStart(2,"0")} ${e<12?"AM":"PM"}`},PM=["N","NE","E","SE","S","SW","W","NW"],fd=r=>typeof r=="string"?r:r&&typeof r=="object"?[r.label||r.title||r.what||r.name,r.note||r.body||r.text||r.detail||r.why].filter(Boolean).join(" — "):String(r??""),Jc=class{constructor(e,t,i,n){this.state=i,this.on=n,this.man=t,e.innerHTML=`
<div class="view"></div>
<div class="labels"></div>
<aside class="panel">
  <header>
    <div><h1>${ht(t.title||"Scene")}</h1><p class="sub">${ht(t.place||"")}</p></div>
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
<div class="stream" hidden></div>`;let s=p=>e.querySelector(p);this.view=s(".view"),this.labels=s(".labels"),this.card=s(".card"),this.stats=s(".stats"),this.needle=s(".c-needle"),this.loading=s(".loading"),this.panel=s(".panel");let a=s(".layers");this.rows={},this.legend=s(".legend");for(let p of RM){let x=document.createElement("label");x.className="layer"+(p.soon?" soon":""),x.innerHTML=`<input type="checkbox" ${p.soon?"disabled":""} ${i.layers[p.id]?"checked":""}><span class="sw"></span><span class="name">${ht(p.label)}</span>`,p.soon&&(x.title="Arrives when its data is in the scene"),p.id==="water"&&(this.waterRow=x),this.rows[p.id]=x,x.querySelector("input").addEventListener("change",g=>{i.layers[p.id]=g.target.checked,n.layer(p.id,g.target.checked)}),a.appendChild(x)}this.time=s("#ui-time"),this.timeOut=s("#ui-time-out"),this.date=s("#ui-date"),this.sunOut=s("#ui-sun"),this.time.addEventListener("input",()=>{i.minutes=+this.time.value,n.time()}),this.date.addEventListener("change",()=>{let p=this.date.value.split("-").map(Number);p.length===3&&p[0]&&([i.y,i.m,i.d]=p,n.time())}),s("#ui-now").addEventListener("click",()=>n.now()),this.rise=s("#ui-rise"),this.riseOut=s("#ui-rise-out"),this.speed=s("#ui-speed"),this.speedOut=s("#ui-speed-out");let o=()=>{i.live&&(i.live=!1,this.liveBox.checked=!1,n.live())};this.rise.addEventListener("input",()=>{i.rise=+this.rise.value,o(),this.syncRiver(),n.river()}),this.speed.addEventListener("input",()=>{i.speed=+this.speed.value,o(),this.syncRiver(),n.river()}),this.liveBox=s("#ui-live"),this.liveOut=s("#ui-live-out"),this.liveBox.checked=i.live,this.liveBox.addEventListener("change",()=>{i.live=this.liveBox.checked,n.live()}),this.clouds=s("#ui-clouds"),this.cloudsOut=s("#ui-clouds-out"),this.wind=s("#ui-wind"),this.windOut=s("#ui-wind-out"),this.clouds.addEventListener("input",()=>{i.clouds=+this.clouds.value,o(),this.syncSky(),n.sky()}),this.wind.addEventListener("input",()=>{i.wind=+this.wind.value,o(),this.syncSky(),n.sky()}),this.syncSky(),this.rise.addEventListener("dblclick",()=>{i.rise=0,this.syncRiver(),n.river()});let l=s(".places"),c=(p,x)=>{let g=document.createElement("button");g.type="button",g.className="chip",g.textContent=p,g.addEventListener("click",x),l.appendChild(g)};c("▶ Tour",()=>n.tour());for(let p of t.events||[]){let x=new Date(Date.parse(p.start)||0).toLocaleString("en-US",{timeZone:"America/Chicago",month:"long",year:"numeric"});p.label=`Flood of ${x}`,c(`▶ ${p.label}`,()=>n.replay(p.id)),l.lastChild.title=`${p.title} — an illustrative replay of the river, rain and sky`}c("Overview",()=>n.overview());for(let p of t.hotspots||[])c(p.title||p.id,()=>n.hotspot(p.id));this.tint=s("#ui-tint"),this.tint.addEventListener("click",p=>{let x=p.target.dataset.t;x!==void 0&&(i.tint=+x,this.syncTint(),n.tint())}),this.syncTint(),this.quality=s("#ui-quality"),this.quality.addEventListener("click",p=>{let x=p.target.dataset.q;x&&(i.quality=x,i.qualityChosen=!0,this.syncQuality(),n.quality())});let h=s("#ui-debug");h.checked=i.debug,h.addEventListener("change",()=>{i.debug=h.checked,this.stats.hidden=!i.debug,n.debug()}),this.stats.hidden=!i.debug,s("[data-act=collapse]").addEventListener("click",p=>{let x=this.panel.classList.toggle("collapsed");p.currentTarget.innerHTML=x?"+":"&#8722;"}),s(".compass").addEventListener("click",()=>n.north()),s("[data-act=help]").addEventListener("click",()=>n.help()),this.vrBtn=s("#ui-vr"),this.vrBtn.addEventListener("click",()=>n.vr()),this.measureBtn=s("#ui-measure"),this.measureHint=s("#ui-measure-hint"),this.measureBtn.addEventListener("click",()=>n.measure()),this.tourEl=s(".tourbar"),this.tourEl.addEventListener("click",p=>{let x=p.target.dataset.tour;x&&n.tourCtl(x)}),this.measureEl=s(".measure"),this.helpEl=s(".help"),this.presetEl=s("#ui-presets"),this.tlEl=s(".timeline"),this.tlSvg=s(".tl-chart"),this.histBtn=s("#ui-history"),this.histBtn.addEventListener("click",()=>n.timeline(!0)),this.tlEl.addEventListener("click",p=>{let x=p.target.closest("[data-tl]")?.dataset.tl;x==="close"&&n.timeline(!1),x==="play"&&n.tlPlay()});let u=p=>{let x=this.tlSvg.getBoundingClientRect();n.scrub(Math.min(Math.max((p.clientX-x.left)/x.width,0),1))};this.tlSvg.addEventListener("pointerdown",p=>{this.tlSvg.setPointerCapture(p.pointerId),this.tlDrag=!0,u(p)}),this.tlSvg.addEventListener("pointermove",p=>{this.tlDrag&&u(p)}),this.tlSvg.addEventListener("pointerup",()=>{this.tlDrag=!1}),this.rpEl=s(".replay"),this.rpSvg=s(".rp-chart"),this.evCard=s(".evcard"),this.rpEl.addEventListener("click",p=>{let x=p.target.closest("[data-rp]")?.dataset.rp;x&&n.replayCtl(x)});let d=(p,x)=>{let g=this.rpSvg.getBoundingClientRect();n.replaySeek(Math.min(Math.max((p.clientX-g.left)/g.width,0),1),x)};this.rpSvg.addEventListener("pointerdown",p=>{this.rpSvg.setPointerCapture(p.pointerId),this.rpDrag=!0,d(p,!1)}),this.rpSvg.addEventListener("pointermove",p=>{this.rpDrag&&d(p,!1)});let f=p=>{this.rpDrag&&(this.rpDrag=!1,d(p,!0))};if(this.rpSvg.addEventListener("pointerup",f),this.rpSvg.addEventListener("pointercancel",f),this.presetEl.addEventListener("click",p=>{let x=p.target.dataset.rise;x!==void 0&&n.preset(+x)}),s(".attr").textContent=(t.attribution||[]).join(" · "),t.stub){let p=s(".badge");p.hidden=!1,p.textContent="Stub terrain — procedural, not real data"}window.innerWidth<720&&(this.panel.classList.add("collapsed"),s("[data-act=collapse]").innerHTML="+"),this.syncRiver(),this.syncQuality()}syncTime(e,t){let i=this.state;this.time.value=i.minutes,this.timeOut.textContent=CM(i.minutes),this.date.value=`${i.y}-${String(i.m).padStart(2,"0")}-${String(i.d).padStart(2,"0")}`,this.sunOut.textContent=e>-.8?`Sun ${Math.round(e)}° up, ${PM[Math.round(t/45)%8]}`:"Sun below the horizon"}syncRiver(){let e=this.state;this.rise.value=e.rise,this.speed.value=e.speed,this.riseOut.textContent=Math.abs(e.rise)<.005?"base level":`${e.rise>0?"+":"−"}${Math.abs(e.rise).toFixed(2)} m`,this.speedOut.textContent=`${e.speed.toFixed(2)} m/s`}setRiverAvailable(e){e||(this.waterRow.classList.add("soon"),this.waterRow.title="No river data in this scene yet",this.waterRow.querySelector("input").disabled=!0,this.waterRow.querySelector("input").checked=!1,this.rise.disabled=this.speed.disabled=!0,this.rise.closest("section").querySelector(".note").textContent="This scene was packed before the river rasters (water surface, fill, flow) existed, so there is no water to draw yet.")}enableLayer(e,t){let i=this.rows[e];i.classList.remove("soon"),i.title=t||"",i.querySelector("input").disabled=!1}tip(e,t,i){let n=this.tipEl||(this.tipEl=this.view.parentElement.querySelector(".tip"));n.hidden=!e,e&&(n.textContent=e,n.style.transform=`translate(${Math.round(t+14)}px, ${Math.round(i-10)}px)`)}setPresets(e){this.presets=e,this.presetEl.innerHTML=e.map(t=>`<button type="button" class="chip small" data-rise="${t.rise}" title="${ht(t.title||"")}">${ht(t.label)}</button>`).join("")}setTimeline(e,t){this.tlChart=e,this.tlMaxLabel=t,this.histBtn.hidden=!1,this.tlSvg.innerHTML=this.chartSvg(e)+`<line class="tl-cursor" x1="0" x2="0" y1="0" y2="${e.h}"/>`}chartSvg(e){return`<path d="${e.band}" class="tl-band"/><path d="${e.line}" class="tl-line"/><circle cx="${e.max[0]}" cy="${e.max[1]}" r="3.5" class="tl-max"/><text x="${Math.min(e.max[0]+6,e.w-4)}" y="${Math.max(e.max[1]+4,11)}" class="tl-maxt" text-anchor="${e.max[0]>e.w*.7?"end":"start"}">${ht(this.tlMaxLabel||"")}</text>`}showTimeline(e){this.tlEl.hidden=!e}tlCursor(e,t,i,n){let s=this.tlSvg.querySelector(".tl-cursor");if(s){let a=(e*this.tlChart.w).toFixed(1);s.setAttribute("x1",a),s.setAttribute("x2",a)}this.tlEl.querySelector(".tl-date").textContent=t,this.tlEl.querySelector(".tl-val").textContent=i,this.tlEl.querySelector("[data-tl=play]").innerHTML=n?"&#10074;&#10074;":"&#9654;"}setLayerHelp(e){for(let[t,i]of Object.entries(e))this.rows[t]&&i&&(this.rows[t].title=String(i).replace(/[*_`#]/g,""));e.tint&&(this.tint.title=String(e.tint).replace(/[*_`#]/g,""))}tour(e,t){this.tourEl.hidden=e===null,e!==null&&(this.tourEl.querySelector(".tour-label").textContent=e,this.tourEl.querySelector("[data-tour=pause]").textContent=t?"Resume":"Pause")}replay(e,t,i){if(this.rpEl.hidden=!e,!e)return;let n=600,s=80,a=e.ms.length,o=e.t1-e.t0,l=Math.max(e.maxRise,t||0,1)*1.1,c=Math.max(e.maxRain,25),h=m=>(m-e.t0)/o*n,u=m=>s-3-Math.max(m,0)/l*(s-10);this.rpX=h;let d="";for(let m=0;m<a;m++){let b=e.rain[m];if(!(b>.05))continue;let y=h(m?(e.ms[m-1]+e.ms[m])/2:e.ms[0]),_=h(m<a-1?(e.ms[m]+e.ms[m+1])/2:e.ms[a-1]);d+=`M${y.toFixed(1)} 0h${Math.max(_-y-.6,.6).toFixed(1)}v${(b/c*s*.4).toFixed(1)}h${(-Math.max(_-y-.6,.6)).toFixed(1)}Z`}let f=e.ms.map((m,b)=>`${h(m).toFixed(1)},${u(e.rise[b]).toFixed(1)}`),p=`<path d="${d}" class="rp-rain"/><path d="M${h(e.ms[0]).toFixed(1)},${s} L${f.join(" L")} L${h(e.ms[a-1]).toFixed(1)},${s}Z" class="rp-area"/><polyline points="${f.join(" ")}" class="rp-line"/>`;t&&(p+=`<line x1="0" x2="${n}" y1="${u(t).toFixed(1)}" y2="${u(t).toFixed(1)}" class="rp-ref"/>`);for(let m of e.beats)p+=`<line x1="${h(m.ms).toFixed(1)}" x2="${h(m.ms).toFixed(1)}" y1="${s-5}" y2="${s}" class="rp-beat"/>`;p+=`<line class="rp-cursor" x1="0" x2="0" y1="0" y2="${s}"/>`,this.rpSvg.innerHTML=p;let x=t?`<span class="rp-reflab${u(t)<s*.3?" below":""}" style="top:${(u(t)/s*100).toFixed(1)}%">1 % flood (FEMA)</span>`:"",g=new Intl.DateTimeFormat("en-US",{timeZone:i,hour:"numeric",hourCycle:"h23"});for(let m=Math.ceil(e.t0/36e5)*36e5;m<e.t1;m+=36e5)+g.format(new Date(m))==0&&(x+=`<span class="rp-day" style="left:${(h(m)/n*100).toFixed(2)}%">${ht(new Date(m).toLocaleDateString("en-US",{timeZone:i,weekday:"short",month:"short",day:"numeric"}))}</span>`);this.rpEl.querySelector(".rp-marks").innerHTML=x}replayState(e,t,i,n,s,a){let o=this.rpSvg.querySelector(".rp-cursor");if(o){let f=(e*600).toFixed(1);o.setAttribute("x1",f),o.setAttribute("x2",f)}let l=this.rpEl.querySelector(".rp-date"),c=this.rpEl.querySelector(".rp-val"),h=this.rpEl.querySelector("[data-rp=play]");l.textContent!==t&&(l.textContent=t),c.textContent!==i&&(c.textContent=i);let u=this.rpEl.querySelector(".rp-gt");u.textContent!==(a||"")&&(u.textContent=a||"");let d=n?"Pause":"Play";h.getAttribute("aria-label")!==d&&(h.setAttribute("aria-label",d),h.innerHTML=n?"&#10074;&#10074;":"&#9654;"),this.rpEl.querySelector("[data-rp=speed]").textContent=`${s}×`}replayCard(e){if(!e){this.evCard.hidden=!0,this.evCard.innerHTML="";return}let t=n=>n&&typeof n.url=="string"&&/^https?:\/\//.test(n.url)?`<a href="${ht(n.url)}" target="_blank" rel="noopener noreferrer">${ht(n.label||n.url)}</a>`:n?ht(n.label||""):"",i=`<header><div><p class="kicker">Illustrative reconstruction</p><h2>${ht(e.title)}</h2><p class="sub">${ht(e.when)}</p></div><button class="icon-btn" data-act="evclose" aria-label="Hide caption" title="Hide caption">&#215;</button></header><div class="card-body">`;i+=Yc(e.caption||""),e.source&&(i+=`<p class="ev-src">Source: ${t(e.source)}</p>`),i+=`<details class="ev-method"${e.open?" open":""}><summary>How this replay was reconstructed</summary>${Yc(e.method||"")}${e.basis?`<p><strong>Peak:</strong> ${bn(e.basis)}</p>`:""}`,e.sources&&e.sources.length&&(i+='<h3>Sources</h3><ol class="sources">'+e.sources.map(n=>`<li>${t(n)}</li>`).join("")+"</ol>"),i+='<p class="note">One water level for the whole reach, not a hydraulic model; times and levels on this reach are estimates.</p></details></div>',this.evCard.innerHTML=i,this.evCard.hidden=!1,this.evCard.querySelector("[data-act=evclose]").addEventListener("click",()=>this.replayCard(null))}setMeasuring(e){this.measureBtn.classList.toggle("on",e),this.measureBtn.setAttribute("aria-pressed",e),this.measureHint.textContent=e?"Click two points on the ground":"",e||(this.measureEl.hidden=!0)}showMeasure(e){if(!e){this.measureEl.hidden=!0;return}let t=c=>Math.round(c/.3048).toLocaleString(),i=280,n=96,s=4,a=e.prof[e.prof.length-1][0]||1,o=Math.max(e.zmax-e.zmin,1),l=e.prof.map(([c,h])=>`${(s+c/a*(i-2*s)).toFixed(1)},${(n-s-(h-e.zmin)/o*(n-2*s)).toFixed(1)}`).join(" ");this.measureEl.innerHTML=`<header><h2>Measurement</h2><button class="icon-btn" data-act="mclose" aria-label="Close">&#215;</button></header>
<dl class="facts"><dt>Straight line</dt><dd>${e.horiz.toFixed(1)} m (${t(e.horiz)} ft)</dd><dt>Over the ground</dt><dd>${e.along.toFixed(1)} m</dd>
<dt>Elevation</dt><dd>${e.z0.toFixed(1)} → ${e.z1.toFixed(1)} m (${e.z1>=e.z0?"+":"−"}${Math.abs(e.z1-e.z0).toFixed(1)} m)</dd>
<dt>Range</dt><dd>${e.zmin.toFixed(1)} – ${e.zmax.toFixed(1)} m</dd><dt>Steepest</dt><dd>${e.maxSlope.toFixed(0)}°</dd></dl>
<svg class="profile" viewBox="0 0 ${i} ${n}" role="img" aria-label="Elevation profile"><polyline points="${s},${n-s} ${l} ${i-s},${n-s}" class="pf-area"/><polyline points="${l}" class="pf-line"/>
<text x="${s+2}" y="12" class="pf-t">${e.zmax.toFixed(0)} m</text><text x="${s+2}" y="${n-7}" class="pf-t">${e.zmin.toFixed(0)} m</text><text x="${i-s-2}" y="${n-7}" class="pf-t" text-anchor="end">${e.horiz.toFixed(0)} m</text></svg>
<p class="note">Elevations NAVD88 from the 1 m lidar ground (bare earth).</p>`,this.measureEl.hidden=!1,this.measureEl.querySelector("[data-act=mclose]").addEventListener("click",()=>this.on.measure(!1))}showHelp(e,t){if(!this.helpEl.hidden){this.helpEl.hidden=!0;return}let i=e||{},n=i.about||{},s=i.sources||[],a={imagery:"Imagery",elevation:"Elevation & slope tint",contours:"Contours",water:"River",buildings:"Buildings",trees:"Trees",roads_trails:"Roads & trails",flood_zones:"Flood zones"},o=`<header><h2>${ht(n.title||"About this scene")}</h2><button class="icon-btn" data-act="hclose" aria-label="Close">&#215;</button></header><div class="card-body">`;o+=Yc(n.body_md||""),i.layers_help&&(o+='<h3>Layers</h3><dl class="facts">'+Object.entries(i.layers_help).map(([l,c])=>`<dt>${ht(a[l]||l)}</dt><dd>${bn(fd(c))}</dd>`).join("")+"</dl>"),o+="<h3>Using the scene</h3><ul><li>Drag to pan, right-drag or two fingers to orbit, scroll to zoom; the compass turns north up.</li><li>Click a pin, or press ▶ Tour, for the stories; click a building for its height.</li>"+(t.events||[]).map(l=>`<li>▶ ${ht(l.label||l.title)} replays the event as an illustrative reconstruction: river level, rain, clouds, wind and sun hour by hour. Pause, change speed, drag the small hydrograph to scrub; End returns to live conditions.</li>`).join("")+"<li>Measure draws a line between two clicks with its elevation profile.</li><li>The address bar keeps the current view — copy it to share.</li></ul>",i.glossary&&i.glossary.length&&(o+='<h3>Glossary</h3><dl class="facts gloss">'+i.glossary.map(l=>`<dt>${ht(l.term)}</dt><dd>${bn(l.definition||"")}</dd>`).join("")+"</dl>"),s.length&&(o+='<h3>Sources</h3><ol class="sources">'+s.map(l=>{let c=typeof l.url=="string"&&/^https?:\/\//.test(l.url)?l.url:null,h=ht(l.title||l.id);return`<li>${c?`<a href="${ht(c)}" target="_blank" rel="noopener noreferrer">${h}</a>`:h}${l.publisher?` <span class="muted">— ${ht(l.publisher)}</span>`:""}</li>`}).join("")+"</ol>"),o+='<h3>Data and credits</h3><ul class="sources">'+(t.attribution||[]).map(l=>`<li>${ht(l)}</li>`).join("")+"<li>Tree and bridge models: made for this scene in Blender</li><li>Rendering: three.js r187 (MIT licence)</li></ul>",t.packed&&(o+=`<p class="muted">Scene packed ${ht(t.packed)}. Flood levels and the river are illustrative, not a hydraulic model.</p>`),this.helpEl.innerHTML=o+"</div>",this.helpEl.hidden=!1,this.helpEl.querySelector("[data-act=hclose]").addEventListener("click",()=>{this.helpEl.hidden=!0})}syncTint(){for(let e of this.tint.children)e.classList.toggle("on",+e.dataset.t===(this.state.tint||0))}setLegend(e){this.legend.hidden=!e,this.legend.innerHTML=e||""}syncSky(){let e=this.state;this.clouds.value=e.clouds,this.wind.value=e.wind,this.cloudsOut.textContent=`${Math.round(e.clouds)} %`,this.windOut.textContent=`${Math.round(e.wind)} mph`}syncLive(e){this.liveBox.checked=this.state.live,this.liveText=e;let t=[e.gauge,e.weather].filter(Boolean).map(ht);this.liveOut.innerHTML=t.length?`${t.join("<br>")}<br><span class="muted">${ht(e.source==="live"?"Live: USGS Water Data, Open-Meteo":"Source: "+e.source)}${this.state.live?"":" — not applied (manual sliders)"}</span>`:ht(e.source==="loading"?"Checking…":"Live data unavailable — using the sliders.")}syncQuality(){for(let e of this.quality.children)e.classList.toggle("on",e.dataset.q===this.state.quality)}setCompass(e){this.needle.setAttribute("transform",`rotate(${(-e).toFixed(1)})`)}setStats(e){this.stats.textContent=e}setLoading(e,t){if(e===null){this.loading.remove();return}this.loading.isConnected&&(this.loading.querySelector("p").textContent=e,t!==void 0&&(this.loading.querySelector(".bar i").style.width=`${Math.round(t*100)}%`))}setStream(e){let t=this.view.parentElement.querySelector(".stream");t.hidden=!e,e&&(t.textContent=e)}hideCard(){this.card.hidden=!0,this.card.innerHTML=""}showCard(e,t,i){let n=t||{},s=i&&i.sources||n.sources||[],a=[],o=h=>{if(!h)return"";let u=a.indexOf(h);return u<0&&(a.push(h),u=a.length-1),`<sup class="ref">${u+1}</sup>`},l=`<header><div><h2>${ht(n.title||e.title||e.id)}</h2>${n.subtitle?`<p class="sub">${ht(n.subtitle)}</p>`:""}</div><button class="icon-btn" data-act="close" aria-label="Close" title="Close">&#215;</button></header><div class="card-body">`;t||(l+='<p class="placeholder">The write-up for this place is still being researched. The marker shows where it is; the text will appear here once it has sources.</p>'),n.summary&&(l+=`<p class="summary">${bn(n.summary)}</p>`),e.live&&this.presets&&this.presets.length&&(l+=`<div class="presets">${this.presets.map(h=>`<button type="button" class="chip small" data-rise="${h.rise}" title="${ht(h.title||"")}">${ht(h.label)}</button>`).join("")}</div><p class="note">Flood levels are illustrative: one level for the whole reach, not a hydraulic model.</p>`),e.live&&this.tlChart&&(l+=`<div class="card-tl" title="Click to scrub the gauge record"><svg viewBox="0 0 ${this.tlChart.w} ${this.tlChart.h}" preserveAspectRatio="none" class="tl-chart small">${this.chartSvg(this.tlChart)}</svg></div><button type="button" class="chip small" data-act="tl">Open the gauge time machine ▸</button>`),e.live&&(l+=`<p class="live">${this.liveText&&this.liveText.gauge?ht(this.liveText.gauge)+(this.liveText.source==="live"?"":" — "+ht(this.liveText.source)):"No gauge reading available right now."}</p>`);for(let h of n.sections||[])l+=`<h3>${ht(h.heading||"")}</h3>${Yc(h.body_md||h.body||"")}`;n.facts&&n.facts.length&&(l+='<h3>Facts</h3><dl class="facts">'+n.facts.map(h=>`<dt>${ht(h.label)}</dt><dd>${bn(String(h.value??""))}${o(h.source_id)}</dd>`).join("")+"</dl>"),n.look_for&&n.look_for.length&&(l+="<h3>Look for</h3><ul>"+n.look_for.map(h=>`<li>${bn(fd(h))}</li>`).join("")+"</ul>"),n.illustrative&&n.illustrative.length&&(l+='<h3>Illustrative in this scene</h3><ul class="illus">'+n.illustrative.map(h=>`<li>${bn(fd(h))}</li>`).join("")+"</ul>"),a.length&&(l+='<h3>Sources</h3><ol class="sources">'+a.map(h=>{let u=s.find(x=>x.id===h)||{title:h},d=ht(u.title||u.name||u.publisher||h),f=[u.publisher&&u.title?u.publisher:"",u.accessed?`accessed ${u.accessed}`:""].filter(Boolean).map(ht).join(", "),p=typeof u.url=="string"&&/^https?:\/\//.test(u.url)?u.url:null;return`<li>${p?`<a href="${ht(p)}" target="_blank" rel="noopener noreferrer">${d}</a>`:d}${f?` <span class="muted">(${f})</span>`:""}</li>`}).join("")+"</ol>"),l+="</div>",this.card.innerHTML=l,this.card.hidden=!1,this.card.querySelector("[data-act=close]").addEventListener("click",()=>this.on.closeCard());let c=this.card.querySelector(".card-tl svg");c&&c.addEventListener("click",h=>{let u=c.getBoundingClientRect();this.on.timeline(!0),this.on.scrub((h.clientX-u.left)/u.width)}),this.card.querySelector("[data-act=tl]")?.addEventListener("click",()=>this.on.timeline(!0)),this.card.querySelectorAll("[data-rise]").forEach(h=>h.addEventListener("click",()=>this.on.preset(+h.dataset.rise))),this.card.querySelector(".card-body").scrollTop=0}};var zm="sg3d.live.v1",LM=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],vn=r=>r==null||r===""||!Number.isFinite(+r)?null:+r,Zc=class{constructor(e,t,i){this.man=e,this.store=t,this.tz=i,this.data={gauge:null,weather:null},this.source="loading"}async fetchAll(){let e=this.man.live||{},t=[];if(e.usgs&&e.usgs.sites&&e.usgs.sites.length&&t.push(fetch(`${e.usgs.base}/collections/latest-continuous/items?monitoring_location_id=USGS-${e.usgs.sites[0]}&f=json`).then(s=>s.json()).then(s=>{let a={site:e.usgs.sites[0]};for(let o of s.features||[]){let l=o.properties||{};l.parameter_code==="00065"&&(a.stage_ft=vn(l.value),a.stage_time=l.time),l.parameter_code==="72254"&&(a.velocity_fps=vn(l.value),a.velocity_time=l.time)}return["gauge",a.stage_ft===void 0&&a.velocity_fps===void 0?null:a]})),e.weather){let s=`latitude=${e.weather.lat}&longitude=${e.weather.lon}&current=temperature_2m,relative_humidity_2m,precipitation,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code,is_day&wind_speed_unit=mph&temperature_unit=fahrenheit&timezone=${encodeURIComponent(this.tz)}`;t.push(fetch(`${e.weather.base}?${s}`).then(a=>a.json()).then(a=>{let o=a.current;return["weather",o?{time:o.time,temp_f:vn(o.temperature_2m),humidity:vn(o.relative_humidity_2m),precip_mm:vn(o.precipitation),cloud:vn(o.cloud_cover),wind_mph:vn(o.wind_speed_10m),wind_dir:vn(o.wind_direction_10m),gust_mph:vn(o.wind_gusts_10m),code:vn(o.weather_code),is_day:vn(o.is_day)}:null]}))}let i=await Promise.allSettled(t),n={fetched:Date.now()};for(let s of i)s.status==="fulfilled"&&s.value[1]&&(n[s.value[0]]=s.value[1]);if(!n.gauge&&!n.weather)throw new Error("no live data reachable");return n}async load(e=!1){let t=null;try{t=JSON.parse(localStorage.getItem(zm)||"null")}catch{}if(t&&!e&&Date.now()-t.fetched<9e5)return this.data=t,this.source="live",this.data;try{let i=await this.fetchAll();t&&(i.gauge=i.gauge||t.gauge,i.weather=i.weather||t.weather),this.data=i,this.source="live";try{localStorage.setItem(zm,JSON.stringify(i))}catch{}}catch{let n=this.man.live&&this.store.has(this.man.live.snapshot)?await this.store.json(this.man.live.snapshot).catch(()=>null):null;t&&(!n||t.fetched>n.fetched)?(this.data=t,this.source="saved earlier (offline)"):n?(this.data=n,this.source="snapshot from when this file was built (offline)"):this.source="unavailable"}return this.data}time(e){if(!e)return"";let t=new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?e:e+":00");return isNaN(t)?"":t.toLocaleString("en-US",{timeZone:/[zZ]|[+-]\d\d:?\d\d$/.test(e)?this.tz:void 0,hour:"numeric",minute:"2-digit",month:"short",day:"numeric"})}describe(){let e=this.data.gauge,t=this.data.weather,i={gauge:"",weather:"",source:this.source};if(e){let n=[];if(e.stage_ft!==void 0&&e.stage_ft!==null&&n.push(`${e.stage_ft.toFixed(2)} ft (${this.time(e.stage_time)})`),e.velocity_fps!==void 0&&e.velocity_fps!==null){let s=e.velocity_time&&e.stage_time&&new Date(e.stage_time)-new Date(e.velocity_time)>108e5;n.push(`${e.velocity_fps.toFixed(2)} ft/s${s?` (older: ${this.time(e.velocity_time)})`:""}`)}i.gauge=`USGS ${e.site}: ${n.join(" · ")}`}return t&&(i.weather=`${Math.round(t.temp_f)} °F · wind ${Math.round(t.wind_mph)} mph ${LM[Math.round((t.wind_dir||0)/22.5)%16]} · clouds ${Math.round(t.cloud)} %`),i}};var Qc=class{constructor(e,t){this.store=e,this.man=t,this.ok=!1}async load(){let e=this.man.live||{};if(!this.store.has(e.history))return!1;let t=this.h=await this.store.json(e.history);this.daily=t.daily.map(i=>({t:Date.parse(i[0]+"T18:00:00Z")/1e3,max:i[1],min:i[2],vmax:i[3],vmin:i[4],date:i[0]})),this.recent=t.recent.map(i=>({t:i[0],s:i[1],v:i[2]})),this.max=t.max,this.ok=!0;try{await this.topUp(e.usgs.base,t.site)}catch{}return!0}async topUp(e,t){let i=new Date((this.recent.length?this.recent[this.recent.length-1].t:this.h.end)*1e3+1e3).toISOString(),n=async c=>{let h=[],u=`${e}/collections/continuous/items?monitoring_location_id=USGS-${t}&parameter_code=${c}&datetime=${i}/..&limit=5000&properties=time,value&f=json`;for(let d=0;d<3&&u;d++){let f=await(await fetch(u)).json();for(let x of f.features||[]){let g=+x.properties.value,m=Date.parse(x.properties.time)/1e3;Number.isFinite(g)&&Number.isFinite(m)&&h.push([m,g])}let p=(f.links||[]).find(x=>x.rel==="next");u=p&&(f.features||[]).length?p.href:null}return h},[s,a]=await Promise.all([n("00065"),n("72254")]);if(!s.length)return;let o=new Map(a.map(([c,h])=>[Math.floor(c/900),h]));for(let[c,h]of s.sort((u,d)=>u[0]-d[0]))this.recent.push({t:c,s:h,v:o.get(Math.floor(c/900))??null}),h>this.max.stage&&(this.max={t:c,stage:h});let l=this.recent[this.recent.length-1].t-14*86400;this.recent=this.recent.filter(c=>c.t>=l),this.live=!0}get start(){return this.daily.length?this.daily[0].t-43200:this.recent[0].t}get end(){return this.recent.length?this.recent[this.recent.length-1].t:this.daily[this.daily.length-1].t}at(e){let t=this.recent;if(t.length&&e>=t[0].t){let n=0,s=t.length-1;for(;s-n>1;){let h=n+s>>1;t[h].t<=e?n=h:s=h}let a=t[n],o=t[s],l=o.t>a.t?Math.min(Math.max((e-a.t)/(o.t-a.t),0),1):0,c=null;for(let h=n;h>=Math.max(0,n-200);h--)if(t[h].v!==null){c=t[h].v;break}return{stage:a.s+(o.s-a.s)*l,vel:c,exact:!0}}let i=this.daily[0];for(let n of this.daily)Math.abs(n.t-e)<Math.abs(i.t-e)&&(i=n);return{stage:i.max,vel:i.vmax,exact:!1,date:i.date}}chart(e,t){let i=this.start,n=this.end,s=[...this.daily.map(x=>[x.max,x.min]),...this.recent.map(x=>[x.s,x.s])].flat().filter(Number.isFinite),a=Math.min(...s)-.1,o=Math.max(...s)+.1,l=x=>((x-i)/(n-i)*e).toFixed(1),c=x=>(t-(x-a)/(o-a)*t).toFixed(1),h=this.recent.length?this.recent[0].t:1/0,u=this.daily.filter(x=>x.t<h&&x.max!==null),d=this.recent.filter((x,g)=>g%3===0),f=[...u.map(x=>`${l(x.t)},${c(x.max)}`),...d.map(x=>`${l(x.t)},${c(x.s)}`)],p=[...u.map(x=>`${l(x.t)},${c(x.min)}`),...d.map(x=>`${l(x.t)},${c(x.s)}`)].reverse();return{band:`M${f.join("L")}L${p.join("L")}Z`,line:`M${f.join("L")}`,max:[+l(this.max.t),+c(this.max.stage)],lo:a,hi:o,t0:i,t1:n,w:e,h:t}}};var pd=new Float32Array(256).map((r,e)=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}),eh=class r{static async load(e,t){let i=e.manifest.buildings,n=await Ss(await e.arrayBuffer(i.asset));return new r(i,new Uint16Array(n),new Uint8Array(n),t)}constructor(e,t,i,n){this.count=e.count,this.ymin=new Float32Array(e.count).fill(1/0),this.ymax=new Float32Array(e.count).fill(-1/0),this.uPick={value:new be(-1,-1)};let s=this.material=new Ai({vertexColors:!0,roughness:.82,metalness:0});s.onBeforeCompile=a=>{a.uniforms.uPick=this.uPick,a.uniforms.uSkyCube=n.uSkyCube,a.uniforms.uHaze=n.uHaze,a.uniforms.uNight=n.uNight,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
`+ji).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},s.customProgramCacheKey=()=>"sg-buildings-2",this.group=new ut,this.group.name="buildings";for(let a of e.chunks){let o=a.n,l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Uint16Array(o);for(let f=0;f<o;f++){let p=(a.v0+f)*6,x=(a.v0+f)*12,g=a.min[0]+t[p]*a.scale[0],m=a.min[1]+t[p+1]*a.scale[1],b=a.min[2]+t[p+2]*a.scale[2];l[f*3]=g,l[f*3+1]=m,l[f*3+2]=b,c[f*3]=pd[i[x+6]],c[f*3+1]=pd[i[x+7]],c[f*3+2]=pd[i[x+8]];let y=h[f]=t[p+5];m<this.ymin[y]&&(this.ymin[y]=m),m>this.ymax[y]&&(this.ymax[y]=m)}let u=new Ge;u.setAttribute("position",new De(l,3)),u.setAttribute("color",new De(c,3)),u.setAttribute("aId",new De(h,1)),u.computeVertexNormals(),u.computeBoundingSphere();let d=new Be(u,s);d.castShadow=d.receiveShadow=!0,d.matrixAutoUpdate=!1,this.group.add(d)}this.ray=new nn}pick(e,t=1/0){this.ray.ray.copy(e),this.ray.far=t;let i=this.ray.intersectObjects(this.group.children,!1)[0];return i?i.object.geometry.attributes.aId.getX(i.face.a):-1}height(e){return e>=0?this.ymax[e]-this.ymin[e]:0}setHover(e){this.uPick.value.y=e}setSelected(e){this.uPick.value.x=e}};function md(r,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=r.getIndex(),n=r.getAttribute("position"),s=i?i.count:n.count,a=0,o=Object.keys(r.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),x=d*p;for(let m=0;m<s;m++){let b=i?i.getX(m):m,y="";for(let _=0,S=o.length;_<S;_++){let M=o[_],v=r.getAttribute(M),w=v.itemSize;for(let C=0;C<w;C++)y+=`${Math.trunc(v[u[C]](b)*p+x)},`}y in t?h.push(t[y]):(l.push(b),t[y]=a,h.push(a),a++)}let g=r.clone();for(let m in r.attributes)g.setAttribute(m,Bm(r.attributes[m],l,c));for(let m in r.morphAttributes)g.morphAttributes[m]=r.morphAttributes[m].map(b=>Bm(b,l,c));return g.setIndex(h),g}function gd(r,e){if(e===Du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Vr||e===oo){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===Vr)for(let s=1;s<=i;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Bm(r,e,t=new Map){let i=r.isInterleavedBufferAttribute,n=i?r.data:r,s=i?n.stride:r.itemSize,a=i?t.get(n):void 0;if(a===void 0){let l=new n.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=n.array[e[c]*s+h];a=i?new n.constructor(l,s,n.meshPerAttribute):new r.constructor(l,r.itemSize,r.normalized,r.meshPerAttribute),a.setUsage(n.usage),i&&t.set(n,a)}let o=i?new r.constructor(a,r.itemSize,r.offset,r.normalized):a;return o.name=r.name,i||(o.gpuType=r.gpuType),o}function Hm(r){let e=new Map,t=new Map,i=r.clone();return Gm(r,i,function(n,s){e.set(s,n),t.set(n,s)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let s=n,a=e.get(n),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Gm(r,e,t){t(r,e);for(let i=0;i<r.children.length;i++)Gm(r.children[i],e.children[i],t)}var Zr=class extends Cn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new th(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new th(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ud(t)})}load(e,t,i,n){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);a=as.resolveURL(c,this.path)}else a=as.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ur(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xm){try{a[rt.KHR_BINARY_GLTF]=new Od(e)}catch(u){n&&n(u);return}s=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new _d;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new zd(s,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new Bd;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new Hd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function IM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function jt(r,e,t){let i=r.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yd=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $a(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xa(h),c.distance=u;break;case"spot":c=new qa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),kn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},_d=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,i){let n=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],wi),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,vt))}return Promise.all(n)}},Md=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(s,s)}return Promise.all(n)}},wd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}},Ed=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},Ad=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],wi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,vt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},Rd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},Cd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(s[0],s[1],s[2],wi),Promise.all(n)}},Pd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(s[0],s[1],s[2],wi),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,vt)),Promise.all(n)}},Id=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},Dd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},Fd=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Nd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},kd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},th=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},Ud=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==ln.TRIANGLES&&c.mode!==ln.TRIANGLE_STRIP&&c.mode!==ln.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Pe,g=new P,m=new Zt,b=new P(1,1,1),y=new Jn(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),y.setMatrixAt(S,x.compose(g,m,b));let _=null;for(let S in l)if(S==="_COLOR_0"){let M=l[S];y.instanceColor=new Di(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(_===null){let v=y.geometry;_=new Ge,_.name=v.name;for(let w in v.attributes)_.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)_.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)_.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let M=l[S];_.setAttribute(S,new Di(M.array,M.itemSize,M.normalized))}Rt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Xm="glTF",po=12,Vm={JSON:1313821514,BIN:5130562},Od=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,po),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-po,s=new DataView(e,po),a=0;for(;a<n;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Vm.JSON){let c=new Uint8Array(e,po+a,o);this.content=i.decode(c)}else if(l===Vm.BIN){let c=po+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Vd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Vd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Jr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},o,c,wi,d)})})}},Bd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},ih=class extends An{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,b=1-g,y=m-d+u;for(let _=0;_!==o;_++){let S=a[x+_+o],M=a[x+_+l]*h,v=a[p+_+o],w=a[p+_]*h;s[_]=b*S+y*M+g*v+m*w}return s}},DM=new Zt,Gd=class extends ih{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return DM.fromArray(s).normalize().toArray(s),s}},ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wm={9728:Ut,9729:lt,9984:Dl,9985:Hr,9986:Js,9987:St},jm={33071:Ji,33648:Rr,10497:wn},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},FM={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Ds},bd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function NM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),r.DefaultMaterial}function ir(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function kn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kM(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function UM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OM(r){let e,t=r.extensions&&r.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vd(t.attributes):e=r.indices+":"+vd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+vd(r.targets[i]);return e}function vd(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Wd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var BM=new Pe,jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new IM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?(this.textureLoader=new Va(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return ir(s,o,n),kn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,a){i.load(as.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=xd[n.type],o=Jr[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new De(c,a,l))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=xd[n.type],c=Jr[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),b="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,y=t.cache.get(b);y||(x=new c(o,m*f,n.count*f/h),y=new zs(x,f/h),t.cache.add(b,y)),g=new vs(y,l,d%f/h,p)}else o===null?x=new c(n.count*l):x=new c(o,d,n.count*l),g=new De(x,l,p);if(n.sparse!==void 0){let m=xd.SCALAR,b=Jr[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,S=new b(a[1],y,n.sparse.count*m),M=new c(a[2],_,n.sparse.count*l);o!==null&&(g=new De(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,w=S.length;v<w;v++){let C=S[v];if(g.setX(C,M[v*l]),l>=2&&g.setY(C,M[v*l+1]),l>=3&&g.setZ(C,M[v*l+2]),l>=4&&g.setW(C,M[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let n=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Wm[d.magFilter]||lt,h.minFilter=Wm[d.minFilter]||St,h.wrapS=jm[d.wrapS]||wn,h.wrapT=jm[d.wrapT]||wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==lt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new _t(g);m.needsUpdate=!0,f(m)}),t.load(as.resolveURL(d,s.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),kn(d,a),d.userData.mimeType=a.mimeType||zM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Tn,Ti.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new en,Ti.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ai}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=n[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],wi),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Pt);let h=s.alphaMode||bd.OPAQUE;if(h===bd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===bd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ct&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Ct&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ct){let u=s.emissiveFactor;o.emissive=new He().setRGB(u[0],u[1],u[2],wi)}return s.emissiveTexture!==void 0&&a!==Ct&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,vt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),kn(u,s),t.associations.set(u,{materials:e}),s.extensions&&ir(n,u,s),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return qm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=OM(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=qm(new Ge,c,t),c.mode===ln.TRIANGLE_STRIP?d=d.then(f=>gd(f,oo)):c.mode===ln.TRIANGLE_FAN&&(d=d.then(f=>gd(f,Vr))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?NM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,b=c[f];if(g.mode===ln.TRIANGLES||g.mode===ln.TRIANGLE_STRIP||g.mode===ln.TRIANGLE_FAN||g.mode===void 0){let y=s.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new Aa(x,b):new Be(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ln.LINES)m=new Hs(x,b);else if(g.mode===ln.LINE_STRIP)m=new Gi(x,b);else if(g.mode===ln.LINE_LOOP)m=new Ca(x,b);else if(g.mode===ln.POINTS)m=new Zn(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&UM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),kn(m,s),g.extensions&&ir(n,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&ir(n,u[0],s),u[0];let d=new ut;s.extensions&&ir(n,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Gt(je.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new tn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),kn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Pe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ra(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],p=n.samplers[f.sampler],x=f.target,g=x.node,m=n.parameters!==void 0?n.parameters[p.input]:p.input,b=n.parameters!==void 0?n.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,_=d.length;y<_;y++){let S=d[y],M=f[y],v=p[y],w=x[y],C=g[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let E=i._createAnimationTracks(S,M,v,w,C);if(E)for(let D=0;D<E.length;D++)m.push(E[D])}let b=new kr(s,void 0,m);return kn(b,n),b})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,BM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Dr:c.length>1?h=new ut:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),kn(h,s),s.extensions&&ir(i,h,s),s.matrix!==void 0){let u=new Pe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new ut;i.name&&(s.name=n.createUniqueName(i.name)),kn(s,i),i.extensions&&ir(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?s.add(Hm(d)):s.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof Ti||d instanceof _t)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ws[s.path]===ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ws[s.path]){case ws.weights:h=is;break;case ws.rotation:h=Rn;break;case ws.translation:case ws.scale:h=ss;break;default:i.itemSize===1?h=is:h=ss;break}let u=n.interpolation!==void 0?FM[n.interpolation]:Fs,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+ws[s.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Wd(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof Rn?Gd:ih;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HM(r,e,t){let i=e.attributes,n=new li;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=Wd(Jr[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Wd(Jr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new bi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function qm(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in i){let o=Vd[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return st.workingColorSpace!==wi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),kn(r,e),HM(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?kM(r,e.targets,t):r})}var nh=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(n,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);b[y]=_>96?_-97:_>64?_-39:_+4}for(var S=0,y=0;y<m.length;++y)b[S++]=b[y]<60?i[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,S)}function l(m,b,y,_,S,M,v){var w=m.exports.sbrk,C=_+3&-4,E=w(C*S),D=w(M.length),N=new Uint8Array(m.exports.memory.buffer);N.set(M,D);var O=b(E,_,S,D,M.length);if(O==0&&v&&v(E,C,S),y.set(N.subarray(E,E+_*S)),w(E-w(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(y){var _=y.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(y),S=u.length;S<m;++S)u[S]=f(_);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(_)}function x(m,b,y,_,S){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(w,C){var E=new Uint8Array(y),D=++d;M.pending+=m,M.requests[D]={resolve:w,reject:C},M.object.postMessage({id:D,count:m,size:b,source:E,mode:_,filter:S},[E.buffer])})}function g(m){var b=m.data;self.ready.then(function(y){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);l(y,y.exports[b.mode],_,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,y,_,S){l(s,s.exports.meshopt_decodeVertexBuffer,m,b,y,_,s.exports[c[S]])},decodeIndexBuffer:function(m,b,y,_){l(s,s.exports.meshopt_decodeIndexBuffer,m,b,y,_)},decodeIndexSequence:function(m,b,y,_){l(s,s.exports.meshopt_decodeIndexSequence,m,b,y,_)},decodeGltfBuffer:function(m,b,y,_,S,M){l(s,s.exports[h[S]],m,b,y,_,s.exports[c[M]])},decodeGltfBufferAsync:function(m,b,y,_,S){return u.length>0?x(m,b,y,h[_],c[S]):a.then(function(){var M=new Uint8Array(m*b);return l(s,s.exports[h[_]],M,m,b,y,s.exports[c[S]]),M})}}})();var $m={live_oak:{base:.22,w:1,cone:0,lump:.2,squash:.85},cedar_elm:{base:.32,w:.92,cone:.15,lump:.18,squash:1},ashe_juniper:{base:.1,w:.85,cone:.55,lump:.26,squash:1},bald_cypress:{base:.22,w:.75,cone:.85,lump:.1,squash:1},pecan:{base:.38,w:.95,cone:.1,lump:.18,squash:1},sycamore:{base:.35,w:1,cone:.05,lump:.24,squash:.95}},qd=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4);function GM(r,e){let t=e>0?new Ba(1,e):new Ha(1,0);t.deleteAttribute("normal"),t.deleteAttribute("uv"),t=md(t);let i=t.attributes.position;for(let n=0;n<i.count;n++){let s=i.getX(n),a=i.getY(n),o=i.getZ(n),l=a*.5+.5,c=1+r.lump*.5*(Math.sin(3.1*s+1.7*a+.5)+Math.sin(2.3*o+4.1*a+1.1))*(e>0?1:.4),h=r.w*c*je.lerp(1,Math.max(.05,(1-l)*1.5),r.cone)*(a<-.5?.85:1);i.setXYZ(n,s*h,r.base+l*(1-r.base)*r.squash,o*h)}return t}function Km(r,e){let t=$m[r]||$m.cedar_elm,i=[GM(t,e?1:0)];if(e){let d=t.base+.12,f=new Vs(.045,.07,d,5,1,!0).translate(0,d/2,0);f.deleteAttribute("uv"),f.deleteAttribute("normal"),i.push(md(f))}let n=0,s=0;for(let d of i)n+=d.attributes.position.count,s+=d.index.count;let a=new Float32Array(n*3),o=new Float32Array(n*3),l=new Uint16Array(s),c=0,h=0;i.forEach((d,f)=>{a.set(d.attributes.position.array,c*3);for(let p=0;p<d.attributes.position.count;p++)o.set(f===0?[1,1,1]:[.45,.36,.3],(c+p)*3);for(let p=0;p<d.index.count;p++)l[h+p]=d.index.array[p]+c;c+=d.attributes.position.count,h+=d.index.count});let u=new Ge;return u.setAttribute("position",new De(a,3)),u.setAttribute("color",new De(o,3)),u.setIndex(new De(l,1)),u.computeVertexNormals(),u}var Zm="float sgIgn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }";function Ym(r,e,t,i,n,s=e.uTreeFade){return r.onBeforeCompile=a=>{a.uniforms.uWind=e.uWind,a.uniforms.uSkyCube=e.uSkyCube,a.uniforms.uHaze=e.uHaze,a.uniforms.uTreeFade=s,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
`+Zm+ji).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
`+(n?"if (sgIgn(gl_FragCoord.xy) < vFade) discard;":"")).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWp);`)},r.customProgramCacheKey=()=>t,r}var VM=`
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
}`,WM=`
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
${Zm}
vec4 cells(sampler2D t) {
  return texture(t, (vCellAB.xy + vQ) / 8.0) * vW.x + texture(t, (vCellAB.zw + vQ) / 8.0) * vW.y + texture(t, (vCellC + vQ) / 8.0) * vW.z;
}
${ji}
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
}`;function Jm(r,e){let t=new _t(r);return t.flipY=!1,t.premultiplyAlpha=!1,t.colorSpace=e?vt:$t,t.minFilter=St,t.generateMipmaps=!0,t.needsUpdate=!0,t}function jM(r,e){return new mt({uniforms:{uAlbedo:{value:e.imp.albedo},uNormal:{value:e.imp.normal},uCentre:{value:new P().fromArray(e.centre)},uRadius:{value:e.radius},uTreeFade:e.fade,uFadeOn:{value:e.prims?1:0},uSunDir:r.uSunDir,uSunColor:r.uSunColor,uAmbient:r.uAmbient,uSkyCube:r.uSkyCube,uHaze:r.uHaze},vertexShader:VM,fragmentShader:WM})}function sh(r,e,t,i){let n=new Jn(r,e,t);return n.instanceMatrix.setUsage(xc),n.count=0,n.frustumCulled=!1,n.castShadow=i,n.receiveShadow=!0,n}function rh(r){let e=new Di(new Float32Array(r*3),3);return e.setUsage(xc),e}var ah=class r{static async load(e,t,i,n){let s=e.manifest.trees,a=new Uint8Array(await Ss(await e.arrayBuffer(s.instances.asset))),o=s.meta&&s.meta.species||{},l={},c=new Zr().setMeshoptDecoder(nh);for(let h of s.species){let u=o[h.name];if(!u)continue;let d={h_ref:u.h_ref,centre:u.centre,radius:u.radius};try{if(e.has(h.mesh)){let f=await c.parseAsync(await e.arrayBuffer(h.mesh),"");f.scene.updateMatrixWorld(!0),d.prims=[],f.scene.traverse(p=>{p.isMesh&&d.prims.push({geometry:p.geometry.clone().applyMatrix4(p.matrixWorld),material:p.material,leaf:p.material.alphaTest>0||p.material.transparent})}),d.prims.length||delete d.prims}if(d.prims&&e.has(h.lod1)){let f=await c.parseAsync(await e.arrayBuffer(h.lod1),"");f.scene.updateMatrixWorld(!0),d.lod1=[],f.scene.traverse(p=>{p.isMesh&&d.lod1.push({geometry:p.geometry.clone().applyMatrix4(p.matrixWorld),material:p.material,leaf:p.material.alphaTest>0||p.material.transparent||/leaf|leaves|foliage/i.test(p.material.name||"")})}),d.lod1.length||delete d.lod1}if(h.impostor&&e.has(h.impostor.albedo)&&e.has(h.impostor.normal)){let f={premultiplyAlpha:"none",colorSpaceConversion:"none"},[p,x]=await Promise.all([e.imageBitmap(h.impostor.albedo,f),e.imageBitmap(h.impostor.normal,f)]);d.imp={albedo:Jm(p,!0),normal:Jm(x,!1)}}}catch(f){console.warn("tree assets failed",h.name,f)}l[h.id]=d}return new r(s,a,t,i,n,l)}constructor(e,t,i,n,s,a){let o=e.instances.count,l=yi(e.instances.bounds,s),c=new DataView(t.buffer,t.byteOffset,t.byteLength);this.n=o,this.x=new Float32Array(o),this.y=new Float32Array(o),this.z=new Float32Array(o),this.h=new Float32Array(o),this.r=new Float32Array(o),this.c=new Float32Array(o),this.s=new Float32Array(o),this.col=new Float32Array(o*3),this.tint=new Float32Array(o*3),this.sp=new Uint8Array(o);for(let d=0,f=0;d<o;d++,f+=11){let p=l.x0+c.getUint16(f,!0)/65535*l.w,x=l.z0+c.getUint16(f+2,!0)/65535*l.h;this.x[d]=p,this.z[d]=x,this.y[d]=n.sample(p,x)-.15,this.h[d]=t[f+4]*.25,this.r[d]=t[f+5]*.1,this.sp[d]=t[f+6];let g=t[f+7]/255*Math.PI*2;this.c[d]=Math.cos(g),this.s[d]=Math.sin(g);let m=qd(t[f+8]/255),b=qd(t[f+9]/255),y=qd(t[f+10]/255),_=Math.max(.2126*m+.7152*b+.0722*y,.02);[m,b,y].forEach((S,M)=>{this.col[d*3+M]=Math.max(0,_+(S-_)*1.35)*.8,this.tint[d*3+M]=je.clamp(1+.3*(S/_-1),.6,1.6)})}let h=new Uint32Array(256);for(let d=0;d<o;d++)h[this.sp[d]]++;let u=Ym(new Ai({vertexColors:!0,roughness:.92,metalness:0}),i,"sg-trees-ph-1",1,!1);this.group=new ut,this.group.name="trees",this.species=[],this.kinds={};for(let d of e.species){let f=Math.max(1,h[d.id]),p=a[d.id]||{},x={href:p.h_ref||1,fade:{value:new be(70,90)}};p.fade=x.fade;let g=(m,b)=>{let y=m.map(S=>{let M=S.material.clone();return M.map&&(M.map.anisotropy=4),S.leaf&&(M.alphaToCoverage=!0,M.side=Pt),sh(S.geometry,Ym(M,i,`sg-tree-${b}-${d.name}-${S.leaf?"leaf":"bark"}`,p.h_ref,!!p.imp,x.fade),f,!0)});for(let S of y.slice(1))S.instanceMatrix=y[0].instanceMatrix;let _=rh(f);return m.forEach((S,M)=>{S.leaf&&(y[M].instanceColor=_)}),{kind:"glb",meshes:y,mat:y[0].instanceMatrix,col:_}};if(p.prims){if(x.near=g(p.prims,"lod0"),p.lod1){let m=p.lod1.map((b,y)=>({...b,material:(p.prims.find(_=>_.leaf===b.leaf)||p.prims[Math.min(y,p.prims.length-1)]).material}));x.mid=g(m,"lod1")}}else{let m=sh(Km(d.name,!0),u,f,!0);m.instanceColor=rh(f),x.near={kind:"ph",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}if(p.imp){let m=sh(new mn(2,2),jM(i,p),f,!1);m.instanceColor=rh(f),x.far={kind:"imp",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}else{let m=sh(Km(d.name,!1),u,f,!1);m.instanceColor=rh(f),x.far={kind:"ph",meshes:[m],mat:m.instanceMatrix,col:m.instanceColor}}for(let m of[x.near,x.mid,x.far])if(m)for(let b of m.meshes)this.group.add(b);this.kinds[d.name]=`${x.near.kind}${x.mid?"+lod1":""}/${x.far.kind}`,this.species[d.id]=x}this.U=i,this.near=230,this.far=1400,this.glb=55,this.glbFar=150,this.last=new P(1e9,0,0),this.at=-1e9,this.visible=!0,this.stats={near:0,far:0}}setRange(e,t,i,n){this.near=e,this.far=t,this.glb=i||this.glb,this.glbFar=n||this.glbFar,this.at=-1e9;for(let s of this.species)if(s){let a=s.mid?this.glbFar:this.glb;s.fade.value.set(a*.78,a)}this.U.uTreeFade.value.set(this.glb*.78,this.glb)}_put(e,t,i,n,s){let a=e.n++,o=e.mat.array,l=a*16,c=(i?this.h[t]/n:this.h[t])*s,h=i?c:this.r[t]*s,u=this.c[t],d=this.s[t];o[l]=u*h,o[l+1]=0,o[l+2]=-d*h,o[l+3]=0,o[l+4]=0,o[l+5]=c,o[l+6]=0,o[l+7]=0,o[l+8]=d*h,o[l+9]=0,o[l+10]=u*h,o[l+11]=0,o[l+12]=this.x[t],o[l+13]=this.y[t],o[l+14]=this.z[t],o[l+15]=1;let f=i?this.tint:this.col,p=e.col.array;p[a*3]=f[t*3],p[a*3+1]=f[t*3+1],p[a*3+2]=f[t*3+2]}update(e,t){if(!this.visible||t-this.at<300&&e.distanceToSquared(this.last)<16)return!1;this.at=t,this.last.copy(e);let i=this.far*.8,n=this.far*this.far;for(let o of this.species)o&&(o.near.n=0,o.far.n=0,o.mid&&(o.mid.n=0));let s=0,a=0;for(let o=0;o<this.n;o++){let l=this.x[o]-e.x,c=this.y[o]-e.y,h=this.z[o]-e.z,u=l*l+c*c+h*h;if(u>n)continue;let d=this.species[this.sp[o]];if(!d)continue;let f=Math.sqrt(u),p=f>i?1-(f-i)/(this.far-i):1,x=d.near.kind==="glb",g=d.mid?this.glbFar:this.glb,m=x?g:this.near,b=x&&d.far.kind==="imp"?g*.78:m;f<m&&(this._put(d.mid&&f>=this.glb?d.mid:d.near,o,x,d.href,1),s++),f>=b&&(this._put(d.far,o,d.far.kind==="imp",d.href,p),a++)}for(let o of this.species)if(o){for(let l of[o.near,o.mid,o.far])if(l){for(let c of l.meshes)c.count=l.n;l.mat.clearUpdateRanges(),l.mat.addUpdateRange(0,l.n*16),l.mat.needsUpdate=!0,l.col.clearUpdateRanges(),l.col.addUpdateRange(0,l.n*3),l.col.needsUpdate=!0}}return this.stats.near=s,this.stats.far=a,!0}setVisible(e){this.visible=e,this.group.visible=e,this.at=-1e9}};function qM(r,e){let t=r.onBeforeCompile;return r.onBeforeCompile=(i,n)=>{t&&t(i,n),i.uniforms.uSkyCube=e.uSkyCube,i.uniforms.uHaze=e.uHaze,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWpH;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWpH = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWpH;
`+ji).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWpH);`)},r.customProgramCacheKey=()=>"sg-model-haze-"+r.type+(r.map?"m":"")+(r.alphaTest>0?"a":""),r}async function Qm(r,e,t){let i=(r.manifest.models||[]).filter(a=>r.has(a.asset));if(!i.length)return null;let n=new Zr().setMeshoptDecoder(nh),s=new ut;s.name="models";for(let a of i)try{let o=await n.parseAsync(await r.arrayBuffer(a.asset),"");o.scene.name=a.id,o.scene.traverse(l=>{l.isMesh&&(l.castShadow=l.receiveShadow=!0,t&&qM(l.material,t))}),s.add(o.scene)}catch(o){console.warn("model failed",a.id,o)}return e.add(s),s}var XM=`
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
}`,$M=`
varying float vA;
void main() { gl_FragColor = vec4(0.78, 0.82, 0.86, vA); }`,oh=class{constructor(e,t,i=9e3,n=45){let s=new Float32Array(i*8),a=new Float32Array(i*2);for(let c=0;c<i;c++){let h=[Math.random(),Math.random(),Math.random(),Math.random()];s.set(h,c*8),s.set(h,c*8+4),a[c*2+1]=1}let o=new Ge;o.setAttribute("position",new De(new Float32Array(i*6),3)),o.setAttribute("aSeed",new De(s,4)),o.setAttribute("aEnd",new De(a,1)),this.u={uCam:{value:new P},uTime:{value:0},uAmt:{value:0},uBox:{value:n},uWind:t.uWind,uNight:t.uNight};let l=new mt({uniforms:this.u,vertexShader:XM,fragmentShader:$M,transparent:!0,depthWrite:!1});this.mesh=new Hs(o,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.visible=!1,e.add(this.mesh)}setRate(e){let t=e>.1?Math.min(1,.06+Math.pow(e/30,.8)):0;this.u.uAmt.value=t,this.mesh.visible=t>0}update(e,t){this.mesh.visible&&(this.u.uCam.value.setFromMatrixPosition(e.matrixWorld),this.u.uTime.value=t%3600)}};var KM=r=>typeof r=="number"&&Number.isFinite(r)?r:null;function eg(r){let e=(r.series||[]).map(a=>({...a,ms:Date.parse(a.t)})).filter(a=>Number.isFinite(a.ms)).sort((a,o)=>a.ms-o.ms),t=a=>{let o=e.map(c=>KM(c[a])),l=null;for(let c=0;c<o.length;c++)o[c]===null?o[c]=l:l=o[c];l=null;for(let c=o.length-1;c>=0;c--)o[c]===null?o[c]=l:l=o[c];return o},i=t("cloud"),n=Math.max(0,...i.filter(a=>a!==null)),s={ev:r,ms:e.map(a=>a.ms),rise:t("rise").map(a=>a??0),rain:t("rain_mm_h").map(a=>Math.max(0,a??0)),cloud:i.map(a=>a===null?null:n<=1.0001?a*100:a),wind:t("wind_mph"),windDir:t("wind_dir"),stage:t("stage_ft_georgetown"),q:t("q_cfs_georgetown")};return s.t0=Date.parse(r.start)||s.ms[0],s.t1=Date.parse(r.end)||s.ms[s.ms.length-1],s.t1>s.t0||(s.t0=s.ms[0],s.t1=s.ms[s.ms.length-1]),s.beats=(r.beats||[]).map(a=>({...a,ms:Date.parse(a.t)})).filter(a=>Number.isFinite(a.ms)).sort((a,o)=>a.ms-o.ms),s.maxRise=Math.max(0,...s.rise),s.maxRain=Math.max(0,...s.rain),s.peakMs=Date.parse(r.peak&&r.peak.t)||s.ms[s.rise.indexOf(s.maxRise)],s}function tg(r,e){let t=r.ms,i=t.length,n=0,s=0;if(e<=t[0])n=0,s=0;else if(e>=t[i-1])n=i-2,s=1;else{let h=0,u=i-1;for(;u-h>1;){let d=h+u>>1;t[d]<=e?h=d:u=d}n=h,s=(e-t[h])/(t[u]-t[h]||1)}n=Math.max(0,Math.min(n,i-2));let a=h=>{let u=h[n],d=h[n+1];return u===null||d===null?(s<.5?u:d)??u??d:u+(d-u)*s},o=null,l=r.windDir[n],c=r.windDir[n+1];if(l!==null&&c!==null){let h=(c-l+540)%360-180;o=(l+h*s+360)%360}else o=l??c;return{rise:a(r.rise),rain:a(r.rain),cloud:a(r.cloud),wind:a(r.wind),windDir:o,stage:a(r.stage),q:a(r.q)}}function ig(r,e){let t=-1;for(let i=0;i<r.beats.length;i++)r.beats[i].ms<=e+1&&(t=i);return t}function nr(r,e,t,i,{order:n=990,depthTest:s=!1}={}){let a=document.createElement("canvas");a.width=t,a.height=i;let o=a.getContext("2d"),l=new Vi(a);l.colorSpace=vt,l.anisotropy=4;let c=new Ct({map:l,transparent:!0,depthTest:s,depthWrite:!1,toneMapped:!1}),h=new Be(new mn(r,e),c);return h.renderOrder=n,h.frustumCulled=!1,{mesh:h,canvas:a,g:o,tex:l,mat:c,w:t,h:i}}function Xi(r,e,t,i,n,s){r.beginPath(),r.moveTo(e+s,t),r.arcTo(e+i,t,e+i,t+n,s),r.arcTo(e+i,t+n,e,t+n,s),r.arcTo(e,t+n,e,t,s),r.arcTo(e,t,e+i,t,s),r.closePath()}var cs=768,Qr=1024,ng=.3,Xd=.4,sg=[["river","River"],["view","View"],["places","Places"],["replay","Replay"]],wt={bg:"rgba(11,17,20,0.92)",fg:"#e9eff1",mute:"#a9b8bd",acc:"#5eead4",btn:"#1c262b",hov:"#2b3a41",on:"#115e59"},yn=(r,e)=>`${r} ${e}px system-ui, -apple-system, sans-serif`,$d=r=>String(r||"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_`#>]/g,"").replace(/\s+/g," ").trim();function cn(r,e,t,i,n,s,a){let o=$d(e).split(" "),l="",c=0;for(let h=0;h<o.length;h++){let u=l?l+" "+o[h]:o[h];if(r.measureText(u).width>n&&l){if(++c>=a)return r.fillText(l+" …",t,i),i+s;r.fillText(l,t,i),i+=s,l=o[h]}else l=u}return l&&(r.fillText(l,t,i),i+=s),i}var lh=class{constructor(e,t){this.vrm=e,this.ctl=t,this.P=nr(ng,Xd,cs,Qr,{order:995}),this.P.mesh.visible=!1,e.dolly.add(this.P.mesh),this.tab="river",this.items=[],this.hover=null,this.drag=null,this.dirty=!0,this.redrawAt=0,this.sel=0,this.cards=new Map,this.cursor=new Be(new Gs(.004,16),new Ct({color:6220500,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.cursor.position.z=.001,this.cursor.renderOrder=996,this.cursor.visible=!1,this.P.mesh.add(this.cursor);let i=new Ge().setFromPoints([new P(0,0,0),new P(0,0,-1)]);this.ray=new Gi(i,new en({color:6220500,transparent:!0,opacity:.7,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ray.matrixAutoUpdate=!1,this.ray.visible=!1,this.ray.renderOrder=996,this.ray.frustumCulled=!1,e.dolly.add(this.ray),this.rc=new nn,this._o=new P,this._d=new P,this._m=new Pe,this.hit=null}get open(){return this.P.mesh.visible}toggle(e=!this.open){this.P.mesh.visible=e,this.ray.visible=!1,this.cursor.visible=!1,this.drag=null,this.hover=null,e&&(this.sel=this.vrm.i,this.ctl.replay.get()&&(this.tab="replay"),this.dirty=!0,this.place(0,!0))}place(e,t){let i=this.vrm.hands.left,n=this.P.mesh;if(!i.ok)return;let s=this._o.setFromMatrixPosition(i.grip);s.y+=Xd/2+.06,t?n.position.copy(s):n.position.lerp(s,Math.min(1,e*14)),n.updateMatrixWorld(),n.lookAt(this.vrm.head)}point(e){if(this.hit=null,!this.open||!e.ok)return this.ray.visible=!1,this.cursor.visible=!1,null;let t=this.vrm.dolly.matrixWorld;this._o.setFromMatrixPosition(e.ray).applyMatrix4(t);let i=e.ray.elements;this._d.set(-i[8],-i[9],-i[10]).transformDirection(t),this.rc.set(this._o,this._d),this.rc.near=0,this.rc.far=1/0,this.P.mesh.updateMatrixWorld();let n=this.rc.intersectObject(this.P.mesh,!1)[0],s=.6;if(n&&n.uv){let o=n.uv.x*cs,l=(1-n.uv.y)*Qr;this.hit={px:o,py:l,item:this.items.find(c=>o>=c.x&&o<=c.x+c.w&&l>=c.y&&l<=c.y+c.h)||null},s=n.distance/this.vrm.s,this.cursor.position.set((n.uv.x-.5)*ng,(n.uv.y-.5)*Xd,.001),this.cursor.visible=!0}else this.cursor.visible=!1;this.ray.matrix.copy(e.ray).multiply(this._m.makeScale(1,1,s)),this.ray.matrixWorldNeedsUpdate=!0,this.ray.visible=!0;let a=this.hit&&this.hit.item?this.hit.item.key:null;return a!==this.hover&&(this.hover=a,this.dirty=!0),this.hit}press(e){let t=this.hit&&this.hit.item;if(t){if(this.vrm._haptic(e,.2,12),t.slider){this.drag=t,this._slide(t,this.hit.px);return}t.act&&t.act(),this.dirty=!0}}dragTo(){this.drag&&this.hit&&this._slide(this.drag,this.hit.px)}release(){this.drag&&this.drag.slider.done&&this.drag.slider.done(),this.drag=null,this.dirty=!0}_slide(e,t){let i=e.slider,n=Math.min(1,Math.max(0,(t-e.x-14)/(e.w-28))),s=i.min+(i.max-i.min)*n;i.step&&(s=Math.round(s/i.step)*i.step),s!==i.get()&&(i.set(s,n),this.dirty=!0)}update(e){this.open&&(this.place(e,!1),this.redrawAt-=e,(this.redrawAt<=0||this.dirty&&this.redrawAt<.43)&&(this.draw(),this.redrawAt=.5,this.dirty=!1))}draw(){let e=this.P.g,t=this.items=[];e.clearRect(0,0,cs,Qr),e.fillStyle=wt.bg,Xi(e,4,4,cs-8,Qr-8,30),e.fill(),e.textBaseline="middle";let i=(d,f,p,x,g,m,b,y={})=>{let _={key:d,x:f,y:p,w:x,h:g,act:b,slider:y.slider};return t.push(_),e.fillStyle=y.on?wt.on:this.hover===d?wt.hov:wt.btn,Xi(e,f,p,x,g,14),e.fill(),y.on&&(e.strokeStyle=wt.acc,e.lineWidth=3,Xi(e,f+1.5,p+1.5,x-3,g-3,13),e.stroke()),e.fillStyle=y.dim?wt.mute:wt.fg,e.font=yn(600,y.px||28),e.textAlign="center",e.fillText(m,f+x/2,p+g/2+1,x-16),e.textAlign="left",_},n=(d,f,p,x,g,m)=>{let b=i(d,f,p,x,56,"",null,{slider:g}),y=Math.min(1,Math.max(0,(g.get()-g.min)/(g.max-g.min)));if(e.fillStyle="#33434a",Xi(e,f+14,p+24,x-28,8,4),e.fill(),e.fillStyle=wt.acc,Xi(e,f+14,p+24,(x-28)*y,8,4),e.fill(),m){e.fillStyle="#f59e0b";for(let _ of m)e.fillRect(f+14+(x-28)*_-1.5,p+12,3,32)}return e.beginPath(),e.arc(f+14+(x-28)*y,p+28,this.drag===b||this.hover===d?17:14,0,Math.PI*2),e.fillStyle=wt.fg,e.fill(),b},s=(d,f,p,x=26,g=wt.mute,m=600)=>{e.font=yn(m,x),e.fillStyle=g,e.fillText(d,f,p)},a=this.ctl.rain?[...sg,["rain","Rain"]]:sg,o=(cs-40-(a.length-1)*10)/a.length;a.forEach(([d,f],p)=>i("tab:"+d,20+p*(o+10),20,o,62,f,()=>{this.tab=d},{on:this.tab===d,px:a.length>4?24:27}));let l=this.ctl,c=28,h=cs-56,u=120;if(this.tab==="river"&&(s("Flood level",c,u,30,wt.fg),e.textAlign="right",s(l.rise.text(),cs-c,u,28,wt.acc),e.textAlign="left",u+=30,n("rise",c,u,h,{...l.rise}),u+=84,s("Presets",c,u),u+=26,l.presets.forEach((d,f)=>i("pre:"+f,c+f%2*(h/2+6),u+Math.floor(f/2)*76,h/2-6,64,d.label,()=>l.preset(d.rise),{px:26})),u+=Math.ceil(l.presets.length/2)*76+24,i("live",c,u,h,64,l.live.get()?"Live gauge: on":"Live gauge: off",()=>l.live.set(!l.live.get()),{on:l.live.get()}),u+=98,e.font=yn(500,26),e.fillStyle=wt.mute,u=cn(e,l.live.text()||"No live gauge reading right now.",c,u,h,36,4),u+=18,e.fillStyle=wt.mute,e.font=yn(500,23),cn(e,"Illustrative: one level for the whole reach, not a hydraulic model. Presets follow FEMA flood levels at the gauge.",c,u,h,32,3)),this.tab==="rain"&&l.rain){let d=l.rain,f=d.on();s("Where does my rain go?",c,u,30,wt.fg),u+=30,i("rain:on",c,u,h,72,f?"Rain drop tool: on":"Rain drop tool: off",()=>d.set(!f),{on:f,px:28}),u+=92,e.font=yn(500,25),e.fillStyle=wt.mute,u=cn(e,f?"Point the right controller at the ground and pull the trigger: a raindrop runs downhill to the river. (Teleport is paused while the tool is on.)":"Switch the tool on, then point at the ground and pull the trigger.",c,u,h,34,4),u+=16;let p=d.lines();if(p.length){e.font=yn(600,27),e.fillStyle=wt.fg;for(let x of p)u=cn(e,x,c,u,h,38,3)+6;u+=10,i("rain:clear",c,u,h/2-6,60,"Clear",()=>d.clear(),{px:26})}}if(this.tab==="view"){s("Time of day",c,u,30,wt.fg),u+=34,s(l.time.text(),c,u,25),u+=26,n("time",c,u,h-130,{...l.time}),i("now",cs-c-116,u,116,56,"Now",()=>l.time.now(),{px:26}),u+=84,s("Layers",c,u),u+=24;let d=l.layers();d.forEach((p,x)=>i("lay:"+p.id,c+x%2*(h/2+6),u+Math.floor(x/2)*66,h/2-6,56,p.label,()=>l.setLayer(p.id,!p.on),{on:p.on,px:24})),u+=Math.ceil(d.length/2)*66+22,s("Quality (VR)",c,u),u+=24,[["vrlow","Faster"],["vr","Standard"],["vrhigh","Sharper"]].forEach(([p,x],g)=>i("q:"+p,c+g*(h/3+3),u,h/3-6,56,x,()=>l.quality.set(p),{on:l.quality.get()===p,px:25})),u+=88,s("Comfort",c,u),u+=24;let f=this.vrm;i("vig",c,u,h/3-6,56,"Vignette",()=>{f.vignette=!f.vignette},{on:f.vignette,px:25}),i("seat",c+h/3+3,u,h/3-6,56,"Seated",()=>f.toggleSeated(),{on:f.seated,px:25}),i("help",c+2*(h/3+3),u,h/3-6,56,"Controls",()=>f.showHelp(30),{px:25})}if(this.tab==="places"){let d=this.vrm.spots;d.forEach((p,x)=>i("spot:"+x,c,u+x*70,h-170,60,p.title||p.id,()=>{this.sel=x},{on:this.sel===x,px:26})),d.forEach((p,x)=>i("go:"+x,cs-c-160,u+x*70,160,60,"Go there",()=>{this.sel=x,this.vrm.jumpHotspot(x)},{px:25})),u+=d.length*70+20;let f=d[this.sel];if(f){this.cards.has(f.id)||(this.cards.set(f.id,void 0),l.card(f).then(x=>{this.cards.set(f.id,x||null),this.dirty=!0}));let p=this.cards.get(f.id);if(s($d(p&&p.title||f.title),c,u,32,wt.fg,700),u+=40,p&&p.subtitle&&(e.font=yn(500,25),e.fillStyle=wt.acc,u=cn(e,p.subtitle,c,u,h,32,2)+6),e.font=yn(500,26),e.fillStyle=wt.fg,p===void 0)cn(e,"Loading…",c,u,h,36,1);else if(!p)cn(e,"The write-up for this place is still being researched.",c,u,h,36,2);else{let x=Math.max(2,Math.floor((Qr-30-u)/36)),g=[p.summary,...(p.sections||[]).map(m=>`${m.heading?m.heading+": ":""}${m.body_md||m.body||""}`)].filter(Boolean).join("  ");cn(e,g,c,u,h,36,x)}}}if(this.tab==="replay"){let d=l.replay,f=d.get(),p=this.vrm.rpState,x=this.vrm.rpCard;if(!d.events.length)s("No flood replay in this scene.",c,u+10,28,wt.fg);else if(!f)s(d.events[0].title||"Flood replay",c,u,30,wt.fg,700),u+=40,e.font=yn(500,25),e.fillStyle=wt.mute,u=cn(e,"River level, rain, clouds, wind and sun follow the event hour by hour, pausing at each moment worth a closer look. Illustrative reconstruction. At life size you float on the water.",c,u,h,34,5)+20,i("rp:start",c,u,h,72,"▶  Start the replay",()=>d.start(),{px:30});else{s("Illustrative reconstruction",c,u,23,wt.acc),u+=38,s(p?p.date:"",c,u,32,wt.fg,700),u+=40,e.font=yn(500,24),e.fillStyle=wt.mute,p&&(u=cn(e,p.val,c,u,h,32,2),p.gt&&(u=cn(e,p.gt,c,u,h,32,2))),u+=10;let g=f.E,m=g.beats.map(y=>(y.ms-g.t0)/(g.t1-g.t0));n("rp:seek",c,u,h,{min:0,max:1,get:()=>(f.t-g.t0)/(g.t1-g.t0),set:y=>d.seek(y,!1),done:()=>d.seek((f.t-g.t0)/(g.t1-g.t0),!0)},m),u+=80;let b=(h-20)/3;i("rp:play",c,u,b,64,f.playing?"❚❚ Pause":"▶ Play",()=>d.ctl("play"),{px:27}),i("rp:speed",c+b+10,u,b,64,`Speed ${f.speed}×`,()=>d.ctl("speed"),{px:27}),i("rp:end",c+2*(b+10),u,b,64,"End",()=>d.ctl("end"),{px:27}),u+=96,x&&(s($d(x.title),c,u,29,wt.fg,700),u+=38,e.font=yn(500,25),e.fillStyle=wt.fg,cn(e,x.caption,c,u,h,34,Math.max(2,Math.floor((Qr-30-u)/34))))}}this.P.tex.needsUpdate=!0}};var hs=1024,Es=560,ea=(r,e)=>`${r} ${e}px system-ui, -apple-system, sans-serif`;function rg(r,e,t,i,n,s,a){let o=String(e||"").replace(/\s+/g," ").trim().split(" "),l="",c=0;for(let h of o){let u=l?l+" "+h:h;if(r.measureText(u).width>n&&l){if(++c>=a)return r.fillText(l+" …",t,i),i+s;r.fillText(l,t,i),i+=s,l=h}else l=u}return l&&(r.fillText(l,t,i),i+=s),i}var ch=class{constructor(e){this.vrm=e,this.P=nr(.92,.92*Es/hs,hs,Es,{order:994}),this.P.mesh.visible=!1,e.dolly.add(this.P.mesh),this.target=new P,this.dirty=!1,this.at=0,this._v=new P}show(e){e&&!this.P.mesh.visible&&(this._retarget(),this.P.mesh.position.copy(this.target),this.dirty=!0),this.P.mesh.visible=e}_retarget(){let e=this.vrm,t=e.headL.elements,i=this._v.set(-t[8],0,-t[10]);i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.target.set(e.hl.x+i.x*1.7,e.hl.y-.28,e.hl.z+i.z*1.7)}update(e){let t=this.P.mesh;if(!t.visible)return;let i=this.vrm,n=i.headL.elements,s=this._v.copy(t.position).sub(i.hl).setY(0).normalize(),a=-n[8],o=-n[10],l=Math.hypot(a,o)||1;(s.x*a+s.z*o)/l<Math.cos(35*Math.PI/180)&&this._retarget(),t.position.lerp(this.target,Math.min(1,e*2.2)),t.updateMatrixWorld(),t.lookAt(i.head),(this.at-=e)<=0&&this.dirty&&(this.draw(),this.at=.25,this.dirty=!1)}draw(){let e=this.P.g,t=this.vrm.rpCard,i=this.vrm.rpState;e.clearRect(0,0,hs,Es),e.fillStyle="rgba(11,17,20,0.86)",Xi(e,4,4,hs-8,Es-8,30),e.fill(),e.textBaseline="middle",e.font=ea(600,26),e.fillStyle="#5eead4",e.fillText("Illustrative reconstruction",40,46);let n=98;t&&(e.font=ea(700,44),e.fillStyle="#e9eff1",n=rg(e,t.title,40,n,hs-80,52,2),e.font=ea(500,27),e.fillStyle="#a9b8bd",e.fillText(t.when||"",40,n),n+=46,e.font=ea(500,31),e.fillStyle="#e9eff1",rg(e,t.caption,40,n,hs-80,40,6)),i&&(e.fillStyle="#33434a",Xi(e,40,Es-92,hs-80,8,4),e.fill(),e.fillStyle="#5eead4",Xi(e,40,Es-92,(hs-80)*Math.min(1,Math.max(0,i.f)),8,4),e.fill(),e.font=ea(600,25),e.fillStyle="#e9eff1",e.fillText(`${i.date}${i.playing?"":"  (paused)"}`,40,Es-52,380),e.font=ea(500,23),e.fillStyle="#a9b8bd",e.fillText(i.val,430,Es-52,hs-470)),this.P.tex.needsUpdate=!0}};var ag=Math.PI/6,YM=800,Kd=.15,JM=.45,ZM=.8,QM=24e3,og=.06,lg=14,cg=48,hh=.04,mo=new P(0,1,0),e1=new Pe,t1=new Zt,i1=new P,hg=r=>Math.abs(r)<Kd?0:Math.sign(r)*(Math.abs(r)-Kd)/(1-Kd),n1=(r,e,t)=>{let i=Math.min(1,Math.max(0,(r-e)/(t-e)));return i*i*(3-2*i)},uh=class{constructor(e){Object.assign(this,e);let t=this.dolly=new ut;t.name="vr-dolly",e.scene.add(t),this.p=new P,this.yaw=0,this.s=1,this.seated=!1,this.grounded=!0,this.i=0,this.headL=new Pe,this.headW=new Pe,this.hl=new P,this.head=new P,this.fwd=new P,this.proj=new Pe,this.lodCam=new Gt,this.lodCam.matrixAutoUpdate=!1,this.hands={left:this._hand(8246268),right:this._hand(6220500)},this.grab=null,this.tp=null,this.turnArmed=!0,this.vig=0,this.pulse=0,this.blink=null,this.tier=-1,this.moving=0,this.active=!1,this.pending=!1,this.toastT=0,this.vignette=!0,this.movedAt=-1e9,this.trig=null,this.menu=null,this.board=null,this.rpState=null,this.rpCard=null,this.rpOn=!1,this._t=[new P,new P,new P,new P],this.vigMat=new mt({uniforms:{uR:{value:.5},uA:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; uniform float uR, uA; void main(){ float a = smoothstep(uR, uR + 0.14, length(vP)); gl_FragColor = vec4(0.0, 0.0, 0.0, max(a, uA)); }",transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.vigMesh=new Be(new mn(1.8,1.8),this.vigMat),this.vigMesh.position.z=-.5,this.vigMesh.renderOrder=1e3,this.vigMesh.frustumCulled=!1,this.vigMesh.visible=!1,this.toast=nr(.46,.09,640,125,{order:998}),this.toast.mesh.position.set(0,-.2,-.9),this.toast.mesh.visible=!1,this.help=nr(.7,.42,840,504,{order:997}),this.help.mesh.visible=!1,this.helpT=0,this.dolly.add(this.help.mesh),this._drawHelp();let i=this.dotMat=new Ct({color:6220500,toneMapped:!1,transparent:!0,opacity:.9,depthWrite:!1});this.dots=new Jn(new es(1,8,6),i,cg),this.dots.frustumCulled=!1,this.dots.visible=!1,this.dots.renderOrder=20,this.ring=new Be(new js(.32,.42,40).rotateX(-Math.PI/2),new Ct({color:6220500,toneMapped:!1,transparent:!0,opacity:.95,depthWrite:!1,side:Pt})),this.ring.add(new Be(new Gs(.32,40).rotateX(-Math.PI/2),new Ct({color:6220500,toneMapped:!1,transparent:!0,opacity:.22,depthWrite:!1,side:Pt}))),this.ring.visible=!1,this.ring.renderOrder=21,this.ring.frustumCulled=!1,e.scene.add(this.dots,this.ring)}_hand(e){let t=new ut;t.matrixAutoUpdate=!1,t.visible=!1;let i=new Be(new pn(.034,.03,.1),new Ct({color:2764854,toneMapped:!1}));i.position.set(0,-.012,.035);let n=new Be(new pn(.014,.012,.02),new Ct({color:e,toneMapped:!1}));return n.position.set(0,-.006,-.025),t.add(i,n),this.dolly.add(t),{g:t,src:null,grip:new Pe,ray:new Pe,btn:new Array(8).fill(!1),prev:new Array(8).fill(!1),val:new Array(8).fill(0),ax:[0,0],ok:!1}}enter(e){let t=this.camera;this.saved={near:t.near,far:t.far,p:t.position.clone(),q:t.quaternion.clone()},this.dolly.add(t),t.position.set(0,1.6,0),t.quaternion.identity(),t.near=og,t.add(this.vigMesh,this.toast.mesh),this.board&&this.board.show(!1),this.s=1,this.seated=!1,this.tier=-1,this.grab=null,this.tp=null,this.blink=null,this.i=e,this.pending=!0,this.active=!0,this.cullAt=0,this.terrain.setStride(2),this._apply()}exit(){let e=this.camera,t=this.saved;this.active=!1,this.terrain.setStride(1);let i=this.getBuildings&&this.getBuildings();if(i)for(let n of i.group.children)n.visible=!0;e.remove(this.vigMesh,this.toast.mesh),this.scene.attach(e),e.scale.set(1,1,1),t&&(e.position.copy(t.p),e.quaternion.copy(t.q),e.near=t.near,e.far=t.far,e.updateProjectionMatrix());for(let n of Object.values(this.hands))n.g.visible=!1;this.dots.visible=!1,this.ring.visible=!1,this.help.mesh.visible=!1,this.toast.mesh.visible=!1,this.menu&&(this.menu.toggle(!1),this.menu.ray.visible=!1),this.board&&this.board.show(!1),this.p.set(0,0,0),this.yaw=0,this.s=1,this._apply()}_apply(){let e=this.dolly;e.position.copy(this.p),e.rotation.set(0,this.yaw,0),e.scale.setScalar(this.s),e.updateMatrixWorld(!0),this.headW.multiplyMatrices(e.matrixWorld,this.headL),this.head.setFromMatrixPosition(this.headW);let t=this.headW.elements;this.fwd.set(-t[8],-t[9],-t[10]).normalize()}floorAt(e,t,i=this.s){return this.groundAt(e,t)+(this.seated?JM*i:0)-ZM*n1(i,15,80)*i}_anchor(e,t){let i=this._t[3].copy(t).multiplyScalar(this.s).applyAxisAngle(mo,this.yaw);this.p.copy(e).sub(i)}_standAt(e,t){let i=this._t[3].set(this.hl.x,0,this.hl.z).multiplyScalar(this.s).applyAxisAngle(mo,this.yaw);this.p.set(e-i.x,this.floorAt(e,t),t-i.z),this.grounded=!0,this._apply()}_blinkTo(e){this.blink={t:0,act:e}}_haptic(e,t=.3,i=25){try{e.src?.gamepad?.hapticActuators?.[0]?.pulse?.(t,i)}catch{}}say(e,t=1.8){let i=this.toast,n=i.g;n.clearRect(0,0,i.w,i.h),n.font="600 46px system-ui, -apple-system, sans-serif";let s=Math.min(i.w-8,n.measureText(e).width+64);n.fillStyle="rgba(11,17,20,0.82)",Xi(n,(i.w-s)/2,6,s,i.h-12,26),n.fill(),n.fillStyle="#e9eff1",n.textAlign="center",n.textBaseline="middle",n.fillText(e,i.w/2,i.h/2+2,i.w-40),i.tex.needsUpdate=!0,i.mesh.visible=!0,i.mat.opacity=1,this.toastT=t}_drawHelp(){let e=this.help,t=e.g,i=[["Left stick","glide where you look"],["Right stick","← → turn 30°, ↑ ↓ fly up / down"],["Right trigger","hold: aim, release: teleport"],["Both grips","hands together = shrink the world"],["One grip","grab and drag the world"],["A","life size where you look"],["B","next hotspot"],["Left stick click","seated height on / off"],["X or Y","menu: river, time, layers, places, replay"]];t.clearRect(0,0,e.w,e.h),t.fillStyle="rgba(11,17,20,0.88)",Xi(t,4,4,e.w-8,e.h-8,28),t.fill(),t.fillStyle="#5eead4",t.font="700 38px system-ui, -apple-system, sans-serif",t.textBaseline="middle",t.fillText("VR controls",36,46),t.font="500 29px system-ui, -apple-system, sans-serif",i.forEach(([n,s],a)=>{let o=102+a*44;t.fillStyle="#e9eff1",t.fillText(n,36,o),t.fillStyle="#a9b8bd",t.fillText(s,290,o,e.w-320)}),e.tex.needsUpdate=!0}setControls(e){this.menu=new lh(this,e),this.board=new ch(this)}toggleSeated(){this.seated=!this.seated,this.grounded=!0,this.say(this.seated?"Seated: eye height raised 45 cm":"Standing height")}jumpHotspot(e){this.movedAt=performance.now(),this._blinkTo(()=>this.standHotspot(e))}onReplay(e,t){if(e==="replay"&&(this.rpOn=!!t[0],this.rpOn||(this.rpState=null,this.rpCard=null)),e==="replayState"){let[i,n,s,a,o,l]=t;this.rpState={f:i,date:n,val:s,playing:a,speed:o,gt:l}}e==="replayCard"&&(this.rpCard=t[0]),this.board&&(this.board.dirty=!0,this.active&&this.board.show(this.rpOn)),this.menu&&this.menu.tab==="replay"&&(this.menu.dirty=!0)}beat(e,t){if(!this.active||this.grab||this.tp||performance.now()-this.movedAt<3e3)return;let i=e.target;if(this.s>=20){this._blinkTo(()=>{let s=this.headL.elements,a=this._t[0].set(-s[8],0,-s[10]).normalize(),o=this._t[1].set(this.hl.x+a.x*.6,0,this.hl.z+a.z*.6).multiplyScalar(this.s).applyAxisAngle(mo,this.yaw);this.p.x=i[0]-o.x,this.p.z=i[2]-o.z,this._apply()});return}let n=t?this.spots.indexOf(t):-1;n>=0&&this._blinkTo(()=>this.standHotspot(n))}showHelp(e=12){let t=this.headL.elements,i=this._t[3].set(-t[8],0,-t[10]);i.lengthSq()<1e-6&&i.set(0,0,-1),i.normalize(),this.help.mesh.position.set(this.hl.x+i.x*1.3,Math.max(.9,this.hl.y-.15),this.hl.z+i.z*1.3),this.help.mesh.rotation.set(0,Math.atan2(-i.x,-i.z),0),this.help.mesh.visible=!0,this.help.mat.opacity=1,this.helpT=e}scaleText(){return this.s<1.05?"Life size":`Scale 1 : ${Math.round(this.s)} · you are ${Math.round(1.7*this.s)} m tall`}standHotspot(e){let t=this.spots.length;if(!t)return;this.i=(e%t+t)%t;let i=this.spots[this.i],n=i.camera&&i.camera.position?.length===3?i.camera.position:i.position,s=i.position,a=this.headL.elements,o=Math.atan2(a[8],a[10]);this.yaw=Math.atan2(-(s[0]-n[0]),-(s[2]-n[2]))-o,this.s=1,this._standAt(n[0],n[2]),this.hotspots.active=i.id,this.say(`${i.title} (${this.i+1}/${t})`)}lifeSizeAtGaze(){let e=this.head,t=this.fwd,i=this.hf.raycast(e,t)||(this.ctxHf&&this.ctxHf.raycast?this.ctxHf.raycast(e,t):null)||{x:e.x,z:e.z};this._blinkTo(()=>{this.s=1,this._standAt(i.x,i.z),this.say("Life size")})}tick(e,t){if(!this.active||!t)return;let i=this.renderer.xr.getReferenceSpace(),n=i&&t.getViewerPose(i);if(!n)return;this.headL.fromArray(n.transform.matrix),this.hl.setFromMatrixPosition(this.headL),this.proj.fromArray(n.views[0].projectionMatrix),this._readHands(t,i),this._apply(),this.pending&&(this.pending=!1,this.standHotspot(this.i),this.showHelp(),this.board&&this.board.show(this.rpOn));let s=this.hands.left,a=this.hands.right,o=(w,C)=>w.ok&&w.btn[C]&&!w.prev[C],l=0,c=s.ok&&s.val[1]>.5,h=a.ok&&a.val[1]>.5,u=(c?1:0)+(h?1:0);if(u===0)this.grab&&this._release();else{let w=this._t[0].setFromMatrixPosition(c?s.grip:a.grip),C=this._t[1].setFromMatrixPosition(a.grip),E=this._t[2].copy(w);if(u===2&&E.add(C).multiplyScalar(.5),(!this.grab||this.grab.n!==u)&&(this.grab={n:u,W:E.clone().applyMatrix4(this.dolly.matrixWorld),s0:this.s,d0:u===2?Math.max(w.distanceTo(C),.02):0},this.grounded=!1,this.tp=null,this._haptic(c?s:a,.2,15)),u===2){let D=je.clamp(this.grab.s0*this.grab.d0/Math.max(w.distanceTo(C),.02),1,YM);Math.abs(D-this.s)>1e-4*D&&(this.s=D,this.say(this.scaleText(),1.2))}this._anchor(this.grab.W,E),l=.4}let d=(this.head.y-this.groundAt(this.head.x,this.head.z))/this.s,f=je.clamp(1+Math.max(0,d-2)/15,1,10),p=2.2*this.s*f,x=s.ok?s.ax[0]:0,g=s.ok?s.ax[1]:0;if(x||g){let w=this._t[0].set(this.fwd.x,0,this.fwd.z);w.lengthSq()<1e-6&&w.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),w.normalize();let C=p*e,E=x*Math.abs(x),D=g*Math.abs(g);this.p.x+=(w.x*-D-w.z*E)*C,this.p.z+=(w.z*-D+w.x*E)*C,l=Math.max(l,Math.min(1,Math.hypot(x,g)))}let m=a.ok?a.ax[0]:0,b=a.ok?a.ax[1]:0;if(Math.abs(m)>.7&&this.turnArmed){this.turnArmed=!1,this._apply();let w=this.head.x,C=this.head.z;this.yaw+=m>0?-ag:ag;let E=this._t[3].set(this.hl.x,0,this.hl.z).multiplyScalar(this.s).applyAxisAngle(mo,this.yaw);this.p.x=w-E.x,this.p.z=C-E.z,this.pulse=1,this._haptic(a,.15,12)}else Math.abs(m)<.3&&(this.turnArmed=!0);b&&Math.abs(b)>Math.abs(m)&&(this.p.y-=b*Math.abs(b)*1.6*this.s*f*e,b<0&&(this.grounded=!1),l=Math.max(l,Math.abs(b)));let y=this.menu,_=a.ok?a.val[0]:0,S=y?y.point(a):null;if(!this.trig&&_>.6)this.trig=S?"menu":this.grab||this.blink?"none":this.tool()?"tool":"tp",this.trig==="menu"&&y.press(a),this.trig==="tp"&&(this.tp={hit:null});else if(this.trig&&_<.3){if(this.trig==="menu"&&y.release(),this.trig==="tool"&&this.tool()&&this.tool().fire()&&this._haptic(a,.3,25),this.trig==="tp"&&this.tp){let w=this.tp.hit;this.tp=null,this.dots.visible=!1,this.ring.visible=!1,w&&(this._haptic(a,.35,30),this.movedAt=performance.now(),this._blinkTo(()=>this._standAt(w.x,w.z)))}this.trig=null}else this.trig==="menu"?y.dragTo():this.trig==="tool"&&this.tool()&&this.tool().aim(...this._rayW(a));this.tp&&this.trig==="tp"&&(this.grab?(this.tp=null,this.dots.visible=!1,this.ring.visible=!1):this._arc(a)),o(a,4)&&(this.movedAt=performance.now(),this.lifeSizeAtGaze()),o(a,5)&&this.jumpHotspot(this.i+1),(o(s,4)||o(s,5))&&y&&(y.toggle(),this.helpT=Math.min(this.helpT,.3)),o(s,3)&&this.toggleSeated(),y&&y.update(e),this.board&&this.board.update(e);let M=0;if(this.blink){let w=this.blink;if(w.t+=e,w.t>=.09&&w.act){let C=w.act;w.act=null,this._apply(),C()}M=w.t<.09?w.t/.09:Math.max(0,1-(w.t-.09)/.16),w.t>.25&&(this.blink=null)}this._clamp(e,b),this.moving=l,l>0&&(this.movedAt=performance.now()),this.pulse=Math.max(0,this.pulse-e*4);let v=this.vignette?Math.max(l*.85,this.pulse):0;this.vig+=(v-this.vig)*Math.min(1,e*(v>this.vig?10:4)),this.vigMat.uniforms.uR.value=je.lerp(.62,.2,this.vig),this.vigMat.uniforms.uA.value=M,this.vigMesh.visible=this.vig>.02||M>0,this.helpT>0&&(this.helpT-=e,this.help.mat.opacity=Math.min(1,this.helpT/.5),this.helpT<=0&&(this.help.mesh.visible=!1)),this.toastT>0&&(this.toastT-=e,this.toast.mat.opacity=Math.min(1,this.toastT/.4),this.toastT<=0&&(this.toast.mesh.visible=!1)),this.camera.near=og,this.camera.far=Math.max(40,QM/Math.pow(2,Math.floor(Math.log2(this.s)))),this._lod(),(this.cullAt-=e)<=0&&(this.cullAt=.3,this._cullBuildings())}_cullBuildings(){let e=this.getBuildings&&this.getBuildings();if(!e)return;let t=this.tier===1?1/0:this.getQ().bld||300,i=this.head;for(let n of e.group.children){let s=n.geometry.boundingSphere||(n.geometry.computeBoundingSphere(),n.geometry.boundingSphere);n.visible=i.distanceTo(s.center)-s.radius<t}}_readHands(e,t){for(let i of Object.values(this.hands))i.ok=!1;for(let i of e.session.inputSources){let n=this.hands[i.handedness];if(!n||!i.gamepad)continue;let s=e.getPose(i.targetRaySpace,t),a=i.gripSpace?e.getPose(i.gripSpace,t):null;if(!s)continue;n.ok=!0,n.src=i,n.ray.fromArray(s.transform.matrix),n.grip.fromArray((a||s).transform.matrix);let o=i.gamepad.buttons,l=i.gamepad.axes;for(let c=0;c<n.btn.length;c++)n.prev[c]=n.btn[c],n.btn[c]=!!(o[c]&&o[c].pressed),n.val[c]=o[c]?o[c].value:0;n.ax[0]=hg(l.length>3?l[2]:l[0]||0),n.ax[1]=hg(l.length>3?l[3]:l[1]||0)}for(let i of Object.values(this.hands))i.g.visible=i.ok,i.ok&&(i.g.matrix.copy(i.grip),i.g.matrixWorldNeedsUpdate=!0)}_release(){if(this.grab=null,this.s<1.06&&this.s!==1){this._apply();let e=this.head.x,t=this.head.y,i=this.head.z;this.s=1,this._anchor(this._t[0].set(e,t,i),this.hl),this.say("Life size",1.2)}}_clamp(e,t){this._apply();let i=this.bounds,n=this.head,s=je.clamp(n.x,i.x0,i.x1)-n.x,a=je.clamp(n.z,i.z0,i.z1)-n.z;(s||a)&&(this.p.x+=s,this.p.z+=a,this._apply());let o=this.floorAt(n.x,n.z);this.grounded&&!this.grab?this.p.y=this.p.y<o?o:this.p.y+(o-this.p.y)*Math.min(1,e*10):this.p.y<o&&(this.p.y=o,!this.grab&&!(t<0)&&(this.grounded=!0)),this.p.y=Math.min(this.p.y,9e3),this._apply();let l=this.lodCam;l.matrixWorld.copy(this.headW),l.matrixWorldInverse.copy(this.headW).invert(),l.projectionMatrix.copy(this.proj),l.projectionMatrixInverse.copy(this.proj).invert(),l.position.copy(this.head)}tool(){let e=this.menu&&this.menu.ctl.rain;return e&&e.on()?e:null}_rayW(e){let t=this.dolly.matrixWorld,i=e.ray.elements;return[new P().setFromMatrixPosition(e.ray).applyMatrix4(t),new P(-i[8],-i[9],-i[10]).transformDirection(t)]}_arc(e){let t=this._t[0].setFromMatrixPosition(e.ray).applyMatrix4(this.dolly.matrixWorld),i=e.ray.elements,n=this._t[1].set(-i[8],-i[9],-i[10]).applyAxisAngle(mo,this.yaw).normalize(),s=this.s,a=lg*s,o=9.8*s,l=this.bounds,c=e1,h=t1,u=i1,d=(g,m)=>m.set(t.x+n.x*a*g,t.y+n.y*a*g-.5*o*g*g,t.z+n.z*a*g),f=this._t[2],p=null,x=0;for(let g=1;g<=cg&&(d(g*hh,f),!(f.x<l.x0||f.x>l.x1||f.z<l.z0||f.z>l.z1));g++){if(f.y<=this.groundAt(f.x,f.z)){let b=(g-1)*hh,y=g*hh;for(let _=0;_<7;_++){let S=(b+y)/2;d(S,f),f.y<=this.groundAt(f.x,f.z)?y=S:b=S}d(y,f),p={x:f.x,y:this.groundAt(f.x,f.z),z:f.z};break}let m=s*(.006+.0012*(g*hh*lg));c.compose(f,h,u.setScalar(m)),this.dots.setMatrixAt(x++,c)}this.dots.count=x,this.dots.instanceMatrix.needsUpdate=!0,this.dots.visible=x>0,this.dotMat.color.set(p?6220500:16096779),this.tp.hit=p,this.ring.visible=!!p,p&&(this.ring.position.set(p.x,p.y+.03*s,p.z),this.ring.scale.setScalar(s))}_lod(){let e=this.head.y-this.groundAt(this.head.x,this.head.z),t=this.tier===1?e>110?1:0:e>160?1:0;if(t===this.tier)return;this.tier=t;let i=this.getQ(),n=this.getTrees();this.terrain.K=t?i.K*.7:i.K;let s=t?[60,450,15,30]:i.tree;n&&n.setRange(s[0],s[1],s[2],s[3])}};var s1=`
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
}`,r1=`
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
}`;function Yd(r=1.2,e=.006){return new mt({uniforms:{uW:{value:new be(r,e)},uProg:{value:0},uTime:{value:0},uFade:{value:1}},vertexShader:s1,fragmentShader:r1,transparent:!0,depthWrite:!1,toneMapped:!1,side:Pt})}function Jd(r,e){let t=r.length,i=new Float32Array(t*6),n=new Float32Array(t*2),s=new Float32Array(t*4),a=new Float32Array(t*2),o=new Float32Array(t*2),l=[];for(let u=0;u<t;u++){let d=r[u],f=r[Math.max(0,u-1)],p=r[Math.min(t-1,u+1)],x=p.x-f.x,g=p.z-f.z,m=Math.hypot(x,g)||1;x/=m,g/=m;for(let b=0;b<2;b++){let y=u*2+b;i[y*3]=d.x,i[y*3+1]=d.y,i[y*3+2]=d.z,n[y]=b?1:-1,s[y*2]=x,s[y*2+1]=g,a[y]=d.a,o[y]=d.leg}if(u){let b=(u-1)*2;l.push(b,b+1,b+2,b+1,b+3,b+2)}}let c=new Ge;c.setAttribute("position",new De(i,3)),c.setAttribute("side",new De(n,1)),c.setAttribute("tang",new De(s,2)),c.setAttribute("along",new De(a,1)),c.setAttribute("leg",new De(o,1)),c.setIndex(l),c.computeBoundingSphere(),c.boundingSphere&&(c.boundingSphere.radius+=50);let h=new Be(c,e);return h.renderOrder=28,h.frustumCulled=!0,h}function ug(r,e,t){let i=r.geometry.attributes.position;for(let n=0;n<e.length;n++){let s=t(e[n].x,e[n].z);e[n].y=s,i.array[n*6+1]=s,i.array[n*6+4]=s}i.needsUpdate=!0}var a1=`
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
`,Ui=r=>String(r??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),go=r=>r>=1e3?`${(r/1e3).toFixed(r>=1e4?0:1)} km`:`${Math.round(r)} m`,o1=r=>{let e=r/1609.344;return e>=10?`${Math.round(e)} mi`:e>=.2?`${e.toFixed(1)} mi`:`${Math.round(r/.3048).toLocaleString("en-US")} ft`},xo=r=>r>=1e6?`${(r/1e6).toFixed(r>=1e7?0:1)} km² (${(r/259e4).toFixed(r>=259e5?0:1)} sq mi)`:r>=1e4?`${(r/1e4).toFixed(r>=1e5?0:1)} ha (${(r/4046.86).toFixed(r>=4e5?0:1)} acres)`:`${Math.round(r).toLocaleString("en-US")} m² (${Math.round(r*10.764).toLocaleString("en-US")} sq ft)`;function bo(r){if(!Number.isFinite(r))return"a long time";if(r<90)return"about a minute";if(r<3300)return`about ${Math.round(r/60/(r<600?1:5))*(r<600?1:5)} minutes`;if(r<36*3600){let e=r/3600;return`about ${e<3?(Math.round(e*2)/2).toString().replace(".5","½"):Math.round(e)} hour${e>=1.25?"s":""}`}return`about ${Math.round(r/86400)} days`}var dh=class{constructor(e,t){this.ui=e,this.rp=t,document.getElementById("rp-style")||document.head.appendChild(Object.assign(document.createElement("style"),{id:"rp-style",textContent:a1}));let i=document.createElement("div");i.className="row",i.innerHTML='<button class="chip" type="button" aria-pressed="false" title="Click the ground: follow a raindrop downhill to the river and on to the Gulf">Rain drop</button><span class="muted"></span>';let n=e.measureBtn&&e.measureBtn.closest(".row");n?n.after(i):(e.panel||document.body).appendChild(i),this.btn=i.querySelector("button"),this.hint=i.querySelector("span"),this.btn.addEventListener("click",()=>t.setActive(!t.active)),this.card=document.createElement("aside"),this.card.className="rp-card",this.card.hidden=!0,this.card.setAttribute("aria-live","polite"),(e.measureEl&&e.measureEl.parentElement||document.body).appendChild(this.card),this.card.addEventListener("click",s=>{let a=s.target.closest("[data-rp]")?.dataset.rp;a==="close"&&t.setActive(!1),a==="clear"&&t.clear(),a==="frame"&&t.frame(),a==="gulf"&&t.onGulf&&t.onGulf()})}setActive(e){this.btn.classList.toggle("on",e),this.btn.setAttribute("aria-pressed",e),this.hint.textContent=e?"Click the ground anywhere":"",e&&!this.rp.res?this._intro():e||(this.card.hidden=!0)}_intro(){this.card.innerHTML=`<header><h2>Where does my rain go?</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header>
<p>Click anywhere on the ground. A raindrop runs downhill to the river, then on toward the Gulf. Blue lines show where water collects.</p>`,this.card.hidden=!1}error(e){this.card.innerHTML=`<header><h2>Rain drop</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header><p class="rp-err">${Ui(e)}</p>`,this.card.hidden=!1}facts(e){let t=this.rp.d.state,i=this.rp.dd&&this.rp.dd.nldi,n=i&&i.river&&i.river.gnis_name||"the river",s=Math.max(t.speed||0,.05),a=e.river?e.river.len:0;return{river:n,nl:i,v:s,live:!!t.live,rl:a,tRiver:a/s,drop:e.zStart-(e.river?e.river.zEnd:e.zEntry),dropOver:e.zStart-e.zEntry,gulf:i&&i.downstream_km?i.downstream_km:null,names:i&&Array.isArray(i.downstream_names)?i.downstream_names:[],scale:i?l1(i):1}}show(e){if(!e){this.rp.active?this._intro():this.card.hidden=!0;return}let t=this.facts(e),i=[],n=e.paved>.6?"mostly over pavement":e.paved>.15?"partly over pavement":"over the ground";if(e.lenOver<3&&e.river?i.push(`It lands in <b>${Ui(t.river)}</b>.`):i.push(`Runs downhill <b>${go(e.lenOver)}</b> (${o1(e.lenOver)}) ${n}, dropping ${Math.max(t.dropOver,0).toFixed(1)} m (${Math.round(Math.max(t.dropOver,0)/.3048)} ft).`),e.river){if(e.lenOver>=3&&i.push(`Reaches <b>${Ui(t.river)}</b> after <b>${bo(e.tOver)}</b>.`),i.push(`Rides the river <b>${go(t.rl)}</b> to the edge of the scene — ${bo(t.tRiver)} at ${t.v.toFixed(2)} m/s (${t.live?"live gauge":"flow-speed slider"}).`),t.gulf){let a=this.via(t,.01);i.push(`Then about <b>${Math.round(t.gulf).toLocaleString("en-US")} km</b> (${Math.round(t.gulf/1.609).toLocaleString("en-US")} mi) more${dg(a)} to the <b>${Ui(vo(t))}</b>.`)}}else if(e.end==="edge"){i.push(`Leaves the scene on its ${e.exit||""} side after ${bo(e.tOver)}, before it meets ${Ui(t.river)} here.`);let a=e.live;if(a&&a.pending)i.push("Looking up where it goes from there (USGS NLDI)…");else if(a&&a.line){let o=a.join?this.via(t,a.join.kmSnap*t.scale):[],l=a.join?` ${Math.round(a.km-a.join.kmLive).toLocaleString("en-US")} km more${dg(o)} to the <b>${Ui(vo(t))}</b>.`:"";i.push(a.join&&a.join.kmSnap*t.scale<1?`Outside the view it finds a creek to <b>${Ui(t.river)}</b>, which carries it back past the scene (about ${Math.round(a.join.kmLive)} km to the scene's downstream edge), then${l}`:a.join?`Outside the view it joins <b>${Ui(t.river)}</b> after about ${Math.round(a.join.kmLive)} km, then${l}`:`From there about <b>${Math.round(a.km).toLocaleString("en-US")} km</b> (${Math.round(a.km/1.609).toLocaleString("en-US")} mi) of creeks and rivers to the sea.`)}else a&&a.error&&i.push("Where it goes beyond the scene could not be looked up right now (offline?).")}else i.push("The path stops in a spot with no elevation data.");let s=[];e.onRiver?(t.nl&&t.nl.basin_area_head_km2&&t.nl.basin_area_km2&&s.push(["The river here drains",`${Math.round(t.nl.basin_area_head_km2)}–${xo(t.nl.basin_area_km2*1e6)}`]),s.push(["Shaded: the part inside the scene",xo(e.area)])):s.push([e.areaClipped?"Drains to this spot (inside the scene)":"Drains to this spot",xo(e.area)]),t.nl&&t.nl.basin_area_km2&&s.push([`${Ui(t.river)} at the scene's edge`,xo(t.nl.basin_area_km2*1e6)]),s.push(["Start elevation",`${e.zStart.toFixed(1)} m (${Math.round(e.zStart/.3048)} ft)`]),t.drop>.05&&s.push(["Total drop in the scene",`${t.drop.toFixed(1)} m (${Math.round(t.drop/.3048)} ft)`]),this.card.innerHTML=`<header><h2>Where this rain goes</h2><button class="icon-btn" data-rp="close" aria-label="Close">&#215;</button></header>
<ol class="rp-steps">${i.map((a,o)=>`<li${o===i.length-1&&t.gulf&&e.river?' class="rp-gulf"':""}>${a}</li>`).join("")}</ol>
${e.river&&t.nl?fg({line:t.nl.downstream&&t.nl.downstream.coordinates,basin:t.nl.basin,names:t.names,total:t.gulf},vo(t)):""}${!e.river&&e.live&&e.live.line?fg({line:e.live.line,names:e.live.join?t.names.map(a=>({...a,km_from_outlet:a.km_from_outlet-e.live.join.kmSnap*t.scale+e.live.join.kmLive,km_to:a.km_to!==void 0?a.km_to-e.live.join.kmSnap*t.scale+e.live.join.kmLive:void 0})).filter(a=>a.km_to===void 0||a.km_to>e.live.join.kmLive):[],total:e.live.km},e.live.join?vo(t):"the sea"):""}
<dl class="rp-facts">${s.map(([a,o])=>`<dt>${a}</dt><dd>${o}</dd>`).join("")}</dl>
<div class="rp-btns">${this.rp.onGulf&&t.gulf&&(e.river||e.live&&e.live.join)?'<button class="chip small rp-go" type="button" data-rp="gulf" title="Fly out of the scene and follow the drop down the rivers to the Gulf (3D, needs a connection)">Follow to the Gulf ▸</button>':""}<button class="chip small" type="button" data-rp="frame">Show the whole path</button><button class="chip small" type="button" data-rp="clear">Clear</button></div>
<p class="rp-note">Rough estimate. Overland times use the NRCS TR-55 shallow-flow speeds on the 2 m lidar ground; the river leg uses the current river speed. Real runoff also depends on how hard it rains, the soil, and storm drains (not mapped here).${t.nl?` Route to the Gulf: USGS NLDI${t.nl.fetched?`, ${Ui(String(t.nl.fetched).slice(0,10))}`:""}.`:""}</p>`,this.card.hidden=!1}via(e,t){return e.names.filter(i=>i.name&&!/^gulf/i.test(i.name)&&i.km_from_outlet>=t&&i.name!==e.river).map(i=>Ui(i.name))}lines(e){if(!e)return[];let t=this.facts(e),i=[];return e.river?(i.push(e.lenOver<3?`Lands in ${t.river}.`:`Downhill ${go(e.lenOver)}, ${bo(e.tOver)} to ${t.river}.`),i.push(`River ${go(t.rl)} to the scene edge (${bo(t.tRiver)}).`),t.gulf&&i.push(`Then ~${Math.round(t.gulf)} km to the ${vo(t)}.`)):(i.push(`Downhill ${go(e.lenOver)}, then leaves the scene (${e.exit||"edge"}).`),e.live&&e.live.line&&i.push(`Then ~${Math.round(e.live.km)} km to the sea (USGS NLDI).`)),i.push(e.onRiver&&t.nl&&t.nl.basin_area_km2?`The river here drains ~${Math.round(t.nl.basin_area_km2)} km².`:`Area draining here: ${xo(e.area)}.`),i.push("Rough estimate (TR-55)."),i}};function l1(r){let e=r.downstream&&r.downstream.coordinates||[],t=0;for(let i=1;i<e.length;i++)t+=c1(e[i-1],e[i]);return t>0&&r.downstream_km?r.downstream_km/t:1}function c1(r,e){let t=Math.PI/180,i=(e[1]-r[1])*t,n=(e[0]-r[0])*t,s=Math.sin(i/2)**2+Math.cos(r[1]*t)*Math.cos(e[1]*t)*Math.sin(n/2)**2;return 2*6371.0088*Math.asin(Math.min(1,Math.sqrt(s)))}function dg(r){if(!r.length)return"";let e=r.every(i=>/ River$/.test(i)),t=r.map(i=>e?i.replace(/ River$/,""):i);return` via the ${t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0]}${e?t.length>1?" rivers":" River":""}`}function h1(r,e){let t=r.map(e),i=t.map(s=>s[0]),n=t.map(s=>s[1]);return Math.max(Math.max(...i)-Math.min(...i),Math.max(...n)-Math.min(...n))}function vo(r){let e=r.names.find(t=>t.name&&/^gulf/i.test(t.name));return e?e.name:"Gulf of Mexico"}function fg(r,e){let t=r.line||[];if(t.length<2)return"";let i=r.basin,n=(i&&i.type==="Polygon"?i.coordinates[0]:i&&i.type==="MultiPolygon"?i.coordinates[0][0]:null)||[],s=t.concat(n),a=1/0,o=1/0,l=-1/0,c=-1/0,h=s.reduce((ae,j)=>ae+j[1],0)/s.length,u=Math.cos(h*Math.PI/180);for(let[ae,j]of s)a=Math.min(a,ae*u),l=Math.max(l,ae*u),o=Math.min(o,j),c=Math.max(c,j);let d=300,f=170,p=16,x=Math.min((d-2*p)/Math.max(l-a,1e-6),(f-2*p)/Math.max(c-o,1e-6)),g=(d-(l-a)*x)/2,m=(f-(c-o)*x)/2,b=([ae,j])=>[g+(ae*u-a)*x,m+(c-j)*x],y=ae=>ae.map((j,ie)=>{let[fe,Ne]=b(j);return`${ie?"L":"M"}${fe.toFixed(1)},${Ne.toFixed(1)}`}).join(""),_=6371,S=Math.PI/180,M=[0];for(let ae=1;ae<t.length;ae++){let[j,ie]=[t[ae-1],t[ae]],fe=(ie[1]-j[1])*S,Ne=(ie[0]-j[0])*S,ue=Math.sin(fe/2)**2+Math.cos(j[1]*S)*Math.cos(ie[1]*S)*Math.sin(Ne/2)**2;M.push(M[ae-1]+2*_*Math.asin(Math.min(1,Math.sqrt(ue))))}let v=r.total||M[M.length-1],w=M[M.length-1]/(v||1),C=ae=>{let j=ae*w,ie=1;for(;ie<M.length-1&&M[ie]<j;)ie++;let fe=M[ie]>M[ie-1]?(j-M[ie-1])/(M[ie]-M[ie-1]):0;return[t[ie-1][0]+(t[ie][0]-t[ie-1][0])*Math.min(Math.max(fe,0),1),t[ie-1][1]+(t[ie][1]-t[ie-1][1])*Math.min(Math.max(fe,0),1)]},E=(r.names||[]).filter(ae=>ae.name&&Number.isFinite(ae.km_from_outlet)&&!/^gulf/i.test(ae.name)),[D,N]=b(t[0]),[O,I]=b(t[t.length-1]),H=[[D-60,N-16,D+4,N+4],[O-90,I-14,O+6,I+16]],G=E.map(ae=>{let j=Number.isFinite(ae.km_to)?(Math.max(ae.km_from_outlet,0)+ae.km_to)/2:ae.km_from_outlet,[ie,fe]=b(C(j)),Ne=ae.name.replace(/ River$/,""),ue=Number.isFinite(ae.km_to)?` · ${Math.round(Math.max(ae.km_to-Math.max(ae.km_from_outlet,0),0))} km`:"",Ve=(Ne.length+ue.length)*5.2,It=!0,Te=$e=>$e?[ie+5,fe-8,ie+5+Ve,fe+4]:[ie-5-Ve,fe-8,ie-5,fe+4],at=$e=>$e[0]>=2&&$e[2]<=d-2&&!H.some(Et=>$e[0]<Et[2]&&$e[2]>Et[0]&&$e[1]<Et[3]&&$e[3]>Et[1]),Ze=ie<d*.62;return at(Te(Ze))||(Ze=!Ze),!at(Te(Ze))&&ue&&(It=!1,Ve=Ne.length*5.2,Ze=ie<d*.62,at(Te(Ze))||(Ze=!Ze)),at(Te(Ze))?(H.push(Te(Ze)),`<circle cx="${ie.toFixed(1)}" cy="${fe.toFixed(1)}" r="2" class="rp-tick"/><text x="${(ie+(Ze?5:-5)).toFixed(1)}" y="${(fe+3).toFixed(1)}" text-anchor="${Ze?"start":"end"}">${Ui(Ne)}${It?ue:""}</text>`):""}).join(""),[B,Z]=b(t[0]),[X,Y]=b(t[t.length-1]),te=[50,100,200,500].find(ae=>ae/111.2*x>40)||500,Re=te/111.2*x;return`<svg class="rp-inset" viewBox="0 0 ${d} ${f}" role="img" aria-label="Route from the scene to the ${Ui(e)}">
${n.length>2?`<path d="${y(n)}Z" class="rp-basin"/>`:""}<path d="${y(t)}" class="rp-route"/>${G}
<circle cx="${B.toFixed(1)}" cy="${Z.toFixed(1)}" r="3.6" fill="#7dd3fc" stroke="#0b1114"/><text x="${(B+(B<70?-2:-5)).toFixed(1)}" y="${(Z-6).toFixed(1)}" text-anchor="${B<70?"start":"end"}">This scene</text>
<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3.6" fill="#f5b84a" stroke="#0b1114"/><text x="${(X-5).toFixed(1)}" y="${(Y+(Y>f-20?-6:12)).toFixed(1)}" text-anchor="end">${Ui(e)}</text>
<line x1="${d-p-Re}" y1="${f-8}" x2="${d-p}" y2="${f-8}" stroke="#cbd5e1" stroke-width="1.5"/><text x="${d-p}" y="${f-11}" text-anchor="end">${te} km</text>
${n.length>2&&h1(n,b)>14?`<text x="${p-6}" y="${p-4}">Shaded (approx.): the river's catchment upstream</text>`:""}
</svg>`}var pg="https://api.water.usgs.gov/nldi/linked-data";var mg=.003352810681182319,fh=.9996,zt=mg*(2-mg),sr=zt/(1-zt),Un=Math.PI/180,u1=r=>6378137*((1-zt/4-3*zt*zt/64-5*zt**3/256)*r-(3*zt/8+3*zt*zt/32+45*zt**3/1024)*Math.sin(2*r)+(15*zt*zt/256+45*zt**3/1024)*Math.sin(4*r)-35*zt**3/3072*Math.sin(6*r));function Zd(r,e,t=14){let i=(t*6-183)*Un,n=e/fh/(6378137*(1-zt/4-3*zt*zt/64-5*zt**3/256)),s=(1-Math.sqrt(1-zt))/(1+Math.sqrt(1-zt)),a=n+(3*s/2-27*s**3/32)*Math.sin(2*n)+(21*s*s/16-55*s**4/32)*Math.sin(4*n)+151*s**3/96*Math.sin(6*n),o=Math.sin(a),l=Math.cos(a),c=Math.tan(a),h=6378137/Math.sqrt(1-zt*o*o),u=sr*l*l,d=c*c,f=6378137*(1-zt)/(1-zt*o*o)**1.5,p=(r-5e5)/(h*fh),x=a-h*c/f*(p*p/2-(5+3*d+10*u-4*u*u-9*sr)*p**4/24+(61+90*d+298*u+45*d*d-252*sr-3*u*u)*p**6/720);return[(i+(p-(1+2*d+u)*p**3/6+(5-2*u+28*d-3*u*u+8*sr+24*d*d)*p**5/120)/l)/Un,x/Un]}function ph(r,e,t=14){let i=(t*6-183)*Un,n=e*Un,s=Math.sin(n),a=Math.cos(n),o=Math.tan(n),l=6378137/Math.sqrt(1-zt*s*s),c=o*o,h=sr*a*a,u=a*(r*Un-i),d=fh*l*(u+(1-c+h)*u**3/6+(5-18*c+c*c+72*h-58*sr)*u**5/120)+5e5,f=fh*(u1(n)+l*o*(u*u/2+(5-c+9*h+4*h*h)*u**4/24+(61-58*c+c*c+600*h-330*sr)*u**6/720));return[d,f]}function xg(r){let e=r&&r.cors;if(!e)return!1;let t=Object.entries(e).filter(([i])=>/^NLDI/.test(i)).map(([,i])=>i);return t.length>0&&t.every(i=>i==="*")}async function gg(r,e=15e3){let t=new AbortController,i=setTimeout(()=>t.abort(),e);try{let n=await fetch(r,{signal:t.signal,headers:{Accept:"application/json"}});if(!n.ok)throw new Error(`NLDI HTTP ${n.status}`);return await n.json()}finally{clearTimeout(i)}}var yo=(r,e)=>{let t=(e[1]-r[1])*Un,i=(e[0]-r[0])*Un,n=Math.sin(t/2)**2+Math.cos(r[1]*Un)*Math.cos(e[1]*Un)*Math.sin(i/2)**2;return 2*6371.0088*Math.asin(Math.min(1,Math.sqrt(n)))};function d1(r){let e=r.map(l=>l.geometry).filter(l=>l&&(l.type==="LineString"||l.type==="MultiLineString")).flatMap(l=>l.type==="LineString"?[l.coordinates]:l.coordinates).filter(l=>l.length>1);if(!e.length)return[];let t=l=>`${l[0].toFixed(4)},${l[1].toFixed(4)}`,i=new Map,n=new Set;e.forEach((l,c)=>{i.set(t(l[0]),c),n.add(t(l[l.length-1]))});let s=e.findIndex(l=>!n.has(t(l[0])));s<0&&(s=0);let a=[],o=new Set;for(;s!==void 0&&!o.has(s);)o.add(s),a.push(...a.length?e[s].slice(1):e[s]),s=i.get(t(e[s][e[s].length-1]));return a}async function bg(r,e,t,i){let[n,s]=Zd(r+t.e,t.n-e),a=await gg(`${pg}/comid/position?f=json&coords=${encodeURIComponent(`POINT(${n.toFixed(6)} ${s.toFixed(6)})`)}`),o=a&&a.features&&a.features[0],l=o&&(o.properties.comid||o.properties.identifier||o.properties.nhdplus_comid);if(!l)throw new Error("NLDI: no catchment here");let c=await gg(`${pg}/comid/${encodeURIComponent(l)}/navigation/DM/flowlines?distance=3000&f=json`,25e3),h=d1(c&&c.features||[]);if(h.length<2)throw new Error("NLDI: empty route");let u=0,d=1/0;for(let m=0;m<Math.min(h.length,2e3);m++){let b=yo([n,s],h[m]);b<d&&(d=b,u=m)}h=[[n,s],...h.slice(u)];let f=0,p=null,x=-1,g=i&&i.downstream&&i.downstream.coordinates||[];for(let m=1;m<h.length;m++)f+=yo(h[m-1],h[m]);if(g.length>1&&l!==(i.river&&i.river.comid)){let m=Math.max(1,Math.floor(h.length/1500));e:for(let b=0;b<h.length;b+=m)for(let y=0;y<g.length;y+=2)if(Math.abs(h[b][1]-g[y][1])<.004&&yo(h[b],g[y])<.3){x=b,p=y;break e}if(x>=0){let b=0;for(let _=1;_<=x;_++)b+=yo(h[_-1],h[_]);let y=0;for(let _=1;_<=p;_++)y+=yo(g[_-1],g[_]);p={kmLive:b,kmSnap:y}}else p=null}return{line:h,km:f,comid:l,join:p}}var Qd=[1,1,0,-1,-1,-1,0,1],ef=[0,1,1,1,0,-1,-1,-1],f1=16,vg=32,p1=.3048,_o=class{static has(e){return!!(e.rainpath&&e.rainpath.d8&&e.assets&&e.assets[e.rainpath.d8.asset])}constructor(e){this.d=e;let t=e.man.rainpath;this.R=t,this.W=t.w,this.H=t.h,this.cell=t.cell,this.rect=yi(t.bounds,e.man.frame.origin),this.oh=e.man.frame.origin.h,this.active=!1,this.dd=null,this._loading=null,this.res=null,this.anim=null,this.onChange=null,e.U.uRainRect.value.set(this.rect.x0,this.rect.z0,1/this.rect.w,1/this.rect.h),this.group=new ut,this.group.name="rainpath",this.group.visible=!1,e.scene.add(this.group),this.mat=Yd(1.8,.009),this.ctxMat=Yd(3,.009),this.drop=new Be(new es(1,16,12),new Ct({color:12577279,toneMapped:!1,depthTest:!1,transparent:!0,opacity:.95})),this.drop.renderOrder=32,this.drop.visible=!1,this.ring=new Be(new js(.75,1,40).rotateX(-Math.PI/2),new Ct({color:12577279,toneMapped:!1,depthTest:!1,transparent:!0,side:Pt})),this.ring.renderOrder=32,this.ring.visible=!1,this.group.add(this.drop,this.ring);let n=new Ge().setAttribute("position",new De(new Float32Array(6),3));this.laser=new Gi(n,new en({color:8246268,transparent:!0,opacity:.8,depthTest:!1,toneMapped:!1})),this.laser.frustumCulled=!1,this.laser.renderOrder=33,this.laser.visible=!1,this.aimRing=this.ring.clone(),this.aimRing.material=this.ring.material.clone(),this.aimRing.visible=!1,e.scene.add(this.laser,this.aimRing),this.aimHit=null,this.rise=null,this.panel=new dh(e.ui,this)}async load(){if(this.dd)return this.dd;this._loading=this._loading||(async()=>{let{store:e}=this.d,t=this.R,i=this.W*this.H,[n,s,a]=await Promise.all([e.arrayBuffer(t.d8.asset).then(Ss).then(u=>new Uint8Array(u)),t.acc&&e.has(t.acc.asset)?e.arrayBuffer(t.acc.asset).then(Ss).then(u=>new Uint8Array(u)):null,t.nldi&&e.has(t.nldi.asset)?e.json(t.nldi.asset).catch(()=>null):null]);if(n.length!==i)throw new Error(`rain path grid ${n.length} != ${this.W}x${this.H}`);let o=new Uint8Array(i*2);if(s){let u=this.W,d=this.H;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let x=0;for(let g=Math.max(0,f-1);g<=Math.min(d-1,f+1);g++)for(let m=Math.max(0,p-1);m<=Math.min(u-1,p+1);m++){let b=s[g*u+m];b>x&&(x=b)}o[(f*u+p)*2+1]=x}}let l=new Qt(o,this.W,this.H,an,Lt);l.flipY=!1,l.minFilter=lt,l.magFilter=lt,l.generateMipmaps=!1,l.unpackAlignment=2,l.colorSpace=$t,l.needsUpdate=!0,this.d.U.uRain.value=l;let c=-1,h=-1;for(let u=0;u<i;u++)(n[u]&15)===8&&n[u]&vg&&s&&s[u]>h&&(h=s[u],c=u);return{code:n,acc:s,nldi:a,tex:o,t:l,outlet:c,seen:new Uint8Array(i),queue:new Int32Array(i)}})();try{this.dd=await this._loading}finally{this._loading=null}return this.dd}async setActive(e){if(e=!!e,e===this.active)return;this.active=e;let{state:t,on:i}=this.d;if(e&&t.measure&&i.measure(!1),e&&i.closeCard&&i.closeCard(),this.panel.setActive(e),this.d.dom&&(this.d.dom.style.cursor=e?"crosshair":""),e){try{await this.load()}catch(n){console.warn("rain path",n),this.panel.error("The rain-path data could not be loaded."),this.active=!1,this.panel.setActive(!1);return}this.group.visible=!0}else this.clear();this._fadeTo=e?1:0,this._changed()}clear(){for(let e of[...this.group.children])e.userData.route&&(this.group.remove(e),e.geometry.dispose());if(this.res=null,this.anim=null,this.drop.visible=!1,this.ring.visible=!1,this.dd){let e=this.dd.tex;for(let t=0;t<e.length;t+=2)e[t]=0;this.dd.t.needsUpdate=!0}this.panel.show(null),this._changed()}_changed(){this.onChange&&this.onChange()}async dropAt(e,t){if(!this.active)return;let i=await this.load(),n=Math.floor((e-this.rect.x0)/this.cell),s=Math.floor((t-this.rect.z0)/this.cell);if(n<0||s<0||n>=this.W||s>=this.H){this.panel.error("Click inside the detailed part of the scene.");return}this.clear();let a=this.res=this._trace(i,n,s,e,t);a.onRiver=!!a.river&&a.lenOver<3&&i.outlet>=0,this._watershed(i,a.onRiver?i.outlet:s*this.W+n,a),this._build(a),this.panel.show(a),this._changed(),a.end==="edge"&&xg(i.nldi)&&this._live(a)}async _live(e){e.live={pending:!0},this.panel.show(e);let t=e.ov[e.ov.length-1],i=this.d.man.frame.origin;try{let n=await bg(t[0],t[1],i,this.dd.nldi);if(this.res!==e)return;e.live=n;let s=n.line.map(([a,o])=>{let[l,c]=ph(a,o);return[l-i.e,-(c-i.n)]});this._ctxRibbon(e,s,e.pts.length?e.pts[e.pts.length-1]:null),e.ctx&&(this.anim?this.anim.tC=2.5:this.anim={t:0,tO:0,tR:0,tC:2.5,ctxOnly:!0},this.ctxMat.uniforms.uProg.value=-1)}catch(n){if(console.warn("rain path: live NLDI",n),this.res!==e)return;e.live={error:String(n&&n.message||n)}}this.panel.show(e),this._changed()}_ctxRibbon(e,t,i){let n=this.d.man.bounds&&this.d.man.bounds.context,s=this.d.man.frame.origin,a=n?([c,h])=>c>=n[0]-s.e&&c<=n[2]-s.e&&h>=-(n[3]-s.n)&&h<=-(n[1]-s.n):()=>!0,o=[];for(let c of t)if(a(c))o.push(c);else if(o.length)break;if(i&&o.unshift([i.x,i.z]),o.length<2)return;let l=this._smooth(o.flatMap((c,h)=>h?[c,c]:[c]),6,2,0);if(l.length>1){let c=Jd(l,this.ctxMat);c.userData.route=!0,this.group.add(c),e.ctx={pts:l,mesh:c,len:l[l.length-1].a}}}_xz(e){let t=e%this.W,i=e/this.W|0;return[this.rect.x0+(t+.5)*this.cell,this.rect.z0+(i+.5)*this.cell]}_wet(e,t,i,n){if(e.code[t]&vg)return!0;let s=this.d.getWater();return!s||!this.d.state.layers.water?!1:s.surfaceAt(i,n)>this.d.hf.sample(i,n)+.02}_trace(e,t,i,n,s){let{code:a}=e,o=this.W,l=this.H,c=[],h=i*o+t,u="edge",d=-1,f=0,p=new Set;for(;;){c.push(h);let[M,v]=this._xz(h);if(d<0&&this._wet(e,h,M,v)){d=c.length-1;break}let w=a[h]&15;if(w===8){u="edge";break}if(w>8){u="nodata";break}let C=h%o+Qd[w],E=(h/o|0)+ef[w];if(C<0||E<0||C>=o||E>=l){u="edge";break}if(h=E*o+C,p.has(h)||++f>6e4){u="loop";break}p.add(h)}let x=this.d.hf,g=c.map(M=>this._xz(M));g[0]=[n,s];let m=g.map(([M,v])=>x.sample(M,v)),b=0,y=0,_=0;for(let M=1;M<g.length;M++){let v=Math.hypot(g[M][0]-g[M-1][0],g[M][1]-g[M-1][1]),w=Math.max(0,M-3),C=Math.min(g.length-1,M+2),E=0;for(let O=w+1;O<=C;O++)E+=Math.hypot(g[O][0]-g[O-1][0],g[O][1]-g[O-1][1]);let D=Math.max(.005,(m[w]-m[C])/Math.max(E,1)),N=(a[c[M]]&f1)!==0;b+=v/((N?20.3282:16.1345)*Math.sqrt(D)*p1),y+=v,N&&(_+=v)}let S={x0:n,z0:s,cells:c,ov:g,end:d>=0?"river":u,lenOver:y,tOver:b,paved:y?_/y:0,zStart:m[0]+this.oh,zEntry:(d>=0?this.d.groundAt(g[g.length-1][0],g[g.length-1][1]):m[m.length-1])+this.oh,river:null};return d>=0&&(S.river=this._riverLeg(e,h)),S.end!=="river"&&S.end==="edge"&&(S.exit=this._side(c[c.length-1])),S}_side(e){let t=e%this.W,i=e/this.W|0;return[[i,"north"],[this.H-1-i,"south"],[t,"west"],[this.W-1-t,"east"]].sort((s,a)=>s[0]-a[0])[0][1]}_riverLeg(e,t){let[i,n]=this._xz(t),s=this.d.man.hydro&&this.d.man.hydro.centerline,a=[];if(s&&s.length>2){let c=0,h=1/0;for(let u=0;u<s.length;u++){let d=(s[u][0]-i)**2+(s[u][1]-n)**2;d<h&&(h=d,c=u)}if(c<s.length-1){let u=s[c],d=s[c+1];((i-u[0])*(d[0]-u[0])+(n-u[1])*(d[1]-u[1]))/((d[0]-u[0])**2+(d[1]-u[1])**2||1)>.5&&c++}a.push([i,n]);for(let u=c;u<s.length;u++)a.push([s[u][0],s[u][1]])}else{let{code:c}=e,h=this.W,u=t,d=0;for(;;){a.push(this._xz(u));let f=c[u]&15;if(f>=8||++d>6e4)break;let p=u%h+Qd[f],x=(u/h|0)+ef[f];if(p<0||x<0||p>=h||x>=this.H)break;u=x*h+p}}let o=0;for(let c=1;c<a.length;c++)o+=Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1]);let l=a[a.length-1];return{pts:a,len:o,zEnd:this.d.groundAt(l[0],l[1])+this.oh}}_watershed(e,t,i){let{code:n,seen:s,queue:a,tex:o,t:l}=e,c=this.W,h=this.H;s.fill(0);let u=0,d=0,f=0;a[d++]=t,s[t]=1;let p=c,x=0,g=h,m=0;for(;u<d;){let b=a[u++],y=b%c,_=b/c|0;f++,o[b*2]=255,y<p&&(p=y),y>x&&(x=y),_<g&&(g=_),_>m&&(m=_);for(let S=0;S<8;S++){let M=y+Qd[S],v=_+ef[S];if(M<0||v<0||M>=c||v>=h)continue;let w=v*c+M;!s[w]&&(n[w]&15)===(S+4&7)&&(s[w]=1,a[d++]=w)}}l.needsUpdate=!0,i.area=f*this.cell*this.cell,i.areaClipped=p===0||g===0||x===c-1||m===h-1,i.wsBox=[this.rect.x0+p*this.cell,this.rect.z0+g*this.cell,this.rect.x0+(x+1)*this.cell,this.rect.z0+(m+1)*this.cell]}_yAt(e,t){return this.d.groundAt(e,t)}_smooth(e,t,i,n){if(e.length<2)return[];let s=e.filter((c,h)=>h%2===0||h===e.length-1).map(([c,h])=>new P(c,0,h));s.length<2&&s.push(new P(e[e.length-1][0],0,e[e.length-1][1]));let a=new Na(s,!1,"centripetal"),o=a.getLength(),l=Math.max(2,Math.min(6e3,Math.ceil(o/t)));return a.getSpacedPoints(l).map((c,h)=>({x:c.x,y:this._yAt(c.x,c.z),z:c.z,a:n+o*h/l,leg:i}))}_build(e){let t=this._smooth(e.ov.length>1?e.ov:[e.ov[0],e.ov[0].map(c=>c+.01)],1,0,0),i=t.length?t[t.length-1].a:0,n=e.river?this._smooth(e.river.pts,2,1,i):[],s=t.concat(n);if(e.pts=s,e.aOver=i,e.aEnd=s.length?s[s.length-1].a:0,s.length>1){let c=Jd(s,this.mat);c.userData.route=!0,this.group.add(c),e.mesh=c}let a=this.dd&&this.dd.nldi;if(e.ctx=null,e.river&&a&&a.downstream_xz&&a.downstream_xz.length>=4){let c=a.downstream_xz,h=[];for(let u=0;u<c.length;u+=2)h.push([c[u],c[u+1]]);this._ctxRibbon(e,h,s[s.length-1])}this.rise=this.d.state.rise;let o=je.clamp(2+i/110,2.5,9),l=n.length?je.clamp(2+(e.aEnd-i)/700,2,6):0;this.anim={t:0,tO:o,tR:l,tC:e.ctx?2.5:0},this.mat.uniforms.uProg.value=0,this.ctxMat.uniforms.uProg.value=-1,this.ring.position.set(e.x0,this._yAt(e.x0,e.z0),e.z0),this.ring.visible=!0}_at(e,t){let i=0,n=e.length-1;for(;n-i>1;){let l=i+n>>1;e[l].a<=t?i=l:n=l}let s=e[i],a=e[n],o=a.a>s.a?je.clamp((t-s.a)/(a.a-s.a),0,1):0;return[s.x+(a.x-s.x)*o,s.y+(a.y-s.y)*o,s.z+(a.z-s.z)*o]}update(e,t){let i=this.d.U,n=i.uRainP.value;if(!this.active&&n.x===0&&n.y===0&&!this.group.visible)return;let s=Math.min(1,e*4);if(n.y+=((this.active?1:0)-n.y)*s,n.x+=((this.active&&this.res?1:0)-n.x)*s,!this.active&&n.x<.01&&n.y<.01){n.set(0,0,0,0),this.group.visible=!1,this.mat.uniforms.uProg.value=0;return}this.mat.uniforms.uTime.value+=e,this.ctxMat.uniforms.uTime.value+=e;let a=this.res,o=this.anim,l=d=>Math.max(.35,t.position.distanceTo(d)*.013);if(a&&this.d.state.rise!==this.rise&&a.pts&&(this.rise=this.d.state.rise,a.mesh&&ug(a.mesh,a.pts,(d,f)=>this._yAt(d,f))),this.ring.visible&&(this.ring.scale.setScalar(l(this.ring.position)*2.2),this.ring.material.opacity=.5+.4*Math.sin(this.mat.uniforms.uTime.value*4)),!a||!o)return;o.t+=e;let c=a.pts,h=null,u=null;if(o.ctxOnly?o.t<o.tC&&(h=a.aEnd,u=a.ctx.len*(o.t/o.tC)):o.t<o.tO?h=a.aOver*m1(o.t/o.tO):o.t<o.tO+o.tR?h=a.aOver+(a.aEnd-a.aOver)*((o.t-o.tO)/o.tR):a.ctx&&o.t<o.tO+o.tR+o.tC&&(h=a.aEnd,u=a.ctx.len*((o.t-o.tO-o.tR)/o.tC)),h!==null){this.mat.uniforms.uProg.value=h;let d=this._at(c,h);if(this.drop.position.set(d[0],d[1]+.3,d[2]),u!==null){this.ctxMat.uniforms.uProg.value=u;let f=this._at(a.ctx.pts,u);this.drop.position.set(f[0],f[1]+.3,f[2])}this.drop.scale.setScalar(l(this.drop.position)),this.drop.visible=!0}else this.mat.uniforms.uProg.value=1e9,this.ctxMat.uniforms.uProg.value=1e9,this.drop.visible=!1,this.anim=null,this._changed()}aim(e,t){let i=this.d.hf.raycast(e,t);this.aimHit=i;let n=this.laser.geometry.attributes.position.array,s=i||{x:e.x+t.x*50,y:e.y+t.y*50,z:e.z+t.z*50};return n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=s.x,n[4]=s.y,n[5]=s.z,this.laser.geometry.attributes.position.needsUpdate=!0,this.laser.visible=!0,this.aimRing.visible=!!i,i&&(this.aimRing.position.set(i.x,this._yAt(i.x,i.z)+.03,i.z),this.aimRing.scale.setScalar(Math.max(.3,Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)*.02))),i}fire(){this.laser.visible=!1,this.aimRing.visible=!1;let e=this.aimHit;return this.aimHit=null,e&&this.dropAt(e.x,e.z),!!e}summary(){return this.panel.lines(this.res)}frame(){let e=this.res;if(!e||!e.pts||!this.d.flyTo)return;let t=1/0,i=1/0,n=-1/0,s=-1/0;for(let h of e.pts)t=Math.min(t,h.x),i=Math.min(i,h.z),n=Math.max(n,h.x),s=Math.max(s,h.z);e.wsBox&&(t=Math.min(t,e.wsBox[0]),i=Math.min(i,e.wsBox[1]),n=Math.max(n,e.wsBox[2]),s=Math.max(s,e.wsBox[3]));let a=(t+n)/2,o=(i+s)/2,l=Math.max(120,Math.hypot(n-t,s-i)*.62),c=this._yAt(a,o);this.d.flyTo([a-l*.25,c+l*1.05,o+l*.75],[a,c,o])}};function m1(r){return r=Math.min(Math.max(r,0),1),r*r*(3-2*r)}var Mo=63710088e-1,_n=Math.PI/180,mh=class{constructor(e,t){this.lon0=e,this.lat0=t,this.p0=t*_n}fwd(e,t,i=[0,0]){let n=t*_n,s=(e-this.lon0)*_n,a=Math.cos(n)*Math.sin(s);return i[0]=Mo*.5*Math.log((1+a)/(1-a)),i[1]=-Mo*(Math.atan2(Math.tan(n),Math.cos(s))-this.p0),i}inv(e,t,i=[0,0]){let n=-t/Mo+this.p0,s=e/Mo;return i[1]=Math.asin(Math.sin(n)/Math.cosh(s))/_n,i[0]=this.lon0+Math.atan2(Math.sinh(s),Math.cos(n))/_n,i}},tf=(r,e)=>r/2**e*360-180,nf=(r,e)=>Math.atan(Math.sinh(Math.PI*(1-2*r/2**e)))/_n,So=(r,e)=>(r+180)/360*2**e,wo=(r,e)=>{let t=Math.sin(r*_n);return(.5-Math.log((1+t)/(1-t))/(4*Math.PI))*2**e};function yg(r,e){let t=(e[1]-r[1])*_n,i=(e[0]-r[0])*_n,n=Math.sin(t/2)**2+Math.cos(r[1]*_n)*Math.cos(e[1]*_n)*Math.sin(i/2)**2;return 2*(Mo/1e3)*Math.asin(Math.min(1,Math.sqrt(n)))}var g1=86400,gh=class{constructor(e){this.j=e;let t=e.route.coordinates,i=t.length,n=1/0,s=-1/0,a=1/0,o=-1/0;for(let[h,u]of t)n=Math.min(n,h),s=Math.max(s,h),a=Math.min(a,u),o=Math.max(o,u);this.bbox=[n,a,s,o],this.tm=new mh((n+s)/2,(a+o)/2),this.n=i,this.x=new Float64Array(i),this.z=new Float64Array(i),this.km=new Float64Array(i),this.el=new Float32Array(i);let l=[0,0],c=0;for(let h=0;h<i;h++)this.tm.fwd(t[h][0],t[h][1],l),this.x[h]=l[0],this.z[h]=l[1],h&&(c+=yg(t[h-1],t[h])),this.km[h]=Array.isArray(e.km)?e.km[h]:c,this.el[h]=Array.isArray(e.elev_m)?Math.max(e.elev_m[h],0):0;this.total=this.km[i-1],this.segments=(e.segments||[]).filter(h=>Number.isFinite(h.km_from)&&Number.isFinite(h.km_to)).sort((h,u)=>h.km_from-u.km_from),this.reservoirs=(e.reservoirs||[]).filter(h=>Number.isFinite(h.km)).sort((h,u)=>h.km-u.km),this.places=(e.places||[]).filter(h=>Number.isFinite(h.lon)&&Number.isFinite(h.lat)).map(h=>{let[u,d]=this.tm.fwd(h.lon,h.lat);return{...h,x:u,z:d,km:Number.isFinite(h.km)?h.km:this.nearestKm(u,d)}}).sort((h,u)=>h.km-u.km),this.ecoregions=(e.ecoregions||[]).filter(h=>Number.isFinite(h.km_from)&&Number.isFinite(h.km_to)),this.maxEl=Math.max(...this.el,1),this._smooth(),this._clock()}_idx(e){let t=0,i=this.n-1;if(e<=this.km[0])return 0;if(e>=this.km[i])return i-1;for(;i-t>1;){let n=t+i>>1;this.km[n]<=e?t=n:i=n}return t}at(e,t={}){let i=this._idx(e),n=this.km[i+1]-this.km[i],s=n>0?Math.min(Math.max((e-this.km[i])/n,0),1):0;return t.x=this.x[i]+(this.x[i+1]-this.x[i])*s,t.z=this.z[i]+(this.z[i+1]-this.z[i])*s,t.el=this.el[i]+(this.el[i+1]-this.el[i])*s,t.k=i,t.u=s,t}nearestKm(e,t){let i=1/0,n=0;for(let s=0;s<this.n-1;s++){let a=this.x[s],o=this.z[s],l=this.x[s+1]-a,c=this.z[s+1]-o,h=l*l+c*c,u=h>0?Math.min(Math.max(((e-a)*l+(t-o)*c)/h,0),1):0,d=(a+l*u-e)**2+(o+c*u-t)**2;d<i&&(i=d,n=this.km[s]+(this.km[s+1]-this.km[s])*u)}return n}segmentAt(e){return this.segments.find(t=>e>=t.km_from&&e<t.km_to)||this.segments[this.segments.length-1]||null}ecoregionAt(e){return this.ecoregions.find(t=>e>=t.km_from&&e<t.km_to)||null}_smooth(){let t=Math.ceil(this.total/.25)+1,i=new Float64Array(t),n=new Float64Array(t),s={};for(let u=0;u<t;u++)this.at(Math.min(u*.25,this.total),s),i[u]=s.x,n[u]=s.z;let a=10,o=30,l=[];for(let u=-o;u<=o;u++)l.push(Math.exp(-(u*u)/(2*a*a)));let c=new Float64Array(t),h=new Float64Array(t);for(let u=0;u<t;u++){let d=0,f=0,p=0;for(let x=-o;x<=o;x++){let g=Math.min(Math.max(u+x,0),t-1),m=l[x+o];d+=i[g]*m,f+=n[g]*m,p+=m}c[u]=d/p,h[u]=f/p}this.cam={step:.25,m:t,x:c,z:h}}smoothAt(e,t={}){let i=this.cam,n=Math.min(Math.max(e/i.step,0),i.m-1.001),s=Math.floor(n),a=n-s,o=Math.max(s-1,0),l=Math.min(s+1,i.m-1),c=Math.min(s+2,i.m-1),h=(u,d,f,p)=>.5*(2*d+(-u+f)*a+(2*u-5*d+4*f-p)*a*a+(-u+3*d-3*f+p)*a*a*a);return t.x=h(i.x[o],i.x[s],i.x[l],i.x[c]),t.z=h(i.z[o],i.z[s],i.z[l],i.z[c]),t}heading(e,t,i=[1,0]){let n=this.smoothAt(Math.max(e-t,0)),s=this.smoothAt(Math.min(e+t,this.total)),a=s.x-n.x,o=s.z-n.z,l=Math.hypot(a,o)||1;return i[0]=a/l,i[1]=o/l,i}_clock(){this.speedNote=this.segments.some(a=>a.speed_note)?"placeholder speeds":"assumed 0.5 m/s",this.lakes=this.reservoirs.filter(a=>a.hold_days_placeholder>0).map(a=>{let o=Number.isFinite(a.km_from)?a.km_from:a.km-.5,l=Number.isFinite(a.km_to)?a.km_to:a.km+.5;return{r:a,a:Math.max(Math.min(o,l),0),b:Math.min(Math.max(o,l),this.total),hold:a.hold_days_placeholder*g1}});let t=new Set([0,this.total]);for(let a of this.segments)t.add(Math.min(Math.max(a.km_from,0),this.total)),t.add(Math.min(Math.max(a.km_to,0),this.total));for(let a of this.lakes)t.add(a.a),t.add(a.b);let i=[...t].sort((a,o)=>a-o),n=[0],s=[0];for(let a=1;a<i.length;a++){let o=(i[a-1]+i[a])/2,l=this.segmentAt(o),c=l&&l.speed_ms>0?l.speed_ms:.5,h=(i[a]-i[a-1])*1e3/c,u=this.lakes.find(d=>o>d.a&&o<d.b);n.push(n[a-1]+h),s.push(s[a-1]+(u?u.hold*(i[a]-i[a-1])/Math.max(u.b-u.a,1e-6):h))}this.clockK=i,this.clockTs=n,this.clockTf=s,this.totalSec=s[s.length-1],this.totalSecSkip=n[n.length-1]}timeAt(e,t=!0){let i=this.clockK,n=t?this.clockTs:this.clockTf,s=0,a=i.length-1;if(e<=i[0])return 0;if(e>=i[a])return n[a];for(;a-s>1;){let o=s+a>>1;i[o]<=e?s=o:a=o}return n[s]+(n[a]-n[s])*(e-i[s])/Math.max(i[a]-i[s],1e-9)}lakeAt(e){return this.lakes.find(t=>e>=t.a&&e<t.b)||null}};var rr=`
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
`,_g=`
uniform sampler2D uH;
float dec(ivec2 p) {
  vec3 c = texelFetch(uH, clamp(p, ivec2(0), ivec2(255)), 0).rgb * 255.0;
  return c.r * 256.0 + c.g + c.b / 256.0 - 32768.0;
}
float hAt(vec2 uv) {
  vec2 p = uv * 256.0 - 0.5; vec2 f = fract(p); ivec2 i = ivec2(floor(p));
  return mix(mix(dec(i), dec(i + ivec2(1, 0)), f.x), mix(dec(i + ivec2(0, 1)), dec(i + ivec2(1, 1)), f.x), f.y);
}
`,Mg=`
${rr}
${_g}
uniform float uSkirt;       // skirt depth (m, before exaggeration)
uniform vec3 uTile;         // tile x, y, 2^z (Web Mercator): lon / lat of each vertex for the land cover
uniform vec4 uLCBox;        // land-cover box w, s, e, n (deg)
uniform float uLCOn;
varying vec2 vUv;
varying vec3 vW;
varying float vH;
varying vec3 vLC;           // land-cover uv, weight (0 outside the box / far away / off)

void main() {
  vUv = uv;
  float h = hAt(uv);
  vH = h;
  vec3 p = vec3(position.x, (max(h, 0.0) - position.y * uSkirt) * uExag, position.z);
  p = curved(p);
  vW = p;
  float my = 3.141592653589793 * (1.0 - 2.0 * (uTile.y + uv.y) / uTile.z);
  vec2 ll = vec2((uTile.x + uv.x) / uTile.z * 360.0 - 180.0, degrees(atan(sinh(my))));
  vec2 t = vec2((ll.x - uLCBox.x) / (uLCBox.z - uLCBox.x), (uLCBox.w - ll.y) / (uLCBox.w - uLCBox.y));
  float edge = smoothstep(0.0, 0.02, min(min(t.x, t.y), min(1.0 - t.x, 1.0 - t.y)));
  vLC = vec3(t, edge * uLCOn * (1.0 - smoothstep(90000.0, 240000.0, length(p - uCam))));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Sg=`
${rr}
${_g}
uniform vec2 uTexel;        // metres per texel (east, south)
uniform float uFade;        // 0..1 tile fade-in
// journey v2: land cover (class index per texel, EPSG:4326 box), drape (warped about the camera: R HUC lines,
// G roads, B county lines, A lakes) and layer styles
uniform sampler2D uLC;
uniform sampler2D uDrape;
uniform vec3 uDr;           // drape centre x, z, k (m); the warp is per pixel (per-vertex interpolation kinks edges)
uniform float uDrOn;        // 0 before the first drape render
varying vec2 vUv;
varying vec3 vW;
varying float vH;
varying vec3 vLC;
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
// land cover: an RGBA style texture built on the CPU from the class indices (rgb = the tint the relief colour moves
// towards, a = how far; see LC_STYLE in journey.js), hardware-filtered and mipmapped, in an EPSG:4326 box
vec4 landCover() {
  if (vLC.z <= 0.004) return vec4(0.0);
  vec4 s = texture2D(uLC, vLC.xy);
  return vec4(s.a > 0.004 ? s.rgb / s.a : vec3(0.0), s.a * vLC.z);   // stored premultiplied (clean filtering at class edges)
}
vec3 waterCol(vec3 base, float depth) {
  vec3 v = normalize(uCam - vW);
  vec3 water = mix(base, vec3(0.025, 0.09, 0.17), depth);
  float fr = 0.03 + 0.97 * pow(1.0 - max(v.y, 0.0), 5.0);
  vec3 r = reflect(-v, vec3(0.0, 1.0, 0.0));
  return mix(water, skyCol(r), fr * 0.55) + vec3(1.0, 0.85, 0.6) * pow(max(dot(r, uSun), 0.0), 220.0) * 0.6;
}
void main() {
  // slope from texel differences; at a tile edge the missing neighbour is not clamped into a half-size step
  // (that made the faint seams): one-sided differences over the true spacing instead
  float d = 1.0 / 256.0, lo = 0.5 / 256.0, hi = 255.5 / 256.0;
  vec2 ux0 = vec2(clamp(vUv.x - d, lo, hi), vUv.y), ux1 = vec2(clamp(vUv.x + d, lo, hi), vUv.y);
  vec2 uz0 = vec2(vUv.x, clamp(vUv.y - d, lo, hi)), uz1 = vec2(vUv.x, clamp(vUv.y + d, lo, hi));
  float sx = max((ux1.x - ux0.x) * 256.0, 0.5), sz = max((uz1.y - uz0.y) * 256.0, 0.5);
  float hx0 = max(hAt(ux0), 0.0), hx1 = max(hAt(ux1), 0.0);
  float hz0 = max(hAt(uz0), 0.0), hz1 = max(hAt(uz1), 0.0);
  vec3 n = normalize(vec3(-(hx1 - hx0) / (sx * uTexel.x) * uExag, 1.0, -(hz1 - hz0) / (sz * uTexel.y) * uExag));
  float h = vH;
  vec4 dr = vec4(0.0);
  if (uDrOn > 0.0) { vec2 q = vW.xz - uDr.xy; dr = texture2D(uDrape, q / (1.0 + length(q) / uDr.z) / (2.0 * uDr.z) + 0.5); }
  vec3 col;
  if (h < 0.2) {                 // Terrarium sea is 0 m (SRTM areas) or negative (bathymetry)
    float depth = clamp(-h / 40.0, 0.0, 1.0);
    col = waterCol(vec3(0.09, 0.27, 0.30), depth);
    col = mix(col, vec3(0.20, 0.30, 0.24), smoothstep(-1.0, 0.2, h) * 0.25);   // shallows
  } else {
    float wobble = vnoise(vW.xz / 2600.0) * 0.6 + vnoise(vW.xz / 700.0) * 0.4;
    vec3 base = hypso(h + (wobble - 0.5) * 40.0);
    vec4 lc = landCover();
    // keep the relief's lightness: the land-cover tint is scaled to the hypsometric brightness
    float lum = dot(base, vec3(0.3, 0.55, 0.15)), llum = max(dot(lc.rgb, vec3(0.3, 0.55, 0.15)), 1e-3);
    base = mix(base, lc.rgb * mix(1.0, lum / llum, 0.45), lc.a);
    float slope = 1.0 - n.y;
    base = mix(base, vec3(0.42, 0.36, 0.27), smoothstep(0.04, 0.30, slope) * 0.6);
    float lam = max(dot(n, uSun), 0.0);
    float sky = 0.5 + 0.5 * n.y;
    col = base * (vec3(1.0, 0.92, 0.80) * pow(lam, 1.2) * 1.25 + vec3(0.32, 0.40, 0.55) * sky * 0.42);
    // lakes (real outlines from the drape's A channel)
    float lake = smoothstep(0.3, 0.7, dr.a);
    if (lake > 0.0) col = mix(col, waterCol(vec3(0.07, 0.23, 0.30), 0.35), lake);
    // shoreline: a thin light edge where the fill fades
    col = mix(col, vec3(0.55, 0.70, 0.78), (1.0 - abs(dr.a * 2.0 - 1.0)) * step(0.02, dr.a) * 0.35);
  }
  // draped lines (atlas style; blue is kept for water): counties = light stone dashes, roads = warm cream,
  // watershed divides = violet on top
  col = mix(col, vec3(0.86, 0.82, 0.74), dr.b * 0.45);
  col = mix(col, vec3(0.97, 0.82, 0.58), dr.g * 0.75);
  col = mix(col, vec3(0.62, 0.42, 0.88), dr.r * 0.8);
  col = haze(col, vW);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,wg=`
varying vec2 vNdc;
void main() { vNdc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,Eg=`
${rr}
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
varying vec2 vNdc;
void main() {
  vec4 v = uInvProj * vec4(vNdc, 1.0, 1.0);
  vec3 d = normalize((uCamWorld * vec4(v.xyz / v.w, 0.0)).xyz);
  gl_FragColor = vec4(skyCol(d), 1.0);
  #include <colorspace_fragment>
}`,Tg=`
${rr}
attribute vec2 aDir;        // unit tangent (east, south)
attribute float aSide;      // -1 / +1
attribute float aKm;
attribute float aHalf;      // half width (m)
attribute float aLake;      // 0..1 inside a reservoir drawn as a real outline (the ribbon thins and fades there)
uniform vec2 uRes;          // drawing-buffer size (px)
uniform float uMinPx;
uniform float uPull;        // fraction of the view distance the ribbon is drawn towards the camera
uniform float uLift;
varying float vKm;
varying float vSide;
varying float vD;
varying float vLake;
uniform float uPullM;       // + an absolute pull (m): the DEM banks stand above the smoothed route elevations
// pulling a vertex along its view ray keeps its screen position and only moves its depth in front of the banks
vec4 clipOf(vec3 p) { vec4 v = viewMatrix * vec4(curved(p), 1.0); v.xyz *= 1.0 - min(uPull + uPullM / max(length(v.xyz), 1.0), 0.6); return projectionMatrix * v; }
void main() {
  vKm = aKm; vSide = aSide; vLake = aLake;
  vec3 c = vec3(position.x, max(position.y, 0.0) * uExag + uLift, position.z);
  vec3 nrm = vec3(-aDir.y, 0.0, aDir.x);
  vec4 cc = clipOf(c), oc = clipOf(c + nrm * aHalf);
  float px = length((oc.xy / oc.w - cc.xy / cc.w) * 0.5 * uRes);
  float k = px < uMinPx * 0.5 ? uMinPx * 0.5 / max(px, 1e-3) : 1.0;
  if (cc.w < 1.0) k = 1.0;
  vec3 p = c + nrm * aHalf * k * aSide;
  vD = length(p - uCam);
  gl_Position = clipOf(p);
}`,Ag=`
${rr}
uniform float uDropKm;
uniform float uTrailKm;
uniform float uOpacity;
uniform float uLeadKm;      // soft edge of the travelled part at the drop (km)
varying float vKm;
varying float vSide;
varying float vD;
varying float vLake;
void main() {
  vec3 river = vec3(0.16, 0.42, 0.72);
  vec3 done = vec3(0.30, 0.62, 0.92);
  // no hard step at the drop: the travelled colour and the trail rise over uLeadKm just behind it
  float behind = smoothstep(uDropKm + uLeadKm * 0.25, uDropKm - uLeadKm, vKm);
  vec3 col = mix(river, done, behind * 0.8);
  float t = max(uDropKm - vKm, 0.0) / max(uTrailKm, 1e-3);
  float trail = behind * (1.0 - smoothstep(0.0, 1.0, t));
  col = mix(col, vec3(0.95, 1.05, 1.15), trail * 0.55);
  float edge = 1.0 - smoothstep(0.55, 1.0, abs(vSide));
  float far = 1.0 - smoothstep(180000.0, 420000.0, vD);
  float a = (0.45 + 0.55 * edge) * uOpacity * max(far, 0.25) * (1.0 - 0.55 * vLake * (1.0 - trail));
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`,Rg=`
${rr}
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
}`,Cg=`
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
}`,Pg=`
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Lg=`
uniform sampler2D uTex;
uniform float uA;
varying vec2 vUv;
void main() { gl_FragColor = vec4(texture2D(uTex, vUv).rgb, uA); }`;var x1=900,Ig=3e4,sf=class{constructor(e,t,i){this.z=e,this.x=t,this.y=i,this.key=`${e}/${t}/${i}`,this.state=0,this.kids=null,this.used=0}},xh=class{constructor(e){let t=e.route;this.tm=e.tm,this.route=t,this.url=e.url,this.zmin=e.zmin??6,this.zmax=e.zmax??12,this.U=e.uniforms,this.group=e.group,this.nodes=new Map,this.ready=0,this.inflight=new Map,this.arrived=[],this.frame=0,this.G=64,this.texelPx=1.6,this.cap=260,this.maxInflight=6,this.maxBuild=4,this.stats={drawn:0,cached:0,loading:0,failed:0,requested:0,loaded:0,bytes:0},this.errors=0,this.okCount=0,this._box=new li,this._fr=new Fi,this._m=new Pe,this._v=new P;let i=[];for(let x=0;x<=t.total;x+=1){let g=t.at(x);i.push(g.x,g.z)}this.rpts=i;let[n,s,a,o]=t.bbox,l=this.zmin,c=3.2,h=2.8,u=Math.floor(So(n-c,l)),d=Math.floor(So(a+c,l)),f=Math.floor(wo(o+h,l)),p=Math.floor(wo(s-h,l));this.roots=[];for(let x=f;x<=p;x++)for(let g=u;g<=d;g++)this.roots.push(this._node(l,g,x))}setQuality(e){Object.assign(this,e)}_node(e,t,i){let n=`${e}/${t}/${i}`,s=this.nodes.get(n);if(s)return s;s=new sf(e,t,i);let a=1/0,o=1/0,l=-1/0,c=-1/0,h=[0,0];for(let p=0;p<=4;p++)for(let[x,g]of[[p/4,0],[p/4,1],[0,p/4],[1,p/4]])this.tm.fwd(tf(t+x,e),nf(i+g,e),h),a=Math.min(a,h[0]),l=Math.max(l,h[0]),o=Math.min(o,h[1]),c=Math.max(c,h[1]);s.ax=a,s.az=o,s.bx=l,s.bz=c,s.w=l-a;let u=1/0,d=this.rpts;for(let p=0;p<d.length;p+=2){let x=Math.max(a-d[p],0,d[p]-l),g=Math.max(o-d[p+1],0,d[p+1]-c);u=Math.min(u,x*x+g*g)}let f=Math.sqrt(u)/1e3;return s.maxZ=f<7?12:f<16?11:f<35?10:f<75?9:f<150?8:7,this.nodes.set(n,s),s}_kids(e){if(!e.kids){let t=e.z+1,i=e.x*2,n=e.y*2;e.kids=[this._node(t,i,n),this._node(t,i+1,n),this._node(t,i,n+1),this._node(t,i+1,n+1)]}return e.kids}update(e,t,i){this.frame++;let n=this.frame,s=this.U,a=s.uExag.value,o=e.position;this._fr.setFromProjectionMatrix(this._m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let l=t/(2*Math.tan(e.fov*Math.PI/360)),c=[],h=[],u=this._box,d=this._v,f=x=>{let g=Math.max(x.ax-o.x,0,o.x-x.bx),m=Math.max(x.az-o.z,0,o.z-x.bz),b=Math.max(Math.abs(x.ax-o.x),Math.abs(x.bx-o.x)),y=Math.max(Math.abs(x.az-o.z),Math.abs(x.bz-o.z));if(u.min.set(x.ax,-(b*b+y*y)/(2*63710088e-1)-50,x.az),u.max.set(x.bx,x1*a-(g*g+m*m)/(2*63710088e-1),x.bz),!this._fr.intersectsBox(u))return;x.used=n;let _=Math.max(u.distanceToPoint(d.copy(o)),1),S=x.w/256*l/_;if(x.z<Math.min(x.maxZ,this.zmax)&&S>this.texelPx){let M=this._kids(x),v=!0;for(let w of M)w.used=n,w.state!==2&&(v=!1,(w.state!==3||performance.now()-w.failedAt>Ig)&&c.push([w,_]));if(v){for(let w of M)f(w);return}}x.state===2?h.push(x):(x.state!==3||performance.now()-x.failedAt>Ig)&&c.push([x,_])};for(let x of this.roots)f(x);for(let x of this.group.children)x.visible=!1;let p=0;for(let x of h)x.d2=((x.ax+x.bx)/2-o.x)**2+((x.az+x.bz)/2-o.z)**2;h.sort((x,g)=>x.d2-g.d2),h.forEach((x,g)=>{x.mesh.visible=!0,x.mesh.renderOrder=g,x.used=n,p+=x.tris}),this.stats.drawn=h.length,this.stats.tris=p,c.sort((x,g)=>x[0].z-g[0].z||x[1]-g[1]);for(let[x]of c){if(this.inflight.size>=this.maxInflight)break;(x.state===0||x.state===3)&&this._load(x)}for(let[x]of c)x.wanted=n;for(let[x,g]of this.inflight)n-x.wanted>120&&(g.abort(),this.inflight.delete(x),x.state=0);for(let x=0;x<this.maxBuild&&this.arrived.length;x++)this._build(...this.arrived.shift());if(this.ready>this.cap){let x=[...this.nodes.values()].filter(g=>g.state===2&&n-g.used>30&&g.z>this.zmin).sort((g,m)=>g.used-m.used);for(let g=0;g<x.length&&this.ready>this.cap;g++)this._evict(x[g])}this.stats.cached=this.ready,this.stats.loading=this.inflight.size+this.arrived.length}_load(e){let t=new AbortController;e.state=1,e.wanted=this.frame,this.inflight.set(e,t),this.stats.requested++;let i=this.url.replace("{z}",e.z).replace("{x}",e.x).replace("{y}",e.y);fetch(i,{signal:t.signal,mode:"cors",credentials:"omit"}).then(n=>{if(!n.ok)throw new Error(`HTTP ${n.status}`);return n.blob()}).then(n=>(this.stats.bytes+=n.size,createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}))).then(n=>{if(this.inflight.get(e)!==t){n.close();return}this.inflight.delete(e),this.okCount++,this.arrived.push([e,n])}).catch(n=>{t.signal.aborted||(this.inflight.delete(e),e.state=3,e.failedAt=performance.now(),this.errors++,this.stats.failed++,this.errors<=3&&console.warn("journey tile",e.key,n.message||n))})}_build(e,t){if(e.state!==1){t.close();return}let i=this.G,n=i+1,s=n*n+4*i,a=e.z,o=new Float32Array(s*3),l=new Float32Array(s*2),c=[0,0],h=new Float64Array(n),u=new Float64Array(n);for(let S=0;S<n;S++)h[S]=tf(e.x+S/i,a),u[S]=nf(e.y+S/i,a);for(let S=0;S<n;S++)for(let M=0;M<n;M++){let v=S*n+M;this.tm.fwd(h[M],u[S],c),o[v*3]=c[0],o[v*3+2]=c[1],l[v*2]=M/i,l[v*2+1]=S/i}let d=[];for(let S=0;S<i;S++)d.push(S);for(let S=0;S<i;S++)d.push(S*n+i);for(let S=i;S>0;S--)d.push(i*n+S);for(let S=i;S>0;S--)d.push(S*n);let f=n*n;d.forEach((S,M)=>{let v=f+M;o[v*3]=o[S*3],o[v*3+1]=1,o[v*3+2]=o[S*3+2],l[v*2]=l[S*2],l[v*2+1]=l[S*2+1]});let p=new Uint16Array(i*i*6+d.length*6),x=0;for(let S=0;S<i;S++)for(let M=0;M<i;M++){let v=S*n+M,w=v+1,C=v+n,E=C+1;p[x++]=v,p[x++]=C,p[x++]=w,p[x++]=w,p[x++]=C,p[x++]=E}for(let S=0;S<d.length;S++){let M=d[S],v=d[(S+1)%d.length],w=f+S,C=f+(S+1)%d.length;p[x++]=M,p[x++]=C,p[x++]=w,p[x++]=M,p[x++]=v,p[x++]=C}let g=new Ge;g.setAttribute("position",new De(o,3)),g.setAttribute("uv",new De(l,2)),g.setIndex(new De(p,1));let m=new _t(t);m.flipY=!1,m.premultiplyAlpha=!1,m.generateMipmaps=!1,m.minFilter=m.magFilter=Ut,m.colorSpace=$t,m.needsUpdate=!0;let b=this.U,y=new mt({vertexShader:Mg,fragmentShader:Sg,uniforms:{uCam:b.uCam,uSun:b.uSun,uExag:b.uExag,uHaze:b.uHaze,uH:{value:m},uTexel:{value:new be(e.w/256,(e.bz-e.az)/256)},uSkirt:{value:Math.max(e.w/i*.6,20)},uFade:{value:1},uTile:{value:new P(e.x,e.y,2**e.z)},uLC:b.uLC,uLCBox:b.uLCBox,uLCOn:b.uLCOn,uDrape:b.uDrape,uDr:b.uDr,uDrOn:b.uDrOn}}),_=new Be(g,y);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.visible=!1,this.group.add(_),e.mesh=_,e.tex=m,e.bmp=t,e.state=2,e.tris=p.length/3,e.pix=null,this.ready++,this.stats.loaded++}_evict(e){this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.tex.dispose(),e.bmp&&e.bmp.close(),e.mesh=e.tex=e.bmp=e.pix=null,e.state=0,this._last===e&&(this._last=null),this.ready--}heightAt(e,t){let i=this.tm.inv(e,t,this._ll||(this._ll=[0,0])),n=this._last,s=0,a=0;if(n&&n.state===2&&n.pix?(s=So(i[0],n.z),a=wo(i[1],n.z),(Math.floor(s)!==n.x||Math.floor(a)!==n.y||n.z<Math.min(11,this.zmax)&&n.kids&&n.kids.some(o=>o.state===2))&&(n=null)):n=null,n)return this.lastZ=n.z,this._sample(n,s,a);for(let o=Math.min(11,this.zmax);o>=this.zmin;o--)if(s=So(i[0],o),a=wo(i[1],o),n=this.nodes.get(`${o}/${Math.floor(s)}/${Math.floor(a)}`),!(!n||n.state!==2)){if(!n.pix)try{let l=new OffscreenCanvas(256,256),c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(n.bmp,0,0),n.pix=c.getImageData(0,0,256,256).data}catch{return null}return this._last=n,this.lastZ=n.z,this._sample(n,s,a)}return null}_sample(e,t,i){let n=(t-Math.floor(t))*256-.5,s=(i-Math.floor(i))*256-.5,a=Math.floor(n),o=Math.floor(s),l=n-a,c=s-o,h=e.pix,u=(d,f)=>{d=Math.min(Math.max(d,0),255),f=Math.min(Math.max(f,0),255);let p=(f*256+d)*4;return h[p]*256+h[p+1]+h[p+2]/256-32768};return(u(a,o)*(1-l)+u(a+1,o)*l)*(1-c)+(u(a,o+1)*(1-l)+u(a+1,o+1)*l)*c}dispose(){for(let e of this.nodes.values())e.state===2&&this._evict(e);for(let e of this.inflight.values())e.abort();this.inflight.clear()}};var b1=`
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
.jr-back { white-space: nowrap; } .jr-bs { display: none; }
.jr-lay > button { white-space: nowrap; }
.jr-title { padding: 7px 12px; }
.jr-title h1 { margin: 0; font-size: 14px; } .jr-title p { margin: 1px 0 0; color: var(--muted); font-size: 11.5px; }
.jr-ex { margin-left: auto; display: flex; gap: 8px; align-items: center; padding: 7px 12px; font-size: 12px; }
.jr-ex input { width: 110px; accent-color: var(--accent); }
.jr-labels { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.jl { position: absolute; left: 0; top: 0; width: 0; height: 0; pointer-events: none; visibility: hidden; }
.jl span { position: absolute; left: 0; top: 0; white-space: nowrap; pointer-events: auto; font: 500 12px/1.15 system-ui, sans-serif; color: #f1f5f9;
  text-shadow: 0 0 2px rgba(6,12,16,.95), 0 0 6px rgba(6,12,16,.75), 0 1px 2px rgba(0,0,0,.9); }
.jl i { position: absolute; left: -3.5px; top: -3.5px; width: 7px; height: 7px; border-radius: 50%; background: #fde68a; box-shadow: 0 0 0 1.5px rgba(0,0,0,.55); }
/* route places (journey.json): featured, clickable */
.jl.jl-route span { font-weight: 650; cursor: pointer; }
.jl.k-confluence i { background: #7dd3fc; } .jl.k-lake i { background: #38bdf8; border-radius: 2px; } .jl.k-mouth i { background: #f5b84a; }
.jl.k-gauge i { background: #a7f3d0; border-radius: 1px; } .jl.k-ecoregion span { font-style: italic; color: #d9f99d; font-weight: 500; }
.jl.k-city i { width: 6px; height: 6px; left: -3px; top: -3px; background: #f8fafc; }
/* towns by rank */
.jl-town i { background: #f8fafc; width: 5px; height: 5px; left: -2.5px; top: -2.5px; }
.jl-town.r1 span { font: 650 15px/1.1 system-ui, sans-serif; letter-spacing: .2px; }
.jl-town.r1 i { width: 8px; height: 8px; left: -4px; top: -4px; border-radius: 2px; background: #fef3c7; }
.jl-town.r2 span { font: 600 13px/1.1 system-ui, sans-serif; }
.jl-town.r2 i { width: 6px; height: 6px; left: -3px; top: -3px; }
.jl-town.r3 span { font: 500 12px/1.1 system-ui, sans-serif; color: #e2e8f0; }
.jl-town.r4 span { font: 500 11px/1.1 system-ui, sans-serif; color: #cbd5e1; }
.jl-town.r4 i { width: 4px; height: 4px; left: -2px; top: -2px; background: #cbd5e1; }
.jl-town.callout span { color: #fff; font-weight: 650; background: rgba(8,18,26,.55); padding: 2px 6px; border-radius: 6px; border: 1px solid rgba(255,255,255,.18); text-shadow: none; }
.jl-other i { background: #c4b5fd; width: 5px; height: 5px; left: -2.5px; top: -2.5px; border-radius: 1px; } .jl-other span { font: italic 500 11px/1.1 system-ui, sans-serif; color: #ddd6fe; }
/* areal names */
.jl-area span { white-space: normal; max-width: 180px; width: max-content; text-align: center; }
.jl-huc span { font: italic 600 12.5px/1.15 Georgia, 'Times New Roman', serif; color: #e9d5ff; letter-spacing: 1.2px; }
.jl-huc.h4 span { font: 500 12px/1.2 system-ui, sans-serif; letter-spacing: 3.5px; color: rgba(233,213,255,.7); max-width: 260px; }
.jl-huc.h12 span { font-size: 11px; color: rgba(233,213,255,.82); letter-spacing: .3px; max-width: 150px; }
.jl-lake span { font: italic 600 12px/1.1 Georgia, 'Times New Roman', serif; color: #7dd3fc; }
.jl-county span { font: 600 10.5px/1.1 system-ui, sans-serif; letter-spacing: 2.2px; color: rgba(221,214,254,.72); }
/* road shields: Interstate (blue / red), US (white shield), Texas state highway (white rectangle) */
.jl-shield span, .jl-stack b { font: 700 10.5px/1 system-ui, sans-serif; text-shadow: none; padding: 3px 5px 3px; border-radius: 3px; letter-spacing: .2px; display: inline-block; }
.jl-shield.s-interstate span, .jl-stack b.s-interstate { color: #fff; background: linear-gradient(#c8102e 0 30%, #fff 30% 36%, #003f87 36%); border-radius: 3px 3px 9px 9px; box-shadow: 0 0 0 1px #fff, 0 1px 3px rgba(0,0,0,.6); padding: 4px 5px 4px; }
.jl-shield.s-us span, .jl-stack b.s-us { color: #111; background: #fff; border-radius: 3px 3px 9px 9px; box-shadow: 0 0 0 1.5px #111, 0 1px 3px rgba(0,0,0,.6); }
.jl-shield.s-state span, .jl-stack b.s-state { color: #111; background: #fff; box-shadow: 0 0 0 1.5px #111, 0 1px 3px rgba(0,0,0,.6); }
.jl-stack span { display: flex; gap: 4px; text-shadow: none; padding: 1px; }
.jl-lead { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
.jl-lead line { stroke: rgba(241,245,249,.8); stroke-width: 1.2; }
/* layers menu, "now in" chip, entering banner */
.jr-lay { position: relative; }
.jr-lay > button { font: 600 12px system-ui, sans-serif; color: var(--text); padding: 8px 12px; cursor: pointer; }
.jr-lay-m { position: absolute; right: 0; top: calc(100% + 6px); padding: 8px 10px; min-width: 190px; display: grid; gap: 4px; }
.jr-lay-m[hidden] { display: none; }
.jr-lay-m label { display: flex; gap: 8px; align-items: center; font-size: 12.5px; cursor: pointer; padding: 3px 2px; }
.jr-lay-m input { accent-color: var(--accent); }
.jr-lay-m .sw { width: 14px; height: 3px; border-radius: 2px; display: inline-block; margin-left: auto; }
.jr-now { position: absolute; left: 14px; top: 64px; padding: 6px 11px 7px; font-size: 12px; pointer-events: auto; max-width: min(520px, calc(100% - 28px)); }
.jr-now[hidden] { display: none; }
.jr-now .k { color: var(--muted); font-size: 10px; text-transform: uppercase; letter-spacing: .9px; }
.jr-now b { font-weight: 650; color: #bfdbfe; } .jr-now .s { color: var(--muted); }
.jr-now .t { font-size: 11px; color: #e9d5ff; max-height: 0; opacity: 0; overflow: hidden; transition: max-height .35s, opacity .35s, margin .35s; }
.jr-now .t.on { max-height: 20px; opacity: 1; margin-top: 3px; }
.jr-now b.flash { animation: jr-flash 1.6s ease-out; border-radius: 4px; }
@keyframes jr-flash { 0% { background: rgba(196,181,253,.45); } 100% { background: transparent; } }
.jr-banner { position: absolute; left: 50%; top: 150px; transform: translate(-50%, -6px); text-align: center; pointer-events: none; opacity: 0; transition: opacity .6s, transform .6s;
  padding: 10px 34px 12px; background: radial-gradient(ellipse at center, rgba(6,12,16,.5) 0%, rgba(6,12,16,.28) 45%, transparent 72%); }
.jr-banner.on { opacity: 1; transform: translate(-50%, 0); }
.jr-banner .k { font: 600 11px system-ui, sans-serif; letter-spacing: 3px; text-transform: uppercase; color: rgba(191,219,254,.9); text-shadow: 0 1px 4px #000; }
.jr-banner h3 { margin: 3px 0 2px; font: italic 600 24px/1.15 Georgia, 'Times New Roman', serif; color: #f8fafc; text-shadow: 0 1px 3px #000, 0 0 14px rgba(0,0,0,.7); }
.jr-banner p { margin: 0; font-size: 12px; color: rgba(226,232,240,.9); text-shadow: 0 1px 3px #000; }
.jr-skip { display: flex; gap: 6px; align-items: center; font-size: 11.5px; color: var(--muted); cursor: pointer; }
.jr-skip input { accent-color: var(--accent); }
.jr-lake-note { font-size: 10.5px; color: #bae6fd; border: 1px solid rgba(125,211,252,.35); border-radius: 999px; padding: 2px 8px; cursor: help; }
.jr-lake-note[hidden] { display: none; }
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
@media (max-width: 560px) { .jr-title { display: none; } .jr-bl { display: none; } .jr-bs { display: inline; } .jr-top { gap: 6px; left: 10px; right: 10px; }
  .jr-ex { padding: 7px 9px; } .jr-now { left: 10px; right: 10px; max-width: none; } .jr-now > div.s { display: none; } .jr-banner { width: calc(100% - 40px); } }
@media (max-width: 720px) { .jr-title p, .jr-ex span { display: none; } .jr-now { top: 60px; font-size: 11px; } .jr-banner h3 { font-size: 19px; } .jr-ex input { width: 80px; } .jr-cap { left: 14px; right: 14px; width: auto; bottom: 196px; } .jr-prof { height: 90px; } }
`,ci=r=>String(r??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Dg=["rgba(163,230,53,.16)","rgba(250,204,21,.14)","rgba(251,146,60,.13)","rgba(45,212,191,.14)","rgba(167,139,250,.14)","rgba(244,114,182,.12)"],Fg=["#38bdf8","#60a5fa","#818cf8","#2dd4bf","#22d3ee"];function v1(r){let e=r/86400;if(e<1)return`${Math.max(Math.round(r/3600),0)} h`;let t=Math.floor(e),i=Math.round((e-t)*24);return e>=45?`Day ${t+1} (~${Math.round(e/30.4)} months)`:i===24?`Day ${t+2}`:`Day ${t+1} · ${i} h`}var bh=class{constructor(e,t,i,n){this.route=i,this.cb=n,document.getElementById("jr-style")||document.head.appendChild(Object.assign(document.createElement("style"),{id:"jr-style",textContent:b1}));let s=this.el=document.createElement("div");s.className="jr-root",s.hidden=!0;let a=[...new Set(i.segments.map(f=>f.name.replace(/ River$/,"")))].join(" → ");s.innerHTML=`<div class="jr-hit" aria-label="Journey view: drag to look around, scroll to zoom"></div>
<div class="jr-labels" aria-hidden="true"></div>
<div class="jr-top">
  <button class="jr-back jr-glass" type="button" data-j="back" aria-label="Back to Larkspur">&#8592; <span class="jr-bl">Back to Larkspur</span><span class="jr-bs">Back</span></button>
  <div class="jr-title jr-glass"><h1>Journey to the Gulf</h1><p>${ci(a||"Downstream")} → Gulf · ${Math.round(i.total)} km (${Math.round(i.total/1.609)} mi)</p></div>
  <label class="jr-ex jr-glass" title="Vertical exaggeration: the relief is stretched so the gentle Texas slopes are visible"><span>Relief</span><input type="range" min="1" max="8" step="0.5" value="4" data-j="ex"><output>4×</output></label>
  <div class="jr-lay"><button class="jr-glass" type="button" data-j="layers" aria-expanded="false" aria-haspopup="true">Layers ▾</button>
    <div class="jr-lay-m jr-glass" hidden role="menu"></div></div>
</div>
<div class="jr-now jr-glass" hidden aria-live="polite"></div>
<div class="jr-banner" aria-live="polite"><div class="k">Entering</div><h3></h3><p></p></div>
<div class="jr-note jr-glass" hidden></div>
<div class="jr-load"></div>
<aside class="jr-cap jr-glass" hidden aria-live="polite"></aside>
<div class="jr-strip jr-glass">
  <div class="jr-row">
    <button class="jr-play" type="button" data-j="play" aria-label="Play">&#9654;</button>
    <button class="jr-chip" type="button" data-j="speed" title="Playback speed">1×</button>
    <div class="jr-clock" title="Time since the drop left the scene (illustrative)">0 h</div>
    <span class="jr-tag" title="">Illustrative times</span>
    <label class="jr-skip" title="On: the clock counts river travel only. Off: each reservoir's placeholder hold replaces the travel time across it."><input type="checkbox" data-j="skip" checked>Skip lake time</label>
    <span class="jr-lake-note" hidden></span>
    <div class="jr-info"></div>
    <button class="jr-chip" type="button" data-j="view" title="Reset the chase camera (double-click the map does the same)">Chase view</button>
  </div>
  <canvas class="jr-prof" aria-label="Elevation profile from the scene to the Gulf; drag to move the drop"></canvas>
</div>
<div class="jr-attr"></div>
<div class="jr-fade"></div>`,e.appendChild(s);let o=f=>s.querySelector(f);this.hit=o(".jr-hit"),this.labelsEl=o(".jr-labels"),this.note=o(".jr-note"),this.load=o(".jr-load"),this.cap=o(".jr-cap"),this.playBtn=o("[data-j=play]"),this.speedBtn=o("[data-j=speed]"),this.clock=o(".jr-clock"),this.info=o(".jr-info"),this.tag=o(".jr-tag"),this.canvas=o(".jr-prof"),this.ex=o("[data-j=ex]"),this.exOut=o(".jr-ex output"),this.attr=o(".jr-attr"),this.fadeEl=o(".jr-fade"),this.strip=o(".jr-strip"),this.top=o(".jr-top"),this.now=o(".jr-now"),this.banner=o(".jr-banner"),this.layBtn=o("[data-j=layers]"),this.layMenu=o(".jr-lay-m"),this.skip=o("[data-j=skip]"),this.lakeNote=o(".jr-lake-note");let l=i.reservoirs.filter(f=>f.hold_days_placeholder>0).map(f=>`${f.name}: held ~${f.hold_days_placeholder} days`).join("; "),c=new Map;for(let f of i.segments){let p=f.name.replace(/ River$/,"");c.set(p,[...c.get(p)||[],(+f.speed_ms).toFixed(2)])}this.tag.title=`The clock is illustrative: each river uses a placeholder speed (${[...c].map(([f,p])=>`${f} ${[...new Set(p)].join("–")} m/s`).join(", ")})${l?`; ${l}`:""}. Real travel depends on the flow — days in a flood, months in a drought.`,s.addEventListener("click",f=>{let p=f.target.closest("[data-j]")?.dataset.j;if(p==="back")n.back();else if(p==="play")n.play();else if(p==="speed")n.speed();else if(p==="view")n.resetView();else if(p==="layers"){let x=this.layMenu.hidden;this.layMenu.hidden=!x,this.layBtn.setAttribute("aria-expanded",String(x))}p!=="layers"&&!f.target.closest(".jr-lay-m")&&!this.layMenu.hidden&&(this.layMenu.hidden=!0,this.layBtn.setAttribute("aria-expanded","false"))}),this.skip.addEventListener("change",()=>n.skipLake(this.skip.checked)),this.layMenu.addEventListener("change",f=>{let p=f.target.dataset.l;p&&n.layer(p,f.target.checked)}),this.ex.addEventListener("input",()=>{this.exOut.textContent=`${this.ex.value}×`,n.exag(+this.ex.value)});let h=!1,u=f=>{let p=this.canvas.getBoundingClientRect();n.scrub(Math.min(Math.max((f.clientX-p.left)/p.width,0),1)*i.total,h)};this.canvas.addEventListener("pointerdown",f=>{h=!0,this.canvas.setPointerCapture(f.pointerId),u(f)}),this.canvas.addEventListener("pointermove",f=>{h&&u(f)});let d=f=>{h&&(h=!1,u(f))};this.canvas.addEventListener("pointerup",d),this.canvas.addEventListener("pointercancel",d),this.static=null,this.lastKm=-1,this.capShown=-1}setAttribution(e){this.attr.innerHTML=e}setNote(e){e!==this._n&&(this._n=e,this.note.hidden=!e,e&&(this.note.textContent=e))}setLoading(e){let t=e?`Loading terrain… ${e}`:"";t!==this._l&&(this._l=t,this.load.textContent=t,this.load.style.opacity=e?1:0)}setPlaying(e){this.playBtn.innerHTML=e?"&#10074;&#10074;":"&#9654;",this.playBtn.setAttribute("aria-label",e?"Pause":"Play")}setSpeed(e){this.speedBtn.textContent=`${e}×`}caption(e){if(e===this.capShown)return;if(this.capShown=e,e<0){this.cap.hidden=!0;return}let t=this.route.places[e];this.cap.innerHTML=`<div class="k">${ci(t.kind||"place")} · km ${Math.round(t.km)}</div><h2>${ci(t.name)}</h2>${t.blurb?`<p>${ci(t.blurb)}</p>`:""}${t.source?`<p><a href="${ci(t.source)}" target="_blank" rel="noopener noreferrer">Source</a></p>`:""}`,this.cap.hidden=!1}readout(e,t,i,n){let s=this.route,a=s.segmentAt(e),o=s.ecoregionAt(e),l=v1(t);l!==this._c&&(this.clock.textContent=this._c=l);let c=`<b>${ci(a?a.name:"River")}</b> · km ${Math.round(e)} of ${Math.round(s.total)} · ${Math.round(i)} m (${Math.round(i/.3048)} ft) above sea level${o?` · ${ci(o.name)}`:""}`;c!==this._h&&(this.info.innerHTML=this._h=c)}setLayers(e){this.layMenu.innerHTML=e.map(([t,i,n,s])=>`<label><input type="checkbox" data-l="${ci(t)}"${n?" checked":""}>${ci(i)}${s?`<span class="sw" style="background:${ci(s)}"></span>`:""}</label>`).join(""),this.layBtn.parentElement.hidden=!e.length}setNow(e,t){let i=e?`${e.huc8?.huc}|${e.huc12?.huc}|${e.huc4?.huc}`:"";if(i===this._now)return;if(this._now=i,!e||!e.huc8&&!e.huc12){this.now.hidden=!0;return}let n=s=>ci(String(s.name||s.huc).replace(/ Watershed$/i,""));this.now.innerHTML=`<div class="k">Now in · watershed</div>${e.huc8?`<b>${n(e.huc8)}</b> <span class="s">HUC8</span>`:""}${e.huc12?` › <b>${n(e.huc12)}</b> <span class="s">HUC12</span>`:""}<div class="s">${e.huc4?`${n(e.huc4)} (HUC4)`:""}${t?`${e.huc4?" · ":""}${ci(t.name||"Texas-Gulf Region")} (HUC2 ${ci(t.huc||"12")})`:""}</div>`,this.now.title=[e.huc8&&`HUC8 ${e.huc8.huc}`,e.huc12&&`HUC12 ${e.huc12.huc}`].filter(Boolean).join(" · "),this.now.insertAdjacentHTML("beforeend",'<div class="t"></div>'),this.now.hidden=!1}toast12(e){let t=this.now.querySelector(".t"),i=this.now.querySelectorAll("b")[1];t&&(t.textContent=`↳ entering the ${String(e).replace(/ Watershed$/i,"")} sub-watershed`,i&&i.classList.add("flash"),requestAnimationFrame(()=>t.classList.add("on")),clearTimeout(this._tt),this._tt=setTimeout(()=>t.classList.remove("on"),2600))}showBanner(e,t,i){this.banner.querySelector(".k").textContent=e,this.banner.querySelector("h3").textContent=t,this.banner.querySelector("p").textContent=i||"",this.banner.classList.add("on"),clearTimeout(this._bt),this._bt=setTimeout(()=>this.banner.classList.remove("on"),3600)}bannerBox(){if(!this.banner.classList.contains("on"))return null;let e=this.banner.getBoundingClientRect(),t=this.labelsEl.getBoundingClientRect();return[e.left-t.left-10,e.top-t.top-6,e.right-t.left+10,e.bottom-t.top+6]}hideBanner(){clearTimeout(this._bt),this.banner.classList.remove("on")}setLakeNote(e,t){e!==this._ln&&(this._ln=e,this.lakeNote.hidden=!e,this.lakeNote.textContent=e||"",this.lakeNote.title=t||"")}labelBounds(){if(!this._lim||++this._limN>30){this._limN=0;let e=Math.max(this.top.offsetTop+this.top.offsetHeight,this.now.hidden?0:this.now.offsetTop+this.now.offsetHeight)+6;this._lim=[0,e,this.labelsEl.clientWidth,this.strip.offsetTop-6];let t=`${Math.max(this.el.clientHeight-this.strip.offsetTop+8,0)}px`;t!==this._cb&&(this._cb=t,this.cap.style.bottom=t)}return this._lim}drawProfile(e,t){let i=this.canvas,n=Math.min(window.devicePixelRatio||1,2),s=Math.round(i.clientWidth*n),a=Math.round(i.clientHeight*n);if(!s||!a||((i.width!==s||i.height!==a||!this.static)&&(i.width=s,i.height=a,this.static=this._static(s,a,n),t=!0),!t&&Math.abs(e-this.lastKm)<this.route.total/s/4))return;this.lastKm=e;let o=i.getContext("2d"),l=this.route,{x:c,y:h,top:u,bot:d}=this.static;o.clearRect(0,0,s,a),o.drawImage(this.static.can,0,0);let f=c(e);o.save(),o.beginPath(),o.rect(c(0),0,f-c(0),a),o.clip(),o.fillStyle="rgba(125, 211, 252, .28)",o.fill(this.static.area),o.restore();let p=l.at(e);o.strokeStyle="rgba(255,255,255,.85)",o.lineWidth=1.2*n,o.beginPath(),o.moveTo(f,u),o.lineTo(f,d),o.stroke(),o.fillStyle="#e0f2fe",o.shadowColor="#7dd3fc",o.shadowBlur=10*n,o.beginPath(),o.arc(f,h(p.el),4.5*n,0,Math.PI*2),o.fill(),o.shadowBlur=0}_static(e,t,i){let n=this.route,s=document.createElement("canvas");s.width=e,s.height=t;let a=s.getContext("2d"),o=34*i,l=8*i,c=16*i,h=t-18*i,u=Math.max(Math.ceil(n.maxEl/50)*50,50),d=M=>o+M/n.total*(e-o-l),f=M=>h-Math.max(M,0)/u*(h-c-4*i);a.fillStyle="rgba(8, 18, 26, .55)",a.fillRect(0,0,e,t);let p=(M,v=600)=>`${v} ${M*i}px system-ui, sans-serif`,x=[...new Set(n.ecoregions.map(M=>M.name))];n.ecoregions.forEach(M=>{let v=d(Math.max(M.km_from,0)),w=d(Math.min(M.km_to,n.total));a.fillStyle=Dg[x.indexOf(M.name)%Dg.length],a.fillRect(v,0,w-v,h),a.fillStyle="rgba(226, 232, 240, .78)",a.font=p(10,500);let C=M.name;if(a.measureText(C).width<w-v-6*i)a.fillText(C,v+4*i,11*i);else{let D=C.replace(/^(Texas|Western|East Central Texas|Southern|Central)\s+/,"");a.measureText(D).width<w-v-6*i&&a.fillText(D,v+4*i,11*i)}}),a.strokeStyle="rgba(255,255,255,.08)",a.lineWidth=1,a.fillStyle="rgba(203,213,225,.7)",a.font=p(9,500);let g=u>400?200:u>160?100:50;for(let M=0;M<=u;M+=g)a.beginPath(),a.moveTo(o,f(M)),a.lineTo(e-l,f(M)),a.stroke(),a.fillText(`${M} m`,2*i,f(M)+3*i);let m=new Path2D,b=n.n,y=Math.max(1,Math.floor(b/(e/1.5)));m.moveTo(d(n.km[0]),h);for(let M=0;M<b;M+=y)m.lineTo(d(n.km[M]),f(n.el[M]));m.lineTo(d(n.km[b-1]),f(n.el[b-1])),m.lineTo(d(n.km[b-1]),h),m.closePath();let _=a.createLinearGradient(0,c,0,h);_.addColorStop(0,"rgba(214, 196, 150, .55)"),_.addColorStop(1,"rgba(98, 135, 84, .40)"),a.fillStyle=_,a.fill(m),a.strokeStyle="rgba(241, 245, 249, .85)",a.lineWidth=1.3*i,a.beginPath();for(let M=0;M<b;M+=y){let v=d(n.km[M]),w=f(n.el[M]);M?a.lineTo(v,w):a.moveTo(v,w)}a.stroke();let S=[];for(let M of n.segments){let v=S[S.length-1];v&&v.name===M.name?v.km_to=M.km_to:S.push({name:M.name,km_from:M.km_from,km_to:M.km_to})}S.forEach((M,v)=>{let w=d(Math.max(M.km_from,0)),C=d(Math.min(M.km_to,n.total));a.fillStyle=Fg[v%Fg.length],a.fillRect(w,h+3*i,Math.max(C-w-1,1),4*i),a.fillStyle="rgba(226,232,240,.85)",a.font=p(9.5);let E=M.name,D=a.measureText(E).width,N=M.name.replace(/ River$/,""),O=D<C-w-4*i?E:a.measureText(N).width<C-w-4*i?N:"";O&&a.fillText(O,w+2*i,h+16*i)}),a.font=p(9,600);for(let M of n.reservoirs){let v=d(Number.isFinite(M.km_from)?M.km_from:M.km-2),w=d(Number.isFinite(M.km_to)?M.km_to:M.km+2),C=f(n.at(M.km).el);a.fillStyle="rgba(56, 189, 248, .55)",a.fillRect(v,C-3*i,Math.max(w-v,3*i),h-C+3*i),a.fillStyle="#bae6fd",a.font=p(9,600),a.fillText(M.name.replace(/ Lake$/," L."),w+3*i,C-4*i)}for(let M of n.places){let v=d(M.km);a.strokeStyle="rgba(253, 230, 138, .55)",a.lineWidth=1,a.beginPath(),a.moveTo(v,h),a.lineTo(v,h-5*i),a.stroke()}return{can:s,x:d,y:f,top:c,bot:h,area:m}}};var y1=`
attribute vec4 aSeg;          // segment a.xz, b.xz (world metres)
attribute vec4 aInfo;         // x: class width (px), y: along at a (m), z: feature id, w: value
uniform vec3 uDr;             // centre x, z, k
uniform float uS;             // texture size (px)
uniform float uPx;            // texture px per screen px
uniform float uHiId;          // highlighted feature id (wider, full value)
varying float vAcross;
varying float vHw;
varying float vAlong;
varying float vVal;
varying vec2 vW;
vec2 warp(vec2 p) { vec2 q = p - uDr.xy; return q / (1.0 + length(q) / uDr.z); }
void main() {
  vec2 a = warp(aSeg.xy), b = warp(aSeg.zw);
  vec2 A = a / uDr.z * 0.5 * uS, B = b / uDr.z * 0.5 * uS;        // texture px about the centre
  vec2 d = B - A; float L = length(d); d = L > 1e-4 ? d / L : vec2(1.0, 0.0);
  vec2 nrm = vec2(-d.y, d.x);
  bool hi = abs(aInfo.z - uHiId) < 0.5;
  float core = aInfo.x * (hi ? 1.8 : 1.0) * uPx * 0.5;          // half width of the line (texels)
  float hw = max(core, 0.5) + 1.0;                                 // geometry: + a 1-texel AA ramp
  vec2 P = mix(A, B, position.x) + d * (position.x * 2.0 - 1.0) * max(core, 0.5) + nrm * position.y * hw;
  vAcross = position.y * hw; vHw = core;
  vAlong = aInfo.y + position.x * distance(aSeg.xy, aSeg.zw);
  vVal = hi ? 1.0 : aInfo.w;
  vW = mix(aSeg.xy, aSeg.zw, position.x);
  gl_Position = vec4(P / (0.5 * uS), 0.0, 1.0);
}`,_1=`
uniform vec4 uMask;           // channel this layer writes
uniform float uI;             // layer intensity (LOD fade)
uniform float uDash;          // dash period (m); 0 = solid
uniform vec3 uFocus;          // x, z, radius (m): fade the layer outside it; radius 0 = no focus
varying float vAcross;
varying float vHw;
varying float vAlong;
varying float vVal;
varying vec2 vW;
void main() {
  // coverage of a texel by a line of half width vHw (thin lines: full ramp, less opacity)
  float c = max(vHw, 0.5);
  float a = clamp(c + 0.5 - abs(vAcross), 0.0, 1.0) * min(vHw * 2.0, 1.0);
  if (uDash > 0.0 && vVal < 0.999) a *= smoothstep(0.38, 0.46, fract(vAlong / uDash));
  if (uFocus.z > 0.0) a *= 1.0 - smoothstep(uFocus.z * 0.55, uFocus.z, distance(vW, uFocus.xy));
  float v = a * vVal * uI;
  if (v < 0.004) discard;
  gl_FragColor = uMask * v;
}`,M1=`
uniform vec3 uDr;
uniform float uS;
void main() {
  vec2 q = position.xz - uDr.xy; q /= (1.0 + length(q) / uDr.z);
  gl_Position = vec4(q / uDr.z, 0.0, 1.0);
}`,S1=`
uniform vec4 uMask;
uniform float uI;
void main() { gl_FragColor = uMask * uI; }`,w1=2500,Ts=class{constructor(){this.seg=[],this.info=[]}line(e,t,i=-1,n=1){let s=0;for(let a=1;a<e.length;a++){let[o,l]=e[a-1],[c,h]=e[a],u=Math.hypot(c-o,h-l);if(!(u>0))continue;let d=Math.ceil(u/w1);for(let f=0;f<d;f++){let p=f/d,x=(f+1)/d;this.seg.push(o+(c-o)*p,l+(h-l)*p,o+(c-o)*x,l+(h-l)*x),this.info.push(t,s+u*p,i,n)}s+=u}}get count(){return this.seg.length/4}geometry(){let e=new Ka;return e.setAttribute("position",new ot([0,-1,0,1,-1,0,0,1,0,1,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("aSeg",new Di(new Float32Array(this.seg),4)),e.setAttribute("aInfo",new Di(new Float32Array(this.info),4)),e.instanceCount=this.count,e}},Ng={R:new We(1,0,0,0),G:new We(0,1,0,0),B:new We(0,0,1,0),A:new We(0,0,0,1)},kg={blending:Pl,blendEquation:Qa,blendSrc:Ks,blendDst:Ks,blendEquationAlpha:Qa,blendSrcAlpha:Ks,blendDstAlpha:Ks,transparent:!0,depthTest:!1,depthWrite:!1},vh=class{constructor(e){this.U=e,this.size=0,this.rt=null,this.scene=new Qi,this.scene.matrixWorldAutoUpdate=!1,this.cam=new tn(-1,1,1,-1,0,1),this.common={uDr:{value:new P(0,0,1e3)},uS:{value:1024},uPx:{value:1}},e.uDr=this.common.uDr,e.uDrape={value:null},this.layers={},this.ms=0}setSize(e){e!==this.size&&(this.rt&&this.rt.dispose(),this.rt=new Ei(e,e,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:lt,magFilter:lt,type:Lt,format:Xt}),this.rt.texture.colorSpace=$t,this.size=e,this.common.uS.value=e,this.U.uDrape.value=this.rt.texture)}addLines(e,t,i,n={}){if(!t.count)return null;let s={...this.common,uMask:{value:Ng[i]},uI:{value:1},uDash:{value:n.dash||0},uFocus:{value:new P(0,0,0)},uHiId:{value:-9}},a=new Be(t.geometry(),new mt({vertexShader:y1,fragmentShader:_1,uniforms:s,...kg}));return a.frustumCulled=!1,a.matrixAutoUpdate=!1,this.scene.add(a),this.layers[e]={mesh:a,u:s,segs:t.count},this.layers[e]}addFill(e,t,i){if(!t.length)return null;let n=new Ge;n.setAttribute("position",new De(t,3));let s={...this.common,uMask:{value:Ng[i]},uI:{value:1}},a=new Be(n,new mt({vertexShader:M1,fragmentShader:S1,uniforms:s,...kg,side:Pt}));return a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.renderOrder=-1,this.scene.add(a),this.layers[e]={mesh:a,u:s,tris:t.length/9},this.layers[e]}set(e,t,i){let n=this.layers[e];n&&(n.mesh.visible=!!t&&i>.003,i!==void 0&&(n.u.uI.value=i))}render(e,t,i,n,s,a,o,l){let c=performance.now(),h=Math.min(Math.max(i,400),25e4);this.common.uDr.value.set(t.position.x,t.position.z,h);let u=1+s/h,d=2*h/this.size,f=n*2*Math.tan(o/2)/a,p=f/(d*u),x=f/(d*u*u*(i/Math.max(Math.hypot(i,s),1)));this.common.uPx.value=Math.min(Math.max(Math.sqrt(p*x),.3),3);let g=e.getRenderTarget(),m=e.autoClear,b=e.getClearColor(new He),y=e.getClearAlpha();e.setRenderTarget(this.rt),e.setClearColor(0,0),e.autoClear=!0,e.render(this.scene,this.cam),e.setRenderTarget(g),e.setClearColor(b,y),e.autoClear=m,this.ms+=(performance.now()-c-this.ms)*.1}dispose(){this.rt&&this.rt.dispose();for(let e of Object.values(this.layers))e.mesh.geometry.dispose(),e.mesh.material.dispose()}};var E1=[0,65e4,17e4,85e3,4e4],T1=[0,1.2,2.2,3.2,4.2],A1={interstate:2,us:1.5,state:1.1},rf=[["towns","Towns",!0],["roads","Roads",!0],["huc","Watersheds (HUC)",!0],["landcover","Land cover",!0],["lakes","Lakes",!0],["counties","Counties",!1]];function R1(r){return r?r.type==="Polygon"?[r.coordinates]:r.type==="MultiPolygon"?r.coordinates:[]:[]}function C1(r){return r?r.type==="LineString"?[r.coordinates]:r.type==="MultiLineString"||r.type==="Polygon"?r.coordinates:r.type==="MultiPolygon"?r.coordinates.flat():[]:[]}function yh(r,e=10,t=2){let i=null;for(let n of r){let s=n[0];if(!s||s.length<4)continue;let a=1/0,o=1/0,l=-1/0,c=-1/0;for(let[m,b]of s)a=Math.min(a,m),l=Math.max(l,m),o=Math.min(o,b),c=Math.max(c,b);let h=(m,b)=>{let y=!1;for(let _ of n)for(let S=0,M=_.length-1;S<_.length;M=S++){let[v,w]=_[S],[C,E]=_[M];w>b!=E>b&&m<(C-v)*(b-w)/(E-w)+v&&(y=!y)}return y},u=(m,b)=>{let y=1/0;for(let _ of n)for(let S=1;S<_.length;S++){let[M,v]=_[S-1],[w,C]=_[S],E=w-M,D=C-v,N=E*E+D*D,O=N>0?Math.min(Math.max(((m-M)*E+(b-v)*D)/N,0),1):0;y=Math.min(y,(M+E*O-m)**2+(v+D*O-b)**2)}return Math.sqrt(y)},d=(a+l)/2,f=(o+c)/2,p=(l-a)/e,x=(c-o)/e,g=-1;for(let m=0;m<t;m++){let b=d-p*e/2,y=f-x*e/2;for(let _=0;_<=e;_++)for(let S=0;S<=e;S++){let M=b+p*_,v=y+x*S;if(!h(M,v))continue;let w=u(M,v);w>g&&(g=w,d=M,f=v)}p*=2.5/e,x*=2.5/e}g>0&&(!i||g>i.r)&&(i={x:d,z:f,r:g})}return i}var _h=class{constructor(e,t){this.c=e,this.R=t;let i=t.tm,n=[0,0];this.P=(o,l)=>(i.fwd(o,l,n),[n[0],n[1]]);let s=e.layers||{};this.towns=this._towns(s.places),this.roads=(s.roads&&s.roads.features||[]).map(o=>({ref:String(o.properties.ref||o.properties.name||""),cls:String(o.properties.class||"state"),name:o.properties.name||"",lines:C1(o.geometry).map(l=>l.map(([c,h])=>this.P(c,h)))})),this._dropRoadBits(),this.crossings=(s.roads&&s.roads.crossings||[]).filter(o=>Number.isFinite(o.km)).map(o=>{let l=Number.isFinite(o.lon)?this.P(o.lon,o.lat):null,c=t.at(o.km);return{ref:String(o.ref||o.name||""),cls:String(o.class||this._roadClass(o.ref)),km:o.km,x:l?l[0]:c.x,z:l?l[1]:c.z}}).sort((o,l)=>o.km-l.km),this.counties=this._polys(s.counties,o=>o.name||o.NAME||""),this.huc={};for(let o of[4,8,12])this.huc[o]=this._polys(s["huc"+o],l=>l.name||"",l=>String(l.huc||l["huc"+o]||""));this.water=this._polys(s.water,o=>o.name||"");let a=o=>{let l=0;for(let c=1;c<o.length;c++)l+=o[c-1][0]*o[c][1]-o[c][0]*o[c-1][1];return Math.abs(l)/2};this.water.forEach((o,l)=>{o.onRoute=!!o.p.on_route,o.order=l,o.area=+o.p.areasqkm||o.polys.reduce((c,h)=>c+a(h[0])-h.slice(1).reduce((u,d)=>u+a(d),0),0)/1e6}),this.other=(s.other&&s.other.features||[]).filter(o=>o.geometry&&o.geometry.type==="Point").map(o=>{let[l,c]=this.P(...o.geometry.coordinates);return{...o.properties,x:l,z:c}}),this.hr=e.huc_route||null,this.attribution=e.attribution||{}}_dropRoadBits(){let e=n=>{let s=0;for(let a=1;a<n.length;a++)s+=Math.hypot(n[a][0]-n[a-1][0],n[a][1]-n[a-1][1]);return s},t=[];for(let n of this.roads)for(let s of n.lines)s.length>1&&t.push(s,s[0],s[s.length-1]);let i=0;for(let n of this.roads)n.lines=n.lines.filter(s=>{if(s.length<2)return!1;if(e(s)>=1500)return!0;let a=s[0],o=s[s.length-1];for(let l=0;l<t.length;l+=3)if(t[l]!==s){for(let c of[t[l+1],t[l+2]])if(Math.hypot(c[0]-a[0],c[1]-a[1])<80||Math.hypot(c[0]-o[0],c[1]-o[1])<80)return!0}return i++,!1});this.roadBitsDropped=i}_roadClass(e){return/^I[- ]/.test(e||"")?"interstate":/^US/.test(e||"")?"us":"state"}_towns(e){return(e&&e.features||[]).filter(t=>t.geometry&&t.geometry.type==="Point"&&t.properties.name).map(t=>{let i=t.properties,[n,s]=this.P(...t.geometry.coordinates),a=Math.min(Math.max(Math.round(+i.rank||(i.pop>2e5?1:i.pop>25e3?2:i.pop>2500?3:4)),1),4);return{name:String(i.name),kind:i.kind||"town",pop:+i.pop||0,popYear:i.pop_year,rank:a,km:Number.isFinite(i.km_near)?i.km_near:null,x:n,z:s}})}_polys(e,t,i){return(e&&e.features||[]).map((n,s)=>{let a=R1(n.geometry).map(o=>o.map(l=>l.map(([c,h])=>this.P(c,h))));return{i:s,name:String(t(n.properties)||""),id:i?i(n.properties):String(s),p:n.properties,polys:a}}).filter(n=>n.polys.length)}buildDrape(e){let t=new Ts,i=new Ts,n=new Ts,s=new Ts,a=new Ts;for(let l of this.huc[4])for(let c of l.polys)for(let h of c)t.line(h,2.6,l.i,.42);for(let l of this.huc[8])for(let c of l.polys)for(let h of c)i.line(h,1.5,l.i,.75);for(let l of this.huc[12])for(let c of l.polys)for(let h of c)n.line(h,1,l.i,.6);for(let l of this.roads)for(let c of l.lines)s.line(c,A1[l.cls]||1.3,-1,l.cls==="interstate"?1:l.cls==="us"?.85:.7);for(let l of this.counties)for(let c of l.polys)for(let h of c)a.line(h,1.1,-1,.8);e.addLines("huc4",t,"R"),e.addLines("huc8",i,"R"),e.addLines("huc12",n,"R",{dash:1}),e.addLines("roads",s,"G"),e.addLines("counties",a,"B",{dash:1});let o=[];for(let l of this.water)for(let c of l.polys){let h=c[0].map(([f,p])=>new be(f,p)),u=c.slice(1).map(f=>f.map(([p,x])=>new be(p,x)));h.length>1&&h[0].equals(h[h.length-1])&&h.pop();for(let f of u)f.length>1&&f[0].equals(f[f.length-1])&&f.pop();let d=h.concat(...u);for(let f of za.triangulateShape(h,u))for(let p of f)o.push(d[p].x,0,d[p].y)}e.addFill("lakes",new Float32Array(o),"A"),this.counts={h4:t.count,h8:i.count,h12:n.count,roads:s.count,counties:a.count,lakeTris:o.length/9}}labelItems(e){let t=[],i=this.R,n=e.map(o=>({n:o.name.toLowerCase(),x:o.x,z:o.z}));for(let o of this.towns)n.some(c=>(c.n.startsWith(o.name.toLowerCase())||c.n.includes(o.name.toLowerCase()+","))&&Math.hypot(c.x-o.x,c.z-o.z)<6e3)||t.push({layer:"towns",text:o.name,cls:`jl-town r${o.rank}`,x:o.x,z:o.z,lift:10,r1:E1[o.rank],prio:T1[o.rank],title:`${o.name}${o.pop?` · population ${o.pop.toLocaleString("en-US")}${o.popYear?` (${o.popYear})`:""}`:""}`,town:o,dot:!0});let s=[];for(let o of this.crossings){let l=s.find(c=>Math.abs(c[0].km-o.km)<.5);l?l.push(o):s.push([o])}let a={interstate:0,us:1,state:2};for(let o of s){o.sort((h,u)=>(a[h.cls]??3)-(a[u.cls]??3)||h.ref.localeCompare(u.ref,"en",{numeric:!0}));let l=o[0],c=o.map(h=>h.ref).join(" / ");t.push({layer:"roads",text:c,cls:o.length>1?"jl-stack":`jl-shield s-${l.cls}`,shields:o.length>1?o.map(h=>[h.ref,h.cls]):null,x:l.x,z:l.z,lift:10,r1:14e4,prio:2.4,shield:c,crossing:l,km:l.km,title:`${c} ${o.length>1?"cross":"crosses"} the river at km ${Math.round(l.km)}`})}for(let o of this.roads)for(let l of o.lines){let c=9e3;for(let h=1;h<l.length;h++){let[u,d]=l[h-1],[f,p]=l[h],x=Math.hypot(f-u,p-d),g=0;for(;c+(x-g)>=18e3;){g+=18e3-c,c=0;let m=g/x,b=u+(f-u)*m,y=d+(p-d)*m;this.crossings.some(_=>_.ref===o.ref&&Math.hypot(_.x-b,_.z-y)<7e3)||t.push({layer:"roads",text:o.ref,cls:`jl-shield s-${o.cls}`,x:b,z:y,lift:10,r1:o.cls==="interstate"?11e4:7e4,prio:o.cls==="interstate"?4.6:5.4,shield:o.ref,title:o.name||o.ref})}c+=x-g}}for(let o of[4,8,12])for(let l of this.huc[o]){if(!l.name)continue;let c=o===12?yh(l.polys,6,1):yh(l.polys);if(!c)continue;let h={layer:"huc",text:l.name,cls:`jl-huc h${o}`,x:c.x,z:c.z,lift:40,area:!0,huc:o,hucId:l.id,title:`${l.name} · HUC${o} ${l.id}${l.p.areasqkm?` · ${Math.round(+l.p.areasqkm).toLocaleString("en-US")} km²`:""}`};o===4?Object.assign(h,{r0:16e4,r1:12e5,prio:3.6,text:l.name.toUpperCase()}):o===8?Object.assign(h,{r0:22e3,r1:42e4,prio:2.7}):Object.assign(h,{r1:3e4,prio:4.6,nearDrop:14e3}),t.push(h)}for(let o of this.water){let l=yh(o.polys);!l||!o.name||n.some(c=>c.n.includes(o.name.toLowerCase())&&Math.hypot(c.x-l.x,c.z-l.z)<15e3)||t.push({layer:"lakes",text:o.name,cls:"jl-lake",x:l.x,z:l.z,lift:15,area:!0,r1:35e3+9e3*Math.sqrt(Math.max(o.area,.5)),prio:o.onRoute?1.7:3.4,title:`${o.name}${o.area?` · ${o.area.toFixed(1)} km²`:""}`})}for(let o of this.counties){let l=yh(o.polys);!l||!o.name||t.push({layer:"counties",text:`${o.name.replace(/ County$/i,"").toUpperCase()} CO.`,cls:"jl-county",x:l.x,z:l.z,lift:40,area:!0,r0:25e3,r1:32e4,prio:5,title:`${o.name}${/county$/i.test(o.name)?"":" County"}`})}for(let o of this.other)t.push({layer:"towns",text:o.name,cls:`jl-other k-${String(o.kind||"place").replace(/[^a-z]/gi,"")}`,x:o.x,z:o.z,lift:10,r1:4e4,prio:4.8,dot:!0,title:o.blurb?`${o.name} — ${o.blurb}`:o.name,km:o.km_near});return t}hucAt(e){let t={};if(!this.hr)return t;for(let i of["huc4","huc8","huc12"]){let n=this.hr[i];Array.isArray(n)&&(t[i]=n.find(s=>e>=s.km_from&&e<s.km_to)||(e>=this.R.total-1e-6?n[n.length-1]:null))}return t}nearestTowns(e,t,i=2,n=3e4){let s=[];for(let a of this.towns){let o=Math.hypot(a.x-e,a.z-t);o<n&&s.push({t:a,d:o})}return s.sort((a,o)=>a.d-o.d),s.slice(0,i)}huc8Index(e){return this.hucIndex(8,e)}hucIndex(e,t){let i=t&&this.huc[e].find(n=>n.id===t);return i?i.i:-9}};var Ug=63710088e-1,Og=[[8,-7],[-8,-7],[0,-14],[0,12]],zg=[[10,-7],[-10,-7],[34,-40],[-34,-40],[34,30],[-34,30]],Bg={mobile:16,low:22,medium:30,high:40},Mh=class{constructor(e,t,i){this.root=e,this.tiles=t,this.items=[],this.frame=0,this.ms=0,this.shown=0,this.svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.svg.setAttribute("class","jl-lead"),e.appendChild(this.svg),this.lines=[],e.addEventListener("click",n=>{let s=n.target.closest(".jl");s&&s._it&&i&&i(s._it)}),this.limits=[0,70,1e4,1e4]}add(e){for(let t of e)t.alpha=0,t.target=0,t.el=null,t.w=0,t.hh=0,t.occ=!1,t.occT=-999,t.pos=0,t.sx=0,t.sy=0,t.r0=t.r0||0,t.h===void 0&&(t.h=null),t.baseText=t.text,this.items.push(t)}setLimits(e,t,i,n){this.limits=[e,t,i,n]}_build(){let e=this.items.filter(i=>!i.el);if(!e.length)return;let t=document.createDocumentFragment();for(let i of e)this._el(i,t);this.root.appendChild(t);for(let i of e)i.w=i.span.offsetWidth||i.text.length*7,i.hh=i.span.offsetHeight||14}_el(e,t){let i=document.createElement("div");i.className=`jl ${e.cls||""}${e.area?" jl-area":""}${e.dot?" jl-pt":""}`,e.dot&&i.appendChild(document.createElement("i"));let n=document.createElement("span");if(e.shields)for(let[s,a]of e.shields){let o=document.createElement("b");o.className=`s-${String(a).replace(/[^a-z]/gi,"")}`,o.textContent=s,n.appendChild(o)}else n.textContent=e.text;i.appendChild(n),e.title&&(i.title=e.title),i.style.opacity="0",i._it=e,e.span=n,(t||this.root).appendChild(i),e.el=i,t||(e.w=n.offsetWidth||e.text.length*7,e.hh=n.offsetHeight||14),e.dom={tx:"",op:"",pos:-1}}_setText(e,t){e.text!==t&&(e.text=t,e.span&&(e.span.textContent=t,e.w=e.span.offsetWidth||t.length*7))}_occluded(e,t,i,n,s,a){let l=t.position;for(let c=1;c<10;c++){let h=.12+.84*(c/10),u=l.x+(i-l.x)*h,d=l.z+(s-l.z)*h,f=l.y+(n-l.y)*h,p=this.tiles.heightAt(u,d);if(p===null)continue;let x=(u-l.x)**2+(d-l.z)**2;if(Math.max(p,0)*a-x/(2*Ug)>f+4*a)return!0}return!1}update(e){this.items.length&&!this.items[this.items.length-1].el&&this.root.offsetParent!==null&&this._build();let t=performance.now(),i=++this.frame,n=e.cam,s=n.position,a=e.ex,o=e.size[0],l=e.size[1],c=this._m||(this._m=new Float64Array(16)),h=n.projectionMatrix.elements,u=n.matrixWorldInverse.elements;for(let E=0;E<4;E++)for(let D=0;D<4;D++){let N=0;for(let O=0;O<4;O++)N+=h[O*4+E]*u[D*4+O];c[D*4+E]=N}let d=[],f=24;for(let E of this.items){if(E.target=0,!e.on[E.layer])continue;let D=E.x-s.x,N=E.z-s.z,O=D*D+N*N;if(O>E.r1*E.r1||E.nearDrop&&Math.hypot(E.x-e.drop.x,E.z-e.drop.z)>E.nearDrop)continue;if((E.h===null||E.hz<11&&E.hz<this.tiles.zmax&&O<64e8&&i-(E.hT||0)>20)&&f>0){f--,E.hT=i;let Y=this.tiles.heightAt(E.x,E.z);Y!==null&&(E.h=Math.max(Y,0),E.hz=this.tiles.lastZ)}let I=((E.h??0)+E.lift)*a-O/(2*Ug),H=Math.sqrt(O+(I-s.y)**2);if(H>E.r1||H<E.r0)continue;let G=c[3]*E.x+c[7]*I+c[11]*E.z+c[15];if(G<=1)continue;let B=(c[0]*E.x+c[4]*I+c[8]*E.z+c[12])/G,Z=(c[1]*E.x+c[5]*I+c[9]*E.z+c[13])/G;if(B<-1.1||B>1.1||Z<-1.1||Z>1.1)continue;E.sx=(B*.5+.5)*o,E.sy=(-Z*.5+.5)*l,E.ay=I,E.dist=H;let X=E.prio+.6*(H/E.r1)-(E.alpha>.5?.45:0);(E.town||E.crossing)&&(X-=.9*Math.max(0,1-Math.hypot(E.x-e.drop.x,E.z-e.drop.z)/35e3)),e.callouts.has(E)&&(X=-1),E.score=X,d.push(E)}d.sort((E,D)=>E.score-D.score);let p=Bg[e.quality]||Bg.medium,[x,g,m,b]=this.limits,y=10;for(let E=0;E<d.length&&y>0&&E<p*2;E++){let D=d[E];i-D.occT<(D.alpha>.5?6:12)||(D.occ=this._occluded(D,n,D.x,D.ay,D.z,a),D.occT=i,y--)}let _=(e.block||[]).slice(),S=[],M=0,v=0;for(let E of d){if(M>=p)break;if(E.occ)continue;E.el||this._el(E);let D=e.callouts.has(E),N=E.w,O=E.hh,I=E.area?[[0,0]]:D?zg:Og,H=-1,G=null,B=Y=>_.some(te=>Y[0]<te[2]&&Y[2]>te[0]&&Y[1]<te[3]&&Y[3]>te[1]),Z=E.dot?[E.sx-4,E.sy-4,E.sx+4,E.sy+4]:null;if(Z&&B(Z))continue;let X=I.map((Y,te)=>te);E.pos<I.length&&E.alpha>.3&&(X.splice(X.indexOf(E.pos),1),X.unshift(E.pos));for(let Y of X){let[te,Re]=I[Y],ae;E.area?ae=E.sx-N/2:te>0?ae=E.sx+te:te<0?ae=E.sx+te-N:ae=E.sx-N/2;let j=E.sy+Re-O/2,ie=[ae-3,j-2,ae+N+3,j+O+2];if(!(ie[0]<x+4||ie[2]>m-4||ie[1]<g||ie[3]>b)&&!B(ie)&&!(E.shield&&S.some(fe=>fe.ref===E.shield&&Math.hypot(fe.x-E.sx,fe.y-E.sy)<240))){H=Y,G=ie;break}}H<0||(_.push(G),Z&&_.push(Z),E.shield&&S.push({ref:E.shield,x:E.sx,y:E.sy}),E.pos=H,E.target=1,E.bx=G[0]+3,E.by=G[1]+2,M++,D&&H>=2&&E.alpha>.05&&this._lead(v++,E.sx,E.sy,E.bx+(I[H][0]>0?0:N),E.by+O/2,E.alpha))}for(let E=v;E<this.lines.length;E++)this.lines[E].style.display!=="none"&&(this.lines[E].style.display="none");let w=Math.min(1,e.dt*7),C=0;for(let E of this.items){if(!E.el)continue;E.alpha+=(E.target-E.alpha)*w,E.target===0&&E.alpha<.02&&(E.alpha=0);let D=E.alpha.toFixed(2);if(D!==E.dom.op&&(E.dom.op=D,E.el.style.opacity=D,E.el.style.visibility=E.alpha>0?"visible":"hidden"),E.alpha<=0)continue;C++;let N=`translate(${E.sx.toFixed(1)}px,${E.sy.toFixed(1)}px)`;if(N!==E.dom.tx&&(E.dom.tx=N,E.el.style.transform=N),E.dom.pos!==E.pos||E.dom.w!==E.w){E.dom.pos=E.pos,E.dom.w=E.w;let O=E.area?[[0,0]]:e.callouts.has(E)?zg:Og,[I,H]=O[Math.min(E.pos,O.length-1)],G=E.area||I===0?-E.w/2:I>0?I:I-E.w;E.span.style.transform=`translate(${G.toFixed(1)}px,${(H-E.hh/2).toFixed(1)}px)`}}this.shown=C,this.last=performance.now()-t,this.ms+=(this.last-this.ms)*.1}_lead(e,t,i,n,s,a){let o=this.lines[e];o||(o=document.createElementNS("http://www.w3.org/2000/svg","line"),this.svg.appendChild(o),this.lines.push(o)),o.setAttribute("x1",t.toFixed(1)),o.setAttribute("y1",i.toFixed(1)),o.setAttribute("x2",n.toFixed(1)),o.setAttribute("y2",s.toFixed(1)),o.style.opacity=a.toFixed(2),o.style.display=""}callout(e,t){this._setText(e,t===null?e.baseText:`${e.baseText} · ${t} km`)}hideAll(){for(let e of this.items)e.el&&(e.alpha=0,e.target=0,e.el.style.opacity="0",e.el.style.visibility="hidden",e.dom.op="0");for(let e of this.lines)e.style.display="none"}};var af=[.5,1,2,4,8],Hg=180,Gg={mobile:{G:32,texelPx:2.4,cap:140,maxInflight:4,maxBuild:2},low:{G:32,texelPx:2,cap:180,maxInflight:6,maxBuild:3},medium:{G:64,texelPx:1.6,cap:260,maxInflight:6,maxBuild:4},high:{G:64,texelPx:1.15,cap:380,maxInflight:8,maxBuild:4}},P1={mobile:1024,low:1536,medium:2048,high:2048},L1={mouth:[.6,42e4],confluence:[1,32e4],lake:[1,32e4],gauge:[1.8,2e5],city:[1.6,2e5],ecoregion:[3,26e4]},Vg="sg3d.journey.layers",I1={water:[.1,.2,.22,.3],developed:[.46,.41,.39,.62],forest:[.09,.19,.07,.55],shrub:[.29,.29,.15,.42],grass:[.33,.36,.15,.4],crops:[.46,.42,.21,.48],wetland:[.11,.23,.19,.5],barren:[.52,.47,.37,.5]},of=(r,e,t)=>{let i=Math.min(Math.max((t-r)/(e-r),0),1);return i*i*(3-2*i)},ta=r=>(r=Math.min(Math.max(r,0),1),r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2),D1=63710088e-1,Eo=class{static has(e){return!!(e.journey&&e.journey.asset&&e.assets&&e.assets[e.journey.asset])}constructor(e){this.d=e,this.owns=!1,this.phase="off",this.route=null,this.km=0,this.playing=!1,this.speed=1,this.skipLake=!0,this.layersOn=Object.fromEntries(rf.map(([t,,i])=>[t,i]));try{Object.assign(this.layersOn,JSON.parse(localStorage.getItem(Vg)||"{}"))}catch{}this.layersOn.route=!0,this.exTarget=4,this.dist=12e3,this.pitch=.3,this.yawOff=0,this.yawS=null,this.ms=0,this.cpuMs=0,this._keys=this._keys.bind(this)}async load(){if(!this.route){if(this._loading)return this._loading;this._loading=(async()=>{let{store:e,man:t,renderer:i}=this.d,n=t.journey,s=await e.json(n.asset),a=new gh(s);this.j=s;let o=this.U={uCam:{value:new P},uSun:{value:new P(-.72,.58,.38).normalize()},uExag:{value:1},uHaze:{value:1/23e4},uLC:{value:null},uLCBox:{value:new We(0,0,1,1)},uLCOn:{value:0},uDrOn:{value:0}};this.drape=new vh(o);let l=n.context;if(l&&l.asset&&e.has(l.asset)){try{this.ctx=new _h(await e.json(l.asset),a),this.ctx.buildDrape(this.drape)}catch(_){console.warn("journey context",_),this.ctx=null}let y=l.landcover;this.ctx&&y&&e.has(y.asset)&&(this._lcP=(async()=>{try{let _=performance.now(),S=await e.imageBitmap(y.asset,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),M=S.width,v=S.height,w=new OffscreenCanvas(M,v),C=w.getContext("2d",{willReadFrequently:!0});C.drawImage(S,0,0),S.close();let E=C.getImageData(0,0,M,v).data,D=new Uint8Array(M*v*4),N=new Uint8Array(256*4);(y.classes||[]).forEach((Z,X)=>{let Y=I1[Z];if(Y)for(let te=0;te<4;te++)N[X*4+te]=Math.round((te<3?Y[te]*Y[3]:Y[3])*255)});for(let Z=0,X=0;Z<E.length;Z+=4,X+=4){let Y=E[Z]*4;D[X]=N[Y],D[X+1]=N[Y+1],D[X+2]=N[Y+2],D[X+3]=N[Y+3]}let O=Math.ceil(Math.max(M,v)/4096),I=M,H=v,G=D;if(O>1){I=Math.floor(M/O),H=Math.floor(v/O),G=new Uint8Array(I*H*4);for(let Z=0;Z<H;Z++)for(let X=0;X<I;X++)for(let Y=0;Y<4;Y++){let te=0;for(let Re=0;Re<O;Re++)for(let ae=0;ae<O;ae++)te+=D[((Z*O+Re)*M+X*O+ae)*4+Y];G[(Z*I+X)*4+Y]=Math.round(te/(O*O))}}let B=new Qt(G,I,H,Xt,Lt);B.flipY=!1,B.generateMipmaps=!0,B.minFilter=St,B.magFilter=lt,B.colorSpace=$t,B.needsUpdate=!0,o.uLC.value=B,o.uLCBox.value.set(...y.bbox),this.hasLC=!0,this.lcMs=Math.round(performance.now()-_),this.panel&&this._lay&&this._lay()}catch(_){console.warn("journey land cover",_)}})())}let c=this.scene=new Qi;c.matrixWorldAutoUpdate=!1,this.cam=new Gt(45,1,50,12e5);let h=new Ge;h.setAttribute("position",new ot([-1,-1,0,3,-1,0,-1,3,0],3)),this.skyMat=new mt({vertexShader:wg,fragmentShader:Eg,depthTest:!1,depthWrite:!1,uniforms:{...o,uInvProj:{value:new Pe},uCamWorld:{value:new Pe}}});let u=new Be(h,this.skyMat);u.frustumCulled=!1,u.renderOrder=-10,c.add(u),this.tgroup=new ut,c.add(this.tgroup);let d=n.tiles||{};this.tiles=new xh({tm:a.tm,route:a,url:d.url,zmin:d.zmin??6,zmax:d.zmax??12,uniforms:o,group:this.tgroup}),this.riverU={...o,uRes:{value:new be(1,1)},uMinPx:{value:3},uPull:{value:.006},uPullM:{value:120},uLift:{value:20},uDropKm:{value:0},uTrailKm:{value:12},uOpacity:{value:1},uLeadKm:{value:.5}};let f=new Be(this._riverGeo(a,!!(this.ctx&&this.ctx.water.some(y=>y.onRoute))),new mt({vertexShader:Tg,fragmentShader:Ag,uniforms:this.riverU,transparent:!0,depthWrite:!1,side:Pt}));f.frustumCulled=!1,f.renderOrder=1,c.add(f);let p=new Ge;p.setAttribute("position",new ot([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3)),this.dropU={...o,uPos:{value:new P},uRes:this.riverU.uRes,uPx:{value:56},uPulse:{value:0}};let x=new Be(p,new mt({vertexShader:Rg,fragmentShader:Cg,uniforms:this.dropU,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xs}));x.frustumCulled=!1,x.renderOrder=5,c.add(x),this.fadeU={uTex:{value:null},uA:{value:0}},this.fadeScene=new Qi;let g=new Be(p,new mt({vertexShader:Pg,fragmentShader:Lg,uniforms:this.fadeU,transparent:!0,depthTest:!1,depthWrite:!1}));g.frustumCulled=!1,this.fadeScene.add(g),this.panel=new bh(this.d.root,s,a,{back:()=>this.back(),play:()=>this.togglePlay(),speed:()=>this.cycleSpeed(),resetView:()=>this.resetView(),scrub:(y,_)=>this.scrub(y,_),exag:y=>{this.exTarget=y},skipLake:y=>{this.skipLake=y},layer:(y,_)=>this.setLayer(y,_)}),this.labels=new Mh(this.panel.labelsEl,this.tiles,y=>{y.layer==="route"?(this.scrub(y.km,!1),this.panel.caption(y.idx),this._capHold=6):Number.isFinite(y.km)&&this.scrub(y.km,!1)}),this.labels.add(a.places.map((y,_)=>{let[S,M]=L1[y.kind]||[2,2e5];return{layer:"route",text:y.name,cls:`jl-route k-${String(y.kind||"place").replace(/[^a-z]/gi,"")}`,x:y.x,z:y.z,h:Number.isFinite(y.elev_m)?y.elev_m:null,lift:y.kind==="ecoregion"?60:15,r1:M,prio:S,dot:y.kind!=="ecoregion",area:y.kind==="ecoregion",km:y.km,idx:_,title:y.blurb||""}})),this.ctx&&(this.labels.add(this.ctx.labelItems(a.places)),this.townItems=new Map(this.labels.items.filter(y=>y.town).map(y=>[y.town,y]))),this._lay=()=>{let y=[];if(!this.ctx){this.panel.setLayers(y);return}let _={towns:this.ctx.towns.length,roads:this.ctx.roads.length+this.ctx.crossings.length,huc:this.ctx.huc[8].length+this.ctx.huc[4].length,landcover:this.hasLC,lakes:this.ctx.water.length,counties:this.ctx.counties.length},S={roads:"#f8d194",huc:"#9e6be0",lakes:"#38bdf8",counties:"#dbd1bd",towns:"#f8fafc"};for(let[M,v]of rf)_[M]&&y.push([M,v,this.layersOn[M],S[M]]);this.panel.setLayers(y)},this._lay();let m=Array.isArray(s.sources)?s.sources.filter(y=>/^https:\/\//.test(typeof y=="string"?y:y.url||"")):[],b=this.ctx&&l.attribution&&l.attribution.length?` · ${l.attribution.map(ci).join(" · ")}`:"";this.panel.setAttribution(`${ci(d.attribution||"Terrain: AWS Terrain Tiles")}${d.doc?` (<a href="${ci(d.doc)}" target="_blank" rel="noopener noreferrer">sources</a>)`:""} · Route: USGS NLDI / NHDPlus · Ecoregions: US EPA Level III${b}${m.length?` · <a href="${ci(typeof m[0]=="string"?m[0]:m[0].url)}" target="_blank" rel="noopener noreferrer">data</a>`:""} · travel times illustrative${s.stub?" · STUB DATA":""}`),this._wireCamera(),i.compile(c,this.cam),this.route=a})();try{await this._loading}finally{this._loading=null}}}_riverGeo(e,t){let i=e.n,n=new Float32Array(i*2),s=new Float32Array(i*6),a=new Float32Array(i*4),o=new Float32Array(i*2),l=new Float32Array(i*2),c=new Float32Array(i*2),h=[...new Set(e.segments.map(p=>p.name))],u=p=>{let x=e.segmentAt(p);return x?Math.max(h.indexOf(x.name),0):0};for(let p=0;p<i;p++){let x=Math.max(p-1,0),g=Math.min(p+1,i-1),m=e.x[g]-e.x[x],b=e.z[g]-e.z[x],y=Math.hypot(m,b)||1;m/=y,b/=y;let _=30+16*u(e.km[p])+110*(e.km[p]/e.total),S=e.reservoirs.reduce((M,v)=>Number.isFinite(v.km_from)&&Number.isFinite(v.km_to)?Math.max(M,Math.min(e.km[p]-v.km_from,v.km_to-e.km[p],.8)/.8):M,0);for(let M=0;M<2;M++){let v=p*2+M;s[v*3]=e.x[p],s[v*3+1]=e.el[p],s[v*3+2]=e.z[p],a[v*2]=m,a[v*2+1]=b,o[v]=M?1:-1,l[v]=e.km[p],c[v]=(_+(t?0:Math.max(S,0)*1100))/2,n[v]=t?Math.max(S,0):0}}let d=new Uint32Array((i-1)*6);for(let p=0,x=0;p<i-1;p++){let g=p*2;d[x++]=g,d[x++]=g+2,d[x++]=g+1,d[x++]=g+1,d[x++]=g+2,d[x++]=g+3}let f=new Ge;return f.setAttribute("position",new De(s,3)),f.setAttribute("aDir",new De(a,2)),f.setAttribute("aSide",new De(o,1)),f.setAttribute("aKm",new De(l,1)),f.setAttribute("aHalf",new De(c,1)),f.setAttribute("aLake",new De(n,1)),f.setIndex(new De(d,1)),f}_wireCamera(){let e=this.panel.hit,t=new Map,i=0;e.addEventListener("pointerdown",s=>{t.set(s.pointerId,[s.clientX,s.clientY]),e.setPointerCapture(s.pointerId),this.phase==="in"&&(this.intro=null),i=0}),e.addEventListener("pointermove",s=>{let a=t.get(s.pointerId);if(!a)return;if(t.size===2){t.set(s.pointerId,[s.clientX,s.clientY]);let[c,h]=[...t.values()],u=Math.hypot(c[0]-h[0],c[1]-h[1]);i&&(this.dist=Math.min(Math.max(this.dist*i/Math.max(u,1),1500),45e4)),i=u;return}let o=s.clientX-a[0],l=s.clientY-a[1];t.set(s.pointerId,[s.clientX,s.clientY]),this.yawOff-=o*.005,this.pitch=Math.min(Math.max(this.pitch+l*.004,.1),1.45)});let n=s=>{t.delete(s.pointerId),i=0};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("wheel",s=>{s.preventDefault(),this.dist=Math.min(Math.max(this.dist*Math.exp(s.deltaY*.0012),1500),45e4)},{passive:!1}),e.addEventListener("dblclick",()=>this.resetView())}resetView(){this.yawOff=0,this.pitch=.3,this.dist=12e3}_toJ(e,t,i,n=1){let s=this.d.man.frame.origin,[a,o]=Zd(e+s.e,s.n-i),[l,c]=this.route.tm.fwd(a,o);return new P(l,(t+s.h)*n,c)}_localRise(){let e=this.d.man.frame.origin,t=this.route,i=this.j.route.coordinates,n=(g,m)=>{let[b,y]=ph(g,m);return[b-e.e,e.n-y]},[s,a]=n(i[0][0],i[0][1]),o=t.at(3),l=t.tm.inv(o.x,o.z),[c,h]=n(l[0],l[1]),u=c-s,d=h-a,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=this.d.groundAt?this.d.groundAt(s,a):t.el[0]-e.h,x=Number.isFinite(p)?p:t.el[0]-e.h;return{pos:[s-u*2600,x+2300,a-d*2600],tgt:[s,x,a]}}async enter(){if(this.phase!=="off")return;this.phase="loading";try{await this.load()}catch(i){console.warn("journey",i),this.phase="off";return}let{rig:e,camera:t}=this.d;this.saved={pos:t.position.toArray(),tgt:e.target.toArray()},this.rise=this._localRise(),this.phase="rise",e.flyTo(this.rise.pos,this.rise.tgt,i=>{if(!i){this.phase="off";return}this.phase="capture"})}back(){if(this.phase!=="on"&&this.phase!=="in")return;this.playing=!1,this.panel.setPlaying(!1),this.panel.hideBanner();let e=this.rise;this.outro={t:0,dur:2.6,p0:this.cam.position.clone(),t0:this.look.clone(),ex0:this.U.uExag.value,p1:this._toJ(...e.pos),t1:this._toJ(...e.tgt)},this.phase="out"}after(){if((this.phase==="rise"||this.phase==="capture")&&this._prefetch(),this.phase==="capture"){this._capture(),this.owns=!0,this.phase="in",this.km=0,this.yawS=null,this.yawOff=0,this._huc8=void 0,this._huc12=void 0,this._started=!1,this.U.uExag.value=1;let e=this.rise;this.intro={t:0,dur:3.6,p0:this._toJ(...e.pos),t0:this._toJ(...e.tgt)},this.fadeU.uA.value=1,this.fadeT=0,this.d.root.classList.add("jr-on"),this.panel.el.hidden=!1,window.addEventListener("keydown",this._keys,!0),this.panel.caption(-1),this.panel.drawProfile(0,!0)}else if(this.phase==="fadeback"){let e=this.d.renderer;this.fadeT+=this._dt||.016,this.fadeU.uA.value=1-ta(this.fadeT/.9),this._overlay(e),this.fadeT>=.9&&(this.phase="off",this.d.rig.flyTo(this.saved.pos,this.saved.tgt))}}_prefetch(){let e=this.d.renderer,t=this.rise,i=this.cam,n=e.getDrawingBufferSize(new be);this.U.uExag.value=1,i.position.copy(this._toJ(...t.pos)),i.lookAt(this._toJ(...t.tgt)),i.aspect=n.x/Math.max(n.y,1),i.near=100,i.far=6e5,i.updateProjectionMatrix(),i.updateMatrixWorld(),this.tiles.update(i,n.y,performance.now())}_capture(){let e=this.d.renderer,t=e.getDrawingBufferSize(new be);(!this.fadeTex||this.fadeTex.image.width!==t.x||this.fadeTex.image.height!==t.y)&&(this.fadeTex&&this.fadeTex.dispose(),this.fadeTex=new Pa(t.x,t.y)),e.copyFramebufferToTexture(this.fadeTex),this.fadeU.uTex.value=this.fadeTex}_overlay(e){if(this.fadeU.uA.value<=.001)return;let t=e.autoClear;e.autoClear=!1,e.render(this.fadeScene,this.cam),e.autoClear=t}_keys(e){if(!this.owns)return;let t=e.key;if(t==="Escape")this.back();else if(t===" ")this.togglePlay();else if(t==="ArrowRight"||t==="ArrowLeft")this.scrub(this.km+(t==="ArrowRight"?5:-5),!1);else if(t==="+"||t==="=")this.dist=Math.max(this.dist/1.25,1500);else if(t==="-")this.dist=Math.min(this.dist*1.25,45e4);else return;e.preventDefault(),e.stopPropagation()}togglePlay(){this.km>=this.route.total-1e-6&&(this.km=0,this.yawS=null,this._huc8=void 0,this._huc12=void 0),this.playing=!this.playing,this.panel.setPlaying(this.playing)}cycleSpeed(){this.speed=af[(af.indexOf(this.speed)+1)%af.length],this.panel.setSpeed(this.speed)}scrub(e,t){let i=this.route;this.km=Math.min(Math.max(e,0),i.total),this._jumped=!0,t||(this._snap=!0),this._capHold=0}_advance(e){let t=this.route;if(!this.playing)return;let i=t.total/Hg*this.speed,n=!this.skipLake&&t.lakeAt(this.km);if(n){let s=n.b-n.a,a=s/i;i=s/(a+2.8/Math.sqrt(this.speed))}this.km=Math.min(this.km+e*i,t.total),this.km>=t.total&&(this.playing=!1,this.panel.setPlaying(!1))}_chase(e,t,i){let n=this.route,s=n.at(this.km),a=Math.min(Math.max(this.dist/1e3*.7,1.5),40),[o,l]=n.heading(this.km,a),c=Math.atan2(l,o);if(this.yawS===null||i)this.yawS=c;else{let g=c-this.yawS;g-=Math.round(g/(2*Math.PI))*2*Math.PI,this.yawS+=g*Math.min(1,e*1.4)}let h=this.yawS+this.yawOff,u=8*t,d=new P(s.x,s.el*t+u,s.z),f=new P(d.x-Math.cos(h)*this.dist*Math.cos(this.pitch),d.y+this.dist*Math.sin(this.pitch),d.z-Math.sin(h)*this.dist*Math.cos(this.pitch)),p=this.tiles.heightAt(f.x,f.z),x=Math.max(p??s.el,0)*t+120+this.dist*.03;return f.y<x&&(f.y=x),{pos:f,look:d}}frame(e,t){let i=performance.now(),n=this.d.renderer,s=this.route,a=this.U;this._dt=e;let o=this.d.getQuality?this.d.getQuality():"medium";this.tiles.setQuality(Gg[o]||Gg.medium);let l=a.uExag.value;this.phase==="on"?l+=(this.exTarget-l)*Math.min(1,e*4):this.phase==="in"&&this.intro?l=1+(this.exTarget-1)*ta(this.intro.t/this.intro.dur):this.phase==="out"&&(l=this.outro.ex0+(1-this.outro.ex0)*ta(this.outro.t/this.outro.dur)),a.uExag.value=l,this._advance(this.phase==="on"||this.phase==="in"?e:0);let c=this.cam,h=n.getSize(new be),u=n.getDrawingBufferSize(new be),d=this._snap;this._snap=!1;let f=this._chase(e,l,d),p=f.pos,x=f.look;if(this.phase==="in"&&this.intro){let v=this.intro;v.t+=e;let w=ta(v.t/v.dur);p=v.p0.clone().lerp(f.pos,w),x=v.t0.clone().lerp(f.look,w),v.t>=v.dur&&(this.intro=null)}if(this.phase==="in"&&!this.intro&&(this.phase="on"),this.phase==="out"){let v=this.outro;v.t+=e;let w=ta(v.t/v.dur);p=v.p0.clone().lerp(v.p1,w),x=v.t0.clone().lerp(v.t1,w)}this.look=x,c.position.copy(p),c.up.set(0,1,0),c.lookAt(x),c.aspect=h.x/Math.max(h.y,1);let g=this.tiles.heightAt(p.x,p.z),m=p.y-Math.max(g??0,0)*l;c.near=Math.min(Math.max(m*.3,5),3e3),c.far=Math.max(Math.sqrt(2*D1*Math.max(p.y,100))*1.6+2e5,4e5),c.updateProjectionMatrix(),c.updateMatrixWorld(),a.uCam.value.copy(p),this.skyMat.uniforms.uInvProj.value.copy(c.projectionMatrixInverse),this.skyMat.uniforms.uCamWorld.value.copy(c.matrixWorld),this.tiles.update(c,u.y,t);let b=Math.hypot(x.x-p.x,x.z-p.z);this.ctx&&this._drape(n,c,Math.max(m,1),b,u,h,o),a.uLCOn.value+=((this.hasLC&&this.layersOn.landcover?1:0)-a.uLCOn.value)*Math.min(1,e*5),this.riverU.uRes.value.copy(u),this.riverU.uMinPx.value=3*(u.x/Math.max(h.x,1)),this.riverU.uLift.value=6*l,this.riverU.uPullM.value=45*l,this.riverU.uDropKm.value=this.km,this.riverU.uTrailKm.value=Math.min(Math.max(this.dist/1e3*.5,3),40),this.riverU.uLeadKm.value=Math.min(Math.max(this.dist/1e3*.03,.15),4);let y=s.at(this.km);this.dropU.uPos.value.set(y.x,y.el*l+8*l,y.z),this.dropU.uPx.value=58*(u.x/Math.max(h.x,1)),this.dropU.uPulse.value=.5+.5*Math.sin(t/260);let _=s.timeAt(this.km,this.skipLake);if(this.panel.readout(this.km,_,y.el,l),s.lakes.length){let v=s.lakes.map(w=>`${w.r.name.replace(/ Lake$/," L.")} ~${Math.round(w.hold/86400)} d`).join(", ");this.skipLake?this.panel.setLakeNote(`+ ${v} not counted`,s.lakes.map(w=>w.r.note||"").join(" ")):this.panel.setLakeNote(`incl. ${v}`,s.lakes.map(w=>w.r.note||"").join(" "))}this.ctx&&(this.phase==="on"||this.phase==="in")&&this._huc(),this.panel.drawProfile(this.km,!1),this._captions(e),this._labels(c,h,l,e,o);let S=this.tiles.stats;this.panel.setLoading(S.loading);let M=typeof navigator<"u"&&navigator.onLine===!1||this.tiles.okCount===0&&this.tiles.errors>=3;this.panel.setNote(M?"The 3D terrain needs an internet connection (AWS Terrain Tiles). The route, profile and clock still work.":""),n.setRenderTarget(null),n.render(this.scene,c),(this.phase==="in"||this.phase==="on")&&this.fadeU.uA.value>0&&(this.fadeT+=e,this.fadeU.uA.value=1-ta(this.fadeT/1.3),this._overlay(n)),this.phase==="out"&&this.outro.t>=this.outro.dur&&(this._capture(),this.owns=!1,this.phase="fadeback",this.fadeT=0,this.fadeU.uA.value=1,this.d.root.classList.remove("jr-on"),this.panel.el.hidden=!0,this.labels.hideAll(),window.removeEventListener("keydown",this._keys,!0),this.d.rig.set(this.rise.pos,this.rise.tgt)),this.cpuLast=performance.now()-i,this.cpuMs+=(this.cpuLast-this.cpuMs)*.1,this.stats={...S,cpuMs:+this.cpuMs.toFixed(2),labelMs:+this.labels.ms.toFixed(3),labelsShown:this.labels.shown,drapeMs:+this.drape.ms.toFixed(3),agl:Math.round(m),calls:n.info.render.calls,triangles:n.info.render.triangles,km:+this.km.toFixed(1),exag:+l.toFixed(2),dist:Math.round(this.dist)}}_captions(e){let t=this.route,i=this.km;if(this._capHold>0){this._capHold-=e;return}let n=Math.max(10,t.total/Hg*this.speed*5),s=-1;t.places.forEach((o,l)=>{o.km<=i+.5&&i-o.km<n&&o.blurb&&(s=l)});let a=t.lakeAt(i);if(a){let o=t.places.findIndex(l=>l.kind==="lake"&&Math.abs(l.km-a.r.km)<15);o>=0&&(s=o)}this.panel.caption(s)}setLayer(e,t){this.layersOn[e]=t;try{let i={...this.layersOn};delete i.route,localStorage.setItem(Vg,JSON.stringify(i))}catch{}}_drape(e,t,i,n,s,a,o){let l=this.drape,c=this.layersOn,h=i,u=this.ctx,d=this.route.at(this.km);l.setSize(P1[o]||2048),l.set("huc4",c.huc,.9*of(22e3,7e4,h)),l.set("huc8",c.huc,1),l.set("huc12",c.huc,1-of(9e3,22e3,h));let f=this.dist*2*Math.tan(t.fov*Math.PI/360)/Math.max(a.y,1);if(l.layers.huc12&&(l.layers.huc12.u.uFocus.value.set(d.x,d.z,Math.max(3e4,h*3)),l.layers.huc12.u.uDash.value=f*9),l.layers.huc8&&(l.layers.huc8.u.uHiId.value=this._huc8?u.huc8Index(this._huc8.huc):-9),l.layers.huc12){let p=u.hucAt(this.km).huc12;l.layers.huc12.u.uHiId.value=p?u.hucIndex(12,p.huc):-9}l.set("roads",c.roads,1-.45*of(9e4,26e4,h)),l.set("counties",c.counties,.9),l.layers.counties&&(l.layers.counties.u.uDash.value=f*14),l.set("lakes",c.lakes,1),l.render(e,t,i,this.dist,n,a.y,t.fov*Math.PI/180,s.x/Math.max(a.x,1)),this.U.uDrOn.value=1}_huc(){let e=this.ctx,t=e.hucAt(this.km),i=e.hr||{};this.panel.setNow(t,i.huc2||{huc:"12",name:"Texas-Gulf Region"});let n=t.huc8||null,s=t.huc12?t.huc12.huc:null;if(this._huc12!==void 0&&s&&s!==this._huc12&&this.playing&&!this._jumped&&(!n||!this._huc8||n.huc===this._huc8.huc)&&this.panel.toast12(t.huc12.name),this._huc12=s,this._huc8===void 0)this._huc8=n;else if(n&&(!this._huc8||n.huc!==this._huc8.huc)){if(this.playing&&!this._jumped){let a=e.huc[8].find(c=>c.id===n.huc),o=a&&+a.p.areasqkm,l=t.huc4&&t.huc4.name!==n.name?` · part of the ${t.huc4.name} (HUC4)`:"";this.panel.showBanner("Entering the watershed",String(n.name).replace(/ Watershed$/i,""),`HUC8 ${n.huc}${o?` · ${Math.round(o).toLocaleString("en-US")} km²`:""}${l}`)}this._huc8=n}if(!this._started&&this.phase==="on"){this._started=!0;let a=i.larkspur_huc12||i.larkspur||t.huc12;a&&this.km<1&&this.panel.showBanner("Starting in",String(a.name).replace(/ Watershed$/i,""),`HUC12 ${a.huc}${n?` · in the ${n.name} subbasin (HUC8)`:""}`)}this._jumped=!1}_labels(e,t,i,n,s){let a=this.route.at(this.km),o=new Set;if(this.ctx&&this.layersOn.towns)for(let{t:c,d:h}of this.ctx.nearestTowns(a.x,a.z,2,3e4)){let u=this.townItems.get(c);if(!u)continue;o.add(u);let d=h<1e3?"<1":String(Math.round(h/1e3));u._co!==d&&(u._co=d,this.labels.callout(u,d))}for(let c of this.townItems?this.townItems.values():[]){let h=o.has(c);h!==!!c._isCo?(c._isCo=h,h||(c._co=null,this.labels.callout(c,null)),c.el&&c.el.classList.toggle("callout",h)):h&&c.el&&!c.el.classList.contains("callout")&&c.el.classList.add("callout")}let l=this.panel.labelBounds();this.labels.setLimits(l[0],l[1],l[2],l[3]),(!this._bbN||++this._bbN>15)&&(this._bbN=1,this._bb=this.panel.bannerBox()),this.labels.update({cam:e,size:[t.x,t.y],ex:i,dt:n,on:this.layersOn,quality:s,drop:a,callouts:o,block:this._bb?[this._bb]:null})}bench(e=40){let t=this.d.renderer,i=t.getContext(),n=new Uint8Array(4),s=performance.now();for(let a=0;a<e;a++)t.render(this.scene,this.cam);return i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,n),+((performance.now()-s)/e).toFixed(2)}};var ar={low:{pr:[.6,1],K:.45,shadow:0,hero:6,refl:0,caustics:0,detail:0,tree:[150,900,30,60]},medium:{pr:[.75,1.25],K:.6,shadow:1024,hero:12,refl:1,caustics:1,detail:1,tree:[230,1400,45,120]},mobile:{pr:[1,1],K:.45,shadow:0,hero:4,refl:0,caustics:0,detail:0,tree:[150,700,40,40],cache:140,macroPx:2048},vrlow:{pr:[1,1],K:.35,shadow:0,hero:6,refl:0,caustics:0,detail:0,tree:[60,500,15,30],bld:200},vr:{pr:[1,1],K:.5,shadow:0,hero:6,refl:0,caustics:0,detail:1,tree:[120,900,25,50],bld:300},vrhigh:{pr:[1,1],K:.75,shadow:0,hero:6,refl:0,caustics:0,detail:1,tree:[160,1300,40,80],bld:600},high:{pr:[1,1.5],K:1,shadow:2048,hero:16,refl:1,caustics:1,detail:1,tree:[450,2600,80,200]}},F1="America/Chicago",lf=r=>String(r).startsWith("vr");function N1(){try{return JSON.parse(localStorage.getItem("sg3d.prefs")||"{}")}catch{return{}}}function cf(r){try{localStorage.setItem("sg3d.prefs",JSON.stringify(r))}catch{}}async function Wg(r){let e={t0:performance.now()},t=R=>{e[R]=Math.round(performance.now()-e.t0)},i=await Ec.create();t("manifest");let n=i.manifest,s=n.frame.origin,a=n.frame.timezone||F1,o={lat:n.live?.weather?.lat??30.626,lon:n.live?.weather?.lon??-97.855,gridConv:n.frame.gridConvergenceDeg||0},l=N1(),c=Rc(Date.now(),a),h={layers:{imagery:!0,hillshade:!1,water:!0,hotspots:!0,roads:!1,flood:!1,contours:!1,labels:!1},tint:0,y:c.y,m:c.m,d:c.d,minutes:c.minutes,rise:0,speed:.6,clouds:35,wind:6,live:l.live!==!1,quality:ar[l.quality]&&!lf(l.quality)?l.quality:/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<1100?"mobile":"medium",debug:!!l.debug,qualityChosen:!!ar[l.quality]&&!lf(l.quality)};Ac(Date.now(),o.lat,o.lon).elevation<10*Math.PI/180&&(h.minutes=630);let u={},d=new Jc(r,n,h,u),f=n.assets||{},p=R=>R&&f[R]?f[R].bytes:0,x=[n.terrain.height.asset,n.terrain.context?.asset,n.imagery.macro[0].asset,n.imagery.context?.asset,n.masks?.landcover?.asset,n.hydro?.baseWse?.asset,n.hydro?.fill?.asset,n.hydro?.flow?.asset].reduce((R,k)=>R+p(k),0)||1,g=R=>(R/1e6).toFixed(1);i.onProgress=R=>d.setLoading(`Loading terrain and imagery… ${g(Math.min(R,x))} of ${g(x)} MB`,Math.min(R/x,1)),d.setLoading("Loading terrain and imagery…",0);let m=new Mc({antialias:!0,powerPreference:"high-performance"});m.toneMapping=eo,m.shadowMap.enabled=!0,m.shadowMap.autoUpdate=!1,d.view.appendChild(m.domElement),m.domElement.tabIndex=0;let b=new Qi,y=new Gt(50,1,1,6e4),_=()=>new We,S={uHeight:{value:null},uHeightRect:{value:_()},uCell:{value:1},uMacro:{value:null},uMacroRect:{value:_()},uHero:{value:null},uHeroIndex:{value:null},uHeroGrid:{value:_()},uHeroInfo:{value:new P},uHydro:{value:null},uHydroRect:{value:_()},uWater:{value:new P(0,0,1)},uBed:{value:1},uGreen:{value:0},uLayers:{value:new We(1,0,1,0)},uLandcover:{value:null},uLandcoverRect:{value:_()},uOverlay:{value:null},uOverlayRect:{value:_()},uFlood:{value:null},uVec:{value:new We(0,0,0,s.h)},uTint:{value:new We(0,.78,0,60)},uSkyCube:{value:null},uHaze:{value:new We(36e-6,3.2,5600,8600)},uSunDir:{value:new P(0,1,0)},uSunColor:{value:new P(1,1,1)},uAmbient:{value:new P(1,1,1)},uFlow:{value:null},uFoam:{value:null},uWaves:{value:null},uFlowP:{value:new We(h.speed,0,0,1)},uWaterFx:{value:new We(1,1,.5,0)},uWind:{value:new We(.34,-.94,.6,0)},uTreeFade:{value:new be(70,90)},uNight:{value:0},uRain:{value:null},uRainRect:{value:_()},uRainP:{value:_()}},M=n.terrain.height,v=yi(M.bounds,s),w=new Dc(i,S,m),C=new zc(m,b,S,o),E=async()=>{let R=n.masks?.landcover;if(!R||!i.has(R.asset))return;let k=await i.imageBitmap(R.asset,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),$=new _t(k);$.flipY=!1,$.premultiplyAlpha=!1,$.generateMipmaps=!1,$.minFilter=lt,$.needsUpdate=!0;let oe=yi(R.bounds||M.bounds,s);S.uLandcover.value=$,S.uLandcoverRect.value.set(oe.x0,oe.z0,1/oe.w,1/oe.h),S.uLayers.value.w=1},[D,,N,O]=await Promise.all([i.arrayBuffer(M.asset).then(R=>tr(R,M.w,M.h,M.scale,M.offset-s.h)),w.loadMacro(ar[h.quality].macroPx||0),Im(i,S),Dm(i,S,v).catch(R=>(console.warn("context terrain skipped",R),null)),E().catch(R=>console.warn("landcover skipped",R))]);t("assets"),d.setLoading("Building the scene…");let I=new Xr(D,M.w,M.h,v);S.uHeight.value=Cm(I),S.uHeightRect.value.set(v.x0,v.z0,1/v.w,1/v.h),S.uCell.value=I.cell,m.extensions.has("OES_texture_float_linear")||console.warn("float texture filtering is unavailable: terrain shading and water depth will look blocky"),t("heightfield");let H=new Ic(I,Pm(S));b.add(H.group),O&&b.add(O.group);let G=N?new Bc(N,S):null;G&&b.add(G.mesh),d.setRiverAvailable(!!G),t("water");let B=null,Z=null,X=!1,Y=()=>{X||(X=!0,te().catch(R=>{console.warn("streaming",R),d.setStream(null)}))},te=async()=>{let R=i.loaded;if(i.onProgress=k=>d.setStream(`Loading buildings, trees and bridges… ${g(k-R)} MB`),d.setStream("Loading buildings, trees and bridges…"),[B,Z]=await Promise.all([n.buildings&&i.has(n.buildings.asset)?eh.load(i,S).catch(k=>(console.warn("buildings skipped",k),null)):null,n.trees&&i.has(n.trees.instances?.asset)?ah.load(i,S,I,s).catch(k=>(console.warn("trees skipped",k),null)):null]),B&&(b.add(B.group),d.enableLayer("buildings",`${B.count} buildings: hover or click one`)),Z){let k=ar[h.quality];Z.setRange(k.tree[0],k.tree[1],k.tree[2],k.tree[3]),ai.tier=-1,b.add(Z.group),d.enableLayer("trees",`${Z.n} trees`)}for(let[k,$]of[["buildings",!!B],["trees",!!Z]])h.layers[k]=$,d.rows[k].querySelector("input").checked=$;Nt.trees=Z,Nt.buildings=B,Nt.vr=ai,await Qm(i,b,S).catch(k=>console.warn("models skipped",k)),i.onProgress=null,d.setStream(null),C.changed=!0,t("objects")};t("water");let Re=(R,k)=>{let $=I.contains(R,k)?I.sample(R,k):O?O.hf.sample(R,k):I.sample(R,k);return G&&h.layers.water?Math.max($,G.surfaceAt(R,k)):$},ae=n.bounds?.core?yi(n.bounds.core,s):v,j=new Kc(y,m.domElement,{x0:ae.x0+10,z0:ae.z0+10,x1:ae.x0+ae.w-10,z1:ae.z0+ae.h-10},Re),ie=n.hotspots||[],fe=null;n.content&&i.has(n.content.asset)&&i.json(n.content.asset).then(R=>{fe=R;let k=R.layers_help||{};d.setLayerHelp({imagery:k.imagery,water:k.water,buildings:k.buildings,trees:k.trees,roads:k.roads_trails,flood:k.flood_zones,contours:k.contours,tint:k.elevation})}).catch(()=>{});let Ne=new Map,ue=new Hc(b,ie,d.labels,R=>u.hotspot(R)),Ve=()=>{let R=ie.length?ie.reduce((k,$)=>k.add(new P().fromArray($.position)),new P).multiplyScalar(1/ie.length):new P(ae.x0+ae.w/2,0,ae.z0+ae.h/2);return R.y=Re(R.x,R.z),{position:[R.x-380,R.y+1050,R.z+1650],target:[R.x,R.y,R.z]}};u.hotspot=async R=>{let k=ie.find(Ee=>Ee.id===R);if(!k)return;ue.active=R;let $=k.camera&&k.camera.position?.length===3?k.camera:{position:[k.position[0]-95,k.position[1]+70,k.position[2]+150],target:k.position};j.flyTo($.position,$.target);let oe=await It(k);ue.active===R&&d.showCard(k,oe,fe)};let It=async R=>(Ne.has(R.id)||Ne.set(R.id,i.has(R.card)?await i.json(R.card).catch(()=>null):null),Ne.get(R.id));u.closeCard=()=>{ue.active=null,d.hideCard()},u.overview=()=>{u.closeCard();let R=Ve();j.flyTo(R.position,R.target)},u.north=()=>j.northUp(),u.help=()=>d.showHelp(fe,n);let Te=null,at=["overview",...ie.map(R=>R.id),"overview"],Ze=()=>{let R=at[Te.i];R==="overview"?u.overview():u.hotspot(R),Te.wait=R==="overview"?4:13;let k=ie.find($=>$.id===R);d.tour(`Tour ${Te.i+1}/${at.length} · ${k?k.title:"Overview"}`,Te.paused)};u.tour=()=>{ve&&u.replayCtl("end"),Te={i:0,paused:!1,wait:0},Ze()},u.tourCtl=R=>{if(Te){if(R==="stop"){Te=null,d.tour(null);return}if(R==="pause"){Te.paused=!Te.paused,d.tour(d.tourEl.querySelector(".tour-label").textContent,Te.paused);return}R==="next"&&(Te.paused=!1,++Te.i>=at.length?u.tourCtl("stop"):Ze())}};let $e=R=>{!Te||Te.paused||j.fly||(Te.wait-=R)<=0&&u.tourCtl("next")},Et=n.events||[],Bt=new Map,di=9e5,Tt=[1,2,4,.5],Ci=new oh(b,S,h.quality==="mobile"?3e3:9e3),ve=null,Pi=R=>R.camera&&R.camera.position?.length===3?R.camera:{position:[R.position[0]-95,R.position[1]+70,R.position[2]+150],target:R.position},Li=R=>{if(R&&R.camera&&R.camera.position?.length===3)return R.camera;let k=R&&ie.find(pe=>pe.id===R.hotspot);if(!k)return Ve();let $=Pi(k),oe=$.position,Ee=$.target,Ke=2.3;return{position:[Ee[0]+(oe[0]-Ee[0])*Ke,Ee[1]+(oe[1]-Ee[1])*Ke+25,Ee[2]+(oe[2]-Ee[2])*Ke],target:Ee}},hi=R=>new Date(R).toLocaleString("en-US",{timeZone:ve.tz,weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),z=(R,k)=>{let $=ve.E,oe=$.ev,Ee=$.beats[R],Ke=oe.sources||[];d.replayCard({title:Ee?Ee.title:oe.title,when:Ee?hi(Ee.ms):`${hi($.t0)} – ${hi($.t1)}`,caption:Ee?Ee.caption:"The river level, rain, clouds, wind and sun follow the event hour by hour, pausing at each moment worth a closer look. Open the note below for how it was put together.",source:Ee&&Number.isInteger(Ee.source)?Ke[Ee.source]:null,method:oe.method,basis:oe.peak&&oe.peak.basis,sources:Ke,open:k})},fi=R=>{ve.flown=R;let k=ve.E.beats[R],$=k&&ie.find(Ee=>Ee.id===k.hotspot),oe=Li(k);if(ue.active=$?$.id:null,m.xr.isPresenting&&ai.active){ai.beat(oe,$);return}j.flyTo(oe.position,oe.target)},Dt=(R,k)=>{h.layers[R]!==k&&(ve.changed[R]=h.layers[R],h.layers[R]=k,d.rows[R].querySelector("input").checked=k,u.layer(R,k))},gt=(R,k)=>{let $=ve.E,oe=tg($,R);ve.t=R,h.rise=je.clamp(oe.rise??0,-.3,fo),h.speed=je.clamp(.35+.3*Math.max(h.rise,0),.3,3),d.syncRiver(),u.river(),h.rise>2&&ce.has("floodZones")&&Dt("flood",!0),Ci.setRate(oe.rain??0);let Ee=performance.now();(k||Ee-ve.skyAt>250)&&(ve.skyAt=Ee,Object.assign(h,Rc(R,a)),oe.cloud!==null&&(h.clouds=je.clamp(oe.cloud,0,100)),oe.wind!==null&&(h.wind=je.clamp(oe.wind,0,40)),oe.windDir!==null&&(h.windDir=oe.windDir),u.time(),d.syncSky(),u.sky());let Ke=ig($,R);Ke!==ve.beat&&(ve.beat=Ke,z(Ke,!1),ve.playing&&!ve.drag&&Ke!==ve.flown&&fi(Ke));let pe=Jt=>Math.round(Jt/.3048),pt=`River ${h.rise>=.005?`+${h.rise.toFixed(1)} m (${pe(h.rise)} ft)`:"base level"} · rain ${(oe.rain??0).toFixed(0)} mm/h${oe.wind!==null?` · wind ${Math.round(oe.wind)} mph`:""}`,Je=oe.stage!==null?`Georgetown gauge (downstream): ${oe.stage.toFixed(1)} ft${oe.q!==null?` · ${Math.round(oe.q).toLocaleString("en-US")} ft³/s`:""}`:"";d.replayState((R-$.t0)/($.t1-$.t0),hi(R),pt,ve.playing,ve.speed,Je)};u.replay=async R=>{let k=Et.find(Ee=>Ee.id===R)||Et[0];if(!k||!G||ve)return;Bt.has(k.id)||Bt.set(k.id,eg(await i.json(k.asset)));let $=Bt.get(k.id);if($.ms.length<2||ve)return;Te&&u.tourCtl("stop"),h.measure&&u.measure(!1),re.playing=!1,d.showTimeline(!1);let oe={live:h.live,rise:h.rise,speed:h.speed,clouds:h.clouds,wind:h.wind,windDir:h.windDir,y:h.y,m:h.m,d:h.d,minutes:h.minutes,active:ue.active,cam:[y.position.toArray(),j.target.toArray()]};u.closeCard(),h.live=!1,d.syncLive(ee.describe()),ve={E:$,meta:k,saved:oe,tz:$.ev.tz||a,t:$.t0,beat:-2,flown:-1,playing:!0,speed:1,hold:2.5,skyAt:0,changed:{},drag:!1},d.replay($,V&&Number.isFinite(V.r100)?V.r100:null,ve.tz),fi(-1),gt($.t0,!0),Nt.replay=ve,Nt.replayTick=Me},u.replaySeek=(R,k)=>{ve&&(ve.drag=!k,ve.hold=0,gt(ve.E.t0+(ve.E.t1-ve.E.t0)*R,k),k&&ve.beat!==ve.flown&&fi(ve.beat))},u.replayCtl=R=>{if(ve&&(R==="play"&&(ve.playing=!ve.playing,ve.playing&&ve.t>=ve.E.t1?(ve.beat=-2,ve.flown=-2,gt(ve.E.t0,!0)):gt(ve.t,!0)),R==="speed"&&(ve.speed=Tt[(Tt.indexOf(ve.speed)+1)%Tt.length],gt(ve.t,!1)),R==="method"&&z(ve.beat,!0),R==="end")){let k=ve.saved;for(let[$,oe]of Object.entries(ve.changed))h.layers[$]=oe,d.rows[$].querySelector("input").checked=oe,u.layer($,oe);if(ve=null,Nt.replay=null,Ci.setRate(0),d.replay(null),d.replayCard(null),Object.assign(h,{live:k.live,rise:k.rise,speed:k.speed,clouds:k.clouds,wind:k.wind,windDir:k.windDir,y:k.y,m:k.m,d:k.d,minutes:k.minutes}),u.time(),d.syncRiver(),d.syncSky(),u.river(),u.sky(),j.fly&&j._endFly(!1),j.set(k.cam[0],k.cam[1]),ue.active=null,k.active){let $=ie.find(oe=>oe.id===k.active);$&&(ue.active=$.id,d.showCard($,Ne.get($.id),fe))}J()}};let Me=R=>{if(!ve)return;if(h.live){ve.saved.live=!0,u.replayCtl("end");return}if(!ve.playing||ve.drag)return;if(ve.hold>0){j.fly||(ve.hold-=R);return}let k=ve.E,$=k.beats[ve.beat+1],oe=ve.t+R*di*ve.speed;$&&oe>=$.ms&&(oe=$.ms,ve.hold=je.clamp(String($.caption||"").split(/\s+/).length/3.3,5,14)/Math.sqrt(ve.speed)),oe>=k.t1&&(oe=k.t1,ve.playing=!1),gt(oe,!ve.playing)},Ft=new ut;Ft.renderOrder=30,b.add(Ft);let ke=[],Ce=null,L=()=>{for(let R of[...Ft.children])Ft.remove(R),R.geometry.dispose()};u.measure=R=>{h.measure=R===void 0?!h.measure:R,h.measure&&Ce&&Ce.setActive(!1),ke=[],L(),d.setMeasuring(h.measure),d.showMeasure(null)};let T=R=>{ke.length>=2&&(ke=[],L()),ke.push(new P(R.x,R.y,R.z));let k=new Be(new es(1,12,8),new Ct({color:16639626,depthTest:!1,toneMapped:!1}));if(k.position.copy(ke[ke.length-1]),k.scale.setScalar(Math.max(.6,y.position.distanceTo(k.position)*.006)),k.renderOrder=31,Ft.add(k),ke.length<2)return;let[$,oe]=ke,Ee=Math.hypot(oe.x-$.x,oe.z-$.z),Ke=Math.max(2,Math.min(600,Math.ceil(Ee/I.cell))),pe=[],pt=[],Je=0,Jt=1/0,dt=-1/0,pi=0,ct=null;for(let Mt=0;Mt<=Ke;Mt++){let Kt=Mt/Ke,bt=$.x+(oe.x-$.x)*Kt,kt=$.z+(oe.z-$.z)*Kt,mi=I.sample(bt,kt),or=Ee*Kt;if(ct){let Sh=or-ct[0],hf=mi-ct[1];Je+=Math.hypot(Sh,hf),Sh>0&&(pi=Math.max(pi,Math.atan2(Math.abs(hf),Sh)*180/Math.PI))}ct=[or,mi],pe.push([or,mi+s.h]),pt.push(bt,mi+.4,kt),Jt=Math.min(Jt,mi+s.h),dt=Math.max(dt,mi+s.h)}let qt=new Ge;qt.setAttribute("position",new ot(pt,3));let Qe=new Gi(qt,new en({color:16639626,depthTest:!1,toneMapped:!1}));Qe.renderOrder=30,Ft.add(Qe),d.showMeasure({horiz:Ee,along:Je,z0:pe[0][1],z1:pe[Ke][1],zmin:Jt,zmax:dt,maxSlope:pi,prof:pe})},V=n.hydro&&n.hydro.floodProfile,le=[{label:"Today",rise:null,title:"Follow the live gauge again"}];G&&le.push({label:"Base level",rise:0,title:"The water surface the lidar saw"}),G&&V&&Number.isFinite(V.r100)&&le.push({label:"1 % flood (100-yr)",rise:V.r100,title:"FEMA 1 % annual-chance water surface at the gauge (cross-sections) — illustrative"}),G&&V&&Number.isFinite(V.r500)&&le.push({label:"0.2 % flood (500-yr)",rise:Math.min(V.r500,12),title:"Level whose flooded area matches FEMA's 0.2 % zone — illustrative"}),le.length>1&&d.setPresets(le),u.preset=R=>{if(R===null||Number.isNaN(R)){h.live=!0,u.live();return}h.live=!1,h.rise=R,d.syncRiver(),u.river(),u.live(),R>2&&!h.layers.flood&&ce.has("floodZones")&&(h.layers.flood=!0,d.rows.flood.querySelector("input").checked=!0,u.layer("flood",!0))};let ne={imagery:1,hillshade:0,roads:0,flood:0,contours:0},ce=new Vc(i,S,v),me=null,Q=null,se=()=>fe&&fe.layers_help&&!Array.isArray(fe.layers_help)?fe.layers_help:{};(ce.has("roads")||ce.has("trails"))&&d.enableLayer("roads","Roads (amber = highways) and trails (red)"),ce.has("floodZones")&&d.enableLayer("flood","FEMA National Flood Hazard Layer zones"),ce.has("labels")&&d.enableLayer("labels","Place, road and river names"),d.enableLayer("contours","Contour lines every 2 m, heavier every 10 m");let ye=R=>Math.round(R/.3048),F=()=>{let R="";h.layers.flood&&(R+='<div><i style="background:#3a1f9e"></i>Floodway</div><div><i style="background:#1f55cc"></i>1 % annual chance (100-year)</div><div><i style="background:#d9731a"></i>0.2 % annual chance (500-year)</div><div>Source: FEMA flood hazard layer</div>'),h.layers.roads&&(R+='<div><i style="background:#ffb035"></i>Highways <i style="background:#dcdcdc;margin-left:8px"></i>Streets <i style="background:#cc2545;margin-left:8px"></i>Trails</div>'),h.tint===1&&(R+=`<div class="ramp" style="background:linear-gradient(90deg,#0d3a20,#566b1c,#9e8034,#73391c,#d9d1c7)"></div><div class="ends"><span>${Math.round(I.min+s.h)} m (${ye(I.min+s.h)} ft)</span><span>${Math.round(I.max+s.h)} m (${ye(I.max+s.h)} ft)</span></div>`),h.tint===2&&(R+='<div class="ramp" style="background:linear-gradient(90deg,#1c5c26,#bfae1c,#d9520d,#8c0820)"></div><div class="ends"><span>flat</span><span>12°</span><span>25°</span><span>45°+</span></div>'),d.setLegend(R)};u.tint=()=>{S.uTint.value.set(h.tint,.78,I.min,I.max),F()},u.layer=async(R,k)=>{if(R==="roads"&&k&&await ce.roads(),R==="flood"&&k&&(Q=await ce.flood()),R==="labels"){if(k&&!me){let $=document.createElement("div");$.className="labels",d.labels.before($),me=new Wc($,(await i.json(ce.vec.labels)).labels||[],Re)}me&&me.setVisible(k)}R in ne&&(ne[R]=k?1:0),F(),R==="water"&&G&&(G.mesh.visible=k,S.uWater.value.z=k?1:0),R==="hotspots"&&(ue.setVisible(k),k||u.closeCard()),R==="buildings"&&B&&(B.group.visible=k,k||(B.setHover(-1),B.setSelected(-1),d.tip(null))),R==="trees"&&Z&&Z.setVisible(k),R==="green"&&(S.uGreen.value=k?1:0),C.changed=!0},u.time=()=>{C.setTime(Tm(h.y,h.m,h.d,h.minutes,a)),d.syncTime(C.elevation*180/Math.PI,C.azimuth*180/Math.PI)},u.now=()=>{Object.assign(h,Rc(Date.now(),a)),u.time()},u.river=()=>{S.uWater.value.x=h.rise,S.uFlowP.value.x=h.speed,S.uWaterFx.value.w=je.smoothstep(h.rise,.8,4.5)*.85,G&&G.setRise(h.rise)},u.sky=()=>{let R=(h.windDir??160)*Math.PI/180;S.uWind.value.x=-Math.sin(R),S.uWind.value.y=Math.cos(R),S.uWind.value.z=h.wind/10,C.setWeather(h.clouds/100,h.wind),S.uWaterFx.value.z=Math.min(h.wind/16,1.6)};let ee=new Zc(n,i,a),J=()=>{let R=ee.data.gauge,k=ee.data.weather,$=n.hydro&&n.hydro.gauge;h.live&&(R&&G&&$&&Number.isFinite(R.stage_ft)&&(h.rise=je.clamp(Math.max(R.stage_ft*.3048-$.wse0,G.minRise(I,$.x,$.z)),-.3,fo)),R&&Number.isFinite(R.velocity_fps)&&(h.speed=je.clamp(R.velocity_fps*.3048,0,3)),k&&Number.isFinite(k.cloud)&&(h.clouds=k.cloud),k&&Number.isFinite(k.wind_mph)&&(h.wind=Math.min(k.wind_mph,40)),k&&Number.isFinite(k.wind_dir)&&(h.windDir=k.wind_dir),d.syncRiver(),d.syncSky(),u.river(),u.sky()),d.syncLive(ee.describe())};u.live=()=>{cf({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),J()};let de=new Qc(i,n),re={f:1,playing:!1},_e=R=>new Date(R*1e3).toLocaleString("en-US",{timeZone:a,month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});de.load().then(R=>{if(!R)return;let k=de.max;d.setTimeline(de.chart(600,64),`Record ${k.stage.toFixed(2)} ft · ${new Date(k.t*1e3).toLocaleDateString("en-US",{timeZone:a,month:"short",day:"numeric"})}`)}).catch(R=>console.warn("gauge history",R)),u.timeline=R=>{R&&ve&&u.replayCtl("end"),d.showTimeline(R),R?u.scrub(re.f):re.playing=!1},u.scrub=R=>{if(!de.ok)return;re.f=Math.min(Math.max(R,0),1);let k=de.start+(de.end-de.start)*re.f,$=de.at(k),oe=n.hydro&&n.hydro.gauge;h.live&&(h.live=!1,u.live()),G&&oe&&Number.isFinite($.stage)&&(h.rise=je.clamp(Math.max($.stage*.3048-oe.wse0,G.minRise(I,oe.x,oe.z)),-.3,12)),Number.isFinite($.vel)&&$.vel!==null&&(h.speed=je.clamp($.vel*.3048,0,3)),d.syncRiver(),u.river(),d.tlCursor(re.f,$.exact?_e(k):`${$.date} (daily max)`,`${$.stage.toFixed(2)} ft${$.vel!==null&&Number.isFinite($.vel)?` · ${$.vel.toFixed(2)} ft/s`:""}`,re.playing)},u.tlPlay=()=>{re.playing=!re.playing,re.playing&&re.f>=.999&&(re.f=0),u.scrub(re.f)};let Le=null,et=async()=>{if(Le||!ce.has("roads"))return;Le=new ut;let R=await i.json(ce.vec.roads),k=[];for(let pt of R.roads||[]){let Je=pt.p,Jt=20;for(let dt=2;dt<Je.length;dt+=2){let pi=Je[dt-2],ct=Je[dt-1],qt=Je[dt]-pi,Qe=Je[dt+1]-ct,Mt=Math.hypot(qt,Qe);for(let Kt=Jt;Kt<Mt;Kt+=40){let bt=pi+qt*Kt/Mt,kt=ct+Qe*Kt/Mt;I.contains(bt,kt)&&k.push(bt,I.sample(bt,kt)+7,kt)}Jt=((Jt-Mt)%40+40)%40}}let $=document.createElement("canvas");$.width=$.height=64;let oe=$.getContext("2d"),Ee=oe.createRadialGradient(32,32,0,32,32,32);Ee.addColorStop(0,"rgba(255,236,200,1)"),Ee.addColorStop(.18,"rgba(255,190,110,0.85)"),Ee.addColorStop(1,"rgba(255,150,60,0)"),oe.fillStyle=Ee,oe.fillRect(0,0,64,64);let Ke=new Ge;Ke.setAttribute("position",new ot(k,3));let pe=new Tn({size:9,map:new Vi($),transparent:!0,depthWrite:!1,blending:Xs,opacity:0});Le.add(new Zn(Ke,pe)),Le.mat=pe,b.add(Le)},he=R=>{re.playing&&(re.f+=R/40,re.f>=1&&(re.f=1,re.playing=!1),u.scrub(re.f))},Oe=()=>ee.load().then(J).catch(R=>console.warn("live data",R));Oe(),setInterval(Oe,15*6e4);let ze=1,Se=1,ft=.6,Ht=()=>{if(m.xr.isPresenting)return;let R=d.view.clientWidth||1,k=d.view.clientHeight||1;m.setPixelRatio(ze),m.setSize(R,k,!1),y.aspect=R/k,y.updateProjectionMatrix()};u.quality=()=>{let R=ar[h.quality],k=window.devicePixelRatio||1;ft=Math.min(R.pr[0],k),Se=Math.min(R.pr[1],k),ze=Se,H.K=R.K,H.cap=R.cache||260,Z&&Z.setRange(R.tree[0],R.tree[1],R.tree[2],R.tree[3]),C.setShadows(R.shadow),w.layers!==Math.min(R.hero,(n.imagery.hero||[]).length)&&w.initHero(R.hero),S.uWaterFx.value.x=R.refl,S.uWaterFx.value.y=R.caustics,S.uLayers.value.z=R.detail,lf(h.quality)||cf({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),Ht()},_o.has(n)&&(Ce=new _o({store:i,man:n,scene:b,U:S,hf:I,groundAt:Re,getWater:()=>G,state:h,ui:d,on:u,dom:m.domElement,flyTo:(R,k)=>j.flyTo(R,k)}));let ri=Eo.has(n)?new Eo({store:i,man:n,renderer:m,root:d.view.parentElement,rig:j,camera:y,groundAt:Re,getQuality:()=>h.quality}):null;ri&&Ce&&(Ce.onGulf=()=>ri.enter());let To=O&&O.hf?{x0:O.hf.x0+150,z0:O.hf.z0+150,x1:O.hf.x1-150,z1:O.hf.z1-150}:{x0:ae.x0,z0:ae.z0,x1:ae.x0+ae.w,z1:ae.z0+ae.h},ai=new uh({renderer:m,scene:b,camera:y,hf:I,ctxHf:O?O.hf:null,groundAt:Re,spots:ie,hotspots:ue,terrain:H,getTrees:()=>Z,getBuildings:()=>B,getQ:()=>ar[h.quality]||ar.vr,bounds:To}),As=(R,k)=>R.dispatchEvent(new Event(k)),ia=0,On=null;ai.setControls({presets:le,spots:ie,rise:{min:+d.rise.min,max:+d.rise.max,step:.05,get:()=>h.rise,set:R=>{d.rise.value=R,As(d.rise,"input")},text:()=>d.riseOut.textContent},time:{min:+d.time.min,max:+d.time.max,step:5,get:()=>On??h.minutes,text:()=>`${d.timeOut.textContent} · ${d.sunOut.textContent}`,now:()=>u.now(),set:R=>{On=R;let k=performance.now();k-ia>150&&(ia=k,d.time.value=R,As(d.time,"input"),On=null)},done:()=>{On!==null&&(d.time.value=On,As(d.time,"input"),On=null)}},preset:R=>u.preset(R),live:{get:()=>h.live,set:R=>{d.liveBox.checked=R,As(d.liveBox,"change")},text:()=>d.liveText&&d.liveText.gauge||""},layers:()=>Object.entries(d.rows).filter(([R,k])=>R!=="labels"&&!k.querySelector("input").disabled).map(([R,k])=>({id:R,label:k.querySelector(".name").textContent,on:!!h.layers[R]})),setLayer:(R,k)=>{let $=d.rows[R].querySelector("input");$.checked=k,As($,"change")},quality:{get:()=>h.quality,set:R=>{h.quality=R,u.quality(),ai.tier=-1}},card:R=>It(R),replay:{events:Et,get:()=>ve,start:()=>u.replay(Et[0]&&Et[0].id),ctl:R=>u.replayCtl(R),seek:(R,k)=>u.replaySeek(R,k)},rain:Ce&&{on:()=>Ce.active,set:R=>Ce.setActive(R),clear:()=>Ce.clear(),lines:()=>Ce.summary(),aim:(R,k)=>Ce.aim(R,k),fire:()=>Ce.fire()}}),Ce&&(Ce.onChange=()=>{ai.menu&&(ai.menu.dirty=!0)});for(let R of["replay","replayState","replayCard"]){let k=d[R].bind(d);d[R]=(...$)=>{let oe=k(...$);return ai.onReplay(R,$),oe}}let Ii={session:null,prevQuality:null};navigator.xr&&navigator.xr.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(R=>{R&&(m.xr.enabled=!0,d.vrBtn.hidden=!1)}).catch(()=>{}),u.vr=async()=>{if(Ii.session){Ii.session.end();return}let R=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]});Ii.session=R,Te&&u.tourCtl("stop"),j.fly&&j._endFly(!1),Ii.prevQuality=h.quality,h.quality="vr",u.quality(),m.xr.setFramebufferScaleFactor(.9),m.xr.setReferenceSpaceType("local-floor");let k=ie.findIndex($=>$.id===ue.active);ai.enter(k>=0?k:0),await m.xr.setSession(R),m.xr.setFoveation(1),d.vrBtn.textContent="Exit VR",R.addEventListener("end",()=>{Ii.session=null,d.vrBtn.textContent="Enter VR",ai.exit(),h.quality=Ii.prevQuality||"medium",u.quality(),d.syncQuality()})};let na=()=>m.xr.isPresenting&&ai.active?ai.lodCam:y;u.debug=()=>cf({quality:h.qualityChosen?h.quality:void 0,debug:h.debug,live:h.live}),u.quality(),u.time(),u.river(),u.tint(),u.sky(),new ResizeObserver(Ht).observe(d.view);let sa=Ve(),us=(location.hash.match(/cam=([-\d.,]+)/)||[])[1]?.split(",").map(Number);us&&us.length===6&&us.every(Number.isFinite)?j.set(us.slice(0,3),us.slice(3)):j.set(sa.position,sa.target),y.updateMatrixWorld(),H.warm(y,220),t("warm"),m.compile(b,y),t("compiled"),setTimeout(Y,1500);let Oi=m.domElement,zi=new nn,$i=new be,Ki=null,ra="";Oi.addEventListener("pointerdown",R=>{Ki=[R.clientX,R.clientY],Te&&!Te.paused&&(Te.paused=!0,d.tour(d.tourEl.querySelector(".tour-label").textContent,!0)),ve&&ve.playing&&u.replayCtl("play")}),window.addEventListener("keydown",R=>{R.key==="Escape"&&(Ce&&Ce.active?Ce.setActive(!1):h.measure?u.measure(!1):Te?u.tourCtl("stop"):ve&&u.replayCtl("end"))});let aa=R=>{if(!B||!h.layers.buildings)return-1;let k=Oi.getBoundingClientRect();$i.set((R.clientX-k.left)/k.width*2-1,-((R.clientY-k.top)/k.height)*2+1),zi.setFromCamera($i,y);let $=I.raycast(zi.ray.origin,zi.ray.direction);return B.pick(zi.ray,$?$.t+2:1/0)};Oi.addEventListener("pointerup",R=>{let k=Ki&&Math.hypot(R.clientX-Ki[0],R.clientY-Ki[1])<=5;if(Ki=null,!k)return;let $=Oi.getBoundingClientRect(),oe=ue.pick(R.clientX-$.left,R.clientY-$.top);if(Ce&&Ce.active){$i.set((R.clientX-$.left)/$.width*2-1,-((R.clientY-$.top)/$.height)*2+1),zi.setFromCamera($i,y);let pe=I.raycast(zi.ray.origin,zi.ray.direction);pe&&Ce.dropAt(pe.x,pe.z);return}if(h.measure){let pe=new nn;$i.set((R.clientX-$.left)/$.width*2-1,-((R.clientY-$.top)/$.height)*2+1),pe.setFromCamera($i,y);let pt=I.raycast(pe.ray.origin,pe.ray.direction);pt&&T(pt);return}if(oe){u.hotspot(oe);return}if(!B)return;let Ee=aa(R),Ke=B.height(Ee);B.setSelected(Ee),d.tip(Ee>=0?`Building · about ${Math.round(Ke)} m tall${Ke>2?` · roughly ${Math.max(1,Math.round((Ke-1)/3.2))} storey${Math.round((Ke-1)/3.2)>1?"s":""}`:""}`:null,R.clientX-$.left,R.clientY-$.top)});let oa=0;Oi.addEventListener("pointermove",R=>{if(!B||Ki||h.measure||Ce&&Ce.active||R.timeStamp-oa<90)return;oa=R.timeStamp;let k=aa(R);B.setHover(k),Oi.style.cursor=k>=0?"pointer":""});let Ao=0;Oi.addEventListener("pointermove",R=>{if(!h.debug||R.timeStamp-Ao<120)return;Ao=R.timeStamp;let k=Oi.getBoundingClientRect();$i.set((R.clientX-k.left)/k.width*2-1,-((R.clientY-k.top)/k.height)*2+1),zi.setFromCamera($i,y);let $=I.raycast(zi.ray.origin,zi.ray.direction);ra=$?`E ${($.x+s.e).toFixed(1)}  N ${(s.n-$.z).toFixed(1)}  elev ${($.y+s.h).toFixed(2)} m`:""});let Nt={store:i,renderer:m,scene:b,camera:y,terrain:H,water:G,sky:C,rig:j,imagery:w,hotspots:ue,ui:d,state:h,U:S,on:u,hf:I,rainpath:Ce,journey:ri,firstFrameMs:null,fps:0,gpuMs:0,timings:e,info:{}};window.__sg3d=Nt;let _i=m.getContext(),zn=_i.getExtension("EXT_disjoint_timer_query_webgl2"),A=[];Nt.bench=(R=40,k=!0)=>{let $=new Uint8Array(4),oe=performance.now();for(let Ee=0;Ee<R;Ee++)m.shadowMap.needsUpdate=k,S.uFlowP.value.z+=.016,m.render(b,y);return _i.readPixels(0,0,1,1,_i.RGBA,_i.UNSIGNED_BYTE,$),+((performance.now()-oe)/R).toFixed(2)};let U=new Pe,K=0,W=!1,q=performance.now(),ge=0,Ie=0,xe=0,we=60,Fe=0,Xe=0,nt=0;return m.setAnimationLoop(R=>{let k=(R-q)/1e3;q=R;let $=Math.min(k,.1);if(ge+=$,ri&&ri.owns){ri.frame($,R);return}let oe=m.xr.isPresenting;oe?ai.tick($,m.xr.getFrame()):j.update($,Math.min(k,.5));let Ee=na();y.updateMatrixWorld();let Ke=S.uLayers.value,pe=Math.min(1,$*7);Ke.x+=(ne.imagery-Ke.x)*pe,Ke.y+=(ne.hillshade-Ke.y)*pe;let pt=S.uVec.value;pt.x+=(ne.roads-pt.x)*pe,pt.y+=(ne.flood-pt.y)*pe,pt.z+=(ne.contours-pt.z)*pe,S.uFlowP.value.z=ge;let Je=H.update(Ee,oe?3:5);S.uWind.value.w=ge,$e($),Me($),Ci.update(Ee,ge),Ce&&Ce.update($,Ee),he($),S.uNight.value>.02&&!Le&&et().catch(ct=>console.warn("street lights",ct)),Le&&Le.mat&&(Le.mat.opacity=Math.min(1,S.uNight.value*1.3),Le.visible=S.uNight.value>.02),Z&&Z.update(Ee.position,R)&&(C.changed=!0),w.update(R,m.xr.isPresenting?Ee.position:j.target,Ee.position),C.update($,ge,Ee);let Jt=y.position.distanceTo(j.target);if(C.sun.shadow.camera.far=je.clamp(Jt*2.6,500,7e3),Je||C.changed||!U.equals(y.matrixWorld))m.shadowMap.needsUpdate=!0,U.copy(y.matrixWorld),C.changed=!1,W=!0,K=R;else if(W&&!oe&&R-K>600){W=!1;let ct=Mt=>Mt.toFixed(1),qt=y.position,Qe=j.target;try{de.replaceState(null,"",`#cam=${ct(qt.x)},${ct(qt.y)},${ct(qt.z)},${ct(Qe.x)},${ct(Qe.y)},${ct(Qe.z)}`)}catch{}}let dt=m.getSize($i);ue.update(Ee,ge,dt.x,dt.y),me&&me.update(y,dt.x,dt.y,R),d.setCompass(j.heading());let pi=null;if(zn&&A.length<3&&(pi=_i.createQuery(),_i.beginQuery(zn.TIME_ELAPSED_EXT,pi)),m.render(b,y),ri&&ri.phase!=="off"&&ri.after(),pi&&(_i.endQuery(zn.TIME_ELAPSED_EXT),A.push(pi)),A.length&&_i.getQueryParameter(A[0],_i.QUERY_RESULT_AVAILABLE)){let ct=A.shift();if(!_i.getParameter(zn.GPU_DISJOINT_EXT)){let qt=_i.getQueryParameter(ct,_i.QUERY_RESULT)/1e6;Nt.gpuMs+=(qt-Nt.gpuMs)*(Nt.gpuMs?.12:1)}_i.deleteQuery(ct)}if(Nt.firstFrameMs===null&&(Nt.firstFrameMs=Math.round(performance.now()),d.setLoading(null),t("firstFrame"),setTimeout(Y,30),console.info(`[sg3d] first frame at ${Nt.firstFrameMs} ms (${i.sceneName})`,JSON.stringify(e))),k<.25&&(Ie++,xe+=k),xe>=.75){we=Ie/xe,Ie=0,xe=0,Nt.fps=we;let ct=zn&&Nt.gpuMs?Nt.gpuMs>19:we<38,qt=zn&&Nt.gpuMs?Nt.gpuMs<10.5:we>56;oe||(ct&&ze>ft+.001?(Fe=0,++Xe>=2&&(ze=Math.max(ft,ze-.125),Xe=0,Ht())):qt&&ze<Se-.001?++Fe>=3&&(ze=Math.min(Se,ze+.125),Fe=0,Ht()):(Fe=0,Xe=0))}if(R-nt>400){nt=R;let ct=m.info;Nt.info={fps:Math.round(we),gpuMs:+Nt.gpuMs.toFixed(1),triangles:ct.render.triangles,calls:ct.render.calls,patches:H.stats.patches,cached:H.stats.cached,pixelRatio:ze,textures:ct.memory.textures,geometries:ct.memory.geometries},h.debug&&d.setStats(`${Math.round(we)} fps · GPU ${Nt.gpuMs.toFixed(1)} ms · ${(ct.render.triangles/1e6).toFixed(2)} M tris · ${ct.render.calls} calls · ${H.stats.patches} patches (${H.stats.cached} cached)${Z?` · trees ${Z.stats.near} + ${Z.stats.far}`:""} · ×${ze.toFixed(2)} · ${Math.round(dt.x*ze)}×${Math.round(dt.y*ze)}${ra?`
`+ra:""}`)}}),Nt}Wg(document.getElementById("app")).catch(r=>{console.error(r);let e=document.querySelector(".loading")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"loading",innerHTML:"<p></p>"}));e.classList.add("error"),e.querySelector("p").textContent="Could not start the scene: "+(r&&r.message?r.message:r)});})();
