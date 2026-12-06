var Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lu=0,Ec=1,Uu=2;var Tc=1,mo=2,oi=3,yi=0,gn=1,li=2,ci=0,sr=1,Ac=2,Cc=3,Rc=4,Nu=5,Fi=100,Ou=101,ku=102,Bu=103,zu=104,Vu=200,Hu=201,Gu=202,Wu=203,Ha=204,Ga=205,Xu=206,$u=207,qu=208,Yu=209,ju=210,Zu=211,Ju=212,Ku=213,Qu=214,go=0,xo=1,_o=2,ar=3,vo=4,yo=5,bo=6,So=7,Mo=0,ed=1,td=2,Zn=0,nd=1,id=2,rd=3,sd=4,ad=5,od=6,ld=7;var Pc=300,pr=301,mr=302,wo=303,Eo=304,Hs=306,bi=1e3,ii=1001,Wa=1002,yn=1003,cd=1004;var Gs=1005;var Rn=1006,To=1007;var Gi=1008;var In=1009,Ic=1010,Dc=1011,jr=1012,Ao=1013,Wi=1014,Jn=1015,Mi=1016,Co=1017,Ro=1018,Zr=1020,Fc=35902,Lc=35899,Uc=1021,Nc=1022,Sn=1023,Br=1026,Jr=1027,Po=1028,Io=1029,Do=1030,Fo=1031;var Lo=1033,Ws=33776,Xs=33777,$s=33778,qs=33779,Uo=35840,No=35841,Oo=35842,ko=35843,Bo=36196,zo=37492,Vo=37496,Ho=37808,Go=37809,Wo=37810,Xo=37811,$o=37812,qo=37813,Yo=37814,jo=37815,Zo=37816,Jo=37817,Ko=37818,Qo=37819,el=37820,tl=37821,nl=36492,il=36494,rl=36495,sl=36283,al=36284,ol=36285,ll=36286;var gs=2300,Xa=2301,Va=2302,mc=2400,gc=2401,xc=2402;var hd=3200,ud=3201;var cl=0,dd=1,wi="",Cn="srgb",jn="srgb-linear",xs="linear",Pt="srgb";var rr=7680;var _c=519,fd=512,pd=513,md=514,Oc=515,gd=516,xd=517,_d=518,vd=519,vc=35044;var kc="300 es",qn=2e3,_s=2001;function Bc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=vs("canvas");return i.style.display="block",i}var au={},zr=null;function zc(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function it(...i){let e="THREE."+i.shift();zr?zr("warn",e,...i):console.warn(e,...i)}function pt(...i){let e="THREE."+i.shift();zr?zr("error",e,...i):console.error(e,...i)}function Vr(...i){let e=i.join(" ");e in au||(au[e]=!0,it(...i))}function bd(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ou=1234567,ps=Math.PI/180,or=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Vc(i,e){return(i%e+e)%e}function wx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ex(i,e,t){return i!==e?(t-i)/(e-i):0}function ms(i,e,t){return(1-t)*i+t*e}function Tx(i,e,t,n){return ms(i,e,1-Math.exp(-t*n))}function Ax(i,e=1){return e-Math.abs(Vc(i,e*2)-e)}function Cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Px(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ix(i,e){return i+Math.random()*(e-i)}function Dx(i){return i*(.5-Math.random())}function Fx(i){i!==void 0&&(ou=i);let e=ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lx(i){return i*ps}function Ux(i){return i*or}function Nx(i){return(i&i-1)===0&&i!==0}function Ox(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bx(i,e,t,n,s){let o=Math.cos,c=Math.sin,h=o(t/2),f=c(t/2),d=o((e+n)/2),m=c((e+n)/2),x=o((e-n)/2),_=c((e-n)/2),b=o((n-e)/2),T=c((n-e)/2);switch(s){case"XYX":i.set(h*m,f*x,f*_,h*d);break;case"YZY":i.set(f*_,h*m,f*x,h*d);break;case"ZXZ":i.set(f*x,f*_,h*m,h*d);break;case"XZX":i.set(h*m,f*T,f*b,h*d);break;case"YXY":i.set(f*b,h*m,f*T,h*d);break;case"ZYZ":i.set(f*T,f*b,h*m,h*d);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Or(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Hc={DEG2RAD:ps,RAD2DEG:or,generateUUID:Kr,clamp:dt,euclideanModulo:Vc,mapLinear:wx,inverseLerp:Ex,lerp:ms,damp:Tx,pingpong:Ax,smoothstep:Cx,smootherstep:Rx,randInt:Px,randFloat:Ix,randFloatSpread:Dx,seededRandom:Fx,degToRad:Lx,radToDeg:Ux,isPowerOfTwo:Nx,ceilPowerOfTwo:Ox,floorPowerOfTwo:kx,setQuaternionFromProperEuler:Bx,normalize:mn,denormalize:Or},je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,c=this.y-e.y;return this.x=o*n-c*s+e.x,this.y=o*s+c*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,c,h){let f=n[s+0],d=n[s+1],m=n[s+2],x=n[s+3],_=o[c+0],b=o[c+1],T=o[c+2],S=o[c+3];if(h<=0){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h>=1){e[t+0]=_,e[t+1]=b,e[t+2]=T,e[t+3]=S;return}if(x!==S||f!==_||d!==b||m!==T){let y=f*_+d*b+m*T+x*S;y<0&&(_=-_,b=-b,T=-T,S=-S,y=-y);let g=1-h;if(y<.9995){let F=Math.acos(y),I=Math.sin(F);g=Math.sin(g*F)/I,h=Math.sin(h*F)/I,f=f*g+_*h,d=d*g+b*h,m=m*g+T*h,x=x*g+S*h}else{f=f*g+_*h,d=d*g+b*h,m=m*g+T*h,x=x*g+S*h;let F=1/Math.sqrt(f*f+d*d+m*m+x*x);f*=F,d*=F,m*=F,x*=F}}e[t]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x}static multiplyQuaternionsFlat(e,t,n,s,o,c){let h=n[s],f=n[s+1],d=n[s+2],m=n[s+3],x=o[c],_=o[c+1],b=o[c+2],T=o[c+3];return e[t]=h*T+m*x+f*b-d*_,e[t+1]=f*T+m*_+d*x-h*b,e[t+2]=d*T+m*b+h*_-f*x,e[t+3]=m*T-h*x-f*_-d*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,c=e._order,h=Math.cos,f=Math.sin,d=h(n/2),m=h(s/2),x=h(o/2),_=f(n/2),b=f(s/2),T=f(o/2);switch(c){case"XYZ":this._x=_*m*x+d*b*T,this._y=d*b*x-_*m*T,this._z=d*m*T+_*b*x,this._w=d*m*x-_*b*T;break;case"YXZ":this._x=_*m*x+d*b*T,this._y=d*b*x-_*m*T,this._z=d*m*T-_*b*x,this._w=d*m*x+_*b*T;break;case"ZXY":this._x=_*m*x-d*b*T,this._y=d*b*x+_*m*T,this._z=d*m*T+_*b*x,this._w=d*m*x-_*b*T;break;case"ZYX":this._x=_*m*x-d*b*T,this._y=d*b*x+_*m*T,this._z=d*m*T-_*b*x,this._w=d*m*x+_*b*T;break;case"YZX":this._x=_*m*x+d*b*T,this._y=d*b*x+_*m*T,this._z=d*m*T-_*b*x,this._w=d*m*x-_*b*T;break;case"XZY":this._x=_*m*x-d*b*T,this._y=d*b*x-_*m*T,this._z=d*m*T+_*b*x,this._w=d*m*x+_*b*T;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],c=t[1],h=t[5],f=t[9],d=t[2],m=t[6],x=t[10],_=n+h+x;if(_>0){let b=.5/Math.sqrt(_+1);this._w=.25/b,this._x=(m-f)*b,this._y=(o-d)*b,this._z=(c-s)*b}else if(n>h&&n>x){let b=2*Math.sqrt(1+n-h-x);this._w=(m-f)/b,this._x=.25*b,this._y=(s+c)/b,this._z=(o+d)/b}else if(h>x){let b=2*Math.sqrt(1+h-n-x);this._w=(o-d)/b,this._x=(s+c)/b,this._y=.25*b,this._z=(f+m)/b}else{let b=2*Math.sqrt(1+x-n-h);this._w=(c-s)/b,this._x=(o+d)/b,this._y=(f+m)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,c=e._w,h=t._x,f=t._y,d=t._z,m=t._w;return this._x=n*m+c*h+s*d-o*f,this._y=s*m+c*f+o*h-n*d,this._z=o*m+c*d+n*f-s*h,this._w=c*m-n*h-s*f-o*d,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,o=e._z,c=e._w,h=this.dot(e);h<0&&(n=-n,s=-s,o=-o,c=-c,h=-h);let f=1-t;if(h<.9995){let d=Math.acos(h),m=Math.sin(d);f=Math.sin(f*d)/m,t=Math.sin(t*d)/m,this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+o*t,this._w=this._w*f+c*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+o*t,this._w=this._w*f+c*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,c=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*c,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*c,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*c,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,c=e.y,h=e.z,f=e.w,d=2*(c*s-h*n),m=2*(h*t-o*s),x=2*(o*n-c*t);return this.x=t+f*d+c*x-h*m,this.y=n+f*m+h*d-o*x,this.z=s+f*x+o*m-c*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,c=t.x,h=t.y,f=t.z;return this.x=s*f-o*h,this.y=o*c-n*f,this.z=n*h-s*c,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new W,lu=new hn,ot=class i{constructor(e,t,n,s,o,c,h,f,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,c,h,f,d)}set(e,t,n,s,o,c,h,f,d){let m=this.elements;return m[0]=e,m[1]=s,m[2]=h,m[3]=t,m[4]=o,m[5]=f,m[6]=n,m[7]=c,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,c=n[0],h=n[3],f=n[6],d=n[1],m=n[4],x=n[7],_=n[2],b=n[5],T=n[8],S=s[0],y=s[3],g=s[6],F=s[1],I=s[4],D=s[7],O=s[2],L=s[5],G=s[8];return o[0]=c*S+h*F+f*O,o[3]=c*y+h*I+f*L,o[6]=c*g+h*D+f*G,o[1]=d*S+m*F+x*O,o[4]=d*y+m*I+x*L,o[7]=d*g+m*D+x*G,o[2]=_*S+b*F+T*O,o[5]=_*y+b*I+T*L,o[8]=_*g+b*D+T*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],c=e[4],h=e[5],f=e[6],d=e[7],m=e[8];return t*c*m-t*h*d-n*o*m+n*h*f+s*o*d-s*c*f}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],c=e[4],h=e[5],f=e[6],d=e[7],m=e[8],x=m*c-h*d,_=h*f-m*o,b=d*o-c*f,T=t*x+n*_+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=x*S,e[1]=(s*d-m*n)*S,e[2]=(h*n-s*c)*S,e[3]=_*S,e[4]=(m*t-s*f)*S,e[5]=(s*o-h*t)*S,e[6]=b*S,e[7]=(n*f-d*t)*S,e[8]=(c*t-n*o)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,c,h){let f=Math.cos(o),d=Math.sin(o);return this.set(n*f,n*d,-n*(f*c+d*h)+c+e,-s*d,s*f,-s*(-d*c+f*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new ot,cu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zx(){let i={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Pt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Pt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jn]:{primaries:e,whitePoint:n,transfer:xs,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var yt=zx();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=vs("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=vi(o[c]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vx=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,h=s.length;c<h;c++)s[c].isDataTexture?o.push($l(s[c].image)):o.push($l(s[c]))}else o=$l(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Hx=0,ql=new W,bn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,o=Rn,c=Gi,h=Sn,f=In,d=i.DEFAULT_ANISOTROPY,m=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Kr(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=f,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Pc;bn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,c=e.elements;return this.x=c[0]*t+c[4]*n+c[8]*s+c[12]*o,this.y=c[1]*t+c[5]*n+c[9]*s+c[13]*o,this.z=c[2]*t+c[6]*n+c[10]*s+c[14]*o,this.w=c[3]*t+c[7]*n+c[11]*s+c[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,f=e.elements,d=f[0],m=f[4],x=f[8],_=f[1],b=f[5],T=f[9],S=f[2],y=f[6],g=f[10];if(Math.abs(m-_)<.01&&Math.abs(x-S)<.01&&Math.abs(T-y)<.01){if(Math.abs(m+_)<.1&&Math.abs(x+S)<.1&&Math.abs(T+y)<.1&&Math.abs(d+b+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(d+1)/2,D=(b+1)/2,O=(g+1)/2,L=(m+_)/4,G=(x+S)/4,k=(T+y)/4;return I>D&&I>O?I<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(I),s=L/n,o=G/n):D>O?D<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(D),n=L/s,o=k/s):O<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(O),n=G/o,s=k/o),this.set(n,s,o,t),this}let F=Math.sqrt((y-T)*(y-T)+(x-S)*(x-S)+(_-m)*(_-m));return Math.abs(F)<.001&&(F=1),this.x=(y-T)/F,this.y=(x-S)/F,this.z=(_-m)/F,this.w=Math.acos((d+b+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},o=new bn(s);this.textures=[];let c=n.count;for(let h=0;h<c;h++)this.textures[h]=o.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ys=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let c=0,h=o.count;c<h;c++)e.isMesh===!0?e.getVertexPosition(c,Wn):Wn.fromBufferAttribute(o,c),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),ya.subVectors(this.max,as),Er.subVectors(e.a,as),Tr.subVectors(e.b,as),Ar.subVectors(e.c,as),Ti.subVectors(Tr,Er),Ai.subVectors(Ar,Tr),er.subVectors(Er,Ar);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-er.z,er.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,er.z,0,-er.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-er.y,er.x,0];return!Yl(t,Er,Tr,Ar,ya)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,Er,Tr,Ar,ya))?!1:(ba.crossVectors(Ti,Ai),t=[ba.x,ba.y,ba.z],Yl(t,Er,Tr,Ar,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new W,new W,new W,new W,new W,new W,new W,new W],Wn=new W,va=new si,Er=new W,Tr=new W,Ar=new W,Ti=new W,Ai=new W,er=new W,as=new W,ya=new W,ba=new W,tr=new W;function Yl(i,e,t,n,s){for(let o=0,c=i.length-3;o<=c;o+=3){tr.fromArray(i,o);let h=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),f=e.dot(tr),d=t.dot(tr),m=n.dot(tr);if(Math.max(-Math.max(f,d,m),Math.min(f,d,m))>h)return!1}return!0}var Gx=new si,os=new W,jl=new W,Si=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gx.setFromPoints(e).getCenter(n);let s=0;for(let o=0,c=e.length;o<c;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(jl)),this.expandByPoint(os.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new W,Zl=new W,Sa=new W,Ci=new W,Jl=new W,Ma=new W,Kl=new W,Li=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zl.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Zl);let o=e.distanceTo(t)*.5,c=-this.direction.dot(Sa),h=Ci.dot(this.direction),f=-Ci.dot(Sa),d=Ci.lengthSq(),m=Math.abs(1-c*c),x,_,b,T;if(m>0)if(x=c*f-h,_=c*h-f,T=o*m,x>=0)if(_>=-T)if(_<=T){let S=1/m;x*=S,_*=S,b=x*(x+c*_+2*h)+_*(c*x+_+2*f)+d}else _=o,x=Math.max(0,-(c*_+h)),b=-x*x+_*(_+2*f)+d;else _=-o,x=Math.max(0,-(c*_+h)),b=-x*x+_*(_+2*f)+d;else _<=-T?(x=Math.max(0,-(-c*o+h)),_=x>0?-o:Math.min(Math.max(-o,-f),o),b=-x*x+_*(_+2*f)+d):_<=T?(x=0,_=Math.min(Math.max(-o,-f),o),b=_*(_+2*f)+d):(x=Math.max(0,-(c*o+h)),_=x>0?o:Math.min(Math.max(-o,-f),o),b=-x*x+_*(_+2*f)+d);else _=c>0?-o:o,x=Math.max(0,-(c*_+h)),b=-x*x+_*(_+2*f)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(Zl).addScaledVector(Sa,_),b}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,o=e.radius*e.radius;if(s>o)return null;let c=Math.sqrt(o-s),h=n-c,f=n+c;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,c,h,f,d=1/this.direction.x,m=1/this.direction.y,x=1/this.direction.z,_=this.origin;return d>=0?(n=(e.min.x-_.x)*d,s=(e.max.x-_.x)*d):(n=(e.max.x-_.x)*d,s=(e.min.x-_.x)*d),m>=0?(o=(e.min.y-_.y)*m,c=(e.max.y-_.y)*m):(o=(e.max.y-_.y)*m,c=(e.min.y-_.y)*m),n>c||o>s||((o>n||isNaN(n))&&(n=o),(c<s||isNaN(s))&&(s=c),x>=0?(h=(e.min.z-_.z)*x,f=(e.max.z-_.z)*x):(h=(e.max.z-_.z)*x,f=(e.min.z-_.z)*x),n>f||h>s)||((h>n||n!==n)&&(n=h),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,o){Jl.subVectors(t,e),Ma.subVectors(n,e),Kl.crossVectors(Jl,Ma);let c=this.direction.dot(Kl),h;if(c>0){if(s)return null;h=1}else if(c<0)h=-1,c=-c;else return null;Ci.subVectors(this.origin,e);let f=h*this.direction.dot(Ma.crossVectors(Ci,Ma));if(f<0)return null;let d=h*this.direction.dot(Jl.cross(Ci));if(d<0||f+d>c)return null;let m=-h*Ci.dot(Kl);return m<0?null:this.at(m/c,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,o,c,h,f,d,m,x,_,b,T,S,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,c,h,f,d,m,x,_,b,T,S,y)}set(e,t,n,s,o,c,h,f,d,m,x,_,b,T,S,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=o,g[5]=c,g[9]=h,g[13]=f,g[2]=d,g[6]=m,g[10]=x,g[14]=_,g[3]=b,g[7]=T,g[11]=S,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),o=1/Cr.setFromMatrixColumn(e,1).length(),c=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*c,t[9]=n[9]*c,t[10]=n[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,c=Math.cos(n),h=Math.sin(n),f=Math.cos(s),d=Math.sin(s),m=Math.cos(o),x=Math.sin(o);if(e.order==="XYZ"){let _=c*m,b=c*x,T=h*m,S=h*x;t[0]=f*m,t[4]=-f*x,t[8]=d,t[1]=b+T*d,t[5]=_-S*d,t[9]=-h*f,t[2]=S-_*d,t[6]=T+b*d,t[10]=c*f}else if(e.order==="YXZ"){let _=f*m,b=f*x,T=d*m,S=d*x;t[0]=_+S*h,t[4]=T*h-b,t[8]=c*d,t[1]=c*x,t[5]=c*m,t[9]=-h,t[2]=b*h-T,t[6]=S+_*h,t[10]=c*f}else if(e.order==="ZXY"){let _=f*m,b=f*x,T=d*m,S=d*x;t[0]=_-S*h,t[4]=-c*x,t[8]=T+b*h,t[1]=b+T*h,t[5]=c*m,t[9]=S-_*h,t[2]=-c*d,t[6]=h,t[10]=c*f}else if(e.order==="ZYX"){let _=c*m,b=c*x,T=h*m,S=h*x;t[0]=f*m,t[4]=T*d-b,t[8]=_*d+S,t[1]=f*x,t[5]=S*d+_,t[9]=b*d-T,t[2]=-d,t[6]=h*f,t[10]=c*f}else if(e.order==="YZX"){let _=c*f,b=c*d,T=h*f,S=h*d;t[0]=f*m,t[4]=S-_*x,t[8]=T*x+b,t[1]=x,t[5]=c*m,t[9]=-h*m,t[2]=-d*m,t[6]=b*x+T,t[10]=_-S*x}else if(e.order==="XZY"){let _=c*f,b=c*d,T=h*f,S=h*d;t[0]=f*m,t[4]=-x,t[8]=d*m,t[1]=_*x+S,t[5]=c*m,t[9]=b*x-T,t[2]=T*x-b,t[6]=h*m,t[10]=S*x+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wx,e,Xx)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ri.crossVectors(n,Tn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ri.crossVectors(n,Tn)),Ri.normalize(),wa.crossVectors(Tn,Ri),s[0]=Ri.x,s[4]=wa.x,s[8]=Tn.x,s[1]=Ri.y,s[5]=wa.y,s[9]=Tn.y,s[2]=Ri.z,s[6]=wa.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,c=n[0],h=n[4],f=n[8],d=n[12],m=n[1],x=n[5],_=n[9],b=n[13],T=n[2],S=n[6],y=n[10],g=n[14],F=n[3],I=n[7],D=n[11],O=n[15],L=s[0],G=s[4],k=s[8],P=s[12],C=s[1],B=s[5],Y=s[9],K=s[13],te=s[2],re=s[6],V=s[10],le=s[14],Q=s[3],Se=s[7],$=s[11],Xe=s[15];return o[0]=c*L+h*C+f*te+d*Q,o[4]=c*G+h*B+f*re+d*Se,o[8]=c*k+h*Y+f*V+d*$,o[12]=c*P+h*K+f*le+d*Xe,o[1]=m*L+x*C+_*te+b*Q,o[5]=m*G+x*B+_*re+b*Se,o[9]=m*k+x*Y+_*V+b*$,o[13]=m*P+x*K+_*le+b*Xe,o[2]=T*L+S*C+y*te+g*Q,o[6]=T*G+S*B+y*re+g*Se,o[10]=T*k+S*Y+y*V+g*$,o[14]=T*P+S*K+y*le+g*Xe,o[3]=F*L+I*C+D*te+O*Q,o[7]=F*G+I*B+D*re+O*Se,o[11]=F*k+I*Y+D*V+O*$,o[15]=F*P+I*K+D*le+O*Xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],c=e[1],h=e[5],f=e[9],d=e[13],m=e[2],x=e[6],_=e[10],b=e[14],T=e[3],S=e[7],y=e[11],g=e[15];return T*(+o*f*x-s*d*x-o*h*_+n*d*_+s*h*b-n*f*b)+S*(+t*f*b-t*d*_+o*c*_-s*c*b+s*d*m-o*f*m)+y*(+t*d*x-t*h*b-o*c*x+n*c*b+o*h*m-n*d*m)+g*(-s*h*m-t*f*x+t*h*_+s*c*x-n*c*_+n*f*m)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],c=e[4],h=e[5],f=e[6],d=e[7],m=e[8],x=e[9],_=e[10],b=e[11],T=e[12],S=e[13],y=e[14],g=e[15],F=x*y*d-S*_*d+S*f*b-h*y*b-x*f*g+h*_*g,I=T*_*d-m*y*d-T*f*b+c*y*b+m*f*g-c*_*g,D=m*S*d-T*x*d+T*h*b-c*S*b-m*h*g+c*x*g,O=T*x*f-m*S*f-T*h*_+c*S*_+m*h*y-c*x*y,L=t*F+n*I+s*D+o*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=F*G,e[1]=(S*_*o-x*y*o-S*s*b+n*y*b+x*s*g-n*_*g)*G,e[2]=(h*y*o-S*f*o+S*s*d-n*y*d-h*s*g+n*f*g)*G,e[3]=(x*f*o-h*_*o-x*s*d+n*_*d+h*s*b-n*f*b)*G,e[4]=I*G,e[5]=(m*y*o-T*_*o+T*s*b-t*y*b-m*s*g+t*_*g)*G,e[6]=(T*f*o-c*y*o-T*s*d+t*y*d+c*s*g-t*f*g)*G,e[7]=(c*_*o-m*f*o+m*s*d-t*_*d-c*s*b+t*f*b)*G,e[8]=D*G,e[9]=(T*x*o-m*S*o-T*n*b+t*S*b+m*n*g-t*x*g)*G,e[10]=(c*S*o-T*h*o+T*n*d-t*S*d-c*n*g+t*h*g)*G,e[11]=(m*h*o-c*x*o-m*n*d+t*x*d+c*n*b-t*h*b)*G,e[12]=O*G,e[13]=(m*S*s-T*x*s+T*n*_-t*S*_-m*n*y+t*x*y)*G,e[14]=(T*h*s-c*S*s-T*n*f+t*S*f+c*n*y-t*h*y)*G,e[15]=(c*x*s-m*h*s+m*n*f-t*x*f-c*n*_+t*h*_)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,c=e.x,h=e.y,f=e.z,d=o*c,m=o*h;return this.set(d*c+n,d*h-s*f,d*f+s*h,0,d*h+s*f,m*h+n,m*f-s*c,0,d*f-s*h,m*f+s*c,o*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,c){return this.set(1,n,o,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,c=t._y,h=t._z,f=t._w,d=o+o,m=c+c,x=h+h,_=o*d,b=o*m,T=o*x,S=c*m,y=c*x,g=h*x,F=f*d,I=f*m,D=f*x,O=n.x,L=n.y,G=n.z;return s[0]=(1-(S+g))*O,s[1]=(b+D)*O,s[2]=(T-I)*O,s[3]=0,s[4]=(b-D)*L,s[5]=(1-(_+g))*L,s[6]=(y+F)*L,s[7]=0,s[8]=(T+I)*G,s[9]=(y-F)*G,s[10]=(1-(_+S))*G,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=Cr.set(s[0],s[1],s[2]).length(),c=Cr.set(s[4],s[5],s[6]).length(),h=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let d=1/o,m=1/c,x=1/h;return Xn.elements[0]*=d,Xn.elements[1]*=d,Xn.elements[2]*=d,Xn.elements[4]*=m,Xn.elements[5]*=m,Xn.elements[6]*=m,Xn.elements[8]*=x,Xn.elements[9]*=x,Xn.elements[10]*=x,t.setFromRotationMatrix(Xn),n.x=o,n.y=c,n.z=h,this}makePerspective(e,t,n,s,o,c,h=qn,f=!1){let d=this.elements,m=2*o/(t-e),x=2*o/(n-s),_=(t+e)/(t-e),b=(n+s)/(n-s),T,S;if(f)T=o/(c-o),S=c*o/(c-o);else if(h===qn)T=-(c+o)/(c-o),S=-2*c*o/(c-o);else if(h===_s)T=-c/(c-o),S=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=m,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=x,d[9]=b,d[13]=0,d[2]=0,d[6]=0,d[10]=T,d[14]=S,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,s,o,c,h=qn,f=!1){let d=this.elements,m=2/(t-e),x=2/(n-s),_=-(t+e)/(t-e),b=-(n+s)/(n-s),T,S;if(f)T=1/(c-o),S=c/(c-o);else if(h===qn)T=-2/(c-o),S=-(c+o)/(c-o);else if(h===_s)T=-1/(c-o),S=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=m,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=x,d[9]=0,d[13]=b,d[2]=0,d[6]=0,d[10]=T,d[14]=S,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new W,Xn=new wt,Wx=new W(0,0,0),Xx=new W(1,1,1),Ri=new W,wa=new W,Tn=new W,uu=new wt,du=new hn,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],c=s[4],h=s[8],f=s[1],d=s[5],m=s[9],x=s[2],_=s[6],b=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,b),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(f,d)):(this._y=Math.atan2(-x,o),this._z=0);break;case"ZXY":this._x=Math.asin(dt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-x,b),this._z=Math.atan2(-c,d)):(this._y=0,this._z=Math.atan2(f,o));break;case"ZYX":this._y=Math.asin(-dt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(_,b),this._z=Math.atan2(f,o)):(this._x=0,this._z=Math.atan2(-c,d));break;case"YZX":this._z=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-x,o)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-m,b),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$x=0,fu=new W,Rr=new hn,gi=new wt,Ea=new W,ls=new W,qx=new W,Yx=new hn,pu=new W(1,0,0),mu=new W(0,1,0),gu=new W(0,0,1),xu={type:"added"},jx={type:"removed"},Pr={type:"childadded",child:null},Ql={type:"childremoved",child:null},Vt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Nn,n=new hn,s=new W(1,1,1);function o(){n.setFromEuler(t,!1)}function c(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new ot}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return fu.copy(e).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(ls,Ea,this.up):gi.lookAt(Ea,ls,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(gi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jx),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Yx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let f=h.shapes;if(Array.isArray(f))for(let d=0,m=f.length;d<m;d++){let x=f[d];o(e.shapes,x)}else o(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let f=0,d=this.material.length;f<d;f++)h.push(o(e.materials,this.material[f]));s.material=h}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let f=this.animations[h];s.animations.push(o(e.animations,f))}}if(t){let h=c(e.geometries),f=c(e.materials),d=c(e.textures),m=c(e.images),x=c(e.shapes),_=c(e.skeletons),b=c(e.animations),T=c(e.nodes);h.length>0&&(n.geometries=h),f.length>0&&(n.materials=f),d.length>0&&(n.textures=d),m.length>0&&(n.images=m),x.length>0&&(n.shapes=x),_.length>0&&(n.skeletons=_),b.length>0&&(n.animations=b),T.length>0&&(n.nodes=T)}return n.object=s,n;function c(h){let f=[];for(let d in h){let m=h[d];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new W(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new W,xi=new W,ec=new W,_i=new W,Ir=new W,Dr=new W,_u=new W,tc=new W,nc=new W,ic=new W,rc=new Mt,sc=new Mt,ac=new Mt,Di=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){$n.subVectors(s,t),xi.subVectors(n,t),ec.subVectors(e,t);let c=$n.dot($n),h=$n.dot(xi),f=$n.dot(ec),d=xi.dot(xi),m=xi.dot(ec),x=c*d-h*h;if(x===0)return o.set(0,0,0),null;let _=1/x,b=(d*f-h*m)*_,T=(c*m-h*f)*_;return o.set(1-b-T,T,b)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,o,c,h,f){return this.getBarycoord(e,t,n,s,_i)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(o,_i.x),f.addScaledVector(c,_i.y),f.addScaledVector(h,_i.z),f)}static getInterpolatedAttribute(e,t,n,s,o,c){return rc.setScalar(0),sc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),ac.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(rc,o.x),c.addScaledVector(sc,o.y),c.addScaledVector(ac,o.z),c}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),xi.subVectors(e,t),$n.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,c,h;Ir.subVectors(s,n),Dr.subVectors(o,n),tc.subVectors(e,n);let f=Ir.dot(tc),d=Dr.dot(tc);if(f<=0&&d<=0)return t.copy(n);nc.subVectors(e,s);let m=Ir.dot(nc),x=Dr.dot(nc);if(m>=0&&x<=m)return t.copy(s);let _=f*x-m*d;if(_<=0&&f>=0&&m<=0)return c=f/(f-m),t.copy(n).addScaledVector(Ir,c);ic.subVectors(e,o);let b=Ir.dot(ic),T=Dr.dot(ic);if(T>=0&&b<=T)return t.copy(o);let S=b*d-f*T;if(S<=0&&d>=0&&T<=0)return h=d/(d-T),t.copy(n).addScaledVector(Dr,h);let y=m*T-b*x;if(y<=0&&x-m>=0&&b-T>=0)return _u.subVectors(o,s),h=(x-m)/(x-m+(b-T)),t.copy(s).addScaledVector(_u,h);let g=1/(y+S+_);return c=S*g,h=_*g,t.copy(n).addScaledVector(Ir,c).addScaledVector(Dr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Vc(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,c=2*n-o;this.r=oc(c,o,e+1/3),this.g=oc(c,o,e),this.b=oc(c,o,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function n(o){o!==void 0&&parseFloat(o)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,c=s[1],h=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(o,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return yt.workingToColorSpace(cn.copy(this),e),Math.round(dt(cn.r*255,0,255))*65536+Math.round(dt(cn.g*255,0,255))*256+Math.round(dt(cn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,o=cn.b,c=Math.max(n,s,o),h=Math.min(n,s,o),f,d,m=(h+c)/2;if(h===c)f=0,d=0;else{let x=c-h;switch(d=m<=.5?x/(c+h):x/(2-c-h),c){case n:f=(s-o)/x+(s<o?6:0);break;case s:f=(o-n)/x+2;break;case o:f=(n-s)/x+4;break}f/=6}return e.h=f,e.s=d,e.l=m,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Cn){yt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Ta);let n=ms(Pi.h,Ta.h,t),s=ms(Pi.s,Ta.s,t),o=ms(Pi.l,Ta.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ke;Ke.NAMES=Sd;var Zx=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=sr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Ga,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}if(t){let o=s(e.textures),c=s(e.images);o.length>0&&(n.textures=o),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new W,Aa=new je,Jx=0,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Or(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Or(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Or(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Or(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array),o=mn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}};var bs=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ss=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kx=0,Ln=new wt,lc=new Vt,Fr=new W,An=new si,cs=new si,Qt=new W,un=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bc(e)?Ss:bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ot().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let c=e[s];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];An.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let o=0,c=t.length;o<c;o++){let h=t[o];cs.setFromBufferAttribute(h),this.morphTargetsRelative?(Qt.addVectors(An.min,cs.min),An.expandByPoint(Qt),Qt.addVectors(An.max,cs.max),An.expandByPoint(Qt)):(An.expandByPoint(cs.min),An.expandByPoint(cs.max))}An.getCenter(n);let s=0;for(let o=0,c=e.count;o<c;o++)Qt.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let o=0,c=t.length;o<c;o++){let h=t[o],f=this.morphTargetsRelative;for(let d=0,m=h.count;d<m;d++)Qt.fromBufferAttribute(h,d),f&&(Fr.fromBufferAttribute(e,d),Qt.add(Fr)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),h=[],f=[];for(let k=0;k<n.count;k++)h[k]=new W,f[k]=new W;let d=new W,m=new W,x=new W,_=new je,b=new je,T=new je,S=new W,y=new W;function g(k,P,C){d.fromBufferAttribute(n,k),m.fromBufferAttribute(n,P),x.fromBufferAttribute(n,C),_.fromBufferAttribute(o,k),b.fromBufferAttribute(o,P),T.fromBufferAttribute(o,C),m.sub(d),x.sub(d),b.sub(_),T.sub(_);let B=1/(b.x*T.y-T.x*b.y);isFinite(B)&&(S.copy(m).multiplyScalar(T.y).addScaledVector(x,-b.y).multiplyScalar(B),y.copy(x).multiplyScalar(b.x).addScaledVector(m,-T.x).multiplyScalar(B),h[k].add(S),h[P].add(S),h[C].add(S),f[k].add(y),f[P].add(y),f[C].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let k=0,P=F.length;k<P;++k){let C=F[k],B=C.start,Y=C.count;for(let K=B,te=B+Y;K<te;K+=3)g(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let I=new W,D=new W,O=new W,L=new W;function G(k){O.fromBufferAttribute(s,k),L.copy(O);let P=h[k];I.copy(P),I.sub(O.multiplyScalar(O.dot(P))).normalize(),D.crossVectors(L,P);let B=D.dot(f[k])<0?-1:1;c.setXYZW(k,I.x,I.y,I.z,B)}for(let k=0,P=F.length;k<P;++k){let C=F[k],B=C.start,Y=C.count;for(let K=B,te=B+Y;K<te;K+=3)G(e.getX(K+0)),G(e.getX(K+1)),G(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,b=n.count;_<b;_++)n.setXYZ(_,0,0,0);let s=new W,o=new W,c=new W,h=new W,f=new W,d=new W,m=new W,x=new W;if(e)for(let _=0,b=e.count;_<b;_+=3){let T=e.getX(_+0),S=e.getX(_+1),y=e.getX(_+2);s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,S),c.fromBufferAttribute(t,y),m.subVectors(c,o),x.subVectors(s,o),m.cross(x),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),h.add(m),f.add(m),d.add(m),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(S,f.x,f.y,f.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let _=0,b=t.count;_<b;_+=3)s.fromBufferAttribute(t,_+0),o.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),m.subVectors(c,o),x.subVectors(s,o),m.cross(x),n.setXYZ(_+0,m.x,m.y,m.z),n.setXYZ(_+1,m.x,m.y,m.z),n.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(h,f){let d=h.array,m=h.itemSize,x=h.normalized,_=new d.constructor(f.length*m),b=0,T=0;for(let S=0,y=f.length;S<y;S++){h.isInterleavedBufferAttribute?b=f[S]*h.data.stride+h.offset:b=f[S]*m;for(let g=0;g<m;g++)_[T++]=d[b++]}return new en(_,m,x)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let h in s){let f=s[h],d=e(f,n);t.setAttribute(h,d)}let o=this.morphAttributes;for(let h in o){let f=[],d=o[h];for(let m=0,x=d.length;m<x;m++){let _=d[m],b=e(_,n);f.push(b)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let h=0,f=c.length;h<f;h++){let d=c[h];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let d in f)f[d]!==void 0&&(e[d]=f[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let d=n[f];e.data.attributes[f]=d.toJSON(e.data)}let s={},o=!1;for(let f in this.morphAttributes){let d=this.morphAttributes[f],m=[];for(let x=0,_=d.length;x<_;x++){let b=d[x];m.push(b.toJSON(e.data))}m.length>0&&(s[f]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let d in s){let m=s[d];this.setAttribute(d,m.clone(t))}let o=e.morphAttributes;for(let d in o){let m=[],x=o[d];for(let _=0,b=x.length;_<b;_++)m.push(x[_].clone(t));this.morphAttributes[d]=m}this.morphTargetsRelative=e.morphTargetsRelative;let c=e.groups;for(let d=0,m=c.length;d<m;d++){let x=c[d];this.addGroup(x.start,x.count,x.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new wt,nr=new Li,Ca=new Si,yu=new W,Ra=new W,Pa=new W,Ia=new W,cc=new W,Da=new W,bu=new W,Fa=new W,tn=class extends Vt{constructor(e=new un,t=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,c=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let h=this.morphTargetInfluences;if(o&&h){Da.set(0,0,0);for(let f=0,d=o.length;f<d;f++){let m=h[f],x=o[f];m!==0&&(cc.fromBufferAttribute(x,e),c?Da.addScaledVector(cc,m):Da.addScaledVector(cc.sub(t),m))}t.add(Da)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(o),nr.copy(e.ray).recast(e.near),!(Ca.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ca,yu)===null||nr.origin.distanceToSquared(yu)>(e.far-e.near)**2))&&(vu.copy(o).invert(),nr.copy(e.ray).applyMatrix4(vu),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,o=this.geometry,c=this.material,h=o.index,f=o.attributes.position,d=o.attributes.uv,m=o.attributes.uv1,x=o.attributes.normal,_=o.groups,b=o.drawRange;if(h!==null)if(Array.isArray(c))for(let T=0,S=_.length;T<S;T++){let y=_[T],g=c[y.materialIndex],F=Math.max(y.start,b.start),I=Math.min(h.count,Math.min(y.start+y.count,b.start+b.count));for(let D=F,O=I;D<O;D+=3){let L=h.getX(D),G=h.getX(D+1),k=h.getX(D+2);s=La(this,g,e,n,d,m,x,L,G,k),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let T=Math.max(0,b.start),S=Math.min(h.count,b.start+b.count);for(let y=T,g=S;y<g;y+=3){let F=h.getX(y),I=h.getX(y+1),D=h.getX(y+2);s=La(this,c,e,n,d,m,x,F,I,D),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(c))for(let T=0,S=_.length;T<S;T++){let y=_[T],g=c[y.materialIndex],F=Math.max(y.start,b.start),I=Math.min(f.count,Math.min(y.start+y.count,b.start+b.count));for(let D=F,O=I;D<O;D+=3){let L=D,G=D+1,k=D+2;s=La(this,g,e,n,d,m,x,L,G,k),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let T=Math.max(0,b.start),S=Math.min(f.count,b.start+b.count);for(let y=T,g=S;y<g;y+=3){let F=y,I=y+1,D=y+2;s=La(this,c,e,n,d,m,x,F,I,D),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Qx(i,e,t,n,s,o,c,h){let f;if(e.side===gn?f=n.intersectTriangle(c,o,s,!0,h):f=n.intersectTriangle(s,o,c,e.side===yi,h),f===null)return null;Fa.copy(h),Fa.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Fa);return d<t.near||d>t.far?null:{distance:d,point:Fa.clone(),object:i}}function La(i,e,t,n,s,o,c,h,f,d){i.getVertexPosition(h,Ra),i.getVertexPosition(f,Pa),i.getVertexPosition(d,Ia);let m=Qx(i,e,t,n,Ra,Pa,Ia,bu);if(m){let x=new W;Di.getBarycoord(bu,Ra,Pa,Ia,x),s&&(m.uv=Di.getInterpolatedAttribute(s,h,f,d,x,new je)),o&&(m.uv1=Di.getInterpolatedAttribute(o,h,f,d,x,new je)),c&&(m.normal=Di.getInterpolatedAttribute(c,h,f,d,x,new W),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let _={a:h,b:f,c:d,normal:new W,materialIndex:0};Di.getNormal(Ra,Pa,Ia,_.normal),m.face=_,m.barycoord=x}return m}var Ui=class i extends un{constructor(e=1,t=1,n=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:c};let h=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);let f=[],d=[],m=[],x=[],_=0,b=0;T("z","y","x",-1,-1,n,t,e,c,o,0),T("z","y","x",1,-1,n,t,-e,c,o,1),T("x","z","y",1,1,e,n,t,s,c,2),T("x","z","y",1,-1,e,n,-t,s,c,3),T("x","y","z",1,-1,e,t,n,s,o,4),T("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(f),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(x,2));function T(S,y,g,F,I,D,O,L,G,k,P){let C=D/G,B=O/k,Y=D/2,K=O/2,te=L/2,re=G+1,V=k+1,le=0,Q=0,Se=new W;for(let $=0;$<V;$++){let Xe=$*B-K;for(let lt=0;lt<re;lt++){let bt=lt*C-Y;Se[S]=bt*F,Se[y]=Xe*I,Se[g]=te,d.push(Se.x,Se.y,Se.z),Se[S]=0,Se[y]=0,Se[g]=L>0?1:-1,m.push(Se.x,Se.y,Se.z),x.push(lt/G),x.push(1-$/k),le+=1}}for(let $=0;$<k;$++)for(let Xe=0;Xe<G;Xe++){let lt=_+Xe+re*$,bt=_+Xe+re*($+1),Et=_+(Xe+1)+re*($+1),vt=_+(Xe+1)+re*$;f.push(lt,bt,vt),f.push(bt,Et,vt),Q+=6}h.addGroup(b,Q,P),b+=Q,_+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=gr(i[t]);for(let s in n)e[s]=n[s]}return e}function e_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Md={clone:gr,merge:dn},t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=e_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ms=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new W,Su=new je,Mu=new je,Xt=class extends Ms{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Su,Mu),t.subVectors(Mu,Su)}setViewOffset(e,t,n,s,o,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let f=c.fullWidth,d=c.fullHeight;o+=c.offsetX*s/f,t-=c.offsetY*n/d,s*=c.width/f,n*=c.height/d}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lr=-90,Ur=1,ja=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Lr,Ur,e,t);s.layers=this.layers,this.add(s);let o=new Xt(Lr,Ur,e,t);o.layers=this.layers,this.add(o);let c=new Xt(Lr,Ur,e,t);c.layers=this.layers,this.add(c);let h=new Xt(Lr,Ur,e,t);h.layers=this.layers,this.add(h);let f=new Xt(Lr,Ur,e,t);f.layers=this.layers,this.add(f);let d=new Xt(Lr,Ur,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,c,h,f]=t;for(let d of t)this.remove(d);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,c,h,f,d,m]=this.children,x=e.getRenderTarget(),_=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,c),e.setRenderTarget(n,2,s),e.render(t,h),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,d),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,m),e.setRenderTarget(x,_,b),e.xr.enabled=T,n.texture.needsPMREMUpdate=!0}},ws=class extends bn{constructor(e=[],t=pr,n,s,o,c,h,f,d,m){super(e,t,n,s,o,c,h,f,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),o=new On({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ci});o.uniforms.tEquirect.value=t;let c=new tn(s,o),h=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Rn),new ja(1,10,this).update(e,c),t.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,n,s);e.setRenderTarget(o)}},Yn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},i_={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,c=null,h=this._targetRay,f=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){c=!0;for(let S of e.hand.values()){let y=t.getJointPose(S,n),g=this._getHandJoint(d,S);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let m=d.joints["index-finger-tip"],x=d.joints["thumb-tip"],_=m.position.distanceTo(x.position),b=.02,T=.005;d.inputState.pinching&&_>b+T?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=b-T&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1));h!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(i_)))}return h!==null&&(h.visible=s!==null),f!==null&&(f.visible=o!==null),d!==null&&(d.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Es=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var lr=class extends bn{constructor(e=null,t=1,n=1,s,o,c,h,f,d=yn,m=yn,x,_){super(null,c,h,f,d,m,s,o,x,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new wt,wu=new wt,Ua=[],Eu=new si,r_=new wt,hs=new tn,us=new Si,$r=class extends tn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,r_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Eu.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),us.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,c=e*o+1;for(let h=0;h<n.length;h++)n[h]=s[c+h]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),e.ray.intersectsSphere(us)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Nr),wu.multiplyMatrices(n,Nr),hs.matrixWorld=wu,hs.raycast(e,Ua);for(let c=0,h=Ua.length;c<h;c++){let f=Ua[c];f.instanceId=o,f.object=this,t.push(f)}Ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Po,Jn));let o=this.morphTexture.source.data.data,c=0;for(let d=0;d<n.length;d++)c+=n[d];let h=this.geometry.morphTargetsRelative?1:1-c,f=s*e;o[f]=h,o.set(n,f+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hc=new W,s_=new W,a_=new ot,vn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hc.subVectors(n,t).cross(s_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a_.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new Si,o_=new je(.5,.5),Na=new W,qr=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,o=new vn,c=new vn){this.planes=[e,t,n,s,o,c]}set(e,t,n,s,o,c){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(s),h[4].copy(o),h[5].copy(c),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,o=e.elements,c=o[0],h=o[1],f=o[2],d=o[3],m=o[4],x=o[5],_=o[6],b=o[7],T=o[8],S=o[9],y=o[10],g=o[11],F=o[12],I=o[13],D=o[14],O=o[15];if(s[0].setComponents(d-c,b-m,g-T,O-F).normalize(),s[1].setComponents(d+c,b+m,g+T,O+F).normalize(),s[2].setComponents(d+h,b+x,g+S,O+I).normalize(),s[3].setComponents(d-h,b-x,g-S,O-I).normalize(),n)s[4].setComponents(f,_,y,D).normalize(),s[5].setComponents(d-f,b-_,g-y,O-D).normalize();else if(s[4].setComponents(d-f,b-_,g-y,O-D).normalize(),t===qn)s[5].setComponents(d+f,b+_,g+y,O+D).normalize();else if(t===_s)s[5].setComponents(f,_,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=o_.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cs=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new W,Ka=new W,Tu=new wt,ds=new Li,Oa=new Si,uc=new W,Au=new W,Qa=class extends Vt{constructor(e=new un,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Ja.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Ka);e.setAttribute("lineDistance",new Ht(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=o,e.ray.intersectsSphere(Oa)===!1)return;Tu.copy(s).invert(),ds.copy(e.ray).applyMatrix4(Tu);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,d=this.isLineSegments?2:1,m=n.index,_=n.attributes.position;if(m!==null){let b=Math.max(0,c.start),T=Math.min(m.count,c.start+c.count);for(let S=b,y=T-1;S<y;S+=d){let g=m.getX(S),F=m.getX(S+1),I=ka(this,e,ds,f,g,F,S);I&&t.push(I)}if(this.isLineLoop){let S=m.getX(T-1),y=m.getX(b),g=ka(this,e,ds,f,S,y,T-1);g&&t.push(g)}}else{let b=Math.max(0,c.start),T=Math.min(_.count,c.start+c.count);for(let S=b,y=T-1;S<y;S+=d){let g=ka(this,e,ds,f,S,S+1,S);g&&t.push(g)}if(this.isLineLoop){let S=ka(this,e,ds,f,T-1,b,T-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function ka(i,e,t,n,s,o,c){let h=i.geometry.attributes.position;if(Ja.fromBufferAttribute(h,s),Ka.fromBufferAttribute(h,o),t.distanceSqToSegment(Ja,Ka,uc,Au)>n)return;uc.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(uc);if(!(d<e.near||d>e.far))return{distance:d,point:Au.clone().applyMatrix4(i.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:i}}var Rs=class extends bn{constructor(e,t,n=Wi,s,o,c,h=yn,f=yn,d,m=Br,x=1){if(m!==Br&&m!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:e,height:t,depth:x};super(_,s,o,c,h,f,m,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ps=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Is=class i extends un{constructor(e=1,t=1,n=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:o},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));let c=[],h=[],f=[],d=[],m=t/2,x=Math.PI/2*e,_=t,b=2*x+_,T=n*2+o,S=s+1,y=new W,g=new W;for(let F=0;F<=T;F++){let I=0,D=0,O=0,L=0;if(F<=n){let P=F/n,C=P*Math.PI/2;D=-m-e*Math.cos(C),O=e*Math.sin(C),L=-e*Math.cos(C),I=P*x}else if(F<=n+o){let P=(F-n)/o;D=-m+P*t,O=e,L=0,I=x+P*_}else{let P=(F-n-o)/n,C=P*Math.PI/2;D=m+e*Math.sin(C),O=e*Math.cos(C),L=e*Math.sin(C),I=x+_+P*x}let G=Math.max(0,Math.min(1,I/b)),k=0;F===0?k=.5/s:F===T&&(k=-.5/s);for(let P=0;P<=s;P++){let C=P/s,B=C*Math.PI*2,Y=Math.sin(B),K=Math.cos(B);g.x=-O*K,g.y=D,g.z=O*Y,h.push(g.x,g.y,g.z),y.set(-O*K,L,O*Y),y.normalize(),f.push(y.x,y.y,y.z),d.push(C+k,G)}if(F>0){let P=(F-1)*S;for(let C=0;C<s;C++){let B=P+C,Y=P+C+1,K=F*S+C,te=F*S+C+1;c.push(B,Y,K),c.push(Y,te,K)}}}this.setIndex(c),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var cr=class i extends un{constructor(e=1,t=1,n=1,s=32,o=1,c=!1,h=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:h,thetaLength:f};let d=this;s=Math.floor(s),o=Math.floor(o);let m=[],x=[],_=[],b=[],T=0,S=[],y=n/2,g=0;F(),c===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(m),this.setAttribute("position",new Ht(x,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(b,2));function F(){let D=new W,O=new W,L=0,G=(t-e)/n;for(let k=0;k<=o;k++){let P=[],C=k/o,B=C*(t-e)+e;for(let Y=0;Y<=s;Y++){let K=Y/s,te=K*f+h,re=Math.sin(te),V=Math.cos(te);O.x=B*re,O.y=-C*n+y,O.z=B*V,x.push(O.x,O.y,O.z),D.set(re,G,V).normalize(),_.push(D.x,D.y,D.z),b.push(K,1-C),P.push(T++)}S.push(P)}for(let k=0;k<s;k++)for(let P=0;P<o;P++){let C=S[P][k],B=S[P+1][k],Y=S[P+1][k+1],K=S[P][k+1];(e>0||P!==0)&&(m.push(C,B,K),L+=3),(t>0||P!==o-1)&&(m.push(B,Y,K),L+=3)}d.addGroup(g,L,0),g+=L}function I(D){let O=T,L=new je,G=new W,k=0,P=D===!0?e:t,C=D===!0?1:-1;for(let Y=1;Y<=s;Y++)x.push(0,y*C,0),_.push(0,C,0),b.push(.5,.5),T++;let B=T;for(let Y=0;Y<=s;Y++){let te=Y/s*f+h,re=Math.cos(te),V=Math.sin(te);G.x=P*V,G.y=y*C,G.z=P*re,x.push(G.x,G.y,G.z),_.push(0,C,0),L.x=re*.5+.5,L.y=V*.5*C+.5,b.push(L.x,L.y),T++}for(let Y=0;Y<s;Y++){let K=O+Y,te=B+Y;D===!0?m.push(te,te+1,K):m.push(te+1,te,K),k+=3}d.addGroup(g,k,D===!0?1:2),g+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class i extends cr{constructor(e=1,t=1,n=32,s=1,o=!1,c=0,h=Math.PI*2){super(0,e,t,n,s,o,c,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:h}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hr=class i extends un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,c=t/2,h=Math.floor(n),f=Math.floor(s),d=h+1,m=f+1,x=e/h,_=t/f,b=[],T=[],S=[],y=[];for(let g=0;g<m;g++){let F=g*_-c;for(let I=0;I<d;I++){let D=I*x-o;T.push(D,-F,0),S.push(0,0,1),y.push(I/h),y.push(1-g/f)}}for(let g=0;g<f;g++)for(let F=0;F<h;F++){let I=F+d*g,D=F+d*(g+1),O=F+1+d*(g+1),L=F+1+d*g;b.push(I,D,L),b.push(D,O,L)}this.setIndex(b),this.setAttribute("position",new Ht(T,3)),this.setAttribute("normal",new Ht(S,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ni=class i extends un{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,c=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:c,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(c+h,Math.PI),d=0,m=[],x=new W,_=new W,b=[],T=[],S=[],y=[];for(let g=0;g<=n;g++){let F=[],I=g/n,D=0;g===0&&c===0?D=.5/t:g===n&&f===Math.PI&&(D=-.5/t);for(let O=0;O<=t;O++){let L=O/t;x.x=-e*Math.cos(s+L*o)*Math.sin(c+I*h),x.y=e*Math.cos(c+I*h),x.z=e*Math.sin(s+L*o)*Math.sin(c+I*h),T.push(x.x,x.y,x.z),_.copy(x).normalize(),S.push(_.x,_.y,_.z),y.push(L+D,1-I),F.push(d++)}m.push(F)}for(let g=0;g<n;g++)for(let F=0;F<t;F++){let I=m[g][F+1],D=m[g][F],O=m[g+1][F],L=m[g+1][F+1];(g!==0||c>0)&&b.push(I,D,L),(g!==n-1||f<Math.PI)&&b.push(D,O,L)}this.setIndex(b),this.setAttribute("position",new Ht(T,3)),this.setAttribute("normal",new Ht(S,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var to=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oi=class extends to{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ds=class extends ai{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var no=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function l_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ur=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];e:{t:{let c;n:{i:if(!(e<s)){for(let h=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=s,s=t[++n],e<s)break t}c=t.length;break n}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let f=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=o,o=t[--n-1],e>=o)break t}c=n,n=0;break n}break e}for(;n<c;){let h=n+c>>>1;e<t[h]?c=h:n=h+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let c=0;c!==s;++c)t[c]=n[o+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ro=class extends ur{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,c=e+1,h=s[o],f=s[c];if(h===void 0)switch(this.getSettings_().endingStart){case gc:o=e,h=2*t-n;break;case xc:o=s.length-2,h=t+s[o]-s[o+1];break;default:o=e,h=n}if(f===void 0)switch(this.getSettings_().endingEnd){case gc:c=e,f=2*n-t;break;case xc:c=1,f=n+s[1]-s[0];break;default:c=e-1,f=t}let d=(n-t)*.5,m=this.valueSize;this._weightPrev=d/(t-h),this._weightNext=d/(f-n),this._offsetPrev=o*m,this._offsetNext=c*m}interpolate_(e,t,n,s){let o=this.resultBuffer,c=this.sampleValues,h=this.valueSize,f=e*h,d=f-h,m=this._offsetPrev,x=this._offsetNext,_=this._weightPrev,b=this._weightNext,T=(n-t)/(s-t),S=T*T,y=S*T,g=-_*y+2*_*S-_*T,F=(1+_)*y+(-1.5-2*_)*S+(-.5+_)*T+1,I=(-1-b)*y+(1.5+b)*S+.5*T,D=b*y-b*S;for(let O=0;O!==h;++O)o[O]=g*c[m+O]+F*c[d+O]+I*c[f+O]+D*c[x+O];return o}},so=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,c=this.sampleValues,h=this.valueSize,f=e*h,d=f-h,m=(n-t)/(s-t),x=1-m;for(let _=0;_!==h;++_)o[_]=c[d+_]*x+c[f+_]*m;return o}},ao=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,c=s-1;for(;o!==s&&n[o]<e;)++o;for(;c!==-1&&n[c]>t;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let h=this.getValueSize();this.times=n.slice(o,c),this.values=this.values.slice(o*h,c*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let h=0;h!==o;h++){let f=n[h];if(typeof f=="number"&&isNaN(f)){pt("KeyframeTrack: Time is not a valid number.",this,h,f),e=!1;break}if(c!==null&&c>f){pt("KeyframeTrack: Out of order keys.",this,h,f,c),e=!1;break}c=f}if(s!==void 0&&l_(s))for(let h=0,f=s.length;h!==f;++h){let d=s[h];if(isNaN(d)){pt("KeyframeTrack: Value is not a valid number.",this,h,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,o=e.length-1,c=1;for(let h=1;h<o;++h){let f=!1,d=e[h],m=e[h+1];if(d!==m&&(h!==1||d!==e[0]))if(s)f=!0;else{let x=h*n,_=x-n,b=x+n;for(let T=0;T!==n;++T){let S=t[x+T];if(S!==t[_+T]||S!==t[b+T]){f=!0;break}}}if(f){if(h!==c){e[c]=e[h];let x=h*n,_=c*n;for(let b=0;b!==n;++b)t[_+b]=t[x+b]}++c}}if(o>0){e[c]=e[o];for(let h=o*n,f=c*n,d=0;d!==n;++d)t[f+d]=t[h+d];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Xa;var ki=class extends Pn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=gs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="color";var lo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="number";var co=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,c=this.sampleValues,h=this.valueSize,f=(n-t)/(s-t),d=e*h;for(let m=d+h;d!==m;d+=4)hn.slerpFlat(o,0,c,d-h,c,d,f);return o}},Fs=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=gs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ho.prototype.ValueTypeName="vector";var uo=class{constructor(e,t,n){let s=this,o=!1,c=0,h=0,f,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){h++,o===!1&&s.onStart!==void 0&&s.onStart(m,c,h),o=!0},this.itemEnd=function(m){c++,s.onProgress!==void 0&&s.onProgress(m,c,h),c===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return f?f(m):m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,x){return d.push(m,x),this},this.removeHandler=function(m){let x=d.indexOf(m);return x!==-1&&d.splice(x,2),this},this.getHandler=function(m){for(let x=0,_=d.length;x<_;x+=2){let b=d[x],T=d[x+1];if(b.global&&(b.lastIndex=0),b.test(m))return T}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new uo,fo=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ls=class extends zi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dc=new wt,Cu=new W,Ru=new W,Us=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yc=class extends Us{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},dr=class extends zi{constructor(e,t,n=0,s=Math.PI/3,o=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=o,this.decay=c,this.map=null,this.shadow=new yc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pu=new wt,fs=new W,fc=new W,bc=class extends Us{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(fs),fc.copy(n.position),fc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fc),n.updateMatrixWorld(),s.makeTranslation(-fs.x,-fs.y,-fs.z),Pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu,n.coordinateSystem,n.reversedDepth)}},Ns=class extends zi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Os=class extends Ms{constructor(e=-1,t=1,n=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,c=n+e,h=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,c=o+d*this.view.width,h-=m*this.view.offsetY,f=h-m*this.view.height}this.projectionMatrix.makeOrthographic(o,c,h,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sc=class extends Us{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends zi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ks=class extends zi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var po=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wc="\\[\\]\\.:\\/",c_=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",h_="[^"+Wc.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",Xc),d_=/(WCOD+)?/.source.replace("WCOD",h_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),m_=new RegExp("^"+u_+d_+f_+p_+"$"),g_=["material","materials","bones","map"],Mc=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(e){let t=m_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);g_.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let c=0;c<o.length;c++){let h=o[c];if(h.name===t||h.uuid===t)return h;let f=n(h.children);if(f)return f}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===d){d=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let c=e[s];if(c===void 0){let d=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}f=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(f=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Mc;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var Iu=new wt,Bs=class{constructor(e,t,n=0,s=1/0){this.ray=new Li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(e,t=!0,n=[]){return wc(e,this,n,t),n.sort(Du),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)wc(e[s],this,n,t);return n.sort(Du),n}};function Du(i,e){return i.distance-e.distance}function wc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let c=0,h=o.length;c<h;c++)wc(o[c],e,t,!0)}}var Yr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fu=new W,za,pc,zs=class extends Vt{constructor(e=new W(0,0,1),t=new W(0,0,0),n=1,s=16776960,o=n*.2,c=o*.2){super(),this.type="ArrowHelper",za===void 0&&(za=new un,za.setAttribute("position",new Ht([0,0,0,0,1,0],3)),pc=new eo(.5,1,5,1),pc.translate(0,-.5,0)),this.position.copy(t),this.line=new Qa(za,new Cs({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new tn(pc,new Wr({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,o,c)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Fu.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Fu,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var Vs=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){it("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function $c(i,e,t,n){let s=x_(n);switch(t){case Uc:return i*e;case Po:return i*e/s.components*s.byteLength;case Io:return i*e/s.components*s.byteLength;case Do:return i*e*2/s.components*s.byteLength;case Fo:return i*e*2/s.components*s.byteLength;case Nc:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Lo:return i*e*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $s:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:case ko:return Math.max(i,16)*Math.max(e,8)/4;case Uo:case Oo:return Math.max(i,8)*Math.max(e,8)/2;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nl:case il:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x_(i){switch(i){case In:case Ic:return{byteLength:1,components:1};case jr:case Dc:case Mi:return{byteLength:2,components:1};case Co:case Ro:return{byteLength:2,components:4};case Wi:case Ao:case Jn:return{byteLength:4,components:1};case Fc:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function qd(){let i=null,e=!1,t=null,n=null;function s(o,c){t(o,c),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function v_(i){let e=new WeakMap;function t(h,f){let d=h.array,m=h.usage,x=d.byteLength,_=i.createBuffer();i.bindBuffer(f,_),i.bufferData(f,d,m),h.onUploadCallback();let b;if(d instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)b=i.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?b=i.HALF_FLOAT:b=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)b=i.SHORT;else if(d instanceof Uint32Array)b=i.UNSIGNED_INT;else if(d instanceof Int32Array)b=i.INT;else if(d instanceof Int8Array)b=i.BYTE;else if(d instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:b,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:x}}function n(h,f,d){let m=f.array,x=f.updateRanges;if(i.bindBuffer(d,h),x.length===0)i.bufferSubData(d,0,m);else{x.sort((b,T)=>b.start-T.start);let _=0;for(let b=1;b<x.length;b++){let T=x[_],S=x[b];S.start<=T.start+T.count+1?T.count=Math.max(T.count,S.start+S.count-T.start):(++_,x[_]=S)}x.length=_+1;for(let b=0,T=x.length;b<T;b++){let S=x[b];i.bufferSubData(d,S.start*m.BYTES_PER_ELEMENT,m,S.start,S.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=e.get(h);f&&(i.deleteBuffer(f.buffer),e.delete(h))}function c(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=e.get(h);if(d===void 0)e.set(h,t(h,f));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,h,f),d.version=h.version}}return{get:s,remove:o,update:c}}var y_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,R_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,G_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,W_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,X_=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",J_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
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
}`,lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,dv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,_v=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ry=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Uy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Oy=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,By=`#define NORMAL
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
}`,zy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vy=`#define PHONG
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
}`,Hy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Xy=`#define TOON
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
}`,$y=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Zy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:y_,alphahash_pars_fragment:b_,alphamap_fragment:S_,alphamap_pars_fragment:M_,alphatest_fragment:w_,alphatest_pars_fragment:E_,aomap_fragment:T_,aomap_pars_fragment:A_,batching_pars_vertex:C_,batching_vertex:R_,begin_vertex:P_,beginnormal_vertex:I_,bsdfs:D_,iridescence_fragment:F_,bumpmap_pars_fragment:L_,clipping_planes_fragment:U_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:O_,clipping_planes_vertex:k_,color_fragment:B_,color_pars_fragment:z_,color_pars_vertex:V_,color_vertex:H_,common:G_,cube_uv_reflection_fragment:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:$_,displacementmap_vertex:q_,emissivemap_fragment:Y_,emissivemap_pars_fragment:j_,colorspace_fragment:Z_,colorspace_pars_fragment:J_,envmap_fragment:K_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:dv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:rv,fog_fragment:sv,fog_pars_fragment:av,gradientmap_pars_fragment:ov,lightmap_pars_fragment:lv,lights_lambert_fragment:cv,lights_lambert_pars_fragment:hv,lights_pars_begin:uv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:xv,lights_physical_pars_fragment:_v,lights_fragment_begin:vv,lights_fragment_maps:yv,lights_fragment_end:bv,logdepthbuf_fragment:Sv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Ev,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Cv,map_particle_pars_fragment:Rv,metalnessmap_fragment:Pv,metalnessmap_pars_fragment:Iv,morphinstance_vertex:Dv,morphcolor_vertex:Fv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Nv,normal_fragment_begin:Ov,normal_fragment_maps:kv,normal_pars_fragment:Bv,normal_pars_vertex:zv,normal_vertex:Vv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:$v,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:jv,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:Kv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:ry,skinbase_vertex:sy,skinning_pars_vertex:ay,skinning_vertex:oy,skinnormal_vertex:ly,specularmap_fragment:cy,specularmap_pars_fragment:hy,tonemapping_fragment:uy,tonemapping_pars_fragment:dy,transmission_fragment:fy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:xy,worldpos_vertex:_y,background_vert:vy,background_frag:yy,backgroundCube_vert:by,backgroundCube_frag:Sy,cube_vert:My,cube_frag:wy,depth_vert:Ey,depth_frag:Ty,distanceRGBA_vert:Ay,distanceRGBA_frag:Cy,equirect_vert:Ry,equirect_frag:Py,linedashed_vert:Iy,linedashed_frag:Dy,meshbasic_vert:Fy,meshbasic_frag:Ly,meshlambert_vert:Uy,meshlambert_frag:Ny,meshmatcap_vert:Oy,meshmatcap_frag:ky,meshnormal_vert:By,meshnormal_frag:zy,meshphong_vert:Vy,meshphong_frag:Hy,meshphysical_vert:Gy,meshphysical_frag:Wy,meshtoon_vert:Xy,meshtoon_frag:$y,points_vert:qy,points_frag:Yy,shadow_vert:jy,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Ky},Ie={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},hi={basic:{uniforms:dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:dn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:dn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:dn([Ie.points,Ie.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:dn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:dn([Ie.common,Ie.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:dn([Ie.sprite,Ie.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:dn([Ie.common,Ie.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:dn([Ie.lights,Ie.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};hi.physical={uniforms:dn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var hl={r:0,b:0,g:0},xr=new Nn,Qy=new wt;function eb(i,e,t,n,s,o,c){let h=new Ke(0),f=o===!0?0:1,d,m,x=null,_=0,b=null;function T(I){let D=I.isScene===!0?I.background:null;return D&&D.isTexture&&(D=(I.backgroundBlurriness>0?t:e).get(D)),D}function S(I){let D=!1,O=T(I);O===null?g(h,f):O&&O.isColor&&(g(O,1),D=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,c):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(I,D){let O=T(D);O&&(O.isCubeTexture||O.mapping===Hs)?(m===void 0&&(m=new tn(new Ui(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:gr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(L,G,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),xr.copy(D.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),m.material.uniforms.envMap.value=O,m.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(xr)),m.material.toneMapped=yt.getTransfer(O.colorSpace)!==Pt,(x!==O||_!==O.version||b!==i.toneMapping)&&(m.material.needsUpdate=!0,x=O,_=O.version,b=i.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null)):O&&O.isTexture&&(d===void 0&&(d=new tn(new hr(2,2),new On({name:"BackgroundMaterial",uniforms:gr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=O,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.toneMapped=yt.getTransfer(O.colorSpace)!==Pt,O.matrixAutoUpdate===!0&&O.updateMatrix(),d.material.uniforms.uvTransform.value.copy(O.matrix),(x!==O||_!==O.version||b!==i.toneMapping)&&(d.material.needsUpdate=!0,x=O,_=O.version,b=i.toneMapping),d.layers.enableAll(),I.unshift(d,d.geometry,d.material,0,0,null))}function g(I,D){I.getRGB(hl,Gc(i)),n.buffers.color.setClear(hl.r,hl.g,hl.b,D,c)}function F(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(I,D=1){h.set(I),f=D,g(h,f)},getClearAlpha:function(){return f},setClearAlpha:function(I){f=I,g(h,f)},render:S,addToRenderList:y,dispose:F}}function tb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=_(null),o=s,c=!1;function h(C,B,Y,K,te){let re=!1,V=x(K,Y,B);o!==V&&(o=V,d(o.object)),re=b(C,K,Y,te),re&&T(C,K,Y,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(re||c)&&(c=!1,D(C,B,Y,K),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function f(){return i.createVertexArray()}function d(C){return i.bindVertexArray(C)}function m(C){return i.deleteVertexArray(C)}function x(C,B,Y){let K=Y.wireframe===!0,te=n[C.id];te===void 0&&(te={},n[C.id]=te);let re=te[B.id];re===void 0&&(re={},te[B.id]=re);let V=re[K];return V===void 0&&(V=_(f()),re[K]=V),V}function _(C){let B=[],Y=[],K=[];for(let te=0;te<t;te++)B[te]=0,Y[te]=0,K[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:K,object:C,attributes:{},index:null}}function b(C,B,Y,K){let te=o.attributes,re=B.attributes,V=0,le=Y.getAttributes();for(let Q in le)if(le[Q].location>=0){let $=te[Q],Xe=re[Q];if(Xe===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Xe=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Xe=C.instanceColor)),$===void 0||$.attribute!==Xe||Xe&&$.data!==Xe.data)return!0;V++}return o.attributesNum!==V||o.index!==K}function T(C,B,Y,K){let te={},re=B.attributes,V=0,le=Y.getAttributes();for(let Q in le)if(le[Q].location>=0){let $=re[Q];$===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let Xe={};Xe.attribute=$,$&&$.data&&(Xe.data=$.data),te[Q]=Xe,V++}o.attributes=te,o.attributesNum=V,o.index=K}function S(){let C=o.newAttributes;for(let B=0,Y=C.length;B<Y;B++)C[B]=0}function y(C){g(C,0)}function g(C,B){let Y=o.newAttributes,K=o.enabledAttributes,te=o.attributeDivisors;Y[C]=1,K[C]===0&&(i.enableVertexAttribArray(C),K[C]=1),te[C]!==B&&(i.vertexAttribDivisor(C,B),te[C]=B)}function F(){let C=o.newAttributes,B=o.enabledAttributes;for(let Y=0,K=B.length;Y<K;Y++)B[Y]!==C[Y]&&(i.disableVertexAttribArray(Y),B[Y]=0)}function I(C,B,Y,K,te,re,V){V===!0?i.vertexAttribIPointer(C,B,Y,te,re):i.vertexAttribPointer(C,B,Y,K,te,re)}function D(C,B,Y,K){S();let te=K.attributes,re=Y.getAttributes(),V=B.defaultAttributeValues;for(let le in re){let Q=re[le];if(Q.location>=0){let Se=te[le];if(Se===void 0&&(le==="instanceMatrix"&&C.instanceMatrix&&(Se=C.instanceMatrix),le==="instanceColor"&&C.instanceColor&&(Se=C.instanceColor)),Se!==void 0){let $=Se.normalized,Xe=Se.itemSize,lt=e.get(Se);if(lt===void 0)continue;let bt=lt.buffer,Et=lt.type,vt=lt.bytesPerElement,ie=Et===i.INT||Et===i.UNSIGNED_INT||Se.gpuType===Ao;if(Se.isInterleavedBufferAttribute){let pe=Se.data,Ue=pe.stride,at=Se.offset;if(pe.isInstancedInterleavedBuffer){for(let $e=0;$e<Q.locationSize;$e++)g(Q.location+$e,pe.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let $e=0;$e<Q.locationSize;$e++)y(Q.location+$e);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let $e=0;$e<Q.locationSize;$e++)I(Q.location+$e,Xe/Q.locationSize,Et,$,Ue*vt,(at+Xe/Q.locationSize*$e)*vt,ie)}else{if(Se.isInstancedBufferAttribute){for(let pe=0;pe<Q.locationSize;pe++)g(Q.location+pe,Se.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let pe=0;pe<Q.locationSize;pe++)y(Q.location+pe);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let pe=0;pe<Q.locationSize;pe++)I(Q.location+pe,Xe/Q.locationSize,Et,$,Xe*vt,Xe/Q.locationSize*pe*vt,ie)}}else if(V!==void 0){let $=V[le];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(Q.location,$);break;case 3:i.vertexAttrib3fv(Q.location,$);break;case 4:i.vertexAttrib4fv(Q.location,$);break;default:i.vertexAttrib1fv(Q.location,$)}}}}F()}function O(){k();for(let C in n){let B=n[C];for(let Y in B){let K=B[Y];for(let te in K)m(K[te].object),delete K[te];delete B[Y]}delete n[C]}}function L(C){if(n[C.id]===void 0)return;let B=n[C.id];for(let Y in B){let K=B[Y];for(let te in K)m(K[te].object),delete K[te];delete B[Y]}delete n[C.id]}function G(C){for(let B in n){let Y=n[B];if(Y[C.id]===void 0)continue;let K=Y[C.id];for(let te in K)m(K[te].object),delete K[te];delete Y[C.id]}}function k(){P(),c=!0,o!==s&&(o=s,d(o.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:k,resetDefaultState:P,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:G,initAttributes:S,enableAttribute:y,disableUnusedAttributes:F}}function nb(i,e,t){let n;function s(d){n=d}function o(d,m){i.drawArrays(n,d,m),t.update(m,n,1)}function c(d,m,x){x!==0&&(i.drawArraysInstanced(n,d,m,x),t.update(m,n,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,m,0,x);let b=0;for(let T=0;T<x;T++)b+=m[T];t.update(b,n,1)}function f(d,m,x,_){if(x===0)return;let b=e.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<d.length;T++)c(d[T],m[T],_[T]);else{b.multiDrawArraysInstancedWEBGL(n,d,0,m,0,_,0,x);let T=0;for(let S=0;S<x;S++)T+=m[S]*_[S];t.update(T,n,1)}}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ib(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let G=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(G){return!(G!==Sn&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(G){let k=G===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(G!==In&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==Jn&&!k)}function f(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",m=f(d);m!==d&&(it("WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);let x=t.logarithmicDepthBuffer===!0,_=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),F=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=T>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:x,reversedDepthBuffer:_,maxTextures:b,maxVertexTextures:T,maxTextureSize:S,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:F,maxVaryings:I,maxFragmentUniforms:D,vertexTextures:O,maxSamples:L}}function rb(i){let e=this,t=null,n=0,s=!1,o=!1,c=new vn,h=new ot,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(x,_){let b=x.length!==0||_||n!==0||s;return s=_,n=x.length,b},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(x,_){t=m(x,_,0)},this.setState=function(x,_,b){let T=x.clippingPlanes,S=x.clipIntersection,y=x.clipShadows,g=i.get(x);if(!s||T===null||T.length===0||o&&!y)o?m(null):d();else{let F=o?0:n,I=F*4,D=g.clippingState||null;f.value=D,D=m(T,_,I,b);for(let O=0;O!==I;++O)D[O]=t[O];g.clippingState=D,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=F}};function d(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(x,_,b,T){let S=x!==null?x.length:0,y=null;if(S!==0){if(y=f.value,T!==!0||y===null){let g=b+S*4,F=_.matrixWorldInverse;h.getNormalMatrix(F),(y===null||y.length<g)&&(y=new Float32Array(g));for(let I=0,D=b;I!==S;++I,D+=4)c.copy(x[I]).applyMatrix4(F,h),c.normal.toArray(y,D),y[D+3]=c.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,y}}function sb(i){let e=new WeakMap;function t(c,h){return h===wo?c.mapping=pr:h===Eo&&(c.mapping=mr),c}function n(c){if(c&&c.isTexture){let h=c.mapping;if(h===wo||h===Eo)if(e.has(c)){let f=e.get(c).texture;return t(f,c.mapping)}else{let f=c.image;if(f&&f.height>0){let d=new Za(f.height);return d.fromEquirectangularTexture(i,c),e.set(c,d),c.addEventListener("dispose",s),t(d.texture,c.mapping)}else return null}}return c}function s(c){let h=c.target;h.removeEventListener("dispose",s);let f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var Xi=4,Ed=[.125,.215,.35,.446,.526,.582],vr=20,ab=256,Ys=new Os,Td=new Ke,qc=null,Yc=0,jc=0,Zc=!1,ob=new W,dl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){let{size:c=256,position:h=ob}=o;qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,s,f,h),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,Yc,jc),this._renderer.xr.enabled=Zc,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Mi,format:Sn,colorSpace:jn,depthBuffer:!1},s=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=lb(o)),this._blurMaterial=hb(o,e,t),this._ggxMaterial=cb(o,e,t)}return s}_compileMaterial(e){let t=new tn(new un,e);this._renderer.compile(t,Ys)}_sceneToCubeUV(e,t,n,s,o){let f=new Xt(90,1,t,n),d=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],x=this._renderer,_=x.autoClear,b=x.toneMapping;x.getClearColor(Td),x.toneMapping=Zn,x.autoClear=!1,x.state.buffers.depth.getReversed()&&(x.setRenderTarget(s),x.clearDepth(),x.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tn(new Ui,new Wr({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,y=S.material,g=!1,F=e.background;F?F.isColor&&(y.color.copy(F),e.background=null,g=!0):(y.color.copy(Td),g=!0);for(let I=0;I<6;I++){let D=I%3;D===0?(f.up.set(0,d[I],0),f.position.set(o.x,o.y,o.z),f.lookAt(o.x+m[I],o.y,o.z)):D===1?(f.up.set(0,0,d[I]),f.position.set(o.x,o.y,o.z),f.lookAt(o.x,o.y+m[I],o.z)):(f.up.set(0,d[I],0),f.position.set(o.x,o.y,o.z),f.lookAt(o.x,o.y,o.z+m[I]));let O=this._cubeSize;Qr(s,D*O,I>2?O:0,O,O),x.setRenderTarget(s),g&&x.render(S,f),x.render(e,f)}x.toneMapping=b,x.autoClear=_,e.background=F}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===pr||e.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cd());let o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let h=o.uniforms;h.envMap.value=e;let f=this._cubeSize;Qr(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(c,Ys)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,h=this._lodMeshes[n];h.material=c;let f=c.uniforms,d=n/(this._lodMeshes.length-1),m=t/(this._lodMeshes.length-1),x=Math.sqrt(d*d-m*m),_=.05+d*.95,b=x*_,{_lodMax:T}=this,S=this._sizeLods[n],y=3*S*(n>T-Xi?n-T+Xi:0),g=4*(this._cubeSize-S);f.envMap.value=e.texture,f.roughness.value=b,f.mipInt.value=T-t,Qr(o,y,g,3*S,2*S),s.setRenderTarget(o),s.render(h,Ys),f.envMap.value=o.texture,f.roughness.value=0,f.mipInt.value=T-n,Qr(e,y,g,3*S,2*S),s.setRenderTarget(e),s.render(h,Ys)}_blur(e,t,n,s,o){let c=this._pingPongRenderTarget;this._halfBlur(e,c,t,n,s,"latitudinal",o),this._halfBlur(c,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,c,h){let f=this._renderer,d=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&pt("blur direction must be either latitudinal or longitudinal!");let m=3,x=this._lodMeshes[s];x.material=d;let _=d.uniforms,b=this._sizeLods[n]-1,T=isFinite(o)?Math.PI/(2*b):2*Math.PI/(2*vr-1),S=o/T,y=isFinite(o)?1+Math.floor(m*S):vr;y>vr&&it(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${vr}`);let g=[],F=0;for(let G=0;G<vr;++G){let k=G/S,P=Math.exp(-k*k/2);g.push(P),G===0?F+=P:G<y&&(F+=2*P)}for(let G=0;G<g.length;G++)g[G]=g[G]/F;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=g,_.latitudinal.value=c==="latitudinal",h&&(_.poleAxis.value=h);let{_lodMax:I}=this;_.dTheta.value=T,_.mipInt.value=I-n;let D=this._sizeLods[s],O=3*D*(s>I-Xi?s-I+Xi:0),L=4*(this._cubeSize-D);Qr(t,O,L,3*D,2*D),f.setRenderTarget(t),f.render(x,Ys)}};function lb(i){let e=[],t=[],n=[],s=i,o=i-Xi+1+Ed.length;for(let c=0;c<o;c++){let h=Math.pow(2,s);e.push(h);let f=1/h;c>i-Xi?f=Ed[c-i+Xi-1]:c===0&&(f=0),t.push(f);let d=1/(h-2),m=-d,x=1+d,_=[m,m,x,m,x,x,m,m,x,x,m,x],b=6,T=6,S=3,y=2,g=1,F=new Float32Array(S*T*b),I=new Float32Array(y*T*b),D=new Float32Array(g*T*b);for(let L=0;L<b;L++){let G=L%3*2/3-1,k=L>2?0:-1,P=[G,k,0,G+2/3,k,0,G+2/3,k+1,0,G,k,0,G+2/3,k+1,0,G,k+1,0];F.set(P,S*T*L),I.set(_,y*T*L);let C=[L,L,L,L,L,L];D.set(C,g*T*L)}let O=new un;O.setAttribute("position",new en(F,S)),O.setAttribute("uv",new en(I,y)),O.setAttribute("faceIndex",new en(D,g)),n.push(new tn(O,null)),s>Xi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ad(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function cb(i,e,t){return new On({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ab,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function hb(i,e,t){let n=new Float32Array(vr),s=new W(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Cd(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Rd(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function pl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ub(i){let e=new WeakMap,t=null;function n(h){if(h&&h.isTexture){let f=h.mapping,d=f===wo||f===Eo,m=f===pr||f===mr;if(d||m){let x=e.get(h),_=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return t===null&&(t=new dl(i)),x=d?t.fromEquirectangular(h,x):t.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let b=h.image;return d&&b&&b.height>0||m&&b&&s(b)?(t===null&&(t=new dl(i)),x=d?t.fromEquirectangular(h):t.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",o),x.texture):null}}}return h}function s(h){let f=0,d=6;for(let m=0;m<d;m++)h[m]!==void 0&&f++;return f===d}function o(h){let f=h.target;f.removeEventListener("dispose",o);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:c}}function db(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vr("WebGLRenderer: "+n+" extension not supported."),s}}}function fb(i,e,t,n){let s={},o=new WeakMap;function c(x){let _=x.target;_.index!==null&&e.remove(_.index);for(let T in _.attributes)e.remove(_.attributes[T]);_.removeEventListener("dispose",c),delete s[_.id];let b=o.get(_);b&&(e.remove(b),o.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(x,_){return s[_.id]===!0||(_.addEventListener("dispose",c),s[_.id]=!0,t.memory.geometries++),_}function f(x){let _=x.attributes;for(let b in _)e.update(_[b],i.ARRAY_BUFFER)}function d(x){let _=[],b=x.index,T=x.attributes.position,S=0;if(b!==null){let F=b.array;S=b.version;for(let I=0,D=F.length;I<D;I+=3){let O=F[I+0],L=F[I+1],G=F[I+2];_.push(O,L,L,G,G,O)}}else if(T!==void 0){let F=T.array;S=T.version;for(let I=0,D=F.length/3-1;I<D;I+=3){let O=I+0,L=I+1,G=I+2;_.push(O,L,L,G,G,O)}}else return;let y=new(Bc(_)?Ss:bs)(_,1);y.version=S;let g=o.get(x);g&&e.remove(g),o.set(x,y)}function m(x){let _=o.get(x);if(_){let b=x.index;b!==null&&_.version<b.version&&d(x)}else d(x);return o.get(x)}return{get:h,update:f,getWireframeAttribute:m}}function pb(i,e,t){let n;function s(_){n=_}let o,c;function h(_){o=_.type,c=_.bytesPerElement}function f(_,b){i.drawElements(n,b,o,_*c),t.update(b,n,1)}function d(_,b,T){T!==0&&(i.drawElementsInstanced(n,b,o,_*c,T),t.update(b,n,T))}function m(_,b,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,b,0,o,_,0,T);let y=0;for(let g=0;g<T;g++)y+=b[g];t.update(y,n,1)}function x(_,b,T,S){if(T===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<_.length;g++)d(_[g]/c,b[g],S[g]);else{y.multiDrawElementsInstancedWEBGL(n,b,0,o,_,0,S,0,T);let g=0;for(let F=0;F<T;F++)g+=b[F]*S[F];t.update(g,n,1)}}this.setMode=s,this.setIndex=h,this.render=f,this.renderInstances=d,this.renderMultiDraw=m,this.renderMultiDrawInstances=x}function mb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,c,h){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=h*(o/3);break;case i.LINES:t.lines+=h*(o/2);break;case i.LINE_STRIP:t.lines+=h*(o-1);break;case i.LINE_LOOP:t.lines+=h*o;break;case i.POINTS:t.points+=h*o;break;default:pt("WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gb(i,e,t){let n=new WeakMap,s=new Mt;function o(c,h,f){let d=c.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,_=n.get(h);if(_===void 0||_.count!==x){let P=function(){G.dispose(),n.delete(h),h.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();let b=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],g=h.morphAttributes.normal||[],F=h.morphAttributes.color||[],I=0;b===!0&&(I=1),T===!0&&(I=2),S===!0&&(I=3);let D=h.attributes.position.count*I,O=1;D>e.maxTextureSize&&(O=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let L=new Float32Array(D*O*4*x),G=new ys(L,D,O,x);G.type=Jn,G.needsUpdate=!0;let k=I*4;for(let C=0;C<x;C++){let B=y[C],Y=g[C],K=F[C],te=D*O*4*C;for(let re=0;re<B.count;re++){let V=re*k;b===!0&&(s.fromBufferAttribute(B,re),L[te+V+0]=s.x,L[te+V+1]=s.y,L[te+V+2]=s.z,L[te+V+3]=0),T===!0&&(s.fromBufferAttribute(Y,re),L[te+V+4]=s.x,L[te+V+5]=s.y,L[te+V+6]=s.z,L[te+V+7]=0),S===!0&&(s.fromBufferAttribute(K,re),L[te+V+8]=s.x,L[te+V+9]=s.y,L[te+V+10]=s.z,L[te+V+11]=K.itemSize===4?s.w:1)}}_={count:x,texture:G,size:new je(D,O)},n.set(h,_),h.addEventListener("dispose",P)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let b=0;for(let S=0;S<d.length;S++)b+=d[S];let T=h.morphTargetsRelative?1:1-b;f.getUniforms().setValue(i,"morphTargetBaseInfluence",T),f.getUniforms().setValue(i,"morphTargetInfluences",d)}f.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:o}}function xb(i,e,t,n){let s=new WeakMap;function o(f){let d=n.render.frame,m=f.geometry,x=e.get(f,m);if(s.get(x)!==d&&(e.update(x),s.set(x,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),s.get(f)!==d&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,d))),f.isSkinnedMesh){let _=f.skeleton;s.get(_)!==d&&(_.update(),s.set(_,d))}return x}function c(){s=new WeakMap}function h(f){let d=f.target;d.removeEventListener("dispose",h),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:c}}var Yd=new bn,Pd=new Rs(1,1),jd=new ys,Zd=new Ya,Jd=new ws,Id=[],Dd=[],Fd=new Float32Array(16),Ld=new Float32Array(9),Ud=new Float32Array(4);function ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=Id[s];if(o===void 0&&(o=new Float32Array(s),Id[s]=o),e!==0){n.toArray(o,0);for(let c=1,h=0;c!==e;++c)h+=t,i[c].toArray(o,h)}return o}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Sb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),Zt(t,n)}}function Mb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),Zt(t,n)}}function wb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),Zt(t,n)}}function Eb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Rb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Fb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Pd.compareFunction=Oc,o=Pd):o=Yd,t.setTexture2D(e||o,s)}function Lb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zd,s)}function Ub(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jd,s)}function Nb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jd,s)}function Ob(i){switch(i){case 5126:return _b;case 35664:return vb;case 35665:return yb;case 35666:return bb;case 35674:return Sb;case 35675:return Mb;case 35676:return wb;case 5124:case 35670:return Eb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Cb;case 5125:return Rb;case 36294:return Pb;case 36295:return Ib;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Nb}}function kb(i,e){i.uniform1fv(this.addr,e)}function Bb(i,e){let t=ts(e,this.size,2);i.uniform2fv(this.addr,t)}function zb(i,e){let t=ts(e,this.size,3);i.uniform3fv(this.addr,t)}function Vb(i,e){let t=ts(e,this.size,4);i.uniform4fv(this.addr,t)}function Hb(i,e){let t=ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gb(i,e){let t=ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wb(i,e){let t=ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xb(i,e){i.uniform1iv(this.addr,e)}function $b(i,e){i.uniform2iv(this.addr,e)}function qb(i,e){i.uniform3iv(this.addr,e)}function Yb(i,e){i.uniform4iv(this.addr,e)}function jb(i,e){i.uniform1uiv(this.addr,e)}function Zb(i,e){i.uniform2uiv(this.addr,e)}function Jb(i,e){i.uniform3uiv(this.addr,e)}function Kb(i,e){i.uniform4uiv(this.addr,e)}function Qb(i,e,t){let n=this.cache,s=e.length,o=ml(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Zt(n,o));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||Yd,o[c])}function eS(i,e,t){let n=this.cache,s=e.length,o=ml(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Zt(n,o));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||Zd,o[c])}function tS(i,e,t){let n=this.cache,s=e.length,o=ml(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Zt(n,o));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||Jd,o[c])}function nS(i,e,t){let n=this.cache,s=e.length,o=ml(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Zt(n,o));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||jd,o[c])}function iS(i){switch(i){case 5126:return kb;case 35664:return Bb;case 35665:return zb;case 35666:return Vb;case 35674:return Hb;case 35675:return Gb;case 35676:return Wb;case 5124:case 35670:return Xb;case 35667:case 35671:return $b;case 35668:case 35672:return qb;case 35669:case 35673:return Yb;case 5125:return jb;case 36294:return Zb;case 36295:return Jb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return eS;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return nS}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ob(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iS(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,c=s.length;o!==c;++o){let h=s[o];h.setValue(e,t[h.id],n)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function Nd(i,e){i.seq.push(e),i.map[e.id]=e}function rS(i,e,t){let n=i.name,s=n.length;for(Jc.lastIndex=0;;){let o=Jc.exec(n),c=Jc.lastIndex,h=o[1],f=o[2]==="]",d=o[3];if(f&&(h=h|0),d===void 0||d==="["&&c+2===s){Nd(t,d===void 0?new Kc(h,i,e):new Qc(h,i,e));break}else{let x=t.map[h];x===void 0&&(x=new eh(h),Nd(t,x)),t=x}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);rS(o,c,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,c=t.length;o!==c;++o){let h=t[o],f=n[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let c=e[s];c.id in t&&n.push(c)}return n}};function Od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sS=37297,aS=0;function oS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let c=s;c<o;c++){let h=c+1;n.push(`${h===e?">":" "} ${h}: ${t[c]}`)}return n.join(`
`)}var kd=new ot;function lS(i){yt._getMatrix(kd,yt.workingColorSpace,i);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case xs:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let h=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+oS(i.getShaderSource(e),h)}else return o}function cS(i,e){let t=lS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hS(i,e){let t;switch(e){case nd:t="Linear";break;case id:t="Reinhard";break;case rd:t="Cineon";break;case sd:t="ACESFilmic";break;case od:t="AgX";break;case ld:t="Neutral";break;case ad:t="Custom";break;default:it("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ul=new W;function uS(){yt.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function fS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),c=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),t[c]={type:o.type,location:i.getAttribLocation(e,c),locationSize:h}}return t}function js(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mS=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(mS,xS)}var gS=new Map;function xS(i,e){let t=ut[e];if(t===void 0){let n=gS.get(e);if(n!==void 0)t=ut[n],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return th(t)}var _S=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(_S,vS)}function vS(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Gd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function bS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case Hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SS(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:e="ENVMAP_MODE_REFRACTION";break}return e}function MS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mo:e="ENVMAP_BLENDING_MULTIPLY";break;case ed:e="ENVMAP_BLENDING_MIX";break;case td:e="ENVMAP_BLENDING_ADD";break}return e}function wS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ES(i,e,t,n){let s=i.getContext(),o=t.defines,c=t.vertexShader,h=t.fragmentShader,f=yS(t),d=bS(t),m=SS(t),x=MS(t),_=wS(t),b=dS(t),T=fS(o),S=s.createProgram(),y,g,F=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(js).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(js).join(`
`),g.length>0&&(g+=`
`)):(y=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),g=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Zn?hS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,cS("linearToOutputTexel",t.outputColorSpace),uS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),c=th(c),c=zd(c,t),c=Vd(c,t),h=th(h),h=zd(h,t),h=Vd(h,t),c=Hd(c),h=Hd(h),t.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,y=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let I=F+y+c,D=F+g+h,O=Od(s,s.VERTEX_SHADER,I),L=Od(s,s.FRAGMENT_SHADER,D);s.attachShader(S,O),s.attachShader(S,L),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function G(B){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(S)||"",K=s.getShaderInfoLog(O)||"",te=s.getShaderInfoLog(L)||"",re=Y.trim(),V=K.trim(),le=te.trim(),Q=!0,Se=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,O,L);else{let $=Bd(s,O,"vertex"),Xe=Bd(s,L,"fragment");pt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+re+`
`+$+`
`+Xe)}else re!==""?it("WebGLProgram: Program Info Log:",re):(V===""||le==="")&&(Se=!1);Se&&(B.diagnostics={runnable:Q,programLog:re,vertexShader:{log:V,prefix:y},fragmentShader:{log:le,prefix:g}})}s.deleteShader(O),s.deleteShader(L),k=new es(s,S),P=pS(s,S)}let k;this.getUniforms=function(){return k===void 0&&G(this),k};let P;this.getAttributes=function(){return P===void 0&&G(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(S,sS)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aS++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=O,this.fragmentShader=L,this}var TS=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(o)===!1&&(c.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ih(e),t.set(e,n)),n}},ih=class{constructor(e){this.id=TS++,this.code=e,this.usedTimes=0}};function AS(i,e,t,n,s,o,c){let h=new Gr,f=new nh,d=new Set,m=[],x=s.logarithmicDepthBuffer,_=s.vertexTextures,b=s.precision,T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(P){return d.add(P),P===0?"uv":`uv${P}`}function y(P,C,B,Y,K){let te=Y.fog,re=K.geometry,V=P.isMeshStandardMaterial?Y.environment:null,le=(P.isMeshStandardMaterial?t:e).get(P.envMap||V),Q=le&&le.mapping===Hs?le.image.height:null,Se=T[P.type];P.precision!==null&&(b=s.getMaxPrecision(P.precision),b!==P.precision&&it("WebGLProgram.getParameters:",P.precision,"not supported, using",b,"instead."));let $=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Xe=$!==void 0?$.length:0,lt=0;re.morphAttributes.position!==void 0&&(lt=1),re.morphAttributes.normal!==void 0&&(lt=2),re.morphAttributes.color!==void 0&&(lt=3);let bt,Et,vt,ie;if(Se){let Tt=hi[Se];bt=Tt.vertexShader,Et=Tt.fragmentShader}else bt=P.vertexShader,Et=P.fragmentShader,f.update(P),vt=f.getVertexShaderID(P),ie=f.getFragmentShaderID(P);let pe=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),at=K.isInstancedMesh===!0,$e=K.isBatchedMesh===!0,ft=!!P.map,Gt=!!P.matcap,ct=!!le,It=!!P.aoMap,z=!!P.lightMap,He=!!P.bumpMap,Qe=!!P.normalMap,mt=!!P.displacementMap,Fe=!!P.emissiveMap,Ee=!!P.metalnessMap,_e=!!P.roughnessMap,nt=P.anisotropy>0,N=P.clearcoat>0,E=P.dispersion>0,J=P.iridescence>0,ce=P.sheen>0,de=P.transmission>0,se=nt&&!!P.anisotropyMap,We=N&&!!P.clearcoatMap,Re=N&&!!P.clearcoatNormalMap,Ve=N&&!!P.clearcoatRoughnessMap,ke=J&&!!P.iridescenceMap,fe=J&&!!P.iridescenceThicknessMap,Me=ce&&!!P.sheenColorMap,Ze=ce&&!!P.sheenRoughnessMap,qe=!!P.specularMap,we=!!P.specularColorMap,ze=!!P.specularIntensityMap,H=de&&!!P.transmissionMap,Pe=de&&!!P.thicknessMap,Ae=!!P.gradientMap,Ce=!!P.alphaMap,be=P.alphaTest>0,ue=!!P.alphaHash,Be=!!P.extensions,st=Zn;P.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(st=i.toneMapping);let Lt={shaderID:Se,shaderType:P.type,shaderName:P.name,vertexShader:bt,fragmentShader:Et,defines:P.defines,customVertexShaderID:vt,customFragmentShaderID:ie,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:b,batching:$e,batchingColor:$e&&K._colorsTexture!==null,instancing:at,instancingColor:at&&K.instanceColor!==null,instancingMorph:at&&K.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:jn,alphaToCoverage:!!P.alphaToCoverage,map:ft,matcap:Gt,envMap:ct,envMapMode:ct&&le.mapping,envMapCubeUVHeight:Q,aoMap:It,lightMap:z,bumpMap:He,normalMap:Qe,displacementMap:_&&mt,emissiveMap:Fe,normalMapObjectSpace:Qe&&P.normalMapType===dd,normalMapTangentSpace:Qe&&P.normalMapType===cl,metalnessMap:Ee,roughnessMap:_e,anisotropy:nt,anisotropyMap:se,clearcoat:N,clearcoatMap:We,clearcoatNormalMap:Re,clearcoatRoughnessMap:Ve,dispersion:E,iridescence:J,iridescenceMap:ke,iridescenceThicknessMap:fe,sheen:ce,sheenColorMap:Me,sheenRoughnessMap:Ze,specularMap:qe,specularColorMap:we,specularIntensityMap:ze,transmission:de,transmissionMap:H,thicknessMap:Pe,gradientMap:Ae,opaque:P.transparent===!1&&P.blending===sr&&P.alphaToCoverage===!1,alphaMap:Ce,alphaTest:be,alphaHash:ue,combine:P.combine,mapUv:ft&&S(P.map.channel),aoMapUv:It&&S(P.aoMap.channel),lightMapUv:z&&S(P.lightMap.channel),bumpMapUv:He&&S(P.bumpMap.channel),normalMapUv:Qe&&S(P.normalMap.channel),displacementMapUv:mt&&S(P.displacementMap.channel),emissiveMapUv:Fe&&S(P.emissiveMap.channel),metalnessMapUv:Ee&&S(P.metalnessMap.channel),roughnessMapUv:_e&&S(P.roughnessMap.channel),anisotropyMapUv:se&&S(P.anisotropyMap.channel),clearcoatMapUv:We&&S(P.clearcoatMap.channel),clearcoatNormalMapUv:Re&&S(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&S(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&S(P.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&S(P.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&S(P.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&S(P.sheenRoughnessMap.channel),specularMapUv:qe&&S(P.specularMap.channel),specularColorMapUv:we&&S(P.specularColorMap.channel),specularIntensityMapUv:ze&&S(P.specularIntensityMap.channel),transmissionMapUv:H&&S(P.transmissionMap.channel),thicknessMapUv:Pe&&S(P.thicknessMap.channel),alphaMapUv:Ce&&S(P.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Qe||nt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!re.attributes.uv&&(ft||Ce),fog:!!te,useFog:P.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:P.flatShading===!0&&P.wireframe===!1,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Ue,skinning:K.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:Xe,morphTextureStride:lt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:ft&&P.map.isVideoTexture===!0&&yt.getTransfer(P.map.colorSpace)===Pt,decodeVideoTextureEmissive:Fe&&P.emissiveMap.isVideoTexture===!0&&yt.getTransfer(P.emissiveMap.colorSpace)===Pt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===li,flipSided:P.side===gn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:Be&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&P.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Lt.vertexUv1s=d.has(1),Lt.vertexUv2s=d.has(2),Lt.vertexUv3s=d.has(3),d.clear(),Lt}function g(P){let C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(let B in P.defines)C.push(B),C.push(P.defines[B]);return P.isRawShaderMaterial===!1&&(F(C,P),I(C,P),C.push(i.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function F(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function I(P,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),P.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),P.push(h.mask)}function D(P){let C=T[P.type],B;if(C){let Y=hi[C];B=Md.clone(Y.uniforms)}else B=P.uniforms;return B}function O(P,C){let B;for(let Y=0,K=m.length;Y<K;Y++){let te=m[Y];if(te.cacheKey===C){B=te,++B.usedTimes;break}}return B===void 0&&(B=new ES(i,C,P,o),m.push(B)),B}function L(P){if(--P.usedTimes===0){let C=m.indexOf(P);m[C]=m[m.length-1],m.pop(),P.destroy()}}function G(P){f.remove(P)}function k(){f.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:D,acquireProgram:O,releaseProgram:L,releaseShaderCache:G,programs:m,dispose:k}}function CS(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let h=i.get(c);return h===void 0&&(h={},i.set(c,h)),h}function n(c){i.delete(c)}function s(c,h,f){i.get(c)[h]=f}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function RS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function c(x,_,b,T,S,y){let g=i[e];return g===void 0?(g={id:x.id,object:x,geometry:_,material:b,groupOrder:T,renderOrder:x.renderOrder,z:S,group:y},i[e]=g):(g.id=x.id,g.object=x,g.geometry=_,g.material=b,g.groupOrder=T,g.renderOrder=x.renderOrder,g.z=S,g.group=y),e++,g}function h(x,_,b,T,S,y){let g=c(x,_,b,T,S,y);b.transmission>0?n.push(g):b.transparent===!0?s.push(g):t.push(g)}function f(x,_,b,T,S,y){let g=c(x,_,b,T,S,y);b.transmission>0?n.unshift(g):b.transparent===!0?s.unshift(g):t.unshift(g)}function d(x,_){t.length>1&&t.sort(x||RS),n.length>1&&n.sort(_||Wd),s.length>1&&s.sort(_||Wd)}function m(){for(let x=e,_=i.length;x<_;x++){let b=i[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:h,unshift:f,finish:m,sort:d}}function PS(){let i=new WeakMap;function e(n,s){let o=i.get(n),c;return o===void 0?(c=new Xd,i.set(n,[c])):s>=o.length?(c=new Xd,o.push(c)):c=o[s],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function IS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Ke};break;case"SpotLight":t={position:new W,direction:new W,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function DS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var FS=0;function LS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function US(i){let e=new IS,t=DS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new W);let s=new W,o=new wt,c=new wt;function h(d){let m=0,x=0,_=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let b=0,T=0,S=0,y=0,g=0,F=0,I=0,D=0,O=0,L=0,G=0;d.sort(LS);for(let P=0,C=d.length;P<C;P++){let B=d[P],Y=B.color,K=B.intensity,te=B.distance,re=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)m+=Y.r*K,x+=Y.g*K,_+=Y.b*K;else if(B.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(B.sh.coefficients[V],K);G++}else if(B.isDirectionalLight){let V=e.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let le=B.shadow,Q=t.get(B);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,n.directionalShadow[b]=Q,n.directionalShadowMap[b]=re,n.directionalShadowMatrix[b]=B.shadow.matrix,F++}n.directional[b]=V,b++}else if(B.isSpotLight){let V=e.get(B);V.position.setFromMatrixPosition(B.matrixWorld),V.color.copy(Y).multiplyScalar(K),V.distance=te,V.coneCos=Math.cos(B.angle),V.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),V.decay=B.decay,n.spot[S]=V;let le=B.shadow;if(B.map&&(n.spotLightMap[O]=B.map,O++,le.updateMatrices(B),B.castShadow&&L++),n.spotLightMatrix[S]=le.matrix,B.castShadow){let Q=t.get(B);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,n.spotShadow[S]=Q,n.spotShadowMap[S]=re,D++}S++}else if(B.isRectAreaLight){let V=e.get(B);V.color.copy(Y).multiplyScalar(K),V.halfWidth.set(B.width*.5,0,0),V.halfHeight.set(0,B.height*.5,0),n.rectArea[y]=V,y++}else if(B.isPointLight){let V=e.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),V.distance=B.distance,V.decay=B.decay,B.castShadow){let le=B.shadow,Q=t.get(B);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,Q.shadowCameraNear=le.camera.near,Q.shadowCameraFar=le.camera.far,n.pointShadow[T]=Q,n.pointShadowMap[T]=re,n.pointShadowMatrix[T]=B.shadow.matrix,I++}n.point[T]=V,T++}else if(B.isHemisphereLight){let V=e.get(B);V.skyColor.copy(B.color).multiplyScalar(K),V.groundColor.copy(B.groundColor).multiplyScalar(K),n.hemi[g]=V,g++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=x,n.ambient[2]=_;let k=n.hash;(k.directionalLength!==b||k.pointLength!==T||k.spotLength!==S||k.rectAreaLength!==y||k.hemiLength!==g||k.numDirectionalShadows!==F||k.numPointShadows!==I||k.numSpotShadows!==D||k.numSpotMaps!==O||k.numLightProbes!==G)&&(n.directional.length=b,n.spot.length=S,n.rectArea.length=y,n.point.length=T,n.hemi.length=g,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=F,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=D+O-L,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=G,k.directionalLength=b,k.pointLength=T,k.spotLength=S,k.rectAreaLength=y,k.hemiLength=g,k.numDirectionalShadows=F,k.numPointShadows=I,k.numSpotShadows=D,k.numSpotMaps=O,k.numLightProbes=G,n.version=FS++)}function f(d,m){let x=0,_=0,b=0,T=0,S=0,y=m.matrixWorldInverse;for(let g=0,F=d.length;g<F;g++){let I=d[g];if(I.isDirectionalLight){let D=n.directional[x];D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),x++}else if(I.isSpotLight){let D=n.spot[b];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),b++}else if(I.isRectAreaLight){let D=n.rectArea[T];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(y),c.identity(),o.copy(I.matrixWorld),o.premultiply(y),c.extractRotation(o),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(c),D.halfHeight.applyMatrix4(c),T++}else if(I.isPointLight){let D=n.point[_];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(y),_++}else if(I.isHemisphereLight){let D=n.hemi[S];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(y),S++}}}return{setup:h,setupView:f,state:n}}function $d(i){let e=new US(i),t=[],n=[];function s(m){d.camera=m,t.length=0,n.length=0}function o(m){t.push(m)}function c(m){n.push(m)}function h(){e.setup(t)}function f(m){e.setupView(t,m)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:h,setupLightsView:f,pushLight:o,pushShadow:c}}function NS(i){let e=new WeakMap;function t(s,o=0){let c=e.get(s),h;return c===void 0?(h=new $d(i),e.set(s,[h])):o>=c.length?(h=new $d(i),c.push(h)):h=c[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var OS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function BS(i,e,t){let n=new qr,s=new je,o=new je,c=new Mt,h=new no({depthPacking:ud}),f=new io,d={},m=t.maxTextureSize,x={[yi]:gn,[gn]:yi,[li]:li},_=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:OS,fragmentShader:kS}),b=_.clone();b.defines.HORIZONTAL_PASS=1;let T=new un;T.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new tn(T,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let g=this.type;this.render=function(L,G,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;let P=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ci),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let K=g!==oi&&this.type===oi,te=g===oi&&this.type!==oi;for(let re=0,V=L.length;re<V;re++){let le=L[re],Q=le.shadow;if(Q===void 0){it("WebGLShadowMap:",le,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let Se=Q.getFrameExtents();if(s.multiply(Se),o.copy(Q.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/Se.x),s.x=o.x*Se.x,Q.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/Se.y),s.y=o.y*Se.y,Q.mapSize.y=o.y)),Q.map===null||K===!0||te===!0){let Xe=this.type!==oi?{minFilter:yn,magFilter:yn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Un(s.x,s.y,Xe),Q.map.texture.name=le.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let $=Q.getViewportCount();for(let Xe=0;Xe<$;Xe++){let lt=Q.getViewport(Xe);c.set(o.x*lt.x,o.y*lt.y,o.x*lt.z,o.y*lt.w),Y.viewport(c),Q.updateMatrices(le,Xe),n=Q.getFrustum(),D(G,k,Q.camera,le,this.type)}Q.isPointLightShadow!==!0&&this.type===oi&&F(Q,k),Q.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(P,C,B)};function F(L,G){let k=e.update(S);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,b.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,b.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Un(s.x,s.y)),_.uniforms.shadow_pass.value=L.map.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(G,null,k,_,S,null),b.uniforms.shadow_pass.value=L.mapPass.texture,b.uniforms.resolution.value=L.mapSize,b.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(G,null,k,b,S,null)}function I(L,G,k,P){let C=null,B=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)C=B;else if(C=k.isPointLight===!0?f:h,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let Y=C.uuid,K=G.uuid,te=d[Y];te===void 0&&(te={},d[Y]=te);let re=te[K];re===void 0&&(re=C.clone(),te[K]=re,G.addEventListener("dispose",O)),C=re}if(C.visible=G.visible,C.wireframe=G.wireframe,P===oi?C.side=G.shadowSide!==null?G.shadowSide:G.side:C.side=G.shadowSide!==null?G.shadowSide:x[G.side],C.alphaMap=G.alphaMap,C.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,C.map=G.map,C.clipShadows=G.clipShadows,C.clippingPlanes=G.clippingPlanes,C.clipIntersection=G.clipIntersection,C.displacementMap=G.displacementMap,C.displacementScale=G.displacementScale,C.displacementBias=G.displacementBias,C.wireframeLinewidth=G.wireframeLinewidth,C.linewidth=G.linewidth,k.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let Y=i.properties.get(C);Y.light=k}return C}function D(L,G,k,P,C){if(L.visible===!1)return;if(L.layers.test(G.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&C===oi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);let K=e.update(L),te=L.material;if(Array.isArray(te)){let re=K.groups;for(let V=0,le=re.length;V<le;V++){let Q=re[V],Se=te[Q.materialIndex];if(Se&&Se.visible){let $=I(L,Se,P,C);L.onBeforeShadow(i,L,G,k,K,$,Q),i.renderBufferDirect(k,null,K,$,L,Q),L.onAfterShadow(i,L,G,k,K,$,Q)}}}else if(te.visible){let re=I(L,te,P,C);L.onBeforeShadow(i,L,G,k,K,re,null),i.renderBufferDirect(k,null,K,re,L,null),L.onAfterShadow(i,L,G,k,K,re,null)}}let Y=L.children;for(let K=0,te=Y.length;K<te;K++)D(Y[K],G,k,P,C)}function O(L){L.target.removeEventListener("dispose",O);for(let k in d){let P=d[k],C=L.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}var zS={[go]:xo,[_o]:bo,[vo]:So,[ar]:yo,[xo]:go,[bo]:_o,[So]:vo,[yo]:ar};function VS(i,e){function t(){let H=!1,Pe=new Mt,Ae=null,Ce=new Mt(0,0,0,0);return{setMask:function(be){Ae!==be&&!H&&(i.colorMask(be,be,be,be),Ae=be)},setLocked:function(be){H=be},setClear:function(be,ue,Be,st,Lt){Lt===!0&&(be*=st,ue*=st,Be*=st),Pe.set(be,ue,Be,st),Ce.equals(Pe)===!1&&(i.clearColor(be,ue,Be,st),Ce.copy(Pe))},reset:function(){H=!1,Ae=null,Ce.set(-1,0,0,0)}}}function n(){let H=!1,Pe=!1,Ae=null,Ce=null,be=null;return{setReversed:function(ue){if(Pe!==ue){let Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Pe=ue;let st=be;be=null,this.setClear(st)}},getReversed:function(){return Pe},setTest:function(ue){ue?pe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(ue){Ae!==ue&&!H&&(i.depthMask(ue),Ae=ue)},setFunc:function(ue){if(Pe&&(ue=zS[ue]),Ce!==ue){switch(ue){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ue}},setLocked:function(ue){H=ue},setClear:function(ue){be!==ue&&(Pe&&(ue=1-ue),i.clearDepth(ue),be=ue)},reset:function(){H=!1,Ae=null,Ce=null,be=null,Pe=!1}}}function s(){let H=!1,Pe=null,Ae=null,Ce=null,be=null,ue=null,Be=null,st=null,Lt=null;return{setTest:function(Tt){H||(Tt?pe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Tt){Pe!==Tt&&!H&&(i.stencilMask(Tt),Pe=Tt)},setFunc:function(Tt,wn,En){(Ae!==Tt||Ce!==wn||be!==En)&&(i.stencilFunc(Tt,wn,En),Ae=Tt,Ce=wn,be=En)},setOp:function(Tt,wn,En){(ue!==Tt||Be!==wn||st!==En)&&(i.stencilOp(Tt,wn,En),ue=Tt,Be=wn,st=En)},setLocked:function(Tt){H=Tt},setClear:function(Tt){Lt!==Tt&&(i.clearStencil(Tt),Lt=Tt)},reset:function(){H=!1,Pe=null,Ae=null,Ce=null,be=null,ue=null,Be=null,st=null,Lt=null}}}let o=new t,c=new n,h=new s,f=new WeakMap,d=new WeakMap,m={},x={},_=new WeakMap,b=[],T=null,S=!1,y=null,g=null,F=null,I=null,D=null,O=null,L=null,G=new Ke(0,0,0),k=0,P=!1,C=null,B=null,Y=null,K=null,te=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,le=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=le>=1):Q.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=le>=2);let Se=null,$={},Xe=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),bt=new Mt().fromArray(Xe),Et=new Mt().fromArray(lt);function vt(H,Pe,Ae,Ce){let be=new Uint8Array(4),ue=i.createTexture();i.bindTexture(H,ue),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Ae;Be++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Pe+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return ue}let ie={};ie[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),pe(i.DEPTH_TEST),c.setFunc(ar),He(!1),Qe(Ec),pe(i.CULL_FACE),It(ci);function pe(H){m[H]!==!0&&(i.enable(H),m[H]=!0)}function Ue(H){m[H]!==!1&&(i.disable(H),m[H]=!1)}function at(H,Pe){return x[H]!==Pe?(i.bindFramebuffer(H,Pe),x[H]=Pe,H===i.DRAW_FRAMEBUFFER&&(x[i.FRAMEBUFFER]=Pe),H===i.FRAMEBUFFER&&(x[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function $e(H,Pe){let Ae=b,Ce=!1;if(H){Ae=_.get(Pe),Ae===void 0&&(Ae=[],_.set(Pe,Ae));let be=H.textures;if(Ae.length!==be.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Be=be.length;ue<Be;ue++)Ae[ue]=i.COLOR_ATTACHMENT0+ue;Ae.length=be.length,Ce=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Ae)}function ft(H){return T!==H?(i.useProgram(H),T=H,!0):!1}let Gt={[Fi]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};Gt[Bu]=i.MIN,Gt[zu]=i.MAX;let ct={[Vu]:i.ZERO,[Hu]:i.ONE,[Gu]:i.SRC_COLOR,[Ha]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[Qu]:i.ONE_MINUS_CONSTANT_ALPHA};function It(H,Pe,Ae,Ce,be,ue,Be,st,Lt,Tt){if(H===ci){S===!0&&(Ue(i.BLEND),S=!1);return}if(S===!1&&(pe(i.BLEND),S=!0),H!==Nu){if(H!==y||Tt!==P){if((g!==Fi||D!==Fi)&&(i.blendEquation(i.FUNC_ADD),g=Fi,D=Fi),Tt)switch(H){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",H);break}else switch(H){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",H);break}F=null,I=null,O=null,L=null,G.set(0,0,0),k=0,y=H,P=Tt}return}be=be||Pe,ue=ue||Ae,Be=Be||Ce,(Pe!==g||be!==D)&&(i.blendEquationSeparate(Gt[Pe],Gt[be]),g=Pe,D=be),(Ae!==F||Ce!==I||ue!==O||Be!==L)&&(i.blendFuncSeparate(ct[Ae],ct[Ce],ct[ue],ct[Be]),F=Ae,I=Ce,O=ue,L=Be),(st.equals(G)===!1||Lt!==k)&&(i.blendColor(st.r,st.g,st.b,Lt),G.copy(st),k=Lt),y=H,P=!1}function z(H,Pe){H.side===li?Ue(i.CULL_FACE):pe(i.CULL_FACE);let Ae=H.side===gn;Pe&&(Ae=!Ae),He(Ae),H.blending===sr&&H.transparent===!1?It(ci):It(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),o.setMask(H.colorWrite);let Ce=H.stencilWrite;h.setTest(Ce),Ce&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(H){C!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),C=H)}function Qe(H){H!==Lu?(pe(i.CULL_FACE),H!==B&&(H===Ec?i.cullFace(i.BACK):H===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),B=H}function mt(H){H!==Y&&(V&&i.lineWidth(H),Y=H)}function Fe(H,Pe,Ae){H?(pe(i.POLYGON_OFFSET_FILL),(K!==Pe||te!==Ae)&&(i.polygonOffset(Pe,Ae),K=Pe,te=Ae)):Ue(i.POLYGON_OFFSET_FILL)}function Ee(H){H?pe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function _e(H){H===void 0&&(H=i.TEXTURE0+re-1),Se!==H&&(i.activeTexture(H),Se=H)}function nt(H,Pe,Ae){Ae===void 0&&(Se===null?Ae=i.TEXTURE0+re-1:Ae=Se);let Ce=$[Ae];Ce===void 0&&(Ce={type:void 0,texture:void 0},$[Ae]=Ce),(Ce.type!==H||Ce.texture!==Pe)&&(Se!==Ae&&(i.activeTexture(Ae),Se=Ae),i.bindTexture(H,Pe||ie[H]),Ce.type=H,Ce.texture=Pe)}function N(){let H=$[Se];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ce(){try{i.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function de(){try{i.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Re(){try{i.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Ve(){try{i.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function ke(){try{i.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function fe(){try{i.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Me(H){bt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),bt.copy(H))}function Ze(H){Et.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Et.copy(H))}function qe(H,Pe){let Ae=d.get(Pe);Ae===void 0&&(Ae=new WeakMap,d.set(Pe,Ae));let Ce=Ae.get(H);Ce===void 0&&(Ce=i.getUniformBlockIndex(Pe,H.name),Ae.set(H,Ce))}function we(H,Pe){let Ce=d.get(Pe).get(H);f.get(Pe)!==Ce&&(i.uniformBlockBinding(Pe,Ce,H.__bindingPointIndex),f.set(Pe,Ce))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},Se=null,$={},x={},_=new WeakMap,b=[],T=null,S=!1,y=null,g=null,F=null,I=null,D=null,O=null,L=null,G=new Ke(0,0,0),k=0,P=!1,C=null,B=null,Y=null,K=null,te=null,bt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:pe,disable:Ue,bindFramebuffer:at,drawBuffers:$e,useProgram:ft,setBlending:It,setMaterial:z,setFlipSided:He,setCullFace:Qe,setLineWidth:mt,setPolygonOffset:Fe,setScissorTest:Ee,activeTexture:_e,bindTexture:nt,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:J,texImage2D:ke,texImage3D:fe,updateUBOMapping:qe,uniformBlockBinding:we,texStorage2D:Re,texStorage3D:Ve,texSubImage2D:ce,texSubImage3D:de,compressedTexSubImage2D:se,compressedTexSubImage3D:We,scissor:Me,viewport:Ze,reset:ze}}function HS(i,e,t,n,s,o,c){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new je,m=new WeakMap,x,_=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(N,E){return b?new OffscreenCanvas(N,E):vs("canvas")}function S(N,E,J){let ce=1,de=nt(N);if((de.width>J||de.height>J)&&(ce=J/Math.max(de.width,de.height)),ce<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let se=Math.floor(ce*de.width),We=Math.floor(ce*de.height);x===void 0&&(x=T(se,We));let Re=E?T(se,We):x;return Re.width=se,Re.height=We,Re.getContext("2d").drawImage(N,0,0,se,We),it("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+se+"x"+We+")."),Re}else return"data"in N&&it("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function y(N){return N.generateMipmaps}function g(N){i.generateMipmap(N)}function F(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(N,E,J,ce,de=!1){if(N!==null){if(i[N]!==void 0)return i[N];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=E;if(E===i.RED&&(J===i.FLOAT&&(se=i.R32F),J===i.HALF_FLOAT&&(se=i.R16F),J===i.UNSIGNED_BYTE&&(se=i.R8)),E===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.R8UI),J===i.UNSIGNED_SHORT&&(se=i.R16UI),J===i.UNSIGNED_INT&&(se=i.R32UI),J===i.BYTE&&(se=i.R8I),J===i.SHORT&&(se=i.R16I),J===i.INT&&(se=i.R32I)),E===i.RG&&(J===i.FLOAT&&(se=i.RG32F),J===i.HALF_FLOAT&&(se=i.RG16F),J===i.UNSIGNED_BYTE&&(se=i.RG8)),E===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RG8UI),J===i.UNSIGNED_SHORT&&(se=i.RG16UI),J===i.UNSIGNED_INT&&(se=i.RG32UI),J===i.BYTE&&(se=i.RG8I),J===i.SHORT&&(se=i.RG16I),J===i.INT&&(se=i.RG32I)),E===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGB8UI),J===i.UNSIGNED_SHORT&&(se=i.RGB16UI),J===i.UNSIGNED_INT&&(se=i.RGB32UI),J===i.BYTE&&(se=i.RGB8I),J===i.SHORT&&(se=i.RGB16I),J===i.INT&&(se=i.RGB32I)),E===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),J===i.UNSIGNED_INT&&(se=i.RGBA32UI),J===i.BYTE&&(se=i.RGBA8I),J===i.SHORT&&(se=i.RGBA16I),J===i.INT&&(se=i.RGBA32I)),E===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),E===i.RGBA){let We=de?xs:yt.getTransfer(ce);J===i.FLOAT&&(se=i.RGBA32F),J===i.HALF_FLOAT&&(se=i.RGBA16F),J===i.UNSIGNED_BYTE&&(se=We===Pt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function D(N,E){let J;return N?E===null||E===Wi||E===Zr?J=i.DEPTH24_STENCIL8:E===Jn?J=i.DEPTH32F_STENCIL8:E===jr&&(J=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wi||E===Zr?J=i.DEPTH_COMPONENT24:E===Jn?J=i.DEPTH_COMPONENT32F:E===jr&&(J=i.DEPTH_COMPONENT16),J}function O(N,E){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==yn&&N.minFilter!==Rn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function L(N){let E=N.target;E.removeEventListener("dispose",L),k(E),E.isVideoTexture&&m.delete(E)}function G(N){let E=N.target;E.removeEventListener("dispose",G),C(E)}function k(N){let E=n.get(N);if(E.__webglInit===void 0)return;let J=N.source,ce=_.get(J);if(ce){let de=ce[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&P(N),Object.keys(ce).length===0&&_.delete(J)}n.remove(N)}function P(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let J=N.source,ce=_.get(J);delete ce[E.__cacheKey],c.memory.textures--}function C(N){let E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let de=0;de<E.__webglFramebuffer[ce].length;de++)i.deleteFramebuffer(E.__webglFramebuffer[ce][de]);else i.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[ce]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=N.textures;for(let ce=0,de=J.length;ce<de;ce++){let se=n.get(J[ce]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),c.memory.textures--),n.remove(J[ce])}n.remove(N)}let B=0;function Y(){B=0}function K(){let N=B;return N>=s.maxTextures&&it("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),B+=1,N}function te(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function re(N,E){let J=n.get(N);if(N.isVideoTexture&&Ee(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let ce=N.image;if(ce===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(J,N,E);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+E)}function V(N,E){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){ie(J,N,E);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+E)}function le(N,E){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){ie(J,N,E);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+E)}function Q(N,E){let J=n.get(N);if(N.version>0&&J.__version!==N.version){pe(J,N,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+E)}let Se={[bi]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},$={[yn]:i.NEAREST,[cd]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Xe={[fd]:i.NEVER,[vd]:i.ALWAYS,[pd]:i.LESS,[Oc]:i.LEQUAL,[md]:i.EQUAL,[_d]:i.GEQUAL,[gd]:i.GREATER,[xd]:i.NOTEQUAL};function lt(N,E){if(E.type===Jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rn||E.magFilter===To||E.magFilter===Gs||E.magFilter===Gi||E.minFilter===Rn||E.minFilter===To||E.minFilter===Gs||E.minFilter===Gi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Se[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Se[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Se[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,$[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,$[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yn||E.minFilter!==Gs&&E.minFilter!==Gi||E.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function bt(N,E){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",L));let ce=E.source,de=_.get(ce);de===void 0&&(de={},_.set(ce,de));let se=te(E);if(se!==N.__cacheKey){de[se]===void 0&&(de[se]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,J=!0),de[se].usedTimes++;let We=de[N.__cacheKey];We!==void 0&&(de[N.__cacheKey].usedTimes--,We.usedTimes===0&&P(E)),N.__cacheKey=se,N.__webglTexture=de[se].texture}return J}function Et(N,E,J){return Math.floor(Math.floor(N/J)/E)}function vt(N,E,J,ce){let se=N.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,J,ce,E.data);else{se.sort((fe,Me)=>fe.start-Me.start);let We=0;for(let fe=1;fe<se.length;fe++){let Me=se[We],Ze=se[fe],qe=Me.start+Me.count,we=Et(Ze.start,E.width,4),ze=Et(Me.start,E.width,4);Ze.start<=qe+1&&we===ze&&Et(Ze.start+Ze.count-1,E.width,4)===we?Me.count=Math.max(Me.count,Ze.start+Ze.count-Me.start):(++We,se[We]=Ze)}se.length=We+1;let Re=i.getParameter(i.UNPACK_ROW_LENGTH),Ve=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let fe=0,Me=se.length;fe<Me;fe++){let Ze=se[fe],qe=Math.floor(Ze.start/4),we=Math.ceil(Ze.count/4),ze=qe%E.width,H=Math.floor(qe/E.width),Pe=we,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,ze,H,Pe,Ae,J,ce,E.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function ie(N,E,J){let ce=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=i.TEXTURE_3D);let de=bt(N,E),se=E.source;t.bindTexture(ce,N.__webglTexture,i.TEXTURE0+J);let We=n.get(se);if(se.version!==We.__version||de===!0){t.activeTexture(i.TEXTURE0+J);let Re=yt.getPrimaries(yt.workingColorSpace),Ve=E.colorSpace===wi?null:yt.getPrimaries(E.colorSpace),ke=E.colorSpace===wi||Re===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let fe=S(E.image,!1,s.maxTextureSize);fe=_e(E,fe);let Me=o.convert(E.format,E.colorSpace),Ze=o.convert(E.type),qe=I(E.internalFormat,Me,Ze,E.colorSpace,E.isVideoTexture);lt(ce,E);let we,ze=E.mipmaps,H=E.isVideoTexture!==!0,Pe=We.__version===void 0||de===!0,Ae=se.dataReady,Ce=O(E,fe);if(E.isDepthTexture)qe=D(E.format===Jr,E.type),Pe&&(H?t.texStorage2D(i.TEXTURE_2D,1,qe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,qe,fe.width,fe.height,0,Me,Ze,null));else if(E.isDataTexture)if(ze.length>0){H&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ce,qe,ze[0].width,ze[0].height);for(let be=0,ue=ze.length;be<ue;be++)we=ze[be],H?Ae&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,we.width,we.height,Me,Ze,we.data):t.texImage2D(i.TEXTURE_2D,be,qe,we.width,we.height,0,Me,Ze,we.data);E.generateMipmaps=!1}else H?(Pe&&t.texStorage2D(i.TEXTURE_2D,Ce,qe,fe.width,fe.height),Ae&&vt(E,fe,Me,Ze)):t.texImage2D(i.TEXTURE_2D,0,qe,fe.width,fe.height,0,Me,Ze,fe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,qe,ze[0].width,ze[0].height,fe.depth);for(let be=0,ue=ze.length;be<ue;be++)if(we=ze[be],E.format!==Sn)if(Me!==null)if(H){if(Ae)if(E.layerUpdates.size>0){let Be=$c(we.width,we.height,E.format,E.type);for(let st of E.layerUpdates){let Lt=we.data.subarray(st*Be/we.data.BYTES_PER_ELEMENT,(st+1)*Be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,st,we.width,we.height,1,Me,Lt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,we.width,we.height,fe.depth,Me,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,qe,we.width,we.height,fe.depth,0,we.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,we.width,we.height,fe.depth,Me,Ze,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,qe,we.width,we.height,fe.depth,0,Me,Ze,we.data)}else{H&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ce,qe,ze[0].width,ze[0].height);for(let be=0,ue=ze.length;be<ue;be++)we=ze[be],E.format!==Sn?Me!==null?H?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,we.width,we.height,Me,we.data):t.compressedTexImage2D(i.TEXTURE_2D,be,qe,we.width,we.height,0,we.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Ae&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,we.width,we.height,Me,Ze,we.data):t.texImage2D(i.TEXTURE_2D,be,qe,we.width,we.height,0,Me,Ze,we.data)}else if(E.isDataArrayTexture)if(H){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,qe,fe.width,fe.height,fe.depth),Ae)if(E.layerUpdates.size>0){let be=$c(fe.width,fe.height,E.format,E.type);for(let ue of E.layerUpdates){let Be=fe.data.subarray(ue*be/fe.data.BYTES_PER_ELEMENT,(ue+1)*be/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,fe.width,fe.height,1,Me,Ze,Be)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Me,Ze,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,fe.width,fe.height,fe.depth,0,Me,Ze,fe.data);else if(E.isData3DTexture)H?(Pe&&t.texStorage3D(i.TEXTURE_3D,Ce,qe,fe.width,fe.height,fe.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Me,Ze,fe.data)):t.texImage3D(i.TEXTURE_3D,0,qe,fe.width,fe.height,fe.depth,0,Me,Ze,fe.data);else if(E.isFramebufferTexture){if(Pe)if(H)t.texStorage2D(i.TEXTURE_2D,Ce,qe,fe.width,fe.height);else{let be=fe.width,ue=fe.height;for(let Be=0;Be<Ce;Be++)t.texImage2D(i.TEXTURE_2D,Be,qe,be,ue,0,Me,Ze,null),be>>=1,ue>>=1}}else if(ze.length>0){if(H&&Pe){let be=nt(ze[0]);t.texStorage2D(i.TEXTURE_2D,Ce,qe,be.width,be.height)}for(let be=0,ue=ze.length;be<ue;be++)we=ze[be],H?Ae&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Me,Ze,we):t.texImage2D(i.TEXTURE_2D,be,qe,Me,Ze,we);E.generateMipmaps=!1}else if(H){if(Pe){let be=nt(fe);t.texStorage2D(i.TEXTURE_2D,Ce,qe,be.width,be.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ze,fe)}else t.texImage2D(i.TEXTURE_2D,0,qe,Me,Ze,fe);y(E)&&g(ce),We.__version=se.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function pe(N,E,J){if(E.image.length!==6)return;let ce=bt(N,E),de=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+J);let se=n.get(de);if(de.version!==se.__version||ce===!0){t.activeTexture(i.TEXTURE0+J);let We=yt.getPrimaries(yt.workingColorSpace),Re=E.colorSpace===wi?null:yt.getPrimaries(E.colorSpace),Ve=E.colorSpace===wi||We===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ke=E.isCompressedTexture||E.image[0].isCompressedTexture,fe=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let ue=0;ue<6;ue++)!ke&&!fe?Me[ue]=S(E.image[ue],!0,s.maxCubemapSize):Me[ue]=fe?E.image[ue].image:E.image[ue],Me[ue]=_e(E,Me[ue]);let Ze=Me[0],qe=o.convert(E.format,E.colorSpace),we=o.convert(E.type),ze=I(E.internalFormat,qe,we,E.colorSpace),H=E.isVideoTexture!==!0,Pe=se.__version===void 0||ce===!0,Ae=de.dataReady,Ce=O(E,Ze);lt(i.TEXTURE_CUBE_MAP,E);let be;if(ke){H&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ze,Ze.width,Ze.height);for(let ue=0;ue<6;ue++){be=Me[ue].mipmaps;for(let Be=0;Be<be.length;Be++){let st=be[Be];E.format!==Sn?qe!==null?H?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,st.width,st.height,qe,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,ze,st.width,st.height,0,st.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,st.width,st.height,qe,we,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,ze,st.width,st.height,0,qe,we,st.data)}}}else{if(be=E.mipmaps,H&&Pe){be.length>0&&Ce++;let ue=nt(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ze,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(fe){H?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Me[ue].width,Me[ue].height,qe,we,Me[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ze,Me[ue].width,Me[ue].height,0,qe,we,Me[ue].data);for(let Be=0;Be<be.length;Be++){let Lt=be[Be].image[ue].image;H?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,Lt.width,Lt.height,qe,we,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,ze,Lt.width,Lt.height,0,qe,we,Lt.data)}}else{H?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,qe,we,Me[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ze,qe,we,Me[ue]);for(let Be=0;Be<be.length;Be++){let st=be[Be];H?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,qe,we,st.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,ze,qe,we,st.image[ue])}}}y(E)&&g(i.TEXTURE_CUBE_MAP),se.__version=de.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ue(N,E,J,ce,de,se){let We=o.convert(J.format,J.colorSpace),Re=o.convert(J.type),Ve=I(J.internalFormat,We,Re,J.colorSpace),ke=n.get(E),fe=n.get(J);if(fe.__renderTarget=E,!ke.__hasExternalTextures){let Me=Math.max(1,E.width>>se),Ze=Math.max(1,E.height>>se);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,se,Ve,Me,Ze,E.depth,0,We,Re,null):t.texImage2D(de,se,Ve,Me,Ze,0,We,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Fe(E)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,de,fe.__webglTexture,0,mt(E)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,de,fe.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(N,E,J){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let ce=E.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,se=D(E.stencilBuffer,de),We=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=mt(E);Fe(E)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,se,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,se,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,N)}else{let ce=E.textures;for(let de=0;de<ce.length;de++){let se=ce[de],We=o.convert(se.format,se.colorSpace),Re=o.convert(se.type),Ve=I(se.internalFormat,We,Re,se.colorSpace),ke=mt(E);J&&Fe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ve,E.width,E.height):Fe(E)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Ve,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(E.depthTexture);ce.__renderTarget=E,(!ce.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),re(E.depthTexture,0);let de=ce.__webglTexture,se=mt(E);if(E.depthTexture.format===Br)Fe(E)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(E.depthTexture.format===Jr)Fe(E)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ft(N){let E=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ce=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=ce}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let ce=N.texture.mipmaps;ce&&ce.length>0?$e(E.__webglFramebuffer[0],N):$e(E.__webglFramebuffer,N)}else if(J){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=i.createRenderbuffer(),at(E.__webglDepthbuffer[ce],N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,se)}}else{let ce=N.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),at(E.__webglDepthbuffer,N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(N,E,J){let ce=n.get(N);E!==void 0&&Ue(ce.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ft(N)}function ct(N){let E=N.texture,J=n.get(N),ce=n.get(E);N.addEventListener("dispose",G);let de=N.textures,se=N.isWebGLCubeRenderTarget===!0,We=de.length>1;if(We||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=E.version,c.memory.textures++),se){J.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[Re]=[];for(let Ve=0;Ve<E.mipmaps.length;Ve++)J.__webglFramebuffer[Re][Ve]=i.createFramebuffer()}else J.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let Re=0;Re<E.mipmaps.length;Re++)J.__webglFramebuffer[Re]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(We)for(let Re=0,Ve=de.length;Re<Ve;Re++){let ke=n.get(de[Re]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),c.memory.textures++)}if(N.samples>0&&Fe(N)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Re=0;Re<de.length;Re++){let Ve=de[Re];J.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Re]);let ke=o.convert(Ve.format,Ve.colorSpace),fe=o.convert(Ve.type),Me=I(Ve.internalFormat,ke,fe,Ve.colorSpace,N.isXRRenderTarget===!0),Ze=mt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Me,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,J.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),at(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),lt(i.TEXTURE_CUBE_MAP,E);for(let Re=0;Re<6;Re++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ve=0;Ve<E.mipmaps.length;Ve++)Ue(J.__webglFramebuffer[Re][Ve],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ve);else Ue(J.__webglFramebuffer[Re],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);y(E)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Re=0,Ve=de.length;Re<Ve;Re++){let ke=de[Re],fe=n.get(ke),Me=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Me=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,fe.__webglTexture),lt(Me,ke),Ue(J.__webglFramebuffer,N,ke,i.COLOR_ATTACHMENT0+Re,Me,0),y(ke)&&g(Me)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Re=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ce.__webglTexture),lt(Re,E),E.mipmaps&&E.mipmaps.length>0)for(let Ve=0;Ve<E.mipmaps.length;Ve++)Ue(J.__webglFramebuffer[Ve],N,E,i.COLOR_ATTACHMENT0,Re,Ve);else Ue(J.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Re,0);y(E)&&g(Re),t.unbindTexture()}N.depthBuffer&&ft(N)}function It(N){let E=N.textures;for(let J=0,ce=E.length;J<ce;J++){let de=E[J];if(y(de)){let se=F(N),We=n.get(de).__webglTexture;t.bindTexture(se,We),g(se),t.unbindTexture()}}}let z=[],He=[];function Qe(N){if(N.samples>0){if(Fe(N)===!1){let E=N.textures,J=N.width,ce=N.height,de=i.COLOR_BUFFER_BIT,se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(N),Re=E.length>1;if(Re)for(let ke=0;ke<E.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);let Ve=N.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let ke=0;ke<E.length;ke++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[ke]);let fe=n.get(E[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,J,ce,0,0,J,ce,de,i.NEAREST),f===!0&&(z.length=0,He.length=0,z.push(i.COLOR_ATTACHMENT0+ke),N.depthBuffer&&N.resolveDepthBuffer===!1&&(z.push(se),He.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,He)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let ke=0;ke<E.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,We.__webglColorRenderbuffer[ke]);let fe=n.get(E[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&f){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function mt(N){return Math.min(s.maxSamples,N.samples)}function Fe(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ee(N){let E=c.render.frame;m.get(N)!==E&&(m.set(N,E),N.update())}function _e(N,E){let J=N.colorSpace,ce=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==jn&&J!==wi&&(yt.getTransfer(J)===Pt?(ce!==Sn||de!==In)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",J)),E}function nt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.setTexture2D=re,this.setTexture2DArray=V,this.setTexture3D=le,this.setTextureCube=Q,this.rebindTextures=Gt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Fe}function GS(i,e){function t(n,s=wi){let o,c=yt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Dc)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===Sn)return i.RGBA;if(n===Br)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===Do)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===$s||n===qs)if(c===Pt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ws)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ws)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===No||n===Oo||n===ko)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Uo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bo||n===zo||n===Vo)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Bo||n===zo)return c===Pt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Vo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===Go||n===Wo||n===Xo||n===$o||n===qo||n===Yo||n===jo||n===Zo||n===Jo||n===Ko||n===Qo||n===el||n===tl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ho)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===rl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===nl)return c===Pt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===al||n===ol||n===ll)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===sl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===al)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var WS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XS=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ps(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new On({vertexShader:WS,fragmentShader:XS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends ri{constructor(e,t){super();let n=this,s=null,o=1,c=null,h="local-floor",f=1,d=null,m=null,x=null,_=null,b=null,T=null,S=typeof XRWebGLBinding<"u",y=new rh,g={},F=t.getContextAttributes(),I=null,D=null,O=[],L=[],G=new je,k=null,P=new Xt;P.viewport=new Mt;let C=new Xt;C.viewport=new Mt;let B=[P,C],Y=new po,K=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let pe=O[ie];return pe===void 0&&(pe=new Xr,O[ie]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ie){let pe=O[ie];return pe===void 0&&(pe=new Xr,O[ie]=pe),pe.getGripSpace()},this.getHand=function(ie){let pe=O[ie];return pe===void 0&&(pe=new Xr,O[ie]=pe),pe.getHandSpace()};function re(ie){let pe=L.indexOf(ie.inputSource);if(pe===-1)return;let Ue=O[pe];Ue!==void 0&&(Ue.update(ie.inputSource,ie.frame,d||c),Ue.dispatchEvent({type:ie.type,data:ie.inputSource}))}function V(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",le);for(let ie=0;ie<O.length;ie++){let pe=L[ie];pe!==null&&(L[ie]=null,O[ie].disconnect(pe))}K=null,te=null,y.reset();for(let ie in g)delete g[ie];e.setRenderTarget(I),b=null,_=null,x=null,s=null,D=null,vt.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(G.width,G.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){o=ie,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){h=ie,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(ie){d=ie},this.getBaseLayer=function(){return _!==null?_:b},this.getBinding=function(){return x===null&&S&&(x=new XRWebGLBinding(s,t)),x},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",V),s.addEventListener("inputsourceschange",le),F.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(G),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,at=null,$e=null;F.depth&&($e=F.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=F.stencil?Jr:Br,at=F.stencil?Zr:Wi);let ft={colorFormat:t.RGBA8,depthFormat:$e,scaleFactor:o};x=this.getBinding(),_=x.createProjectionLayer(ft),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new Un(_.textureWidth,_.textureHeight,{format:Sn,type:In,depthTexture:new Rs(_.textureWidth,_.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:F.stencil,colorSpace:e.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{let Ue={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:o};b=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),D=new Un(b.framebufferWidth,b.framebufferHeight,{format:Sn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(f),d=null,c=await s.requestReferenceSpace(h),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function le(ie){for(let pe=0;pe<ie.removed.length;pe++){let Ue=ie.removed[pe],at=L.indexOf(Ue);at>=0&&(L[at]=null,O[at].disconnect(Ue))}for(let pe=0;pe<ie.added.length;pe++){let Ue=ie.added[pe],at=L.indexOf(Ue);if(at===-1){for(let ft=0;ft<O.length;ft++)if(ft>=L.length){L.push(Ue),at=ft;break}else if(L[ft]===null){L[ft]=Ue,at=ft;break}if(at===-1)break}let $e=O[at];$e&&$e.connect(Ue)}}let Q=new W,Se=new W;function $(ie,pe,Ue){Q.setFromMatrixPosition(pe.matrixWorld),Se.setFromMatrixPosition(Ue.matrixWorld);let at=Q.distanceTo(Se),$e=pe.projectionMatrix.elements,ft=Ue.projectionMatrix.elements,Gt=$e[14]/($e[10]-1),ct=$e[14]/($e[10]+1),It=($e[9]+1)/$e[5],z=($e[9]-1)/$e[5],He=($e[8]-1)/$e[0],Qe=(ft[8]+1)/ft[0],mt=Gt*He,Fe=Gt*Qe,Ee=at/(-He+Qe),_e=Ee*-He;if(pe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(_e),ie.translateZ(Ee),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),$e[10]===-1)ie.projectionMatrix.copy(pe.projectionMatrix),ie.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let nt=Gt+Ee,N=ct+Ee,E=mt-_e,J=Fe+(at-_e),ce=It*ct/N*nt,de=z*ct/N*nt;ie.projectionMatrix.makePerspective(E,J,ce,de,nt,N),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function Xe(ie,pe){pe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(pe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let pe=ie.near,Ue=ie.far;y.texture!==null&&(y.depthNear>0&&(pe=y.depthNear),y.depthFar>0&&(Ue=y.depthFar)),Y.near=C.near=P.near=pe,Y.far=C.far=P.far=Ue,(K!==Y.near||te!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),K=Y.near,te=Y.far),Y.layers.mask=ie.layers.mask|6,P.layers.mask=Y.layers.mask&3,C.layers.mask=Y.layers.mask&5;let at=ie.parent,$e=Y.cameras;Xe(Y,at);for(let ft=0;ft<$e.length;ft++)Xe($e[ft],at);$e.length===2?$(Y,P,C):Y.projectionMatrix.copy(P.projectionMatrix),lt(ie,Y,at)};function lt(ie,pe,Ue){Ue===null?ie.matrix.copy(pe.matrixWorld):(ie.matrix.copy(Ue.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(pe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(pe.projectionMatrix),ie.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=or*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(_===null&&b===null))return f},this.setFoveation=function(ie){f=ie,_!==null&&(_.fixedFoveation=ie),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=ie)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Y)},this.getCameraTexture=function(ie){return g[ie]};let bt=null;function Et(ie,pe){if(m=pe.getViewerPose(d||c),T=pe,m!==null){let Ue=m.views;b!==null&&(e.setRenderTargetFramebuffer(D,b.framebuffer),e.setRenderTarget(D));let at=!1;Ue.length!==Y.cameras.length&&(Y.cameras.length=0,at=!0);for(let ct=0;ct<Ue.length;ct++){let It=Ue[ct],z=null;if(b!==null)z=b.getViewport(It);else{let Qe=x.getViewSubImage(_,It);z=Qe.viewport,ct===0&&(e.setRenderTargetTextures(D,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(D))}let He=B[ct];He===void 0&&(He=new Xt,He.layers.enable(ct),He.viewport=new Mt,B[ct]=He),He.matrix.fromArray(It.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(It.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(z.x,z.y,z.width,z.height),ct===0&&(Y.matrix.copy(He.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),at===!0&&Y.cameras.push(He)}let $e=s.enabledFeatures;if($e&&$e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){x=n.getBinding();let ct=x.getDepthInformation(Ue[0]);ct&&ct.isValid&&ct.texture&&y.init(ct,s.renderState)}if($e&&$e.includes("camera-access")&&S){e.state.unbindTexture(),x=n.getBinding();for(let ct=0;ct<Ue.length;ct++){let It=Ue[ct].camera;if(It){let z=g[It];z||(z=new Ps,g[It]=z);let He=x.getCameraImage(It);z.sourceTexture=He}}}}for(let Ue=0;Ue<O.length;Ue++){let at=L[Ue],$e=O[Ue];at!==null&&$e!==void 0&&$e.update(at,pe,d||c)}bt&&bt(ie,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),T=null}let vt=new qd;vt.setAnimationLoop(Et),this.setAnimationLoop=function(ie){bt=ie},this.dispose=function(){}}},_r=new Nn,$S=new wt;function qS(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,Gc(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function s(y,g,F,I,D){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(y,g):g.isMeshToonMaterial?(o(y,g),x(y,g)):g.isMeshPhongMaterial?(o(y,g),m(y,g)):g.isMeshStandardMaterial?(o(y,g),_(y,g),g.isMeshPhysicalMaterial&&b(y,g,D)):g.isMeshMatcapMaterial?(o(y,g),T(y,g)):g.isMeshDepthMaterial?o(y,g):g.isMeshDistanceMaterial?(o(y,g),S(y,g)):g.isMeshNormalMaterial?o(y,g):g.isLineBasicMaterial?(c(y,g),g.isLineDashedMaterial&&h(y,g)):g.isPointsMaterial?f(y,g,F,I):g.isSpriteMaterial?d(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===gn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===gn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let F=e.get(g),I=F.envMap,D=F.envMapRotation;I&&(y.envMap.value=I,_r.copy(D),_r.x*=-1,_r.y*=-1,_r.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),y.envMapRotation.value.setFromMatrix4($S.makeRotationFromEuler(_r)),y.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function h(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function f(y,g,F,I){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*F,y.scale.value=I*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function d(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function m(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function x(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function _(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function b(y,g,F){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=F.texture,y.transmissionSamplerSize.value.set(F.width,F.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,g){g.matcap&&(y.matcap.value=g.matcap)}function S(y,g){let F=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(F.matrixWorld),y.nearDistance.value=F.shadow.camera.near,y.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function YS(i,e,t,n){let s={},o={},c=[],h=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(F,I){let D=I.program;n.uniformBlockBinding(F,D)}function d(F,I){let D=s[F.id];D===void 0&&(T(F),D=m(F),s[F.id]=D,F.addEventListener("dispose",y));let O=I.program;n.updateUBOMapping(F,O);let L=e.render.frame;o[F.id]!==L&&(_(F),o[F.id]=L)}function m(F){let I=x();F.__bindingPointIndex=I;let D=i.createBuffer(),O=F.__size,L=F.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,O,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,D),D}function x(){for(let F=0;F<h;F++)if(c.indexOf(F)===-1)return c.push(F),F;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(F){let I=s[F.id],D=F.uniforms,O=F.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let L=0,G=D.length;L<G;L++){let k=Array.isArray(D[L])?D[L]:[D[L]];for(let P=0,C=k.length;P<C;P++){let B=k[P];if(b(B,L,P,O)===!0){let Y=B.__offset,K=Array.isArray(B.value)?B.value:[B.value],te=0;for(let re=0;re<K.length;re++){let V=K[re],le=S(V);typeof V=="number"||typeof V=="boolean"?(B.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,Y+te,B.__data)):V.isMatrix3?(B.__data[0]=V.elements[0],B.__data[1]=V.elements[1],B.__data[2]=V.elements[2],B.__data[3]=0,B.__data[4]=V.elements[3],B.__data[5]=V.elements[4],B.__data[6]=V.elements[5],B.__data[7]=0,B.__data[8]=V.elements[6],B.__data[9]=V.elements[7],B.__data[10]=V.elements[8],B.__data[11]=0):(V.toArray(B.__data,te),te+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function b(F,I,D,O){let L=F.value,G=I+"_"+D;if(O[G]===void 0)return typeof L=="number"||typeof L=="boolean"?O[G]=L:O[G]=L.clone(),!0;{let k=O[G];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return O[G]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function T(F){let I=F.uniforms,D=0,O=16;for(let G=0,k=I.length;G<k;G++){let P=Array.isArray(I[G])?I[G]:[I[G]];for(let C=0,B=P.length;C<B;C++){let Y=P[C],K=Array.isArray(Y.value)?Y.value:[Y.value];for(let te=0,re=K.length;te<re;te++){let V=K[te],le=S(V),Q=D%O,Se=Q%le.boundary,$=Q+Se;D+=Se,$!==0&&O-$<le.storage&&(D+=O-$),Y.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=D,D+=le.storage}}}let L=D%O;return L>0&&(D+=O-L),F.__size=D,F.__cache={},this}function S(F){let I={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(I.boundary=4,I.storage=4):F.isVector2?(I.boundary=8,I.storage=8):F.isVector3||F.isColor?(I.boundary=16,I.storage=12):F.isVector4?(I.boundary=16,I.storage=16):F.isMatrix3?(I.boundary=48,I.storage=48):F.isMatrix4?(I.boundary=64,I.storage=64):F.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):it("WebGLRenderer: Unsupported uniform value type.",F),I}function y(F){let I=F.target;I.removeEventListener("dispose",y);let D=c.indexOf(I.__bindingPointIndex);c.splice(D,1),i.deleteBuffer(s[I.id]),delete s[I.id],delete o[I.id]}function g(){for(let F in s)i.deleteBuffer(s[F]);c=[],s={},o={}}return{bind:f,update:d,dispose:g}}var jS=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ei=null;function ZS(){return Ei===null&&(Ei=new lr(jS,32,32,Do,Mi),Ei.minFilter=Rn,Ei.magFilter=Rn,Ei.wrapS=ii,Ei.wrapT=ii,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var fl=class{constructor(e={}){let{canvas:t=yd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=c;let T=new Set([Lo,Fo,Io]),S=new Set([In,Wi,jr,Zr,Co,Ro]),y=new Uint32Array(4),g=new Int32Array(4),F=null,I=null,D=[],O=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,G=!1;this._outputColorSpace=Cn;let k=0,P=0,C=null,B=-1,Y=null,K=new Mt,te=new Mt,re=null,V=new Ke(0),le=0,Q=t.width,Se=t.height,$=1,Xe=null,lt=null,bt=new Mt(0,0,Q,Se),Et=new Mt(0,0,Q,Se),vt=!1,ie=new qr,pe=!1,Ue=!1,at=new wt,$e=new W,ft=new Mt,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function It(){return C===null?$:1}let z=n;function He(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",Be,!1),z===null){let q="webgl2";if(z=He(q,R),z===null)throw He(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let Qe,mt,Fe,Ee,_e,nt,N,E,J,ce,de,se,We,Re,Ve,ke,fe,Me,Ze,qe,we,ze,H,Pe;function Ae(){Qe=new db(z),Qe.init(),ze=new GS(z,Qe),mt=new ib(z,Qe,e,ze),Fe=new VS(z,Qe),mt.reversedDepthBuffer&&_&&Fe.buffers.depth.setReversed(!0),Ee=new mb(z),_e=new CS,nt=new HS(z,Qe,Fe,_e,mt,ze,Ee),N=new sb(L),E=new ub(L),J=new v_(z),H=new tb(z,J),ce=new fb(z,J,Ee,H),de=new xb(z,ce,J,Ee),Ze=new gb(z,mt,nt),ke=new rb(_e),se=new AS(L,N,E,Qe,mt,H,ke),We=new qS(L,_e),Re=new PS,Ve=new NS(Qe),Me=new eb(L,N,E,Fe,de,b,f),fe=new BS(L,de,mt),Pe=new YS(z,Ee,mt,Fe),qe=new nb(z,Qe,Ee),we=new pb(z,Qe,Ee),Ee.programs=se.programs,L.capabilities=mt,L.extensions=Qe,L.properties=_e,L.renderLists=Re,L.shadowMap=fe,L.state=Fe,L.info=Ee}Ae();let Ce=new sh(L,z);this.xr=Ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=Qe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Qe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(Q,Se,!1))},this.getSize=function(R){return R.set(Q,Se)},this.setSize=function(R,q,ee=!0){if(Ce.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,Se=q,t.width=Math.floor(R*$),t.height=Math.floor(q*$),ee===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(Q*$,Se*$).floor()},this.setDrawingBufferSize=function(R,q,ee){Q=R,Se=q,$=ee,t.width=Math.floor(R*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(bt)},this.setViewport=function(R,q,ee,ne){R.isVector4?bt.set(R.x,R.y,R.z,R.w):bt.set(R,q,ee,ne),Fe.viewport(K.copy(bt).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(Et)},this.setScissor=function(R,q,ee,ne){R.isVector4?Et.set(R.x,R.y,R.z,R.w):Et.set(R,q,ee,ne),Fe.scissor(te.copy(Et).multiplyScalar($).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(R){Fe.setScissorTest(vt=R)},this.setOpaqueSort=function(R){Xe=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ee=!0){let ne=0;if(R){let j=!1;if(C!==null){let Te=C.texture.format;j=T.has(Te)}if(j){let Te=C.texture.type,De=S.has(Te),Oe=Me.getClearColor(),Le=Me.getClearAlpha(),et=Oe.r,tt=Oe.g,Ye=Oe.b;De?(y[0]=et,y[1]=tt,y[2]=Ye,y[3]=Le,z.clearBufferuiv(z.COLOR,0,y)):(g[0]=et,g[1]=tt,g[2]=Ye,g[3]=Le,z.clearBufferiv(z.COLOR,0,g))}else ne|=z.COLOR_BUFFER_BIT}q&&(ne|=z.DEPTH_BUFFER_BIT),ee&&(ne|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Me.dispose(),Re.dispose(),Ve.dispose(),_e.dispose(),N.dispose(),E.dispose(),de.dispose(),H.dispose(),Pe.dispose(),se.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ea),Ce.removeEventListener("sessionend",Ml),Kn.stop()};function be(R){R.preventDefault(),zc("WebGLRenderer: Context Lost."),G=!0}function ue(){zc("WebGLRenderer: Context Restored."),G=!1;let R=Ee.autoReset,q=fe.enabled,ee=fe.autoUpdate,ne=fe.needsUpdate,j=fe.type;Ae(),Ee.autoReset=R,fe.enabled=q,fe.autoUpdate=ee,fe.needsUpdate=ne,fe.type=j}function Be(R){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function st(R){let q=R.target;q.removeEventListener("dispose",st),Lt(q)}function Lt(R){Tt(R),_e.remove(R)}function Tt(R){let q=_e.get(R).programs;q!==void 0&&(q.forEach(function(ee){se.releaseProgram(ee)}),R.isShaderMaterial&&se.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ee,ne,j,Te){q===null&&(q=Gt);let De=j.isMesh&&j.matrixWorld.determinant()<0,Oe=El(R,q,ee,ne,j);Fe.setMaterial(ne,De);let Le=ee.index,et=1;if(ne.wireframe===!0){if(Le=ce.getWireframeAttribute(ee),Le===void 0)return;et=2}let tt=ee.drawRange,Ye=ee.attributes.position,Ne=tt.start*et,Ct=(tt.start+tt.count)*et;Te!==null&&(Ne=Math.max(Ne,Te.start*et),Ct=Math.min(Ct,(Te.start+Te.count)*et)),Le!==null?(Ne=Math.max(Ne,0),Ct=Math.min(Ct,Le.count)):Ye!=null&&(Ne=Math.max(Ne,0),Ct=Math.min(Ct,Ye.count));let Ot=Ct-Ne;if(Ot<0||Ot===1/0)return;H.setup(j,ne,Oe,ee,Le);let Rt,At=qe;if(Le!==null&&(Rt=J.get(Le),At=we,At.setIndex(Rt)),j.isMesh)ne.wireframe===!0?(Fe.setLineWidth(ne.wireframeLinewidth*It()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if(j.isLine){let Ge=ne.linewidth;Ge===void 0&&(Ge=1),Fe.setLineWidth(Ge*It()),j.isLineSegments?At.setMode(z.LINES):j.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else j.isPoints?At.setMode(z.POINTS):j.isSprite&&At.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Vr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))At.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ge=j._multiDrawStarts,Ut=j._multiDrawCounts,gt=j._multiDrawCount,fn=Le?J.get(Le).bytesPerElement:1,rn=_e.get(ne).currentProgram.getUniforms();for(let sn=0;sn<gt;sn++)rn.setValue(z,"_gl_DrawID",sn),At.render(Ge[sn]/fn,Ut[sn])}else if(j.isInstancedMesh)At.renderInstances(Ne,Ot,j.count);else if(ee.isInstancedBufferGeometry){let Ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ut=Math.min(ee.instanceCount,Ge);At.renderInstances(Ne,Ot,Ut)}else At.render(Ne,Ot)};function wn(R,q,ee){R.transparent===!0&&R.side===li&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,qi(R,q,ee),R.side=yi,R.needsUpdate=!0,qi(R,q,ee),R.side=li):qi(R,q,ee)}this.compile=function(R,q,ee=null){ee===null&&(ee=R),I=Ve.get(ee),I.init(q),O.push(I),ee.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(I.pushLight(j),j.castShadow&&I.pushShadow(j))}),R!==ee&&R.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(I.pushLight(j),j.castShadow&&I.pushShadow(j))}),I.setupLights();let ne=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Te=j.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){let Oe=Te[De];wn(Oe,ee,j),ne.add(Oe)}else wn(Te,ee,j),ne.add(Te)}),I=O.pop(),ne},this.compileAsync=function(R,q,ee=null){let ne=this.compile(R,q,ee);return new Promise(j=>{function Te(){if(ne.forEach(function(De){_e.get(De).currentProgram.isReady()&&ne.delete(De)}),ne.size===0){j(R);return}setTimeout(Te,10)}Qe.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let En=null;function Qs(R){En&&En(R)}function ea(){Kn.stop()}function Ml(){Kn.start()}let Kn=new qd;Kn.setAnimationLoop(Qs),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(R){En=R,Ce.setAnimationLoop(R),R===null?Kn.stop():Kn.start()},Ce.addEventListener("sessionstart",ea),Ce.addEventListener("sessionend",Ml),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(q),q=Ce.getCamera()),R.isScene===!0&&R.onBeforeRender(L,R,q,C),I=Ve.get(R,O.length),I.init(q),O.push(I),at.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ie.setFromProjectionMatrix(at,qn,q.reversedDepth),Ue=this.localClippingEnabled,pe=ke.init(this.clippingPlanes,Ue),F=Re.get(R,D.length),F.init(),D.push(F),Ce.enabled===!0&&Ce.isPresenting===!0){let Te=L.xr.getDepthSensingMesh();Te!==null&&Qn(Te,q,-1/0,L.sortObjects)}Qn(R,q,0,L.sortObjects),F.finish(),L.sortObjects===!0&&F.sort(Xe,lt),ct=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,ct&&Me.addToRenderList(F,R),this.info.render.frame++,pe===!0&&ke.beginShadows();let ee=I.state.shadowsArray;fe.render(ee,R,q),pe===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=F.opaque,j=F.transmissive;if(I.setupLights(),q.isArrayCamera){let Te=q.cameras;if(j.length>0)for(let De=0,Oe=Te.length;De<Oe;De++){let Le=Te[De];xe(ne,j,R,Le)}ct&&Me.render(R);for(let De=0,Oe=Te.length;De<Oe;De++){let Le=Te[De];wl(F,R,Le,Le.viewport)}}else j.length>0&&xe(ne,j,R,q),ct&&Me.render(R),wl(F,R,q);C!==null&&P===0&&(nt.updateMultisampleRenderTarget(C),nt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(L,R,q),H.resetDefaultState(),B=-1,Y=null,O.pop(),O.length>0?(I=O[O.length-1],pe===!0&&ke.setGlobalState(L.clippingPlanes,I.state.camera)):I=null,D.pop(),D.length>0?F=D[D.length-1]:F=null};function Qn(R,q,ee,ne){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)I.pushLight(R),R.castShadow&&I.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ie.intersectsSprite(R)){ne&&ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);let De=de.update(R),Oe=R.material;Oe.visible&&F.push(R,De,Oe,ee,ft.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ie.intersectsObject(R))){let De=de.update(R),Oe=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ft.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ft.copy(De.boundingSphere.center)),ft.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(Oe)){let Le=De.groups;for(let et=0,tt=Le.length;et<tt;et++){let Ye=Le[et],Ne=Oe[Ye.materialIndex];Ne&&Ne.visible&&F.push(R,De,Ne,ee,ft.z,Ye)}}else Oe.visible&&F.push(R,De,Oe,ee,ft.z,null)}}let Te=R.children;for(let De=0,Oe=Te.length;De<Oe;De++)Qn(Te[De],q,ee,ne)}function wl(R,q,ee,ne){let{opaque:j,transmissive:Te,transparent:De}=R;I.setupLightsView(ee),pe===!0&&ke.setGlobalState(L.clippingPlanes,ee),ne&&Fe.viewport(K.copy(ne)),j.length>0&&me(j,q,ee),Te.length>0&&me(Te,q,ee),De.length>0&&me(De,q,ee),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function xe(R,q,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;I.state.transmissionRenderTarget[ne.id]===void 0&&(I.state.transmissionRenderTarget[ne.id]=new Un(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Mi:In,minFilter:Gi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let Te=I.state.transmissionRenderTarget[ne.id],De=ne.viewport||K;Te.setSize(De.z*L.transmissionResolutionScale,De.w*L.transmissionResolutionScale);let Oe=L.getRenderTarget(),Le=L.getActiveCubeFace(),et=L.getActiveMipmapLevel();L.setRenderTarget(Te),L.getClearColor(V),le=L.getClearAlpha(),le<1&&L.setClearColor(16777215,.5),L.clear(),ct&&Me.render(ee);let tt=L.toneMapping;L.toneMapping=Zn;let Ye=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),I.setupLightsView(ne),pe===!0&&ke.setGlobalState(L.clippingPlanes,ne),me(R,ee,ne),nt.updateMultisampleRenderTarget(Te),nt.updateRenderTargetMipmap(Te),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ct=0,Ot=q.length;Ct<Ot;Ct++){let Rt=q[Ct],{object:At,geometry:Ge,material:Ut,group:gt}=Rt;if(Ut.side===li&&At.layers.test(ne.layers)){let fn=Ut.side;Ut.side=gn,Ut.needsUpdate=!0,Bn(At,ee,ne,Ge,Ut,gt),Ut.side=fn,Ut.needsUpdate=!0,Ne=!0}}Ne===!0&&(nt.updateMultisampleRenderTarget(Te),nt.updateRenderTargetMipmap(Te))}L.setRenderTarget(Oe,Le,et),L.setClearColor(V,le),Ye!==void 0&&(ne.viewport=Ye),L.toneMapping=tt}function me(R,q,ee){let ne=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Te=R.length;j<Te;j++){let De=R[j],{object:Oe,geometry:Le,group:et}=De,tt=De.material;tt.allowOverride===!0&&ne!==null&&(tt=ne),Oe.layers.test(ee.layers)&&Bn(Oe,q,ee,Le,tt,et)}}function Bn(R,q,ee,ne,j,Te){R.onBeforeRender(L,q,ee,ne,j,Te),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(L,q,ee,ne,R,Te),j.transparent===!0&&j.side===li&&j.forceSinglePass===!1?(j.side=gn,j.needsUpdate=!0,L.renderBufferDirect(ee,q,ne,j,R,Te),j.side=yi,j.needsUpdate=!0,L.renderBufferDirect(ee,q,ne,j,R,Te),j.side=li):L.renderBufferDirect(ee,q,ne,j,R,Te),R.onAfterRender(L,q,ee,ne,j,Te)}function qi(R,q,ee){q.isScene!==!0&&(q=Gt);let ne=_e.get(R),j=I.state.lights,Te=I.state.shadowsArray,De=j.state.version,Oe=se.getParameters(R,j.state,Te,q,ee),Le=se.getProgramCacheKey(Oe),et=ne.programs;ne.environment=R.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(R.isMeshStandardMaterial?E:N).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",st),et=new Map,ne.programs=et);let tt=et.get(Le);if(tt!==void 0){if(ne.currentProgram===tt&&ne.lightsStateVersion===De)return Dn(R,Oe),tt}else Oe.uniforms=se.getUniforms(R),R.onBeforeCompile(Oe,L),tt=se.acquireProgram(Oe,Le),et.set(Le,tt),ne.uniforms=Oe.uniforms;let Ye=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=ke.uniform),Dn(R,Oe),ne.needsLights=yr(R),ne.lightsStateVersion=De,ne.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.lightProbe.value=j.state.probe,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.directionalShadowMap.value=j.state.directionalShadowMap,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotShadowMap.value=j.state.spotShadowMap,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMap.value=j.state.pointShadowMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),ne.currentProgram=tt,ne.uniformsList=null,tt}function di(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=es.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Dn(R,q){let ee=_e.get(R);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function El(R,q,ee,ne,j){q.isScene!==!0&&(q=Gt),nt.resetTextureUnits();let Te=q.fog,De=ne.isMeshStandardMaterial?q.environment:null,Oe=C===null?L.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:jn,Le=(ne.isMeshStandardMaterial?E:N).get(ne.envMap||De),et=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,tt=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!ee.morphAttributes.position,Ne=!!ee.morphAttributes.normal,Ct=!!ee.morphAttributes.color,Ot=Zn;ne.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ot=L.toneMapping);let Rt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,At=Rt!==void 0?Rt.length:0,Ge=_e.get(ne),Ut=I.state.lights;if(pe===!0&&(Ue===!0||R!==Y)){let Kt=R===Y&&ne.id===B;ke.setState(ne,R,Kt)}let gt=!1;ne.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ut.state.version||Ge.outputColorSpace!==Oe||j.isBatchedMesh&&Ge.batching===!1||!j.isBatchedMesh&&Ge.batching===!0||j.isBatchedMesh&&Ge.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ge.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ge.instancing===!1||!j.isInstancedMesh&&Ge.instancing===!0||j.isSkinnedMesh&&Ge.skinning===!1||!j.isSkinnedMesh&&Ge.skinning===!0||j.isInstancedMesh&&Ge.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ge.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ge.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ge.instancingMorph===!1&&j.morphTexture!==null||Ge.envMap!==Le||ne.fog===!0&&Ge.fog!==Te||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ke.numPlanes||Ge.numIntersection!==ke.numIntersection)||Ge.vertexAlphas!==et||Ge.vertexTangents!==tt||Ge.morphTargets!==Ye||Ge.morphNormals!==Ne||Ge.morphColors!==Ct||Ge.toneMapping!==Ot||Ge.morphTargetsCount!==At)&&(gt=!0):(gt=!0,Ge.__version=ne.version);let fn=Ge.currentProgram;gt===!0&&(fn=qi(ne,q,j));let rn=!1,sn=!1,rt=!1,kt=fn.getUniforms(),nn=Ge.uniforms;if(Fe.useProgram(fn.program)&&(rn=!0,sn=!0,rt=!0),ne.id!==B&&(B=ne.id,sn=!0),rn||Y!==R){Fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),kt.setValue(z,"projectionMatrix",R.projectionMatrix),kt.setValue(z,"viewMatrix",R.matrixWorldInverse);let an=kt.map.cameraPosition;an!==void 0&&an.setValue(z,$e.setFromMatrixPosition(R.matrixWorld)),mt.logarithmicDepthBuffer&&kt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&kt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,sn=!0,rt=!0)}if(j.isSkinnedMesh){kt.setOptional(z,j,"bindMatrix"),kt.setOptional(z,j,"bindMatrixInverse");let Kt=j.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),kt.setValue(z,"boneTexture",Kt.boneTexture,nt))}j.isBatchedMesh&&(kt.setOptional(z,j,"batchingTexture"),kt.setValue(z,"batchingTexture",j._matricesTexture,nt),kt.setOptional(z,j,"batchingIdTexture"),kt.setValue(z,"batchingIdTexture",j._indirectTexture,nt),kt.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&kt.setValue(z,"batchingColorTexture",j._colorsTexture,nt));let _n=ee.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Ze.update(j,ee,fn),(sn||Ge.receiveShadow!==j.receiveShadow)&&(Ge.receiveShadow=j.receiveShadow,kt.setValue(z,"receiveShadow",j.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(nn.envMap.value=Le,nn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(nn.envMapIntensity.value=q.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=ZS()),sn&&(kt.setValue(z,"toneMappingExposure",L.toneMappingExposure),Ge.needsLights&&zn(nn,rt),Te&&ne.fog===!0&&We.refreshFogUniforms(nn,Te),We.refreshMaterialUniforms(nn,ne,$,Se,I.state.transmissionRenderTarget[R.id]),es.upload(z,di(Ge),nn,nt)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(es.upload(z,di(Ge),nn,nt),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&kt.setValue(z,"center",j.center),kt.setValue(z,"modelViewMatrix",j.modelViewMatrix),kt.setValue(z,"normalMatrix",j.normalMatrix),kt.setValue(z,"modelMatrix",j.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Kt=ne.uniformsGroups;for(let an=0,br=Kt.length;an<br;an++){let fi=Kt[an];Pe.update(fi,fn),Pe.bind(fi,fn)}}return fn}function zn(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function yr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,ee){let ne=_e.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),_e.get(R.texture).__webglTexture=q,_e.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ee=_e.get(R);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0};let Tl=z.createFramebuffer();this.setRenderTarget=function(R,q=0,ee=0){C=R,k=q,P=ee;let ne=!0,j=null,Te=!1,De=!1;if(R){let Le=_e.get(R);if(Le.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(z.FRAMEBUFFER,null),ne=!1;else if(Le.__webglFramebuffer===void 0)nt.setupRenderTarget(R);else if(Le.__hasExternalTextures)nt.rebindTextures(R,_e.get(R.texture).__webglTexture,_e.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(Le.__boundDepthTexture!==Ye){if(Ye!==null&&_e.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(R)}}let et=R.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(De=!0);let tt=_e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[q])?j=tt[q][ee]:j=tt[q],Te=!0):R.samples>0&&nt.useMultisampledRTT(R)===!1?j=_e.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?j=tt[ee]:j=tt,K.copy(R.viewport),te.copy(R.scissor),re=R.scissorTest}else K.copy(bt).multiplyScalar($).floor(),te.copy(Et).multiplyScalar($).floor(),re=vt;if(ee!==0&&(j=Tl),Fe.bindFramebuffer(z.FRAMEBUFFER,j)&&ne&&Fe.drawBuffers(R,j),Fe.viewport(K),Fe.scissor(te),Fe.setScissorTest(re),Te){let Le=_e.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,ee)}else if(De){let Le=q;for(let et=0;et<R.textures.length;et++){let tt=_e.get(R.textures[et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+et,tt.__webglTexture,ee,Le)}}else if(R!==null&&ee!==0){let Le=_e.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,ee)}B=-1},this.readRenderTargetPixels=function(R,q,ee,ne,j,Te,De,Oe=0){if(!(R&&R.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=_e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Le=Le[De]),Le){Fe.bindFramebuffer(z.FRAMEBUFFER,Le);try{let et=R.textures[Oe],tt=et.format,Ye=et.type;if(!mt.textureFormatReadable(tt)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Ye)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ne&&ee>=0&&ee<=R.height-j&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe),z.readPixels(q,ee,ne,j,ze.convert(tt),ze.convert(Ye),Te))}finally{let et=C!==null?_e.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(z.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(R,q,ee,ne,j,Te,De,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=_e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Le=Le[De]),Le)if(q>=0&&q<=R.width-ne&&ee>=0&&ee<=R.height-j){Fe.bindFramebuffer(z.FRAMEBUFFER,Le);let et=R.textures[Oe],tt=et.format,Ye=et.type;if(!mt.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ne),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe),z.readPixels(q,ee,ne,j,ze.convert(tt),ze.convert(Ye),0);let Ct=C!==null?_e.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(z.FRAMEBUFFER,Ct);let Ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bd(z,Ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ne),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.deleteBuffer(Ne),z.deleteSync(Ot),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ee=0){let ne=Math.pow(2,-ee),j=Math.floor(R.image.width*ne),Te=Math.floor(R.image.height*ne),De=q!==null?q.x:0,Oe=q!==null?q.y:0;nt.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,De,Oe,j,Te),Fe.unbindTexture()};let Al=z.createFramebuffer(),Vn=z.createFramebuffer();this.copyTextureToTexture=function(R,q,ee=null,ne=null,j=0,Te=null){Te===null&&(j!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=j,j=0):Te=0);let De,Oe,Le,et,tt,Ye,Ne,Ct,Ot,Rt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(ee!==null)De=ee.max.x-ee.min.x,Oe=ee.max.y-ee.min.y,Le=ee.isBox3?ee.max.z-ee.min.z:1,et=ee.min.x,tt=ee.min.y,Ye=ee.isBox3?ee.min.z:0;else{let _n=Math.pow(2,-j);De=Math.floor(Rt.width*_n),Oe=Math.floor(Rt.height*_n),R.isDataArrayTexture?Le=Rt.depth:R.isData3DTexture?Le=Math.floor(Rt.depth*_n):Le=1,et=0,tt=0,Ye=0}ne!==null?(Ne=ne.x,Ct=ne.y,Ot=ne.z):(Ne=0,Ct=0,Ot=0);let At=ze.convert(q.format),Ge=ze.convert(q.type),Ut;q.isData3DTexture?(nt.setTexture3D(q,0),Ut=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(nt.setTexture2DArray(q,0),Ut=z.TEXTURE_2D_ARRAY):(nt.setTexture2D(q,0),Ut=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let gt=z.getParameter(z.UNPACK_ROW_LENGTH),fn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),rn=z.getParameter(z.UNPACK_SKIP_PIXELS),sn=z.getParameter(z.UNPACK_SKIP_ROWS),rt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Rt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,et),z.pixelStorei(z.UNPACK_SKIP_ROWS,tt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ye);let kt=R.isDataArrayTexture||R.isData3DTexture,nn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let _n=_e.get(R),Kt=_e.get(q),an=_e.get(_n.__renderTarget),br=_e.get(Kt.__renderTarget);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,an.__webglFramebuffer),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,br.__webglFramebuffer);for(let fi=0;fi<Le;fi++)kt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(R).__webglTexture,j,Ye+fi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(q).__webglTexture,Te,Ot+fi)),z.blitFramebuffer(et,tt,De,Oe,Ne,Ct,De,Oe,z.DEPTH_BUFFER_BIT,z.NEAREST);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||_e.has(R)){let _n=_e.get(R),Kt=_e.get(q);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,Al),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Vn);for(let an=0;an<Le;an++)kt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_n.__webglTexture,j,Ye+an):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_n.__webglTexture,j),nn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.__webglTexture,Te,Ot+an):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Kt.__webglTexture,Te),j!==0?z.blitFramebuffer(et,tt,De,Oe,Ne,Ct,De,Oe,z.COLOR_BUFFER_BIT,z.NEAREST):nn?z.copyTexSubImage3D(Ut,Te,Ne,Ct,Ot+an,et,tt,De,Oe):z.copyTexSubImage2D(Ut,Te,Ne,Ct,et,tt,De,Oe);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else nn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ut,Te,Ne,Ct,Ot,De,Oe,Le,At,Ge,Rt.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,Te,Ne,Ct,Ot,De,Oe,Le,At,Rt.data):z.texSubImage3D(Ut,Te,Ne,Ct,Ot,De,Oe,Le,At,Ge,Rt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Te,Ne,Ct,De,Oe,At,Ge,Rt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Te,Ne,Ct,Rt.width,Rt.height,At,Rt.data):z.texSubImage2D(z.TEXTURE_2D,Te,Ne,Ct,De,Oe,At,Ge,Rt);z.pixelStorei(z.UNPACK_ROW_LENGTH,gt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,rn),z.pixelStorei(z.UNPACK_SKIP_ROWS,sn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,rt),Te===0&&q.generateMipmaps&&z.generateMipmap(Ut),Fe.unbindTexture()},this.initRenderTarget=function(R){_e.get(R).__webglFramebuffer===void 0&&nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?nt.setTextureCube(R,0):R.isData3DTexture?nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?nt.setTexture2DArray(R,0):nt.setTexture2D(R,0),Fe.unbindTexture()},this.resetState=function(){k=0,P=0,C=null,Fe.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var $i=class i{constructor(e,t,n,s,o="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement("div"),this.domElement.classList.add("controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("name"),i.nextNameID=i.nextNameID||0,this.$name.id="lil-gui-name-"+ ++i.nextNameID,this.$widget=document.createElement(o),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.innerHTML=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.object[this.property]=e,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},oh=class extends $i{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function lh(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),!!t&&"#"+t}var JS={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:lh,toHexString:lh},Js={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},KS={isPrimitive:!1,match:Array.isArray,fromHexString(i,e,t=1){let n=Js.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(255&n)/255*t},toHexString:([i,e,t],n=1)=>Js.toHexString(i*(n=255/n)<<16^e*n<<8^t*n<<0)},QS={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){let n=Js.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(255&n)/255*t},toHexString:({r:i,g:e,b:t},n=1)=>Js.toHexString(i*(n=255/n)<<16^e*n<<8^t*n<<0)},eM=[JS,Js,KS,QS],ch=class extends $i{constructor(e,t,n,s){var o;super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=(o=this.initialValue,eM.find(c=>c.match(o))),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{let c=lh(this.$text.value);c&&this._setValueFromHexString(c)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},Zs=class extends $i{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object)}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}},hh=class extends $i{constructor(e,t,n,s,o,c){super(e,t,n,"number"),this._initInput(),this.min(s),this.max(o);let h=c!==void 0;this.step(h?c:this._getImplicitStep(),h),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=100*t+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=m=>{let x=parseFloat(this.$input.value);isNaN(x)||(this._snapClampSetValue(x+m),this.$input.value=this.getValue())},t,n,s,o,c,h=!1,f=m=>{if(h){let x=m.clientX-t,_=m.clientY-n;Math.abs(_)>5?(m.preventDefault(),this.$input.blur(),h=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(x)>5&&d()}if(!h){let x=m.clientY-s;c-=x*this._step*this._arrowKeyMultiplier(m),o+c>this._max?c=this._max-o:o+c<this._min&&(c=this._min-o),this._snapClampSetValue(o+c)}s=m.clientY},d=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",f),window.removeEventListener("mouseup",d)};this.$input.addEventListener("input",()=>{let m=parseFloat(this.$input.value);isNaN(m)||(this._stepExplicit&&(m=this._snap(m)),this.setValue(this._clamp(m)))}),this.$input.addEventListener("keydown",m=>{m.code==="Enter"&&this.$input.blur(),m.code==="ArrowUp"&&(m.preventDefault(),e(this._step*this._arrowKeyMultiplier(m))),m.code==="ArrowDown"&&(m.preventDefault(),e(this._step*this._arrowKeyMultiplier(m)*-1))}),this.$input.addEventListener("wheel",m=>{this._inputFocused&&(m.preventDefault(),e(this._step*this._normalizeMouseWheel(m)))},{passive:!1}),this.$input.addEventListener("mousedown",m=>{t=m.clientX,n=s=m.clientY,h=!0,o=this.getValue(),c=0,window.addEventListener("mousemove",f),window.addEventListener("mouseup",d)}),this.$input.addEventListener("focus",()=>{this._inputFocused=!0}),this.$input.addEventListener("blur",()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");let e=_=>{let b=this.$slider.getBoundingClientRect(),T=(S=_,y=b.left,g=b.right,F=this._min,I=this._max,(S-y)/(g-y)*(I-F)+F);var S,y,g,F,I;this._snapClampSetValue(T)},t=_=>{e(_.clientX)},n=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",t),window.removeEventListener("mouseup",n)},s,o,c=!1,h=_=>{_.preventDefault(),this._setDraggingStyle(!0),e(_.touches[0].clientX),c=!1},f=_=>{if(c){let b=_.touches[0].clientX-s,T=_.touches[0].clientY-o;Math.abs(b)>Math.abs(T)?h(_):(window.removeEventListener("touchmove",f),window.removeEventListener("touchend",d))}else _.preventDefault(),e(_.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",f),window.removeEventListener("touchend",d)},m=this._callOnFinishChange.bind(this),x;this.$slider.addEventListener("mousedown",_=>{this._setDraggingStyle(!0),e(_.clientX),window.addEventListener("mousemove",t),window.addEventListener("mouseup",n)}),this.$slider.addEventListener("touchstart",_=>{_.touches.length>1||(this._hasScrollBar?(s=_.touches[0].clientX,o=_.touches[0].clientY,c=!0):h(_),window.addEventListener("touchmove",f,{passive:!1}),window.addEventListener("touchend",d))},{passive:!1}),this.$slider.addEventListener("wheel",_=>{if(Math.abs(_.deltaX)<Math.abs(_.deltaY)&&this._hasScrollBar)return;_.preventDefault();let b=this._normalizeMouseWheel(_)*this._step;this._snapClampSetValue(this.getValue()+b),this.$input.value=this.getValue(),clearTimeout(x),x=setTimeout(m,400)},{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle("lil-gui-"+t,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=Math.round(e/this._step)*this._step;return parseFloat(t.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},uh=class extends $i{constructor(e,t,n,s){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this._values=Array.isArray(s)?s:Object.values(s),this._names=Array.isArray(s)?s:Object.keys(s),this._names.forEach(o=>{let c=document.createElement("option");c.innerHTML=o,this.$select.appendChild(c)}),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.updateDisplay()}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.innerHTML=t===-1?e:this._names[t],this}},dh=class extends $i{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},Kd=!1,gl=class i{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:s,title:o="Controls",injectStyles:c=!0,touchStyles:h=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("div"),this.$title.classList.add("title"),this.$title.setAttribute("role","button"),this.$title.setAttribute("aria-expanded",!0),this.$title.setAttribute("tabindex",0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("keydown",f=>{f.code!=="Enter"&&f.code!=="Space"||(f.preventDefault(),this.$title.click())}),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(o),h&&this.domElement.classList.add("allow-touch-styles"),this.parent)return this.parent.children.push(this),this.parent.folders.push(this),void this.parent.$children.appendChild(this.domElement);this.domElement.classList.add("root"),!Kd&&c&&((function(f){let d=document.createElement("style");d.innerHTML=f;let m=document.querySelector("head link[rel=stylesheet], head style");m?document.head.insertBefore(d,m):document.head.appendChild(d)})('.lil-gui{--background-color:#1f1f1f;--text-color:#ebebeb;--title-background-color:#111;--title-text-color:#ebebeb;--widget-color:#424242;--hover-color:#4f4f4f;--focus-color:#595959;--number-color:#2cc9ff;--string-color:#a2db3c;--font-size:11px;--input-font-size:11px;--font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--font-family-mono:Menlo,Monaco,Consolas,"Droid Sans Mono",monospace;--padding:4px;--spacing:4px;--widget-height:20px;--name-width:45%;--slider-knob-width:2px;--slider-input-width:27%;--color-input-width:27%;--slider-input-min-width:45px;--color-input-min-width:45px;--folder-indent:7px;--widget-padding:0 0 0 3px;--widget-border-radius:2px;--checkbox-size:calc(var(--widget-height)*0.75);--scrollbar-width:5px;background-color:var(--background-color);color:var(--text-color);font-family:var(--font-family);font-size:var(--font-size);font-style:normal;font-weight:400;line-height:1;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lil-gui,.lil-gui *{box-sizing:border-box;margin:0;padding:0}.lil-gui.root{display:flex;flex-direction:column;width:var(--width,245px)}.lil-gui.root>.title{background:var(--title-background-color);color:var(--title-text-color)}.lil-gui.root>.children{overflow-x:hidden;overflow-y:auto}.lil-gui.root>.children::-webkit-scrollbar{background:var(--background-color);height:var(--scrollbar-width);width:var(--scrollbar-width)}.lil-gui.root>.children::-webkit-scrollbar-thumb{background:var(--focus-color);border-radius:var(--scrollbar-width)}.lil-gui.force-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}.lil-gui.autoPlace{max-height:100%;position:fixed;right:15px;top:0;z-index:1001}.lil-gui .controller{align-items:center;display:flex;margin:var(--spacing) 0;padding:0 var(--padding)}.lil-gui .controller.disabled{opacity:.5}.lil-gui .controller.disabled,.lil-gui .controller.disabled *{pointer-events:none!important}.lil-gui .controller>.name{flex-shrink:0;line-height:var(--widget-height);min-width:var(--name-width);padding-right:var(--spacing);white-space:pre}.lil-gui .controller .widget{align-items:center;display:flex;min-height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.string input{color:var(--string-color)}.lil-gui .controller.boolean .widget{cursor:pointer}.lil-gui .controller.color .display{border-radius:var(--widget-border-radius);height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.color input[type=color]{cursor:pointer;height:100%;opacity:0;width:100%}.lil-gui .controller.color input[type=text]{flex-shrink:0;font-family:var(--font-family-mono);margin-left:var(--spacing);min-width:var(--color-input-min-width);width:var(--color-input-width)}.lil-gui .controller.option select{max-width:100%;opacity:0;position:absolute;width:100%}.lil-gui .controller.option .display{background:var(--widget-color);border-radius:var(--widget-border-radius);height:var(--widget-height);line-height:var(--widget-height);max-width:100%;overflow:hidden;padding-left:.55em;padding-right:1.75em;pointer-events:none;position:relative;word-break:break-all}.lil-gui .controller.option .display.active{background:var(--focus-color)}.lil-gui .controller.option .display:after{bottom:0;content:"\u2195";font-family:lil-gui;padding-right:.375em;position:absolute;right:0;top:0}.lil-gui .controller.option .widget,.lil-gui .controller.option select{cursor:pointer}.lil-gui .controller.number input{color:var(--number-color)}.lil-gui .controller.number.hasSlider input{flex-shrink:0;margin-left:var(--spacing);min-width:var(--slider-input-min-width);width:var(--slider-input-width)}.lil-gui .controller.number .slider{background-color:var(--widget-color);border-radius:var(--widget-border-radius);cursor:ew-resize;height:var(--widget-height);overflow:hidden;padding-right:var(--slider-knob-width);touch-action:pan-y;width:100%}.lil-gui .controller.number .slider.active{background-color:var(--focus-color)}.lil-gui .controller.number .slider.active .fill{opacity:.95}.lil-gui .controller.number .fill{border-right:var(--slider-knob-width) solid var(--number-color);box-sizing:content-box;height:100%}.lil-gui-dragging .lil-gui{--hover-color:var(--widget-color)}.lil-gui-dragging *{cursor:ew-resize!important}.lil-gui-dragging.lil-gui-vertical *{cursor:ns-resize!important}.lil-gui .title{--title-height:calc(var(--widget-height) + var(--spacing)*1.25);-webkit-tap-highlight-color:transparent;text-decoration-skip:objects;cursor:pointer;font-weight:600;height:var(--title-height);line-height:calc(var(--title-height) - 4px);outline:none;padding:0 var(--padding)}.lil-gui .title:before{content:"\u25BE";display:inline-block;font-family:lil-gui;padding-right:2px}.lil-gui .title:active{background:var(--title-background-color);opacity:.75}.lil-gui.root>.title:focus{text-decoration:none!important}.lil-gui.closed>.title:before{content:"\u25B8"}.lil-gui.closed>.children{opacity:0;transform:translateY(-7px)}.lil-gui.closed:not(.transition)>.children{display:none}.lil-gui.transition>.children{overflow:hidden;pointer-events:none;transition-duration:.3s;transition-property:height,opacity,transform;transition-timing-function:cubic-bezier(.2,.6,.35,1)}.lil-gui .children:empty:before{content:"Empty";display:block;font-style:italic;height:var(--widget-height);line-height:var(--widget-height);margin:var(--spacing) 0;opacity:.5;padding:0 var(--padding)}.lil-gui.root>.children>.lil-gui>.title{border-width:0;border-bottom:1px solid var(--widget-color);border-left:0 solid var(--widget-color);border-right:0 solid var(--widget-color);border-top:1px solid var(--widget-color);transition:border-color .3s}.lil-gui.root>.children>.lil-gui.closed>.title{border-bottom-color:transparent}.lil-gui+.controller{border-top:1px solid var(--widget-color);margin-top:0;padding-top:var(--spacing)}.lil-gui .lil-gui .lil-gui>.title{border:none}.lil-gui .lil-gui .lil-gui>.children{border:none;border-left:2px solid var(--widget-color);margin-left:var(--folder-indent)}.lil-gui .lil-gui .controller{border:none}.lil-gui input{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:0;border-radius:var(--widget-border-radius);color:var(--text-color);font-family:var(--font-family);font-size:var(--input-font-size);height:var(--widget-height);outline:none;width:100%}.lil-gui input:disabled{opacity:1}.lil-gui input[type=number],.lil-gui input[type=text]{padding:var(--widget-padding)}.lil-gui input[type=number]:focus,.lil-gui input[type=text]:focus{background:var(--focus-color)}.lil-gui input::-webkit-inner-spin-button,.lil-gui input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.lil-gui input[type=number]{-moz-appearance:textfield}.lil-gui input[type=checkbox]{appearance:none;-webkit-appearance:none;border-radius:var(--widget-border-radius);cursor:pointer;height:var(--checkbox-size);text-align:center;width:var(--checkbox-size)}.lil-gui input[type=checkbox]:checked:before{content:"\u2713";font-family:lil-gui;font-size:var(--checkbox-size);line-height:var(--checkbox-size)}.lil-gui button{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:1px solid var(--widget-color);border-radius:var(--widget-border-radius);color:var(--text-color);cursor:pointer;font-family:var(--font-family);font-size:var(--font-size);height:var(--widget-height);line-height:calc(var(--widget-height) - 4px);outline:none;text-align:center;text-transform:none;width:100%}.lil-gui button:active{background:var(--focus-color)}@font-face{font-family:lil-gui;src:url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff")}@media (pointer:coarse){.lil-gui.allow-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}}@media (hover:hover){.lil-gui .controller.color .display:hover:before{border:1px solid #fff9;border-radius:var(--widget-border-radius);bottom:0;content:" ";display:block;left:0;position:absolute;right:0;top:0}.lil-gui .controller.option .display.focus{background:var(--focus-color)}.lil-gui .controller.option .widget:hover .display{background:var(--hover-color)}.lil-gui .controller.number .slider:hover{background-color:var(--hover-color)}body:not(.lil-gui-dragging) .lil-gui .title:hover{background:var(--title-background-color);opacity:.85}.lil-gui .title:focus{text-decoration:underline var(--focus-color)}.lil-gui input:hover{background:var(--hover-color)}.lil-gui input:active{background:var(--focus-color)}.lil-gui input[type=checkbox]:focus{box-shadow:inset 0 0 0 1px var(--focus-color)}.lil-gui button:hover{background:var(--hover-color);border-color:var(--hover-color)}.lil-gui button:focus{border-color:var(--focus-color)}}'),Kd=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this.domElement.addEventListener("keydown",f=>f.stopPropagation()),this.domElement.addEventListener("keyup",f=>f.stopPropagation())}add(e,t,n,s,o){if(Object(n)===n)return new uh(this,e,t,n);let c=e[t];switch(typeof c){case"number":return new hh(this,e,t,n,s,o);case"boolean":return new oh(this,e,t);case"string":return new dh(this,e,t);case"function":return new Zs(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,c)}addColor(e,t,n=1){return new ch(this,e,t,n)}addFolder(e){return new i({parent:this,title:e})}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof Zs||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof Zs)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._closed=!e,this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");let n=o=>{o.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);let s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.innerHTML=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(t=>t.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};var Qd={type:"change"},ph={type:"start"},tf={type:"end"},xl=new Li,ef=new vn,tM=Math.cos(70*Hc.DEG2RAD),Jt=new W,Mn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fh=1e-6,_l=class extends Vs{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Hi.ROTATE,TWO:Hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new hn,this._lastTargetPosition=new W,this._quat=new hn().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new W,this._rotateStart=new je,this._rotateEnd=new je,this._rotateDelta=new je,this._panStart=new je,this._panEnd=new je,this._panDelta=new je,this._dollyStart=new je,this._dollyEnd=new je,this._dollyDelta=new je,this._dollyDirection=new W,this._mouse=new je,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iM.bind(this),this._onPointerDown=nM.bind(this),this._onPointerUp=rM.bind(this),this._onContextMenu=uM.bind(this),this._onMouseWheel=oM.bind(this),this._onKeyDown=lM.bind(this),this._onTouchStart=cM.bind(this),this._onTouchMove=hM.bind(this),this._onMouseDown=sM.bind(this),this._onMouseMove=aM.bind(this),this._interceptControlDown=dM.bind(this),this._interceptControlUp=fM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qd),this.update(),this.state=Ft.NONE}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let h=Jt.length();c=this._clampDistance(h*this._scale);let f=h-c;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),o=!!f}else if(this.object.isOrthographicCamera){let h=new W(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=f!==this.object.zoom;let d=new W(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(h),this.object.updateMatrixWorld(),c=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(xl.origin.copy(this.object.position),xl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xl.direction))<tM?this.object.lookAt(this.target):(ef.setFromNormalAndCoplanarPoint(this.object.up,this.target),xl.intersectPlane(ef,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fh||this._lastTargetPosition.distanceToSquared(this.target)>fh?(this.dispatchEvent(Qd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Jt.copy(s).sub(this.target);let o=Jt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,c=n.width,h=n.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(e.pageX+t.x)*.5,h=(e.pageY+t.y)*.5;this._updateZoomParameters(c,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new je,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function nM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function iM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function rM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tf),this.state=Ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function sM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ft.DOLLY;break;case Vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ft.ROTATE}break;case Vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(ph)}function aM(i){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function oM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(i.preventDefault(),this.dispatchEvent(ph),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(tf))}function lM(i){this.enabled!==!1&&this._handleKeyDown(i)}function cM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ft.TOUCH_ROTATE;break;case Hi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case Hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ft.TOUCH_DOLLY_PAN;break;case Hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(ph)}function hM(i){switch(this._trackPointer(i),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ft.NONE}}function uM(i){this.enabled!==!1&&i.preventDefault()}function dM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var vl=class{constructor(e,t,n,s,o){this.scene=e,this.renderer=t,this.camera=n,this.mousePos=new je,this.raycaster=new Bs,this.raycaster.params.Line.threshold=.1,this.grabDistance=0,this.active=!1,this.physicsObject=null,this.controls=o,this.arrow=new zs(new W(0,1,0),new W(0,0,0),15,6710886),this.arrow.setLength(15,3,1),this.scene.add(this.arrow),this.arrow.line.material.transparent=!0,this.arrow.cone.material.transparent=!0,this.arrow.line.material.opacity=.5,this.arrow.cone.material.opacity=.5,this.arrow.visible=!1,this.previouslySelected=null,this.higlightColor=16711680,this.localHit=new W,this.worldHit=new W,this.currentWorld=new W,s.addEventListener("pointerdown",this.onPointer.bind(this),!0),document.addEventListener("pointermove",this.onPointer.bind(this),!0),document.addEventListener("pointerup",this.onPointer.bind(this),!0),document.addEventListener("pointerout",this.onPointer.bind(this),!0),s.addEventListener("dblclick",this.onPointer.bind(this),!1)}updateRaycaster(e,t){var n=this.renderer.domElement.getBoundingClientRect();this.mousePos.x=(e-n.left)/n.width*2-1,this.mousePos.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.mousePos,this.camera)}start(e,t){this.physicsObject=null,this.updateRaycaster(e,t);let n=this.raycaster.intersectObjects(this.scene.children);for(let s=0;s<n.length;s++){let o=n[s].object;if(o.bodyID&&o.bodyID>0){this.physicsObject=o,this.grabDistance=n[0].distance;let c=this.raycaster.ray.origin.clone();c.addScaledVector(this.raycaster.ray.direction,this.grabDistance),this.arrow.position.copy(c),this.active=!0,this.controls.enabled=!1,this.localHit=o.worldToLocal(c.clone()),this.worldHit.copy(c),this.currentWorld.copy(c),this.arrow.visible=!0;break}}}move(e,t){if(this.active){this.updateRaycaster(e,t);let n=this.raycaster.ray.origin.clone();n.addScaledVector(this.raycaster.ray.direction,this.grabDistance),this.currentWorld.copy(n),this.update(),this.physicsObject!=null}}update(){this.worldHit&&this.localHit&&this.currentWorld&&this.arrow&&this.physicsObject&&(this.worldHit.copy(this.localHit),this.physicsObject.localToWorld(this.worldHit),this.arrow.position.copy(this.worldHit),this.arrow.setDirection(this.currentWorld.clone().sub(this.worldHit).normalize()),this.arrow.setLength(this.currentWorld.clone().sub(this.worldHit).length()))}end(e){this.physicsObject=null,this.active=!1,this.controls.enabled=!0,this.arrow.visible=!1,this.mouseDown=!1}onPointer(e){e.type=="pointerdown"?(this.start(e.clientX,e.clientY),this.mouseDown=!0):e.type=="pointermove"&&this.mouseDown?this.active&&this.move(e.clientX,e.clientY):e.type=="pointerup"&&this.end(e),e.type=="dblclick"&&(this.start(e.clientX,e.clientY),this.doubleClick=!0,this.physicsObject?this.physicsObject==this.previouslySelected?(this.physicsObject.material.emissive.setHex(0),this.previouslySelected=null):(this.previouslySelected&&this.previouslySelected.material.emissive.setHex(0),this.physicsObject.material.emissive.setHex(this.higlightColor),this.previouslySelected=this.physicsObject):this.previouslySelected&&(this.previouslySelected.material.emissive.setHex(0),this.previouslySelected=null))}};var yl=class i extends tn{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Xt;let n=this,s=t.color!==void 0?new Ke(t.color):new Ke(8355711),o=t.textureWidth||1024,c=t.textureHeight||1024,h=t.clipBias||0,f=t.shader||i.ReflectorShader,d=t.multisample!==void 0?t.multisample:4,m=t.texture||void 0,x=new vn,_=new W,b=new W,T=new W,S=new wt,y=new W(0,0,-1),g=new Mt,F=new W,I=new W,D=new Mt,O=new wt,L=this.camera,G=new Un(o,c,{samples:d,type:Mi});this.material=new Oi({map:m}),this.material.uniforms={tDiffuse:{value:G.texture},textureMatrix:{value:O}},this.material.onBeforeCompile=k=>{let P=k.vertexShader.indexOf("void main() {");k.vertexShader=k.vertexShader.slice(0,P)+`
uniform mat4 textureMatrix;
varying vec4 vUv3;
`+k.vertexShader.slice(P-1,-1)+"	vUv3 = textureMatrix * vec4( position, 1.0 ); }",P=k.fragmentShader.indexOf("void main() {"),k.fragmentShader=`
uniform sampler2D tDiffuse; 
 varying vec4 vUv3;
`+k.fragmentShader.slice(0,P)+k.fragmentShader.slice(P-1,-1)+`	gl_FragColor = vec4( mix( texture2DProj( tDiffuse,  vUv3 ).rgb, gl_FragColor.rgb , 0.5), 1.0 );
				}`,k.uniforms.tDiffuse={value:G.texture},k.uniforms.textureMatrix={value:O},this.material.uniforms=k.uniforms,this.material.userData.shader=k},this.receiveShadow=!0,this.onBeforeRender=function(k,P,C){if(b.setFromMatrixPosition(n.matrixWorld),T.setFromMatrixPosition(C.matrixWorld),S.extractRotation(n.matrixWorld),_.set(0,0,1),_.applyMatrix4(S),F.subVectors(b,T),F.dot(_)>0)return;F.reflect(_).negate(),F.add(b),S.extractRotation(C.matrixWorld),y.set(0,0,-1),y.applyMatrix4(S),y.add(T),I.subVectors(b,y),I.reflect(_).negate(),I.add(b),L.position.copy(F),L.up.set(0,1,0),L.up.applyMatrix4(S),L.up.reflect(_),L.lookAt(I),L.far=C.far,L.updateMatrixWorld(),L.projectionMatrix.copy(C.projectionMatrix),O.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),O.multiply(L.projectionMatrix),O.multiply(L.matrixWorldInverse),O.multiply(n.matrixWorld),x.setFromNormalAndCoplanarPoint(_,b),x.applyMatrix4(L.matrixWorldInverse),g.set(x.normal.x,x.normal.y,x.normal.z,x.constant);let B=L.projectionMatrix;D.x=(Math.sign(g.x)+B.elements[8])/B.elements[0],D.y=(Math.sign(g.y)+B.elements[9])/B.elements[5],D.z=-1,D.w=(1+B.elements[10])/B.elements[14],g.multiplyScalar(2/g.dot(D)),B.elements[2]=g.x,B.elements[6]=g.y,B.elements[10]=g.z+1-h,B.elements[14]=g.w,n.visible=!1;let Y=k.getRenderTarget(),K=k.xr.enabled,te=k.shadowMap.autoUpdate,re=k.outputColorSpace,V=k.toneMapping;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.outputColorSpace=jn,k.toneMapping=Zn,k.setRenderTarget(G),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(P,L),k.xr.enabled=K,k.shadowMap.autoUpdate=te,k.outputColorSpace=re,k.toneMapping=V,k.setRenderTarget(Y);let le=C.viewport;le!==void 0&&k.state.viewport(le),n.visible=!0},this.getRenderTarget=function(){return G},this.dispose=function(){G.dispose(),n.material.dispose()}}};async function mh(){this.scene.remove(this.scene.getObjectByName("MuJoCo Root")),[this.model,this.data,this.bodies,this.lights]=await gh(this.mujoco,this.params.scene,this),this.mujoco.mj_forward(this.model,this.data);for(let i=0;i<this.updateGUICallbacks.length;i++)this.updateGUICallbacks[i](this.model,this.data,this.params)}function nf(i){i.updateGUICallbacks.length=0,i.updateGUICallbacks.push((S,y,g)=>{i.camera.position.set(2,1.7,1.7),i.controls.target.set(0,.7,0),i.controls.update()});let e=mh.bind(i);i.gui.add(i.params,"scene",{Humanoid:"humanoid.xml",Cassie:"agility_cassie/scene.xml",Hammock:"hammock.xml",Balloons:"balloons.xml",Hand:"shadow_hand/scene_right.xml",Mug:"mug.xml",Tendon:"model_with_tendon.xml","Torture Model":"model.xml",Flex:"flex.xml",Car:"car.xml"}).name("Example Scene").onChange(e);let t="",n="",s=()=>{if(i.params.help){let S=document.createElement("div");S.style.position="absolute",S.style.top="10px",S.style.left="10px",S.style.color="white",S.style.font="normal 18px Arial",S.style.backgroundColor="rgba(0, 0, 0, 0.5)",S.style.padding="10px",S.style.borderRadius="10px",S.style.display="flex",S.style.flexDirection="column",S.style.alignItems="center",S.style.justifyContent="center",S.style.width="400px",S.style.height="400px",S.style.overflow="auto",S.style.zIndex="1000";let y=document.createElement("div");y.style.font="bold 24px Arial",y.innerHTML="",S.appendChild(y);let g=document.createElement("table");g.style.width="100%",g.style.marginTop="10px",S.appendChild(g);let F=document.createElement("tbody");g.appendChild(F);let I=document.createElement("tr");F.appendChild(I);let D=document.createElement("td");D.style.width="50%",D.style.textAlign="right",D.style.paddingRight="10px",I.appendChild(D);let O=document.createElement("td");O.style.width="50%",O.style.textAlign="left",O.style.paddingLeft="10px",I.appendChild(O);let L=document.createElement("div");L.innerHTML=n,D.appendChild(L);let G=document.createElement("div");G.innerHTML=t,O.appendChild(G);let k=document.createElement("button");k.innerHTML="Close",k.style.position="absolute",k.style.top="10px",k.style.right="10px",k.style.zIndex="1001",k.onclick=()=>{S.remove()},S.appendChild(k),document.body.appendChild(S)}else document.body.removeChild(document.body.lastChild)};document.addEventListener("keydown",S=>{S.key==="F1"&&(i.params.help=!i.params.help,s(),S.preventDefault())}),t+="F1<br>",n+="Help<br>";let o=i.gui.addFolder("Simulation"),c=o.add(i.params,"paused").name("Pause Simulation");c.onChange(S=>{if(S){let y=document.createElement("div");y.style.position="absolute",y.style.top="10px",y.style.left="10px",y.style.color="white",y.style.font="normal 18px Arial",y.innerHTML="pause",i.container.appendChild(y)}else i.container.removeChild(i.container.lastChild)}),document.addEventListener("keydown",S=>{S.code==="Space"&&(i.params.paused=!i.params.paused,c.setValue(i.params.paused),S.preventDefault())}),n+="Play / Pause<br>",t+="Space<br>",o.add({reload:()=>{e()}},"reload").name("Reload"),document.addEventListener("keydown",S=>{S.ctrlKey&&S.code==="KeyL"&&(e(),S.preventDefault())}),n+="Reload XML<br>",t+="Ctrl L<br>";let h=()=>{i.mujoco.mj_resetData(i.model,i.data),i.mujoco.mj_forward(i.model,i.data)};o.add({reset:()=>{h()}},"reset").name("Reset"),document.addEventListener("keydown",S=>{S.code==="Backspace"&&(h(),S.preventDefault())}),n+="Reset simulation<br>",t+="Backspace<br>";let f=i.model.nkey,d=o.add(i.params,"keyframeNumber",0,f-1,1).name("Load Keyframe").listen();d.onChange(S=>{S<i.model.nkey&&i.data.qpos.set(i.model.key_qpos.slice(S*i.model.nq,(S+1)*i.model.nq))}),i.updateGUICallbacks.push((S,y,g)=>{let F=i.model.nkey;console.log("new model loaded. has "+F+" keyframes."),F>0?(d.max(F-1),d.domElement.style.opacity=1):(d.max(0),d.domElement.style.opacity=.5)}),o.add(i.params,"ctrlnoiserate",0,2,.01).name("Noise rate"),o.add(i.params,"ctrlnoisestd",0,2,.01).name("Noise scale");let m=new TextDecoder("utf-8"),x=m.decode(new ArrayBuffer(1)),_=o.addFolder("Actuators"),b=(S,y,g)=>{let F=S.actuator_ctrlrange,I=[];for(let D=0;D<S.nu;D++){if(F[2*D]==0&&F[2*D+1]==0)continue;let O=m.decode(i.model.names.subarray(i.model.name_actuatoradr[D])).split(x)[0];i.params[O]=0;let L=_.add(i.params,O,F[2*D],F[2*D+1],.01).name(O).listen();I.push(L),L.onChange(G=>{y.ctrl[D]=G})}return I},T=b(i.model,i.data,i.params);i.updateGUICallbacks.push((S,y,g)=>{for(let F=0;F<T.length;F++)T[F].destroy();T=b(S,y,i.params)}),_.close(),document.addEventListener("keydown",S=>{S.ctrlKey&&S.code==="KeyA"&&(i.camera.position.set(2,1.7,1.7),i.controls.target.set(0,.7,0),i.controls.update(),S.preventDefault())}),n+="Reset free camera<br>",t+="Ctrl A<br>",i.gui.open()}async function gh(i,e,t){t.data!=null&&(t.data.delete(),t.data=null),t.model!=null&&(t.model.delete(),t.model=null),t.model=i.MjModel.mj_loadXML("/working/"+e),t.data=new i.MjData(t.model);let n=t.model,s=t.data,o=new TextDecoder("utf-8"),c=new Uint8Array(n.names),f=o.decode(n.names).split(o.decode(new ArrayBuffer(1))),d=new Yn;d.name="MuJoCo Root",t.scene.add(d);let m={},x={},_=[],b=new Oi;b.color=new Ke(1,1,1);for(let S=0;S<n.ngeom;S++){if(!(n.geom_group[S]<3))continue;let y=n.geom_bodyid[S],g=n.geom_type[S],F=[n.geom_size[S*3+0],n.geom_size[S*3+1],n.geom_size[S*3+2]];if(!(y in m)){m[y]=new Yn;let k=n.name_bodyadr[y],P=k;for(;P<c.length&&c[P]!==0;)P++;let C=c.subarray(k,P);m[y].name=o.decode(C),m[y].bodyID=y,m[y].has_custom_mesh=!1}let I=new Ni(F[0]*.5);if(g!=i.mjtGeom.mjGEOM_PLANE.value){if(g!=i.mjtGeom.mjGEOM_HFIELD.value){if(g==i.mjtGeom.mjGEOM_SPHERE.value)I=new Ni(F[0]);else if(g==i.mjtGeom.mjGEOM_CAPSULE.value)I=new Is(F[0],F[1]*2,20,20);else if(g==i.mjtGeom.mjGEOM_ELLIPSOID.value)I=new Ni(1);else if(g==i.mjtGeom.mjGEOM_CYLINDER.value)I=new cr(F[0],F[0],F[1]*2);else if(g==i.mjtGeom.mjGEOM_BOX.value)I=new Ui(F[0]*2,F[2]*2,F[1]*2);else if(g==i.mjtGeom.mjGEOM_MESH.value){let k=n.geom_dataid[S];if(k in x)I=x[k];else{I=new un;let P=n.mesh_vert.subarray(n.mesh_vertadr[k]*3,(n.mesh_vertadr[k]+n.mesh_vertnum[k])*3);for(let le=0;le<P.length;le+=3){let Q=P[le+1];P[le+1]=P[le+2],P[le+2]=-Q}let C=n.mesh_normal.subarray(n.mesh_normaladr[k]*3,(n.mesh_normaladr[k]+n.mesh_normalnum[k])*3);for(let le=0;le<C.length;le+=3){let Q=C[le+1];C[le+1]=C[le+2],C[le+2]=-Q}let B=n.mesh_texcoord.subarray(n.mesh_texcoordadr[k]*2,(n.mesh_texcoordadr[k]+n.mesh_texcoordnum[k])*2),Y=n.mesh_face.subarray(n.mesh_faceadr[k]*3,(n.mesh_faceadr[k]+n.mesh_facenum[k])*3),K=n.mesh_facetexcoord.subarray(n.mesh_faceadr[k]*3,(n.mesh_faceadr[k]+n.mesh_facenum[k])*3),te=n.mesh_facenormal.subarray(n.mesh_faceadr[k]*3,(n.mesh_faceadr[k]+n.mesh_facenum[k])*3),re=new Float32Array(P.length/3*2),V=new Float32Array(P.length);for(let le=0;le<Y.length/3;le++){let Q=Y[le*3+0],Se=Y[le*3+1],$=Y[le*3+2],Xe=K[le*3+0],lt=K[le*3+1],bt=K[le*3+2],Et=te[le*3+0],vt=te[le*3+1],ie=te[le*3+2];re[Q*2+0]=B[Xe*2+0],re[Q*2+1]=B[Xe*2+1],re[Se*2+0]=B[lt*2+0],re[Se*2+1]=B[lt*2+1],re[$*2+0]=B[bt*2+0],re[$*2+1]=B[bt*2+1],V[Q*3+0]=C[Et*3+0],V[Q*3+1]=C[Et*3+1],V[Q*3+2]=C[Et*3+2],V[Se*3+0]=C[vt*3+0],V[Se*3+1]=C[vt*3+1],V[Se*3+2]=C[vt*3+2],V[$*3+0]=C[ie*3+0],V[$*3+1]=C[ie*3+1],V[$*3+2]=C[ie*3+2]}I.setAttribute("position",new en(P,3)),I.setAttribute("normal",new en(V,3)),I.setAttribute("uv",new en(re,2)),I.setIndex(Array.from(Y)),I.computeVertexNormals(),x[k]=I}m[y].has_custom_mesh=!0}}}let D,O=[n.geom_rgba[S*4+0],n.geom_rgba[S*4+1],n.geom_rgba[S*4+2],n.geom_rgba[S*4+3]];if(n.geom_matid[S]!=-1){let k=n.geom_matid[S];O=[n.mat_rgba[k*4+0],n.mat_rgba[k*4+1],n.mat_rgba[k*4+2],n.mat_rgba[k*4+3]],D=void 0;let B=n.mat_texid[k*10+1];if(B!=-1){let Y=n.tex_width[B],K=n.tex_height[B],te=Number(n.tex_adr[B]),re=n.tex_nchannel[B],V=n.tex_data,le=new Uint8Array(Y*K*4);for(let Q=0;Q<Y*K;Q++)le[Q*4+0]=V[te+(Q*re+0)],le[Q*4+1]=re>1?V[te+(Q*re+1)]:le[Q*4+0],le[Q*4+2]=re>2?V[te+(Q*re+2)]:le[Q*4+0],le[Q*4+3]=re>3?V[te+(Q*re+3)]:255;D=new lr(le,Y,K,Sn,In),B==2?(D.repeat=new je(50,50),D.wrapS=bi,D.wrapT=bi):(D.repeat=new je(n.mat_texrepeat[n.geom_matid[S]*2+0],n.mat_texrepeat[n.geom_matid[S]*2+1]),D.wrapS=bi,D.wrapT=bi),D.needsUpdate=!0}}let L=new Oi({color:new Ke(O[0],O[1],O[2]),transparent:O[3]<1,opacity:O[3]/255,specularIntensity:n.geom_matid[S]!=-1?n.mat_specular[n.geom_matid[S]]:void 0,reflectivity:n.geom_matid[S]!=-1?n.mat_reflectance[n.geom_matid[S]]:void 0,roughness:n.geom_matid[S]!=-1?1-n.mat_shininess[n.geom_matid[S]]:void 0,metalness:n.geom_matid[S]!=-1?.1:void 0,map:D}),G;g==0?(G=new yl(new hr(100,100),{clipBias:.003,texture:D}),G.rotateX(-Math.PI/2)):G=new tn(I,L),G.castShadow=S!=0,G.receiveShadow=g!=7,G.bodyID=y,m[y].add(G),ui(n.geom_pos,S,G.position),g!=0&&Ks(n.geom_quat,S,G.quaternion),g==4&&G.scale.set(F[0],F[2],F[1])}let T=new Ds;T.color=new Ke(.8,.3,.3),d.cylinders=new $r(new cr(1,1,1),T,1023),d.cylinders.receiveShadow=!0,d.cylinders.castShadow=!0,d.add(d.cylinders),d.spheres=new $r(new Ni(1,10,10),T,1023),d.spheres.receiveShadow=!0,d.spheres.castShadow=!0,d.add(d.spheres);for(let S=0;S<n.nlight;S++){let y=new fr;n.light_type[S]==0?(y=new dr,y.angle=1.51):n.light_type[S]==1?y=new fr:n.light_type[S]==2?y=new Ns:n.light_type[S]==3&&(y=new Ls),y.angle=1.11,y.decay=n.light_attenuation[S]*100,y.penumbra=.5,y.castShadow=!0,y.intensity=y.intensity*3.14*1,y.shadow.mapSize.width=1024,y.shadow.mapSize.height=1024,y.shadow.camera.near=.1,y.shadow.camera.far=10,m[0]?m[0].add(y):d.add(y),_.push(y)}if(n.nlight==0){let S=new fr;d.add(S)}for(let S=0;S<n.nbody;S++)S==0||!m[0]?d.add(m[S]):(m[S]||(console.log("Body without Geometry detected; adding to bodies",S,m[S]),m[S]=new Yn,m[S].name=f[S+1],m[S].bodyID=S,m[S].has_custom_mesh=!1),m[0].add(m[S]));return t.mujocoRoot=d,[n,s,m,_]}function rf(i,e,t){let n=new hn,s=0;if(i&&i.cylinders){let o=new wt;for(let d=0;d<e.ntendon;d++){let m=t.ten_wrapadr[d],x=e.tendon_width[d];for(let _=m;_<m+t.ten_wrapnum[d]-1;_++){let b=ui(t.wrap_xpos,_,new W),T=ui(t.wrap_xpos,_+1,new W),S=new W().addVectors(b,T).multiplyScalar(.5),y=b.length()>.01,g=T.length()>.01;y&&i.spheres.setMatrixAt(s,o.compose(b,n,new W(x,x,x))),g&&i.spheres.setMatrixAt(s+1,o.compose(T,n,new W(x,x,x))),y&&g&&(o.compose(S,n.setFromUnitVectors(new W(0,1,0),T.clone().sub(b).normalize()),new W(x,b.distanceTo(T),x)),i.cylinders.setMatrixAt(s,o),s++)}}let c=s,h=new W,f=new W;for(let d=0;d<e.nflex;d++)for(let m=0;m<e.flex_vertnum[d];m++){let x=e.flex_vertadr[d]+m;ui(t.flexvert_xpos,x,h);let _=.01;o.compose(h,n,f.set(_,_,_)),i.spheres.setMatrixAt(c,o),c++}i.cylinders.count=s,i.spheres.count=c,i.cylinders.instanceMatrix.needsUpdate=!0,i.spheres.instanceMatrix.needsUpdate=!0}}async function sf(i){let e=["22_humanoids.xml","agility_cassie/assets/achilles-rod.obj","agility_cassie/assets/cassie-texture.png","agility_cassie/assets/foot-crank.obj","agility_cassie/assets/foot.obj","agility_cassie/assets/heel-spring.obj","agility_cassie/assets/hip-pitch.obj","agility_cassie/assets/hip-roll.obj","agility_cassie/assets/hip-yaw.obj","agility_cassie/assets/knee-spring.obj","agility_cassie/assets/knee.obj","agility_cassie/assets/pelvis.obj","agility_cassie/assets/plantar-rod.obj","agility_cassie/assets/shin.obj","agility_cassie/assets/tarsus.obj","agility_cassie/cassie.xml","agility_cassie/scene.xml","arm26.xml","humanoid.xml","shadow_hand/assets/f_distal_pst.obj","shadow_hand/assets/f_knuckle.obj","shadow_hand/assets/f_middle.obj","shadow_hand/assets/f_proximal.obj","shadow_hand/assets/forearm_0.obj","shadow_hand/assets/forearm_1.obj","shadow_hand/assets/forearm_collision.obj","shadow_hand/assets/lf_metacarpal.obj","shadow_hand/assets/mounting_plate.obj","shadow_hand/assets/palm.obj","shadow_hand/assets/th_distal_pst.obj","shadow_hand/assets/th_middle.obj","shadow_hand/assets/th_proximal.obj","shadow_hand/assets/wrist.obj","shadow_hand/left_hand.xml","shadow_hand/right_hand.xml","shadow_hand/scene_left.xml","shadow_hand/scene_right.xml"],t=e.map(s=>fetch("./assets/scenes/"+s)),n=await Promise.all(t);for(let s=0;s<n.length;s++){let o=e[s].split("/"),c="/working/";for(let h=0;h<o.length-1;h++)c+=o[h],i.FS.analyzePath(c).exists||i.FS.mkdir(c),c+="/";e[s].endsWith(".png")||e[s].endsWith(".stl")||e[s].endsWith(".skn")?i.FS.writeFile("/working/"+e[s],new Uint8Array(await n[s].arrayBuffer())):i.FS.writeFile("/working/"+e[s],await n[s].text())}}function ui(i,e,t,n=!0){return n?t.set(i[e*3+0],i[e*3+2],-i[e*3+1]):t.set(i[e*3+0],i[e*3+1],i[e*3+2])}function Ks(i,e,t,n=!0){return n?t.set(-i[e*4+1],-i[e*4+3],i[e*4+2],-i[e*4+0]):t.set(i[e*4+0],i[e*4+1],i[e*4+2],i[e*4+3])}function bl(i){return i.set(i.x,-i.z,i.y)}function af(){return Math.sqrt(-2*Math.log(Math.random()))*Math.cos(2*Math.PI*Math.random())}var pM=(async function(i={}){var e,t=i,n=typeof window=="object",s=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer",c=!n&&!o&&!s;if(o){let{createRequire:r}=await import("module");var h=r(import.meta.url)}var f=[],d="./this.program",m=(r,a)=>{throw a},x=import.meta.url,_="";function b(r){return t.locateFile?t.locateFile(r,_):_+r}var T,S;if(o){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var y=process.versions.node,g=y.split(".").slice(0,3);if(g=g[0]*1e4+g[1]*100+g[2].split("-")[0]*1,g<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+y+")");var F=h("fs");x.startsWith("file:")&&(_=h("path").dirname(h("url").fileURLToPath(x))+"/"),S=a=>{a=le(a)?new URL(a):a;var l=F.readFileSync(a);return V(Buffer.isBuffer(l)),l},T=async(a,l=!0)=>{a=le(a)?new URL(a):a;var u=F.readFileSync(a,l?void 0:"utf8");return V(l?Buffer.isBuffer(u):typeof u=="string"),u},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),f=process.argv.slice(2),m=(a,l)=>{throw process.exitCode=a,l}}else if(c){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||s){try{_=new URL(".",x).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");s&&(S=r=>{var a=new XMLHttpRequest;return a.open("GET",r,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),T=async r=>{if(le(r))return new Promise((l,u)=>{var p=new XMLHttpRequest;p.open("GET",r,!0),p.responseType="arraybuffer",p.onload=()=>{if(p.status==200||p.status==0&&p.response){l(p.response);return}u(p.status)},p.onerror=u,p.send(null)});var a=await fetch(r,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}else throw new Error("environment detection error");var I=console.log.bind(console),D=console.error.bind(console),O="IDBFS is no longer included by default; build with -lidbfs.js",L="PROXYFS is no longer included by default; build with -lproxyfs.js",G="WORKERFS is no longer included by default; build with -lworkerfs.js",k="FETCHFS is no longer included by default; build with -lfetchfs.js",P="ICASEFS is no longer included by default; build with -licasefs.js",C="JSFILEFS is no longer included by default; build with -ljsfilefs.js",B="OPFS is no longer included by default; build with -lopfs.js",Y="NODEFS is no longer included by default; build with -lnodefs.js";V(!c,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var K;typeof WebAssembly!="object"&&D("no native wasm support detected");var te=!1,re;function V(r,a){r||we("Assertion failed"+(a?": "+a:""))}var le=r=>r.startsWith("file://");function Q(){var r=Vl();V((r&3)==0),r==0&&(r+=4),_e[r>>2]=34821223,_e[r+4>>2]=2310721022,_e[0]=1668509029}function Se(){if(!te){var r=Vl();r==0&&(r+=4);var a=_e[r>>2],l=_e[r+4>>2];(a!=34821223||l!=2310721022)&&we(`Stack overflow! Stack cookie has been overwritten at ${Qn(r)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Qn(l)} ${Qn(a)}`),_e[0]!=1668509029&&we("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class $ extends Error{}class Xe extends ${}class lt extends ${constructor(a){super(a),this.excPtr=a;let l=Xh(a);this.name=l[0],this.message=l[1]}}var bt=!0;function Et(...r){!bt&&typeof bt<"u"||console.warn(...r)}(()=>{var r=new Int16Array(1),a=new Int8Array(r.buffer);if(r[0]=25459,a[0]!==115||a[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function vt(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,set(){we(`Attempt to set \`Module.${r}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function ie(r){return()=>V(!1,`call to '${r}' via reference taken before Wasm module initialization`)}function pe(r){Object.getOwnPropertyDescriptor(t,r)&&we(`\`Module.${r}\` was supplied but \`${r}\` not included in INCOMING_MODULE_JS_API`)}function Ue(r){return r==="FS_createPath"||r==="FS_createDataFile"||r==="FS_createPreloadedFile"||r==="FS_unlink"||r==="addRunDependency"||r==="FS_createLazyFile"||r==="FS_createDevice"||r==="removeRunDependency"}function at(r,a){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,r)&&Object.defineProperty(globalThis,r,{configurable:!0,get(){a()}})}function $e(r,a){at(r,()=>{Bn(`\`${r}\` is not longer defined by emscripten. ${a}`)})}$e("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),$e("asm","Please use wasmExports instead");function ft(r){at(r,()=>{var a=`\`${r}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,l=r;l.startsWith("_")||(l="$"+r),a+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${l}')`,Ue(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Bn(a)}),Gt(r)}function Gt(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,get(){var a=`'${r}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;Ue(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),we(a)}})}var ct,It,z,He,Qe,mt,Fe,Ee,_e,nt,N,E,J,ce=!1;function de(){var r=z.buffer;He=new Int8Array(r),mt=new Int16Array(r),Qe=new Uint8Array(r),Fe=new Uint16Array(r),Ee=new Int32Array(r),_e=new Uint32Array(r),nt=new Float32Array(r),N=new Float64Array(r),E=new BigInt64Array(r),J=new BigUint64Array(r)}V(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function se(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)ea(t.preRun.shift());vt("preRun"),Tt(Qs)}function We(){V(!ce),ce=!0,Se(),!t.noFSInit&&!M.initialized&&M.init(),rn.init(),Ki.__wasm_call_ctors(),M.ignorePermissions=!1}function Re(){if(Se(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)En(t.postRun.shift());vt("postRun"),Tt(wn)}var Ve=0,ke=null,fe={},Me=null;function Ze(r){Ve++,t.monitorRunDependencies?.(Ve),r?(V(!fe[r]),fe[r]=1,Me===null&&typeof setInterval<"u"&&(Me=setInterval(()=>{if(te){clearInterval(Me),Me=null;return}var a=!1;for(var l in fe)a||(a=!0,D("still waiting on run dependencies:")),D(`dependency: ${l}`);a&&D("(end of list)")},1e4))):D("warning: run dependency added without ID")}function qe(r){if(Ve--,t.monitorRunDependencies?.(Ve),r?(V(fe[r]),delete fe[r]):D("warning: run dependency removed without ID"),Ve==0&&(Me!==null&&(clearInterval(Me),Me=null),ke)){var a=ke;ke=null,a()}}function we(r){t.onAbort?.(r),r="Aborted("+r+")",D(r),te=!0;var a=new WebAssembly.RuntimeError(r);throw It?.(a),a}function ze(r,a){return(...l)=>{V(ce,`native function \`${r}\` called before runtime initialization`);var u=Ki[r];return V(u,`exported native function \`${r}\` not found`),V(l.length<=a,`native function \`${r}\` called with ${l.length} args but expects ${a}`),u(...l)}}var H;function Pe(){return t.locateFile?b("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function Ae(r){if(r==H&&K)return new Uint8Array(K);if(S)return S(r);throw"both async and sync fetching of the wasm failed"}async function Ce(r){if(!K)try{var a=await T(r);return new Uint8Array(a)}catch{}return Ae(r)}async function be(r,a){try{var l=await Ce(r),u=await WebAssembly.instantiate(l,a);return u}catch(p){D(`failed to asynchronously prepare wasm: ${p}`),le(H)&&D(`warning: Loading from a file URI (${H}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),we(p)}}async function ue(r,a,l){if(!r&&typeof WebAssembly.instantiateStreaming=="function"&&!le(a)&&!o)try{var u=fetch(a,{credentials:"same-origin"}),p=await WebAssembly.instantiateStreaming(u,l);return p}catch(v){D(`wasm streaming compile failed: ${v}`),D("falling back to ArrayBuffer instantiation")}return be(a,l)}function Be(){return{env:iu,wasi_snapshot_preview1:iu}}async function st(){function r(w,A){return Ki=w.exports,z=Ki.memory,V(z,"memory not found in wasm exports"),de(),ua=Ki.__indirect_function_table,V(ua,"table not found in wasm exports"),Tm(Ki),qe("wasm-instantiate"),Ki}Ze("wasm-instantiate");var a=t;function l(w){return V(t===a,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),a=null,r(w.instance)}var u=Be();if(t.instantiateWasm)return new Promise((w,A)=>{try{t.instantiateWasm(u,(U,X)=>{w(r(U,X))})}catch(U){D(`Module.instantiateWasm callback failed with error: ${U}`),A(U)}});H??=Pe();var p=await ue(K,H,u),v=l(p);return v}class Lt{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var Tt=r=>{for(;r.length>0;)r.shift()(t)},wn=[],En=r=>wn.push(r),Qs=[],ea=r=>Qs.push(r);function Ml(r,a="i8"){switch(a.endsWith("*")&&(a="*"),a){case"i1":return He[r];case"i8":return He[r];case"i16":return mt[r>>1];case"i32":return Ee[r>>2];case"i64":return E[r>>3];case"float":return nt[r>>2];case"double":return N[r>>3];case"*":return _e[r>>2];default:we(`invalid type for getValue: ${a}`)}}var Kn=!0,Qn=r=>(V(typeof r=="number"),r>>>=0,"0x"+r.toString(16).padStart(8,"0"));function wl(r,a,l="i8"){switch(l.endsWith("*")&&(l="*"),l){case"i1":He[r]=a;break;case"i8":He[r]=a;break;case"i16":mt[r>>1]=a;break;case"i32":Ee[r>>2]=a;break;case"i64":E[r>>3]=BigInt(a);break;case"float":nt[r>>2]=a;break;case"double":N[r>>3]=a;break;case"*":_e[r>>2]=a;break;default:we(`invalid type for setValue: ${l}`)}}var xe=r=>Jh(r),me=()=>Qh(),Bn=r=>{Bn.shown||={},Bn.shown[r]||(Bn.shown[r]=1,o&&(r="warning: "+r),D(r))},qi=typeof TextDecoder<"u"?new TextDecoder:void 0,di=(r,a=0,l=NaN)=>{for(var u=a+l,p=a;r[p]&&!(p>=u);)++p;if(p-a>16&&r.buffer&&qi)return qi.decode(r.subarray(a,p));for(var v="";a<p;){var w=r[a++];if(!(w&128)){v+=String.fromCharCode(w);continue}var A=r[a++]&63;if((w&224)==192){v+=String.fromCharCode((w&31)<<6|A);continue}var U=r[a++]&63;if((w&240)==224?w=(w&15)<<12|A<<6|U:((w&248)!=240&&Bn("Invalid UTF-8 leading byte "+Qn(w)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),w=(w&7)<<18|A<<12|U<<6|r[a++]&63),w<65536)v+=String.fromCharCode(w);else{var X=w-65536;v+=String.fromCharCode(55296|X>>10,56320|X&1023)}}return v},Dn=(r,a)=>(V(typeof r=="number",`UTF8ToString expects a number (got ${typeof r})`),r?di(Qe,r,a):""),El=(r,a,l,u)=>we(`Assertion failed: ${Dn(r)}, at: `+[a?Dn(a):"unknown filename",l,u?Dn(u):"unknown function"]),zn=[],yr=0,Tl=r=>{var a=new q(r);return a.get_caught()||(a.set_caught(!0),yr--),a.set_rethrown(!1),zn.push(a),_a(r),nu(r)},Al=()=>{if(!zn.length)return 0;var r=zn[zn.length-1];return _a(r.excPtr),r.excPtr},Vn=0,R=()=>{ve(0,0),V(zn.length>0);var r=zn.pop();Hl(r.excPtr),Vn=0};class q{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){_e[this.ptr+4>>2]=a}get_type(){return _e[this.ptr+4>>2]}set_destructor(a){_e[this.ptr+8>>2]=a}get_destructor(){return _e[this.ptr+8>>2]}set_caught(a){a=a?1:0,He[this.ptr+12]=a}get_caught(){return He[this.ptr+12]!=0}set_rethrown(a){a=a?1:0,He[this.ptr+13]=a}get_rethrown(){return He[this.ptr+13]!=0}init(a,l){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(l)}set_adjusted_ptr(a){_e[this.ptr+16>>2]=a}get_adjusted_ptr(){return _e[this.ptr+16>>2]}}var ee=r=>jh(r),ne=r=>{var a=Vn?.excPtr;if(!a)return ee(0),0;var l=new q(a);l.set_adjusted_ptr(a);var u=l.get_type();if(!u)return ee(0),a;for(var p of r){if(p===0||p===u)break;var v=l.ptr+16;if(tu(p,u,v))return ee(p),a}return ee(u),a},j=()=>ne([]),Te=r=>ne([r]),De=(r,a)=>ne([r,a]),Oe=()=>{var r=zn.pop();r||we("no exception to throw");var a=r.excPtr;throw r.get_rethrown()||(zn.push(r),r.set_rethrown(!0),r.set_caught(!1),yr++),Vn=new lt(a),Vn},Le=r=>{if(r){var a=new q(r);zn.push(a),a.set_rethrown(!0),Oe()}},et=(r,a,l)=>{var u=new q(r);throw u.init(a,l),Vn=new lt(r),yr++,Vn},tt=()=>yr,Ye=r=>{throw Vn||(Vn=new lt(r)),Vn},Ne={isAbs:r=>r.charAt(0)==="/",splitPath:r=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(r).slice(1)},normalizeArray:(r,a)=>{for(var l=0,u=r.length-1;u>=0;u--){var p=r[u];p==="."?r.splice(u,1):p===".."?(r.splice(u,1),l++):l&&(r.splice(u,1),l--)}if(a)for(;l;l--)r.unshift("..");return r},normalize:r=>{var a=Ne.isAbs(r),l=r.slice(-1)==="/";return r=Ne.normalizeArray(r.split("/").filter(u=>!!u),!a).join("/"),!r&&!a&&(r="."),r&&l&&(r+="/"),(a?"/":"")+r},dirname:r=>{var a=Ne.splitPath(r),l=a[0],u=a[1];return!l&&!u?".":(u&&(u=u.slice(0,-1)),l+u)},basename:r=>r&&r.match(/([^\/]+|\/)\/*$/)[1],join:(...r)=>Ne.normalize(r.join("/")),join2:(r,a)=>Ne.normalize(r+"/"+a)},Ct=()=>{if(o){var r=h("crypto");return a=>r.randomFillSync(a)}return a=>crypto.getRandomValues(a)},Ot=r=>{(Ot=Ct())(r)},Rt={resolve:(...r)=>{for(var a="",l=!1,u=r.length-1;u>=-1&&!l;u--){var p=u>=0?r[u]:M.cwd();if(typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";a=p+"/"+a,l=Ne.isAbs(p)}return a=Ne.normalizeArray(a.split("/").filter(v=>!!v),!l).join("/"),(l?"/":"")+a||"."},relative:(r,a)=>{r=Rt.resolve(r).slice(1),a=Rt.resolve(a).slice(1);function l(X){for(var Z=0;Z<X.length&&X[Z]==="";Z++);for(var ae=X.length-1;ae>=0&&X[ae]==="";ae--);return Z>ae?[]:X.slice(Z,ae-Z+1)}for(var u=l(r.split("/")),p=l(a.split("/")),v=Math.min(u.length,p.length),w=v,A=0;A<v;A++)if(u[A]!==p[A]){w=A;break}for(var U=[],A=w;A<u.length;A++)U.push("..");return U=U.concat(p.slice(w)),U.join("/")}},At=[],Ge=r=>{for(var a=0,l=0;l<r.length;++l){var u=r.charCodeAt(l);u<=127?a++:u<=2047?a+=2:u>=55296&&u<=57343?(a+=4,++l):a+=3}return a},Ut=(r,a,l,u)=>{if(V(typeof r=="string",`stringToUTF8Array expects a string (got ${typeof r})`),!(u>0))return 0;for(var p=l,v=l+u-1,w=0;w<r.length;++w){var A=r.codePointAt(w);if(A<=127){if(l>=v)break;a[l++]=A}else if(A<=2047){if(l+1>=v)break;a[l++]=192|A>>6,a[l++]=128|A&63}else if(A<=65535){if(l+2>=v)break;a[l++]=224|A>>12,a[l++]=128|A>>6&63,a[l++]=128|A&63}else{if(l+3>=v)break;A>1114111&&Bn("Invalid Unicode code point "+Qn(A)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),a[l++]=240|A>>18,a[l++]=128|A>>12&63,a[l++]=128|A>>6&63,a[l++]=128|A&63,w++}}return a[l]=0,l-p},gt=(r,a,l)=>{var u=l>0?l:Ge(r)+1,p=new Array(u),v=Ut(r,p,0,p.length);return a&&(p.length=v),p},fn=()=>{if(!At.length){var r=null;if(o){var a=256,l=Buffer.alloc(a),u=0,p=process.stdin.fd;try{u=F.readSync(p,l,0,a)}catch(v){if(v.toString().includes("EOF"))u=0;else throw v}u>0&&(r=l.slice(0,u).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(r=window.prompt("Input: "),r!==null&&(r+=`
`));if(!r)return null;At=gt(r,!0)}return At.shift()},rn={ttys:[],init(){},shutdown(){},register(r,a){rn.ttys[r]={input:[],output:[],ops:a},M.registerDevice(r,rn.stream_ops)},stream_ops:{open(r){var a=rn.ttys[r.node.rdev];if(!a)throw new M.ErrnoError(43);r.tty=a,r.seekable=!1},close(r){r.tty.ops.fsync(r.tty)},fsync(r){r.tty.ops.fsync(r.tty)},read(r,a,l,u,p){if(!r.tty||!r.tty.ops.get_char)throw new M.ErrnoError(60);for(var v=0,w=0;w<u;w++){var A;try{A=r.tty.ops.get_char(r.tty)}catch{throw new M.ErrnoError(29)}if(A===void 0&&v===0)throw new M.ErrnoError(6);if(A==null)break;v++,a[l+w]=A}return v&&(r.node.atime=Date.now()),v},write(r,a,l,u,p){if(!r.tty||!r.tty.ops.put_char)throw new M.ErrnoError(60);try{for(var v=0;v<u;v++)r.tty.ops.put_char(r.tty,a[l+v])}catch{throw new M.ErrnoError(29)}return u&&(r.node.mtime=r.node.ctime=Date.now()),v}},default_tty_ops:{get_char(r){return fn()},put_char(r,a){a===null||a===10?(I(di(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(I(di(r.output)),r.output=[])},ioctl_tcgets(r){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(r,a,l){return 0},ioctl_tiocgwinsz(r){return[24,80]}},default_tty1_ops:{put_char(r,a){a===null||a===10?(D(di(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(D(di(r.output)),r.output=[])}}},sn=r=>{we("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},rt={ops_table:null,mount(r){return rt.createNode(null,"/",16895,0)},createNode(r,a,l,u){if(M.isBlkdev(l)||M.isFIFO(l))throw new M.ErrnoError(63);rt.ops_table||={dir:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr,lookup:rt.node_ops.lookup,mknod:rt.node_ops.mknod,rename:rt.node_ops.rename,unlink:rt.node_ops.unlink,rmdir:rt.node_ops.rmdir,readdir:rt.node_ops.readdir,symlink:rt.node_ops.symlink},stream:{llseek:rt.stream_ops.llseek}},file:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr},stream:{llseek:rt.stream_ops.llseek,read:rt.stream_ops.read,write:rt.stream_ops.write,mmap:rt.stream_ops.mmap,msync:rt.stream_ops.msync}},link:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr,readlink:rt.node_ops.readlink},stream:{}},chrdev:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr},stream:M.chrdev_stream_ops}};var p=M.createNode(r,a,l,u);return M.isDir(p.mode)?(p.node_ops=rt.ops_table.dir.node,p.stream_ops=rt.ops_table.dir.stream,p.contents={}):M.isFile(p.mode)?(p.node_ops=rt.ops_table.file.node,p.stream_ops=rt.ops_table.file.stream,p.usedBytes=0,p.contents=null):M.isLink(p.mode)?(p.node_ops=rt.ops_table.link.node,p.stream_ops=rt.ops_table.link.stream):M.isChrdev(p.mode)&&(p.node_ops=rt.ops_table.chrdev.node,p.stream_ops=rt.ops_table.chrdev.stream),p.atime=p.mtime=p.ctime=Date.now(),r&&(r.contents[a]=p,r.atime=r.mtime=r.ctime=p.atime),p},getFileDataAsTypedArray(r){return r.contents?r.contents.subarray?r.contents.subarray(0,r.usedBytes):new Uint8Array(r.contents):new Uint8Array(0)},expandFileStorage(r,a){var l=r.contents?r.contents.length:0;if(!(l>=a)){var u=1024*1024;a=Math.max(a,l*(l<u?2:1.125)>>>0),l!=0&&(a=Math.max(a,256));var p=r.contents;r.contents=new Uint8Array(a),r.usedBytes>0&&r.contents.set(p.subarray(0,r.usedBytes),0)}},resizeFileStorage(r,a){if(r.usedBytes!=a)if(a==0)r.contents=null,r.usedBytes=0;else{var l=r.contents;r.contents=new Uint8Array(a),l&&r.contents.set(l.subarray(0,Math.min(a,r.usedBytes))),r.usedBytes=a}},node_ops:{getattr(r){var a={};return a.dev=M.isChrdev(r.mode)?r.id:1,a.ino=r.id,a.mode=r.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=r.rdev,M.isDir(r.mode)?a.size=4096:M.isFile(r.mode)?a.size=r.usedBytes:M.isLink(r.mode)?a.size=r.link.length:a.size=0,a.atime=new Date(r.atime),a.mtime=new Date(r.mtime),a.ctime=new Date(r.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(r,a){for(let l of["mode","atime","mtime","ctime"])a[l]!=null&&(r[l]=a[l]);a.size!==void 0&&rt.resizeFileStorage(r,a.size)},lookup(r,a){throw new M.ErrnoError(44)},mknod(r,a,l,u){return rt.createNode(r,a,l,u)},rename(r,a,l){var u;try{u=M.lookupNode(a,l)}catch{}if(u){if(M.isDir(r.mode))for(var p in u.contents)throw new M.ErrnoError(55);M.hashRemoveNode(u)}delete r.parent.contents[r.name],a.contents[l]=r,r.name=l,a.ctime=a.mtime=r.parent.ctime=r.parent.mtime=Date.now()},unlink(r,a){delete r.contents[a],r.ctime=r.mtime=Date.now()},rmdir(r,a){var l=M.lookupNode(r,a);for(var u in l.contents)throw new M.ErrnoError(55);delete r.contents[a],r.ctime=r.mtime=Date.now()},readdir(r){return[".","..",...Object.keys(r.contents)]},symlink(r,a,l){var u=rt.createNode(r,a,41471,0);return u.link=l,u},readlink(r){if(!M.isLink(r.mode))throw new M.ErrnoError(28);return r.link}},stream_ops:{read(r,a,l,u,p){var v=r.node.contents;if(p>=r.node.usedBytes)return 0;var w=Math.min(r.node.usedBytes-p,u);if(V(w>=0),w>8&&v.subarray)a.set(v.subarray(p,p+w),l);else for(var A=0;A<w;A++)a[l+A]=v[p+A];return w},write(r,a,l,u,p,v){if(V(!(a instanceof ArrayBuffer)),a.buffer===He.buffer&&(v=!1),!u)return 0;var w=r.node;if(w.mtime=w.ctime=Date.now(),a.subarray&&(!w.contents||w.contents.subarray)){if(v)return V(p===0,"canOwn must imply no weird position inside the file"),w.contents=a.subarray(l,l+u),w.usedBytes=u,u;if(w.usedBytes===0&&p===0)return w.contents=a.slice(l,l+u),w.usedBytes=u,u;if(p+u<=w.usedBytes)return w.contents.set(a.subarray(l,l+u),p),u}if(rt.expandFileStorage(w,p+u),w.contents.subarray&&a.subarray)w.contents.set(a.subarray(l,l+u),p);else for(var A=0;A<u;A++)w.contents[p+A]=a[l+A];return w.usedBytes=Math.max(w.usedBytes,p+u),u},llseek(r,a,l){var u=a;if(l===1?u+=r.position:l===2&&M.isFile(r.node.mode)&&(u+=r.node.usedBytes),u<0)throw new M.ErrnoError(28);return u},mmap(r,a,l,u,p){if(!M.isFile(r.node.mode))throw new M.ErrnoError(43);var v,w,A=r.node.contents;if(!(p&2)&&A&&A.buffer===He.buffer)w=!1,v=A.byteOffset;else{if(w=!0,v=sn(a),!v)throw new M.ErrnoError(48);A&&((l>0||l+a<A.length)&&(A.subarray?A=A.subarray(l,l+a):A=Array.prototype.slice.call(A,l,l+a)),He.set(A,v))}return{ptr:v,allocated:w}},msync(r,a,l,u,p){return rt.stream_ops.write(r,a,0,u,l,!1),0}}},kt=async r=>{var a=await T(r);return V(a,`Loading data file "${r}" failed (no arrayBuffer).`),new Uint8Array(a)},nn=(...r)=>M.createDataFile(...r),_n=r=>{for(var a=r;;){if(!fe[r])return r;r=a+Math.random()}},Kt=[],an=(r,a,l,u)=>{typeof Browser<"u"&&Browser.init();var p=!1;return Kt.forEach(v=>{p||v.canHandle(a)&&(v.handle(r,a,l,u),p=!0)}),p},br=(r,a,l,u,p,v,w,A,U,X)=>{var Z=a?Rt.resolve(Ne.join2(r,a)):r,ae=_n(`cp ${Z}`);function he(oe){function ge(Je){X?.(),A||nn(r,a,Je,u,p,U),v?.(),qe(ae)}an(oe,Z,ge,()=>{w?.(),qe(ae)})||ge(oe)}Ze(ae),typeof l=="string"?kt(l).then(he,w):he(l)},fi=r=>{var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},l=a[r];if(typeof l>"u")throw new Error(`Unknown file open mode: ${r}`);return l},Cl=(r,a)=>{var l=0;return r&&(l|=365),a&&(l|=146),l},cf=r=>Dn(Yh(r)),_h={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},M={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(r){super(ce?cf(r):""),this.errno=r;for(var a in _h)if(_h[a]===r){this.code=a;break}}},FSStream:class{shared={};get object(){return this.node}set object(r){this.node=r}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(r){this.shared.flags=r}get position(){return this.shared.position}set position(r){this.shared.position=r}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(r,a,l,u){r||(r=this),this.parent=r,this.mount=r.mount,this.id=M.nextInode++,this.name=a,this.mode=l,this.rdev=u,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(r){r?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(r){r?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return M.isDir(this.mode)}get isDevice(){return M.isChrdev(this.mode)}},lookupPath(r,a={}){if(!r)throw new M.ErrnoError(44);a.follow_mount??=!0,Ne.isAbs(r)||(r=M.cwd()+"/"+r);e:for(var l=0;l<40;l++){for(var u=r.split("/").filter(X=>!!X),p=M.root,v="/",w=0;w<u.length;w++){var A=w===u.length-1;if(A&&a.parent)break;if(u[w]!=="."){if(u[w]===".."){if(v=Ne.dirname(v),M.isRoot(p)){r=v+"/"+u.slice(w+1).join("/");continue e}else p=p.parent;continue}v=Ne.join2(v,u[w]);try{p=M.lookupNode(p,u[w])}catch(X){if(X?.errno===44&&A&&a.noent_okay)return{path:v};throw X}if(M.isMountpoint(p)&&(!A||a.follow_mount)&&(p=p.mounted.root),M.isLink(p.mode)&&(!A||a.follow)){if(!p.node_ops.readlink)throw new M.ErrnoError(52);var U=p.node_ops.readlink(p);Ne.isAbs(U)||(U=Ne.dirname(v)+"/"+U),r=U+"/"+u.slice(w+1).join("/");continue e}}}return{path:v,node:p}}throw new M.ErrnoError(32)},getPath(r){for(var a;;){if(M.isRoot(r)){var l=r.mount.mountpoint;return a?l[l.length-1]!=="/"?`${l}/${a}`:l+a:l}a=a?`${r.name}/${a}`:r.name,r=r.parent}},hashName(r,a){for(var l=0,u=0;u<a.length;u++)l=(l<<5)-l+a.charCodeAt(u)|0;return(r+l>>>0)%M.nameTable.length},hashAddNode(r){var a=M.hashName(r.parent.id,r.name);r.name_next=M.nameTable[a],M.nameTable[a]=r},hashRemoveNode(r){var a=M.hashName(r.parent.id,r.name);if(M.nameTable[a]===r)M.nameTable[a]=r.name_next;else for(var l=M.nameTable[a];l;){if(l.name_next===r){l.name_next=r.name_next;break}l=l.name_next}},lookupNode(r,a){var l=M.mayLookup(r);if(l)throw new M.ErrnoError(l);for(var u=M.hashName(r.id,a),p=M.nameTable[u];p;p=p.name_next){var v=p.name;if(p.parent.id===r.id&&v===a)return p}return M.lookup(r,a)},createNode(r,a,l,u){V(typeof r=="object");var p=new M.FSNode(r,a,l,u);return M.hashAddNode(p),p},destroyNode(r){M.hashRemoveNode(r)},isRoot(r){return r===r.parent},isMountpoint(r){return!!r.mounted},isFile(r){return(r&61440)===32768},isDir(r){return(r&61440)===16384},isLink(r){return(r&61440)===40960},isChrdev(r){return(r&61440)===8192},isBlkdev(r){return(r&61440)===24576},isFIFO(r){return(r&61440)===4096},isSocket(r){return(r&49152)===49152},flagsToPermissionString(r){var a=["r","w","rw"][r&3];return r&512&&(a+="w"),a},nodePermissions(r,a){return M.ignorePermissions?0:a.includes("r")&&!(r.mode&292)||a.includes("w")&&!(r.mode&146)||a.includes("x")&&!(r.mode&73)?2:0},mayLookup(r){if(!M.isDir(r.mode))return 54;var a=M.nodePermissions(r,"x");return a||(r.node_ops.lookup?0:2)},mayCreate(r,a){if(!M.isDir(r.mode))return 54;try{var l=M.lookupNode(r,a);return 20}catch{}return M.nodePermissions(r,"wx")},mayDelete(r,a,l){var u;try{u=M.lookupNode(r,a)}catch(v){return v.errno}var p=M.nodePermissions(r,"wx");if(p)return p;if(l){if(!M.isDir(u.mode))return 54;if(M.isRoot(u)||M.getPath(u)===M.cwd())return 10}else if(M.isDir(u.mode))return 31;return 0},mayOpen(r,a){return r?M.isLink(r.mode)?32:M.isDir(r.mode)&&(M.flagsToPermissionString(a)!=="r"||a&576)?31:M.nodePermissions(r,M.flagsToPermissionString(a)):44},checkOpExists(r,a){if(!r)throw new M.ErrnoError(a);return r},MAX_OPEN_FDS:4096,nextfd(){for(var r=0;r<=M.MAX_OPEN_FDS;r++)if(!M.streams[r])return r;throw new M.ErrnoError(33)},getStreamChecked(r){var a=M.getStream(r);if(!a)throw new M.ErrnoError(8);return a},getStream:r=>M.streams[r],createStream(r,a=-1){return V(a>=-1),r=Object.assign(new M.FSStream,r),a==-1&&(a=M.nextfd()),r.fd=a,M.streams[a]=r,r},closeStream(r){M.streams[r]=null},dupStream(r,a=-1){var l=M.createStream(r,a);return l.stream_ops?.dup?.(l),l},doSetAttr(r,a,l){var u=r?.stream_ops.setattr,p=u?r:a;u??=a.node_ops.setattr,M.checkOpExists(u,63),u(p,l)},chrdev_stream_ops:{open(r){var a=M.getDevice(r.node.rdev);r.stream_ops=a.stream_ops,r.stream_ops.open?.(r)},llseek(){throw new M.ErrnoError(70)}},major:r=>r>>8,minor:r=>r&255,makedev:(r,a)=>r<<8|a,registerDevice(r,a){M.devices[r]={stream_ops:a}},getDevice:r=>M.devices[r],getMounts(r){for(var a=[],l=[r];l.length;){var u=l.pop();a.push(u),l.push(...u.mounts)}return a},syncfs(r,a){typeof r=="function"&&(a=r,r=!1),M.syncFSRequests++,M.syncFSRequests>1&&D(`warning: ${M.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var l=M.getMounts(M.root.mount),u=0;function p(w){return V(M.syncFSRequests>0),M.syncFSRequests--,a(w)}function v(w){if(w)return v.errored?void 0:(v.errored=!0,p(w));++u>=l.length&&p(null)}l.forEach(w=>{if(!w.type.syncfs)return v(null);w.type.syncfs(w,r,v)})},mount(r,a,l){if(typeof r=="string")throw r;var u=l==="/",p=!l,v;if(u&&M.root)throw new M.ErrnoError(10);if(!u&&!p){var w=M.lookupPath(l,{follow_mount:!1});if(l=w.path,v=w.node,M.isMountpoint(v))throw new M.ErrnoError(10);if(!M.isDir(v.mode))throw new M.ErrnoError(54)}var A={type:r,opts:a,mountpoint:l,mounts:[]},U=r.mount(A);return U.mount=A,A.root=U,u?M.root=U:v&&(v.mounted=A,v.mount&&v.mount.mounts.push(A)),U},unmount(r){var a=M.lookupPath(r,{follow_mount:!1});if(!M.isMountpoint(a.node))throw new M.ErrnoError(28);var l=a.node,u=l.mounted,p=M.getMounts(u);Object.keys(M.nameTable).forEach(w=>{for(var A=M.nameTable[w];A;){var U=A.name_next;p.includes(A.mount)&&M.destroyNode(A),A=U}}),l.mounted=null;var v=l.mount.mounts.indexOf(u);V(v!==-1),l.mount.mounts.splice(v,1)},lookup(r,a){return r.node_ops.lookup(r,a)},mknod(r,a,l){var u=M.lookupPath(r,{parent:!0}),p=u.node,v=Ne.basename(r);if(!v)throw new M.ErrnoError(28);if(v==="."||v==="..")throw new M.ErrnoError(20);var w=M.mayCreate(p,v);if(w)throw new M.ErrnoError(w);if(!p.node_ops.mknod)throw new M.ErrnoError(63);return p.node_ops.mknod(p,v,a,l)},statfs(r){return M.statfsNode(M.lookupPath(r,{follow:!0}).node)},statfsStream(r){return M.statfsNode(r.node)},statfsNode(r){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:M.nextInode,ffree:M.nextInode-1,fsid:42,flags:2,namelen:255};return r.node_ops.statfs&&Object.assign(a,r.node_ops.statfs(r.mount.opts.root)),a},create(r,a=438){return a&=4095,a|=32768,M.mknod(r,a,0)},mkdir(r,a=511){return a&=1023,a|=16384,M.mknod(r,a,0)},mkdirTree(r,a){var l=r.split("/"),u="";for(var p of l)if(p){(u||Ne.isAbs(r))&&(u+="/"),u+=p;try{M.mkdir(u,a)}catch(v){if(v.errno!=20)throw v}}},mkdev(r,a,l){return typeof l>"u"&&(l=a,a=438),a|=8192,M.mknod(r,a,l)},symlink(r,a){if(!Rt.resolve(r))throw new M.ErrnoError(44);var l=M.lookupPath(a,{parent:!0}),u=l.node;if(!u)throw new M.ErrnoError(44);var p=Ne.basename(a),v=M.mayCreate(u,p);if(v)throw new M.ErrnoError(v);if(!u.node_ops.symlink)throw new M.ErrnoError(63);return u.node_ops.symlink(u,p,r)},rename(r,a){var l=Ne.dirname(r),u=Ne.dirname(a),p=Ne.basename(r),v=Ne.basename(a),w,A,U;if(w=M.lookupPath(r,{parent:!0}),A=w.node,w=M.lookupPath(a,{parent:!0}),U=w.node,!A||!U)throw new M.ErrnoError(44);if(A.mount!==U.mount)throw new M.ErrnoError(75);var X=M.lookupNode(A,p),Z=Rt.relative(r,u);if(Z.charAt(0)!==".")throw new M.ErrnoError(28);if(Z=Rt.relative(a,l),Z.charAt(0)!==".")throw new M.ErrnoError(55);var ae;try{ae=M.lookupNode(U,v)}catch{}if(X!==ae){var he=M.isDir(X.mode),oe=M.mayDelete(A,p,he);if(oe)throw new M.ErrnoError(oe);if(oe=ae?M.mayDelete(U,v,he):M.mayCreate(U,v),oe)throw new M.ErrnoError(oe);if(!A.node_ops.rename)throw new M.ErrnoError(63);if(M.isMountpoint(X)||ae&&M.isMountpoint(ae))throw new M.ErrnoError(10);if(U!==A&&(oe=M.nodePermissions(A,"w"),oe))throw new M.ErrnoError(oe);M.hashRemoveNode(X);try{A.node_ops.rename(X,U,v),X.parent=U}catch(ge){throw ge}finally{M.hashAddNode(X)}}},rmdir(r){var a=M.lookupPath(r,{parent:!0}),l=a.node,u=Ne.basename(r),p=M.lookupNode(l,u),v=M.mayDelete(l,u,!0);if(v)throw new M.ErrnoError(v);if(!l.node_ops.rmdir)throw new M.ErrnoError(63);if(M.isMountpoint(p))throw new M.ErrnoError(10);l.node_ops.rmdir(l,u),M.destroyNode(p)},readdir(r){var a=M.lookupPath(r,{follow:!0}),l=a.node,u=M.checkOpExists(l.node_ops.readdir,54);return u(l)},unlink(r){var a=M.lookupPath(r,{parent:!0}),l=a.node;if(!l)throw new M.ErrnoError(44);var u=Ne.basename(r),p=M.lookupNode(l,u),v=M.mayDelete(l,u,!1);if(v)throw new M.ErrnoError(v);if(!l.node_ops.unlink)throw new M.ErrnoError(63);if(M.isMountpoint(p))throw new M.ErrnoError(10);l.node_ops.unlink(l,u),M.destroyNode(p)},readlink(r){var a=M.lookupPath(r),l=a.node;if(!l)throw new M.ErrnoError(44);if(!l.node_ops.readlink)throw new M.ErrnoError(28);return l.node_ops.readlink(l)},stat(r,a){var l=M.lookupPath(r,{follow:!a}),u=l.node,p=M.checkOpExists(u.node_ops.getattr,63);return p(u)},fstat(r){var a=M.getStreamChecked(r),l=a.node,u=a.stream_ops.getattr,p=u?a:l;return u??=l.node_ops.getattr,M.checkOpExists(u,63),u(p)},lstat(r){return M.stat(r,!0)},doChmod(r,a,l,u){M.doSetAttr(r,a,{mode:l&4095|a.mode&-4096,ctime:Date.now(),dontFollow:u})},chmod(r,a,l){var u;if(typeof r=="string"){var p=M.lookupPath(r,{follow:!l});u=p.node}else u=r;M.doChmod(null,u,a,l)},lchmod(r,a){M.chmod(r,a,!0)},fchmod(r,a){var l=M.getStreamChecked(r);M.doChmod(l,l.node,a,!1)},doChown(r,a,l){M.doSetAttr(r,a,{timestamp:Date.now(),dontFollow:l})},chown(r,a,l,u){var p;if(typeof r=="string"){var v=M.lookupPath(r,{follow:!u});p=v.node}else p=r;M.doChown(null,p,u)},lchown(r,a,l){M.chown(r,a,l,!0)},fchown(r,a,l){var u=M.getStreamChecked(r);M.doChown(u,u.node,!1)},doTruncate(r,a,l){if(M.isDir(a.mode))throw new M.ErrnoError(31);if(!M.isFile(a.mode))throw new M.ErrnoError(28);var u=M.nodePermissions(a,"w");if(u)throw new M.ErrnoError(u);M.doSetAttr(r,a,{size:l,timestamp:Date.now()})},truncate(r,a){if(a<0)throw new M.ErrnoError(28);var l;if(typeof r=="string"){var u=M.lookupPath(r,{follow:!0});l=u.node}else l=r;M.doTruncate(null,l,a)},ftruncate(r,a){var l=M.getStreamChecked(r);if(a<0||(l.flags&2097155)===0)throw new M.ErrnoError(28);M.doTruncate(l,l.node,a)},utime(r,a,l){var u=M.lookupPath(r,{follow:!0}),p=u.node,v=M.checkOpExists(p.node_ops.setattr,63);v(p,{atime:a,mtime:l})},open(r,a,l=438){if(r==="")throw new M.ErrnoError(44);a=typeof a=="string"?fi(a):a,a&64?l=l&4095|32768:l=0;var u,p;if(typeof r=="object")u=r;else{p=r.endsWith("/");var v=M.lookupPath(r,{follow:!(a&131072),noent_okay:!0});u=v.node,r=v.path}var w=!1;if(a&64)if(u){if(a&128)throw new M.ErrnoError(20)}else{if(p)throw new M.ErrnoError(31);u=M.mknod(r,l|511,0),w=!0}if(!u)throw new M.ErrnoError(44);if(M.isChrdev(u.mode)&&(a&=-513),a&65536&&!M.isDir(u.mode))throw new M.ErrnoError(54);if(!w){var A=M.mayOpen(u,a);if(A)throw new M.ErrnoError(A)}a&512&&!w&&M.truncate(u,0),a&=-131713;var U=M.createStream({node:u,path:M.getPath(u),flags:a,seekable:!0,position:0,stream_ops:u.stream_ops,ungotten:[],error:!1});return U.stream_ops.open&&U.stream_ops.open(U),w&&M.chmod(u,l&511),t.logReadFiles&&!(a&1)&&(r in M.readFiles||(M.readFiles[r]=1)),U},close(r){if(M.isClosed(r))throw new M.ErrnoError(8);r.getdents&&(r.getdents=null);try{r.stream_ops.close&&r.stream_ops.close(r)}catch(a){throw a}finally{M.closeStream(r.fd)}r.fd=null},isClosed(r){return r.fd===null},llseek(r,a,l){if(M.isClosed(r))throw new M.ErrnoError(8);if(!r.seekable||!r.stream_ops.llseek)throw new M.ErrnoError(70);if(l!=0&&l!=1&&l!=2)throw new M.ErrnoError(28);return r.position=r.stream_ops.llseek(r,a,l),r.ungotten=[],r.position},read(r,a,l,u,p){if(V(l>=0),u<0||p<0)throw new M.ErrnoError(28);if(M.isClosed(r))throw new M.ErrnoError(8);if((r.flags&2097155)===1)throw new M.ErrnoError(8);if(M.isDir(r.node.mode))throw new M.ErrnoError(31);if(!r.stream_ops.read)throw new M.ErrnoError(28);var v=typeof p<"u";if(!v)p=r.position;else if(!r.seekable)throw new M.ErrnoError(70);var w=r.stream_ops.read(r,a,l,u,p);return v||(r.position+=w),w},write(r,a,l,u,p,v){if(V(l>=0),u<0||p<0)throw new M.ErrnoError(28);if(M.isClosed(r))throw new M.ErrnoError(8);if((r.flags&2097155)===0)throw new M.ErrnoError(8);if(M.isDir(r.node.mode))throw new M.ErrnoError(31);if(!r.stream_ops.write)throw new M.ErrnoError(28);r.seekable&&r.flags&1024&&M.llseek(r,0,2);var w=typeof p<"u";if(!w)p=r.position;else if(!r.seekable)throw new M.ErrnoError(70);var A=r.stream_ops.write(r,a,l,u,p,v);return w||(r.position+=A),A},mmap(r,a,l,u,p){if((u&2)!==0&&(p&2)===0&&(r.flags&2097155)!==2)throw new M.ErrnoError(2);if((r.flags&2097155)===1)throw new M.ErrnoError(2);if(!r.stream_ops.mmap)throw new M.ErrnoError(43);if(!a)throw new M.ErrnoError(28);return r.stream_ops.mmap(r,a,l,u,p)},msync(r,a,l,u,p){return V(l>=0),r.stream_ops.msync?r.stream_ops.msync(r,a,l,u,p):0},ioctl(r,a,l){if(!r.stream_ops.ioctl)throw new M.ErrnoError(59);return r.stream_ops.ioctl(r,a,l)},readFile(r,a={}){if(a.flags=a.flags||0,a.encoding=a.encoding||"binary",a.encoding!=="utf8"&&a.encoding!=="binary")throw new Error(`Invalid encoding type "${a.encoding}"`);var l=M.open(r,a.flags),u=M.stat(r),p=u.size,v=new Uint8Array(p);return M.read(l,v,0,p,0),a.encoding==="utf8"&&(v=di(v)),M.close(l),v},writeFile(r,a,l={}){l.flags=l.flags||577;var u=M.open(r,l.flags,l.mode);if(typeof a=="string"&&(a=new Uint8Array(gt(a,!0))),ArrayBuffer.isView(a))M.write(u,a,0,a.byteLength,void 0,l.canOwn);else throw new Error("Unsupported data type");M.close(u)},cwd:()=>M.currentPath,chdir(r){var a=M.lookupPath(r,{follow:!0});if(a.node===null)throw new M.ErrnoError(44);if(!M.isDir(a.node.mode))throw new M.ErrnoError(54);var l=M.nodePermissions(a.node,"x");if(l)throw new M.ErrnoError(l);M.currentPath=a.path},createDefaultDirectories(){M.mkdir("/tmp"),M.mkdir("/home"),M.mkdir("/home/web_user")},createDefaultDevices(){M.mkdir("/dev"),M.registerDevice(M.makedev(1,3),{read:()=>0,write:(u,p,v,w,A)=>w,llseek:()=>0}),M.mkdev("/dev/null",M.makedev(1,3)),rn.register(M.makedev(5,0),rn.default_tty_ops),rn.register(M.makedev(6,0),rn.default_tty1_ops),M.mkdev("/dev/tty",M.makedev(5,0)),M.mkdev("/dev/tty1",M.makedev(6,0));var r=new Uint8Array(1024),a=0,l=()=>(a===0&&(Ot(r),a=r.byteLength),r[--a]);M.createDevice("/dev","random",l),M.createDevice("/dev","urandom",l),M.mkdir("/dev/shm"),M.mkdir("/dev/shm/tmp")},createSpecialDirectories(){M.mkdir("/proc");var r=M.mkdir("/proc/self");M.mkdir("/proc/self/fd"),M.mount({mount(){var a=M.createNode(r,"fd",16895,73);return a.stream_ops={llseek:rt.stream_ops.llseek},a.node_ops={lookup(l,u){var p=+u,v=M.getStreamChecked(p),w={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>v.path},id:p+1};return w.parent=w,w},readdir(){return Array.from(M.streams.entries()).filter(([l,u])=>u).map(([l,u])=>l.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(r,a,l){r?M.createDevice("/dev","stdin",r):M.symlink("/dev/tty","/dev/stdin"),a?M.createDevice("/dev","stdout",null,a):M.symlink("/dev/tty","/dev/stdout"),l?M.createDevice("/dev","stderr",null,l):M.symlink("/dev/tty1","/dev/stderr");var u=M.open("/dev/stdin",0),p=M.open("/dev/stdout",1),v=M.open("/dev/stderr",1);V(u.fd===0,`invalid handle for stdin (${u.fd})`),V(p.fd===1,`invalid handle for stdout (${p.fd})`),V(v.fd===2,`invalid handle for stderr (${v.fd})`)},staticInit(){M.nameTable=new Array(4096),M.mount(rt,{},"/"),M.createDefaultDirectories(),M.createDefaultDevices(),M.createSpecialDirectories(),M.filesystems={MEMFS:rt}},init(r,a,l){V(!M.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),M.initialized=!0,r??=t.stdin,a??=t.stdout,l??=t.stderr,M.createStandardStreams(r,a,l)},quit(){M.initialized=!1,zl(0);for(var r of M.streams)r&&M.close(r)},findObject(r,a){var l=M.analyzePath(r,a);return l.exists?l.object:null},analyzePath(r,a){try{var l=M.lookupPath(r,{follow:!a});r=l.path}catch{}var u={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var l=M.lookupPath(r,{parent:!0});u.parentExists=!0,u.parentPath=l.path,u.parentObject=l.node,u.name=Ne.basename(r),l=M.lookupPath(r,{follow:!a}),u.exists=!0,u.path=l.path,u.object=l.node,u.name=l.node.name,u.isRoot=l.path==="/"}catch(p){u.error=p.errno}return u},createPath(r,a,l,u){r=typeof r=="string"?r:M.getPath(r);for(var p=a.split("/").reverse();p.length;){var v=p.pop();if(v){var w=Ne.join2(r,v);try{M.mkdir(w)}catch(A){if(A.errno!=20)throw A}r=w}}return w},createFile(r,a,l,u,p){var v=Ne.join2(typeof r=="string"?r:M.getPath(r),a),w=Cl(u,p);return M.create(v,w)},createDataFile(r,a,l,u,p,v){var w=a;r&&(r=typeof r=="string"?r:M.getPath(r),w=a?Ne.join2(r,a):r);var A=Cl(u,p),U=M.create(w,A);if(l){if(typeof l=="string"){for(var X=new Array(l.length),Z=0,ae=l.length;Z<ae;++Z)X[Z]=l.charCodeAt(Z);l=X}M.chmod(U,A|146);var he=M.open(U,577);M.write(he,l,0,l.length,0,v),M.close(he),M.chmod(U,A)}},createDevice(r,a,l,u){var p=Ne.join2(typeof r=="string"?r:M.getPath(r),a),v=Cl(!!l,!!u);M.createDevice.major??=64;var w=M.makedev(M.createDevice.major++,0);return M.registerDevice(w,{open(A){A.seekable=!1},close(A){u?.buffer?.length&&u(10)},read(A,U,X,Z,ae){for(var he=0,oe=0;oe<Z;oe++){var ge;try{ge=l()}catch{throw new M.ErrnoError(29)}if(ge===void 0&&he===0)throw new M.ErrnoError(6);if(ge==null)break;he++,U[X+oe]=ge}return he&&(A.node.atime=Date.now()),he},write(A,U,X,Z,ae){for(var he=0;he<Z;he++)try{u(U[X+he])}catch{throw new M.ErrnoError(29)}return Z&&(A.node.mtime=A.node.ctime=Date.now()),he}}),M.mkdev(p,v,w)},forceLoadFile(r){if(r.isDevice||r.isFolder||r.link||r.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{r.contents=S(r.url),r.usedBytes=r.contents.length}catch{throw new M.ErrnoError(29)}},createLazyFile(r,a,l,u,p){class v{lengthKnown=!1;chunks=[];get(oe){if(!(oe>this.length-1||oe<0)){var ge=oe%this.chunkSize,Je=oe/this.chunkSize|0;return this.getter(Je)[ge]}}setDataGetter(oe){this.getter=oe}cacheLength(){var oe=new XMLHttpRequest;if(oe.open("HEAD",l,!1),oe.send(null),!(oe.status>=200&&oe.status<300||oe.status===304))throw new Error("Couldn't load "+l+". Status: "+oe.status);var ge=Number(oe.getResponseHeader("Content-length")),Je,_t=(Je=oe.getResponseHeader("Accept-Ranges"))&&Je==="bytes",ht=(Je=oe.getResponseHeader("Content-Encoding"))&&Je==="gzip",Nt=1024*1024;_t||(Nt=ge);var St=(Yt,pn)=>{if(Yt>pn)throw new Error("invalid range ("+Yt+", "+pn+") or no bytes requested!");if(pn>ge-1)throw new Error("only "+ge+" bytes available! programmer error!");var Dt=new XMLHttpRequest;if(Dt.open("GET",l,!1),ge!==Nt&&Dt.setRequestHeader("Range","bytes="+Yt+"-"+pn),Dt.responseType="arraybuffer",Dt.overrideMimeType&&Dt.overrideMimeType("text/plain; charset=x-user-defined"),Dt.send(null),!(Dt.status>=200&&Dt.status<300||Dt.status===304))throw new Error("Couldn't load "+l+". Status: "+Dt.status);return Dt.response!==void 0?new Uint8Array(Dt.response||[]):gt(Dt.responseText||"",!0)},on=this;on.setDataGetter(Yt=>{var pn=Yt*Nt,Dt=(Yt+1)*Nt-1;if(Dt=Math.min(Dt,ge-1),typeof on.chunks[Yt]>"u"&&(on.chunks[Yt]=St(pn,Dt)),typeof on.chunks[Yt]>"u")throw new Error("doXHR failed!");return on.chunks[Yt]}),(ht||!ge)&&(Nt=ge=1,ge=this.getter(0).length,Nt=ge,I("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=ge,this._chunkSize=Nt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!s)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var w=new v,A={isDevice:!1,contents:w}}else var A={isDevice:!1,url:l};var U=M.createFile(r,a,A,u,p);A.contents?U.contents=A.contents:A.url&&(U.contents=null,U.url=A.url),Object.defineProperties(U,{usedBytes:{get:function(){return this.contents.length}}});var X={},Z=Object.keys(U.stream_ops);Z.forEach(he=>{var oe=U.stream_ops[he];X[he]=(...ge)=>(M.forceLoadFile(U),oe(...ge))});function ae(he,oe,ge,Je,_t){var ht=he.node.contents;if(_t>=ht.length)return 0;var Nt=Math.min(ht.length-_t,Je);if(V(Nt>=0),ht.slice)for(var St=0;St<Nt;St++)oe[ge+St]=ht[_t+St];else for(var St=0;St<Nt;St++)oe[ge+St]=ht.get(_t+St);return Nt}return X.read=(he,oe,ge,Je,_t)=>(M.forceLoadFile(U),ae(he,oe,ge,Je,_t)),X.mmap=(he,oe,ge,Je,_t)=>{M.forceLoadFile(U);var ht=sn(oe);if(!ht)throw new M.ErrnoError(48);return ae(he,He,ht,oe,ge),{ptr:ht,allocated:!0}},U.stream_ops=X,U},absolutePath(){we("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){we("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){we("FS.createLink has been removed; use FS.symlink instead")},joinPath(){we("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){we("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){we("FS.standardizePath has been removed; use PATH.normalize instead")}},zt={DEFAULT_POLLMASK:5,calculateAt(r,a,l){if(Ne.isAbs(a))return a;var u;if(r===-100)u=M.cwd();else{var p=zt.getStreamFromFD(r);u=p.path}if(a.length==0){if(!l)throw new M.ErrnoError(44);return u}return u+"/"+a},writeStat(r,a){Ee[r>>2]=a.dev,Ee[r+4>>2]=a.mode,_e[r+8>>2]=a.nlink,Ee[r+12>>2]=a.uid,Ee[r+16>>2]=a.gid,Ee[r+20>>2]=a.rdev,E[r+24>>3]=BigInt(a.size),Ee[r+32>>2]=4096,Ee[r+36>>2]=a.blocks;var l=a.atime.getTime(),u=a.mtime.getTime(),p=a.ctime.getTime();return E[r+40>>3]=BigInt(Math.floor(l/1e3)),_e[r+48>>2]=l%1e3*1e3*1e3,E[r+56>>3]=BigInt(Math.floor(u/1e3)),_e[r+64>>2]=u%1e3*1e3*1e3,E[r+72>>3]=BigInt(Math.floor(p/1e3)),_e[r+80>>2]=p%1e3*1e3*1e3,E[r+88>>3]=BigInt(a.ino),0},writeStatFs(r,a){Ee[r+4>>2]=a.bsize,Ee[r+40>>2]=a.bsize,Ee[r+8>>2]=a.blocks,Ee[r+12>>2]=a.bfree,Ee[r+16>>2]=a.bavail,Ee[r+20>>2]=a.files,Ee[r+24>>2]=a.ffree,Ee[r+28>>2]=a.fsid,Ee[r+44>>2]=a.flags,Ee[r+36>>2]=a.namelen},doMsync(r,a,l,u,p){if(!M.isFile(a.node.mode))throw new M.ErrnoError(43);if(u&2)return 0;var v=Qe.slice(r,r+l);M.msync(a,v,p,l,u)},getStreamFromFD(r){var a=M.getStreamChecked(r);return a},varargs:void 0,getStr(r){var a=Dn(r);return a}};function hf(r,a,l){try{var u=zt.getStreamFromFD(r);if(V(!l),u.fd===a)return-28;if(a<0||a>=M.MAX_OPEN_FDS)return-8;var p=M.getStream(a);return p&&M.close(p),M.dupStream(u,a).fd}catch(v){if(typeof M>"u"||v.name!=="ErrnoError")throw v;return-v.errno}}var ta=()=>{V(zt.varargs!=null);var r=Ee[+zt.varargs>>2];return zt.varargs+=4,r},Sr=ta;function uf(r,a,l){zt.varargs=l;try{var u=zt.getStreamFromFD(r);switch(a){case 0:{var p=ta();if(p<0)return-28;for(;M.streams[p];)p++;var v;return v=M.dupStream(u,p),v.fd}case 1:case 2:return 0;case 3:return u.flags;case 4:{var p=ta();return u.flags|=p,0}case 12:{var p=Sr(),w=0;return mt[p+w>>1]=2,0}case 13:case 14:return 0}return-28}catch(A){if(typeof M>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function df(r,a){try{return zt.writeStat(a,M.fstat(r))}catch(l){if(typeof M>"u"||l.name!=="ErrnoError")throw l;return-l.errno}}function ff(r,a,l){zt.varargs=l;try{var u=zt.getStreamFromFD(r);switch(a){case 21509:return u.tty?0:-59;case 21505:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcgets){var p=u.tty.ops.ioctl_tcgets(u),v=Sr();Ee[v>>2]=p.c_iflag||0,Ee[v+4>>2]=p.c_oflag||0,Ee[v+8>>2]=p.c_cflag||0,Ee[v+12>>2]=p.c_lflag||0;for(var w=0;w<32;w++)He[v+w+17]=p.c_cc[w]||0;return 0}return 0}case 21510:case 21511:case 21512:return u.tty?0:-59;case 21506:case 21507:case 21508:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcsets){for(var v=Sr(),A=Ee[v>>2],U=Ee[v+4>>2],X=Ee[v+8>>2],Z=Ee[v+12>>2],ae=[],w=0;w<32;w++)ae.push(He[v+w+17]);return u.tty.ops.ioctl_tcsets(u.tty,a,{c_iflag:A,c_oflag:U,c_cflag:X,c_lflag:Z,c_cc:ae})}return 0}case 21519:{if(!u.tty)return-59;var v=Sr();return Ee[v>>2]=0,0}case 21520:return u.tty?-28:-59;case 21531:{var v=Sr();return M.ioctl(u,a,v)}case 21523:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tiocgwinsz){var he=u.tty.ops.ioctl_tiocgwinsz(u.tty),v=Sr();mt[v>>1]=he[0],mt[v+2>>1]=he[1]}return 0}case 21524:return u.tty?0:-59;case 21515:return u.tty?0:-59;default:return-28}}catch(oe){if(typeof M>"u"||oe.name!=="ErrnoError")throw oe;return-oe.errno}}function pf(r,a){try{return r=zt.getStr(r),zt.writeStat(a,M.lstat(r))}catch(l){if(typeof M>"u"||l.name!=="ErrnoError")throw l;return-l.errno}}function mf(r,a,l,u){try{a=zt.getStr(a);var p=u&256,v=u&4096;return u=u&-6401,V(!u,`unknown flags in __syscall_newfstatat: ${u}`),a=zt.calculateAt(r,a,v),zt.writeStat(l,p?M.lstat(a):M.stat(a))}catch(w){if(typeof M>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function gf(r,a,l,u){zt.varargs=u;try{a=zt.getStr(a),a=zt.calculateAt(r,a);var p=u?ta():0;return M.open(a,l,p).fd}catch(v){if(typeof M>"u"||v.name!=="ErrnoError")throw v;return-v.errno}}function xf(r,a){try{return r=zt.getStr(r),zt.writeStat(a,M.stat(r))}catch(l){if(typeof M>"u"||l.name!=="ErrnoError")throw l;return-l.errno}}var _f=()=>we("native code called abort()"),$t=r=>{for(var a="";;){var l=Qe[r++];if(!l)return a;a+=String.fromCharCode(l)}},Mr={},Yi={},na={},is=class extends Error{constructor(a){super(a),this.name="BindingError"}},xt=r=>{throw new is(r)};function vf(r,a,l={}){var u=a.name;if(r||xt(`type "${u}" must have a positive integer typeid pointer`),Yi.hasOwnProperty(r)){if(l.ignoreDuplicateRegistrations)return;xt(`Cannot register type '${u}' twice`)}if(Yi[r]=a,delete na[r],Mr.hasOwnProperty(r)){var p=Mr[r];delete Mr[r],p.forEach(v=>v())}}function Fn(r,a,l={}){if(a.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return vf(r,a,l)}var vh=(r,a,l)=>{switch(a){case 1:return l?u=>He[u]:u=>Qe[u];case 2:return l?u=>mt[u>>1]:u=>Fe[u>>1];case 4:return l?u=>Ee[u>>2]:u=>_e[u>>2];case 8:return l?u=>E[u>>3]:u=>J[u>>3];default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},ji=r=>{if(r===null)return"null";var a=typeof r;return a==="object"||a==="array"||a==="function"?r.toString():""+r},yh=(r,a,l,u)=>{if(a<l||a>u)throw new TypeError(`Passing a number "${ji(a)}" from JS side to C/C++ side to an argument of type "${r}", which is outside the valid range [${l}, ${u}]!`)},yf=(r,a,l,u,p)=>{a=$t(a);let v=u===0n,w=A=>A;if(v){let A=l*8;w=U=>BigInt.asUintN(A,U),p=w(p)}Fn(r,{name:a,fromWireType:w,toWireType:(A,U)=>{if(typeof U=="number")U=BigInt(U);else if(typeof U!="bigint")throw new TypeError(`Cannot convert "${ji(U)}" to ${this.name}`);return yh(a,U,u,p),U},argPackAdvance:ei,readValueFromPointer:vh(a,l,!v),destructorFunction:null})},ei=8,bf=(r,a,l,u)=>{a=$t(a),Fn(r,{name:a,fromWireType:function(p){return!!p},toWireType:function(p,v){return v?l:u},argPackAdvance:ei,readValueFromPointer:function(p){return this.fromWireType(Qe[p])},destructorFunction:null})},Sf=r=>({count:r.count,deleteScheduled:r.deleteScheduled,preservePointerOnDelete:r.preservePointerOnDelete,ptr:r.ptr,ptrType:r.ptrType,smartPtr:r.smartPtr,smartPtrType:r.smartPtrType}),Rl=r=>{function a(l){return l.$$.ptrType.registeredClass.name}xt(a(r)+" instance already deleted")},Pl=!1,bh=r=>{},Mf=r=>{r.smartPtr?r.smartPtrType.rawDestructor(r.smartPtr):r.ptrType.registeredClass.rawDestructor(r.ptr)},Sh=r=>{r.count.value-=1;var a=r.count.value===0;a&&Mf(r)},Mh=(r,a,l)=>{if(a===l)return r;if(l.baseClass===void 0)return null;var u=Mh(r,a,l.baseClass);return u===null?null:l.downcast(u)},wh={},wf={},Ef=(r,a)=>{for(a===void 0&&xt("ptr should not be undefined");r.baseClass;)a=r.upcast(a),r=r.baseClass;return a},Tf=(r,a)=>(a=Ef(r,a),wf[a]),Af=class extends Error{constructor(a){super(a),this.name="InternalError"}},ia=r=>{throw new Af(r)},ra=(r,a)=>{(!a.ptrType||!a.ptr)&&ia("makeClassHandle requires ptr and ptrType");var l=!!a.smartPtrType,u=!!a.smartPtr;return l!==u&&ia("Both smartPtrType and smartPtr must be specified"),a.count={value:1},rs(Object.create(r,{$$:{value:a,writable:!0}}))};function Eh(r){var a=this.getPointee(r);if(!a)return this.destructor(r),null;var l=Tf(this.registeredClass,a);if(l!==void 0){if(l.$$.count.value===0)return l.$$.ptr=a,l.$$.smartPtr=r,l.clone();var u=l.clone();return this.destructor(r),u}function p(){return this.isSmartPointer?ra(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:r}):ra(this.registeredClass.instancePrototype,{ptrType:this,ptr:r})}var v=this.registeredClass.getActualType(a),w=wh[v];if(!w)return p.call(this);var A;this.isConst?A=w.constPointerType:A=w.pointerType;var U=Mh(a,this.registeredClass,A.registeredClass);return U===null?p.call(this):this.isSmartPointer?ra(A.registeredClass.instancePrototype,{ptrType:A,ptr:U,smartPtrType:this,smartPtr:r}):ra(A.registeredClass.instancePrototype,{ptrType:A,ptr:U})}var rs=r=>typeof FinalizationRegistry>"u"?(rs=a=>a,r):(Pl=new FinalizationRegistry(a=>{console.warn(a.leakWarning),Sh(a.$$)}),rs=a=>{var l=a.$$,u=!!l.smartPtr;if(u){var p={$$:l},v=l.ptrType.registeredClass,w=new Error(`Embind found a leaked C++ instance ${v.name} <${Qn(l.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(w,Eh),p.leakWarning=w.stack.replace(/^Error: /,""),Pl.register(a,p,a)}return a},bh=a=>Pl.unregister(a),rs(r)),sa=[],Cf=()=>{for(;sa.length;){var r=sa.pop();r.$$.deleteScheduled=!1,r.delete()}},Th,Rf=()=>{let r=aa.prototype;Object.assign(r,{isAliasOf(l){if(!(this instanceof aa)||!(l instanceof aa))return!1;var u=this.$$.ptrType.registeredClass,p=this.$$.ptr;l.$$=l.$$;for(var v=l.$$.ptrType.registeredClass,w=l.$$.ptr;u.baseClass;)p=u.upcast(p),u=u.baseClass;for(;v.baseClass;)w=v.upcast(w),v=v.baseClass;return u===v&&p===w},clone(){if(this.$$.ptr||Rl(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var l=rs(Object.create(Object.getPrototypeOf(this),{$$:{value:Sf(this.$$)}}));return l.$$.count.value+=1,l.$$.deleteScheduled=!1,l},delete(){this.$$.ptr||Rl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&xt("Object already scheduled for deletion"),bh(this),Sh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Rl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&xt("Object already scheduled for deletion"),sa.push(this),sa.length===1&&Th&&Th(Cf),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(r[a]=r.delete)};function aa(){}var oa=(r,a)=>Object.defineProperty(a,"name",{value:r}),Il=(r,a,l)=>{if(r[a].overloadTable===void 0){var u=r[a];r[a]=function(...p){return r[a].overloadTable.hasOwnProperty(p.length)||xt(`Function '${l}' called with an invalid number of arguments (${p.length}) - expects one of (${r[a].overloadTable})!`),r[a].overloadTable[p.length].apply(this,p)},r[a].overloadTable=[],r[a].overloadTable[u.argCount]=u}},Dl=(r,a,l)=>{t.hasOwnProperty(r)?((l===void 0||t[r].overloadTable!==void 0&&t[r].overloadTable[l]!==void 0)&&xt(`Cannot register public name '${r}' twice`),Il(t,r,r),t[r].overloadTable.hasOwnProperty(l)&&xt(`Cannot register multiple overloads of a function with the same number of arguments (${l})!`),t[r].overloadTable[l]=a):(t[r]=a,t[r].argCount=l)},Pf=48,If=57,Df=r=>{V(typeof r=="string"),r=r.replace(/[^a-zA-Z0-9_]/g,"$");var a=r.charCodeAt(0);return a>=Pf&&a<=If?`_${r}`:r};function Ff(r,a,l,u,p,v,w,A){this.name=r,this.constructor=a,this.instancePrototype=l,this.rawDestructor=u,this.baseClass=p,this.getActualType=v,this.upcast=w,this.downcast=A,this.pureVirtualFunctions=[]}var la=(r,a,l)=>{for(;a!==l;)a.upcast||xt(`Expected null or instance of ${l.name}, got an instance of ${a.name}`),r=a.upcast(r),a=a.baseClass;return r};function Lf(r,a){if(a===null)return this.isReference&&xt(`null is not a valid ${this.name}`),0;a.$$||xt(`Cannot pass "${ji(a)}" as a ${this.name}`),a.$$.ptr||xt(`Cannot pass deleted object as a pointer of type ${this.name}`);var l=a.$$.ptrType.registeredClass,u=la(a.$$.ptr,l,this.registeredClass);return u}function Uf(r,a){var l;if(a===null)return this.isReference&&xt(`null is not a valid ${this.name}`),this.isSmartPointer?(l=this.rawConstructor(),r!==null&&r.push(this.rawDestructor,l),l):0;(!a||!a.$$)&&xt(`Cannot pass "${ji(a)}" as a ${this.name}`),a.$$.ptr||xt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&xt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var u=a.$$.ptrType.registeredClass;if(l=la(a.$$.ptr,u,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&xt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?l=a.$$.smartPtr:xt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:l=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)l=a.$$.smartPtr;else{var p=a.clone();l=this.rawShare(l,qt.toHandle(()=>p.delete())),r!==null&&r.push(this.rawDestructor,l)}break;default:xt("Unsupporting sharing policy")}return l}function Nf(r,a){if(a===null)return this.isReference&&xt(`null is not a valid ${this.name}`),0;a.$$||xt(`Cannot pass "${ji(a)}" as a ${this.name}`),a.$$.ptr||xt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&xt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var l=a.$$.ptrType.registeredClass,u=la(a.$$.ptr,l,this.registeredClass);return u}function ca(r){return this.fromWireType(_e[r>>2])}var Of=()=>{Object.assign(ha.prototype,{getPointee(r){return this.rawGetPointee&&(r=this.rawGetPointee(r)),r},destructor(r){this.rawDestructor?.(r)},argPackAdvance:ei,readValueFromPointer:ca,fromWireType:Eh})};function ha(r,a,l,u,p,v,w,A,U,X,Z){this.name=r,this.registeredClass=a,this.isReference=l,this.isConst=u,this.isSmartPointer=p,this.pointeeType=v,this.sharingPolicy=w,this.rawGetPointee=A,this.rawConstructor=U,this.rawShare=X,this.rawDestructor=Z,!p&&a.baseClass===void 0?u?(this.toWireType=Lf,this.destructorFunction=null):(this.toWireType=Nf,this.destructorFunction=null):this.toWireType=Uf}var Ah=(r,a,l)=>{t.hasOwnProperty(r)||ia("Replacing nonexistent public symbol"),t[r].overloadTable!==void 0&&l!==void 0?t[r].overloadTable[l]=a:(t[r]=a,t[r].argCount=l)},Ch=[],ua,ye=r=>{var a=Ch[r];return a||(Ch[r]=a=ua.get(r)),V(ua.get(r)==a,"JavaScript-side Wasm function table mirror is out of date!"),a},ti=(r,a,l=!1)=>{V(!l,"Async bindings are only supported with JSPI."),r=$t(r);function u(){var v=ye(a);return v}var p=u();return typeof p!="function"&&xt(`unknown function pointer with signature ${r}: ${a}`),p};class kf extends Error{}var Rh=r=>{var a=qh(r),l=$t(a);return Gn(a),l},Zi=(r,a)=>{var l=[],u={};function p(v){if(!u[v]&&!Yi[v]){if(na[v]){na[v].forEach(p);return}l.push(v),u[v]=!0}}throw a.forEach(p),new kf(`${r}: `+l.map(Rh).join([", "]))},Hn=(r,a,l)=>{r.forEach(A=>na[A]=a);function u(A){var U=l(A);U.length!==r.length&&ia("Mismatched type converter count");for(var X=0;X<r.length;++X)Fn(r[X],U[X])}var p=new Array(a.length),v=[],w=0;a.forEach((A,U)=>{Yi.hasOwnProperty(A)?p[U]=Yi[A]:(v.push(A),Mr.hasOwnProperty(A)||(Mr[A]=[]),Mr[A].push(()=>{p[U]=Yi[A],++w,w===v.length&&u(p)}))}),v.length===0&&u(p)},Bf=(r,a,l,u,p,v,w,A,U,X,Z,ae,he)=>{Z=$t(Z),v=ti(p,v),A&&=ti(w,A),X&&=ti(U,X),he=ti(ae,he);var oe=Df(Z);Dl(oe,function(){Zi(`Cannot construct ${Z} due to unbound types`,[u])}),Hn([r,a,l],u?[u]:[],ge=>{ge=ge[0];var Je,_t;u?(Je=ge.registeredClass,_t=Je.instancePrototype):_t=aa.prototype;var ht=oa(Z,function(...Dt){if(Object.getPrototypeOf(this)!==Nt)throw new is(`Use 'new' to construct ${Z}`);if(St.constructor_body===void 0)throw new is(`${Z} has no accessible constructor`);var Qi=St.constructor_body[Dt.length];if(Qi===void 0)throw new is(`Tried to invoke ctor of ${Z} with invalid number of parameters (${Dt.length}) - expected (${Object.keys(St.constructor_body).toString()}) parameters instead!`);return Qi.apply(this,Dt)}),Nt=Object.create(_t,{constructor:{value:ht}});ht.prototype=Nt;var St=new Ff(Z,ht,Nt,he,Je,v,A,X);St.baseClass&&(St.baseClass.__derivedClasses??=[],St.baseClass.__derivedClasses.push(St));var on=new ha(Z,St,!0,!1,!1),Yt=new ha(Z+"*",St,!1,!1,!1),pn=new ha(Z+" const*",St,!1,!0,!1);return wh[r]={pointerType:Yt,constPointerType:pn},Ah(oe,ht),[on,Yt,pn]})},Fl=r=>{for(;r.length;){var a=r.pop(),l=r.pop();l(a)}};function Ph(r){for(var a=1;a<r.length;++a)if(r[a]!==null&&r[a].destructorFunction===void 0)return!0;return!1}function zf(r,a,l,u,p){if(r<a||r>l){var v=a==l?a:`${a} to ${l}`;p(`function ${u} called with ${r} arguments, expected ${v}`)}}function Vf(r,a,l,u){var p=Ph(r),v=r.length-2,w=[],A=["fn"];a&&A.push("thisWired");for(var U=0;U<v;++U)w.push(`arg${U}`),A.push(`arg${U}Wired`);w=w.join(","),A=A.join(",");var X=`return function (${w}) {
`;X+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,p&&(X+=`var destructors = [];
`);var Z=p?"destructors":"null",ae=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];a&&(X+=`var thisWired = classParam['toWireType'](${Z}, this);
`);for(var U=0;U<v;++U)X+=`var arg${U}Wired = argType${U}['toWireType'](${Z}, arg${U});
`,ae.push(`argType${U}`);X+=(l||u?"var rv = ":"")+`invoker(${A});
`;var he=l?"rv":"";if(p)X+=`runDestructors(destructors);
`;else for(var U=a?1:2;U<r.length;++U){var oe=U===1?"thisWired":"arg"+(U-2)+"Wired";r[U].destructorFunction!==null&&(X+=`${oe}_dtor(${oe});
`,ae.push(`${oe}_dtor`))}return l&&(X+=`var ret = retType['fromWireType'](rv);
return ret;
`),X+=`}
`,ae.push("checkArgCount","minArgs","maxArgs"),X=`if (arguments.length !== ${ae.length}){ throw new Error(humanName + "Expected ${ae.length} closure arguments " + arguments.length + " given."); }
${X}`,[ae,X]}function Hf(r){for(var a=r.length-2,l=r.length-1;l>=2&&r[l].optional;--l)a--;return a}function da(r,a,l,u,p,v){var w=a.length;w<2&&xt("argTypes array size mismatch! Must at least get return value and 'this' types!"),V(!v,"Async bindings are only supported with JSPI.");for(var A=a[1]!==null&&l!==null,U=Ph(a),X=a[0].name!=="void",Z=w-2,ae=Hf(a),he=[r,xt,u,p,Fl,a[0],a[1]],oe=0;oe<w-2;++oe)he.push(a[oe+2]);if(!U)for(var oe=A?1:2;oe<a.length;++oe)a[oe].destructorFunction!==null&&he.push(a[oe].destructorFunction);he.push(zf,ae,Z);let[ge,Je]=Vf(a,A,X,v);var _t=new Function(...ge,Je)(...he);return oa(r,_t)}var fa=(r,a)=>{for(var l=[],u=0;u<r;u++)l.push(_e[a+u*4>>2]);return l},Ll=r=>{r=r.trim();let a=r.indexOf("(");return a===-1?r:(V(r.endsWith(")"),"Parentheses for argument names should match."),r.slice(0,a))},Gf=(r,a,l,u,p,v,w,A,U)=>{var X=fa(l,u);a=$t(a),a=Ll(a),v=ti(p,v,A),Hn([],[r],Z=>{Z=Z[0];var ae=`${Z.name}.${a}`;function he(){Zi(`Cannot call ${ae} due to unbound types`,X)}a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var oe=Z.registeredClass.constructor;return oe[a]===void 0?(he.argCount=l-1,oe[a]=he):(Il(oe,a,ae),oe[a].overloadTable[l-1]=he),Hn([],X,ge=>{var Je=[ge[0],null].concat(ge.slice(1)),_t=da(ae,Je,null,v,w,A);if(oe[a].overloadTable===void 0?(_t.argCount=l-1,oe[a]=_t):oe[a].overloadTable[l-1]=_t,Z.registeredClass.__derivedClasses)for(let ht of Z.registeredClass.__derivedClasses)ht.constructor.hasOwnProperty(a)||(ht.constructor[a]=_t);return[]}),[]})},Wf=(r,a,l,u,p,v)=>{V(a>0);var w=fa(a,l);p=ti(u,p);var A=[v],U=[];Hn([],[r],X=>{X=X[0];var Z=`constructor ${X.name}`;if(X.registeredClass.constructor_body===void 0&&(X.registeredClass.constructor_body=[]),X.registeredClass.constructor_body[a-1]!==void 0)throw new is(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${X.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return X.registeredClass.constructor_body[a-1]=()=>{Zi(`Cannot construct ${X.name} due to unbound types`,w)},Hn([],w,ae=>(ae.splice(1,0,null),X.registeredClass.constructor_body[a-1]=da(Z,ae,null,p,v),[])),[]})},Xf=(r,a,l,u,p,v,w,A,U,X)=>{var Z=fa(l,u);a=$t(a),a=Ll(a),v=ti(p,v,U),Hn([],[r],ae=>{ae=ae[0];var he=`${ae.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]),A&&ae.registeredClass.pureVirtualFunctions.push(a);function oe(){Zi(`Cannot call ${he} due to unbound types`,Z)}var ge=ae.registeredClass.instancePrototype,Je=ge[a];return Je===void 0||Je.overloadTable===void 0&&Je.className!==ae.name&&Je.argCount===l-2?(oe.argCount=l-2,oe.className=ae.name,ge[a]=oe):(Il(ge,a,he),ge[a].overloadTable[l-2]=oe),Hn([],Z,_t=>{var ht=da(he,_t,ae,v,w,U);return ge[a].overloadTable===void 0?(ht.argCount=l-2,ge[a]=ht):ge[a].overloadTable[l-2]=ht,[]}),[]})},Ih=(r,a,l)=>(r instanceof Object||xt(`${l} with invalid "this": ${r}`),r instanceof a.registeredClass.constructor||xt(`${l} incompatible with "this" of type ${r.constructor.name}`),r.$$.ptr||xt(`cannot call emscripten binding method ${l} on deleted object`),la(r.$$.ptr,r.$$.ptrType.registeredClass,a.registeredClass)),$f=(r,a,l,u,p,v,w,A,U,X)=>{a=$t(a),p=ti(u,p),Hn([],[r],Z=>{Z=Z[0];var ae=`${Z.name}.${a}`,he={get(){Zi(`Cannot access ${ae} due to unbound types`,[l,w])},enumerable:!0,configurable:!0};return U?he.set=()=>Zi(`Cannot access ${ae} due to unbound types`,[l,w]):he.set=oe=>xt(ae+" is a read-only property"),Object.defineProperty(Z.registeredClass.instancePrototype,a,he),Hn([],U?[l,w]:[l],oe=>{var ge=oe[0],Je={get(){var ht=Ih(this,Z,ae+" getter");return ge.fromWireType(p(v,ht))},enumerable:!0};if(U){U=ti(A,U);var _t=oe[1];Je.set=function(ht){var Nt=Ih(this,Z,ae+" setter"),St=[];U(X,Nt,_t.toWireType(St,ht)),Fl(St)}}return Object.defineProperty(Z.registeredClass.instancePrototype,a,Je),[]}),[]})},qf=(r,a,l)=>{r=$t(r),Hn([],[a],u=>(u=u[0],t[r]=u.fromWireType(l),[]))},Dh=[],ni=[0,1,,1,null,1,!0,1,!1,1],Ul=r=>{r>9&&--ni[r+1]===0&&(V(ni[r]!==void 0,"Decref for unallocated handle."),ni[r]=void 0,Dh.push(r))},qt={toValue:r=>(r||xt(`Cannot use deleted val. handle = ${r}`),V(r===2||ni[r]!==void 0&&r%2===0,`invalid handle: ${r}`),ni[r]),toHandle:r=>{switch(r){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=Dh.pop()||ni.length;return ni[a]=r,ni[a+1]=1,a}}}},Fh={name:"emscripten::val",fromWireType:r=>{var a=qt.toValue(r);return Ul(r),a},toWireType:(r,a)=>qt.toHandle(a),argPackAdvance:ei,readValueFromPointer:ca,destructorFunction:null},Lh=r=>Fn(r,Fh),Yf=(r,a,l)=>{switch(a){case 1:return l?function(u){return this.fromWireType(He[u])}:function(u){return this.fromWireType(Qe[u])};case 2:return l?function(u){return this.fromWireType(mt[u>>1])}:function(u){return this.fromWireType(Fe[u>>1])};case 4:return l?function(u){return this.fromWireType(Ee[u>>2])}:function(u){return this.fromWireType(_e[u>>2])};default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},jf=(r,a,l,u)=>{a=$t(a);function p(){}p.values={},Fn(r,{name:a,constructor:p,fromWireType:function(v){return this.constructor.values[v]},toWireType:(v,w)=>w.value,argPackAdvance:ei,readValueFromPointer:Yf(a,l,u),destructorFunction:null}),Dl(a,p)},pa=(r,a)=>{var l=Yi[r];return l===void 0&&xt(`${a} has unknown type ${Rh(r)}`),l},Zf=(r,a,l)=>{var u=pa(r,"enum");a=$t(a);var p=u.constructor,v=Object.create(u.constructor.prototype,{value:{value:l},constructor:{value:oa(`${u.name}_${a}`,function(){})}});p.values[l]=v,p[a]=v},Jf=(r,a)=>{switch(a){case 4:return function(l){return this.fromWireType(nt[l>>2])};case 8:return function(l){return this.fromWireType(N[l>>3])};default:throw new TypeError(`invalid float width (${a}): ${r}`)}},Kf=(r,a,l)=>{a=$t(a),Fn(r,{name:a,fromWireType:u=>u,toWireType:(u,p)=>{if(typeof p!="number"&&typeof p!="boolean")throw new TypeError(`Cannot convert ${ji(p)} to ${this.name}`);return p},argPackAdvance:ei,readValueFromPointer:Jf(a,l),destructorFunction:null})},Qf=(r,a,l,u,p,v,w,A)=>{var U=fa(a,l);r=$t(r),r=Ll(r),p=ti(u,p,w),Dl(r,function(){Zi(`Cannot call ${r} due to unbound types`,U)},a-1),Hn([],U,X=>{var Z=[X[0],null].concat(X.slice(1));return Ah(r,da(r,Z,null,p,v,w),a-1),[]})},ep=(r,a,l,u,p)=>{a=$t(a);let v=u===0,w=U=>U;if(v){var A=32-8*l;w=U=>U<<A>>>A,p=w(p)}Fn(r,{name:a,fromWireType:w,toWireType:(U,X)=>{if(typeof X!="number"&&typeof X!="boolean")throw new TypeError(`Cannot convert "${ji(X)}" to ${a}`);return yh(a,X,u,p),X},argPackAdvance:ei,readValueFromPointer:vh(a,l,u!==0),destructorFunction:null})},tp=(r,a,l)=>{var u=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],p=u[a];function v(w){var A=_e[w>>2],U=_e[w+4>>2];return new p(He.buffer,U,A)}l=$t(l),Fn(r,{name:l,fromWireType:v,argPackAdvance:ei,readValueFromPointer:v},{ignoreDuplicateRegistrations:!0})},np=Object.assign({optional:!0},Fh),ip=(r,a)=>{Fn(r,np)},Ji=(r,a,l)=>(V(typeof l=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Ut(r,Qe,a,l)),rp=(r,a)=>{a=$t(a);var l=!0;Fn(r,{name:a,fromWireType(u){var p=_e[u>>2],v=u+4,w;if(l)for(var A=v,U=0;U<=p;++U){var X=v+U;if(U==p||Qe[X]==0){var Z=X-A,ae=Dn(A,Z);w===void 0?w=ae:(w+="\0",w+=ae),A=X+1}}else{for(var he=new Array(p),U=0;U<p;++U)he[U]=String.fromCharCode(Qe[v+U]);w=he.join("")}return Gn(u),w},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var v,w=typeof p=="string";w||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||xt("Cannot pass non-string to std::string"),l&&w?v=Ge(p):v=p.length;var A=Bl(4+v+1),U=A+4;if(_e[A>>2]=v,w)if(l)Ji(p,U,v+1);else for(var X=0;X<v;++X){var Z=p.charCodeAt(X);Z>255&&(Gn(A),xt("String has UTF-16 code units that do not fit in 8 bits")),Qe[U+X]=Z}else Qe.set(p,U);return u!==null&&u.push(Gn,A),A},argPackAdvance:ei,readValueFromPointer:ca,destructorFunction(u){Gn(u)}})},Uh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,sp=(r,a)=>{V(r%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var l=r>>1,u=l+a/2,p=l;!(p>=u)&&Fe[p];)++p;if(p-l>16&&Uh)return Uh.decode(Fe.subarray(l,p));for(var v="",w=l;!(w>=u);++w){var A=Fe[w];if(A==0)break;v+=String.fromCharCode(A)}return v},ap=(r,a,l)=>{if(V(a%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),V(typeof l=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),l??=2147483647,l<2)return 0;l-=2;for(var u=a,p=l<r.length*2?l/2:r.length,v=0;v<p;++v){var w=r.charCodeAt(v);mt[a>>1]=w,a+=2}return mt[a>>1]=0,a-u},op=r=>r.length*2,lp=(r,a)=>{V(r%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var l="",u=0;!(u>=a/4);u++){var p=Ee[r+u*4>>2];if(!p)break;l+=String.fromCodePoint(p)}return l},cp=(r,a,l)=>{if(V(a%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),V(typeof l=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),l??=2147483647,l<4)return 0;for(var u=a,p=u+l-4,v=0;v<r.length;++v){var w=r.codePointAt(v);if(w>65535&&v++,Ee[a>>2]=w,a+=4,a+4>p)break}return Ee[a>>2]=0,a-u},hp=r=>{for(var a=0,l=0;l<r.length;++l){var u=r.codePointAt(l);u>65535&&l++,a+=4}return a},up=(r,a,l)=>{l=$t(l);var u,p,v,w;a===2?(u=sp,p=ap,w=op,v=A=>Fe[A>>1]):a===4&&(u=lp,p=cp,w=hp,v=A=>_e[A>>2]),Fn(r,{name:l,fromWireType:A=>{for(var U=_e[A>>2],X,Z=A+4,ae=0;ae<=U;++ae){var he=A+4+ae*a;if(ae==U||v(he)==0){var oe=he-Z,ge=u(Z,oe);X===void 0?X=ge:(X+="\0",X+=ge),Z=he+a}}return Gn(A),X},toWireType:(A,U)=>{typeof U!="string"&&xt(`Cannot pass non-string to C++ string type ${l}`);var X=w(U),Z=Bl(4+X+a);return _e[Z>>2]=X/a,p(U,Z+4,X+a),A!==null&&A.push(Gn,Z),Z},argPackAdvance:ei,readValueFromPointer:ca,destructorFunction(A){Gn(A)}})},dp=(r,a)=>{Lh(r)},fp=(r,a)=>{a=$t(a),Fn(r,{isVoid:!0,name:a,argPackAdvance:0,fromWireType:()=>{},toWireType:(l,u)=>{}})},pp=()=>{throw new Xe},Nh=(r,a,l)=>{var u=[],p=r.toWireType(u,l);return u.length&&(_e[a>>2]=qt.toHandle(u)),p},mp=(r,a,l)=>(r=qt.toValue(r),a=pa(a,"emval::as"),Nh(a,l,r)),ma=[],gp=(r,a,l,u)=>(r=ma[r],a=qt.toValue(a),r(null,a,l,u)),xp={},Nl=r=>{var a=xp[r];return a===void 0?$t(r):a},_p=(r,a,l,u,p)=>(r=ma[r],a=qt.toValue(a),l=Nl(l),r(a,a[l],u,p)),Oh=()=>globalThis,vp=r=>r===0?qt.toHandle(Oh()):(r=Nl(r),qt.toHandle(Oh()[r])),yp=r=>{var a=ma.length;return ma.push(r),a},bp=(r,a)=>{for(var l=new Array(r),u=0;u<r;++u)l[u]=pa(_e[a+u*4>>2],`parameter ${u}`);return l},Sp=(r,a,l)=>{var u=bp(r,a),p=u.shift();r--;var v=`return function (obj, func, destructorsRef, args) {
`,w=0,A=[];l===0&&A.push("obj");for(var U=["retType"],X=[p],Z=0;Z<r;++Z)A.push(`arg${Z}`),U.push(`argType${Z}`),X.push(u[Z]),v+=`  var arg${Z} = argType${Z}.readValueFromPointer(args${w?"+"+w:""});
`,w+=u[Z].argPackAdvance;var ae=l===1?"new func":"func.call";v+=`  var rv = ${ae}(${A.join(", ")});
`,p.isVoid||(U.push("emval_returnValue"),X.push(Nh),v+=`  return emval_returnValue(retType, destructorsRef, rv);
`),v+=`};
`;var he=new Function(...U,v)(...X),oe=`methodCaller<(${u.map(ge=>ge.name).join(", ")}) => ${p.name}>`;return yp(oa(oe,he))},Mp=(r,a)=>(r=qt.toValue(r),a=qt.toValue(a),qt.toHandle(r[a])),wp=r=>{r>9&&(ni[r+1]+=1)},Ep=r=>(r=qt.toValue(r),typeof r=="number"),Tp=r=>(r=qt.toValue(r),typeof r=="string"),Ap=()=>qt.toHandle([]),Cp=r=>qt.toHandle(Nl(r)),Rp=r=>{var a=qt.toValue(r);Fl(a),Ul(r)},Pp=(r,a)=>{r=pa(r,"_emval_take_value");var l=r.readValueFromPointer(a);return qt.toHandle(l)},Ip=r=>{throw r=qt.toValue(r),r},Dp=r=>r%4===0&&(r%100!==0||r%400===0),Fp=[0,31,60,91,121,152,182,213,244,274,305,335],Lp=[0,31,59,90,120,151,181,212,243,273,304,334],kh=r=>{var a=Dp(r.getFullYear()),l=a?Fp:Lp,u=l[r.getMonth()]+r.getDate()-1;return u},Up=9007199254740992,Np=-9007199254740992,Ol=r=>r<Np||r>Up?NaN:Number(r);function Op(r,a){r=Ol(r);var l=new Date(r*1e3);Ee[a>>2]=l.getSeconds(),Ee[a+4>>2]=l.getMinutes(),Ee[a+8>>2]=l.getHours(),Ee[a+12>>2]=l.getDate(),Ee[a+16>>2]=l.getMonth(),Ee[a+20>>2]=l.getFullYear()-1900,Ee[a+24>>2]=l.getDay();var u=kh(l)|0;Ee[a+28>>2]=u,Ee[a+36>>2]=-(l.getTimezoneOffset()*60);var p=new Date(l.getFullYear(),0,1),v=new Date(l.getFullYear(),6,1).getTimezoneOffset(),w=p.getTimezoneOffset(),A=(v!=w&&l.getTimezoneOffset()==Math.min(w,v))|0;Ee[a+32>>2]=A}var kp=function(r){var a=(()=>{var l=new Date(Ee[r+20>>2]+1900,Ee[r+16>>2],Ee[r+12>>2],Ee[r+8>>2],Ee[r+4>>2],Ee[r>>2],0),u=Ee[r+32>>2],p=l.getTimezoneOffset(),v=new Date(l.getFullYear(),0,1),w=new Date(l.getFullYear(),6,1).getTimezoneOffset(),A=v.getTimezoneOffset(),U=Math.min(A,w);if(u<0)Ee[r+32>>2]=+(w!=A&&U==p);else if(u>0!=(U==p)){var X=Math.max(A,w),Z=u>0?U:X;l.setTime(l.getTime()+(Z-p)*6e4)}Ee[r+24>>2]=l.getDay();var ae=kh(l)|0;Ee[r+28>>2]=ae,Ee[r>>2]=l.getSeconds(),Ee[r+4>>2]=l.getMinutes(),Ee[r+8>>2]=l.getHours(),Ee[r+12>>2]=l.getDate(),Ee[r+16>>2]=l.getMonth(),Ee[r+20>>2]=l.getYear();var he=l.getTime();return isNaN(he)?-1:he/1e3})();return BigInt(a)},Bp=(r,a,l,u)=>{var p=new Date().getFullYear(),v=new Date(p,0,1),w=new Date(p,6,1),A=v.getTimezoneOffset(),U=w.getTimezoneOffset(),X=Math.max(A,U);_e[r>>2]=X*60,Ee[a>>2]=+(A!=U);var Z=oe=>{var ge=oe>=0?"-":"+",Je=Math.abs(oe),_t=String(Math.floor(Je/60)).padStart(2,"0"),ht=String(Je%60).padStart(2,"0");return`UTC${ge}${_t}${ht}`},ae=Z(A),he=Z(U);V(ae),V(he),V(Ge(ae)<=16,`timezone name truncated to fit in TZNAME_MAX (${ae})`),V(Ge(he)<=16,`timezone name truncated to fit in TZNAME_MAX (${he})`),U<A?(Ji(ae,l,17),Ji(he,u,17)):(Ji(ae,u,17),Ji(he,l,17))},Bh=()=>performance.now(),zh=()=>Date.now(),zp=1,Vp=r=>r>=0&&r<=3;function Hp(r,a,l){if(a=Ol(a),!Vp(r))return 28;var u;if(r===0)u=zh();else if(zp)u=Bh();else return 52;var p=Math.round(u*1e3*1e3);return E[l>>3]=BigInt(p),0}var ga=[],Gp=(r,a)=>{V(Array.isArray(ga)),V(a%16==0),ga.length=0;for(var l;l=Qe[r++];){var u=String.fromCharCode(l),p=["d","f","i","p"];p.push("j"),V(p.includes(u),`Invalid character ${l}("${u}") in readEmAsmArgs! Use only [${p}], and do not specify "v" for void return argument.`);var v=l!=105;v&=l!=112,a+=v&&a%8?4:0,ga.push(l==112?_e[a>>2]:l==106?E[a>>3]:l==105?Ee[a>>2]:N[a>>3]),a+=v?8:4}return ga},Wp=(r,a,l)=>{var u=Gp(a,l);return V($h.hasOwnProperty(r),`No EM_ASM constant found at address ${r}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),$h[r](...u)},Xp=(r,a,l)=>Wp(r,a,l),Vh=()=>2147483648,$p=()=>Vh(),qp=(r,a)=>(V(a,"alignment argument is required"),Math.ceil(r/a)*a),Yp=r=>{var a=z.buffer,l=(r-a.byteLength+65535)/65536|0;try{return z.grow(l),de(),1}catch(u){D(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${r} bytes, but got error: ${u}`)}},jp=r=>{var a=Qe.length;r>>>=0,V(r>a);var l=Vh();if(r>l)return D(`Cannot enlarge memory, requested ${r} bytes, but the limit is ${l} bytes!`),!1;for(var u=1;u<=4;u*=2){var p=a*(1+.2/u);p=Math.min(p,r+100663296);var v=Math.min(l,qp(Math.max(r,p),65536)),w=Yp(v);if(w)return!0}return D(`Failed to grow the heap from ${a} bytes to ${v} bytes, not enough memory!`),!1},kl={},Zp=()=>d||"./this.program",ss=()=>{if(!ss.strings){var r=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:r,_:Zp()};for(var l in kl)kl[l]===void 0?delete a[l]:a[l]=kl[l];var u=[];for(var l in a)u.push(`${l}=${a[l]}`);ss.strings=u}return ss.strings},Jp=(r,a)=>{var l=0,u=0;for(var p of ss()){var v=a+l;_e[r+u>>2]=v,l+=Ji(p,v,1/0)+1,u+=4}return 0},Kp=(r,a)=>{var l=ss();_e[r>>2]=l.length;var u=0;for(var p of l)u+=Ge(p)+1;return _e[a>>2]=u,0},Hh=0,Gh=()=>Kn||Hh>0,Qp=r=>{re=r,Gh()||(t.onExit?.(r),te=!0),m(r,new Lt(r))},em=(r,a)=>{if(re=r,pg(),Gh()&&!a){var l=`program exited (with status: ${r}), but keepRuntimeAlive() is set (counter=${Hh}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;It?.(l),D(l)}Qp(r)},tm=em;function nm(r){try{var a=zt.getStreamFromFD(r);return M.close(a),0}catch(l){if(typeof M>"u"||l.name!=="ErrnoError")throw l;return l.errno}}var im=(r,a,l,u)=>{for(var p=0,v=0;v<l;v++){var w=_e[a>>2],A=_e[a+4>>2];a+=8;var U=M.read(r,He,w,A,u);if(U<0)return-1;if(p+=U,U<A)break;typeof u<"u"&&(u+=U)}return p};function rm(r,a,l,u){try{var p=zt.getStreamFromFD(r),v=im(p,a,l);return _e[u>>2]=v,0}catch(w){if(typeof M>"u"||w.name!=="ErrnoError")throw w;return w.errno}}function sm(r,a,l,u){a=Ol(a);try{if(isNaN(a))return 61;var p=zt.getStreamFromFD(r);return M.llseek(p,a,l),E[u>>3]=BigInt(p.position),p.getdents&&a===0&&l===0&&(p.getdents=null),0}catch(v){if(typeof M>"u"||v.name!=="ErrnoError")throw v;return v.errno}}var am=(r,a,l,u)=>{for(var p=0,v=0;v<l;v++){var w=_e[a>>2],A=_e[a+4>>2];a+=8;var U=M.write(r,He,w,A,u);if(U<0)return-1;if(p+=U,U<A)break;typeof u<"u"&&(u+=U)}return p};function om(r,a,l,u){try{var p=zt.getStreamFromFD(r),v=am(p,a,l);return _e[u>>2]=v,0}catch(w){if(typeof M>"u"||w.name!=="ErrnoError")throw w;return w.errno}}var lm=r=>r,cm=r=>{var a=t["_"+r];return V(a,"Cannot call unknown function "+r+", make sure it is exported"),a},hm=(r,a)=>{V(r.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),He.set(r,a)},xa=r=>Kh(r),um=r=>{var a=Ge(r)+1,l=xa(a);return Ji(r,l,a),l},Wh=(r,a,l,u,p)=>{var v={string:ge=>{var Je=0;return ge!=null&&ge!==0&&(Je=um(ge)),Je},array:ge=>{var Je=xa(ge.length);return hm(ge,Je),Je}};function w(ge){return a==="string"?Dn(ge):a==="boolean"?!!ge:ge}var A=cm(r),U=[],X=0;if(V(a!=="array",'Return type should not be "array".'),u)for(var Z=0;Z<u.length;Z++){var ae=v[l[Z]];ae?(X===0&&(X=me()),U[Z]=ae(u[Z])):U[Z]=u[Z]}var he=A(...U);function oe(ge){return X!==0&&xe(X),w(ge)}return he=oe(he),he},dm=(r,a,l,u)=>(...p)=>Wh(r,a,l,p,u),fm=(...r)=>M.createPath(...r),pm=(...r)=>M.unlink(...r),mm=(...r)=>M.createLazyFile(...r),gm=(...r)=>M.createDevice(...r),xm=r=>_a(r),_m=r=>Hl(r),vm=r=>{var a=me(),l=xa(4),u=xa(4);eu(r,l,u);var p=_e[l>>2],v=_e[u>>2],w=Dn(p);Gn(p);var A;return v&&(A=Dn(v),Gn(v)),xe(a),[w,A]},Xh=r=>vm(r);M.createPreloadedFile=br,M.staticInit(),Rf(),Of(),V(ni.length===10),t.noExitRuntime&&(Kn=t.noExitRuntime),t.preloadPlugins&&(Kt=t.preloadPlugins),t.print&&(I=t.print),t.printErr&&(D=t.printErr),t.wasmBinary&&(K=t.wasmBinary),Sm(),t.arguments&&(f=t.arguments),t.thisProgram&&(d=t.thisProgram),V(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),V(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),V(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),V(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),V(typeof t.read>"u","Module.read option was removed"),V(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),V(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),V(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),V(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),V(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),V(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),V(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),V(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Ze,t.removeRunDependency=qe,t.ccall=Wh,t.cwrap=dm,t.FS_createPreloadedFile=br,t.FS_unlink=pm,t.FS_createPath=fm,t.FS_createDevice=gm,t.FS=M,t.FS_createDataFile=nn,t.FS_createLazyFile=mm,t.MEMFS=rt;var ym=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];ym.forEach(ft);var bm=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];bm.forEach(Gt),t.incrementExceptionRefcount=xm,t.decrementExceptionRefcount=_m,t.getExceptionMessage=Xh;function Sm(){pe("fetchSettings")}var $h={658116:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(r){Object.defineProperty(t,r,{get:function(){return t["get_"+r]()},set:function(a){},enumerable:!0,configurable:!0})})}},qh=ie("___getTypeName"),Bl=ie("_malloc"),Mm=ie("___cxa_free_exception"),zl=ie("_fflush"),Gn=ie("_free"),Vl=ie("_emscripten_stack_get_end"),wm=ie("_emscripten_stack_get_base"),Yh=ie("_strerror"),ve=ie("_setThrew"),jh=ie("__emscripten_tempret_set"),Zh=ie("_emscripten_stack_init"),Em=ie("_emscripten_stack_get_free"),Jh=ie("__emscripten_stack_restore"),Kh=ie("__emscripten_stack_alloc"),Qh=ie("_emscripten_stack_get_current"),Hl=ie("___cxa_decrement_exception_refcount"),_a=ie("___cxa_increment_exception_refcount"),eu=ie("___get_exception_message"),tu=ie("___cxa_can_catch"),nu=ie("___cxa_get_exception_ptr");function Tm(r){qh=ze("__getTypeName",1),Bl=ze("malloc",1),Mm=ze("__cxa_free_exception",1),zl=ze("fflush",1),Gn=ze("free",1),Vl=r.emscripten_stack_get_end,wm=r.emscripten_stack_get_base,Yh=ze("strerror",1),ve=ze("setThrew",2),jh=ze("_emscripten_tempret_set",1),Zh=r.emscripten_stack_init,Em=r.emscripten_stack_get_free,Jh=r._emscripten_stack_restore,Kh=r._emscripten_stack_alloc,Qh=r.emscripten_stack_get_current,Hl=ze("__cxa_decrement_exception_refcount",1),_a=ze("__cxa_increment_exception_refcount",1),eu=ze("__get_exception_message",3),tu=ze("__cxa_can_catch",3),nu=ze("__cxa_get_exception_ptr",1)}var iu={__assert_fail:El,__cxa_begin_catch:Tl,__cxa_current_primary_exception:Al,__cxa_end_catch:R,__cxa_find_matching_catch_2:j,__cxa_find_matching_catch_3:Te,__cxa_find_matching_catch_4:De,__cxa_rethrow:Oe,__cxa_rethrow_primary_exception:Le,__cxa_throw:et,__cxa_uncaught_exceptions:tt,__resumeException:Ye,__syscall_dup3:hf,__syscall_fcntl64:uf,__syscall_fstat64:df,__syscall_ioctl:ff,__syscall_lstat64:pf,__syscall_newfstatat:mf,__syscall_openat:gf,__syscall_stat64:xf,_abort_js:_f,_embind_register_bigint:yf,_embind_register_bool:bf,_embind_register_class:Bf,_embind_register_class_class_function:Gf,_embind_register_class_constructor:Wf,_embind_register_class_function:Xf,_embind_register_class_property:$f,_embind_register_constant:qf,_embind_register_emval:Lh,_embind_register_enum:jf,_embind_register_enum_value:Zf,_embind_register_float:Kf,_embind_register_function:Qf,_embind_register_integer:ep,_embind_register_memory_view:tp,_embind_register_optional:ip,_embind_register_std_string:rp,_embind_register_std_wstring:up,_embind_register_user_type:dp,_embind_register_void:fp,_emscripten_throw_longjmp:pp,_emval_as:mp,_emval_call:gp,_emval_call_method:_p,_emval_decref:Ul,_emval_get_global:vp,_emval_get_method_caller:Sp,_emval_get_property:Mp,_emval_incref:wp,_emval_is_number:Ep,_emval_is_string:Tp,_emval_new_array:Ap,_emval_new_cstring:Cp,_emval_run_destructors:Rp,_emval_take_value:Pp,_emval_throw:Ip,_localtime_js:Op,_mktime_js:kp,_tzset_js:Bp,clock_time_get:Hp,emscripten_asm_const_int:Xp,emscripten_date_now:zh,emscripten_get_heap_max:$p,emscripten_get_now:Bh,emscripten_resize_heap:jp,environ_get:Jp,environ_sizes_get:Kp,exit:tm,fd_close:nm,fd_read:rm,fd_seek:sm,fd_write:om,invoke_ddd:Q0,invoke_dddi:g0,invoke_dddidi:x0,invoke_ddidi:m0,invoke_di:_0,invoke_dii:a0,invoke_diii:zm,invoke_diiii:p0,invoke_diiiidd:d0,invoke_diiiidi:Gm,invoke_diiiii:Um,invoke_diiiiii:jm,invoke_diiiiiii:v0,invoke_diiiiiiiii:qm,invoke_diiiiiiiiiiii:Ym,invoke_fiii:hg,invoke_i:Nm,invoke_id:Y0,invoke_ii:Rm,invoke_iid:R0,invoke_iidddd:rg,invoke_iidiii:i0,invoke_iidiiid:t0,invoke_iidiiiiidi:r0,invoke_iif:ig,invoke_iii:Am,invoke_iiid:s0,invoke_iiididdddddd:n0,invoke_iiidiiiiiiii:e0,invoke_iiii:Dm,invoke_iiiidddiiiii:b0,invoke_iiiii:Bm,invoke_iiiiid:B0,invoke_iiiiii:L0,invoke_iiiiiii:I0,invoke_iiiiiiii:C0,invoke_iiiiiiiidd:z0,invoke_iiiiiiiii:u0,invoke_iiiiiiiiii:D0,invoke_iiiiiiiiiidddiiiiiiiii:Qm,invoke_iiiiiiiiiii:cg,invoke_iiiiiiiiiiii:ug,invoke_iiiiiiiiiiiii:q0,invoke_iiij:F0,invoke_iiji:k0,invoke_j:og,invoke_ji:$0,invoke_jiiii:U0,invoke_jij:X0,invoke_v:Im,invoke_vi:Pm,invoke_vid:P0,invoke_viddd:N0,invoke_vidddd:O0,invoke_vidi:f0,invoke_vidiii:Jm,invoke_vii:Lm,invoke_viid:c0,invoke_viiddi:W0,invoke_viiddidi:G0,invoke_viiddii:y0,invoke_viidi:l0,invoke_viidii:Hm,invoke_viidiii:T0,invoke_viidiiid:w0,invoke_viidiiiii:Km,invoke_viidiiiiidi:A0,invoke_viidiiiiiiii:Zm,invoke_viii:Cm,invoke_viiid:Xm,invoke_viiidd:H0,invoke_viiidi:o0,invoke_viiididdddddd:E0,invoke_viiidiiiiiiii:M0,invoke_viiii:km,invoke_viiiiddd:V0,invoke_viiiidi:eg,invoke_viiiifi:tg,invoke_viiiii:Fm,invoke_viiiiid:Wm,invoke_viiiiii:Om,invoke_viiiiiii:Vm,invoke_viiiiiiii:h0,invoke_viiiiiiiiii:J0,invoke_viiiiiiiiiidddiiiiiiiii:S0,invoke_viiiiiiiiiiid:$m,invoke_viiiiiiiiiiiii:Z0,invoke_viiiiiiiiiiiiiii:dg,invoke_viiiiiiiiiiiiiiiiii:K0,invoke_viiiij:sg,invoke_viij:ag,invoke_viijii:lg,invoke_vij:ng,invoke_vijjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj:j0,llvm_eh_typeid_for:lm},Ki=await st();function Am(r,a,l){var u=me();try{return ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function Cm(r,a,l,u){var p=me();try{ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function Rm(r,a){var l=me();try{return ye(r)(a)}catch(u){if(xe(l),!(u instanceof $))throw u;ve(1,0)}}function Pm(r,a){var l=me();try{ye(r)(a)}catch(u){if(xe(l),!(u instanceof $))throw u;ve(1,0)}}function Im(r){var a=me();try{ye(r)()}catch(l){if(xe(a),!(l instanceof $))throw l;ve(1,0)}}function Dm(r,a,l,u){var p=me();try{return ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function Fm(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function Lm(r,a,l){var u=me();try{ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function Um(r,a,l,u,p,v){var w=me();try{return ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function Nm(r){var a=me();try{return ye(r)()}catch(l){if(xe(a),!(l instanceof $))throw l;ve(1,0)}}function Om(r,a,l,u,p,v,w){var A=me();try{ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function km(r,a,l,u,p){var v=me();try{ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;ve(1,0)}}function Bm(r,a,l,u,p){var v=me();try{return ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;ve(1,0)}}function zm(r,a,l,u){var p=me();try{return ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function Vm(r,a,l,u,p,v,w,A){var U=me();try{ye(r)(a,l,u,p,v,w,A)}catch(X){if(xe(U),!(X instanceof $))throw X;ve(1,0)}}function Hm(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function Gm(r,a,l,u,p,v,w){var A=me();try{return ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function Wm(r,a,l,u,p,v,w){var A=me();try{ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function Xm(r,a,l,u,p){var v=me();try{ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;ve(1,0)}}function $m(r,a,l,u,p,v,w,A,U,X,Z,ae,he){var oe=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he)}catch(ge){if(xe(oe),!(ge instanceof $))throw ge;ve(1,0)}}function qm(r,a,l,u,p,v,w,A,U,X){var Z=me();try{return ye(r)(a,l,u,p,v,w,A,U,X)}catch(ae){if(xe(Z),!(ae instanceof $))throw ae;ve(1,0)}}function Ym(r,a,l,u,p,v,w,A,U,X,Z,ae,he){var oe=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he)}catch(ge){if(xe(oe),!(ge instanceof $))throw ge;ve(1,0)}}function jm(r,a,l,u,p,v,w){var A=me();try{return ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function Zm(r,a,l,u,p,v,w,A,U,X,Z,ae){var he=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae)}catch(oe){if(xe(he),!(oe instanceof $))throw oe;ve(1,0)}}function Jm(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function Km(r,a,l,u,p,v,w,A,U){var X=me();try{ye(r)(a,l,u,p,v,w,A,U)}catch(Z){if(xe(X),!(Z instanceof $))throw Z;ve(1,0)}}function Qm(r,a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt,St,on,Yt){var pn=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt,St,on,Yt)}catch(Dt){if(xe(pn),!(Dt instanceof $))throw Dt;ve(1,0)}}function e0(r,a,l,u,p,v,w,A,U,X,Z,ae){var he=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z,ae)}catch(oe){if(xe(he),!(oe instanceof $))throw oe;ve(1,0)}}function t0(r,a,l,u,p,v,w){var A=me();try{return ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function n0(r,a,l,u,p,v,w,A,U,X,Z,ae){var he=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z,ae)}catch(oe){if(xe(he),!(oe instanceof $))throw oe;ve(1,0)}}function i0(r,a,l,u,p,v){var w=me();try{return ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function r0(r,a,l,u,p,v,w,A,U,X){var Z=me();try{return ye(r)(a,l,u,p,v,w,A,U,X)}catch(ae){if(xe(Z),!(ae instanceof $))throw ae;ve(1,0)}}function s0(r,a,l,u){var p=me();try{return ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function a0(r,a,l){var u=me();try{return ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function o0(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function l0(r,a,l,u,p){var v=me();try{ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;ve(1,0)}}function c0(r,a,l,u){var p=me();try{ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function h0(r,a,l,u,p,v,w,A,U){var X=me();try{ye(r)(a,l,u,p,v,w,A,U)}catch(Z){if(xe(X),!(Z instanceof $))throw Z;ve(1,0)}}function u0(r,a,l,u,p,v,w,A,U){var X=me();try{return ye(r)(a,l,u,p,v,w,A,U)}catch(Z){if(xe(X),!(Z instanceof $))throw Z;ve(1,0)}}function d0(r,a,l,u,p,v,w){var A=me();try{return ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function f0(r,a,l,u){var p=me();try{ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function p0(r,a,l,u,p){var v=me();try{return ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;ve(1,0)}}function m0(r,a,l,u,p){var v=me();try{return ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;ve(1,0)}}function g0(r,a,l,u){var p=me();try{return ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function x0(r,a,l,u,p,v){var w=me();try{return ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function _0(r,a){var l=me();try{return ye(r)(a)}catch(u){if(xe(l),!(u instanceof $))throw u;ve(1,0)}}function v0(r,a,l,u,p,v,w,A){var U=me();try{return ye(r)(a,l,u,p,v,w,A)}catch(X){if(xe(U),!(X instanceof $))throw X;ve(1,0)}}function y0(r,a,l,u,p,v,w){var A=me();try{ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function b0(r,a,l,u,p,v,w,A,U,X,Z,ae){var he=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z,ae)}catch(oe){if(xe(he),!(oe instanceof $))throw oe;ve(1,0)}}function S0(r,a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt,St,on,Yt,pn){var Dt=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt,St,on,Yt,pn)}catch(Qi){if(xe(Dt),!(Qi instanceof $))throw Qi;ve(1,0)}}function M0(r,a,l,u,p,v,w,A,U,X,Z,ae,he){var oe=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he)}catch(ge){if(xe(oe),!(ge instanceof $))throw ge;ve(1,0)}}function w0(r,a,l,u,p,v,w,A){var U=me();try{ye(r)(a,l,u,p,v,w,A)}catch(X){if(xe(U),!(X instanceof $))throw X;ve(1,0)}}function E0(r,a,l,u,p,v,w,A,U,X,Z,ae,he){var oe=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he)}catch(ge){if(xe(oe),!(ge instanceof $))throw ge;ve(1,0)}}function T0(r,a,l,u,p,v,w){var A=me();try{ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function A0(r,a,l,u,p,v,w,A,U,X,Z){var ae=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z)}catch(he){if(xe(ae),!(he instanceof $))throw he;ve(1,0)}}function C0(r,a,l,u,p,v,w,A){var U=me();try{return ye(r)(a,l,u,p,v,w,A)}catch(X){if(xe(U),!(X instanceof $))throw X;ve(1,0)}}function R0(r,a,l){var u=me();try{return ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function P0(r,a,l){var u=me();try{ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function I0(r,a,l,u,p,v,w){var A=me();try{return ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function D0(r,a,l,u,p,v,w,A,U,X){var Z=me();try{return ye(r)(a,l,u,p,v,w,A,U,X)}catch(ae){if(xe(Z),!(ae instanceof $))throw ae;ve(1,0)}}function F0(r,a,l,u){var p=me();try{return ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function L0(r,a,l,u,p,v){var w=me();try{return ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function U0(r,a,l,u,p){var v=me();try{return ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;return ve(1,0),0n}}function N0(r,a,l,u,p){var v=me();try{ye(r)(a,l,u,p)}catch(w){if(xe(v),!(w instanceof $))throw w;ve(1,0)}}function O0(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function k0(r,a,l,u){var p=me();try{return ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function B0(r,a,l,u,p,v){var w=me();try{return ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function z0(r,a,l,u,p,v,w,A,U,X){var Z=me();try{return ye(r)(a,l,u,p,v,w,A,U,X)}catch(ae){if(xe(Z),!(ae instanceof $))throw ae;ve(1,0)}}function V0(r,a,l,u,p,v,w,A){var U=me();try{ye(r)(a,l,u,p,v,w,A)}catch(X){if(xe(U),!(X instanceof $))throw X;ve(1,0)}}function H0(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function G0(r,a,l,u,p,v,w,A){var U=me();try{ye(r)(a,l,u,p,v,w,A)}catch(X){if(xe(U),!(X instanceof $))throw X;ve(1,0)}}function W0(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function X0(r,a,l){var u=me();try{return ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;return ve(1,0),0n}}function $0(r,a){var l=me();try{return ye(r)(a)}catch(u){if(xe(l),!(u instanceof $))throw u;return ve(1,0),0n}}function q0(r,a,l,u,p,v,w,A,U,X,Z,ae,he){var oe=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he)}catch(ge){if(xe(oe),!(ge instanceof $))throw ge;ve(1,0)}}function Y0(r,a){var l=me();try{return ye(r)(a)}catch(u){if(xe(l),!(u instanceof $))throw u;ve(1,0)}}function j0(r,a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt,St,on,Yt,pn,Dt,Qi,gg,xg,_g,vg,yg,bg,Sg,Mg,wg,Eg,Tg,Ag,Cg,Rg,Pg,Ig,Dg,Fg,Lg,Ug,Ng,Og,kg,Bg,zg,Vg,Hg,Gg,Wg,Xg,$g,qg,Yg,jg,Zg,Jg,Kg,Qg,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,bx,Sx){var Mx=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt,St,on,Yt,pn,Dt,Qi,gg,xg,_g,vg,yg,bg,Sg,Mg,wg,Eg,Tg,Ag,Cg,Rg,Pg,Ig,Dg,Fg,Lg,Ug,Ng,Og,kg,Bg,zg,Vg,Hg,Gg,Wg,Xg,$g,qg,Yg,jg,Zg,Jg,Kg,Qg,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,bx,Sx)}catch(su){if(xe(Mx),!(su instanceof $))throw su;ve(1,0)}}function Z0(r,a,l,u,p,v,w,A,U,X,Z,ae,he,oe){var ge=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he,oe)}catch(Je){if(xe(ge),!(Je instanceof $))throw Je;ve(1,0)}}function J0(r,a,l,u,p,v,w,A,U,X,Z){var ae=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z)}catch(he){if(xe(ae),!(he instanceof $))throw he;ve(1,0)}}function K0(r,a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt){var St=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je,_t,ht,Nt)}catch(on){if(xe(St),!(on instanceof $))throw on;ve(1,0)}}function Q0(r,a,l){var u=me();try{return ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function eg(r,a,l,u,p,v,w){var A=me();try{ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function tg(r,a,l,u,p,v,w){var A=me();try{ye(r)(a,l,u,p,v,w)}catch(U){if(xe(A),!(U instanceof $))throw U;ve(1,0)}}function ng(r,a,l){var u=me();try{ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function ig(r,a,l){var u=me();try{return ye(r)(a,l)}catch(p){if(xe(u),!(p instanceof $))throw p;ve(1,0)}}function rg(r,a,l,u,p,v){var w=me();try{return ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function sg(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function ag(r,a,l,u){var p=me();try{ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function og(r){var a=me();try{return ye(r)()}catch(l){if(xe(a),!(l instanceof $))throw l;return ve(1,0),0n}}function lg(r,a,l,u,p,v){var w=me();try{ye(r)(a,l,u,p,v)}catch(A){if(xe(w),!(A instanceof $))throw A;ve(1,0)}}function cg(r,a,l,u,p,v,w,A,U,X,Z){var ae=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z)}catch(he){if(xe(ae),!(he instanceof $))throw he;ve(1,0)}}function hg(r,a,l,u){var p=me();try{return ye(r)(a,l,u)}catch(v){if(xe(p),!(v instanceof $))throw v;ve(1,0)}}function ug(r,a,l,u,p,v,w,A,U,X,Z,ae){var he=me();try{return ye(r)(a,l,u,p,v,w,A,U,X,Z,ae)}catch(oe){if(xe(he),!(oe instanceof $))throw oe;ve(1,0)}}function dg(r,a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je){var _t=me();try{ye(r)(a,l,u,p,v,w,A,U,X,Z,ae,he,oe,ge,Je)}catch(ht){if(xe(_t),!(ht instanceof $))throw ht;ve(1,0)}}var ru;function fg(){Zh(),Q()}function Gl(){if(Ve>0){ke=Gl;return}if(fg(),se(),Ve>0){ke=Gl;return}function r(){V(!ru),ru=!0,t.calledRun=!0,!te&&(We(),ct?.(t),t.onRuntimeInitialized?.(),vt("onRuntimeInitialized"),V(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Re())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),r()},1)):r(),Se()}function pg(){var r=I,a=D,l=!1;I=D=u=>{l=!0};try{zl(0),["stdout","stderr"].forEach(u=>{var p=M.analyzePath("/dev/"+u);if(p){var v=p.object,w=v.rdev,A=rn.ttys[w];A?.output?.length&&(l=!0)}})}catch{}I=r,D=a,l&&Bn("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function mg(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();vt("preInit")}mg(),Gl(),ce?e=t:e=new Promise((r,a)=>{ct=r,It=a});for(let r of Object.keys(t))r in i||Object.defineProperty(i,r,{configurable:!0,get(){we(`Access to module property ('${r}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),of=pM;var kn=await of({locateFile:(i,e)=>i.endsWith(".wasm")?new URL("./mujoco.wasm",import.meta.url).href:e+i}),Sl={"humanoid.xml":{dir:[1,.45,1],k:2},"arm26.xml":{pos:[0,1.35,.35],target:[0,0,-.4]},"shadow_hand/scene_right.xml":{dir:[.6,1,.8],k:1.3},"agility_cassie/scene.xml":{dir:[1,.45,1],k:2},"22_humanoids.xml":{dir:[1,.8,1],k:1.5}},ns=new URLSearchParams(location.search).get("scene");ns in Sl||(ns="humanoid.xml");kn.FS.mkdir("/working");kn.FS.mount(kn.MEMFS,{root:"."},"/working");kn.FS.writeFile("/working/humanoid.xml",await(await fetch("./assets/scenes/humanoid.xml")).text());var xh=class{constructor(){this.mujoco=kn,this.model=kn.MjModel.mj_loadXML("/working/humanoid.xml"),this.data=new kn.MjData(this.model),this.params={scene:ns,paused:!1,help:!1,ctrlnoiserate:0,ctrlnoisestd:0,keyframeNumber:0},this.mujoco_time=0,this.bodies={},this.lights={},this.tmpVec=new W,this.tmpQuat=new hn,this.updateGUICallbacks=[],this.container=document.createElement("div"),document.body.appendChild(this.container),this.scene=new Ts,this.scene.name="scene",this.camera=new Xt(45,window.innerWidth/window.innerHeight,.001,100),this.camera.name="PerspectiveCamera",this.camera.position.set(2,1.7,1.7),this.scene.add(this.camera),this.scene.background=new Ke(.15,.25,.35),this.scene.fog=new Es(this.scene.background,15,25.5),this.ambientLight=new ks(16777215,.1*3.14),this.ambientLight.name="AmbientLight",this.scene.add(this.ambientLight),this.spotlight=new dr,this.spotlight.angle=1.11,this.spotlight.distance=1e4,this.spotlight.penumbra=.5,this.spotlight.castShadow=!0,this.spotlight.intensity=this.spotlight.intensity*3.14*10,this.spotlight.shadow.mapSize.width=1024,this.spotlight.shadow.mapSize.height=1024,this.spotlight.shadow.camera.near=.1,this.spotlight.shadow.camera.far=100,this.spotlight.position.set(0,3,3);let e=new Vt;this.scene.add(e),this.spotlight.target=e,e.position.set(0,1,0),this.scene.add(this.spotlight),this.renderer=new fl({antialias:!0}),this.renderer.setPixelRatio(1),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mo,yt.enabled=!1,this.renderer.outputColorSpace=jn,this.renderer.useLegacyLights=!0,this.renderer.setAnimationLoop(this.render.bind(this)),this.container.appendChild(this.renderer.domElement),this.controls=new _l(this.camera,this.renderer.domElement),this.controls.target.set(0,.7,0),this.controls.panSpeed=2,this.controls.zoomSpeed=1,this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.screenSpacePanning=!0,this.controls.update(),window.addEventListener("resize",this.onWindowResize.bind(this)),this.dragStateManager=new vl(this.scene,this.renderer,this.camera,this.container.parentElement,this.controls)}async init(){await sf(kn),[this.model,this.data,this.bodies,this.lights]=await gh(kn,ns,this),this.gui=new gl,nf(this)}onWindowResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}render(e){if(this.controls.update(),this.params.paused){if(this.params.paused){this.dragStateManager.update();let t=this.dragStateManager.physicsObject;if(t&&t.bodyID){let n=t.bodyID;ui(this.data.xpos,n,this.tmpVec,!1),Ks(this.data.xquat,n,this.tmpQuat,!1);let s=bl(this.dragStateManager.currentWorld.clone().sub(this.dragStateManager.worldHit).multiplyScalar(.3));if(this.model.body_mocapid[n]>=0){console.log("Trying to move mocap body",n);let o=this.model.body_mocapid[n]*3,c=this.data.mocap_pos;c[o+0]+=s.x,c[o+1]+=s.y,c[o+2]+=s.z}else{let o=this.model.body_rootid[n],c=this.model.jnt_qposadr[this.model.body_jntadr[o]],h=this.data.qpos;h[c+0]+=s.x,h[c+1]+=s.y,h[c+2]+=s.z}}kn.mj_forward(this.model,this.data)}}else{let t=this.model.opt.timestep;for(e-this.mujoco_time>35&&(this.mujoco_time=e-35);this.mujoco_time<e;){if(this.params.ctrlnoisestd>0){let s=Math.exp(-t/Math.max(1e-10,this.params.ctrlnoiserate)),o=this.params.ctrlnoisestd*Math.sqrt(1-s*s),c=this.data.ctrl;for(let h=0;h<c.length;h++)c[h]=s*c[h]+o*af(),this.params["Actuator "+h]=c[h]}for(let s=0;s<this.data.qfrc_applied.length;s++)this.data.qfrc_applied[s]=0;let n=this.dragStateManager.physicsObject;if(n&&n.bodyID){for(let h=0;h<this.model.nbody;h++)this.bodies[h]&&(ui(this.data.xpos,h,this.bodies[h].position),Ks(this.data.xquat,h,this.bodies[h].quaternion),this.bodies[h].updateWorldMatrix());let s=n.bodyID;this.dragStateManager.update();let o=bl(this.dragStateManager.currentWorld.clone().sub(this.dragStateManager.worldHit).multiplyScalar(this.model.body_mass[s]*250)),c=bl(this.dragStateManager.worldHit.clone());kn.mj_applyFT(this.model,this.data,[o.x,o.y,o.z],[0,0,0],[c.x,c.y,c.z],s,this.data.qfrc_applied)}kn.mj_step(this.model,this.data),this.mujoco_time+=t*1e3}}for(let t=0;t<this.model.nbody;t++)this.bodies[t]&&(ui(this.data.xpos,t,this.bodies[t].position),Ks(this.data.xquat,t,this.bodies[t].quaternion),this.bodies[t].updateWorldMatrix());for(let t=0;t<this.model.nlight;t++)this.lights[t]&&(ui(this.data.light_xpos,t,this.lights[t].position),ui(this.data.light_xdir,t,this.tmpVec),this.lights[t].lookAt(this.tmpVec.add(this.lights[t].position)));rf(this.mujocoRoot,this.model,this.data),this.renderer.render(this.scene,this.camera)}},xn=new xh;await xn.init();function lf(i){let e=Sl[i]||Sl["humanoid.xml"],t=W;if(e.pos)xn.camera.position.set(...e.pos),xn.controls.target.set(...e.target);else{xn.mujoco.mj_forward(xn.model,xn.data);let n=xn.data.xpos,s=[];for(let h=1;h<xn.model.nbody;h++)s.push(new t(n[3*h],n[3*h+2],-n[3*h+1]));let o=s.reduce((h,f)=>h.add(f),new t).multiplyScalar(1/s.length),c=Math.max(...s.map(h=>h.distanceTo(o)));xn.controls.target.copy(o),xn.camera.position.copy(o.clone().addScaledVector(new t(...e.dir).normalize(),c*e.k+.35))}xn.controls.update()}lf(ns);window.demo=xn;window.loadScene=async i=>{i in Sl&&(xn.params.scene=i,xn.params.ctrlnoisestd=0,await mh.call(xn),lf(i))};window.parent!==window&&window.parent.postMessage({type:"mujoco-ready",scene:ns},location.origin);export{xh as MuJoCoDemo};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/lil-gui.module.min.js:
  (**
   * lil-gui
   * https://lil-gui.georgealways.com
   * @version 0.17.0
   * @author George Michael Brower
   * @license MIT
   *)
*/
