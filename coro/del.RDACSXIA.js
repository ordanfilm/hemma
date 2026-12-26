import{a as Th,b as Ah,d as br,g as Mr,j as Xs,o as Rh}from"./del.JZP4G57L.js";import{C as wh,F as Ki,a as Zn,c as _a,d as js,w as Eh}from"./del.36OIH2YH.js";var sm=0,kh=1,rm=2;var Yf=1,am=2,es=3,Gn=0,nn=1,Se=2,Vn=0,Es=1,Te=2,Ch=3,Ph=4,zn=5,ns=100,om=101,lm=102,cm=103,um=104,hm=200,bn=201,fm=202,dm=203,U0=204,ei=205,pm=206,mm=207,gm=208,vm=209,xm=210,ym=211,_m=212,bm=213,Mm=214,D0=0,L0=1,z0=2,Vr=3,N0=4,B0=5,O0=6,H0=7,$f=0,Sm=1,Em=2,ws=0,wm=1,Tm=2,Am=3,Rm=4,km=5,Cm=6,Pm=7;var Kf=300,Gr=301,Wr=302,V0=303,G0=304,vl=306,Pa=1e3,nr=1001,Fa=1002,ti=1003,Fm=1004;var yo=1005;var Ke=1006,ql=1007;var zi=1008;var Ln=1009,Zf=1010,Jf=1011,Ia=1012,Jc=1013,ir=1014,Ni=1015,li=1016,Qc=1017,qc=1018,jr=1020,Qf=35902,qf=1021,td=1022,Si=1023,ed=1024,nd=1025,Br=1026,Xr=1027,Ha=1028,tu=1029,id=1030,eu=1031;var nu=1033,Xo=33776,Yo=33777,$o=33778,Ko=33779,W0=35840,j0=35841,X0=35842,Y0=35843,$0=36196,K0=37492,Z0=37496,J0=37808,Q0=37809,q0=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,lc=37819,cc=37820,uc=37821,Zo=36492,hc=36494,fc=36495,sd=36283,dc=36284,pc=36285,mc=36286;var Jo=2300,gc=2301,t0=2302,Fh=2400,Ih=2401,Uh=2402;var Im=3200,Um=3201;var rd=0,iu=1,Mi="",Hn="srgb",Jr="srgb-linear",xl="linear",Pe="srgb";var Sr=7680;var Dh=519,Dm=512,Lm=513,zm=514,ad=515,Nm=516,Bm=517,Om=518,Hm=519,vc=35044,ve=35048;var Qo="300 es",is=2e3,qo=2001,As=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var e0=Math.PI/180,xc=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function kn(n,t,e){return Math.max(t,Math.min(e,n))}function Vm(n,t){return(n%t+t)%t}function n0(n,t,e){return(1-e)*n+e*t}function Li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(kn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],v=s[0],g=s[3],p=s[6],x=s[1],b=s[4],y=s[7],S=s[2],E=s[5],w=s[8];return r[0]=a*v+o*x+l*S,r[3]=a*g+o*b+l*E,r[6]=a*p+o*y+l*w,r[1]=c*v+u*x+f*S,r[4]=c*g+u*b+f*E,r[7]=c*p+u*y+f*w,r[2]=h*v+d*x+m*S,r[5]=h*g+d*b+m*E,r[8]=h*p+d*y+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(i0.makeScale(t,e)),this}rotate(t){return this.premultiply(i0.makeRotation(-t)),this}translate(t,e){return this.premultiply(i0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},i0=new te;function od(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function tl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gm(){let n=tl("canvas");return n.style.display="block",n}var Lh={};function Ra(n){n in Lh||(Lh[n]=!0,console.warn(n))}function Wm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function jm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _e={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(n.r=ss(n.r),n.g=ss(n.g),n.b=ss(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(n.r=Or(n.r),n.g=Or(n.g),n.b=Or(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mi?xl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zh=[.64,.33,.3,.6,.15,.06],Nh=[.2126,.7152,.0722],Bh=[.3127,.329],Oh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[Jr]:{primaries:zh,whitePoint:Bh,transfer:xl,toXYZ:Oh,fromXYZ:Hh,luminanceCoefficients:Nh,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:zh,whitePoint:Bh,transfer:Pe,toXYZ:Oh,fromXYZ:Hh,luminanceCoefficients:Nh,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}});var Er,yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Er===void 0&&(Er=tl("canvas")),Er.width=t.width,Er.height=t.height;let i=Er.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ym=0,el=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(s0(s[a].image)):r.push(s0(s[a]))}else r=s0(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function s0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $m=0,_n=class n extends As{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=nr,s=nr,r=Ke,a=zi,o=Si,l=Ln,c=n.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ts(),this.name="",this.source=new el(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Kf;_n.DEFAULT_ANISOTROPY=1;var Gt=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,S=(p+1)/2,E=(u+h)/4,w=(f+v)/4,A=(m+g)/4;return b>y&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=w/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=w/r,s=A/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends As{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Gt(0,0,t,e),this.scissorTest=!1,this.viewport=new Gt(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new _n(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new el(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends _c{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nl=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==h||c!==d||u!==m){let g=1-o,p=l*h+c*d+u*m+f*v,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let S=Math.sqrt(b),E=Math.atan2(S,p*x);g=Math.sin(g*E)/S,o=Math.sin(o*E)/S}let y=o*x;if(l=l*g+h*y,c=c*g+d*y,u=u*g+m*y,f=f*g+v*y,g===1-o){let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return r0.copy(this).projectOnVector(t),this.sub(r0)}reflect(t){return this.sub(r0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(kn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},r0=new D,Vh=new Ze,rs=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ba),bo.subVectors(this.max,ba),wr.subVectors(t.a,ba),Tr.subVectors(t.b,ba),Ar.subVectors(t.c,ba),xs.subVectors(Tr,wr),ys.subVectors(Ar,Tr),Ys.subVectors(wr,Ar);let e=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-Ys.z,Ys.y,xs.z,0,-xs.x,ys.z,0,-ys.x,Ys.z,0,-Ys.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-Ys.y,Ys.x,0];return!a0(e,wr,Tr,Ar,bo)||(e=[1,0,0,0,1,0,0,0,1],!a0(e,wr,Tr,Ar,bo))?!1:(Mo.crossVectors(xs,ys),e=[Mo.x,Mo.y,Mo.z],a0(e,wr,Tr,Ar,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zi=[new D,new D,new D,new D,new D,new D,new D,new D],xi=new D,_o=new rs,wr=new D,Tr=new D,Ar=new D,xs=new D,ys=new D,Ys=new D,ba=new D,bo=new D,Mo=new D,$s=new D;function a0(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$s.fromArray(n,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),u=i.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Km=new rs,Ma=new D,o0=new D,Bi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Km.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(o0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(o0)),this.expandByPoint(Ma.copy(t.center).sub(o0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new D,l0=new D,So=new D,_s=new D,c0=new D,Eo=new D,u0=new D,Ua=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){l0.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(l0);let r=t.distanceTo(e)*.5,a=-this.direction.dot(So),o=_s.dot(this.direction),l=-_s.dot(So),c=_s.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(l0).addScaledVector(So,h),d}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){c0.subVectors(e,t),Eo.subVectors(i,t),u0.crossVectors(c0,Eo);let a=this.direction.dot(u0),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_s.subVectors(this.origin,t);let l=o*this.direction.dot(Eo.crossVectors(_s,Eo));if(l<0)return null;let c=o*this.direction.dot(c0.cross(_s));if(c<0||l+c>a)return null;let u=-o*_s.dot(u0);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,g)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),a=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,v=c*f;e[0]=h+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,v=c*f;e[0]=h-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,v=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=v-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-v*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Jm)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),bs.crossVectors(i,Jn),bs.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),bs.crossVectors(i,Jn)),bs.normalize(),wo.crossVectors(Jn,bs),s[0]=bs.x,s[4]=wo.x,s[8]=Jn.x,s[1]=bs.y,s[5]=wo.y,s[9]=Jn.y,s[2]=bs.z,s[6]=wo.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],b=i[7],y=i[11],S=i[15],E=s[0],w=s[4],A=s[8],M=s[12],T=s[1],C=s[5],P=s[9],R=s[13],U=s[2],L=s[6],z=s[10],X=s[14],N=s[3],B=s[7],Y=s[11],Q=s[15];return r[0]=a*E+o*T+l*U+c*N,r[4]=a*w+o*C+l*L+c*B,r[8]=a*A+o*P+l*z+c*Y,r[12]=a*M+o*R+l*X+c*Q,r[1]=u*E+f*T+h*U+d*N,r[5]=u*w+f*C+h*L+d*B,r[9]=u*A+f*P+h*z+d*Y,r[13]=u*M+f*R+h*X+d*Q,r[2]=m*E+v*T+g*U+p*N,r[6]=m*w+v*C+g*L+p*B,r[10]=m*A+v*P+g*z+p*Y,r[14]=m*M+v*R+g*X+p*Q,r[3]=x*E+b*T+y*U+S*N,r[7]=x*w+b*C+y*L+S*B,r[11]=x*A+b*P+y*z+S*Y,r[15]=x*M+b*R+y*X+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*h+i*c*h+s*o*d-i*l*d)+v*(+e*l*d-e*c*h+r*a*h-s*a*d+s*c*u-r*l*u)+g*(+e*c*f-e*o*d-r*a*f+i*a*d+r*o*u-i*c*u)+p*(-s*o*u-e*l*f+e*o*h+s*a*f-i*a*h+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],x=f*g*c-v*h*c+v*l*d-o*g*d-f*l*p+o*h*p,b=m*h*c-u*g*c-m*l*d+a*g*d+u*l*p-a*h*p,y=u*v*c-m*f*c+m*o*d-a*v*d-u*o*p+a*f*p,S=m*f*l-u*v*l-m*o*h+a*v*h+u*o*g-a*f*g,E=e*x+i*b+s*y+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=x*w,t[1]=(v*h*r-f*g*r-v*s*d+i*g*d+f*s*p-i*h*p)*w,t[2]=(o*g*r-v*l*r+v*s*c-i*g*c-o*s*p+i*l*p)*w,t[3]=(f*l*r-o*h*r-f*s*c+i*h*c+o*s*d-i*l*d)*w,t[4]=b*w,t[5]=(u*g*r-m*h*r+m*s*d-e*g*d-u*s*p+e*h*p)*w,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*w,t[7]=(a*h*r-u*l*r+u*s*c-e*h*c-a*s*d+e*l*d)*w,t[8]=y*w,t[9]=(m*f*r-u*v*r-m*i*d+e*v*d+u*i*p-e*f*p)*w,t[10]=(a*v*r-m*o*r+m*i*c-e*v*c-a*i*p+e*o*p)*w,t[11]=(u*o*r-a*f*r-u*i*c+e*f*c+a*i*d-e*o*d)*w,t[12]=S*w,t[13]=(u*v*s-m*f*s+m*i*h-e*v*h-u*i*g+e*f*g)*w,t[14]=(m*o*s-a*v*s-m*i*l+e*v*l+a*i*g-e*o*g)*w,t[15]=(a*f*s-u*o*s+u*i*l-e*f*l-a*i*h+e*o*h)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,v=a*u,g=a*f,p=o*f,x=l*c,b=l*u,y=l*f,S=i.x,E=i.y,w=i.z;return s[0]=(1-(v+p))*S,s[1]=(d+y)*S,s[2]=(m-b)*S,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(h+p))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(m+b)*w,s[9]=(g-x)*w,s[10]=(1-(h+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),a=Rr.set(s[4],s[5],s[6]).length(),o=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yi.copy(this);let c=1/r,u=1/a,f=1/o;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,e.setFromRotationMatrix(yi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=is){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s),d,m;if(o===is)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===qo)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=is){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(a-r),h=(e+t)*c,d=(i+s)*u,m,v;if(o===is)m=(a+r)*f,v=-2*f;else if(o===qo)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new D,yi=new Ct,Zm=new D(0,0,0),Jm=new D(1,1,1),bs=new D,wo=new D,Jn=new D,Gh=new Ct,Wh=new Ze,Wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qm=0,jh=new D,kr=new Ze,Qi=new Ct,To=new D,Sa=new D,qm=new D,t1=new Ze,Xh=new D(1,0,0),Yh=new D(0,1,0),$h=new D(0,0,1),Kh={type:"added"},e1={type:"removed"},Cr={type:"childadded",child:null},h0={type:"childremoved",child:null},sn=class n extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Wn,i=new Ze,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new te}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return jh.copy(t).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Sa,To,this.up):Qi.lookAt(To,Sa,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(Qi),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e1),h0.child=t,this.dispatchEvent(h0),h0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new D(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new D,qi=new D,f0=new D,ts=new D,Pr=new D,Fr=new D,Zh=new D,d0=new D,p0=new D,m0=new D,g0=new Gt,v0=new Gt,x0=new Gt,tr=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),qi.subVectors(i,e),f0.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(qi),l=_i.dot(f0),c=qi.dot(qi),u=qi.dot(f0),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return g0.setScalar(0),v0.setScalar(0),x0.setScalar(0),g0.fromBufferAttribute(t,e),v0.fromBufferAttribute(t,i),x0.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(g0,r.x),a.addScaledVector(v0,r.y),a.addScaledVector(x0,r.z),a}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),qi.subVectors(t,e),_i.cross(qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),_i.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,i),Fr.subVectors(r,i),d0.subVectors(t,i);let l=Pr.dot(d0),c=Fr.dot(d0);if(l<=0&&c<=0)return e.copy(i);p0.subVectors(t,s);let u=Pr.dot(p0),f=Fr.dot(p0);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Pr,a);m0.subVectors(t,r);let d=Pr.dot(m0),m=Fr.dot(m0);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Fr,o);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Zh.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(Zh,o);let p=1/(g+v+h);return a=v*p,o=h*p,e.copy(i).addScaledVector(Pr,a).addScaledVector(Fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function y0(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=Vm(t,1),e=kn(e,0,1),i=kn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=y0(a,r,t+1/3),this.g=y0(a,r,t),this.b=y0(a,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let i=ld[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return _e.fromWorkingColorSpace(Rn.copy(this),t),Math.round(kn(Rn.r*255,0,255))*65536+Math.round(kn(Rn.g*255,0,255))*256+Math.round(kn(Rn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(Rn.copy(this),e);let i=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Hn){_e.fromWorkingColorSpace(Rn.copy(this),t);let e=Rn.r,i=Rn.g,s=Rn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(Ao);let i=n0(Ms.h,Ao.h,e),s=n0(Ms.s,Ao.s,e),r=n0(Ms.l,Ao.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ht;ht.NAMES=ld;var n1=0,Rs=class extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Ts(),this.name="",this.blending=Es,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=U0,this.blendDst=ei,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Gn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==U0&&(i.blendSrc=this.blendSrc),this.blendDst!==ei&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},as=class extends Rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new D,Ro=new St,Rt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}};var il=class extends Rt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var sl=class extends Rt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var je=class extends Rt{constructor(t,e,i){super(new Float32Array(t),e,i)}},i1=0,oi=new Ct,_0=new sn,Ir=new D,Qn=new rs,Ea=new rs,mn=new D,re=class n extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?sl:il)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return _0.lookAt(t),_0.updateMatrix(),this.applyMatrix4(_0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Qn.min,Ea.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,Ea.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(Ea.min),Qn.expandByPoint(Ea.max))}Qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)mn.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(t,c),mn.add(Ir)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new D,l[A]=new D;let c=new D,u=new D,f=new D,h=new St,d=new St,m=new St,v=new D,g=new D;function p(A,M,T){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,T),h.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,T),u.sub(c),f.sub(c),d.sub(h),m.sub(h);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),o[A].add(v),o[M].add(v),o[T].add(v),l[A].add(g),l[M].add(g),l[T].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,M=x.length;A<M;++A){let T=x[A],C=T.start,P=T.count;for(let R=C,U=C+P;R<U;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new D,y=new D,S=new D,E=new D;function w(A){S.fromBufferAttribute(s,A),E.copy(S);let M=o[A];b.copy(M),b.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(E,M);let C=y.dot(l[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,C)}for(let A=0,M=x.length;A<M;++A){let T=x[A],C=T.start,P=T.count;for(let R=C,U=C+P;R<U;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,f=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new Rt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new Ct,Ks=new Ua,ko=new Bi,Qh=new D,Co=new D,Po=new D,Fo=new D,b0=new D,Io=new D,qh=new D,Uo=new D,mt=class extends sn{constructor(t=new re,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(b0.fromBufferAttribute(f,t),a?Io.addScaledVector(b0,u):Io.addScaledVector(b0.sub(e),u))}e.add(Io)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(ko.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(ko,Qh)===null||Ks.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let g=h[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,S=b;y<S;y+=3){let E=o.getX(y),w=o.getX(y+1),A=o.getX(y+2);s=Do(this,p,t,i,c,u,f,E,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=Do(this,a,t,i,c,u,f,x,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let g=h[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,S=b;y<S;y+=3){let E=y,w=y+1,A=y+2;s=Do(this,p,t,i,c,u,f,E,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=g,b=g+1,y=g+2;s=Do(this,a,t,i,c,u,f,x,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function s1(n,t,e,i,s,r,a,o){let l;if(t.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Uo.copy(o),Uo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:n}}function Do(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Co),n.getVertexPosition(l,Po),n.getVertexPosition(c,Fo);let u=s1(n,t,e,i,Co,Po,Fo,qh);if(u){let f=new D;tr.getBarycoord(qh,Co,Po,Fo,f),s&&(u.uv=tr.getInterpolatedAttribute(s,o,l,c,f,new St)),r&&(u.uv1=tr.getInterpolatedAttribute(r,o,l,c,f,new St)),a&&(u.normal=tr.getInterpolatedAttribute(a,o,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};tr.getNormal(Co,Po,Fo,h.normal),u.face=h,u.barycoord=f}return u}var La=class n extends re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function m(v,g,p,x,b,y,S,E,w,A,M){let T=y/w,C=S/A,P=y/2,R=S/2,U=E/2,L=w+1,z=A+1,X=0,N=0,B=new D;for(let Y=0;Y<z;Y++){let Q=Y*C-R;for(let lt=0;lt<L;lt++){let pt=lt*T-P;B[v]=pt*x,B[g]=Q*b,B[p]=U,c.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[p]=E>0?1:-1,u.push(B.x,B.y,B.z),f.push(lt/w),f.push(1-Y/A),X+=1}}for(let Y=0;Y<A;Y++)for(let Q=0;Q<w;Q++){let lt=h+Q+L*Y,pt=h+Q+L*(Y+1),Z=h+(Q+1)+L*(Y+1),st=h+(Q+1)+L*Y;l.push(lt,pt,st),l.push(pt,Z,st),N+=6}o.addGroup(d,N,M),d+=N,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=Yr(n[e]);for(let s in i)t[s]=i[s]}return t}function r1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var a1={clone:Yr,merge:Dn},o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=r1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},$r=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=is}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new D,tf=new St,ef=new St,Cn=class extends $r{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(e0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(e0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(e0*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ur=-90,Dr=1,Mc=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Ur,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Ur,Dr,t,e);r.layers=this.layers,this.add(r);let a=new Cn(Ur,Dr,t,e);a.layers=this.layers,this.add(a);let o=new Cn(Ur,Dr,t,e);o.layers=this.layers,this.add(o);let l=new Cn(Ur,Dr,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Ur,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===is)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},rl=class extends _n{constructor(t,e,i,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Gr,super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sc=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new La(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:Vn});r.uniforms.tEquirect.value=e;let a=new mt(s,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=Ke),new Mc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},M0=new D,c1=new D,u1=new te,bi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=M0.subVectors(i,e).cross(c1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(M0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||u1.getNormalMatrix(t),s=this.coplanarPoint(M0).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new Bi,Lo=new D,za=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=is){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],x=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,h-c,g-d,y-p).normalize(),i[1].setComponents(l+r,h+c,g+d,y+p).normalize(),i[2].setComponents(l+a,h+u,g+m,y+x).normalize(),i[3].setComponents(l-a,h-u,g-m,y-x).normalize(),i[4].setComponents(l-o,h-f,g-v,y-b).normalize(),e===is)i[5].setComponents(l+o,h+f,g+v,y+b).normalize();else if(e===qo)i[5].setComponents(o,f,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ud(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function h1(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ue=class n extends re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let x=p*h-a;for(let b=0;b<c;b++){let y=b*f-r;m.push(y,-x,0),v.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let b=x+c*p,y=x+c*(p+1),S=x+1+c*(p+1),E=x+1+c*p;d.push(b,y,E),d.push(y,S,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},f1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w1=`#ifdef USE_IRIDESCENCE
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
#endif`,T1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D1=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,L1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,ug=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,hg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yv=`#define DISTANCE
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
}`,_v=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Iv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Dv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,zv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:f1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:v1,aomap_fragment:x1,aomap_pars_fragment:y1,batching_pars_vertex:_1,batching_vertex:b1,begin_vertex:M1,beginnormal_vertex:S1,bsdfs:E1,iridescence_fragment:w1,bumpmap_pars_fragment:T1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:R1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:C1,color_fragment:P1,color_pars_fragment:F1,color_pars_vertex:I1,color_vertex:U1,common:D1,cube_uv_reflection_fragment:L1,defaultnormal_vertex:z1,displacementmap_pars_vertex:N1,displacementmap_vertex:B1,emissivemap_fragment:O1,emissivemap_pars_fragment:H1,colorspace_fragment:V1,colorspace_pars_fragment:G1,envmap_fragment:W1,envmap_common_pars_fragment:j1,envmap_pars_fragment:X1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:sg,envmap_vertex:$1,fog_vertex:K1,fog_pars_vertex:Z1,fog_fragment:J1,fog_pars_fragment:Q1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:ag,lights_phong_fragment:og,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:ug,lights_fragment_begin:hg,lights_fragment_maps:fg,lights_fragment_end:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:vg,map_fragment:xg,map_pars_fragment:yg,map_particle_fragment:_g,map_particle_pars_fragment:bg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:Eg,morphcolor_vertex:wg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Rg,normal_fragment_begin:kg,normal_fragment_maps:Cg,normal_pars_fragment:Pg,normal_pars_vertex:Fg,normal_vertex:Ig,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Ng,opaque_fragment:Bg,packing:Og,premultiplied_alpha_fragment:Hg,project_vertex:Vg,dithering_fragment:Gg,dithering_pars_fragment:Wg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:$g,shadowmap_vertex:Kg,shadowmask_pars_fragment:Zg,skinbase_vertex:Jg,skinning_pars_vertex:Qg,skinning_vertex:qg,skinnormal_vertex:tv,specularmap_fragment:ev,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:av,uv_pars_fragment:ov,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:uv,background_vert:hv,background_frag:fv,backgroundCube_vert:dv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:vv,depth_frag:xv,distanceRGBA_vert:yv,distanceRGBA_frag:_v,equirect_vert:bv,equirect_frag:Mv,linedashed_vert:Sv,linedashed_frag:Ev,meshbasic_vert:wv,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Rv,meshmatcap_vert:kv,meshmatcap_frag:Cv,meshnormal_vert:Pv,meshnormal_frag:Fv,meshphong_vert:Iv,meshphong_frag:Uv,meshphysical_vert:Dv,meshphysical_frag:Lv,meshtoon_vert:zv,meshtoon_frag:Nv,points_vert:Bv,points_frag:Ov,shadow_vert:Hv,shadow_frag:Vv,sprite_vert:Gv,sprite_frag:Wv},ft={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Di={basic:{uniforms:Dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Dn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Dn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Dn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Dn([ft.points,ft.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Dn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Dn([ft.common,ft.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Dn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Dn([ft.sprite,ft.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Dn([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Dn([ft.lights,ft.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Di.physical={uniforms:Dn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var zo={r:0,b:0,g:0},Js=new Wn,jv=new Ct;function Xv(n,t,e,i,s,r,a){let o=new ht(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function m(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function v(x){let b=!1,y=m(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===vl)?(u===void 0&&(u=new mt(new La(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Yr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Js.copy(b.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(Js)),u.material.toneMapped=_e.getTransfer(y.colorSpace)!==Pe,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new mt(new Ue(2,2),new dt({name:"BackgroundMaterial",uniforms:Yr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=_e.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,b){x.getRGB(zo,cd(n)),i.buffers.color.setClear(zo.r,zo.g,zo.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:g}}function Yv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(T,C,P,R,U){let L=!1,z=f(R,P,C);r!==z&&(r=z,c(r.object)),L=d(T,R,P,U),L&&m(T,R,P,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,y(T,C,P,R),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function f(T,C,P){let R=P.wireframe===!0,U=i[T.id];U===void 0&&(U={},i[T.id]=U);let L=U[C.id];L===void 0&&(L={},U[C.id]=L);let z=L[R];return z===void 0&&(z=h(l()),L[R]=z),z}function h(T){let C=[],P=[],R=[];for(let U=0;U<e;U++)C[U]=0,P[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:R,object:T,attributes:{},index:null}}function d(T,C,P,R){let U=r.attributes,L=C.attributes,z=0,X=P.getAttributes();for(let N in X)if(X[N].location>=0){let Y=U[N],Q=L[N];if(Q===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Y===void 0||Y.attribute!==Q||Q&&Y.data!==Q.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function m(T,C,P,R){let U={},L=C.attributes,z=0,X=P.getAttributes();for(let N in X)if(X[N].location>=0){let Y=L[N];Y===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor));let Q={};Q.attribute=Y,Y&&Y.data&&(Q.data=Y.data),U[N]=Q,z++}r.attributes=U,r.attributesNum=z,r.index=R}function v(){let T=r.newAttributes;for(let C=0,P=T.length;C<P;C++)T[C]=0}function g(T){p(T,0)}function p(T,C){let P=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;P[T]=1,R[T]===0&&(n.enableVertexAttribArray(T),R[T]=1),U[T]!==C&&(n.vertexAttribDivisor(T,C),U[T]=C)}function x(){let T=r.newAttributes,C=r.enabledAttributes;for(let P=0,R=C.length;P<R;P++)C[P]!==T[P]&&(n.disableVertexAttribArray(P),C[P]=0)}function b(T,C,P,R,U,L,z){z===!0?n.vertexAttribIPointer(T,C,P,U,L):n.vertexAttribPointer(T,C,P,R,U,L)}function y(T,C,P,R){v();let U=R.attributes,L=P.getAttributes(),z=C.defaultAttributeValues;for(let X in L){let N=L[X];if(N.location>=0){let B=U[X];if(B===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),B!==void 0){let Y=B.normalized,Q=B.itemSize,lt=t.get(B);if(lt===void 0)continue;let pt=lt.buffer,Z=lt.type,st=lt.bytesPerElement,tt=Z===n.INT||Z===n.UNSIGNED_INT||B.gpuType===Jc;if(B.isInterleavedBufferAttribute){let at=B.data,xt=at.stride,Et=B.offset;if(at.isInstancedInterleavedBuffer){for(let Pt=0;Pt<N.locationSize;Pt++)p(N.location+Pt,at.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Pt=0;Pt<N.locationSize;Pt++)g(N.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let Pt=0;Pt<N.locationSize;Pt++)b(N.location+Pt,Q/N.locationSize,Z,Y,xt*st,(Et+Q/N.locationSize*Pt)*st,tt)}else{if(B.isInstancedBufferAttribute){for(let at=0;at<N.locationSize;at++)p(N.location+at,B.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let at=0;at<N.locationSize;at++)g(N.location+at);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let at=0;at<N.locationSize;at++)b(N.location+at,Q/N.locationSize,Z,Y,Q*st,Q/N.locationSize*at*st,tt)}}else if(z!==void 0){let Y=z[X];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(N.location,Y);break;case 3:n.vertexAttrib3fv(N.location,Y);break;case 4:n.vertexAttrib4fv(N.location,Y);break;default:n.vertexAttrib1fv(N.location,Y)}}}}x()}function S(){A();for(let T in i){let C=i[T];for(let P in C){let R=C[P];for(let U in R)u(R[U].object),delete R[U];delete C[P]}delete i[T]}}function E(T){if(i[T.id]===void 0)return;let C=i[T.id];for(let P in C){let R=C[P];for(let U in R)u(R[U].object),delete R[U];delete C[P]}delete i[T.id]}function w(T){for(let C in i){let P=i[C];if(P[T.id]===void 0)continue;let R=P[T.id];for(let U in R)u(R[U].object),delete R[U];delete P[T.id]}}function A(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function $v(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];e.update(d,i,1)}function l(c,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v]*h[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Kv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Si&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ln&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ni&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:S,maxSamples:E}}function Zv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new bi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let x=r?0:i,b=x*4,y=p.clippingState||null;l.value=y,y=u(m,h,b,d);for(let S=0;S!==b;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=d;b!==v;++b,y+=4)a.copy(f[b]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Jv(n){let t=new WeakMap;function e(a,o){return o===V0?a.mapping=Gr:o===G0&&(a.mapping=Wr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===V0||o===G0)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Sc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var al=class extends $r{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nr=4,nf=[.125,.215,.35,.446,.526,.582],er=20,S0=new al,sf=new ht,E0=null,w0=0,T0=0,A0=!1,qs=(1+Math.sqrt(5))/2,Lr=1/qs,rf=[new D(-qs,Lr,0),new D(qs,Lr,0),new D(-Lr,0,qs),new D(Lr,0,qs),new D(0,qs,-Lr),new D(0,qs,Lr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){E0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),T0=this._renderer.getActiveMipmapLevel(),A0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(E0,w0,T0),this._renderer.xr.enabled=A0,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),E0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),T0=this._renderer.getActiveMipmapLevel(),A0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:li,format:Si,colorSpace:Jr,depthBuffer:!1},s=af(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(r)),this._blurMaterial=qv(r,t,e)}return s}_compileMaterial(t){let e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,S0)}_sceneToCubeUV(t,e,i,s){let o=new Cn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(sf),u.toneMapping=ws,u.autoClear=!1;let d=new as({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new mt(new La,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(sf),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;No(s,x*b,p>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Gr||t.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,S0)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rf[(s-r-1)%rf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new mt(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*er-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);let p=[],x=0;for(let w=0;w<er;++w){let A=w/v,M=Math.exp(-A*A/2);p.push(M),w===0?x+=M:w<g&&(x+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-i;let y=this._sizeLods[s],S=3*y*(s>b-Nr?s-b+Nr:0),E=4*(this._cubeSize-y);No(e,S,E,3*y,2*y),l.setRenderTarget(e),l.render(f,S0)}};function Qv(n){let t=[],e=[],i=[],s=n,r=n-Nr+1+nf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Nr?l=nf[a-n+Nr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),b=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){let w=E%3*2/3-1,A=E>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(M,v*m*E),b.set(h,g*m*E);let T=[E,E,E,E,E,E];y.set(T,p*m*E)}let S=new re;S.setAttribute("position",new Rt(x,v)),S.setAttribute("uv",new Rt(b,g)),S.setAttribute("faceIndex",new Rt(y,p)),t.push(S),s>Nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function af(n,t,e){let i=new Pn(n,t,e);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function No(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function qv(n,t,e){let i=new Float32Array(er),s=new D(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function of(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function lf(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function tx(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===V0||l===G0,u=l===Gr||l===Wr;if(c||u){let f=t.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new ol(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ol(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ex(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nx(n,t,e,i){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let v=h.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let m in h)t.update(h[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(f){let h=[],d=f.index,m=f.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let b=0,y=x.length;b<y;b+=3){let S=x[b+0],E=x[b+1],w=x[b+2];h.push(S,E,E,w,w,S)}}else if(m!==void 0){let x=m.array;v=m.version;for(let b=0,y=x.length/3-1;b<y;b+=3){let S=b+0,E=b+1,w=b+2;h.push(S,E,E,w,w,S)}}else return;let g=new(od(h)?sl:il)(h,1);g.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function ix(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,h*a,m),e.update(d,i,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(h,d,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function sx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function rx(n,t,e){let i=new WeakMap,s=new Gt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let M=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*S*4*f),w=new nl(E,y,S,f);w.type=Ni,w.needsUpdate=!0;let A=b*4;for(let T=0;T<f;T++){let C=g[T],P=p[T],R=x[T],U=y*S*4*T;for(let L=0;L<C.count;L++){let z=L*A;d===!0&&(s.fromBufferAttribute(C,L),E[U+z+0]=s.x,E[U+z+1]=s.y,E[U+z+2]=s.z,E[U+z+3]=0),m===!0&&(s.fromBufferAttribute(P,L),E[U+z+4]=s.x,E[U+z+5]=s.y,E[U+z+6]=s.z,E[U+z+7]=0),v===!0&&(s.fromBufferAttribute(R,L),E[U+z+8]=s.x,E[U+z+9]=s.y,E[U+z+10]=s.z,E[U+z+11]=R.itemSize===4?s.w:1)}}h={count:f,texture:w,size:new St(y,S)},i.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ax(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ll=class extends _n{constructor(t,e,i,s,r,a,o,l,c,u=Br){if(u!==Br&&u!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Br&&(i=ir),i===void 0&&u===Xr&&(i=jr),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hd=new _n,cf=new ll(1,1),fd=new nl,dd=new bc,pd=new rl,uf=[],hf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Qr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function an(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yl(n,t){let e=hf[t];e===void 0&&(e=new Int32Array(t),hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),on(e,i)}}function fx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),on(e,i)}}function dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;ff.set(i),n.uniformMatrix4fv(this.addr,!1,ff),on(e,i)}}function px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=ad,r=cf):r=hd,e.setTexture2D(t||r,s)}function Sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dd,s)}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||pd,s)}function wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fd,s)}function Tx(n){switch(n){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return ux;case 35674:return hx;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return vx;case 5125:return xx;case 36294:return yx;case 36295:return _x;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return wx}}function Ax(n,t){n.uniform1fv(this.addr,t)}function Rx(n,t){let e=Qr(t,this.size,2);n.uniform2fv(this.addr,e)}function kx(n,t){let e=Qr(t,this.size,3);n.uniform3fv(this.addr,e)}function Cx(n,t){let e=Qr(t,this.size,4);n.uniform4fv(this.addr,e)}function Px(n,t){let e=Qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fx(n,t){let e=Qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ix(n,t){let e=Qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ux(n,t){n.uniform1iv(this.addr,t)}function Dx(n,t){n.uniform2iv(this.addr,t)}function Lx(n,t){n.uniform3iv(this.addr,t)}function zx(n,t){n.uniform4iv(this.addr,t)}function Nx(n,t){n.uniform1uiv(this.addr,t)}function Bx(n,t){n.uniform2uiv(this.addr,t)}function Ox(n,t){n.uniform3uiv(this.addr,t)}function Hx(n,t){n.uniform4uiv(this.addr,t)}function Vx(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hd,r[a])}function Gx(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function Wx(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||pd,r[a])}function jx(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function Xx(n){switch(n){case 5126:return Ax;case 35664:return Rx;case 35665:return kx;case 35666:return Cx;case 35674:return Px;case 35675:return Fx;case 35676:return Ix;case 5124:case 35670:return Ux;case 35667:case 35671:return Dx;case 35668:case 35672:return Lx;case 35669:case 35673:return zx;case 5125:return Nx;case 36294:return Bx;case 36295:return Ox;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return jx}}var Ec=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},R0=/(\w+)(\])?(\[|\.)?/g;function mf(n,t){n.seq.push(t),n.map[t.id]=t}function Yx(n,t,e){let i=n.name,s=i.length;for(R0.lastIndex=0;;){let r=R0.exec(i),a=R0.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mf(e,c===void 0?new Ec(o,n,t):new wc(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Tc(o),mf(e,f)),e=f}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Yx(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $x=37297,Kx=0;function Zx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var vf=new te;function Jx(n){_e._getMatrix(vf,_e.workingColorSpace,n);let t=`mat3( ${vf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case xl:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zx(n.getShaderSource(t),a)}else return s}function Qx(n,t){let e=Jx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qx(n,t){let e;switch(t){case wm:e="Linear";break;case Tm:e="Reinhard";break;case Am:e="Cineon";break;case Rm:e="ACESFilmic";break;case Cm:e="AgX";break;case Pm:e="Neutral";break;case km:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new D;function t2(){_e.getLuminanceCoefficients(Bo);let n=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function n2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ka(n){return n!==""}function yf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _f(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(n){return n.replace(s2,a2)}var r2=new Map;function a2(n,t){let e=ue[t];if(e===void 0){let i=r2.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ac(e)}var o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(o2,l2)}function l2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===am?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===es&&(t="SHADOWMAP_TYPE_VSM"),t}function u2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gr:case Wr:t="ENVMAP_TYPE_CUBE";break;case vl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Wr:t="ENVMAP_MODE_REFRACTION";break}return t}function f2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $f:t="ENVMAP_BLENDING_MULTIPLY";break;case Sm:t="ENVMAP_BLENDING_MIX";break;case Em:t="ENVMAP_BLENDING_ADD";break}return t}function d2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function p2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=c2(e),c=u2(e),u=h2(e),f=f2(e),h=d2(e),d=e2(e),m=n2(r),v=s.createProgram(),g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ka).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(g=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ws?"#define TONE_MAPPING":"",e.toneMapping!==ws?ue.tonemapping_pars_fragment:"",e.toneMapping!==ws?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),t2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=Ac(a),a=yf(a,e),a=_f(a,e),o=Ac(o),o=yf(o,e),o=_f(o,e),a=bf(a),o=bf(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+g+a,y=x+p+o,S=gf(s,s.VERTEX_SHADER,b),E=gf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),R=s.getShaderInfoLog(S).trim(),U=s.getShaderInfoLog(E).trim(),L=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,E);else{let X=xf(s,S,"vertex"),N=xf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+X+`
`+N)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(R===""||U==="")&&(z=!1);z&&(C.diagnostics={runnable:L,programLog:P,vertexShader:{log:R,prefix:g},fragmentShader:{log:U,prefix:p}})}s.deleteShader(S),s.deleteShader(E),A=new Hr(s,v),M=i2(s,v)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,$x)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}var m2=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kc(t),e.set(t,i)),i}},kc=class{constructor(t){this.id=m2++,this.code=t,this.usedTimes=0}};function g2(n,t,e,i,s,r,a){let o=new Da,l=new Rc,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,T,C,P,R){let U=P.fog,L=R.geometry,z=M.isMeshStandardMaterial?P.environment:null,X=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),N=X&&X.mapping===vl?X.image.height:null,B=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=Y!==void 0?Y.length:0,lt=0;L.morphAttributes.position!==void 0&&(lt=1),L.morphAttributes.normal!==void 0&&(lt=2),L.morphAttributes.color!==void 0&&(lt=3);let pt,Z,st,tt;if(B){let Re=Di[B];pt=Re.vertexShader,Z=Re.fragmentShader}else pt=M.vertexShader,Z=M.fragmentShader,l.update(M),st=l.getVertexShaderID(M),tt=l.getFragmentShaderID(M);let at=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Et=R.isInstancedMesh===!0,Pt=R.isBatchedMesh===!0,he=!!M.map,Vt=!!M.matcap,Ce=!!X,V=!!M.aoMap,rn=!!M.lightMap,le=!!M.bumpMap,ne=!!M.normalMap,Ot=!!M.displacementMap,fe=!!M.emissiveMap,Ht=!!M.metalnessMap,I=!!M.roughnessMap,k=M.anisotropy>0,j=M.clearcoat>0,et=M.dispersion>0,ot=M.iridescence>0,nt=M.sheen>0,Nt=M.transmission>0,vt=k&&!!M.anisotropyMap,wt=j&&!!M.clearcoatMap,ye=j&&!!M.clearcoatNormalMap,ct=j&&!!M.clearcoatRoughnessMap,Tt=ot&&!!M.iridescenceMap,Xt=ot&&!!M.iridescenceThicknessMap,Jt=nt&&!!M.sheenColorMap,At=nt&&!!M.sheenRoughnessMap,ge=!!M.specularMap,ce=!!M.specularColorMap,De=!!M.specularIntensityMap,O=Nt&&!!M.transmissionMap,gt=Nt&&!!M.thicknessMap,J=!!M.gradientMap,rt=!!M.alphaMap,bt=M.alphaTest>0,yt=!!M.alphaHash,ie=!!M.extensions,$e=ws;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&($e=n.toneMapping);let Tn={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:pt,fragmentShader:Z,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&R._colorsTexture!==null,instancing:Et,instancingColor:Et&&R.instanceColor!==null,instancingMorph:Et&&R.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Jr,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:Vt,envMap:Ce,envMapMode:Ce&&X.mapping,envMapCubeUVHeight:N,aoMap:V,lightMap:rn,bumpMap:le,normalMap:ne,displacementMap:h&&Ot,emissiveMap:fe,normalMapObjectSpace:ne&&M.normalMapType===iu,normalMapTangentSpace:ne&&M.normalMapType===rd,metalnessMap:Ht,roughnessMap:I,anisotropy:k,anisotropyMap:vt,clearcoat:j,clearcoatMap:wt,clearcoatNormalMap:ye,clearcoatRoughnessMap:ct,dispersion:et,iridescence:ot,iridescenceMap:Tt,iridescenceThicknessMap:Xt,sheen:nt,sheenColorMap:Jt,sheenRoughnessMap:At,specularMap:ge,specularColorMap:ce,specularIntensityMap:De,transmission:Nt,transmissionMap:O,thicknessMap:gt,gradientMap:J,opaque:M.transparent===!1&&M.blending===Es&&M.alphaToCoverage===!1,alphaMap:rt,alphaTest:bt,alphaHash:yt,combine:M.combine,mapUv:he&&v(M.map.channel),aoMapUv:V&&v(M.aoMap.channel),lightMapUv:rn&&v(M.lightMap.channel),bumpMapUv:le&&v(M.bumpMap.channel),normalMapUv:ne&&v(M.normalMap.channel),displacementMapUv:Ot&&v(M.displacementMap.channel),emissiveMapUv:fe&&v(M.emissiveMap.channel),metalnessMapUv:Ht&&v(M.metalnessMap.channel),roughnessMapUv:I&&v(M.roughnessMap.channel),anisotropyMapUv:vt&&v(M.anisotropyMap.channel),clearcoatMapUv:wt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ye&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(M.sheenRoughnessMap.channel),specularMapUv:ge&&v(M.specularMap.channel),specularColorMapUv:ce&&v(M.specularColorMap.channel),specularIntensityMapUv:De&&v(M.specularIntensityMap.channel),transmissionMapUv:O&&v(M.transmissionMap.channel),thicknessMapUv:gt&&v(M.thicknessMap.channel),alphaMapUv:rt&&v(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ne||k),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(he||rt),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:lt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&_e.getTransfer(M.map.colorSpace)===Pe,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&_e.getTransfer(M.emissiveMap.colorSpace)===Pe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Se,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ie&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&M.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Tn.vertexUv1s=c.has(1),Tn.vertexUv2s=c.has(2),Tn.vertexUv3s=c.has(3),c.clear(),Tn}function p(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)T.push(C),T.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(T,M),b(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function x(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function b(M,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let T=m[M.type],C;if(T){let P=Di[T];C=a1.clone(P.uniforms)}else C=M.uniforms;return C}function S(M,T){let C;for(let P=0,R=u.length;P<R;P++){let U=u[P];if(U.cacheKey===T){C=U,++C.usedTimes;break}}return C===void 0&&(C=new p2(n,T,M,r),u.push(C)),C}function E(M){if(--M.usedTimes===0){let T=u.indexOf(M);u[T]=u[u.length-1],u.pop(),M.destroy()}}function w(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:A}}function v2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function x2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Sf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ef(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,h,d,m,v,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function o(f,h,d,m,v,g){let p=a(f,h,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,h,d,m,v,g){let p=a(f,h,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,h){e.length>1&&e.sort(f||x2),i.length>1&&i.sort(h||Sf),s.length>1&&s.sort(h||Sf)}function u(){for(let f=t,h=n.length;f<h;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function y2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Ef,n.set(i,[a])):s>=r.length?(a=new Ef,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ht};break;case"SpotLight":e={position:new D,direction:new D,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function b2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var M2=0;function S2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function E2(n){let t=new _2,e=b2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new Ct,a=new Ct;function o(c){let u=0,f=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,b=0,y=0,S=0,E=0,w=0;c.sort(S2);for(let M=0,T=c.length;M<T;M++){let C=c[M],P=C.color,R=C.intensity,U=C.distance,L=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=P.r*R,f+=P.g*R,h+=P.b*R;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],R);w++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,N=e.get(C);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=L,i.directionalShadowMatrix[d]=C.shadow.matrix,x++}i.directional[d]=z,d++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(P).multiplyScalar(R),z.distance=U,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[v]=z;let X=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,X.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[v]=X.matrix,C.castShadow){let N=e.get(C);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=L,y++}v++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(P).multiplyScalar(R),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=z,g++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let X=C.shadow,N=e.get(C);N.shadowIntensity=X.intensity,N.shadowBias=X.bias,N.shadowNormalBias=X.normalBias,N.shadowRadius=X.radius,N.shadowMapSize=X.mapSize,N.shadowCameraNear=X.camera.near,N.shadowCameraFar=X.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=C.shadow.matrix,b++}i.point[m]=z,m++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(R),z.groundColor.copy(C.groundColor).multiplyScalar(R),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==S||A.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,A.directionalLength=d,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=S,A.numLightProbes=w,i.version=M2++)}function l(c,u){let f=0,h=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let b=c[p];if(b.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function wf(n){let t=new E2(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function w2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wf(n),t.set(s,[o])):r>=a.length?(o=new wf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cc=class extends Rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends Rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},T2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A2=`uniform sampler2D shadow_pass;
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
}`;function R2(n,t,e){let i=new za,s=new St,r=new St,a=new Gt,o=new Cc({depthPacking:Um}),l=new Pc,c={},u=e.maxTextureSize,f={[Gn]:nn,[nn]:Gn,[Se]:Se},h=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:T2,fragmentShader:A2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new re;m.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let p=this.type;this.render=function(E,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Vn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=p!==es&&this.type===es,U=p===es&&this.type!==es;for(let L=0,z=E.length;L<z;L++){let X=E[L],N=X.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||R===!0||U===!0){let Q=this.type!==es?{minFilter:ti,magFilter:ti}:{};N.map!==null&&N.map.dispose(),N.map=new Pn(s.x,s.y,Q),N.map.texture.name=X.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let Y=N.getViewportCount();for(let Q=0;Q<Y;Q++){let lt=N.getViewport(Q);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),P.viewport(a),N.updateMatrices(X,Q),i=N.getFrustum(),y(w,A,N.camera,X,this.type)}N.isPointLightShadow!==!0&&this.type===es&&x(N,A),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,T,C)};function x(E,w){let A=t.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Pn(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,A,h,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,A,d,v,null)}function b(E,w,A,M){let T=null,C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=A.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let P=T.uuid,R=w.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let L=U[R];L===void 0&&(L=T.clone(),U[R]=L,w.addEventListener("dispose",S)),T=L}if(T.visible=w.visible,T.wireframe=w.wireframe,M===es?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:f[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,A.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=A}return T}function y(E,w,A,M,T){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===es)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let R=t.update(E),U=E.material;if(Array.isArray(U)){let L=R.groups;for(let z=0,X=L.length;z<X;z++){let N=L[z],B=U[N.materialIndex];if(B&&B.visible){let Y=b(E,B,M,T);E.onBeforeShadow(n,E,w,A,R,Y,N),n.renderBufferDirect(A,null,R,Y,E,N),E.onAfterShadow(n,E,w,A,R,Y,N)}}}else if(U.visible){let L=b(E,U,M,T);E.onBeforeShadow(n,E,w,A,R,L,null),n.renderBufferDirect(A,null,R,L,E,null),E.onAfterShadow(n,E,w,A,R,L,null)}}let P=E.children;for(let R=0,U=P.length;R<U;R++)y(P[R],w,A,M,T)}function S(E){E.target.removeEventListener("dispose",S);for(let A in c){let M=c[A],T=E.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var k2={[D0]:L0,[z0]:O0,[N0]:H0,[Vr]:B0,[L0]:D0,[O0]:z0,[H0]:N0,[B0]:Vr};function C2(n,t){function e(){let O=!1,gt=new Gt,J=null,rt=new Gt(0,0,0,0);return{setMask:function(bt){J!==bt&&!O&&(n.colorMask(bt,bt,bt,bt),J=bt)},setLocked:function(bt){O=bt},setClear:function(bt,yt,ie,$e,Tn){Tn===!0&&(bt*=$e,yt*=$e,ie*=$e),gt.set(bt,yt,ie,$e),rt.equals(gt)===!1&&(n.clearColor(bt,yt,ie,$e),rt.copy(gt))},reset:function(){O=!1,J=null,rt.set(-1,0,0,0)}}}function i(){let O=!1,gt=!1,J=null,rt=null,bt=null;return{setReversed:function(yt){if(gt!==yt){let ie=t.get("EXT_clip_control");gt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let $e=bt;bt=null,this.setClear($e)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?at(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(yt){J!==yt&&!O&&(n.depthMask(yt),J=yt)},setFunc:function(yt){if(gt&&(yt=k2[yt]),rt!==yt){switch(yt){case D0:n.depthFunc(n.NEVER);break;case L0:n.depthFunc(n.ALWAYS);break;case z0:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case N0:n.depthFunc(n.EQUAL);break;case B0:n.depthFunc(n.GEQUAL);break;case O0:n.depthFunc(n.GREATER);break;case H0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=yt}},setLocked:function(yt){O=yt},setClear:function(yt){bt!==yt&&(gt&&(yt=1-yt),n.clearDepth(yt),bt=yt)},reset:function(){O=!1,J=null,rt=null,bt=null,gt=!1}}}function s(){let O=!1,gt=null,J=null,rt=null,bt=null,yt=null,ie=null,$e=null,Tn=null;return{setTest:function(Re){O||(Re?at(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(Re){gt!==Re&&!O&&(n.stencilMask(Re),gt=Re)},setFunc:function(Re,gi,Yi){(J!==Re||rt!==gi||bt!==Yi)&&(n.stencilFunc(Re,gi,Yi),J=Re,rt=gi,bt=Yi)},setOp:function(Re,gi,Yi){(yt!==Re||ie!==gi||$e!==Yi)&&(n.stencilOp(Re,gi,Yi),yt=Re,ie=gi,$e=Yi)},setLocked:function(Re){O=Re},setClear:function(Re){Tn!==Re&&(n.clearStencil(Re),Tn=Re)},reset:function(){O=!1,gt=null,J=null,rt=null,bt=null,yt=null,ie=null,$e=null,Tn=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,y=null,S=null,E=null,w=new ht(0,0,0),A=0,M=!1,T=null,C=null,P=null,R=null,U=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=X>=1):N.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=X>=2);let B=null,Y={},Q=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),pt=new Gt().fromArray(Q),Z=new Gt().fromArray(lt);function st(O,gt,J,rt){let bt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(O,yt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<J;ie++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(gt+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return yt}let tt={};tt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(n.DEPTH_TEST),a.setFunc(Vr),le(!1),ne(kh),at(n.CULL_FACE),V(Vn);function at(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function xt(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Et(O,gt){return f[O]!==gt?(n.bindFramebuffer(O,gt),f[O]=gt,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=gt),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Pt(O,gt){let J=d,rt=!1;if(O){J=h.get(gt),J===void 0&&(J=[],h.set(gt,J));let bt=O.textures;if(J.length!==bt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,ie=bt.length;yt<ie;yt++)J[yt]=n.COLOR_ATTACHMENT0+yt;J.length=bt.length,rt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,rt=!0);rt&&n.drawBuffers(J)}function he(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let Vt={[ns]:n.FUNC_ADD,[om]:n.FUNC_SUBTRACT,[lm]:n.FUNC_REVERSE_SUBTRACT};Vt[cm]=n.MIN,Vt[um]=n.MAX;let Ce={[hm]:n.ZERO,[bn]:n.ONE,[fm]:n.SRC_COLOR,[U0]:n.SRC_ALPHA,[xm]:n.SRC_ALPHA_SATURATE,[gm]:n.DST_COLOR,[pm]:n.DST_ALPHA,[dm]:n.ONE_MINUS_SRC_COLOR,[ei]:n.ONE_MINUS_SRC_ALPHA,[vm]:n.ONE_MINUS_DST_COLOR,[mm]:n.ONE_MINUS_DST_ALPHA,[ym]:n.CONSTANT_COLOR,[_m]:n.ONE_MINUS_CONSTANT_COLOR,[bm]:n.CONSTANT_ALPHA,[Mm]:n.ONE_MINUS_CONSTANT_ALPHA};function V(O,gt,J,rt,bt,yt,ie,$e,Tn,Re){if(O===Vn){v===!0&&(xt(n.BLEND),v=!1);return}if(v===!1&&(at(n.BLEND),v=!0),O!==zn){if(O!==g||Re!==M){if((p!==ns||y!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,y=ns),Re)switch(O){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Te:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Te:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,b=null,S=null,E=null,w.set(0,0,0),A=0,g=O,M=Re}return}bt=bt||gt,yt=yt||J,ie=ie||rt,(gt!==p||bt!==y)&&(n.blendEquationSeparate(Vt[gt],Vt[bt]),p=gt,y=bt),(J!==x||rt!==b||yt!==S||ie!==E)&&(n.blendFuncSeparate(Ce[J],Ce[rt],Ce[yt],Ce[ie]),x=J,b=rt,S=yt,E=ie),($e.equals(w)===!1||Tn!==A)&&(n.blendColor($e.r,$e.g,$e.b,Tn),w.copy($e),A=Tn),g=O,M=!1}function rn(O,gt){O.side===Se?xt(n.CULL_FACE):at(n.CULL_FACE);let J=O.side===nn;gt&&(J=!J),le(J),O.blending===Es&&O.transparent===!1?V(Vn):V(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let rt=O.stencilWrite;o.setTest(rt),rt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(O){T!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),T=O)}function ne(O){O!==sm?(at(n.CULL_FACE),O!==C&&(O===kh?n.cullFace(n.BACK):O===rm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),C=O}function Ot(O){O!==P&&(z&&n.lineWidth(O),P=O)}function fe(O,gt,J){O?(at(n.POLYGON_OFFSET_FILL),(R!==gt||U!==J)&&(n.polygonOffset(gt,J),R=gt,U=J)):xt(n.POLYGON_OFFSET_FILL)}function Ht(O){O?at(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function I(O){O===void 0&&(O=n.TEXTURE0+L-1),B!==O&&(n.activeTexture(O),B=O)}function k(O,gt,J){J===void 0&&(B===null?J=n.TEXTURE0+L-1:J=B);let rt=Y[J];rt===void 0&&(rt={type:void 0,texture:void 0},Y[J]=rt),(rt.type!==O||rt.texture!==gt)&&(B!==J&&(n.activeTexture(J),B=J),n.bindTexture(O,gt||tt[O]),rt.type=O,rt.texture=gt)}function j(){let O=Y[B];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(O){pt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),pt.copy(O))}function At(O){Z.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function ge(O,gt){let J=c.get(gt);J===void 0&&(J=new WeakMap,c.set(gt,J));let rt=J.get(O);rt===void 0&&(rt=n.getUniformBlockIndex(gt,O.name),J.set(O,rt))}function ce(O,gt){let rt=c.get(gt).get(O);l.get(gt)!==rt&&(n.uniformBlockBinding(gt,rt,O.__bindingPointIndex),l.set(gt,rt))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},B=null,Y={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,y=null,S=null,E=null,w=new ht(0,0,0),A=0,M=!1,T=null,C=null,P=null,R=null,U=null,pt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:xt,bindFramebuffer:Et,drawBuffers:Pt,useProgram:he,setBlending:V,setMaterial:rn,setFlipSided:le,setCullFace:ne,setLineWidth:Ot,setPolygonOffset:fe,setScissorTest:Ht,activeTexture:I,bindTexture:k,unbindTexture:j,compressedTexImage2D:et,compressedTexImage3D:ot,texImage2D:Tt,texImage3D:Xt,updateUBOMapping:ge,uniformBlockBinding:ce,texStorage2D:ye,texStorage3D:ct,texSubImage2D:nt,texSubImage3D:Nt,compressedTexSubImage2D:vt,compressedTexSubImage3D:wt,scissor:Jt,viewport:At,reset:De}}function Tf(n,t,e,i){let s=P2(i);switch(e){case qf:return n*t;case ed:return n*t;case nd:return n*t*2;case Ha:return n*t/s.components*s.byteLength;case tu:return n*t/s.components*s.byteLength;case id:return n*t*2/s.components*s.byteLength;case eu:return n*t*2/s.components*s.byteLength;case td:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case nu:return n*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $o:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case j0:case Y0:return Math.max(n,16)*Math.max(t,8)/4;case W0:case X0:return Math.max(n,8)*Math.max(t,8)/2;case $0:case K0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Z0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case J0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Q0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case q0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zo:case hc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sd:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P2(n){switch(n){case Ln:case Zf:return{byteLength:1,components:1};case Ia:case Jf:case li:return{byteLength:2,components:1};case Qc:case qc:return{byteLength:2,components:4};case ir:case Jc:case Ni:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function F2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,k){return d?new OffscreenCanvas(I,k):tl("canvas")}function v(I,k,j){let et=1,ot=Ht(I);if((ot.width>j||ot.height>j)&&(et=j/Math.max(ot.width,ot.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(et*ot.width),Nt=Math.floor(et*ot.height);f===void 0&&(f=m(nt,Nt));let vt=k?m(nt,Nt):f;return vt.width=nt,vt.height=Nt,vt.getContext("2d").drawImage(I,0,0,nt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+nt+"x"+Nt+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,k,j,et,ot=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=k;if(k===n.RED&&(j===n.FLOAT&&(nt=n.R32F),j===n.HALF_FLOAT&&(nt=n.R16F),j===n.UNSIGNED_BYTE&&(nt=n.R8)),k===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.R8UI),j===n.UNSIGNED_SHORT&&(nt=n.R16UI),j===n.UNSIGNED_INT&&(nt=n.R32UI),j===n.BYTE&&(nt=n.R8I),j===n.SHORT&&(nt=n.R16I),j===n.INT&&(nt=n.R32I)),k===n.RG&&(j===n.FLOAT&&(nt=n.RG32F),j===n.HALF_FLOAT&&(nt=n.RG16F),j===n.UNSIGNED_BYTE&&(nt=n.RG8)),k===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.RG8UI),j===n.UNSIGNED_SHORT&&(nt=n.RG16UI),j===n.UNSIGNED_INT&&(nt=n.RG32UI),j===n.BYTE&&(nt=n.RG8I),j===n.SHORT&&(nt=n.RG16I),j===n.INT&&(nt=n.RG32I)),k===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),j===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),j===n.UNSIGNED_INT&&(nt=n.RGB32UI),j===n.BYTE&&(nt=n.RGB8I),j===n.SHORT&&(nt=n.RGB16I),j===n.INT&&(nt=n.RGB32I)),k===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),j===n.UNSIGNED_INT&&(nt=n.RGBA32UI),j===n.BYTE&&(nt=n.RGBA8I),j===n.SHORT&&(nt=n.RGBA16I),j===n.INT&&(nt=n.RGBA32I)),k===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),k===n.RGBA){let Nt=ot?xl:_e.getTransfer(et);j===n.FLOAT&&(nt=n.RGBA32F),j===n.HALF_FLOAT&&(nt=n.RGBA16F),j===n.UNSIGNED_BYTE&&(nt=Nt===Pe?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(I,k){let j;return I?k===null||k===ir||k===jr?j=n.DEPTH24_STENCIL8:k===Ni?j=n.DEPTH32F_STENCIL8:k===Ia&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===ir||k===jr?j=n.DEPTH_COMPONENT24:k===Ni?j=n.DEPTH_COMPONENT32F:k===Ia&&(j=n.DEPTH_COMPONENT16),j}function S(I,k){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==ti&&I.minFilter!==Ke?Math.log2(Math.max(k.width,k.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?k.mipmaps.length:1}function E(I){let k=I.target;k.removeEventListener("dispose",E),A(k),k.isVideoTexture&&u.delete(k)}function w(I){let k=I.target;k.removeEventListener("dispose",w),T(k)}function A(I){let k=i.get(I);if(k.__webglInit===void 0)return;let j=I.source,et=h.get(j);if(et){let ot=et[k.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&M(I),Object.keys(et).length===0&&h.delete(j)}i.remove(I)}function M(I){let k=i.get(I);n.deleteTexture(k.__webglTexture);let j=I.source,et=h.get(j);delete et[k.__cacheKey],a.memory.textures--}function T(I){let k=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(k.__webglFramebuffer[et]))for(let ot=0;ot<k.__webglFramebuffer[et].length;ot++)n.deleteFramebuffer(k.__webglFramebuffer[et][ot]);else n.deleteFramebuffer(k.__webglFramebuffer[et]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[et])}else{if(Array.isArray(k.__webglFramebuffer))for(let et=0;et<k.__webglFramebuffer.length;et++)n.deleteFramebuffer(k.__webglFramebuffer[et]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let et=0;et<k.__webglColorRenderbuffer.length;et++)k.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[et]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let j=I.textures;for(let et=0,ot=j.length;et<ot;et++){let nt=i.get(j[et]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(j[et])}i.remove(I)}let C=0;function P(){C=0}function R(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function U(I){let k=[];return k.push(I.wrapS),k.push(I.wrapT),k.push(I.wrapR||0),k.push(I.magFilter),k.push(I.minFilter),k.push(I.anisotropy),k.push(I.internalFormat),k.push(I.format),k.push(I.type),k.push(I.generateMipmaps),k.push(I.premultiplyAlpha),k.push(I.flipY),k.push(I.unpackAlignment),k.push(I.colorSpace),k.join()}function L(I,k){let j=i.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(j,I,k);return}}e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+k)}function z(I,k){let j=i.get(I);if(I.version>0&&j.__version!==I.version){Z(j,I,k);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+k)}function X(I,k){let j=i.get(I);if(I.version>0&&j.__version!==I.version){Z(j,I,k);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+k)}function N(I,k){let j=i.get(I);if(I.version>0&&j.__version!==I.version){st(j,I,k);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+k)}let B={[Pa]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},Y={[ti]:n.NEAREST,[Fm]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[ql]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},Q={[Dm]:n.NEVER,[Hm]:n.ALWAYS,[Lm]:n.LESS,[ad]:n.LEQUAL,[zm]:n.EQUAL,[Om]:n.GEQUAL,[Nm]:n.GREATER,[Bm]:n.NOTEQUAL};function lt(I,k){if(k.type===Ni&&t.has("OES_texture_float_linear")===!1&&(k.magFilter===Ke||k.magFilter===ql||k.magFilter===yo||k.magFilter===zi||k.minFilter===Ke||k.minFilter===ql||k.minFilter===yo||k.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,B[k.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,B[k.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,B[k.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Y[k.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Y[k.minFilter]),k.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Q[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===ti||k.minFilter!==yo&&k.minFilter!==zi||k.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function pt(I,k){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,k.addEventListener("dispose",E));let et=k.source,ot=h.get(et);ot===void 0&&(ot={},h.set(et,ot));let nt=U(k);if(nt!==I.__cacheKey){ot[nt]===void 0&&(ot[nt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ot[nt].usedTimes++;let Nt=ot[I.__cacheKey];Nt!==void 0&&(ot[I.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(k)),I.__cacheKey=nt,I.__webglTexture=ot[nt].texture}return j}function Z(I,k,j){let et=n.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),k.isData3DTexture&&(et=n.TEXTURE_3D);let ot=pt(I,k),nt=k.source;e.bindTexture(et,I.__webglTexture,n.TEXTURE0+j);let Nt=i.get(nt);if(nt.version!==Nt.__version||ot===!0){e.activeTexture(n.TEXTURE0+j);let vt=_e.getPrimaries(_e.workingColorSpace),wt=k.colorSpace===Mi?null:_e.getPrimaries(k.colorSpace),ye=k.colorSpace===Mi||vt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ct=v(k.image,!1,s.maxTextureSize);ct=fe(k,ct);let Tt=r.convert(k.format,k.colorSpace),Xt=r.convert(k.type),Jt=b(k.internalFormat,Tt,Xt,k.colorSpace,k.isVideoTexture);lt(et,k);let At,ge=k.mipmaps,ce=k.isVideoTexture!==!0,De=Nt.__version===void 0||ot===!0,O=nt.dataReady,gt=S(k,ct);if(k.isDepthTexture)Jt=y(k.format===Xr,k.type),De&&(ce?e.texStorage2D(n.TEXTURE_2D,1,Jt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Jt,ct.width,ct.height,0,Tt,Xt,null));else if(k.isDataTexture)if(ge.length>0){ce&&De&&e.texStorage2D(n.TEXTURE_2D,gt,Jt,ge[0].width,ge[0].height);for(let J=0,rt=ge.length;J<rt;J++)At=ge[J],ce?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,Tt,Xt,At.data):e.texImage2D(n.TEXTURE_2D,J,Jt,At.width,At.height,0,Tt,Xt,At.data);k.generateMipmaps=!1}else ce?(De&&e.texStorage2D(n.TEXTURE_2D,gt,Jt,ct.width,ct.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Tt,Xt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Jt,ct.width,ct.height,0,Tt,Xt,ct.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){ce&&De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Jt,ge[0].width,ge[0].height,ct.depth);for(let J=0,rt=ge.length;J<rt;J++)if(At=ge[J],k.format!==Si)if(Tt!==null)if(ce){if(O)if(k.layerUpdates.size>0){let bt=Tf(At.width,At.height,k.format,k.type);for(let yt of k.layerUpdates){let ie=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,yt,At.width,At.height,1,Tt,ie)}k.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,At.width,At.height,ct.depth,Tt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Jt,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,At.width,At.height,ct.depth,Tt,Xt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Jt,At.width,At.height,ct.depth,0,Tt,Xt,At.data)}else{ce&&De&&e.texStorage2D(n.TEXTURE_2D,gt,Jt,ge[0].width,ge[0].height);for(let J=0,rt=ge.length;J<rt;J++)At=ge[J],k.format!==Si?Tt!==null?ce?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Jt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,At.width,At.height,Tt,Xt,At.data):e.texImage2D(n.TEXTURE_2D,J,Jt,At.width,At.height,0,Tt,Xt,At.data)}else if(k.isDataArrayTexture)if(ce){if(De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Jt,ct.width,ct.height,ct.depth),O)if(k.layerUpdates.size>0){let J=Tf(ct.width,ct.height,k.format,k.type);for(let rt of k.layerUpdates){let bt=ct.data.subarray(rt*J/ct.data.BYTES_PER_ELEMENT,(rt+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,Tt,Xt,bt)}k.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Xt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,ct.width,ct.height,ct.depth,0,Tt,Xt,ct.data);else if(k.isData3DTexture)ce?(De&&e.texStorage3D(n.TEXTURE_3D,gt,Jt,ct.width,ct.height,ct.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Xt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,ct.width,ct.height,ct.depth,0,Tt,Xt,ct.data);else if(k.isFramebufferTexture){if(De)if(ce)e.texStorage2D(n.TEXTURE_2D,gt,Jt,ct.width,ct.height);else{let J=ct.width,rt=ct.height;for(let bt=0;bt<gt;bt++)e.texImage2D(n.TEXTURE_2D,bt,Jt,J,rt,0,Tt,Xt,null),J>>=1,rt>>=1}}else if(ge.length>0){if(ce&&De){let J=Ht(ge[0]);e.texStorage2D(n.TEXTURE_2D,gt,Jt,J.width,J.height)}for(let J=0,rt=ge.length;J<rt;J++)At=ge[J],ce?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Tt,Xt,At):e.texImage2D(n.TEXTURE_2D,J,Jt,Tt,Xt,At);k.generateMipmaps=!1}else if(ce){if(De){let J=Ht(ct);e.texStorage2D(n.TEXTURE_2D,gt,Jt,J.width,J.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Xt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Jt,Tt,Xt,ct);g(k)&&p(et),Nt.__version=nt.version,k.onUpdate&&k.onUpdate(k)}I.__version=k.version}function st(I,k,j){if(k.image.length!==6)return;let et=pt(I,k),ot=k.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+j);let nt=i.get(ot);if(ot.version!==nt.__version||et===!0){e.activeTexture(n.TEXTURE0+j);let Nt=_e.getPrimaries(_e.workingColorSpace),vt=k.colorSpace===Mi?null:_e.getPrimaries(k.colorSpace),wt=k.colorSpace===Mi||Nt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ye=k.isCompressedTexture||k.image[0].isCompressedTexture,ct=k.image[0]&&k.image[0].isDataTexture,Tt=[];for(let rt=0;rt<6;rt++)!ye&&!ct?Tt[rt]=v(k.image[rt],!0,s.maxCubemapSize):Tt[rt]=ct?k.image[rt].image:k.image[rt],Tt[rt]=fe(k,Tt[rt]);let Xt=Tt[0],Jt=r.convert(k.format,k.colorSpace),At=r.convert(k.type),ge=b(k.internalFormat,Jt,At,k.colorSpace),ce=k.isVideoTexture!==!0,De=nt.__version===void 0||et===!0,O=ot.dataReady,gt=S(k,Xt);lt(n.TEXTURE_CUBE_MAP,k);let J;if(ye){ce&&De&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ge,Xt.width,Xt.height);for(let rt=0;rt<6;rt++){J=Tt[rt].mipmaps;for(let bt=0;bt<J.length;bt++){let yt=J[bt];k.format!==Si?Jt!==null?ce?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,0,0,yt.width,yt.height,Jt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,ge,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,0,0,yt.width,yt.height,Jt,At,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,ge,yt.width,yt.height,0,Jt,At,yt.data)}}}else{if(J=k.mipmaps,ce&&De){J.length>0&&gt++;let rt=Ht(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ge,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){ce?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Tt[rt].width,Tt[rt].height,Jt,At,Tt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ge,Tt[rt].width,Tt[rt].height,0,Jt,At,Tt[rt].data);for(let bt=0;bt<J.length;bt++){let ie=J[bt].image[rt].image;ce?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,0,0,ie.width,ie.height,Jt,At,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,ge,ie.width,ie.height,0,Jt,At,ie.data)}}else{ce?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Jt,At,Tt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ge,Jt,At,Tt[rt]);for(let bt=0;bt<J.length;bt++){let yt=J[bt];ce?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,0,0,Jt,At,yt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,ge,Jt,At,yt.image[rt])}}}g(k)&&p(n.TEXTURE_CUBE_MAP),nt.__version=ot.version,k.onUpdate&&k.onUpdate(k)}I.__version=k.version}function tt(I,k,j,et,ot,nt){let Nt=r.convert(j.format,j.colorSpace),vt=r.convert(j.type),wt=b(j.internalFormat,Nt,vt,j.colorSpace),ye=i.get(k),ct=i.get(j);if(ct.__renderTarget=k,!ye.__hasExternalTextures){let Tt=Math.max(1,k.width>>nt),Xt=Math.max(1,k.height>>nt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,nt,wt,Tt,Xt,k.depth,0,Nt,vt,null):e.texImage2D(ot,nt,wt,Tt,Xt,0,Nt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ne(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,ot,ct.__webglTexture,0,le(k)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,ot,ct.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(I,k,j){if(n.bindRenderbuffer(n.RENDERBUFFER,I),k.depthBuffer){let et=k.depthTexture,ot=et&&et.isDepthTexture?et.type:null,nt=y(k.stencilBuffer,ot),Nt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=le(k);ne(k)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,nt,k.width,k.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,nt,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,nt,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,I)}else{let et=k.textures;for(let ot=0;ot<et.length;ot++){let nt=et[ot],Nt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),wt=b(nt.internalFormat,Nt,vt,nt.colorSpace),ye=le(k);j&&ne(k)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,wt,k.width,k.height):ne(k)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,wt,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,wt,k.width,k.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(I,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(k.depthTexture);et.__renderTarget=k,(!et.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),L(k.depthTexture,0);let ot=et.__webglTexture,nt=le(k);if(k.depthTexture.format===Br)ne(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(k.depthTexture.format===Xr)ne(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Et(I){let k=i.get(I),j=I.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),et){let ot=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,et.removeEventListener("dispose",ot)};et.addEventListener("dispose",ot),k.__depthDisposeCallback=ot}k.__boundDepthTexture=et}if(I.depthTexture&&!k.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");xt(k.__webglFramebuffer,I)}else if(j){k.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[et]),k.__webglDepthbuffer[et]===void 0)k.__webglDepthbuffer[et]=n.createRenderbuffer(),at(k.__webglDepthbuffer[et],I,!1);else{let ot=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=k.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=n.createRenderbuffer(),at(k.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=k.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(I,k,j){let et=i.get(I);k!==void 0&&tt(et.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Et(I)}function he(I){let k=I.texture,j=i.get(I),et=i.get(k);I.addEventListener("dispose",w);let ot=I.textures,nt=I.isWebGLCubeRenderTarget===!0,Nt=ot.length>1;if(Nt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=k.version,a.memory.textures++),nt){j.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(k.mipmaps&&k.mipmaps.length>0){j.__webglFramebuffer[vt]=[];for(let wt=0;wt<k.mipmaps.length;wt++)j.__webglFramebuffer[vt][wt]=n.createFramebuffer()}else j.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){j.__webglFramebuffer=[];for(let vt=0;vt<k.mipmaps.length;vt++)j.__webglFramebuffer[vt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let vt=0,wt=ot.length;vt<wt;vt++){let ye=i.get(ot[vt]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ne(I)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let vt=0;vt<ot.length;vt++){let wt=ot[vt];j.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[vt]);let ye=r.convert(wt.format,wt.colorSpace),ct=r.convert(wt.type),Tt=b(wt.internalFormat,ye,ct,wt.colorSpace,I.isXRRenderTarget===!0),Xt=le(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Tt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,j.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),at(j.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),lt(n.TEXTURE_CUBE_MAP,k);for(let vt=0;vt<6;vt++)if(k.mipmaps&&k.mipmaps.length>0)for(let wt=0;wt<k.mipmaps.length;wt++)tt(j.__webglFramebuffer[vt][wt],I,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else tt(j.__webglFramebuffer[vt],I,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(k)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let vt=0,wt=ot.length;vt<wt;vt++){let ye=ot[vt],ct=i.get(ye);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),lt(n.TEXTURE_2D,ye),tt(j.__webglFramebuffer,I,ye,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,0),g(ye)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),lt(vt,k),k.mipmaps&&k.mipmaps.length>0)for(let wt=0;wt<k.mipmaps.length;wt++)tt(j.__webglFramebuffer[wt],I,k,n.COLOR_ATTACHMENT0,vt,wt);else tt(j.__webglFramebuffer,I,k,n.COLOR_ATTACHMENT0,vt,0);g(k)&&p(vt),e.unbindTexture()}I.depthBuffer&&Et(I)}function Vt(I){let k=I.textures;for(let j=0,et=k.length;j<et;j++){let ot=k[j];if(g(ot)){let nt=x(I),Nt=i.get(ot).__webglTexture;e.bindTexture(nt,Nt),p(nt),e.unbindTexture()}}}let Ce=[],V=[];function rn(I){if(I.samples>0){if(ne(I)===!1){let k=I.textures,j=I.width,et=I.height,ot=n.COLOR_BUFFER_BIT,nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(I),vt=k.length>1;if(vt)for(let wt=0;wt<k.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let wt=0;wt<k.length;wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let ye=i.get(k[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,j,et,0,0,j,et,ot,n.NEAREST),l===!0&&(Ce.length=0,V.length=0,Ce.push(n.COLOR_ATTACHMENT0+wt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ce.push(nt),V.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let wt=0;wt<k.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let ye=i.get(k[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,ye,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let k=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[k])}}}function le(I){return Math.min(s.maxSamples,I.samples)}function ne(I){let k=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Ot(I){let k=a.render.frame;u.get(I)!==k&&(u.set(I,k),I.update())}function fe(I,k){let j=I.colorSpace,et=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Jr&&j!==Mi&&(_e.getTransfer(j)===Pe?(et!==Si||ot!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),k}function Ht(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=N,this.rebindTextures=Pt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=ne}function I2(n,t){function e(i,s=Mi){let r,a=_e.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zf)return n.BYTE;if(i===Jf)return n.SHORT;if(i===Ia)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===qf)return n.ALPHA;if(i===td)return n.RGB;if(i===Si)return n.RGBA;if(i===ed)return n.LUMINANCE;if(i===nd)return n.LUMINANCE_ALPHA;if(i===Br)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===Ha)return n.RED;if(i===tu)return n.RED_INTEGER;if(i===id)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===nu)return n.RGBA_INTEGER;if(i===Xo||i===Yo||i===$o||i===Ko)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===W0||i===j0||i===X0||i===Y0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===W0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===j0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===X0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Y0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$0||i===K0||i===Z0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$0||i===K0)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Z0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===J0||i===Q0||i===q0||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===J0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Q0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===q0)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===hc||i===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sd||i===dc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Fc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},qn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},U2={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},D2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L2=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dt({vertexShader:D2,fragmentShader:L2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new Ue(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends As{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,v=new Ic,g=e.getContextAttributes(),p=null,x=null,b=[],y=[],S=new St,E=null,w=new Cn;w.viewport=new Gt;let A=new Cn;A.viewport=new Gt;let M=[w,A],T=new Fc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=b[Z];return st===void 0&&(st=new Ca,b[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=b[Z];return st===void 0&&(st=new Ca,b[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=b[Z];return st===void 0&&(st=new Ca,b[Z]=st),st.getHandSpace()};function R(Z){let st=y.indexOf(Z.inputSource);if(st===-1)return;let tt=b[st];tt!==void 0&&(tt.update(Z.inputSource,Z.frame,c||a),tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",L);for(let Z=0;Z<b.length;Z++){let st=y[Z];st!==null&&(y[Z]=null,b[Z].disconnect(st))}C=null,P=null,v.reset(),t.setRenderTarget(p),d=null,h=null,f=null,s=null,x=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",U),s.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,tt=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Xr:Br,tt=g.stencil?jr:ir);let xt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Pn(h.textureWidth,h.textureHeight,{format:Si,type:Ln,depthTexture:new ll(h.textureWidth,h.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(Z){for(let st=0;st<Z.removed.length;st++){let tt=Z.removed[st],at=y.indexOf(tt);at>=0&&(y[at]=null,b[at].disconnect(tt))}for(let st=0;st<Z.added.length;st++){let tt=Z.added[st],at=y.indexOf(tt);if(at===-1){for(let Et=0;Et<b.length;Et++)if(Et>=y.length){y.push(tt),at=Et;break}else if(y[Et]===null){y[Et]=tt,at=Et;break}if(at===-1)break}let xt=b[at];xt&&xt.connect(tt)}}let z=new D,X=new D;function N(Z,st,tt){z.setFromMatrixPosition(st.matrixWorld),X.setFromMatrixPosition(tt.matrixWorld);let at=z.distanceTo(X),xt=st.projectionMatrix.elements,Et=tt.projectionMatrix.elements,Pt=xt[14]/(xt[10]-1),he=xt[14]/(xt[10]+1),Vt=(xt[9]+1)/xt[5],Ce=(xt[9]-1)/xt[5],V=(xt[8]-1)/xt[0],rn=(Et[8]+1)/Et[0],le=Pt*V,ne=Pt*rn,Ot=at/(-V+rn),fe=Ot*-V;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(Ot),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),xt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Ht=Pt+Ot,I=he+Ot,k=le-fe,j=ne+(at-fe),et=Vt*he/I*Ht,ot=Ce*he/I*Ht;Z.projectionMatrix.makePerspective(k,j,et,ot,Ht,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function B(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,tt=Z.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(tt=v.depthFar)),T.near=A.near=w.near=st,T.far=A.far=w.far=tt,(C!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),C=T.near,P=T.far),w.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,T.layers.mask=w.layers.mask|A.layers.mask;let at=Z.parent,xt=T.cameras;B(T,at);for(let Et=0;Et<xt.length;Et++)B(xt[Et],at);xt.length===2?N(T,w,A):T.projectionMatrix.copy(w.projectionMatrix),Y(Z,T,at)};function Y(Z,st,tt){tt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(T)};let Q=null;function lt(Z,st){if(u=st.getViewerPose(c||a),m=st,u!==null){let tt=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let at=!1;tt.length!==T.cameras.length&&(T.cameras.length=0,at=!0);for(let Et=0;Et<tt.length;Et++){let Pt=tt[Et],he=null;if(d!==null)he=d.getViewport(Pt);else{let Ce=f.getViewSubImage(h,Pt);he=Ce.viewport,Et===0&&(t.setRenderTargetTextures(x,Ce.colorTexture,h.ignoreDepthValues?void 0:Ce.depthStencilTexture),t.setRenderTarget(x))}let Vt=M[Et];Vt===void 0&&(Vt=new Cn,Vt.layers.enable(Et),Vt.viewport=new Gt,M[Et]=Vt),Vt.matrix.fromArray(Pt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Pt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(he.x,he.y,he.width,he.height),Et===0&&(T.matrix.copy(Vt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),at===!0&&T.cameras.push(Vt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let Et=f.getDepthInformation(tt[0]);Et&&Et.isValid&&Et.texture&&v.init(t,Et,s.renderState)}}for(let tt=0;tt<b.length;tt++){let at=y[tt],xt=b[tt];at!==null&&xt!==void 0&&xt.update(at,st,c||a)}Q&&Q(Z,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let pt=new ud;pt.setAnimationLoop(lt),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},Qs=new Wn,z2=new Ct;function N2(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,cd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),b=x.envMap,y=x.envMapRotation;b&&(g.envMap.value=b,Qs.copy(y),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(z2.makeRotationFromEuler(Qs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B2(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let y=b.program;i.uniformBlockBinding(x,y)}function c(x,b){let y=s[x.id];y===void 0&&(m(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(x,S);let E=t.render.frame;r[x.id]!==E&&(h(x),r[x.id]=E)}function u(x){let b=f();x.__bindingPointIndex=b;let y=n.createBuffer(),S=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let b=s[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,w=y.length;E<w;E++){let A=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,T=A.length;M<T;M++){let C=A[M];if(d(C,E,M,S)===!0){let P=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],U=0;for(let L=0;L<R.length;L++){let z=R[L],X=v(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,P+U,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,b,y,S){let E=x.value,w=b+"_"+y;if(S[w]===void 0)return typeof E=="number"||typeof E=="boolean"?S[w]=E:S[w]=E.clone(),!0;{let A=S[w];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return S[w]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(x){let b=x.uniforms,y=0,S=16;for(let w=0,A=b.length;w<A;w++){let M=Array.isArray(b[w])?b[w]:[b[w]];for(let T=0,C=M.length;T<C;T++){let P=M[T],R=Array.isArray(P.value)?P.value:[P.value];for(let U=0,L=R.length;U<L;U++){let z=R[U],X=v(z),N=y%S,B=N%X.boundary,Y=N+B;y+=B,Y!==0&&S-Y<X.storage&&(y+=S-Y),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=X.storage}}}let E=y%S;return E>0&&(y+=S-E),x.__size=y,x.__cache={},this}function v(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){let b=x.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Af=class{constructor(t={}){let{canvas:e=Gm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Hn,this.toneMapping=ws,this.toneMappingExposure=1;let y=this,S=!1,E=0,w=0,A=null,M=-1,T=null,C=new Gt,P=new Gt,R=null,U=new ht(0),L=0,z=e.width,X=e.height,N=1,B=null,Y=null,Q=new Gt(0,0,z,X),lt=new Gt(0,0,z,X),pt=!1,Z=new za,st=!1,tt=!1,at=new Ct,xt=new Ct,Et=new D,Pt=new Gt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Ce(){return A===null?N:1}let V=i;function rn(F,G){return e.getContext(F,G)}try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),V===null){let G="webgl2";if(V=rn(G,F),V===null)throw rn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let le,ne,Ot,fe,Ht,I,k,j,et,ot,nt,Nt,vt,wt,ye,ct,Tt,Xt,Jt,At,ge,ce,De,O;function gt(){le=new ex(V),le.init(),ce=new I2(V,le),ne=new Kv(V,le,t,ce),Ot=new C2(V,le),ne.reverseDepthBuffer&&h&&Ot.buffers.depth.setReversed(!0),fe=new sx(V),Ht=new v2,I=new F2(V,le,Ot,Ht,ne,ce,fe),k=new Jv(y),j=new tx(y),et=new h1(V),De=new Yv(V,et),ot=new nx(V,et,fe,De),nt=new ax(V,ot,et,fe),Jt=new rx(V,ne,I),ct=new Zv(Ht),Nt=new g2(y,k,j,le,ne,De,ct),vt=new N2(y,Ht),wt=new y2,ye=new w2(le),Xt=new Xv(y,k,j,Ot,nt,d,l),Tt=new R2(y,nt,ne),O=new B2(V,fe,ne,Ot),At=new $v(V,le,fe),ge=new ix(V,le,fe),fe.programs=Nt.programs,y.capabilities=ne,y.extensions=le,y.properties=Ht,y.renderLists=wt,y.shadowMap=Tt,y.state=Ot,y.info=fe}gt();let J=new Uc(y,V);this.xr=J,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let F=le.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=le.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(F){F!==void 0&&(N=F,this.setSize(z,X,!1))},this.getSize=function(F){return F.set(z,X)},this.setSize=function(F,G,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=F,X=G,e.width=Math.floor(F*N),e.height=Math.floor(G*N),$===!0&&(e.style.width=F+"px",e.style.height=G+"px"),this.setViewport(0,0,F,G)},this.getDrawingBufferSize=function(F){return F.set(z*N,X*N).floor()},this.setDrawingBufferSize=function(F,G,$){z=F,X=G,N=$,e.width=Math.floor(F*$),e.height=Math.floor(G*$),this.setViewport(0,0,F,G)},this.getCurrentViewport=function(F){return F.copy(C)},this.getViewport=function(F){return F.copy(Q)},this.setViewport=function(F,G,$,K){F.isVector4?Q.set(F.x,F.y,F.z,F.w):Q.set(F,G,$,K),Ot.viewport(C.copy(Q).multiplyScalar(N).round())},this.getScissor=function(F){return F.copy(lt)},this.setScissor=function(F,G,$,K){F.isVector4?lt.set(F.x,F.y,F.z,F.w):lt.set(F,G,$,K),Ot.scissor(P.copy(lt).multiplyScalar(N).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(F){Ot.setScissorTest(pt=F)},this.setOpaqueSort=function(F){B=F},this.setTransparentSort=function(F){Y=F},this.getClearColor=function(F){return F.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(F=!0,G=!0,$=!0){let K=0;if(F){let W=!1;if(A!==null){let ut=A.texture.format;W=ut===nu||ut===eu||ut===tu}if(W){let ut=A.texture.type,_t=ut===Ln||ut===ir||ut===Ia||ut===jr||ut===Qc||ut===qc,It=Xt.getClearColor(),Ut=Xt.getClearAlpha(),qt=It.r,se=It.g,Dt=It.b;_t?(m[0]=qt,m[1]=se,m[2]=Dt,m[3]=Ut,V.clearBufferuiv(V.COLOR,0,m)):(v[0]=qt,v[1]=se,v[2]=Dt,v[3]=Ut,V.clearBufferiv(V.COLOR,0,v))}else K|=V.COLOR_BUFFER_BIT}G&&(K|=V.DEPTH_BUFFER_BIT),$&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),wt.dispose(),ye.dispose(),Ht.dispose(),k.dispose(),j.dispose(),nt.dispose(),De.dispose(),O.dispose(),Nt.dispose(),J.dispose(),J.removeEventListener("sessionstart",gh),J.removeEventListener("sessionend",vh),Ws.stop()};function rt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let F=fe.autoReset,G=Tt.enabled,$=Tt.autoUpdate,K=Tt.needsUpdate,W=Tt.type;gt(),fe.autoReset=F,Tt.enabled=G,Tt.autoUpdate=$,Tt.needsUpdate=K,Tt.type=W}function yt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ie(F){let G=F.target;G.removeEventListener("dispose",ie),$e(G)}function $e(F){Tn(F),Ht.remove(F)}function Tn(F){let G=Ht.get(F).programs;G!==void 0&&(G.forEach(function($){Nt.releaseProgram($)}),F.isShaderMaterial&&Nt.releaseShaderCache(F))}this.renderBufferDirect=function(F,G,$,K,W,ut){G===null&&(G=he);let _t=W.isMesh&&W.matrixWorld.determinant()<0,It=em(F,G,$,K,W);Ot.setMaterial(K,_t);let Ut=$.index,qt=1;if(K.wireframe===!0){if(Ut=ot.getWireframeAttribute($),Ut===void 0)return;qt=2}let se=$.drawRange,Dt=$.attributes.position,Me=se.start*qt,Le=(se.start+se.count)*qt;ut!==null&&(Me=Math.max(Me,ut.start*qt),Le=Math.min(Le,(ut.start+ut.count)*qt)),Ut!==null?(Me=Math.max(Me,0),Le=Math.min(Le,Ut.count)):Dt!=null&&(Me=Math.max(Me,0),Le=Math.min(Le,Dt.count));let Oe=Le-Me;if(Oe<0||Oe===1/0)return;De.setup(W,K,It,$,Ut);let On,Ee=At;if(Ut!==null&&(On=et.get(Ut),Ee=ge,Ee.setIndex(On)),W.isMesh)K.wireframe===!0?(Ot.setLineWidth(K.wireframeLinewidth*Ce()),Ee.setMode(V.LINES)):Ee.setMode(V.TRIANGLES);else if(W.isLine){let Bt=K.linewidth;Bt===void 0&&(Bt=1),Ot.setLineWidth(Bt*Ce()),W.isLineSegments?Ee.setMode(V.LINES):W.isLineLoop?Ee.setMode(V.LINE_LOOP):Ee.setMode(V.LINE_STRIP)}else W.isPoints?Ee.setMode(V.POINTS):W.isSprite&&Ee.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ee.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Bt=W._multiDrawStarts,$i=W._multiDrawCounts,we=W._multiDrawCount,vi=Ut?et.get(Ut).bytesPerElement:1,_r=Ht.get(K).currentProgram.getUniforms();for(let Kn=0;Kn<we;Kn++)_r.setValue(V,"_gl_DrawID",Kn),Ee.render(Bt[Kn]/vi,$i[Kn])}else if(W.isInstancedMesh)Ee.renderInstances(Me,Oe,W.count);else if($.isInstancedBufferGeometry){let Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,$i=Math.min($.instanceCount,Bt);Ee.renderInstances(Me,Oe,$i)}else Ee.render(Me,Oe)};function Re(F,G,$){F.transparent===!0&&F.side===Se&&F.forceSinglePass===!1?(F.side=nn,F.needsUpdate=!0,xo(F,G,$),F.side=Gn,F.needsUpdate=!0,xo(F,G,$),F.side=Se):xo(F,G,$)}this.compile=function(F,G,$=null){$===null&&($=F),p=ye.get($),p.init(G),b.push(p),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),F!==$&&F.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let K=new Set;return F.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let _t=0;_t<ut.length;_t++){let It=ut[_t];Re(It,$,W),K.add(It)}else Re(ut,$,W),K.add(ut)}),b.pop(),p=null,K},this.compileAsync=function(F,G,$=null){let K=this.compile(F,G,$);return new Promise(W=>{function ut(){if(K.forEach(function(_t){Ht.get(_t).currentProgram.isReady()&&K.delete(_t)}),K.size===0){W(F);return}setTimeout(ut,10)}le.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let gi=null;function Yi(F){gi&&gi(F)}function gh(){Ws.stop()}function vh(){Ws.start()}let Ws=new ud;Ws.setAnimationLoop(Yi),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(F){gi=F,J.setAnimationLoop(F),F===null?Ws.stop():Ws.start()},J.addEventListener("sessionstart",gh),J.addEventListener("sessionend",vh),this.render=function(F,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,G,A),p=ye.get(F,b.length),p.init(G),b.push(p),xt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(xt),tt=this.localClippingEnabled,st=ct.init(this.clippingPlanes,tt),g=wt.get(F,x.length),g.init(),x.push(g),J.enabled===!0&&J.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&Ql(ut,G,-1/0,y.sortObjects)}Ql(F,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(B,Y),Vt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Vt&&Xt.addToRenderList(g,F),this.info.render.frame++,st===!0&&ct.beginShadows();let $=p.state.shadowsArray;Tt.render($,F,G),st===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,W=g.transmissive;if(p.setupLights(),G.isArrayCamera){let ut=G.cameras;if(W.length>0)for(let _t=0,It=ut.length;_t<It;_t++){let Ut=ut[_t];yh(K,W,F,Ut)}Vt&&Xt.render(F);for(let _t=0,It=ut.length;_t<It;_t++){let Ut=ut[_t];xh(g,F,Ut,Ut.viewport)}}else W.length>0&&yh(K,W,F,G),Vt&&Xt.render(F),xh(g,F,G);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),F.isScene===!0&&F.onAfterRender(y,F,G),De.resetDefaultState(),M=-1,T=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ql(F,G,$,K){if(F.visible===!1)return;if(F.layers.test(G.layers)){if(F.isGroup)$=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(G);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Z.intersectsSprite(F)){K&&Pt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(xt);let _t=nt.update(F),It=F.material;It.visible&&g.push(F,_t,It,$,Pt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Z.intersectsObject(F))){let _t=nt.update(F),It=F.material;if(K&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Pt.copy(F.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Pt.copy(_t.boundingSphere.center)),Pt.applyMatrix4(F.matrixWorld).applyMatrix4(xt)),Array.isArray(It)){let Ut=_t.groups;for(let qt=0,se=Ut.length;qt<se;qt++){let Dt=Ut[qt],Me=It[Dt.materialIndex];Me&&Me.visible&&g.push(F,_t,Me,$,Pt.z,Dt)}}else It.visible&&g.push(F,_t,It,$,Pt.z,null)}}let ut=F.children;for(let _t=0,It=ut.length;_t<It;_t++)Ql(ut[_t],G,$,K)}function xh(F,G,$,K){let W=F.opaque,ut=F.transmissive,_t=F.transparent;p.setupLightsView($),st===!0&&ct.setGlobalState(y.clippingPlanes,$),K&&Ot.viewport(C.copy(K)),W.length>0&&vo(W,G,$),ut.length>0&&vo(ut,G,$),_t.length>0&&vo(_t,G,$),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function yh(F,G,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?li:Ln,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let ut=p.state.transmissionRenderTarget[K.id],_t=K.viewport||C;ut.setSize(_t.z,_t.w);let It=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(U),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),Vt&&Xt.render($);let Ut=y.toneMapping;y.toneMapping=ws;let qt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),st===!0&&ct.setGlobalState(y.clippingPlanes,K),vo(F,$,K),I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut),le.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Dt=0,Me=G.length;Dt<Me;Dt++){let Le=G[Dt],Oe=Le.object,On=Le.geometry,Ee=Le.material,Bt=Le.group;if(Ee.side===Se&&Oe.layers.test(K.layers)){let $i=Ee.side;Ee.side=nn,Ee.needsUpdate=!0,_h(Oe,$,K,On,Ee,Bt),Ee.side=$i,Ee.needsUpdate=!0,se=!0}}se===!0&&(I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut))}y.setRenderTarget(It),y.setClearColor(U,L),qt!==void 0&&(K.viewport=qt),y.toneMapping=Ut}function vo(F,G,$){let K=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ut=F.length;W<ut;W++){let _t=F[W],It=_t.object,Ut=_t.geometry,qt=K===null?_t.material:K,se=_t.group;It.layers.test($.layers)&&_h(It,G,$,Ut,qt,se)}}function _h(F,G,$,K,W,ut){F.onBeforeRender(y,G,$,K,W,ut),F.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),W.onBeforeRender(y,G,$,K,F,ut),W.transparent===!0&&W.side===Se&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,y.renderBufferDirect($,G,K,W,F,ut),W.side=Gn,W.needsUpdate=!0,y.renderBufferDirect($,G,K,W,F,ut),W.side=Se):y.renderBufferDirect($,G,K,W,F,ut),F.onAfterRender(y,G,$,K,W,ut)}function xo(F,G,$){G.isScene!==!0&&(G=he);let K=Ht.get(F),W=p.state.lights,ut=p.state.shadowsArray,_t=W.state.version,It=Nt.getParameters(F,W.state,ut,G,$),Ut=Nt.getProgramCacheKey(It),qt=K.programs;K.environment=F.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(F.isMeshStandardMaterial?j:k).get(F.envMap||K.environment),K.envMapRotation=K.environment!==null&&F.envMap===null?G.environmentRotation:F.envMapRotation,qt===void 0&&(F.addEventListener("dispose",ie),qt=new Map,K.programs=qt);let se=qt.get(Ut);if(se!==void 0){if(K.currentProgram===se&&K.lightsStateVersion===_t)return Mh(F,It),se}else It.uniforms=Nt.getUniforms(F),F.onBeforeCompile(It,y),se=Nt.acquireProgram(It,Ut),qt.set(Ut,se),K.uniforms=It.uniforms;let Dt=K.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Dt.clippingPlanes=ct.uniform),Mh(F,It),K.needsLights=im(F),K.lightsStateVersion=_t,K.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.directionalShadowMap.value=W.state.directionalShadowMap,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotShadowMap.value=W.state.spotShadowMap,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMap.value=W.state.pointShadowMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=se,K.uniformsList=null,se}function bh(F){if(F.uniformsList===null){let G=F.currentProgram.getUniforms();F.uniformsList=Hr.seqWithValue(G.seq,F.uniforms)}return F.uniformsList}function Mh(F,G){let $=Ht.get(F);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function em(F,G,$,K,W){G.isScene!==!0&&(G=he),I.resetTextureUnits();let ut=G.fog,_t=K.isMeshStandardMaterial?G.environment:null,It=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Jr,Ut=(K.isMeshStandardMaterial?j:k).get(K.envMap||_t),qt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Dt=!!$.morphAttributes.position,Me=!!$.morphAttributes.normal,Le=!!$.morphAttributes.color,Oe=ws;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=y.toneMapping);let On=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ee=On!==void 0?On.length:0,Bt=Ht.get(K),$i=p.state.lights;if(st===!0&&(tt===!0||F!==T)){let ai=F===T&&K.id===M;ct.setState(K,F,ai)}let we=!1;K.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==$i.state.version||Bt.outputColorSpace!==It||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Ut||K.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==qt||Bt.vertexTangents!==se||Bt.morphTargets!==Dt||Bt.morphNormals!==Me||Bt.morphColors!==Le||Bt.toneMapping!==Oe||Bt.morphTargetsCount!==Ee)&&(we=!0):(we=!0,Bt.__version=K.version);let vi=Bt.currentProgram;we===!0&&(vi=xo(K,G,W));let _r=!1,Kn=!1,xa=!1,He=vi.getUniforms(),Ui=Bt.uniforms;if(Ot.useProgram(vi.program)&&(_r=!0,Kn=!0,xa=!0),K.id!==M&&(M=K.id,Kn=!0),_r||T!==F){Ot.buffers.depth.getReversed()?(at.copy(F.projectionMatrix),jm(at),Xm(at),He.setValue(V,"projectionMatrix",at)):He.setValue(V,"projectionMatrix",F.projectionMatrix),He.setValue(V,"viewMatrix",F.matrixWorldInverse);let gs=He.map.cameraPosition;gs!==void 0&&gs.setValue(V,Et.setFromMatrixPosition(F.matrixWorld)),ne.logarithmicDepthBuffer&&He.setValue(V,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&He.setValue(V,"isOrthographic",F.isOrthographicCamera===!0),T!==F&&(T=F,Kn=!0,xa=!0)}if(W.isSkinnedMesh){He.setOptional(V,W,"bindMatrix"),He.setOptional(V,W,"bindMatrixInverse");let ai=W.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),He.setValue(V,"boneTexture",ai.boneTexture,I))}W.isBatchedMesh&&(He.setOptional(V,W,"batchingTexture"),He.setValue(V,"batchingTexture",W._matricesTexture,I),He.setOptional(V,W,"batchingIdTexture"),He.setValue(V,"batchingIdTexture",W._indirectTexture,I),He.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&He.setValue(V,"batchingColorTexture",W._colorsTexture,I));let ya=$.morphAttributes;if((ya.position!==void 0||ya.normal!==void 0||ya.color!==void 0)&&Jt.update(W,$,vi),(Kn||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,He.setValue(V,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ui.envMap.value=Ut,Ui.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Ui.envMapIntensity.value=G.environmentIntensity),Kn&&(He.setValue(V,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&nm(Ui,xa),ut&&K.fog===!0&&vt.refreshFogUniforms(Ui,ut),vt.refreshMaterialUniforms(Ui,K,N,X,p.state.transmissionRenderTarget[F.id]),Hr.upload(V,bh(Bt),Ui,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hr.upload(V,bh(Bt),Ui,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&He.setValue(V,"center",W.center),He.setValue(V,"modelViewMatrix",W.modelViewMatrix),He.setValue(V,"normalMatrix",W.normalMatrix),He.setValue(V,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let ai=K.uniformsGroups;for(let gs=0,vs=ai.length;gs<vs;gs++){let Sh=ai[gs];O.update(Sh,vi),O.bind(Sh,vi)}}return vi}function nm(F,G){F.ambientLightColor.needsUpdate=G,F.lightProbe.needsUpdate=G,F.directionalLights.needsUpdate=G,F.directionalLightShadows.needsUpdate=G,F.pointLights.needsUpdate=G,F.pointLightShadows.needsUpdate=G,F.spotLights.needsUpdate=G,F.spotLightShadows.needsUpdate=G,F.rectAreaLights.needsUpdate=G,F.hemisphereLights.needsUpdate=G}function im(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(F,G,$){Ht.get(F.texture).__webglTexture=G,Ht.get(F.depthTexture).__webglTexture=$;let K=Ht.get(F);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,G){let $=Ht.get(F);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(F,G=0,$=0){A=F,E=G,w=$;let K=!0,W=null,ut=!1,_t=!1;if(F){let Ut=Ht.get(F);if(Ut.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(V.FRAMEBUFFER,null),K=!1;else if(Ut.__webglFramebuffer===void 0)I.setupRenderTarget(F);else if(Ut.__hasExternalTextures)I.rebindTextures(F,Ht.get(F.texture).__webglTexture,Ht.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Dt=F.depthTexture;if(Ut.__boundDepthTexture!==Dt){if(Dt!==null&&Ht.has(Dt)&&(F.width!==Dt.image.width||F.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(F)}}let qt=F.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(_t=!0);let se=Ht.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(se[G])?W=se[G][$]:W=se[G],ut=!0):F.samples>0&&I.useMultisampledRTT(F)===!1?W=Ht.get(F).__webglMultisampledFramebuffer:Array.isArray(se)?W=se[$]:W=se,C.copy(F.viewport),P.copy(F.scissor),R=F.scissorTest}else C.copy(Q).multiplyScalar(N).floor(),P.copy(lt).multiplyScalar(N).floor(),R=pt;if(Ot.bindFramebuffer(V.FRAMEBUFFER,W)&&K&&Ot.drawBuffers(F,W),Ot.viewport(C),Ot.scissor(P),Ot.setScissorTest(R),ut){let Ut=Ht.get(F.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ut.__webglTexture,$)}else if(_t){let Ut=Ht.get(F.texture),qt=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.__webglTexture,$||0,qt)}M=-1},this.readRenderTargetPixels=function(F,G,$,K,W,ut,_t){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ht.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&_t!==void 0&&(It=It[_t]),It){Ot.bindFramebuffer(V.FRAMEBUFFER,It);try{let Ut=F.texture,qt=Ut.format,se=Ut.type;if(!ne.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=F.width-K&&$>=0&&$<=F.height-W&&V.readPixels(G,$,K,W,ce.convert(qt),ce.convert(se),ut)}finally{let Ut=A!==null?Ht.get(A).__webglFramebuffer:null;Ot.bindFramebuffer(V.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(F,G,$,K,W,ut,_t){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Ht.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&_t!==void 0&&(It=It[_t]),It){let Ut=F.texture,qt=Ut.format,se=Ut.type;if(!ne.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=F.width-K&&$>=0&&$<=F.height-W){Ot.bindFramebuffer(V.FRAMEBUFFER,It);let Dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.bufferData(V.PIXEL_PACK_BUFFER,ut.byteLength,V.STREAM_READ),V.readPixels(G,$,K,W,ce.convert(qt),ce.convert(se),0);let Me=A!==null?Ht.get(A).__webglFramebuffer:null;Ot.bindFramebuffer(V.FRAMEBUFFER,Me);let Le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Wm(V,Le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ut),V.deleteBuffer(Dt),V.deleteSync(Le),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,G=null,$=0){F.isTexture!==!0&&(Ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,F=arguments[1]);let K=Math.pow(2,-$),W=Math.floor(F.image.width*K),ut=Math.floor(F.image.height*K),_t=G!==null?G.x:0,It=G!==null?G.y:0;I.setTexture2D(F,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,_t,It,W,ut),Ot.unbindTexture()},this.copyTextureToTexture=function(F,G,$=null,K=null,W=0){F.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,F=arguments[1],G=arguments[2],W=arguments[3]||0,$=null);let ut,_t,It,Ut,qt,se,Dt,Me,Le,Oe=F.isCompressedTexture?F.mipmaps[W]:F.image;$!==null?(ut=$.max.x-$.min.x,_t=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,Ut=$.min.x,qt=$.min.y,se=$.isBox3?$.min.z:0):(ut=Oe.width,_t=Oe.height,It=Oe.depth||1,Ut=0,qt=0,se=0),K!==null?(Dt=K.x,Me=K.y,Le=K.z):(Dt=0,Me=0,Le=0);let On=ce.convert(G.format),Ee=ce.convert(G.type),Bt;G.isData3DTexture?(I.setTexture3D(G,0),Bt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),Bt=V.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),Bt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let $i=V.getParameter(V.UNPACK_ROW_LENGTH),we=V.getParameter(V.UNPACK_IMAGE_HEIGHT),vi=V.getParameter(V.UNPACK_SKIP_PIXELS),_r=V.getParameter(V.UNPACK_SKIP_ROWS),Kn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Oe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Oe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ut),V.pixelStorei(V.UNPACK_SKIP_ROWS,qt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,se);let xa=F.isDataArrayTexture||F.isData3DTexture,He=G.isDataArrayTexture||G.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){let Ui=Ht.get(F),ya=Ht.get(G),ai=Ht.get(Ui.__renderTarget),gs=Ht.get(ya.__renderTarget);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,ai.__webglFramebuffer),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let vs=0;vs<It;vs++)xa&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,W,se+vs),F.isDepthTexture?(He&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(G).__webglTexture,W,Le+vs),V.blitFramebuffer(Ut,qt,ut,_t,Dt,Me,ut,_t,V.DEPTH_BUFFER_BIT,V.NEAREST)):He?V.copyTexSubImage3D(Bt,W,Dt,Me,Le+vs,Ut,qt,ut,_t):V.copyTexSubImage2D(Bt,W,Dt,Me,Le+vs,Ut,qt,ut,_t);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else He?F.isDataTexture||F.isData3DTexture?V.texSubImage3D(Bt,W,Dt,Me,Le,ut,_t,It,On,Ee,Oe.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Bt,W,Dt,Me,Le,ut,_t,It,On,Oe.data):V.texSubImage3D(Bt,W,Dt,Me,Le,ut,_t,It,On,Ee,Oe):F.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Dt,Me,ut,_t,On,Ee,Oe.data):F.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Dt,Me,Oe.width,Oe.height,On,Oe.data):V.texSubImage2D(V.TEXTURE_2D,W,Dt,Me,ut,_t,On,Ee,Oe);V.pixelStorei(V.UNPACK_ROW_LENGTH,$i),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,we),V.pixelStorei(V.UNPACK_SKIP_PIXELS,vi),V.pixelStorei(V.UNPACK_SKIP_ROWS,_r),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kn),W===0&&G.generateMipmaps&&V.generateMipmap(Bt),Ot.unbindTexture()},this.copyTextureToTexture3D=function(F,G,$=null,K=null,W=0){return F.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,F=arguments[2],G=arguments[3],W=arguments[4]||0),Ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,G,$,K,W)},this.initRenderTarget=function(F){Ht.get(F).__webglFramebuffer===void 0&&I.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?I.setTextureCube(F,0):F.isData3DTexture?I.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?I.setTexture2DArray(F,0):I.setTexture2D(F,0),Ot.unbindTexture()},this.resetState=function(){E=0,w=0,A=null,Ot.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var ks=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new D,Na=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Rt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ba=class extends _n{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ti,u=ti,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class extends Rt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Ct,Rf=new Ct,Oo=[],kf=new rs,O2=new Ct,wa=new mt,Ta=new Bi,cl=class extends mt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ae(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,O2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),kf.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Ta.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),t.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Rf.multiplyMatrices(i,zr),wa.matrixWorld=Rf,wa.raycast(t,Oo);for(let a=0,o=Oo.length;a<o;a++){let l=Oo[a];l.instanceId=r,l.object=this,e.push(l)}Oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ae(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(s*this.count),s,this.count,Ha,Ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Dc=class extends Rs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cf=new Ct,Lc=new Ua,Ho=new Bi,Vo=new D,Cs=class extends sn{constructor(t=new re,e=new Dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Cf.copy(s).invert(),Lc.copy(t.ray).applyMatrix4(Cf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,v=d;m<v;m++){let g=c.getX(m);Vo.fromBufferAttribute(f,g),Pf(Vo,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,v=d;m<v;m++)Vo.fromBufferAttribute(f,m),Pf(Vo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pf(n,t,e,i,s,r,a){let o=Lc.distanceSqToPoint(n);if(o<e){let l=new D;Lc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ff=class extends _n{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],a=[],o=new D,l=new Ct;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(kn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(kn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ru(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Go=new D,k0=new ru,C0=new ru,P0=new ru,If=class extends zc{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),c=Go);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),k0.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,g),C0.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,g),P0.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(k0.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),C0.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),P0.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(k0.calc(l),C0.calc(l),P0.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ps=class n extends re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ul=class n extends re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,v=[],g=i/2,p=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function x(){let y=new D,S=new D,E=0,w=(e-t)/i;for(let A=0;A<=r;A++){let M=[],T=A/r,C=T*(e-t)+t;for(let P=0;P<=s;P++){let R=P/s,U=R*l+o,L=Math.sin(U),z=Math.cos(U);S.x=C*L,S.y=-T*i+g,S.z=C*z,f.push(S.x,S.y,S.z),y.set(L,w,z).normalize(),h.push(y.x,y.y,y.z),d.push(R,1-T),M.push(m++)}v.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let T=v[M][A],C=v[M+1][A],P=v[M+1][A+1],R=v[M][A+1];(t>0||M!==0)&&(u.push(T,C,R),E+=3),(e>0||M!==r-1)&&(u.push(C,P,R),E+=3)}c.addGroup(p,E,0),p+=E}function b(y){let S=m,E=new St,w=new D,A=0,M=y===!0?t:e,T=y===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*T,0),h.push(0,T,0),d.push(.5,.5),m++;let C=m;for(let P=0;P<=s;P++){let U=P/s*l+o,L=Math.cos(U),z=Math.sin(U);w.x=M*z,w.y=g*T,w.z=M*L,f.push(w.x,w.y,w.z),h.push(0,T,0),E.x=L*.5+.5,E.y=z*.5*T+.5,d.push(E.x,E.y),m++}for(let P=0;P<s;P++){let R=S+P,U=C+P;y===!0?u.push(U,U+1,R):u.push(U+1,U,R),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nc=class n extends re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new D,y=new D,S=new D;for(let E=0;E<e.length;E+=3)d(e[E+0],b),d(e[E+1],y),d(e[E+2],S),l(b,y,S,x)}function l(x,b,y,S){let E=S+1,w=[];for(let A=0;A<=E;A++){w[A]=[];let M=x.clone().lerp(y,A/E),T=b.clone().lerp(y,A/E),C=E-A;for(let P=0;P<=C;P++)P===0&&A===E?w[A][P]=M:w[A][P]=M.clone().lerp(T,P/C)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){let T=Math.floor(M/2);M%2===0?(h(w[A][T+1]),h(w[A+1][T]),h(w[A][T])):(h(w[A][T+1]),h(w[A+1][T+1]),h(w[A+1][T]))}}function c(x){let b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(x),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let x=new D;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let y=g(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;a.push(y,1-S)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){let b=a[x+0],y=a[x+2],S=a[x+4],E=Math.max(b,y,S),w=Math.min(b,y,S);E>.9&&w<.1&&(b<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,b){let y=x*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function m(){let x=new D,b=new D,y=new D,S=new D,E=new St,w=new St,A=new St;for(let M=0,T=0;M<r.length;M+=9,T+=6){x.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),E.set(a[T+0],a[T+1]),w.set(a[T+2],a[T+3]),A.set(a[T+4],a[T+5]),S.copy(x).add(b).add(y).divideScalar(3);let C=g(S);v(E,T+0,x,C),v(w,T+2,b,C),v(A,T+4,y,C)}}function v(x,b,y,S){S<0&&x.x===1&&(a[b]=x.x-1),y.x===0&&y.z===0&&(a[b]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Uf=class n extends Nc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var hl=class n extends re{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new D,m=new St;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}f+=h}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let x=p+g,b=x,y=x+i+1,S=x+i+2,E=x+1;o.push(b,y,E),o.push(y,S,E)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fl=class n extends re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new D,h=new D,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let x=[],b=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let E=S/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+b*o),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(E+y,1-b),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let b=u[p][x+1],y=u[p][x],S=u[p+1][x],E=u[p+1][x+1];(p!==0||a>0)&&d.push(b,y,E),(p!==i-1||l<Math.PI)&&d.push(y,S,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Df=class extends dt{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},dl=class extends Rs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rd,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function H2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends Zr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,o=2*e-i;break;case Uh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,l=2*i-e;break;case Uh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,p=-h*g+2*h*v-h*m,x=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,b=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+x*a[c+S]+b*a[l+S]+y*a[f+S];return r}},Oc=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Hc=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case t0:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return t0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&H2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===t0,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let v=e[f+m];if(v!==e[h+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=gc;var sr=class extends Ei{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Jo;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Ei{};Vc.prototype.ValueTypeName="color";var Gc=class extends Ei{};Gc.prototype.ValueTypeName="number";var Wc=class extends Zr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},pl=class extends Ei{InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Ei{constructor(t,e,i){super(t,e,i)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Jo;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends Ei{};jc.prototype.ValueTypeName="vector";var jo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Xc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},V2=new Xc,ml=class{constructor(t){this.manager=t!==void 0?t:V2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oa=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lf=class extends Oa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},F0=new Ct,zf=new D,Nf=new D,gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),Nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nf),e.updateMatrixWorld(),F0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F0),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(F0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bf=new Ct,Aa=new D,I0=new D,Yc=class extends gl{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Gt(2,1,1,1),new Gt(0,1,1,1),new Gt(3,1,1,1),new Gt(1,1,1,1),new Gt(3,0,1,1),new Gt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Aa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Aa),I0.copy(i.position),I0.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(I0),i.updateMatrixWorld(),s.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Bf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf)}},Of=class extends Oa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$c=class extends gl{constructor(){super(new al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hf=class extends Oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new $c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tn=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vf=class extends ml{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=jo.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return jo.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),jo.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});jo.add(t,l),r.manager.itemStart(t)}};var au="\\[\\]\\.:\\/",G2=new RegExp("["+au+"]","g"),ou="[^"+au+"]",W2="[^"+au.replace("\\.","")+"]",j2=/((?:WC+[\/:])*)/.source.replace("WC",ou),X2=/(WCOD+)?/.source.replace("WCOD",W2),Y2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),$2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),K2=new RegExp("^"+j2+X2+Y2+$2+"$"),Z2=["material","materials","bones","map"],Kc=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G2,"")}static parseTrackName(t){let e=K2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Z2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Kc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var Gf=class extends Kr{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Wf=new Ct,jf=class{constructor(t,e,i=0,s=1/0){this.ray=new Ua(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,e=!0,i=[]){return Zc(t,this,i,e),i.sort(Xf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,i,e);return i.sort(Xf),i}};function Xf(n,t){return n.distance-t.distance}function Zc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Zc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var J2=9.4,os=1/120,Q2=.6,q2=5,Va=new D,md=new Ze,q_=new Ct,bl=class{constructor(t,e=0){this.mark=e,this.over=0,this.t=0,this.klart=!1,this.s=t.map(i=>{let s=i.punkter.length/3,r=new Float32Array(s*3),a=i.mitt.clone().applyMatrix4(i.M),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9],c=0,u=0,f=0,h=0,d=0,m=0;for(let y=0;y<s;y++){Va.fromArray(i.punkter,y*3).applyMatrix4(i.M).sub(a);let{x:S,y:E,z:w}=Va;r.set([S,E,w],y*3),c+=E*E+w*w,u+=S*S+w*w,f+=S*S+E*E,h-=S*E,d-=S*w,m-=E*w,[S,E,w].forEach((A,M)=>{o[M]=Math.min(o[M],A),l[M]=Math.max(l[M],A)})}let v=l.map((y,S)=>Math.max(.02,(y-o[S])/2)).sort((y,S)=>y-S),g=Math.max(.004,v[0]*v[1]*v[2]*8),p=.52*g/s,x=4e-4*g,b=[c*p+x,h*p,d*p,h*p,u*p+x,m*p,d*p,m*p,f*p+x];return{M:new Ct().makeTranslation(-a.x,-a.y,-a.z).multiply(i.M),a:r,n:s,p:a,q:new Ze,v:i.v.clone(),w:i.w.clone(),m:g,im:1/g,I:ey(b),W:new Float32Array(9),r:Math.min(v[1],v[0]*1.5)*.92,R:new Float32Array(9),lugn:0,b:new Float32Array(s*3)}})}steg(t){if(!this.klart)for(this.over+=Math.min(t,.06);this.over>=os;)this.over-=os,this.ett()}fardigt(){for(let t=0;t<360&&!this.klart;t++)this.ett();this.klart=!0}ett(){let t=this.s,e=this.mark;this.t+=os;let i=[];for(let r of t){r.v.y-=J2*os,r.v.multiplyScalar(1-.25*os),r.w.multiplyScalar(1-1.1*os),ty(r);let a=0;for(let o=0;o<r.n;o++){let l=o*3,c=r.b[l],u=r.b[l+1],f=r.b[l+2],h=r.p.y+u-e;h<.004&&(i.push({s:r,x:c,y:u,z:f,d:h,jn:0,jx:0,jz:0,e:_l(r,c,u,f,1)}),a=1)}r.lag=a}for(let r=0;r<t.length;r++)for(let a=r+1;a<t.length;a++){let o=t[r],l=t[a],c=l.p.x-o.p.x,u=l.p.y-o.p.y,f=l.p.z-o.p.z,h=o.r+l.r,d=c*c+u*u+f*f;if(d>h*h||d<1e-8)continue;let m=Math.sqrt(d),v=c/m,g=u/m,p=f/m,x=(l.v.x-o.v.x)*v+(l.v.y-o.v.y)*g+(l.v.z-o.v.z)*p,b=Math.min(1.6,(h-m)*14);if(x>b)continue;let y=(b-x)/(o.im+l.im)*.6;o.v.addScaledVector(Va.set(v,g,p),-y*o.im),l.v.addScaledVector(Va,y*l.im)}for(let r=0;r<q2;r++)for(let a of i){let{s:o,x:l,y:c,z:u}=a,f=_l(o,l,c,u,1),d=((a.e<-.9?-a.e*.26:Math.min(1.2,Math.max(0,-a.d-.004)*16))-f)/lu(o,l,c,u,0,1,0),m=a.jn;a.jn=Math.max(0,m+d),d=a.jn-m,cu(o,l,c,u,0,d,0);let v=Q2*a.jn,g=_l(o,l,c,u,0),p=-g/lu(o,l,c,u,1,0,0);m=a.jx,a.jx=Math.max(-v,Math.min(v,m+p)),cu(o,l,c,u,a.jx-m,0,0),g=_l(o,l,c,u,2),p=-g/lu(o,l,c,u,0,0,1),m=a.jz,a.jz=Math.max(-v,Math.min(v,m+p)),cu(o,l,c,u,0,0,a.jz-m)}let s=!0;for(let r of t){let a=r.v.lengthSq()+r.w.lengthSq()*.02;if(r.lugn=r.lag&&a<.02?r.lugn+os:0,r.lugn>.22){r.v.set(0,0,0),r.w.set(0,0,0);continue}s=!1,r.p.addScaledVector(r.v,os);let o=r.w.length()*os;o>1e-6&&(md.setFromAxisAngle(Va.copy(r.w).normalize(),o),r.q.premultiply(md).normalize()),r.p.y<e+.01&&(r.p.y=e+.01)}(s||this.t>7)&&(this.klart=!0)}matris(t,e){let i=this.s[t];return e.makeRotationFromQuaternion(i.q).setPosition(i.p).multiply(i.M)}};function ty(n){let t=n.q,e=t.x,i=t.y,s=t.z,r=t.w,a=n.R;a[0]=1-2*(i*i+s*s),a[1]=2*(e*i-r*s),a[2]=2*(e*s+r*i),a[3]=2*(e*i+r*s),a[4]=1-2*(e*e+s*s),a[5]=2*(i*s-r*e),a[6]=2*(e*s-r*i),a[7]=2*(i*s+r*e),a[8]=1-2*(e*e+i*i);let o=n.a,l=n.b;for(let f=0;f<o.length;f+=3){let h=o[f],d=o[f+1],m=o[f+2];l[f]=a[0]*h+a[1]*d+a[2]*m,l[f+1]=a[3]*h+a[4]*d+a[5]*m,l[f+2]=a[6]*h+a[7]*d+a[8]*m}let c=n.I,u=n.W;for(let f=0;f<3;f++)for(let h=0;h<3;h++){let d=0;for(let m=0;m<3;m++)for(let v=0;v<3;v++)d+=a[f*3+m]*c[m*3+v]*a[h*3+v];u[f*3+h]=d}}var _l=(n,t,e,i,s)=>s===0?n.v.x+n.w.y*i-n.w.z*e:s===1?n.v.y+n.w.z*t-n.w.x*i:n.v.z+n.w.x*e-n.w.y*t;function lu(n,t,e,i,s,r,a){let o=e*a-i*r,l=i*s-t*a,c=t*r-e*s,u=n.W,f=u[0]*o+u[1]*l+u[2]*c,h=u[3]*o+u[4]*l+u[5]*c,d=u[6]*o+u[7]*l+u[8]*c;return n.im+(h*i-d*e)*s+(d*t-f*i)*r+(f*e-h*t)*a}function cu(n,t,e,i,s,r,a){n.v.x+=s*n.im,n.v.y+=r*n.im,n.v.z+=a*n.im;let o=e*a-i*r,l=i*s-t*a,c=t*r-e*s,u=n.W;n.w.x+=u[0]*o+u[1]*l+u[2]*c,n.w.y+=u[3]*o+u[4]*l+u[5]*c,n.w.z+=u[6]*o+u[7]*l+u[8]*c}function ey(n){let[t,e,i,s,r,a,o,l,c]=n,u=r*c-a*l,f=a*o-s*c,h=s*l-r*o,d=1/(t*u+e*f+i*h);return[u*d,(i*l-e*c)*d,(e*a-i*r)*d,f*d,(t*c-i*o)*d,(i*s-t*a)*d,h*d,(e*o-t*l)*d,(t*r-e*s)*d]}var{sin:_,cos:H,PI:q,abs:$t,floor:Lt}=Math,zt=n=>n>0?n:0,be=[["V",0,-1],["H",q,1]],kt=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),it=n=>(n=kt(n),n*n*(3-2*n)),Ye=(n,t)=>{let e=_(n*127.1+t*311.7)*43758.5453;return e-Lt(e)};function Nn(n,t,e=n.w){let i=t*e/Math.max(n.v,.25),s=kt(i,.5,q/2),r=1-2*s/q,a=r*q/Math.max(e,1),o=Math.min(.065,1.2*a*a);return{s,k:i>q/2?q/2/i:1,H:o,D:r>.01?Math.min(.05,o*8*s/(q*q*r)):0,p:r,R:t}}function gn(n,t){let e=(n-q)/(2*q);if(e=(e-Math.round(e))*2*q,$t(e)<=t)return{l:-e/t,up:0,st:H(q*e/(2*t))};let i=2*(q-t),s=((e>0?e:e+2*q)-t)/i,r=Math.min(1.8,i/t);return{l:-1+s*s*(6-4*s)-r*s*(1+s*(2*s-3)),up:_(q*s),st:0}}var ls=.55;function ar(n,t,e=n.f){n.G=t,n.tar=t.s;let i=$t(e-q*Math.round(e/q));if(i>t.s&&t.p>.01){let s=1-(i-t.s)/(q/2-t.s);n.c.flyger=!0,n.c.sprang=Math.max(n.c.sprang,t.H*(1-s*s)*n.g)}}var Ga=(n,t,e,i,s)=>n.D*t.st+zt(e*(H(i)-H(s)))*Math.min(1,n.p*3);function vn(n,t,e,i,s,r=0,a=0,o=n.f,l=n.w){let c=n.langd(t,i,ls),u=Nn(n,c*_(s),l),f=n.g,h=s*u.k;l===n.w&&!n.paren&&(n.paren=u,ar(n,u,o),n.b.rz+=n.jamn(i||e||t)*f);for(let[v,g]of be){let p=gn(o+g,u.s),x=h*p.l*f,b=p.up*f;n.R(t+v,-x-r*.45*b),e&&n.R(e+v,r*b),i&&n.R(i+v,ls*x-r*.55*b),n.F(t+v,0,(a+u.D)*b+Ga(u,p,c,x,h*f)*f,0)}let d=n.c.huk||0,m=n.c.luft||0;if(d||m)for(let[v]of be){let g=m*(v==="V"?1:.6);n.R(t+v,-(e?.46:.16)*d-.34*g),e&&n.R(e+v,.92*d+.8*g),i&&n.R(i+v,(e?-.46:.16)*d-.1*g)}return u}function Fs(n,t,e,i,s,r=.3){let a=e?n.fri(e):0;for(let[o,l,c]of be){let u=n.f+l;n.R(t+o,s*_(u)*n.g+.022*n.a*n.l,0,c*(.03*n.g+.018*n.a*n.l)),e&&n.R(e+o,-(a+r*(.35+.65*zt(-H(u-.55))))*n.g-.02*n.a*n.l),i&&n.R(i+o,-r*.35*n.g)}}function jn(n,t=.08,e=.05,i=.06){let s=n.b;s.rx+=t*n.g,s.rz-=e*H(n.f)*n.g,s.x+=e*.5*H(n.f)*n.g,s.ry+=i*_(n.f)*n.g}function gd(n,t,e,i=.05,s=1.6,r=0,a=0){t.forEach((o,l)=>{let c=l/Math.max(1,t.length-1);n.R(o,e*n.g*(.7+.6*c)/t.length+i*(.35+.65*n.g)*_(n.tt*s-l*.75+r),0,a*(.2+.8*n.g)/t.length+i*.5*_(n.t*s*.7-l*.6+r*1.7))})}function ci(n,t=.05,e=.035,i=.2){let s=n.b;s.y+=t+e*_(n.t*1.25)+.05*n.g,s.rx+=i*n.g+.012*_(n.t*.9),s.rz+=.018*_(n.t*.7)}function uu(n,t,e){let i=n.m;if(i.v??(i.v=0),i.o??(i.o=0),e)i.o+=(t-i.o)*(1-Math.exp(-18*n.dt));else for(let s=n.dt;s>1e-5;s-=.008){let r=Math.min(s,.008),a=Math.atan2(_(i.v),H(i.v));i.o+=(-34*a-7.5*i.o)*r,i.v+=i.o*r}e&&(i.v+=i.o*n.dt)}function Wa(n,t,e){let i=n.m,s=2*q,r=i[t]??0,a=i[t+"o"]??0,o=n.v>.25&&!n.c.strid,l=Math.ceil((r-.002)/s)*s,c=o?e:Math.min(Math.max(e*.7,1.6),(l-r)*3.2);return a+=(c-a)*(1-Math.exp(-(o?4:9)*n.dt)),r+=Math.max(0,a)*n.dt,!o&&l-r<.002&&(r=0,a=0),i[t]=r,i[t+"o"]=a,r}function or(n,t){if(n.vand??(n.vand=1),t!==void 0){let e=_(t);e>.22?n.vand=1:e<-.22&&(n.vand=-1)}return n.vand}var vd=[0,0,0,.1,.28,.26,.34,.26,0],Ft=(n,t="huvud",e=1)=>{let i=n.c;n.R(t,.02*_(n.t*.9+1)*n.l*e-i.titt.y*.12*e,(.06*_(n.t*.41)*n.l+i.titt.x*.3)*e,.016*_(n.t*.52)*n.l*e)},cn=(n,t,e)=>(i,s,r)=>{i.R(n,-.35*s,0,.3*s),i.R(t,-.75*s,0,.1*s),e&&i.R(e,-.45*s+.22*_(r*9)*s),i.b.rz-=.03*s},{exp:Kt,atan2:ze,hypot:Ne,max:Wt,min:xe,sqrt:xd,round:Is}=Math,Mt=2*q,yd=(n,t)=>{let e=(n-q)/Mt;return e=(e-Is(e))*Mt,$t(e)<=t?-1:((e>0?e:e+Mt)-t)/(2*(q-t))},_d=n=>{let t=[],e=n.c.B;return(i,s,r,a)=>{let o=n.nr[i];if(o===void 0)return;let l=t[e.far[o]];t[o]=[s,r,a],n.F(i,s-(l?l[0]:0),r-(l?l[1]:0),a-(l?l[2]:0))}},Mn=(n,t)=>{var e,i;return(e=n.m)[i="a_"+t]??(e[i]=Object.keys(n.nr).filter(s=>s.startsWith(t)&&/^\d*$/.test(s.slice(t.length))))},Ve=(n,t)=>n.c.B.lada[n.nr[t]],ui=(n,t,e,i=n.v>.2)=>{let s=n.m,r=s[t]??0;return!i&&r===0?!1:(r+=n.dt/e,r<1?(s[t]=r,!1):(s[t]=i?r%1:0,!0))},lr=(n,t=9,e=30)=>n>=0&&n<3?Kt(-n*t)*H(n*e):0;var Ri=(n,t,e,i)=>{let s=H(i),r=_(i),a=1-s;return[a*n*n+s,a*n*t-r*e,a*n*e+r*t,a*n*t+r*e,a*t*t+s,a*t*e-r*n,a*n*e-r*t,a*t*e+r*n,a*e*e+s]},ae=(n,t)=>{let e=new Array(9);for(let i=0;i<3;i++)for(let s=0;s<3;s++)e[i*3+s]=n[i*3]*t[s]+n[i*3+1]*t[3+s]+n[i*3+2]*t[6+s];return e},Us=n=>[n[0],n[3],n[6],n[1],n[4],n[7],n[2],n[5],n[8]],Oi=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2],n[3]*t[0]+n[4]*t[1]+n[5]*t[2],n[6]*t[0]+n[7]*t[1]+n[8]*t[2]],ni=n=>[ze(-n[5],n[8]),Math.asin(kt(n[2],-1,1)),ze(-n[1],n[0])],hu=(n,t,e,i,s,r)=>n.R(t,...ni(Ri(e,i,s,r))),Fn=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Xn=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],ii=n=>Ne(n[0],n[1],n[2]),yu=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],fi=(n,t)=>{let e=n.c.B.led[n.nr[t]];return[e.x,e.y,e.z]},wd=(n,t)=>{var e,i;return(e=n.m)[i="sp_"+t]??(e[i]=(()=>{let s=n.nr[t],r=n.c.B.stod[s],a=n.c.B.led[s],o=0;for(let l=3;l<r.length;l+=3)r[l+1]<r[o+1]&&(o=l);return[r[o]+a.x,r[o+1]+a.y,r[o+2]+a.z]})())},bd=(n,t)=>{let e=ii(n)||1,i=n.map(l=>l/e),s=i[0]*t[0]+i[1]*t[1]+i[2]*t[2],r=[t[0]-s*i[0],t[1]-s*i[1],t[2]-s*i[2]],a=ii(r)||1;r=r.map(l=>l/a);let o=yu(i,r);return[i[0],r[0],o[0],i[1],r[1],o[1],i[2],r[2],o[2]]},ny=(n,t,e)=>n<t-e?n:t-e*Kt(-(n-t+e)/e),fu=(n,[t,e,i],s,r=0,a=null,o=1)=>{var S;let l=n.m,c=l[S="ik_"+t]??(l[S]=(()=>{let E=fi(n,t),w=fi(n,e),A=wd(n,i||e),M=i?fi(n,i):A,T=Fn(w,E),C=Fn(M,w),P=yu(T,C),R=ii(P);return P=R>.001?P.map(U=>U/R):[1,0,0],{h:E,hk:T,ka:C,n:P,s:A,sa:Fn(M,A),L1:ii(T),L2:ii(C),D:ii(Fn(M,E))}})()),u=Xn(c.s,s),f=Ri(1,0,0,r);u=Xn(u,Oi(f,c.sa)),a&&(u=Xn(Oi(Us(a.R),Fn(Fn(u,a.c),a.t)),a.c));let h=c.L2*o,d=Fn(u,c.h),m=Wt($t(c.L1-h)+.02,ny(ii(d),c.L1+h-.004,.04)),v=(E,w)=>Math.acos(kt((c.L1*c.L1+w*w-E*E)/(2*c.L1*w),-1,1)),g=Ri(...c.n,v(c.D,c.L2)-v(m,h)),p=Xn(c.hk,Oi(g,c.ka.map(E=>E*o))),x=[Math.sign(c.s[0]-c.h[0])||1,0,0],b=i?ae(bd(d,c.n),Us(bd(p,c.n))):ae(qr(x,d.map(E=>E/ii(d))),qr(p.map(E=>E/ii(p)),x));if(n.R(t,...ni(b)),n.R(e,...ni(g)),o!==1&&n.S(e,o),!i)return;let y=ae(Us(ae(b,g)),f);a&&(y=ae(Us(ae(b,g)),ae(Us(a.R),f))),n.R(i,...ni(y))},$a=[1,0,0,0,1,0,0,0,1],Sn=n=>Ri(1,0,0,n),wi=n=>Ri(0,1,0,n),Ti=n=>Ri(0,0,1,n),du=n=>{let t=[],e=n.c.B,i=s=>[e.led[s].x,e.led[s].y,e.led[s].z];return(s,r,a,o,l=$a)=>{let c=n.nr[s];if(c===void 0)return;let u=Xn(i(c),[r,a,o]),f=t[e.far[c]];if(t[c]={R:l,o:u},!f){n.F(s,r,a,o),n.R(s,...ni(l));return}let h=Fn(Oi(Us(f.R),Fn(u,f.o)),Fn(i(c),i(e.far[c])));n.F(s,...h),n.R(s,...ni(ae(Us(f.R),l)))}},cr=(n,t,e,i)=>{let s=fi(n,t);return Fn(Xn(e,Oi(i,Fn(s,e))),s)},qr=(n,t,e=1)=>{let i=yu(n,t),s=ii(i),r=ze(s,n[0]*t[0]+n[1]*t[1]+n[2]*t[2]);return s<1e-4?$a:Ri(i[0]/s,i[1]/s,i[2]/s,r*e)},pu=(n,t)=>{let e=Math.acos(kt((n[0]+n[4]+n[8]-1)/2,-1,1)),i=2*_(e);return e<.001||i<1e-5?$a:Ri((n[7]-n[5])/i,(n[2]-n[6])/i,(n[3]-n[1])/i,e*t)},Ai=(n,t=.4,e=.6)=>{let i=n.c.hall;return i===void 0?[0,0]:[-t*zt(H(i)),-e*_(i)]},Md=(n,t)=>{var e,i;return(e=n.m)[i="pl_"+t]??(e[i]=(()=>{let s=n.c.B.stod[n.nr[t]],r=[0,0,1],a=9;for(let o=-1.2;o<=1.2;o+=.05)for(let l=-.9;l<=.9;l+=.05){let c=[_(o)*H(l),-_(l),H(o)*H(l)],u=9,f=-9;for(let h=0;h<s.length;h+=3){let d=s[h]*c[0]+s[h+1]*c[1]+s[h+2]*c[2];u=xe(u,d),f=Wt(f,d)}f-u<a&&(a=f-u,r=c)}return r})())},Ml=(n,t,e)=>{let i=n.c.B.stod[n.nr[t]],s=9;for(let r=0;r<i.length;r+=3)s=xe(s,e[3]*i[r]+e[4]*i[r+1]+e[5]*i[r+2]);return s},hi=(n,t,...e)=>{if(n.c.lage!==t)for(let i of e)n.m[i]=0},Sl=(n,t,e,i,s,r="z")=>{var a,o;return(a=n.m)[o="hj_"+t]??(a[o]=(()=>{let l=n.c.B,c=[];for(let b of e){let y=n.nr[b];if(y===void 0)continue;let S=l.stod[y],E=l.led[y];for(let w=0;w<S.length;w+=3)c.push([(r==="z"?S[w]+E.x:S[w+2]+E.z)-i,S[w+1]+E.y-s])}let u=720,f=new Float32Array(u),h=new Float32Array(u+1);for(let b=0;b<u;b++){let y=b/u*Mt,S=_(y),E=H(y),w=9;for(let A of c)w=xe(w,-A[0]*S+A[1]*E);f[b]=-w}for(let b=0;b<u;b++)h[b+1]=h[b]+(f[b]+f[(b+1)%u])/2*Mt/u;let d=h[u],m=new Float32Array(u+1);for(let b=0,y=0;b<=u;b++){let S=b/u*d;for(;y<u-1&&h[y+1]<S;)y++;m[b]=(y+(S-h[y])/Math.max(1e-6,h[y+1]-h[y]))/u*Mt}let v=[],g=[];for(let b=0;b<u;b++){let y=f[(b+u-9)%u],S=f[(b+9)%u],E=f[b],w=!0,A=!0;for(let M=-14;M<=14;M++){let T=f[(b+M+u)%u];(T<E||T===E&&M<0)&&(w=!1),(T>E||T===E&&M<0)&&(A=!1)}w&&(y>E+.002||S>E+.002)&&v.push(h[b]),A&&(y<E-.002||S<E-.002)&&g.push(h[b])}return{varvet:d,vinkel:b=>{let y=Lt(b/d),S=(b-y*d)/d*u,E=xe(u-1,Lt(S));return y*Mt+m[E]+(m[E+1]-m[E])*(S-E)},hojd:b=>{let y=b/Mt*u;y=(y%u+u)%u;let S=Lt(y),E=y-S;return f[S%u]*(1-E)+f[(S+1)%u]*E},stadigt:v,kant:g,narmast:(b,y)=>{let S=b,E=9e9,w=Lt(b/d);for(let A=w-1;A<=w+1;A++)for(let M of y){let T=M+A*d;$t(T-b)<E&&(E=$t(T-b),S=T)}return S}}})())},Sd=(n,t,e,i,s=t.stadigt,r=60,a=9)=>{let o=n.m;if(o.rx??(o.rx=0),o.ro??(o.ro=0),i)o.ro+=(e-o.ro)*(1-Kt(-12*n.dt)),o.rx+=o.ro*n.dt,o.vm=void 0;else{o.vm??(o.vm=t.narmast(o.rx+o.ro*.1,s));for(let l=n.dt;l>1e-5;l-=.008){let c=xe(l,.008);o.ro+=(-(o.rx-o.vm)*r-o.ro*a)*c,o.rx+=o.ro*c}}return o.rx},iy=(n,t,e,i)=>{let s=n.m,r=s[t]??e,a=s[t+"V"]??0,o=a+((r<e?i:r>e?-i:0)-a)*(1-Kt(-15*n.dt)),l=r+o*n.dt;return(e>=r&&l>=e||e<=r&&l<=e&&o<=0)&&(l=e),s[t+"V"]=l===e?0:o,s[t]=l},mu=(n,t,e,i,s=0)=>{let r=n.c.hall,a=n.m,o=n.b,l=n.mot("sida",n.mot("vandning",or(a,r),13),13),c=r===void 0?0:H(r);return o.rx+=n.c.lutning,o.ry-=(q/2-s*c)*t*l,o.lz-=(r===void 0?e:e+i*$t(c))*t*l,o.rz*=1-t,l},Ed=(n,t,e,i)=>{let s=n.m,r=ui(n,t,e),a=s[t]||0,o=n.v*e*i/2*n.g,l=a<i?-1:(a-i)/(1-i);return{u:a,luft:l,h:l<0?0:4*l*(1-l),z:l<0?o*(1-2*a/i):o*(2*l-1),ny:r}},gu=(n,t,e,i=0)=>t+(e-t)*it((n-i+.45)/.9),Td=(n,t=7,e=.05)=>n<=0||n>3?0:it(n/e)*Kt(-Wt(0,n-e)*t),ja=(n,t=9,e=30)=>Td(n,t)*H(Wt(0,n-.05)*e),sy=["x","y","z","rx","ry","rz","lz","px","py","pz","s"],ry=n=>{let t=n.gang;return{...n,gang(e,i){var l;t(e,i);let s=i.r.length,r=i.forra,a=(l=e.m).gangen??(l.gangen={ny:new Float32Array(2*s+13),av:null}),o=a.ny;if(o.set(i.r),o.set(i.d,s),sy.forEach((c,u)=>o[2*s+u]=i.b[c]),o[2*s+12]=i.hopp,i.byter&&r?.klar&&a.av)for(let c=0;c<o.length;c++)r.nu[c]+=o[c]-a.av[c];(a.av??(a.av=new Float32Array(o.length))).set(o)}}},Xa=(n,t=0)=>{let e=n.gang;return{...n,gang(i,s){e(i,s);let r=i.m,a=s.lage==="sla"||s.lage==="skydda"||s.lage==="jubla"&&!t;r.egen=kt((r.egen??1)+(a?-i.dt/.25:i.dt/1.2)),s.efter??(s.efter=()=>{s.strid&&s.hackar>0&&$t(s.golv)<9&&(s.b.y+=it(r.egen)*s.golv)})}}},ay=(n,t="lt")=>{var s;let e=n.m,i=e[s="alla_"+t]??(e[s]=[]);return e[t]!==void 0&&i[0]!==e[t]&&(i.unshift(e[t]),i.length=xe(3,i.length)),i.map(r=>n.t-r)},vu=(n,t)=>n.reduce((e,i)=>e+t(i),0),xu=(n,t,e)=>{let i=n/t+Ye(e,5)*7;return i-Lt(i)},Ya={petrified:{steg:.6,max:9.5,gang(n,t){hi(n,"jubla","res","hang","trum","gung");let{f:e,g:i,l:s,t:r,b:a}=n,o=Nn(n,.52),l=(n.m.res||0)*s,c=(n.m.hang||0)*s,u=(n.m.trum||0)*s,f=fi(n,"bal");n.tar=0,a.rx+=t.lutning;let h=Ai(n,0,.85)[1]*i,d=$t(_(t.hall??0))*i;a.ry+=h;let m=.055*i,v=[.05*_(e-.6)*i,(.03*$t(_(1.5*e))-.02)*i+.42*l+.012*_(r*.8)*s,.05*H(e-.6)*i],g=ae(Ri(1,0,0,m*H(e-.6)+.02*i),Ri(0,0,1,-m*_(e-.6)+(n.m.gung||0)*s)),p={R:g,c:f,t:v};n.F("bal",...v),n.R("bal",...ni(g)),[2,0,4,5,1,3].forEach((b,y)=>{let S=gn(e+y*Mt/6,o.s),E=fi(n,"rot"+b),w=wd(n,"fotrot"+b),A=Math.sign(w[0]-E[0]),M=S.up*i,T=xu(r,5.5,b),C=T<.1?_(T/.1*q)*s*(1-l):0,P=u*zt(_(r*19-y*Mt/3));fu(n,["rot"+b,"benrot"+b,"fotrot"+b],[A*(.14*M+.05*C)-A*(.1*l+.34*c)-_(h)*.52*o.k*S.l*i,.4*M+.13*C+.52*P-.1*c,H(h)*.52*o.k*S.l*i-w[2]*(.12*l+.3*c)],(.3*S.l-.55*M*gu(S.l,1,.2,.2))*i,p)});let x=.13*i;n.R("huvud",.1*i-.34*d+x*H(e-1.3)-t.lutning*.8+.02*_(r*.7)*s,.08*_(e-1)*i+.3*h,-x*_(e-1.3)+.03*_(r*.53)*s),Ft(n);for(let[b,y,S]of be)n.R("gren"+b,.1*_(e-2+y)*i,0,S*(.1*_(e*1.5-2.2)*i+.03*_(r*.8+y)*s))},vinka(n,t,e){n.R("grenV",0,0,(-.3+.34*_(e*8))*t),n.R("grenH",0,0,(.18+.12*_(e*8+1))*t),n.R("huvud",0,0,.1*_(e*4)*t)}},quartz:{gang(n,t){let{t:e,v:i,l:s,g:r,b:a,dt:o}=n,l=n.m,c=it(n.mot("hjul",i>.12?1.04:-.03,6)),u=l.ring??(l.ring=Array.from({length:12},(p,x)=>"k"+String(x).padStart(2,"0"))),f=Sl(n,"st",u,0,1.28),h=mu(n,c,.3,.52,.24);hi(n,"jubla","brist","extra");let d=l.rx??0,m=Sd(n,f,i*h,i>.12,f.kant.length?f.kant:f.stadigt,46,8),v=f.vinkel(m)+(l.extra||0),g=l.brist||0;if(a.px=0,a.py=1.28,a.rz-=v,n.E("huvud",0,0,v),i>.12){let p=f.stadigt,x=b=>p.reduce((y,S)=>y+Lt((b-S)/f.varvet),0);x(m)!==x(d)&&(n.ner(),l.tick=e)}[...u,"k12","k13","k14","k15","k16","k17"].forEach((p,x)=>{let b=Ve(n,p).mitt,y=b.x,S=b.y-1.28,E=Ne(y,S,b.z)||1,w=ze(y,-S)-v,A=ze(_(w),H(w))*h,M=x<12?(.13*Kt(-(((A-.95)/.33)**2))-.05*Kt(-((A/.3)**2)))*c:.03*_(e*5+x)*c,T=.03*_(e*1.3-(x<12?x*Mt/12*2:x))*(1-c)+g*(x<12?.34+.1*(x%2):.16);n.F(p,y/E*(M+T),S/E*(M+T),b.z/E*(M+T))}),a.lz+=.05*_(m*1.1)*c,Ft(n,"huvud",0)},vinka(n,t,e){(n.m.ring||[]).forEach((s,r)=>{let a=Ve(n,s).mitt,o=Ne(a.x,a.y-1.28)||1,l=.2*t*zt(_(e*9-r*Mt/12));n.F(s,a.x/o*l,(a.y-1.28)/o*l,0)})}},desertrose:Xa({nolla:1,egentakt:1,storlek:.88,gang(n,t){let{t:e,g:i,l:s,v:r,b:a}=n,o=n.m,l=Ed(n,"u",.5+.03*xe(5,r),.26),c=l.u,u=(c<.17?0:c<.26?it((c-.17)/.09):1-it((c-.42)/.42))*i,f=u+(o.knopp||0)*(o.knopp>0?1-u:1),h=Ai(n,0,.62),d=ja(e-(o.lt??-9),7,15)*i;l.ny&&(o.lt=e,n.ner());let m=.1*_(e*.9)*s,v=(c<.26?.16*_(q*c/.26):0)*i;a.rx+=t.lutning-(.3*f+.24)*(.3+.7*i)*(t.hall===void 0?1:.55+.45*H(t.hall))+.1*d,a.pz=0,a.py=.3,a.z+=l.z,t.hopp+=.62*l.h*i-v,a.ry+=.1*_(e*.7)*s+h[1]*i,hi(n,"jubla","knopp","hjul"),o.hjul&&n.M("huvud",0,0,Mt*o.hjul);let g=(x,b)=>{let y=Ve(n,x).mitt,S=y.x+.01,E=y.y-1.42,w=Ne(S,E)||1;hu(n,x,E/w,-S/w,0,b)};for(let x=0;x<5;x++)g("b0"+x,.3*f-.1*d+m*_(x*1.3+e*.4));for(let x=0;x<6;x++)g("b1"+x,.4*f-.16*d+m*1.1*_(x*1.1+.8+e*.4));for(let x=0;x<8;x++){let b=x>3&&x<8?1:0;g("b2"+x,(b?.52:.4)*f-.26*d+m*1.3*_(x*.9+1.6+e*.4))}[["lagv",-1,0],["lagh",1,.03],["lagm",0,.06],["lagl",-.4,.09]].forEach(([x,b,y])=>{let S=kt((c-.26-y)/(.74-y)),E=c<.26+y?0:4*S*(1-S);n.F(x,-b*.2*f,(.62*E-.62*l.h)*i+v,-r*y*.3*it(c/.06)*(1-it((c-.26-y)/.12))*i),n.M(x,-.5*E*i,0,.3*b*E*i)});let p=zt(-H(t.hall??1.57))*i;n.R("huvud",-.95*p,0,0),n.F("huvud",0,-.16*p,.1*p),Ft(n,"huvud",.5)},vinka(n,t,e){for(let i=0;i<8;i++){let s=Ve(n,"b2"+i).mitt,r=Ne(s.x,s.y-1.42)||1;hu(n,"b2"+i,(s.y-1.42)/r,-s.x/r,0,.42*t*zt(_(e*7-i*Mt/8)))}}}),tungsten:{steg:.6,max:8.8,gang(n,t){let{f:e,g:i,l:s,t:r,b:a}=n,o=n.m,l=Nn(n,.76),c=du(n);ar(n,l),a.rx+=t.lutning;let u=Lt((e+l.s)/q);u!==o.n&&(o.n=u,i>.35&&(o.lt=r,o.ned={n:(o.ned?.n||0)+1,fot:u%2?["fotFV","fotBH"]:["fotFH","fotBV"],kraft:1}));let f=ay(n),h=vu(f,P=>ja(P,7.5,15)),d=.13*Wt(0,...f.map(P=>Td(P,7,.07)))*i+.1*(o.huk||0)*s,m=(o.res||0)*s,v=Ai(n,.3,.5),g=v[1]*.85*i,p=$t(v[1])/.5,x=P=>[-_(g)*P,H(g)*P],b=.018*_(r*1)*s,y=.06*H(e)*i,S=[.05*H(e)*i,-.04*i-d+b,0],E=[0,.35,-.66],w=ae(Sn(.05*h*i-.62*m-t.lutning*.35*s*(1-m)),ae(wi(.05*_(e)*i+t.titt.x*.1+v[1]*i),ae(Sn((v[0]-.3*p)*i*(1-m)),Ti(-y)))),A=Xn(cr(n,"huvud",E,w),S);a.ry+=g,c("huvud",...A,w);let M=xu(r,7,0),T=M<.13?s*(1-m):0,C=M/.13;for(let[P,R,U]of[["FV",0,0],["BH",-.3,1],["FH",q,0],["BV",q-.3,1]]){let L=gn(e+R,l.s),z=L.up*i,X=P[1],N=X==="V"?-1:1,B=(.76*l.k*L.l+(U?.22:0))*i+(P==="FV"?.2*_(C*Mt*1.5)*T*(1-C):0),Y=.36*z+(P==="FV"?.1*zt(_(C*Mt*1.5+1.6))*T:0),Q=Sn((.5*z*gu(L.l,1,-.35)+.06*L.l)*i),lt=U?[0,0,0]:Xn(cr(n,"lar"+P,E,w),S),pt=U?0:m,Z=P==="FH"&&o.stamp||0,st=[lt[0]*pt,lt[1]*pt,lt[2]*pt];U||c("axel"+X,...Xn(cr(n,"axel"+X,E,w),Xn(S,[N*.03*z,.07*z+.06*h*i+.05*Z,.18*B])),ae(w,Sn(-.1*L.l*i))),c("lar"+P,N*.05*z+st[0]+x(.52*B)[0],.55*Y-d*.45+st[1]+.22*Z,x(.52*B)[1]+st[2],ae(pt>0?pu(w,it(pt*2.2)):$a,Sn(-.26*L.l*i-.2*z-.25*Z))),c("fot"+P,N*.03*z+st[0]+x(B)[0],Y+st[1]*1.05+.42*Z,x(B)[1]+st[2]+.1*Z,ae(Sn(-.35*pt),ae(Q,Sn(-.3*Z))))}n.F("rygg0",0,(.075*h+.03)*i,0),n.R("rygg0",-.1*h*i+.01*_(r*.8)*s,0,.05*y),n.F("rygg1",0,.09*vu(f,P=>ja(P-.05,7,15))*i,0),n.R("rygg1",0,0,.16*vu(f,P=>ja(P-.05,6,15))*i+.02*_(r*.7)*s),n.F("panna",0,.035*h*i+.1*i,0),n.R("panna",-t.titt.y*.1-.05*h*i-.34*i,0,0),hi(n,"jubla","res","huk"),hi(n,"vinka","stamp")},vinka(n,t,e){n.m.stamp=t*zt(_((e-.18)*8.2)),e>1.9&&(n.m.stamp=0)}},turquoise:{ligger:["bensten"],egentakt:1,steg:.64,max:8.6,gang(n,t){let{f:e,g:i,l:s,t:r,b:a}=n,o=n.m,l=Nn(n,.8),c=du(n),u=fi(n,"nacke"),f=[["V",0],["H",-Mt/3],["B",-2*Mt/3]];a.rx+=t.lutning;let h=Ai(n,0,.95)[1]*i;a.ry+=h;let d=H(e-q),m=H(e-5*q/3),v=H(e-q/3),g=(o.upp||0)*s,p=[.1*(m-d)*i+.02*_(r*.6)*s,(-.04+.045*H(3*e-q))*i-.05*g-.1*(o.huk||0)*s,(.05*(d+m)-.1*v)*i],x=ae(Sn(.05*(d-v)*i),Ti(-.06*(m-d)*i)),b=e-.9,y=-t.lutning*.8+(.17*H(b-q/3+q)-.05)*i+.03*_(r*1.1)*s-.35*(o.sving||0),S=Ai(n,.34,.36),E=$t(S[1])/.36,w=.15*(H(b-5*q/3)-H(b-q))*i+.04*_(r*.83)*s,A=ae(Sn(y+(S[0]-.3*E)*i),ae(Ti(w),wi(S[1]*i+t.titt.x*.25*s+.08*_(r*.5)*s)));c("huvud",...Xn(cr(n,"huvud",u,A),p),A),c("nacke",...p,x),hi(n,"jubla","upp","huk","sving"),hi(n,"vinka","vink"),n.R("mage",.35*y+.14*H(b-.7-q/3+q)*i,0,.7*w),n.R("dropp",.5*y+.22*H(b-1.4-q/3+q)*i,0,1*w+.05*_(r*.83-.8)*s);for(let[M,T]of f){let C=gn(e+T,l.s),P=Lt((e+T-q+l.s)/Mt),R=C.up*i;P!==o["n"+M]&&(o["n"+M]=P,n.ner());let U=xu(r,6.5,M==="V"?1:M==="H"?2:3),L=U<.07?_(U/.07*q)*s*(1-g):0,z=M==="V"?-1:M==="H"?1:0,X=M==="H"&&o.vink||0,N=M==="B"?0:g,B=.8*l.k*C.l*i;fu(n,["lar"+M,"ben"+M,"fot"+M],[z*(.1*R+.55*N)-_(h)*B+(X?.4*X+.22*_(o.vL*9)*X:0),.42*R+.1*L+.95*N+1.15*X,H(h)*B+(M==="B"?-.1:.08)*R+.25*X],-.4*B+.3*R*gu(C.l,1,-.4)+.1*L-.55*X,{R:x,c:u,t:p})}n.efter("bensten",.05,0)},vinka(n,t,e){n.m.vink=e>1.95?0:t,n.m.vL=e}},tigerseye:{fri:Array.from({length:13},(n,t)=>"skal"+t),gang(n,t){let{t:e,g:i,l:s,v:r,b:a,dt:o}=n,l=n.m,c=r>.12,u=it(iy(n,"hjul",c?1.05:-.04,c?7:3.6)),f=mu(n,u,.3,.46,.3),h=1.52,d=[0,1.05,0];l.th??(l.th=0),l.to??(l.to=0),l.to+=((c?r*f/h:0)-l.to)*(1-Kt(-(c?14:5)*o)),l.th+=l.to*o;let m=l.varvat||0,v=l.th;u<.002?l.th=l.bas=0:u>.999?l.bas=void 0:l.bas??(l.bas=Mt*Is(v/Mt)),a.px=0,a.py=1.05;let g=Lt(l.th/(Mt/5));g!==l.tn&&(l.tn=g,u>.5&&n.ner());let p=l.skal??(l.skal=Array.from({length:13},(A,M)=>{let T="skal"+M,C=Ve(n,T).mitt,P=[C.x,C.y-1.05,C.z],R=ii(P);return{n:T,d:P.map(U=>U/R),r:R,v:ze(P[1],P[0]),L:Fn(fi(n,T),d)}}).sort((A,M)=>A.v-M.v).map((A,M,T)=>{let C=q*-.7+M*Mt/13,P=M%2?.05:-.1,R=[H(C),_(C),P],U=qr(A.d,R.map(N=>N/ii(R)),1),L=n.c.B.stod[n.nr[A.n]],z=Oi(U,A.L.map(N=>N*1.22/A.r)),X=0;for(let N=0;N<L.length;N+=3){let B=Oi(U,[L[N],L[N+1],L[N+2]]);X=Wt(X,Ne(z[0]+B[0],z[1]+B[1]))}return{...A,u:C,z:P,r1:1.22+1.52-X}})),x=l.bas===void 0?v:(v-l.bas)*u;a.lz+=.04*_(v*.5)*u;let b=ae(Ti(a.lz),ae(Sn(a.rx-t.lutning),ae(wi(a.ry),Ti(a.rz)))),y=9;p.forEach((A,M)=>{let T=[H(A.u),_(A.u),A.z],C=ii(T),P=qr(A.d,T.map(z=>z/C),u),R=ae(ae(wi(m),Ti(-x)),P),U=1+(A.r1/A.r-1)*u+.035*_(e*1.1+M*1.9)*(1-u)+(l.ut||0)*(.35+.15*(M%3)),L=Oi(R,A.L.map(z=>z*U));u<.5&&(L[1]+=(Wt(L[1],-1.05-Ml(n,A.n,R)+.02)-L[1])*(1-it(u*2))),u>0&&(y=xe(y,Oi(b,L)[1]+Ml(n,A.n,ae(b,R)))),n.F(A.n,...Fn(L,A.L)),n.R(A.n,...ni(R))}),u>0&&(a.y+=Wt(0,.06*u-1.05-y));let S=-(t.hall??0),E=ze(_(S),H(S));l.oga=u>.999||u<.001||l.oga===void 0?E:l.oga+ze(_(S-l.oga),H(S-l.oga));let w=t.hall===void 0||u<.001?$a:ae(Us(b),ae(Ti(a.lz*(1-u)),ae(Sn((a.rx-t.lutning)*(1-u)),ae(wi(l.oga*u+a.ry*(1-u)),ae(Sn(-.72*u),Ti(.12*_(v)*u+a.rz*(1-u)))))));n.E("huvud",...ni(ae(w,ae(wi(.05*_(e*.7)*s+t.titt.x*.25*s),Ti(.04*_(e*.55)*s+(l.vagg||0)))))),hi(n,"vinka","vagg"),hi(n,"jubla","ut","varvat")},vinka(n,t,e){n.m.vagg=e>1.95?0:.42*_(e*6.5)*t,(n.m.skal||[]).forEach((i,s)=>{let r=.24*t*zt(_(e*8-s*.55));n.F(i.n,i.d[0]*r,zt(i.d[1])*r,i.d[2]*r)})}},agate:Xa({losa:["bit"],nolla:1,egentakt:1,storlek:.8,gang(n,t){let{v:e,g:i,l:s,t:r,dt:a,b:o}=n,l=n.m,c=e>.2,u=.37,f=.6,h=.46,d=it(n.mot("rad",c?1.04:-.03,c?7:4.5));o.rx+=t.lutning,o.pz=0,o.py=0;let m=l.s??(l.s=[1,2,3,4,5].map(S=>{let E="skiva"+S,w=Ve(n,E),A=w.mitt;return{n:E,i:S,hem:[A.x,A.y,A.z],h:(w.hi[1]-w.lo[1])/2,p:[A.x,w.lo[1],A.z],y:w.lo[1],a:0,lage:"hem",t:0,fran:null,till:null,ty:0}})),v=(S,E,w,A,M)=>{S.lage="fly",S.t=0,S.T=w,S.fran=[...S.p],S.till=E,S.a0=S.a,S.a1=A,S.hojd=M};if(c){if(m.forEach(S=>{S.lage==="hem"&&(S.lage="sta")}),l.nasta=(l.nasta??0)-e*a,l.nasta<=0){let S=null;for(let E of m)E.lage==="sta"&&(!S||E.p[2]<S.p[2])&&(S=E);S?(l.nr=(l.nr||0)+1,v(S,[.1*(l.nr%2?1:-1),0,h],u,S.a+q,1.3),l.nasta=Wt(f,e*u/4)):l.nasta=0}l.stopp=0}else l.nasta=0,l.stopp=(l.stopp||0)+a,m.forEach((S,E)=>{if(S.lage==="sta"&&l.stopp>.05*E){let w=Is(S.a/q)%2?q:0;v(S,[S.hem[0],S.y,S.hem[2]],.42,S.a+w,w?1.25:.35),S.slut=1}});m.forEach(S=>{if(S.lage==="sta")S.p[2]-=e*a,S.ty=ja(r-(S.lt??-9),9,26);else if(S.lage==="fly"){S.t+=a/S.T;let E=xe(1,S.t),w=(E<.14?E*E/.28:E-.07)/.93;!S.slut&&c&&(S.fran[2]-=e*a*(1-E));for(let A=0;A<3;A++)S.p[A]=S.fran[A]+(S.till[A]-S.fran[A])*w;S.p[1]+=S.hojd*4*w*(1-w),S.a=S.a0+(S.a1-S.a0)*it(E),S.ty=0,E>=1&&(S.lage=S.slut?"hem":"sta",S.slut&&(S.a=0),S.slut=0,S.lt=r,i>.3&&(l.lt=r,n.ner()))}else S.ty=0});let g=Ai(n,.34,.85),p=g[1]*d,x=g[0]*d+.1*d*kt(-H(t.hall??1.57)),b=lr(r-(l.lt??-9),6,17),y=$t(_(n.f));m.forEach(S=>{let E=ae(ae(wi(p),Sn(x+S.a+.1*S.ty)),pu(qr(Md(n,S.n),[0,0,1]),d)),w=Xn(S.p,Oi(E,Fn(fi(n,S.n),S.hem)));w[1]=S.p[1]-Ml(n,S.n,E),n.F(S.n,...Fn(w,fi(n,S.n))),n.R(S.n,...ni(E)),S.lage==="hem"&&(n.F(S.n,0,S.i===5?.05*_(r*1.1):0,0),n.R(S.n,.018*_(r*.9-S.i*.7),.03*_(r*.6-S.i*.5),.012*_(r*.7-S.i)))}),n.F("huvud",.7*d,(.04+.12*y-.02*b)*d,.44*d),n.R("huvud",...ni(ae(ae(wi(p*1.35),Sn((g[0]*1.5-.42*$t(_(t.hall??0))+.05*b)*d)),pu(qr(Md(n,"huvud"),[0,0,1]),.5*d)))),n.R("huvud",0,0,.05*_(n.f)*d),Ft(n,"huvud",1),n.efter("bit",.12,.05)},vinka(n,t,e){[1,2,3,4,5].forEach(i=>{n.F("skiva"+i,.1*i*t*_(e*7),.1*t*zt(_(e*7-i*.6)),0),n.R("skiva"+i,0,0,-.1*i*t*_(e*7))}),n.R("huvud",0,0,.14*_(e*7+.6)*t)}},1),onyx:{losa:["bit"],fri:["vit0","svart1","vit1"],gang(n,t){let{t:e,g:i,l:s,v:r,b:a}=n,o=n.m,l=r>.12,c=it(n.mot("hjul",l?1.04:-.03,6)),u=Sl(n,"b",["huvud","axelV","benV","axelH","benH"],0,1),f=mu(n,c,.26,.5,.3),h=o.hem??(o.hem=[u.narmast(0,u.stadigt)]),d=Sd(n,u,r*f,l,h,70,13),m=u.varvet,v=b=>b-.4*m/Mt*_(Mt*(b-h[0])/m),g=d+(v(d)-d)*c,p=u.vinkel(g)-u.vinkel(h[0]);a.px=0,a.py=1,a.rz-=p,a.z+=(g-d)*f*c,o.ligg=l?0:(o.ligg||0)+n.dt,l||(t.hopp+=.42*it(o.ligg/.17)*xe(1,$t(d-u.narmast(d,h))/1.2)*c);let x=Lt((g-h[0])/m*4+.5);x!==o.nn&&(o.nn=x,c>.5&&n.ner()),["vit0","svart1","vit1"].forEach((b,y)=>{let S=u.vinkel(g)-u.vinkel(g-.17*(y+1)*f*xe(1,i*1.2)),E=o.inre?.[y]||0;n.K(b,.01,.92,S*c+E),n.F(b,0,.006*_(e*1.3-y*.8)*s,.12*(y+1)*c+.022*_(e*.9-y*.9)*s)}),a.rz+=.012*_(e*.7)*s,Ft(n,"huvud",0),n.efter("bit",.1,.04)},vinka(n,t,e){let i=n.b,s=.16*_(e*6)*t*n.l,r=s>0?-1.4:1.4;i.rz+=s,i.x+=r*(1-H(s))-_(s),["vit0","svart1","vit1"].forEach((a,o)=>n.F(a,0,0,.26*t*zt(_(e*6-.6*(o+1)))))}},silver:Xa({egentakt:1,nolla:1,gang(n,t){let{g:e,l:i,t:s,v:r,b:a,dt:o}=n,l=n.m,c=Ed(n,"u",.52+.02*xe(5,r),.42),u=c.u,f=du(n),h=.52+.02*xe(5,r),d=u<.42?0:(u-.42)/.58,m=(l.jub||0)*i;hi(n,"jubla","jub","huk"),hi(n,"vinka","vink"),c.ny&&n.ner();let v=u>=.42&&(l.fu??0)<.42;l.fu=u,v&&(l.lt=s,n.ner());let g=(u<.42?-1:H(q*d))*e;l.kv??(l.kv=0),l.k??(l.k=0);for(let Y=o;Y>1e-5;Y-=.01){let Q=xe(Y,.01);l.kv+=(-(l.k+.34*g)*90-l.kv*9)*Q,l.k+=l.kv*Q}let p=l.k,x=Ai(n,0,.72)[1]*e,b=Y=>[-_(x)*Y,H(x)*Y],y=Y=>Ri(H(x),0,_(x),Y),S=b(c.z)[0],E=b(c.z)[1],w=.16*c.h*e-.03*(l.huk||0),A=(.1+.2*_(q*d)*(u>=.42?1:0))*e;a.rx+=t.lutning,a.ry+=x;let M=ae(y(A-t.lutning*.55),Ti(.02*_(s*.6)*i)),T=[0,.1,0],C=9;for(let Y of["stam","rot0","rot1","rot2","rot3","rot4","rot5"])C=xe(C,cr(n,Y,T,M)[1]+fi(n,Y)[1]+Ml(n,Y,M));w+=Wt(0,-.085-C);let P=Xn(cr(n,"stam",T,M),[S,w,E]);f("stam",...P,M),f("berg0",S,w*.9,E,y(.5*A));let R=Ai(n,.52,.42),U=$t(_(t.hall??0)),L=ae(wi(R[1]*e+t.titt.x*.15),ae(Sn((A*.5+.2*p)*(1-.6*U)-t.lutning*.8*i+(R[0]-.3*U)*e),Ti(.025*_(s*.6-.5)*i))),z=fi(n,"huvud"),X=Xn(cr(n,"huvud",T,M),[S,w,E]);f("huvud",...X,L);for(let Y=0;Y<6;Y++){let Q=Ve(n,"rot"+Y).mitt,lt=Ne(Q.x,Q.z)||1,pt=c.luft>=0?_(q*c.luft)*e:0;hu(n,"rot"+Y,Q.z/lt,0,-Q.x/lt,.42*pt-.05*lr(s-(l.lr??-9),8,20)),pt>0&&n.R("rot"+Y,.3*pt,0,0)}c.ny&&(l.lr=s);let N=r*h,B=.58*N/2;for(let[Y,Q,lt]of be){let pt=u<.42?u/.42:-1,Z=.42,st=pt<0?Z+B*(1-2*d):Z-B+2*B*it(pt),tt=pt<0?0:.95*_(q*pt)*(1-.25*pt),at=-lt*(.36*(pt<0?1-.4*d:.6+.4*pt)),xt=Y==="V"&&l.vink||0,Et=.03*_(s*.9+Q)*i,Pt=e*(1-xt),he=[at*Pt+b(st)[0]*Pt+lt*Et+lt*(.25*m)-.3*xt+.28*xt*_((l.vL||0)*8.5),tt*Pt+1.75*xt+1.95*m+.04*zt(_(s*.7+Q))*i,b(st)[1]*Pt+.15*xt+.1*m];fu(n,["arm"+Y,"hand"+Y],he,0,{R:L,c:z,t:X},1+(.16*_(q*kt(pt<0?0:pt))+.1)*e+.12*m)}for(let Y=0;Y<6;Y++){let Q="gren"+Y,lt=Math.sign(Ve(n,Q).mitt.x-.02)||1,pt=.05*_(s*1.1+Y*1.3)*i;n.R(Q,p*(.8+.12*Y)+.6*pt,0,lt*(.1*lr(s-(l.lt??-9),5,14)*e+.35*m*-.4)+.5*pt),n.S(Q,1+.1*m+.03*_(s*.8+Y)*i)}n.E("huvud",-t.titt.y*.12,t.titt.x*.2,0)},vinka(n,t,e){n.m.vink=e>1.95?0:t,n.m.vL=e}}),garnet:Xa({ligger:["liten"],egentakt:1,nolla:1,gang(n,t){let{g:e,l:i,t:s,v:r,b:a,dt:o}=n,l=n.m,c=r>.12,u={V:Sl(n,"V",["halvV"],0,1.07,"x"),H:Sl(n,"H",["halvH"],0,1.07,"x")},f={V:u.V.varvet/4,H:u.H.varvet/4},h=l.sidor??(l.sidor={V:0,H:0});if(a.rx+=t.lutning,a.pz=0,a.py=0,c){for(let g of"VH")h[g]+=r*o/f[g];let v=h.H-h.V;h.H+=(Is(v-.5)+.5-v)*(1-Kt(-3.5*o))}else for(let v of"VH"){let g=Lt(h[v]),p=h[v]-g<.56?g:g+1;h[v]+=(p-h[v])*(1-Kt(-9*o)),$t(p-h[v])<.001&&(h[v]=p)}for(let[v,g,p]of be){let x=u[v],b=f[v],y=h[v],S=Lt(y),E=y-S,w=E<.34?0:it((E-.34)/.66)*.75+(E-.34)/.66*.25,A=L=>x.vinkel(L*b)-L*q/2,M=x.vinkel((S+w)*b)-A(S)*(1-w)-A(S+1)*w,T=(S+w-y)*b,C=x.hojd(M)-1.07;S!==l["n"+v]&&(l["n"+v]=S,n.ner(),l["lt"+v]=s);let P=lr(s-(l["lt"+v]??-9),10,30)*e,R=l.isar||0,U=l.snurr||0;n.F("halv"+v,p*(.05*e+.012*_(s*1.1)*i+R),C-.015*zt(P)+(l.lyft||0),T),n.R("halv"+v,M+U*p,0,0)}let d=Ai(n,.45,1.4),m=$t(d[1])/1.4;n.F("huvud",0,(.1+.24*m)*e+.03*_(s*1.3)+(l.karna||0),(.22+.74*m)*e),n.R("huvud",...ni(ae(wi(d[1]*e),Sn((d[0]-.55*m)*e)))),t.lage!=="jubla"&&t.lage!=="vinka"&&(l.isar=l.karna=l.snurr=l.lyft=0),Ft(n,"huvud",.8),n.E("korn",0,0,.1*_(s*.6)),n.efter("liten",.05,0)},vinka(n,t,e){n.m.isar=e>1.95?0:.3*t*zt(_(e*7)),n.m.karna=e>1.95?0:.16*t}},1),malachite:Xa({nolla:1,gang(n,t){let{g:e,l:i,t:s,v:r,b:a,dt:o}=n,l=n.m,c=r>.12||(l.flod||0)>0,u=it(n.mot("rinn",c?1.05:-.05,c?6:4)),f=[[1.08,0],[0,0],[-1.05,0],[-1.12,.62],[-.72,1.18],[-.05,1.52],[.62,1.12],[1.08,.55]],h=f.length;a.rx+=t.lutning*.7,a.pz=0,a.py=0;let d=l.vag??(l.vag=(()=>{let y=[],E=(A,M)=>f[(A+h)%h][M];for(let A=0;A<=160;A++){let M=A/160*h,T=Lt(M)%h,C=M-Lt(M);y.push([0,1].map(P=>{let R=E(T-1,P),U=E(T,P),L=E(T+1,P),z=E(T+2,P);return .5*(2*U+(L-R)*C+(2*R-5*U+4*L-z)*C*C+(3*U-R-3*L+z)*C*C*C)}))}let w=[0];for(let A=1;A<=160;A++)w.push(w[A-1]+Ne(y[A][0]-y[A-1][0],y[A][1]-y[A-1][1]));return{P:y,s:w,L:w[160],M:160}})()),m=y=>{let S=(y-Lt(y))*d.L,E=0,w=d.M;for(;w-E>1;){let M=E+w>>1;d.s[M]<=S?E=M:w=M}let A=(S-d.s[E])/(d.s[w]-d.s[E]||1);return[d.P[E][0]+(d.P[w][0]-d.P[E][0])*A,Wt(0,d.P[E][1]+(d.P[w][1]-d.P[E][1])*A)]};l.w=(l.w||0)+o*((c?r:0)+(l.flod||0))/d.L,u<.002&&(l.w=0);let v=[[0,-1,.6],[1,1,.7],[2,-1,.8],[3,1,.87],[4,1,.53],[5,-1,.18],[6,-1,.99],[7,1,.04],[8,1,.2],[9,1,.37],[12,-1,.42],[13,-1,.3]],g=[[10,-1,.52],[11,1,.62],[14,-1,.1],[15,1,.96],[16,-1,.9],[17,1,.45],[18,-1,.68],[19,1,.12]],p=Lt(l.w*12);p!==l.n6&&(l.n6=p,u>.5&&p%2&&n.ner()),[...v,...g].forEach(([y,S,E],w)=>{let A="klot"+y,M=Ve(n,A),T=(M.hi[1]-M.lo[1])/2,C=M.mitt,P=w>=v.length,[R,U]=m(E+l.w),L=kt(U/1.5),z=P?S*(1.16-.45*L):S*(.3+T*1+.04-.26*it((L-.55)/.45)-.03),X=E+l.w-Lt(E+l.w),N=[z,U+T+.05*P,R*(P?.92:1)],B=Mt*2*it((X-.34)/.62),Y=it(u*1.6),Q=(l.rullat??(l.rullat={}))[y]??0,lt=Q+ze(_(B-Q),H(B-Q)),pt=.012*_(s*1+y*1.7)*i*(M.lo[1]>.08?1:0);n.F(A,(N[0]-C.x)*u,(N[1]-C.y)*u+pt+.3*_(q*u)*(y%3)*.3*(1-u),(N[2]-C.z)*u),l.rullat[y]=Y>.999?ze(_(B),H(B)):u<.002?0:lt,n.M(A,lt*Y,0,0)});let x=Ai(n,.55,1.05),b=$t(x[1])/1.05;n.F("huvud",.06*u,(.02+.1*b+.05*_(l.w*Mt*3))*u,(.62+.62*b)*u),n.R("huvud",...ni(ae(wi(x[1]*u),Sn((x[0]-.35*b)*u)))),Ft(n),hi(n,"jubla","flod")},vinka(n,t,e){[9,18,0,1,10,11,17].forEach((i,s)=>n.F("klot"+i,0,(.34-.03*s)*t*zt(_(e*8-s*.7)),0))}},1),topaz:{losa:["liten"],gang(n,t){let{g:e,l:i,t:s,v:r,b:a,dt:o}=n,l=n.m,c=n.mot("far",r>.12?1:0,r>.12?5:1.1),u=2+24*c;l.s=(l.s||0)+o*u,l.p=(l.p||0)+o*(2.2+5.4*c);let f=Ai(n,.1,1.15);t.lage!=="jubla"&&t.lage!=="vinka"&&(l.vid=l.gnist=0),a.rx+=t.lutning*(1-e),a.px=0,a.py=.02,a.pz=0;let h=c*(1-e)*2.4,d=.035*i+.12*e+.1*h+(l.vid||0),m=.16*e;a.rx+=.14*(1-1.9*zt(H(t.hall??1.57)))*e+d*H(l.p),a.rz+=d*_(l.p)-.26*_(t.hall??0)*e,a.x+=m*_(l.p+.8),a.z+=m*H(l.p+.8),n.R("topp",0,l.s,0),n.R("spets",0,-l.s*1.25,0),n.F("topp",0,.05*c+.012*_(s*1.4),0),n.F("spets",0,0,0),n.F("huvud",0,.02*c,0),n.R("huvud",0,.1*_(l.p*.5)*c+f[1]*e,0),Ft(n,"huvud",1);let v=Lt(l.p/q);v!==l.np&&(l.np=v,c>.5&&n.ner()),Mn(n,"liten").forEach((g,p)=>{l.b=p?l.b:(l.b||0)+o*(.25+3.2*c),n.Y(g,l.b*(p%2?1:.82)),n.F(g,0,.08*_(s*1.3+p*2)*e,0)})},egentakt:1,vinka(n,t,e){n.m.vid=e>1.95?0:.2*t,n.b.rx+=.16*t*zt(_(e*6)),n.m.s+=n.dt*14*t}}};for(let n in Ya)Ya[n]=ry(Ya[n]);var Ad={petrified:{slut:2.35,gor(n,t,e,i,s){let r=t.m,a=i.kast(.42,.98,e);r.res=i.mj((e-.18)/.2)*(1-i.mj((e-.98)/.12))*(1-.4*a),r.hang=a,r.trum=i.mj((e-1.02)/.1)*(1-i.mj((e-1.8)/.18)),n.hopp+=.62*a,i.land(.98,1.2),r.gung=.07*_(e*16)*r.trum,t.R("grenV",0,0,-.3*a),t.R("grenH",0,0,.42*a),r.trum>.5&&i.nar(1.05+.055*Lt((e-1.05)/.055))&&(n.tramp=(n.tramp||0)+1),s.eld*=.6+.4*Wt(a,r.trum)}},quartz:{slut:2.1,gor(n,t,e,i,s){let r=t.m,a=i.kast(.26,.98,e),o=i.kast(1.08,1.5,e);r.extra=Mt*i.mj((e-.24)/.74),e>.98&&(r.extra=0),r.brist=.95*i.knyck(.4,.58,.94,e)+.6*i.knyck(1.14,1.28,1.48,e),n.hopp+=.78*a+.3*o,i.land(.98,1),i.land(1.5,.7),s.eld*=.55+.45*Wt(a,o)}},desertrose:{slut:2.25,gor(n,t,e,i,s){let r=t.m,a=i.kast(.3,1.05,e);r.knopp=i.mj(e/.24)*(1-i.mj((e-.42)/.22))-.4*i.mj((e-.46)/.24)*(1-i.mj((e-1.45)/.55)),n.hopp+=.74*a-.1*i.samla,i.land(1.05,1),i.nar(1.05)&&(r.lt=n.t),r.hjul=i.mj((e-.26)/.92)%1,s.eld*=.6+.4*a}},tungsten:{slut:2.4,gor(n,t,e,i,s){let r=t.m,a=(o,l)=>{i.nar(o)&&(r.lt=n.t,r.ned={n:(r.ned?.n||0)+1,fot:["fotFV","fotFH"],kraft:l},n.studs(-3.4*l*.6),n.tramp=(n.tramp||0)+1)};r.res=.92*i.mj((e-.14)/.34)*(1-it((e-.72)/.11)*1)+.42*i.mj((e-1.12)/.2)*(1-i.mj((e-1.42)/.09)),r.huk=.9*i.samla+1.3*i.knyck(.82,.9,1.1,e)+.8*i.knyck(1.5,1.57,1.8,e),a(.83,2),a(1.51,1.2),s.eld*=.7+.3*i.knyck(.8,.86,1.2,e)}},turquoise:{slut:2.2,gor(n,t,e,i,s){let r=t.m,a=i.kast(.28,.98,e),o=i.kast(1.1,1.46,e);r.huk=i.samla+.8*i.knyck(.98,1.05,1.18,e),r.upp=i.mj((e-.26)/.18)*(1-i.mj((e-.8)/.18))+.35*o,r.sving=a*.8,n.hopp+=.62*a+.24*o,i.land(.98,1),i.land(1.46,.7),s.tur={vrid:Mt*i.mj((e-.26)/.72),rull:0,f:0,y:0},s.eld*=.6+.4*Wt(a,o)}},tigerseye:{slut:2.3,gor(n,t,e,i,s){let r=t.m,a=i.kast(.26,.9,e),o=i.kast(1.16,1.56,e),l=i.mj((e-.24)/.3)*(1-i.mj((e-1.3)/.26));r.ut=l,r.varvat=e<1.6?2*Mt*i.mj((e-.24)/1.34):0,n.hopp+=.5*a+.3*o+.12*l,i.land(.9,.8),i.land(1.56,1),t.E("huvud",0,0,.2*_(e*9)*l),s.eld*=.6+.4*l}},agate:{slut:2.3,gor(n,t,e,i,s){[5,4,3,2,1].forEach((a,o)=>{let l="skiva"+a,c=.22+.15*o,u=i.mj((e-c)/.62),f=i.kast(c,c+.64,e),h=i.kast(c+.7,c+.98,e);t.F(l,0,1.15*f+.22*h,0),t.M(l,Mt*u,0,0),i.nar(c+.64)&&(n.studs(-1.2),n.tramp=(n.tramp||0)+1)});let r=i.kast(.92,1.46,e)*1+.4*i.kast(1.5,1.84,e);t.F("huvud",0,.62*r,.16*r),t.R("huvud",-.22*r,0,.2*_(e*9)*r),i.nar(1.46)&&n.studs(-1.6),s.eld*=.7+.3*r}},onyx:{slut:2.15,gor(n,t,e,i,s){let r=l=>Mt*i.mj((e-.26-l)/.74),a=i.kast(.26,1.02,e),o=t.b;o.px=0,o.py=1,o.rz-=r(0)%Mt,["vit0","svart1","vit1"].forEach((l,c)=>{t.K(l,.01,.92,r(0)-r(.024*(c+1))),t.F(l,0,0,.16*(c+1)*i.knyck(.24,.4,1.4,e))}),n.hopp+=.8*a+.24*i.kast(1.12,1.48,e),i.land(1.02,1.1),i.land(1.48,.7),s.eld*=.6+.4*a}},silver:{slut:2.25,gor(n,t,e,i,s){let r=t.m,a=i.kast(.3,.84,e),o=i.kast(.98,1.4,e);r.huk=i.samla*2+1.2*i.knyck(.84,.9,1.02,e),r.jub=i.mj((e-.22)/.2)*i.av*(.78+.22*Wt(a,o)),n.hopp+=.44*a+.28*o,i.land(.84,1),i.land(1.4,.8),t.b.rz+=.05*_(e*10)*r.jub,s.eld*=.6+.4*Wt(a,o)}},garnet:{slut:2.2,gor(n,t,e,i,s){let r=t.m,a=i.mj((e-.2)/.26)*(1-i.mj((e-1.16)/.16));r.isar=.42*a-.05*i.knyck(1.3,1.34,1.5,e),r.snurr=e<1.32?2*Mt*i.mj((e-.24)/1):0,r.lyft=.34*a,r.karna=.42*a+.12*i.kast(1.4,1.75,e),i.nar(1.32)&&(n.studs(-3.4),n.tramp=(n.tramp||0)+1),s.eld*=.6+.4*a}},malachite:{slut:2.4,gor(n,t,e,i,s){let r=t.m,a=i.mj((e-.12)/.3)*(1-i.mj((e-1.35)/.35));r.flod=a>.02?9.5*a:0,n.hopp+=.16*i.kast(.3,.8,e)+.16*i.kast(.8,1.3,e),Mn(t,"klot").forEach((o,l)=>t.F(o,0,.42*zt(_(e*11+l*2.1))*a,0)),s.eld*=.7+.3*a}},topaz:{slut:2.3,gor(n,t,e,i,s,r){let a=t.m,o=i.mj((e-.1)/.2)*(1-i.mj((e-1.45)/.6)),l=i.kast(.28,1,e);a.s+=r*34*o,a.p+=r*5*o,a.vid=.16*i.mj((e-1)/.15)*(1-i.mj((e-1.6)/.55)),n.hopp+=1*l-0,t.F("topp",0,.2*l,0),t.F("spets",0,-.16*l,0),n.hopp+=.16*l,i.land(1,1),a.gnist=e>.98&&e<1.5?1:0,s.eld*=.6+.4*l}}};var Je=(n,t)=>{let e=1;for(;e<t.length-1&&n>t[e][0];)e++;let i=t[e-1],s=t[e];return i[1]+(s[1]-i[1])*it((n-i[0])/(s[0]-i[0]))},El=(n,t,e=.07)=>n<-e?0:n<0?it(1+n/e):Kt(-n*t),Ka=(n,t,e)=>lr(n,t,e)*it(n/.05),Cd=(n,t,e)=>{var c;let i=(c=n.m).eu??(c.eu={}),s=i[t];if(!s)return i[t]=[e.x,e.y,e.z];let r=(u,f)=>u-Mt*Is((u-f)/Mt),a=[r(e.x,s[0]),r(e.y,s[1]),r(e.z,s[2])],o=[r(e.x+q,s[0]),r(q-e.y,s[1]),r(e.z+q,s[2])],l=u=>$t(u[0]-s[0])+$t(u[1]-s[1])+$t(u[2]-s[2]);return i[t]=l(a)<=l(o)?a:o},di=n=>n.hall===void 0?0:zt(H(n.hall)),bu=(n,t,e)=>{var i,s;return(i=n.m)[s="u_"+t]??(i[s]=(()=>{let r=Ve(n,t).mitt,a=r.x-e[0],o=r.y-e[1],l=r.z-e[2],c=Ne(a,o,l)||1;return[a/c,o/c,l/c]})())},Ds=(n,t)=>{n.m.ogat||(n.m.ogat=1,n.c.ogon[0].position.z+=t)},oy=(n,t,e,i)=>{let s=Ne(n,t,e)||1;n/=s,t/=s,e/=s;let r=_(i),a=H(i),o=1-a;return[ze(n*r-t*e*o,e*e*o+a),Math.asin(kt(n*e*o+t*r,-1,1)),ze(e*r-n*t*o,n*n*o+a)]},Pd=(n,t,e,i=0,s=0,r=0,a=0,o=0)=>{let l="spoke"+t,c=Ve(n,l).mitt,u=n.c.B.led[n.nr[l]],f=c.x-u.x,h=c.y-u.y,d=c.z-u.z,m=oy(-d,0,f,Math.acos(kt(h/Ne(f,h,d),-1,1))*e);n.F(l,(.58-u.x)*e+i,s+.1*(t+1)*e,(.4-u.z)*e+r),n.R(l,m[0],m[1]+o,m[2]+a)},ta=n=>{let t=n.q,e=t.m;return e.auT!==t.t&&(e.auT=t.t,e.au=(e.au??0)+((n.lage==="aura"&&n.puls||0)-(e.au??0))*(1-Kt(-16*t.dt))),e.au},Mu=["rand0","rand1","rand2","rand3","rand4","rand5","huvud","rand7","rand8","rand9"],Fd=(n,t,e)=>{let i=1-.64*kt(t,-.7,1),s=n.c.B.led;n.S("pelare",i),n.S("huvud",1/i),n.F("pelare",0,-.5*zt(t),0);for(let r=0;r<6;r++){let a="krans"+r,o=s[n.nr[a]],l=Ne(o.x,o.z),c=e(r),u=1.25*(1-c);n.R(a,u*o.z/l,0,-u*o.x/l),n.S(a,Wt(.004,.02+.98*c)),n.F(a,0,-.16*zt(1-c),0)}},ur={C:[0,1.42,0],tur:{"-1":["sida0","sida2","sida6","sida4"],1:["sida1","sida3","sida7","sida5"]},glant:{"-1":[.51,.279,0,0],1:[.335,.438,0,0]}},ea=q/2,Bn=new Ct,wl=new Ct,Rd=new Ct,ly=new D,Hi=new D,Su=new Wn,Za=n=>wl.makeRotationX(n),Eu=(n,t,e,i,s,r,a)=>(wl.makeTranslation(i,s,r).multiply(Rd.makeRotationAxis(ly.set(n,t,e).normalize(),a)),wl.multiply(Rd.makeTranslation(-i,-s,-r))),Ja=(n,t,e)=>n>1||!e?wl.identity():Eu(n?1:-1,t,0,t*1.2,0,0,e),Id=(n,t,e,i,s,{dorr:r=0,ut:a=0,varvet:o=0,glant:l=1}={},c="")=>{let u=((e+i)%4+4)%4,f=(u+1)%4,h=ur.glant[t],d=ur.tur[t][e],m=n.c.B.led[n.nr[d]],v=m.x-ur.C[0],g=m.y-ur.C[1],p=m.z-ur.C[2];if(Bn.identity(),r&&(Bn.multiply(Za(ea*(s-.5))),Bn.multiply(Eu(0,1,0,t*1.2,0,0,t*r)),Bn.multiply(Za(-ea*(s-.5)))),Bn.multiply(Za(ea*(s-1))),Bn.multiply(Ja(f,t,h[f]*it((s-.55)/.45)*l)),Bn.multiply(Za(ea)),Bn.multiply(Ja(u,t,h[u]*(1-it(s/.45))*l)),Bn.multiply(Za(ea*i)),Bn.multiply(Ja(e,t,-h[e])),o){let b=e===0||e===3?1:-1,y=e<2?1:-1;Bn.multiply(Ja(e,t,h[e])),Bn.multiply(Eu(t,b,y,0,0,0,o)),Bn.multiply(Ja(e,t,-h[e]))}Hi.set(v,g,p).applyMatrix4(Bn);let x=Hi.length()||1;Hi.multiplyScalar(1+a/x),n.F(d,Hi.x-v,Hi.y-g,Hi.z-p),n.R(d,...Cd(n,d+c,Su.setFromRotationMatrix(Bn)))},_u=new Ct,kd=new Ct,wu=(n,t,e,i,s=0,r=0,a=0,o=0,l=1,c=0,u="")=>{let f=n.nr[t];if(f===void 0)return;let h=n.c.B.led[f];_u.makeRotationZ(-r).multiply(kd.makeRotationX(s)).multiply(kd.makeRotationY(e)),Hi.set(h.x*l,h.y-i,h.z*l).applyMatrix4(_u),Su.setFromRotationMatrix(_u),n.F(t,Hi.x+a-h.x,Hi.y+i+c-h.y,Hi.z+o-h.z),n.R(t,...Cd(n,t+u,Su))},Ud={bloodstone:{svav:1,losa:["bit"],egentakt:1,gang(n,t){let e=n.m,{g:i,t:s}=n;Ds(n,.13),e.h=(e.h??.4)+n.dt/(1.3-.66*i),e.h>=1&&(e.h%=1,e.n=-1),e.n===-1&&e.h>.06&&(e.n=0,e.slagit=(e.slagit||0)+1,n.ner());let r=e.h,a=[0,1.42,0],o=Je(r,[[0,1],[.1,-.34],[.2,.4],[.3,-.2],[1,1]]),l=.05+.095*i,c=n.b,u=di(t);e.glod=Wt(r>.05?Kt(-(r-.05)*9):0,r>.25?.75*Kt(-(r-.25)*6):0)*(.65+.35*i),c.z+=Je(r,[[0,-.3],[.13,.16],[.22,.1],[.34,.28],[1,-.3]])*i,c.y+=.1+.045*_(s*1.1)+Je(r,[[0,-.02],[.13,.11],[.23,.07],[.35,.15],[1,-.02]])*i,c.rx+=-.3*u+Je(r,[[0,-.05],[.12,.17],[.22,.09],[.32,.16],[1,-.05]])*i,c.rz+=.035*_(s*.8)+.05*_(s*2.3)*i;for(let f=0;f<9;f++){let h="skar"+f,d=bu(n,h,a),m=l*o;n.F(h,d[0]*m,d[1]*m*.9,d[2]*m),n.M(h,-.3*d[1]*d[2]*o*(.3+i),0,.12*d[0]*o*(.3+i))}for(let[f,h]of[["skar0",-1],["skar1",1]])n.F(f,-.035*h,.05*u,-.04*u);n.S("huvud",1+.045*o),Ft(n,"huvud",.7),n.efter("bit",.12,.05);for(let f=0;f<6;f++){let h=bu(n,"bit"+f,a);n.F("bit"+f,h[0]*.1*o,h[1]*.08*o,0)}},vinka(n,t,e){n.F("skar2",.26*t,.12*t+.05*_(e*9)*t,.1*t),n.M("skar2",0,.2*t,(-.5+.34*_(e*9))*t),n.b.rz+=.06*t}},platinum:{svav:1,hel:.08,armlos:1,losa:["stank"],gang(n,t){let e=n.m,{g:i,t:s,l:r}=n,a=n.b,o=e.w=(e.w??0)+n.dt*(.95+3.05*i),l=h=>.62*_(h),c=h=>.46*_(h)*_(h),u=_(o),f=H(o);Ds(n,.05),a.x+=l(o)*i+.05*u*r,a.y+=.16+c(o)*i+.045*_(s*1.25)*r,a.rz+=.46*u*i+.05*u*r,a.ry+=.27*f*i+.05*f*r,a.rx+=(.1-.16*$t(u))*i-.16*di(t),Ft(n,"huvud",.5),["svans0","svans1","svans2","svans3"].forEach((h,d)=>{let m=o-.55-.5*d;n.R(h,(-.15-.05*d)*i,.1*H(m)*i,(.12+.05*d)*-_(m)*i+(.025+.018*d)*_(s*1.15-d*.7)*r)});for(let h=0;h<8;h++){let d="stank"+h,m=Ve(n,d).mitt,v=.34+.21*(h*3%8),g=o-v*.62;n.F(d,(l(g)-l(o)-m.x*.72)*i,(c(g)-c(o)+(1-m.y)*.55)*i+.05*_(s*.9+h*1.7)*r,(-.45-v)*i+.04*_(s*.7+h)*r),n.S(d,1-.3*i*(v/2))}},vinka(n,t,e){n.R("svans1",0,0,.2*t),n.R("svans2",.1*t,0,(.1+.3*_(e*8))*t),n.R("svans3",0,0,.45*_(e*8-.8)*t),n.b.rz-=.06*t}},aquamarine:{nolla:1,hel:.4,armlos:1,egentakt:1,gang(n,t){let e=n.m,{g:i,t:s}=n,r=2.7-1.86*i,a=.38-.06*i,o=[0,.055,.025,.08],l=.06,c=3*l+.08+a;Ds(n,.05),e.u=(e.u??0)+n.dt/r,e.u>=1&&(e.u%=1,e.tog=0);let u=e.u*r,f=0;for(let p=0;p<4;p++)for(let x=0;x<4;x++){let b="fall"+p+x,y=l*(3-p)+o[x],S=(u-y)/a,E=[.62,.66,.5,.3][p],w=[.34,.55,.6,.48][p];if(!(S<=0)){if(S>=1){n.F(b,0,.045*Ka(u-y-a,15,42),0);continue}if(f+=1/16,S<.5){let A=S*2;n.F(b,0,-E*A*A,.1*A),n.S(b,Wt(.004,1-xe(1,A/.9)**6))}else{let A=(S-.5)*2;n.F(b,0,w*(1-A**1.5),.1*(1-A)),n.S(b,Wt(.004,it((A-.08)/.5)))}}}!e.tog&&u>c*.62&&(e.tog=1,e.slog=s,n.ner());let h=s-(e.slog??-9),d=Ka(h,9,26),m=El(h-.06,6,.06);e.faller=xe(1,f*1.6),e.stank=m,e.fallit=(e.fallit??0)+n.dt*(.08+3*xe(1,f*1.6));let v=n.b,g=kt(u/c);v.z+=Je(e.u,[[0,-.22],[c/r,.22],[1,-.22]])*i,v.rx+=Je(e.u,[[0,.14],[c/r*.8,-.05],[1,.14]])*i-.1*di(t)+.02*d*(.4+i),v.y+=-.045*m*(.3+i),v.rz+=.025*_(s*1.3)*i+.008*_(s*.8),n.F("kant",0,.03*_(q*g)+.03*d,.05*_(q*g)),n.R("kant",.1*_(q*g),0,0),n.R("klippV",0,0,.05*d+.012*_(s*.9)),n.R("klippH",0,0,-.05*d-.012*_(s*.9+1)),n.F("huvud",0,.025*d+.012*_(s*1.2),.05),Ft(n,"huvud",.6),["stank0","stank1","stank2"].forEach((p,x)=>{let b=[-1,0,1][x];n.F(p,.1*b*m,.06*m,(x===1?-.05:.08)*m),n.S(p,1+.16*m)})},vinka(n,t,e){n.F("klippH",.1*t,.16*t,.05*t),n.R("klippH",0,0,(-.34+.26*_(e*9))*t),n.b.rz+=.04*t}},geyser:{hel:.06,armlos:1,isar:0,losa:["bit"],egentakt:1,gang(n,t){let e=n.m,{g:i,t:s}=n,r=n.b,a=ta(t);e.far=0,Ds(n,.07),ui(n,"u",.88)&&n.ner();let o=e.u||0,l=kt((o-.24)/.66),c=4*l*(1-l),u=Je(o,[[0,.95],[.08,.55],[.2,1.15],[.3,-.95],[.52,-.3],[.86,-.1],[1,.95]]),f=s/1.5,h=Lt(f)%3,d=f-Lt(f);e.puff??(e.puff=[0,0,0]),t.hopp+=.74*c*i,r.y+=-.05*zt(u)*i,r.z+=Je(o,[[0,.02],[.22,-.3],[.78,.26],[1,.02]])*i,r.rx+=Je(o,[[0,.05],[.16,-.12],[.32,.14],[.64,.02],[.9,-.08],[1,.05]])*i-.1*di(t),r.rz+=.05*_(s*3.2)*c*i+.012*_(s*.9),n.R("huvud",0,.02*_(s*.7)*n.l,0),[["kupol0",.1,-.05],["kupol1",0,0],["kupol2",-.1,.05]].forEach(([m,v,g],p)=>{let x=p===h?Je(d,[[0,0],[.34,1],[.44,-.9],[.8,0],[1,0]])*n.l:0,b=u*i+.55*x*(1-a)+.45*a,y=_(s*46+p*2)*.006*(zt(b)+a);n.F(m,v*.55*zt(b)+y-(p===2?.035:0),-.15*zt(b),0),n.R(m,0,0,g*1.6*zt(b)),e.puff[p]=Wt(zt(-b)*(.8+.4*(p===1)),.9*a)}),e.skjut=i*(o>.2&&o<.46?1:o>.9||o<.06&&o>0?.45:0),n.efter("bit",.1,.06);for(let m=0;m<5;m++)n.F("bit"+m,0,.16*c*i*(.6+.2*m),0)},vinka(n,t,e){let i=_(e*8);n.R("kupol2",0,0,-.13*i*t),n.F("kupol2",0,-.1*zt(-i)*t,0),n.m.puff[2]=Wt(n.m.puff[2],2.2*zt(i)*t),n.b.rz+=.13*i*t}},rainbowrock:{losa:["bit"],egentakt:1,gang(n,t){let e=n.m,{g:i,l:s,t:r}=n,a=n.b;Ds(n,.05),e.w=(e.w??0)+n.dt*(.13*s+1.06*i);let o=.05*s+.33*i,l=.17,c=Lt(e.w*10);c!==e.nr&&(e.nr=c,c%3===0&&n.ner()),Mu.forEach((u,f)=>{let h=e.w-f/10;h-=Lt(h);let d=h/l;n.F(u,0,(d<1?.1*_(q*d):0)*(i+.12*s),d<1?o*(2*it(d)-1):o*(1-2*(h-l)/(1-l))),n.M(u,(d<1?.07*_(q*d):-.05*Ka((h-l)*.95,14,34))*i,0,0)}),a.rx+=.03*i-.06*di(t),a.rz+=.01*_(r*.8)*s,Ft(n,"huvud",.25),n.efter("bit",.05,.01)},vinka(n,t,e){Mu.forEach((i,s)=>{let r=it((e-.18-s*.075)/.16)*(1-it((e-.34-s*.075)/.24));n.F(i,0,.34*r,0)})}},tanzanite:{losa:["flis"],egentakt:1,gang(n,t){let e=n.m,{g:i,l:s,t:r}=n,a=n.b,o=.5,l=e.V??(e.V=[0,1,2,3,4,5,6].map(b=>{let y=n.c.B.led[n.nr["arm"+b]],S=ze(y.x,y.z);return S<0?S+Mt:S})),c=e.W??(e.W=l.map((b,y)=>b+(y===0?.17:y===6?-.17:0))),u=b=>c[(b%7+7)%7]+Mt*Lt(b/7);Ds(n,.09),ui(n,"u",o)&&(e.n=(e.n??0)+2,e.slog=r,n.ner());let f=e.u||0,h=e.n??0,d=it(f/.8),m=_(q*kt(f/.8)),v=r-(e.slog??-9),g=Ka(v,10,24)*i,p=h/2%2?1:-1;t.hopp+=.17*m*i,a.rx+=(.1-.09*m)*i-.1*di(t),a.rz+=.11*p*H(q*kt(f/.8))*i+.012*_(r*.7)*s,a.ry+=.1*p*m*i,a.y+=-.03*g;for(let b=0;b<7;b++){let y="arm"+b,S=u(b+h),E=S+(u(b+h+2)-S)*d-l[b]+.045*_(r*.55)*s,w=l[b]+E;n.Y(y,E);let A=.05*m*i+.035*g+.012*_(r*1.1+b*.9)*s;n.F(y,_(w)*A,.02*_(r*.9+b)*s,H(w)*A)}n.R("huvud",0,-.2*p*m*i,0),Ft(n,"huvud",.5),n.efter("flis",.12,.05);let x=d-(e.kf??d);e.kf=d,e.fl=(e.fl??0)+.5*i*(x<-.5?x+1:x);for(let b=0;b<6;b++)n.Y("flis"+b,.1*_(r*.4+b)+e.fl)},vinka(n,t,e){n.F("arm0",.12*t,.16*t,.05*t),n.R("arm0",0,0,(-.2+.22*_(e*9))*t),n.b.rz+=.05*t}},phantom:{hel:.3,armlos:1,fri:["spoke0","spoke1","spoke2"],egentakt:1,gang(n,t){let e=n.m,{g:i,l:s,t:r,v:a}=n,o=n.b,l=q/.5*(i>.02?1:0);e.w=(e.w??0)+n.dt*l*(.25+.75*i);let c=ta(t),u=Lt(e.w/q);u!==e.nr&&(e.nr=u,n.ner());let f=v=>.26*H(v),h=v=>.36*$t(_(v))**.85,d=v=>.17*H(v),m=e.w;o.px=.55,o.py=.1,o.pz=.35,o.x+=f(m)*i-.3*i,t.hopp+=h(m)*i,o.rz+=-d(m)*i+.012*_(r*.8)*s,o.rx+=(.1-.1*$t(_(m)))*i-.1*di(t),Ft(n,"huvud",.12),Ds(n,.05);for(let v=0;v<3;v++){let g=.105*(v+1),p=m-l*g,x=n.mot("up"+v,a>.25?1:0,a>.25?7-1.5*v:5-v),b=[-1,1,0][v];Pd(n,v,Wt(x,c),(f(p)-f(m))*i+.74*b*c,(h(p)-h(m))*i+.07*_(r*2.1+v*2)*c,-xe(a*g,.52*(v+1))*it(x)-(b?.3:.62)*c,(d(m)-d(p))*i+.035*_(r*.85-v*.9)*s-.1*b*c)}for(let v=0;v<4;v++)n.F("inre"+v,0,.012*_(r*1.1-v*.8),0)},vinka(n,t,e){for(let i=0;i<3;i++)n.R("spoke"+i,0,0,(-.1+.24*_(e*8-i*.9))*t);n.b.rz+=.05*t}},quicksilver:{nolla:1,hel:.1,armlos:1,losa:["dropp"],egentakt:1,gang(n,t){let e=n.m,{g:i,l:s,t:r}=n,a=n.b;ui(n,"u",1.62)&&(e.n=(e.n??0)+1);let o=e.u||0,l=r/5.6,c=l-Lt(l),u=Je(c,[[0,0],[.66,0],[.77,.36],[.85,-.12],[.92,.03],[1,0]])*s*(1-ta(t)),f=v=>Je(v,[[0,0],[.07,-.14],[.24,1],[.3,.84],[.36,1],[.64,1],[.8,-.2],[.9,.05],[1,0]]),h=v=>Je(v,[[0,1],[.07,1.08],[.24,0],[.66,0],[.79,1.24],[.9,.92],[1,1]]),d=f(o)+u+.03*_(r*1.3)*s;Fd(n,d,v=>h(kt((o-.012*v)/.94))*(1-.75*zt(u)+.05*_(r*1.7+v*1.1)*s+.2*ta(t))),e.nere=kt(d),o>.1&&o<.5&&e.r1!==e.n&&(e.r1=e.n??0,e.ras=(e.ras||0)+1),o>.21&&o<.5&&e.r2!==e.n&&(e.r2=e.n??0,e.plask=(e.plask||0)+1,n.ner()),o>.67&&e.r3!==e.n&&(e.r3=e.n??0,e.upp=(e.upp||0)+1,n.ner()),a.z+=Je(o,[[0,-.3],[.2,-.16],[.62,.42],[.86,.02],[1,-.3]])*i,n.S("pol",Je(o,[[0,1],[.12,.97],[.3,1.12],[.6,1.05],[.76,.86],[.9,1.04],[1,1]])+.02*zt(u));let m=kt((o-.26)/.08)*(1-kt((o-.6)/.06));n.F("huvud",.07*_(o*34)*m,.05*$t(_(o*26))*m+.03*_(r*1.3-.6)*s,.1*m),n.R("huvud",-.3*e.nere*(.35+.65*di(t)),0,.1*_(o*34)*m),Ft(n,"huvud",.8),a.rx+=Je(o,[[0,0],[.1,.1],[.24,0],[.66,0],[.76,-.07],[1,0]])*i;for(let v=0;v<9;v++){let g="dropp"+v,p=Ve(n,g).mitt,x=kt((o-.01*v)/.92),b=Je(x,[[0,1],[.05,1.05],[.21,0],[.28,.12+.05*(v%3)],[.35,0],[.62,0],[.79,1.22],[.91,.96],[1,1]]),y=kt(1-b),S=v*2.4+o*5;n.F(g,y*(1.02*_(S)-p.x),(b-1)*(p.y-.09)+.05*$t(_(o*30+v))*m+.05*_(r*1.1+v*1.9)*s-.5*zt(u)*(p.y-.4),y*(.62*H(S)+.35-p.z))}},vinka(n,t,e){n.S("krans0",1+.42*t),n.R("krans0",0,0,(.02+.34*_(e*9))*t),n.F("dropp1",0,.22*$t(_(e*6))*t,0),n.b.rz+=.03*t}},blackdiamond:{nolla:1,losa:["liten"],egentakt:1,gang(n,t){let e=n.m,{g:i,l:s,t:r}=n,a=n.b;ui(n,"u",.52,n.v>.2&&t.lage!=="jubla")&&(e.n=((e.n??0)+1)%4);let o=e.u||0,l=e.n??0,c=[.05,0,.17,.11],u=E=>{let w=kt((o-.05-c[E])/.56);return w*w*(2.6-1.6*w)},f=u(1);o>.76&&e.s1!==l&&(e.s1=l,e.slag=r,e.vikt=(e.vikt||0)+1,n.ner()),o<.5&&(e.s1=-1);let h=r-(e.slag??-9),d=Ka(h,12,40);e.lys=Wt(h>=0?Kt(-h*5):0,.55*_(q*kt(o/.8)))*(.25+.75*i);let m=r/3.4,v=Lt(m),g=m-v,p=!o&&s>.95&&t.lage!=="jubla",x=e.G??(e.G={nr:-1,vem:-1,y:0,x:0,antal:[0,0,0,0,0,0,0,0]}),b=e.P??(e.P=x.antal.map(()=>({})));p&&v!==x.vem&&g<.28&&x.y===0&&x.x===0&&(x.vem=v,x.nr=([0,1,3][Lt(Ye(v,9)*2.99)]-l+4)%4*2+(Ye(v,5)>.5?1:0));let y=p&&v===x.vem;x.y+=kt((y?Je(g,[[0,0],[.3,0],[.42,1],[.6,1],[.72,0],[1,0]]):0)-x.y,-5*n.dt,5*n.dt),(x.x>0||y&&g>.4&&g<.5)&&(x.x+=n.dt/(y?.75:.32),x.x>=1&&(x.x=0,x.antal[x.nr]=(x.antal[x.nr]+1)%3));for(let E of[-1,1])for(let w=0;w<4;w++){let A=(w+l)%4,M=o?u(A):0,T=_(q*M),C=w*2+(E>0?1:0),P=b[C];P.e=M,P.dorr=T*[.95,.12,.1,.55][A],P.ut=T*[.06,.1,.26,.1][A]+.03*$t(d)*i+.012*_(r*1.2+w*1.6+E)*s+(C===x.nr?.3*x.y:0),P.varvet=Mt/3*(x.antal[C]+(C===x.nr?it(x.x):0)),P.glant=1+.16*_(r*.8+w+E)*s,Id(n,E,w,l,M,P)}o||(e.lys=Wt(e.lys,.5*x.y));let S=ea*f;a.py=1.42,a.y+=1.2*Wt(H(S),_(S))+.025-1.42+.03*d*i,a.z+=Je(o,[[0,.02],[.14,-.24],[.66,.26],[.78,.24],[1,.02]])*i,a.rx+=Je(o,[[0,0],[.18,.12],[.55,.05],[.78,-.07],[1,0]])*i-.12*di(t),a.rz+=.022*_(r*.9)*s+.02*d*i,a.ry+=.03*_(r*.6)*s,n.S("huvud",.94+.03*_(r*1.2)*s+.05*_(q*kt(o/.8))),Ft(n,"huvud",.7);for(let E=0;E<6;E++)n.Y("liten"+E,e.lv=(e.lv??0)+n.dt*(.05+.1*i));n.efter("liten",.08,.04)},vinka(n,t,e){(!n.m.vink||e<.05)&&(n.m.vink=ur.tur[1][(4-(n.m.n??0))%4]);let i=n.m.vink;n.F(i,.3*t,.26*t,.12*t),n.E(i,0,0,(-.25+.38*_(e*9))*t),n.b.rz+=.05*t,n.m.lys=Wt(n.m.lys||0,.5*t)}},earthcore:{svav:1,hel:0,armlos:1,gang(n,t){let e=n.m,{g:i,l:s,t:r}=n,a=n.b,o=ta(t);e.v1=(e.v1??0)+n.dt*(.32*s+2.3*i+3.2*o),e.v2=(e.v2??0)-n.dt*(.55*s+3.7*i+5*o),e.v3=(e.v3??0)+n.dt*(.09*s+.8*i+.9*o),e.vag=(e.vag??0)+n.dt*(.9*s+5.4*i),e.n=(e.n??0)+n.dt*(.8+1.9*i),n.R("mantel",0,0,e.v1),n.R("yttre",0,0,e.v2),n.F("yttre",0,0,.03*_(r*1.4)),n.S("huvud",1+.03*_(r*2)+.03*i),Ft(n,"huvud",.7),e.opp=0;for(let l=0;l<8;l++){let c="platta"+l,u=Ve(n,c).mitt,f=ze(u.y-1.34,u.x)+e.v3,h=zt(H(f+e.vag))**3,d=.05*_(r*.9+l*.5)*s+(.06+.3*h)*i+.05*h*s+.2*o;n.K(c,0,1.34,e.v3,d),n.F(c,0,0,(-.14-.16*h)*i+.03*_(r*.8+l*1.3)*s),n.M(c,-_(f)*(.42*h+.08)*i,H(f)*(.42*h+.08)*i,0),h>e.opp&&(e.opp=h,e.oppen=l)}a.y+=.12+.055*_(r*1.05)+(.1+.05*_(e.n*2))*i,a.rx+=(.06+.055*_(e.n))*i+.018*_(r*.8)*s-.24*di(t),a.rz+=.055*H(e.n)*i+.022*_(r*.6)*s,a.x+=.09*H(e.n)*i,n.R("bak",.04*_(e.n+1)*i,0,-.05*H(e.n)*i),e.lys=.5+.5*_(r*2)*s+.45*i+.6*o},vinka(n,t,e){let i=n.m;if(i.vink===void 0||e<.05){let r=-9;for(let a=0;a<8;a++){let o=Ve(n,"platta"+a).mitt,l=H(ze(o.y-1.34,o.x)+(i.v3??0)-.75);l>r&&(r=l,i.vink=a)}}let s="platta"+i.vink;n.F(s,.3*t,.34*t,.12*t),n.M(s,0,0,(-.1+.72*_(e*9))*t),n.b.rz+=.05*t}},sandstorm:{nolla:1,losa:["sten"],egentakt:1,gang(n,t){let e=n.m,{g:i,l:s,t:r}=n,a=n.b,o=[1,1.13,.9],l=[.6,1.45,2.15];a.x=a.y=a.z=a.rx=a.ry=a.rz=0,e.a0=(e.a0??0)+n.dt*(1.5*s+7.4*i),e.a2=(e.a2??0)+n.dt*(.55*s+3.4*i),e.s=(e.s??0)+n.dt*(.7+2.3*i);let c=Wa(n,"mitt",4.9),u=.1*i+.26*di(t)*(.4+.6*i);e.s>q&&(e.s-=Mt,n.ner());let f=d=>.34*_(e.s-d*1.15)*(1.5-d)/1.5*(.22+.78*i),h=d=>(.16*H(e.s*2-d)-.2)*(1.5-d)/1.5*i+.05*H(e.s)*(1.5-d)*s;e.fotx=f(0),e.fotz=h(0),e.X=f,e.Z=h,e.lx=u*.8;for(let d=0;d<9;d++){let m=Lt(d/3),v=l[m],g=m===0?e.a0*o[d%3]:m===1?c+.1*_(r*.9+d)*s:e.a2*o[d%3],p=1+.045*_(r*2.1+d*1.7)*(.4+i),x=(e.B??(e.B=[]))[d]=[g,v,u*[.3,1,1.15][m]+.05*_(e.s+d),.06*H(e.s+m)*(.3+i),f(v),h(v)+(m===2?-.1*i:0),p*(1+[0,.04,.1][m]*i),.05*_(r*1.5+d*2.1)*(.3+i)];wu(n,"band"+d,...x)}for(let d=0;d<12;d++){let m="sten"+d,v=n.c.B.led[n.nr[m]],g=1.1+.9*Ye(d,3);wu(n,m,(e.a2*1.5+(e.a0-e.a2)*.28)*g,1.5,u*.8,.1*_(d),f(v.y),h(v.y),1+.12*_(r*1.3+d*2)+.1*i,.12*_(r*1.9+d*1.3)*(.4+i))}},vinka(n,t,e){for(let i=6;i<9;i++)n.F("band"+i,.46*_(e*7)*t,(.16-.1*$t(_(e*7)))*t,.05*t);for(let i=5;i<12;i++)n.F("sten"+i,.42*_(e*7-.4)*t,.18*t,0)}},fireice:{nolla:1,hel:.35,armlos:1,ligger:["pol"],losa:["bit"],egentakt:1,gang(n,t){let e=n.m,{g:i,l:s,t:r}=n,a=n.b;Ds(n,.1),e.w=(e.w??0)+n.dt*4.7*i;let o=_(e.w),l=H(e.w),c=Lt(e.w/q+.62);c!==e.nr&&(e.nr!==void 0&&i>.3&&(e.skar=(e.skar||0)+1,e.tid=r,n.ner()),e.nr=c);let u=r-(e.tid??-9);e.flamma=Wt((u>=0?Kt(-u*3.2):0)*i,1.1*ta(t)),a.x+=.34*o*i,a.rz+=.17*o*i+.01*_(r*.8)*s,a.ry+=.26*l*i,a.rx+=(.1+.04*$t(l))*i-.12*di(t),a.z+=.07*H(e.w*2-.6)*i,a.y+=.02+.012*_(r*1.4)*s;for(let[f,h]of[["V",-1],["H",1]]){let d=zt(-h*l)**1.4,m=zt(h*l)**1.4;n.F("bas"+f,h*(.17*d-.03*m)*i+h*(.012+.016*_(r*1.1))*s,.1*zt(_(e.w*1-(h>0?.5:q+.5)))**2*i,(-.34*d+.16*m)*i),n.R("bas"+f,.16*d*i,-h*.2*d*i,h*.15*d*i-h*.018*_(r*1.1)*s)}n.R("huvud",-.05*i,-.2*l*i,-.07*o*i),Ft(n,"huvud",.8),n.R("topH",.05*_(e.w+.6)*i,0,.05*o*i),n.F("topH",0,.018*_(r*1.3+1)*s+.03*e.flamma,0),n.F("pol",a.x*.92+.1*a.ry,0,a.z-.1*i),n.R("pol",0,a.ry*.8,0),n.S("pol",1.02+.03*_(r*1.4)*s+.07*e.flamma),n.efter("bit",.1,.05)},vinka(n,t,e){n.F("topH",.1*t,.26*t,0),n.R("topH",0,0,(-.16+.34*_(e*9))*t),n.b.rz+=.04*t,n.m.flamma=Wt(n.m.flamma||0,.8*t)}}},Dd={bloodstone:{slut:2.4,gor(n,t,e,i,s){let r=[.22,.46,.66,.82,.96],a=[0,1.42,0],o=i.knyck(1.02,1.26,1.8,e),l=El(e-1.78,5);for(let c of r)l=Wt(l,El(e-c,16));(r.some(i.nar)||i.nar(1.78))&&(t.m.slagit=(t.m.slagit||0)+1,n.studs(i.nar(1.78)?4:1.6)),t.m.glod=Wt(t.m.glod||0,.9*l+.9*o),n.hopp+=.1*l+.42*i.knyck(.98,1.24,1.86,e);for(let c=0;c<9;c++){let u=bu(t,"skar"+c,a),f=.1*l*i.av+.46*o;t.F("skar"+c,u[0]*f,u[1]*f,u[2]*f),t.M("skar"+c,0,1.2*o*(c%2?1:-1),0)}t.S("huvud",1+.1*l+.12*o),s.tur={vrid:Mt*i.mj((e-1.04)/.86),rull:0,f:0,y:0},s.eld*=.5+.5*Wt(l,o)}},platinum:{slut:2.5,gor(n,t,e,i,s){let r=i.mj((e-.2)/1.9),a=2*Mt*r,o=.62*i.knyck(.18,.6,2.2,e),l=n.b;l.x+=o*_(a),l.z+=o*(H(a)-1)*.9,n.hopp+=.45*i.knyck(.18,.8,2.3,e)+.1*_(a*2)*o,l.rz-=.55*o*H(a-.4),s.tur={vrid:a,rull:0,f:0,y:0},["svans1","svans2","svans3"].forEach((c,u)=>t.R(c,0,0,-.3*o*(1+.4*u)))}},aquamarine:{slut:2.6,gor(n,t,e,i,s){let r=(a,o)=>i.mj((o-a)/.42)*(1-kt((o-1.55-.35*a)/.4)**2);for(let a=0;a<4;a++)for(let o=0;o<4;o++){let l="fall"+a+o,c=r(.16+.07*(3-a)+.03*o,e),u=[-1,-.42,.42,1][o];t.F(l,u*(.5-.06*a)*c,(.95-.12*a)*c-.22*$t(u)*c,.1*(a-1.5)*c),t.M(l,0,0,-u*.55*c)}t.F("kant",0,.2*i.knyck(.2,.5,1.8,e),0),(i.nar(.18)||i.nar(1.96))&&(t.m.slog=t.t,n.studs(i.nar(1.96)?4:-3)),t.m.faller=Wt(t.m.faller||0,e<.7||e>1.55&&e<2.05?1:0),n.hopp+=0,s.eld*=.85}},geyser:{slut:2.5,gor(n,t,e,i,s){let r=i.kast(.42,1.62,e),a=t.m,o=i.knyck(0,.3,.44,e);n.hopp+=.95*r+.16*i.kast(1.7,2.02,e),i.land(1.62,1.2),i.land(2.02,.6),[["kupol0",.05],["kupol1",0],["kupol2",-.05]].forEach(([l,c])=>{t.F(l,c*o,-.17*o,0)}),a.puff=[0,1,2].map(()=>Wt(.2,e>.4&&e<1.4?1.2:0)),a.skjut=e>.38&&e<1.05||e>1.6&&e<1.72?1:0,a.far=kt((e-.25)/.15)*(1-kt((e-1.9)/.5)),t.b.rz+=_(e*60)*.012*o,s.tur={vrid:Mt*i.mj((e-.44)/1.1),rull:0,f:0,y:0}}},rainbowrock:{slut:2.4,gor(n,t,e,i,s){let r=i.mj((e-.22)/.42)*(1-i.mj((e-1.62)/.45)),a=1+.06*_(e*9)*r;Mu.forEach((o,l)=>{t.K(o,.25,.05,(-.52+(4.5-l)*.155)*r*a,.05*r),t.F(o,0,.06*r,(.1-.02*l)*r)}),n.hopp+=.22*i.kast(.24,.66,e)+.12*i.kast(1.95,2.2,e),i.land(.66,.9),i.land(2.2,.7)}},tanzanite:{slut:2.4,gor(n,t,e,i,s){let r=3*Mt*i.mj((e-.22)/1.7),a=i.knyck(.2,.55,2.1,e);for(let o=0;o<7;o++){let l="arm"+o,c=t.m.V?.[o]??0,u=c+r;t.Y(l,r-Mt*Is(r/Mt)),t.F(l,_(u)*.22*a,0,H(u)*.22*a)}n.hopp+=.46*a+.12*i.kast(2,2.3,e);for(let o=0;o<6;o++)t.Y("flis"+o,r*2/3)}},phantom:{slut:2.7,gor(n,t,e,i,s){let r=i.mj((e-.18)/.4)*(1-i.mj((e-1.9)/.5)),a=1.6*Mt*i.mj((e-.2)/2),o=.95*r;for(let l=0;l<3;l++){let c=a+l*Mt/3+q;Pd(t,l,r,o*_(c),.1*$t(_(e*5+l))*r,o*H(c)*.9,0,a*r)}n.hopp+=.3*i.kast(.26,.74,e)+.22*i.kast(1.92,2.3,e),i.land(.74,.9),i.land(2.3,.8)}},quicksilver:{slut:2.6,gor(n,t,e,i,s){let r=Je(e,[[0,0],[.26,1],[.42,1],[.66,-.62],[1.05,-.7],[1.4,-.55],[1.68,.62],[1.9,-.14],[2.2,0]]),a=Je(e,[[0,1],[.24,0],[.44,0],[.6,1.35],[.92,.45],[1.6,.45],[1.76,1.34],[2.05,.92],[2.3,1]]),o=.16*i.kast(.6,1.5,e),l=t.m;Fd(t,r,()=>a),t.F("huvud",0,o,0),l.nere=kt(r),(i.nar(.2)||i.nar(1.62))&&(l.plask=(l.plask||0)+1),i.nar(.1)&&(l.ras=(l.ras||0)+1),(i.nar(.48)||i.nar(1.64))&&(l.upp=(l.upp||0)+1);for(let c=0;c<9;c++){let u="dropp"+c,f=Ve(t,u).mitt,h=i.knyck(.52,.86,1.7,e),d=c*Mt/9+e*6.5;t.F(u,h*(.98*_(d)-f.x),h*(2.3-f.y+.14*_(d*2)),h*(.98*H(d)-f.z))}s.tur={vrid:Mt*i.mj((e-.52)/1.05),rull:0,f:0,y:0}}},blackdiamond:{slut:2.5,gor(n,t,e,i,s){let r=t.m,a=r.n??0,o=0;for(let l of[-1,1])for(let c=0;c<4;c++){let u=(c+a)%4,f=u*2+(l>0?1:0),h=r.P[c*2+(l>0?1:0)],d=ur.tur[l][c],m=t.nr[d]*3,v=i.knyck(.26,.52,1.46+f*.075,e),g=Mt*i.mj((e-.34)/1.05);e<=t.dt*1.01&&(r.eu[d+"j"]=r.eu[d]),n.r.fill(0,m,m+3),n.d.fill(0,m,m+3),Id(t,l,c,a,h.e,{...h,ut:h.ut+.78*v-.035*i.knyck(0,.2,.28,e),varvet:h.varvet+g},"j"),r.eu[d]=r.eu[d+"j"],o=Wt(o,v),i.nar(1.5+f*.075)&&(r.lysV=1,n.studs(-1.2))}r.lysV=(r.lysV||0)*Kt(-6*t.dt),r.lys=Wt(o,r.lysV),n.hopp+=.55*i.knyck(.24,.62,2,e),t.S("huvud",.95+.14*o),s.tur={vrid:Mt*i.mj((e-.4)/1.25),rull:0,f:0,y:0}}},earthcore:{slut:2.6,gor(n,t,e,i,s){let r=t.m,a=i.knyck(.24,.5,1.86,e),o=El(e-1.88,7,.09);r.v1+=t.dt*9*a,r.v2-=t.dt*13*a,r.v3+=t.dt*3.2*a;for(let l=0;l<8;l++){let c="platta"+l,u=Ve(t,c).mitt,f=ze(u.y-1.34,u.x)+r.v3,h=.46*a*(1+.12*_(e*9+l))-.1*o;t.F(c,H(f)*h,_(f)*h,.1*a),t.M(c,-_(f)*.5*a,H(f)*.5*a,0)}n.hopp+=.42*a,t.S("huvud",1+.16*a),r.lys=.6+1.2*a,i.nar(1.88)&&(r.small=(r.small||0)+1,n.studs(4)),i.nar(.28)&&(r.small=(r.small||0)+1)}},sandstorm:{slut:2.7,gor(n,t,e,i,s){let r=t.m,a=i.knyck(.15,.75,2.05,e);r.a0+=t.dt*9*a,r.a2+=t.dt*8*a,r.storm=a;let o=Mt*2*i.mj((e-.2)/2);for(let l=0;l<9;l++){let c="band"+l,u=Lt(l/3),f=t.c.B.led[t.nr[c]],h=[.1,.2,.34][u]*a;if(u===1){let d=t.nr[c]*3,[m,v,g,p,x,b,y,S]=r.B[l],E=1-i.mj(e/.3)*(1-i.mj((e-2.1)/.5));n.r.fill(0,d,d+3),n.d.fill(0,d,d+3),e<=t.dt*1.01&&(r.eu[c+"j"]=r.eu[c]),wu(t,c,m+o,v,g*E,p*E,x*E,b*E,1+(y-1)*E+h,S*E,"j"),r.eu[c]=r.eu[c+"j"]}else{let d=ze(f.x,f.z)+(u?r.a2:r.a0);t.F(c,_(d)*h*.6,[0,.05,.3][u]*a,H(d)*h*.6)}}for(let l=0;l<12;l++)t.F("sten"+l,0,(.25+.55*Ye(l,4))*a,0);s.eld*=.9}},fireice:{slut:2.6,gor(n,t,e,i,s){let r=t.m,a=[.34,.72],o=Wt(i.knyck(.2,.33,.5,e),i.knyck(.58,.71,.9,e)),l=Wt(i.knyck(.02,.18,.32,e),i.knyck(.42,.57,.7,e)),c=i.knyck(.9,1.25,2.15,e),u=.11*o-.15*l-.05*c;for(let[h,d]of[["V",-1],["H",1]])t.F("bas"+h,-d*u,.05*c,0),t.R("bas"+h,0,0,d*(.1*o-.1*l-.05*c));a.some(i.nar)&&(r.skar=(r.skar||0)+1,r.tid=t.t,n.studs(2.5));let f=0;for(let h of a)f=Wt(f,e>h?Kt(-(e-h)*3.5):0);r.flamma=Wt(r.flamma||0,f,.9*c),t.F("topH",0,.16*o+.1*c,0),t.S("pol",1+.12*c),s.tur={vrid:2*Mt*i.mj((e-.88)/1.3),rull:0,f:0,y:0}}}};var{asin:cy}=Math,un=n=>[1,0,0,0,H(n),-_(n),0,_(n),H(n)],pi=n=>[H(n),0,_(n),0,1,0,-_(n),0,H(n)],hn=n=>[H(n),-_(n),0,_(n),H(n),0,0,0,1],Ls=(n,t,e,i)=>{let s=H(i),r=_(i),a=1-s;return[s+n*n*a,n*t*a-e*r,n*e*a+t*r,t*n*a+e*r,s+t*t*a,t*e*a-n*r,e*n*a-t*r,e*t*a+n*r,s+e*e*a]},Qt=(n,t)=>{let e=new Array(9);for(let i=0;i<9;i+=3)for(let s=0;s<3;s++)e[i+s]=n[i]*t[s]+n[i+1]*t[3+s]+n[i+2]*t[6+s];return e},Au=n=>[n[0],n[3],n[6],n[1],n[4],n[7],n[2],n[5],n[8]],Be=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2],n[3]*t[0]+n[4]*t[1]+n[5]*t[2],n[6]*t[0]+n[7]*t[1]+n[8]*t[2]],Zt=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],oe=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],hr=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ru=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],si=n=>{let t=Ne(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},uy=n=>[ze(-n[5],n[8]),cy(kt(n[2],-1,1)),ze(-n[1],n[0])],pe=(n,t)=>{let e=n.c.B.led[n.nr[t]];return[e.x,e.y,e.z]},zs=(n,t)=>{let e=Ve(n,t).mitt;return[e.x,e.y,e.z]},Ld=(n,t,e)=>{var u;let i=(u=n.m).vin||(u.vin=[]),s=i[t],r=uy(e);if(!s)return i[t]=r;let a=f=>f.map((h,d)=>h+Mt*Math.round((s[d]-h)/Mt)),o=f=>$t(f[0]-s[0])+$t(f[1]-s[1])+$t(f[2]-s[2]),l=a(r),c=a([r[0]+q,q-r[1],r[2]+q]);return i[t]=o(c)<o(l)-1e-6?c:l},Ns=n=>{let t=[],e=n.c.B;return(i,s,r)=>{let a=n.nr[i];if(a===void 0)return;let o=e.far[a],l=e.led[a];if(t[a]={P:s,R:r},o<0){n.F(i,s[0]-l.x,s[1]-l.y,s[2]-l.z),r&&n.R(i,...Ld(n,a,r));return}let c=e.led[o],u=t[o]||(t[o]={P:[c.x,c.y,c.z],R:null}),f=u.R&&Au(u.R),h=oe(s,u.P),d=f?Be(f,h):h,m=f?r?Qt(f,r):f:r;n.F(i,d[0]-l.x+c.x,d[1]-l.y+c.y,d[2]-l.z+c.z),m&&n.R(i,...Ld(n,a,m))}},Tl=(n,t)=>{let e=si(n),i=si(Zt(t,e,-hr(t,e))),s=Ru(i,e);return[e[0],s[0],i[0],e[1],s[1],i[1],e[2],s[2],i[2]]},Tu=(n,t,e,i,s,r,a,o)=>{let l=pe(n,e),c=pe(n,i),u=Ne(...oe(c,l)),f=Ne(...oe(o,c)),h=u+f,d=oe(r,s),m=Ne(...d),v=kt(m/(h*kt(Ne(...oe(o,l))/h,.965,.995)),1,1.12),g=u*v,p=f*v,x=xe(m,h*v*.9995),b=si(d),y=(g*g-p*p+x*x)/(2*x),S=xd(Wt(0,g*g-y*y)),E=si(Zt(a,b,-hr(a,b))),w=Zt(Zt(s,b,y),E,S),A=Zt(c,Zt(l,oe(o,l),.5),-1),M=Ne(...A)>.03?A:a,T=si(oe(o,l)),C=Ru(b,E),P=Ru(T,si(Zt(M,T,-hr(M,T)))),R=Qt(Tl(oe(w,s),C),Au(Tl(oe(c,l),P))),U=si(oe(Zt(s,b,x),w)),L=Qt(Tl(U,C),Au(Tl(oe(o,c),P)));return t(e,s,R),t(i,w,L),Zt(w,U,p)},Al=(n,t)=>{let{b:e,c:i}=n,s=i.hall;return s===void 0?[0,0,1]:(e.ry-=s,e.rx+=i.lutning,e.rull-=t,[_(s),-H(s)*_(t),H(s)*H(t)])},hy=(n,t)=>{let e=n.c.hall;e!==void 0&&(n.b.rx+=n.c.lutning-t*H(e),n.b.rz-=t*_(e))},Qa=(n,t=.5)=>{let e=n.c.hall;return e===void 0?0:-t*_(e)},ki=(n,t)=>n.c.lage!==t||n.c.lagesTid<=n.dt*1.01,fy=(n,t,e,i)=>{let s=si(Zt(n,i,-hr(n,i))),r=Zt(t,i,-hr(t,i));return Zt(s.map(a=>a*.24),Zt(r,s,-xe(0,hr(r,s))),e)},cs=(n,t,e)=>it((n-t)/(e-t)),dy=(n,t=5,e=4.4)=>n<=0?0:1-Kt(-n*t)*H(n*e),zd={radium:{svav:1,losa:["bit"],egentakt:1,takt:(n,t)=>.92+.62*Kt(-((t?.minne.p||0)%1*4.6)),gang(n,t){let{g:e,t:i,b:s}=n,r=n.m;t.lage!=="vinka"&&t.lage!=="jubla"&&(r.jub=0);let a=r.stor=n.mot("storv",r.jub||0,9),o=(1.4-.74*e)/(1+1.3*a),l=r.p??0;r.p=l+n.dt/o,Lt(r.p)!==Lt(l)&&n.ner();let c=Lt(r.p),u=r.p-c,f=1-(1-u)**2.5,h=kt(.066/o,.09,.3),d=Kt((h-1)*3.3)-.41,m=u<h?d+(1-d)*it(u/h):Kt((h-u)*3.3)-.41*it((u-.62)/.38),v=n.mot("fart",n.v,6);r.vr=(r.vr??0)+n.dt*(.1+5.5*a);let g=r.vr+(c+f)*(.22+.24*e);s.z+=(f-u)*xe(v,5)*o*.62*e,s.y+=.15+.05*_(i*1.25)+(.05+.13*e)*_(q*f),s.rx+=(.2-.24*(f-u)*2)*e,s.rz+=.035*_(i*.8)*(1-e);let p=[0,1.42,0],x=Ns(n);for(let[b,y]of[["upp",1],["ner",-1]])Mn(n,b).forEach((S,E)=>{let w=zs(n,S),A=si(oe(w,p)),M=Ne(A[0],A[2])||1,T=A[0]/M,C=A[2]/M,P=.035*_(i*1.3+E*1.7),R=Qt(pi(g*y),Ls(C,0,-T,y*(.03+.2*m+.34*a+P)));x(S,Zt(Zt(p,Be(R,oe(pe(n,S),p))),Be(R,A),.03+.12*m+.1*a),R)});hy(n,.36),n.R("huvud",-.34,Qa(n,1.15),0),Ft(n,"huvud",.7),n.S("huvud",1+.055*m),n.efter("bit",.11,.04),Mn(n,"bit").forEach((b,y)=>{let S=zs(n,b),E=Ne(S[0],S[2])||1,w=.16*Kt(-(((f-.62)/.22)**2));n.F(b,S[0]/E*w,.04*_(i*.9+y*2),S[2]/E*w)})},vinka(n,t,e){n.m.jub=.42*t,n.b.rz+=.17*_(e*7)*t}},sunstone:{nolla:1,steg:.4,max:11,min:2.2,gang(n,t){let{f:e,g:i,t:s,b:r}=n,a=n.m,o=Nn(n,.63),l=Ns(n),c=[0,1.76,0],u=.63*o.k;n.tar=o.s,ki(n,"jubla")&&(a.jy=a.jf=a.jh=0),ki(n,"vinka")&&(a.vk=0);let f=a.jy||0,h=a.jf||0,d=a.jh||0;r.rx+=t.lutning,r.rz=0;let m=Lt((e+o.s)/q);if(m!==a.slog&&(a.slog=m,i>.3)){a.flamma=1;let M=m%2?[1,2]:[0,3];(a.ringar||(a.ringar=[])).push(...M.map(T=>{let C=a.fot?.[T]||[0,0,0];return{x:C[0],y:0,z:C[2],k:.8,golv:1}}))}a.flamma=Wt(h,(a.flamma||0)*Kt(-5.5*n.dt));let v=.03*_(s*1.1)*n.l+(-.055*H(2*e-.5)-.03)*i+f,g=.1*_(e)*i,p=.05*H(e)*i,x=1.76+v,b=Qt(un(.06*i),hn(-.06*H(e)*i-kt(n.sv*.05,-.18,.18)*i)),y=[p,x,.02*_(2*e)*i],S=[0,1,2,3],E=M=>`ben${M}o`,w=S.map(M=>pe(n,`fot${M}`));a.fot=[];let A=Qt(Qt(b,pi(Qa(n,.95)+g*.6)),un(-.66+.04*_(s*.8)*n.l));l("huvud",Zt(y,Be(b,oe(pe(n,"huvud"),c))),Qt(A,hn(.04*_(s*.52)))),a.ws=(a.ws??0)+n.dt*(.09+.34*i+5*h),l("korona",Zt(y,Be(A,oe(pe(n,"korona"),c))),A),Mn(n,"skorp").forEach((M,T)=>{let C=T>6,P=Qt(A,hn(C?-a.ws*.6:a.ws)),R=si(oe(zs(n,M),c));l(M,Zt(Zt(y,Be(P,oe(pe(n,M),c))),Be(P,R),.018+.022*_(s*1.2+T*1.8)+.085*a.flamma+.3*h),Qt(P,un(.05*_(s*.9+T))))});for(let M of S){let T=gn(e+(M===0||M===3?0:q),o.s),C=M%2?1:-1,P=T.up*i,R=Zt(y,Be(b,oe(pe(n,E(M)),c))),U=pe(n,`ben${M}n`),L=[w[M][0]+C*(.1*P+.2*d)+.06*p,w[M][1]+.44*P-.05*d,w[M][2]+u*T.l*i+(M<2?.1:-.1)*d],z=P+.35*d;if(M===1&&a.vk){let B=a.vk;L[0]+=.42*B,L[1]+=(1.05+.2*_(a.vL*8))*B,L[2]+=.3*B,z+=B}let X=Zt(oe(U,Zt(pe(n,E(M)),oe(w[M],pe(n,E(M))),.5)),[0,1,0],.55*z),N=Tu(n,l,E(M),`ben${M}n`,R,L,X,w[M]);a.fot[M]=N,l(`fot${M}`,N,Qt(un((.16*T.l-.5*P)*i),hn(C*-.18*z)))}},vinka(n,t,e){n.m.vk=t,n.m.vL=e}},stjarnbild:{nolla:1,steg:.64,max:7.2,min:1.5,egentakt:1,gang(n,t){let{f:e,g:i,t:s,b:r}=n,a=n.m,o=t.hall,l=.78,c=kt(l*n.w/Wt(n.v,.25),.7,1.75),u=Ns(n);ki(n,"jubla")&&(a.jy=a.js=0,a.vagljus=(a.vagljus||0)*Kt(-10*n.dt)),ki(n,"vinka")&&(a.vk=0);let f=a.jy||0,h=a.js||0,d=[0,0,1],m=1;if(r.rz=0,o!==void 0){let P=6+8*$t(_(o)),R=n.mot("sida",n.mot("vandning",or(a,o),P),P);m=(R<0?-1:1)*it($t(R));let U=-.8*H(o)*(.3+.7*i)*m-q/2*(1-m),L=_(o),z=H(o);r.rx+=t.lutning,r.ry+=U-o,d=[L*H(U)-z*_(U),0,L*_(U)+z*H(U)]}let v=[.54,1.5,.05],g=(-.1+.04*H(2*e))*i+.028*_(s*.9)*n.l+f,p=-.26-.05*_(s*.6)*n.l,x=.03*_(2*e+.8)*i+.35*h,b=Qt(un(p*m),hn(x)),y=[v[0],v[1]+g,v[2]],S=P=>Zt(y,Be(b,oe(P,v)));u("huvud",S(pe(n,"huvud")),Qt(pi(q/2*(1-m)+.021*_(s*.41)*n.l+.105*t.titt.x),Qt(un(p+.007*_(s*.9+1)*n.l-.042*t.titt.y),hn(x*m+.006*_(s*.52)*n.l))));for(let P of["kant","horn0","horn1","horn2","horn3"])u(P,S(pe(n,P)),b);let E=S(pe(n,"skaft0")),w=b,A=P=>.035*n.l*_(s*1.1-P*.9)+(.04+.05*P)*i*_(2*e-.9-P*.95),M=(P,R)=>(a.vk||0)*R*(.5+.5*_((a.vL||0)*9-P*.7));["skaft0","skaft1","skaft2"].forEach((P,R)=>{R&&(E=Zt(E,Be(w,oe(pe(n,P),pe(n,`skaft${R-1}`))))),w=Qt(w,Qt(hn(A(R)*(R?1:.35)-M(R,[0,.55,.75][R])-.5*h*(R>0)),pi(-kt(n.sv,-3,3)*.05*R))),R===0&&(a.sk={P:E,R:w}),u(P,E,w)});let T=[[1.04,.09,.1],[.2,.09,.46],[.72,.09,-.52],[-.86,.09,.1]],C=[.25,.5,.75,0];a.tand||(a.tand=[0,0,0,0]),a.stod||(a.stod=[1,1,1,1]);for(let P=0;P<4;P++){let R=gn(e+C[P]*Mt,c),U=R.up*i,L=pe(n,`lar${P}`),z=P===3?Zt(a.sk.P,Be(a.sk.R,oe(L,pe(n,"skaft0")))):S(L),X=pe(n,`ben${P}`),N=R.up===0?1:0;N&&!a.stod[P]&&i>.35&&(a.tand[P]=1,(a.ringar||(a.ringar=[])).push({x:T[P][0]+d[0]*l,y:0,z:T[P][2]+d[2]*l,k:.9,golv:1})),a.stod[P]=N,a.tand[P]*=Kt(-3.6*n.dt);let B=[.9,-.25,.35,-1][P],Y=[T[P][0]+d[0]*l*R.l*i+B*.75*h,T[P][1]+.46*U+[.35,.05,.1,.45][P]*h,T[P][2]+d[2]*l*R.l*i],Q=si(oe(T[P],L)),lt=oe(X,L);Tu(n,u,`lar${P}`,`ben${P}`,z,Y,fy(Zt(lt,Q,-hr(lt,Q)),d,.9*U,si(oe(Y,z))),T[P])}},vinka(n,t,e){n.m.vk=t,n.m.vL=e}},nebula:{steg:.62,max:9.2,storlek:.82,losa:["korn"],gang(n,t){let{f:e,g:i,l:s,t:r,b:a,dt:o}=n,l=n.m,c=n.mot("gl",i,2.2),u=kt(i-c,-.8,.8),f=l.w=(l.w??r)+o*(.95+.95*i);ki(n,"jubla")&&(l.jv=0);let h=l.jv||0;vn(n,"lar","smal","fot",.52,.66,.07),jn(n,.075,.055,.13),a.y+=.012*_(f*.8)*s;let d=(m,v,g=1,p=1)=>{let x=f*1.35-v*.85;n.R(m,(-(.055*c+.2*u)+(.022+.028*i)*_(x))*g,(.05*_(x*.6+1)-.03*kt(n.sv,-4,4)*i)*g,p*(.022+.034*i)*_(x*.8+.9)*g),n.S(m,1+(.012+.016*i)*_(x*1.1+2)+.04*h*_(t.lagesTid*9-v*1.3))};d("brost",1,.55),d("huvud",2,.55),d("topp",3,1.7),n.R("brost",.05*c,-.13*_(e)*i+Qa(n,.35),.045*H(e)*i),n.R("huvud",-.05*c,.09*_(e)*i+Qa(n,.45),.035*H(e-.5)*i),n.F("topp",0,.02*_(f*1.5),0),Ft(n,"huvud",.6);for(let[m,v,g]of be){let p=e+v,x=m==="V"?1.6:2.3;n.R("lag"+m,.46*_(p)*i+.03*_(f*.9+x)*s,.1*g*_(p)*i,g*(.06*i+.035*_(f*.8+x)*s)),n.R("hand"+m,-(.12+.38*zt(-H(p-.55)))*i-.04*_(f*.9+x-.9)*s,0,g*.05*_(f*.8+x-.9)),d("over"+m,x,1.1,g),d("nedre"+m,x+1.2,1.9,g),n.R("over"+m,-.13*_(p)*i,0,g*(.06*c-.05*H(2*e+x)*i)),n.R("nedre"+m,-.16*_(p-.8)*i,0,g*-.07*_(2*e+x-1)*i)}n.efter("korn",.16,.06),Mn(n,"korn").forEach((m,v)=>n.F(m,.1*_(f*.7+v*2.1),.1*_(f*.9+v*1.3),.08*H(f*.7+v*2.1))),l.stj?.forEach((m,v)=>{m.t+=o*(1+.7*i);let g=5.2+v*7%5*.35;m.t>g&&(m.t-=g);let p=m.t;m.l=p<0?0:(p<.1?2.4*p/.1:.8+1.6*Kt(-(p-.1)*3.4))*(1-it((p-g+1.1)/.7))*(.86+.14*_(r*(2+v*.3)+v))+1.3*h*zt(_(t.lagesTid*8-v*.7)),m.b=p<0?0:1.25*Kt(-(((p-.12)/.16)**2))})},vinka(n,t,e){n.R("overH",0,0,.16*t),n.R("nedreH",0,0,(.1+.4*_(e*8))*t),n.R("lagH",-.55*t,0,.42*t),n.R("handH",-.75*t,0,(.55+.28*_(e*8-.9))*t),n.R("huvud",0,0,-.07*t),n.b.rz-=.035*t}},pulsar:{svav:1,nolla:1,egentakt:1,takt:(n,t)=>.94+.55*(t?.minne.blink||0),gang(n,t){let{g:e,t:i,b:s,dt:r}=n,a=n.m;ki(n,"jubla")&&(a.jv=0);let o=a.jv||0,l=t.hall??0,c=a.w??0;Al(n,.8),a.w=c+r*Mt*(.2+.24*it(e)+1.1*n.mot("varvtal",o,14)),Lt(a.w/q+.327)!==Lt(c/q+.327)&&(a.blink=1,n.ner()),a.blink=(a.blink||0)*Kt(-5.5*r),a.lang=Wt(o,(a.lang||0)*Kt(-8*r)),s.y+=-.12+.05*_(i*1.1)+.06*e+.05*a.blink*e,s.rz+=-.13*_(l)*e,s.rull+=-.1*H(l)*e,a.sp=(a.sp??0)+r*(.12+.3*e);let u=[0,1.42,0],f=[.5011,.84185,.20044],h=Ns(n),d=Qt(hn(-a.w),Ls(...f,.16*_(i*.7)));a.R=d;for(let v=0;v<5;v++){let g="blad"+v,p=si(oe(zs(n,g),u)),x=Qt(d,Ls(...f,.1*_(i*.9+v*1.3)*n.l));h(g,Zt(Zt(u,Be(x,oe(pe(n,g),u))),Be(x,p),.035+.105*a.blink+.02*_(i*1.4+v*2)+.22*o),x)}let m=Qt(hn(-a.w*.5),Ls(...f,a.sp*2.2));Mn(n,"bit").forEach((v,g)=>h(v,Zt(u,Be(m,oe(pe(n,v),u)),1+.06*_(i*.8+g)+.07*a.blink),Qt(m,Qt(un(i*.5+g),pi(i*.37))))),Ft(n,"huvud",.8),n.S("huvud",1+.045*a.blink)},vinka(n,t,e){n.m.w+=n.dt*9*t*_(e*5.2),n.b.rz+=.1*_(e*5.2)*t}},galaxy:{svav:1,nolla:1,gang(n,t){let{g:e,t:i,b:s,dt:r}=n,a=n.m;ki(n,"jubla")&&(a.jv=0);let o=a.jv||0,l=t.hall??0;Al(n,.86),a.sno=n.mot("snov",.55*o-.1*e,3),a.v=(a.v??0)+r*n.mot("fart",.26+.95*e+5.5*o,1.8),s.y+=.02+.05*_(i*.9)+.05*e,s.rz+=-.24*_(l)*e+.05*_(i*.47),s.rull+=-.12*H(l)*e+.07*_(i*.6),s.ry+=.09*H(i*.53);let c=[0,1.44,0],u=[.21031,-.68791,.69466],f=Ns(n),h=Ls(...u,a.v),d=1+.01*_(i*1.3)+.16*o;for(let m of["arm0","arm1"])for(let v=0;v<5;v++)f(m+v,Zt(Zt(c,Be(h,oe(pe(n,m+v),c)),d),u,.02*_(a.v*2-v*1.1+(m==="arm1"?q:0))),Qt(h,Ls(...u,-a.sno*.2*v)));Mn(n,"sten").forEach((m,v)=>{let g=Ls(...u,a.v+.05*_(i*.6+v));f(m,Zt(Zt(c,Be(g,oe(pe(n,m),c)),d*(1+.03*_(i*.7+v*1.7))),u,.05*_(i*1.1+v*2.2)),Qt(g,Qt(un(i*.6+v),pi(i*.45+v*2))))}),Ft(n,"huvud",.8)},vinka(n,t,e){n.b.rz+=.3*_(e*7)*t,n.b.rull+=.16*H(e*7)*t}},antimatter:{svav:1,nolla:1,losa:["bit"],steg:.385,max:11.5,min:2.6,gang(n,t){let{f:e,g:i,t:s,b:r,dt:a}=n,o=n.m,l=2.475,c=Nn(n,.44),u=xe(c.s,1.18),f=.44*xe(1,c.k),h=Ns(n),d=t.hall??0;ki(n,"jubla")&&(o.jy=o.ja=o.jt=0);let m=o.jy||0,v=o.ja||0,g=o.jt||0;n.tar=u,r.rx+=t.lutning,r.rz=g>q?g-Mt:g,r.py=1.27;let p=n.mot("vr",t.hall===void 0?0:-.62*_(d),7),x=-_(p),b=H(p);r.ry+=p;let y=zt($t(e/q-Lt(e/q+.5))-u/q)/Wt(.5-u/q,.05),S=.13*(1-(1-y)**2)*i,E=.075*i+.03*_(s*1.05)*n.l-S+.035*H(2*e)*i+m,w=[0,1.5,.03],A=[.05*H(e)*i,w[1]+E,0],M=-_(d+p),T=t.hall===void 0?0:H(d+p),C=.2+.06*_(s*.7)*n.l,P=Qt(pi(.1*_(e)*i),Qt(Ls(-T,0,M,t.hall===void 0?0:C*Ne(M,T)),Qt(un(-.16*i),hn(-.05*H(e)*i+kt(n.sv*.05,-.2,.2)*i)))),R=tt=>Zt(A,Be(P,oe(tt,w)));h("mage",R(pe(n,"mage")),P);let U=Qt(P,Qt(pi(-.16*_(e)*i),un(-.03*n.a*n.l))),L=R(pe(n,"bal"));h("bal",L,U);let z=tt=>Zt(L,Be(U,oe(tt,pe(n,"bal"))));h("huvud",z(pe(n,"huvud")),Qt(U,Qt(un(-.3+1.08*(.5-.5*H(g))+.05*_(s*.9)*n.l),Qt(pi(.12*_(e)*i+Qa(n,.5)+.1*_(s*.41)*n.l),hn(.05*H(e)*i))))),Ft(n,"huvud",.3);let X=[2.27,2.195],N=[[-.28,2.26,0],[.32,2.08,.17]];o.star||(o.star=[1,1]);for(let tt=0;tt<2;tt++){let at=gn(e+(tt?0:q),u),xt=at.up*i,Et=tt?1:-1,Pt=R(pe(n,`lar${tt}`)),he=[N[tt][0]*(1-.25*i)+x*f*at.l*i,X[tt]-.24*xt+xe(0,m)*1,.05+(N[tt][2]-.05)*(1-i)+b*f*at.l*i],Vt=at.up===0&&m>-.03?1:0;Vt&&!o.star[tt]&&(i>.3||v)&&(o.ringar||(o.ringar=[])).push({x:he[0],y:l,z:he[2],k:v?1.5:1}),o.star[tt]=Vt;let Ce=Tu(n,h,`lar${tt}`,`ben${tt}`,Pt,he,[Et*.15,-.1,1],N[tt]);h(`fot${tt}`,Ce,Qt(pi(Et*.1),un((-.3*at.l+.55*xt)*i)));let V=_(e+(tt?q:0)),rn=Qt(U,Qt(un(-.5*V*i-.05*n.a*n.l),hn(Et*(.06*_(s*1+tt)*n.l+-.95*v-.1*i)))),le=pe(n,`over${tt}`),ne=z(le),Ot=Qt(rn,Qt(un(-.22*V*i+.1*i),hn(Et*(.05*_(s*1-.7+tt)-.3*v)))),fe=Zt(ne,Be(rn,oe(pe(n,`under${tt}`),le))),Ht=Qt(Ot,Qt(un(-.2*_(e+(tt?q:0)-.6)*i),hn(Et*.07*_(s*1-1.4+tt))));h(`over${tt}`,ne,rn),h(`under${tt}`,fe,Ot),h(`hand${tt}`,Zt(fe,Be(Ot,oe(pe(n,`hand${tt}`),pe(n,`under${tt}`)))),Ht)}let B=(t.rot?.rotation.y||0)+p,Y=o.nu===void 0?0:ze(_(B-o.nu),H(B-o.nu)),Q=H(Y),lt=_(Y),pt=H(g),Z=_(g),st=(tt,at,xt)=>[r.px+(tt-r.px)*pt+(at-r.py)*Z,r.py-(tt-r.px)*Z+(at-r.py)*pt,xt];o.nu=B,o.bt??(o.bt=Mn(n,"bit").map((tt,at)=>at*.382%1)),o.bl??(o.bl=o.bt.map(()=>[0,0])),Mn(n,"bit").forEach((tt,at)=>{let xt=2.5+.35*(at%3),Et=Ve(n,tt),Pt=Et.mitt,he=o.bt[at],Vt=o.bt[at]=(he+a/xt*(1+.5*i))%1,Ce=.1,V=l-.01-Et.hi[1],rn=et=>et<.55?(et/.55)**2:1,le=rn(Vt),ne=(Vt-.55)*xt,Ot=Vt>.55?.1*$t(_(ne*9))*Kt(-ne*5):0,fe=o.bl[at];if(Vt<he)fe[0]=fe[1]=0;else if(Vt>.55){let et=Pt.x+fe[0],ot=Pt.z+fe[1];fe[0]=et*Q-ot*lt-Pt.x,fe[1]=et*lt+ot*Q-Pt.z}let Ht=n.v*(Vt>.55?.8*a:.1*Wt(0,le-rn(he)));fe[0]-=x*Ht,fe[1]-=b*Ht;let I=Pt.x+fe[0],k=Pt.z+fe[1];if(he<.55&&Vt>=.55){let et=st(I,l,k+.1);(o.ringar||(o.ringar=[])).push({x:et[0],y:et[1],z:et[2],k:.22})}let j=st(I+.05*_(s+at),Pt.y+Ce-Et.lo[1]+(V-Ce+Et.lo[1])*le-Ot,k);n.F(tt,j[0]-Pt.x,j[1]-Pt.y,j[2]-Pt.z),n.M(tt,Vt<.55?Vt*9:4.95+ne,at,Vt<.55?Vt*6:3.3),n.S(tt,it(Vt/.1)*(1-it((Vt-.86)/.14)))})},vinka(n,t,e){n.R("over1",0,0,-.95*t),n.R("under1",0,0,(-.35+.55*_(e*8.5))*t),n.R("huvud",0,0,-.14*t)}},bigbang:{svav:1,nolla:1,egentakt:1,gang(n,t){let{g:e,t:i,b:s,dt:r}=n,a=n.m,o=1.06,l=n.mot("fart",xe(n.v,5),7),c=.32,u=t.hall??0;Al(n,.88),ki(n,"jubla")&&(a.kor=0);let f=a.u??0;ui(n,"u",o,n.v>.2||a.kor>0);let h=a.u||0,d=f<.4&&h>=.4;h>=.29&&h<.4?a.st=a.kor>0?1:0:!(a.kor>0)&&(h===0||h>.7)&&(a.st=(a.st||0)*Kt(-3.5*r)),d&&(a.kor>0?(a.kor--,t.tramp=(t.tramp||0)+1):n.ner());let m=a.st||0,v=1+.22*m,g=kt(h/.29)**2,p=(h-.4)/.42,x=h<.29?1-g:h<.4?0:dy(p,4.6,4),b=it((h-.27)/.13);s.z+=(c*h+(1-c)*b-h-.165*(1-c))*l*o*it(e*1.4),a.v=(a.v??0)+r*(.13+.1*e);let y=h<.4?1.9*g:0,S=n.l*.075*Kt(-(((i*.19%1-.5)/.05)**2));s.y+=.1+.045*_(i*1)*n.l+.03*_(q*kt(p))*(h>.4?1:0),s.rz+=-.1*_(u)*e,s.rull+=-.06*H(u)*e,ki(n,"vinka")&&(a.va=0);let E=Ns(n),w=(.02+.98*x*v)*(1-S),A=0;for(let M in n.nr){if(M==="huvud")continue;let T=zs(n,M),C=T[0],P=T[1]-1.43,R=ze(P,C),U=Ne(C,P),L=a.v+y+(h>.4?.35*Kt(-p*4):0),z=a.va?.26*a.va*Kt(-((ze(_(R+L-a.vl),H(R+L-a.vl))/.42)**2)):0,X=U*w*(1+.018*_(i*1.4+A*1.9))+z,N=A*2.1+i*(.25+.05*(A%4))+5*y,B=pe(n,M),Y=Qt(hn(L+.6*y),Qt(pi(.5*_(N)),un(.35*H(N*.8)))),Q=oe(B,T);E(M,Zt([H(R+L)*X,1.43+_(R+L)*X,T[2]*x+.05*_(i*1.1+A)],Be(Y,Q)),Y),n.S(M,kt(.03+.97*kt(x*1.25)**.7,.03,1)),A++}n.S("huvud",.1+.9*kt(x)+.1*(h>.4?Kt(-p*5):0)+S*.6),Ft(n,"huvud",.8),a.prick=(h<.4?it((.55-x)/.5)*it(h/.12):Kt(-(h-.4)*o*14))*1.25,a.blixt=h>=.4?(.85+.4*m)*Kt(-(h-.4)*o*9.5):0,a.small=h>=.4?Kt(-(h-.4)*o*3.5):0,a.rad=1.61*(h<.29?1-.95*g:h<.4?.05:(.1+.9*(1-(1-kt(p*.8))**2.6))*(1+(v-1)*1.2))*(1-S*.8)+.018*_(i*1.3),a.ring=h<.4?1-.75*g:.95+1.3*Kt(-p*2.6),a.sti=h<.4?1-.88*g:.95+1.5*Kt(-p*2.2)},vinka(n,t,e){n.m.va=t,n.m.vl=.6+e*5.6,n.b.rz+=.05*_(e*6)*t}},wormhole:{svav:1,nolla:1,egentakt:1,gang(n,t){let{g:e,t:i,b:s,dt:r}=n,a=n.m,o=1.12,l=.36,c=n.mot("fart",xe(n.v,5),7),u=.9,f=Al(n,u),h=[0,1.44,0],d=[0,H(u),_(u)];ki(n,"jubla")&&(a.vill=0);let m=a.u??0,v=ui(n,"u",o,n.v>.2||a.vill>0),g=a.u||0;v&&a.upp&&(a.ned=0),(g===0||m===0||v)&&(a.upp=g>0&&a.vill>0?1:0,a.upp&&(a.vill=0));let p=a.upp;(p?m<.52&&g>=.52:m<.46&&g>=.46)&&(p?t.tramp=(t.tramp||0)+1:n.ner()),a.ned=(a.ned??9)+r,s.y+=-.06+.04*_(i*.95)*n.l+.62*(1-it((a.ned-.2)/1)),a.v=(a.v??0)+r*(.16+.22*e+n.mot("virv",p?1.5:0,8));let x=it(e*1.4)*c*o,b=.1*(1-l)*x+(p?0:(l-1)*g*x),y=f.map(N=>N*b),S=p?Zt(y,d,.62):Zt(y,f,(1-l)*x);if(p){let N=.62*cs(g,.3,.52);for(let B=0;B<3;B++)y[B]+=d[B]*N}let E=Ns(n),w=(N,B,Y,Q,lt,pt=S)=>{let Z=N<.5,st=Z?it(N/.5):1-it((N-.5)/.5),tt=Z?y:pt,at=B[0],xt=B[1]-1.44,Et=Ne(at,xt)*(1-.94*st),Pt=ze(xt,at)+(Z?2:-2)*st,he=Qt(hn((Z?2:-2)*st),Q),Vt=Zt([H(Pt)*Et+h[0],h[1]+_(Pt)*Et,B[2]-lt*st],tt);return[Zt(Vt,Be(he,oe(Y,B))),he,1-.9*st]};a.dyk=(a.dyk??1)+r*n.l;let A=Lt(a.dyk/2.6);a.dn??(a.dn=A);let M=a.de||0;if(g===0&&!M&&A!==a.dn&&(a.dn=A,a.dr=A*4%9,M=1e-4),g===0&&(a.uf=0),M){let N=r*(.67+5*xe(1,g/.1));M=g>0&&M<.5?xe(.499,M+N):M+N,M>=1&&(M=0,a.uf=g)}for(let N=0;N<9;N++){let B="ring"+N,Y=pe(n,B),Q=zs(n,B),lt=hn(a.v),pt=Zt(h,Be(lt,oe(Q,h))),Z=Qt(lt,Qt(pi(.12*_(i*.8+N*1.7)),un(.12*_(i*.7+N*2.3)))),st=Zt(pt,Be(lt,oe(Y,Q))),tt=p?.1+.014*N:.22+.036*N,at=tt+(p?.72:.34),xt=N===a.dr?Wt(tt,a.uf):tt,Et=kt((g-xt)/(at-xt)),Pt=S;M&&N===a.dr&&(M>=.5?(Et=M,Pt=y):Et>=.5?M=0:Et=Wt(Et,M));let[he,Vt,Ce]=w(Et,pt,st,Z,.55,Pt);E(B,he,Vt),n.S(B,Ce)}a.de=M;let T=p?kt((g-.2)/.66):kt((g-.36)/.34),[C,,P]=w(T,zs(n,"huvud"),pe(n,"huvud"),un(0),.7);E("huvud",C,null),n.S("huvud",P),Ft(n,"huvud",.8),Mn(n,"bit").forEach((N,B)=>{let Y=p?kt((g-.12-.012*B)/.7):kt((g-.26-.03*B)/.3),Q=hn(a.v*1.6),lt=zs(n,N),pt=Zt(h,Be(Q,oe(lt,h)),1+.06*_(i*.9+B)),[Z,st,tt]=w(Y,pt,Zt(pt,Be(Q,oe(pe(n,N),lt))),Qt(Q,un(i*.5+B)),.4);E(N,Z,st),n.S(N,tt)});let R=p?g<.52?1-.92*cs(g,.28,.5):0:1-cs(g,.46,.72),U=p?g<.52?0:.08+.92*cs(g,.53,.74):cs(g,.24,.42),L=g<(p?.52:.72),z=L?R:p?U:1,X=L?y:S;E("himmel",Zt(pe(n,"himmel"),X),hn(a.v*.35)),n.S("himmel",Wt(.02,z)),n.F("himmel",0,0,.76*(1-z)),a.hal=g===0?[{x:y[0],y:y[1],z:y[2],r:1,s:1,ny:0}]:[{x:y[0],y:y[1],z:y[2],r:R,s:R>.02?1+.8*(1-R):0,ny:p?0:.35*(1-R)},{x:S[0],y:S[1],z:S[2],r:U,s:U>.02?1+.9*(1-cs(g,.4,.85)):0,ny:p?0:1-cs(g,.76,.96)}],a.lins={x:X[0],y:X[1],z:X[2],k:n.mot("lins",(1-.72*e)*(g===0?1:1-cs(g,.1,.28)+cs(g,.84,1)),9)}},vinka(n,t,e){n.b.rz+=.16*_(e*6.5)*t,n.m.v+=n.dt*2.6*t}}},Nd={radium:{slut:2.4,gor(n,t,e,i){t.m.jub=it((e-.18)/.25)*(1-it((e-1.55)/.6)),n.hopp+=.4*it((e-.22)/.5)*(1-it((e-1.45)/.8))-.05*i.samla}},sunstone:{slut:2.35,gor(n,t,e,i){let s=t.m,r=i.kast(.34,1.3,e);s.jy=-.3*i.samla-.24*i.knyck(1.28,1.38,1.75,e),s.jh=r,n.hopp+=.72*r,s.jf=it((e-.36)/.25)*(1-it((e-1.15)/.5)),i.land(1.3,.9),i.nar(1.3)&&(s.flamma=1,(s.ringar||(s.ringar=[])).push(...(s.fot||[]).map(a=>({x:a[0],y:0,z:a[2],k:1.3,golv:1}))))}},stjarnbild:{slut:2.5,gor(n,t,e,i){let s=t.m,r=i.kast(.3,1.55,e);s.jy=-.18*i.samla-.12*i.knyck(1.53,1.64,1.95,e),n.hopp+=.8*r,s.js=it((e-.32)/.35)*(1-it((e-1.15)/.42)),s.vagljus=it((e-.3)/.2)*(1-it((e-1.9)/.4)),s.vagt=(e-.35)*1.15%1.05,i.nar(1.55)&&(s.tand=[1,1,1,1],n.tramp=(n.tramp||0)+1)}},nebula:{slut:2.45,gor(n,t,e,i){let s=i.kast(.34,1.22,e),r=i.knyck(0,.24,.42,e),a=it((e-.3)/.22)*(1-it((e-1.62)/.6)),o=it((e-.36)/.8);t.m.jv=a,n.hopp+=.62*s,n.luft=s,n.huk+=.75*i.knyck(1.2,1.31,1.62,e),i.land(1.22,1.25),t.b.ry+=Mt*o,t.b.rx+=.14*r;for(let[l,,c]of be)t.R("over"+l,.25*r,0,c*(-.34*r+.1*a)),t.R("nedre"+l,0,0,c*(.55*r-.22*a+.16*_(e*13)*a)),t.R("lag"+l,.3*r-.35*a,0,c*(-.2*r+1.05*a)),t.R("hand"+l,-.3*a,0,c*(.95*a+.16*_(e*13-1)*a));t.R("topp",.2*r-.1*a,0,.1*_(e*11)*a),t.R("huvud",.16*r-.14*a,0,0)}},pulsar:{slut:2.5,gor(n,t,e,i){t.m.jv=it((e-.2)/.5)*(1-it((e-1.35)/.9)),n.hopp+=.34*t.m.jv-.05*i.samla}},galaxy:{slut:2.5,gor(n,t,e,i){t.m.jv=it((e-.18)/.45)*(1-it((e-1.35)/.8)),n.hopp+=.36*t.m.jv-.05*i.samla,t.b.ry+=Mt*it((e-.45)/1.05)}},antimatter:{slut:2.7,gor(n,t,e,i){let s=t.m,r=it((e-.26)/.56),a=it((e-1.62)/.56);s.jt=a<1?q*(r+a):0,s.jy=.1*i.samla-.1*i.knyck(.8,.9,1.12,e)+.1*i.knyck(1.42,1.58,1.8,e),s.ja=it((e-.62)/.28)*(1-it((e-1.55)/.3)),(i.nar(.82)||i.nar(2.18))&&(n.tramp=(n.tramp||0)+1,(s.ringar||(s.ringar=[])).push({x:-.25,y:2.47,z:.05,k:1.5},{x:.28,y:2.47,z:.12,k:1.5}))}},bigbang:{slut:2.6,gor(n,t,e,i){i.nar(.06)&&(t.m.kor=2),n.hopp+=.22*it((e-.4)/.3)*(1-it((e-2)/.5))}},wormhole:{slut:2.6,gor(n,t,e,i){i.nar(.05)&&(t.m.vill=1)}}};var{sin:hs,cos:ku,PI:us,exp:O3}=Math,Bd=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),de=n=>(n=Bd(n),n*n*(3-2*n)),Ie=(n,t,e)=>{let i=(e-n)/(t-n);return i>0&&i<1?4*i*(1-i):0},qa=(n,t,e,i)=>de((i-n)/(t-n))*(1-de((i-t)/(e-t))),py={rullsten:"hopp",sot:"nave",hall:"hopp",granit:"kasta",marmor:"snurr",droppsten:"hopp",pelare:"dunder",arg:"nave",jarn:"ring",narrguld:"hopp",fossil:"piruett",lapis:"hopp",rosen:"snurr",geod:"nave",is:"snurr",amber:"hopp",sulfur:"blom",opal:"volt",guldader:"dunder",emerald:"hopp",vismut:"nave",svartglas:"snurr",vulkan:"dunder",jade:"poppa",rubin:"dunder",nedslag:"loop",fulgurit:"hopp",brilliant:"snurr",safir:"vag",uran:"atom",moonstone:"snurr",stjarnsafir:"stjarna",norrsken:"hopp",saturnit:"snurr",komet:"loop",tomrum:"hopp",gryning:"hopp",kollaps:"virvel",...Ad,...Dd,...Nd},my={hopp:2.15,nave:2.15,dunder:2.45,snurr:2.25,kasta:2.2,ring:2.3,atom:2.3,blom:2.2,poppa:2.1,volt:1.9,piruett:2,loop:1.9,stjarna:2.2,vag:2.3,virvel:2.3};function Od(n,t,e,i){let s=py[n.id],r=s?.gor?"egen":s||"hopp",a=n.b,o=!n.S.svav,l=s?.gor?s.slut:my[r],c={vis:r,pose:"sta",eld:0,tur:null,klar:e>l},u=e-i,f=p=>u<p&&e>=p,h=qa(0,.2,.36,e),d=1-de((e-l+.55)/.5),m=(p,x)=>{o&&f(p)&&(n.studs(-2.6*x),n.tramp=(n.tramp||0)+1)},v=n.id==="gryning"||n.id==="rubin",g=(p,x)=>{for(let b of n.B.armar){let y=Math.sign(n.B.led[b].x)||1;n.r[b*3+2]+=y*p,n.r[b*3]-=x}};if(n.huk=.85*h,c.eld=Math.max(.35*de(e/.25),de((e-.24)/.14))*d,r==="egen")s.gor(n,t,e,{samla:h,av:d,land:m,nar:f,kast:Ie,knyck:qa,mj:de},c,i);else if(r==="hopp"||r==="nave"){let p=r==="nave",x=o?1:.8,b=Ie(.3,.82,e),y=Ie(.95,1.38,e);if(n.hopp+=((p?.24:.36)*b+(p?.24:.25)*y)*x,n.luft=Math.max(b,.8*y),n.huk+=.55*qa(.8,.87,1,e)+.5*qa(1.36,1.44,1.66,e),m(.82,1),m(1.38,.8),a.rx+=.17*h-.05*de((e-.26)/.12)*d,g(-.03*h,-.45*h),c.eld*=.62+.38*Math.max(b,y),c.pose=e<.22&&v?"LADDA":e<.22||e>1.62?"sta":p?e<.86?"NAVA":"NAVB":e>.78&&e<.92?"JUBNER":"JUBEL",p){let S=(de((e-.24)/.2)*(1-de((e-.8)/.2))-de((e-.86)/.2)*d)*(n.S.slar==="H"?-1:1);a.ry+=.24*S,a.rz+=.07*S}}else if(r==="dunder"){let p=n.g>.35,x=de((e-.26)/.14)*(1-de((e-.98)/.1));n.hopp+=.13*Ie(.3,.62,e)+.1*Ie(.94,1.13,e),n.luft=.5*Ie(.3,.62,e),n.huk+=p?0:.8*qa(1.06,1.16,1.52,e),m(.62,.7),a.rx+=.18*h,g(0,-.4*h),a.rz+=hs(e*44)*.014*x,n.oka+=.03*x,c.pose=e<.24&&v?"LADDA":e<.24||e>1.95?"sta":e<1.02||p?"JUBEL":e<1.4?"DUNS":"KRAFT",f(1.14)&&!p&&(n.studs(-4.2),o&&(n.tramp=(n.tramp||0)+1),n.strid?.skaka(.45))}else if(r==="snurr"){let p=de((e-.26)/.42)*(1-de((e-1.3)/.55));n.hopp+=o?.16*Ie(.3,.8,e)+.12*Ie(.92,1.3,e):.36*p-.06*h,n.luft=o?Ie(.3,.8,e):0,o&&(m(.8,.8),m(1.3,.6)),a.rx+=.1*h,g(-.06*h,-.2*h),c.pose=e<.2||e>1.55?"sta":e<.95?"VINGE":"JUBEL",c.tur={vrid:2*us*de((e-.24)/1.1),rull:0,f:0,y:0}}else if(r==="kasta"||r==="poppa"||r==="ring"||r==="blom")if(c.pose=e<.16||e>l-.45?"sta":"JUBEL",r==="kasta")n.hopp+=.1*Ie(.98,1.22,e),a.rx+=.1*h,m(1.08,.9),m(1.62,.6);else if(r==="poppa")n.hopp+=.36*Ie(.26,.76,e)+.22*Ie(.86,1.26,e),a.rz+=.18*hs((e-.26)*6.5)*de((e-.24)/.1)*(1-de((e-1.2)/.3)),m(.76,.8),m(1.26,.6);else if(r==="ring"){let p=de((e-.22)/.4)*d;n.hopp+=o?.22*Ie(.3,.76,e)+.15*Ie(.9,1.26,e):.3*p,o&&(m(.76,.8),m(1.26,.6))}else{let p=de((e-.24)/.4)*(1-de((e-1.3)/.6));n.hopp+=.3*p,c.tur={vrid:2*us*de((e-.26)/1.2),rull:0,f:0,y:0}}else if(r==="volt")n.hopp+=.7*Ie(.28,.98,e)+.16*Ie(1.1,1.44,e),m(.98,1),m(1.44,.6),c.tur={vrid:0,rull:-2*us*de((e-.28)/.7),f:0,y:0},a.rx+=.12*h;else if(r==="piruett")n.hopp+=.42*Ie(.28,.86,e)+.18*Ie(1.02,1.38,e),m(.86,1),m(1.38,.6),c.tur={vrid:2*us*de((e-.26)/.64),rull:0,f:0,y:0},a.rx+=.16*h-.1*Ie(1.02,1.38,e);else if(r==="loop"){let p=Bd((e-.24)/1.06),x=2*us*(p-.1*hs(2*us*p)/1),b=.52;c.tur={vrid:0,rull:-x,f:b*hs(x)-.1*h,y:b*(1-ku(x))-.05*h}}else if(r==="stjarna"){let p=de((e-.22)/.4)*(1-de((e-1.25)/.7));t.m.v+=i*15*p,n.hopp+=.42*p}else if(r==="atom"){let p=de((e-.18)/.4)*(1-de((e-1.3)/.75));t.m.w=(t.m.w||0)+i*11*p,n.hopp+=.34*p,a.rz+=.1*hs(e*5.2)*p}else if(r==="vag"){let p=t.m;(e<=.1||p.jp===void 0)&&(p.jp=p.p);let x=Math.floor(p.jp)+(p.jp-Math.floor(p.jp)>.3?1.5:.5);e>.1&&e<1.75&&(p.p=p.jp+(x-p.jp)*de((e-.1)/1.05));let b=de((e-.86)/.34)*(1-de((e-1.62)/.6));a.s=1+.24*b-.05*h,n.hopp+=(a.s-1)*n.B.mitt.y,c.eld*=.45+.55*b}else if(r==="virvel"){let p=de((e-.18)/.35)*(1-de((e-1.25)/.8));t.m.w=(t.m.w||0)+i*11*p,n.hopp+=.26*Ie(.3,.86,e)+.18*Ie(1,1.42,e),n.luft=Ie(.3,.86,e),n.oka+=.05*p,m(.86,1),m(1.42,.7)}return n.huk*=1-n.g,n.luft=(n.luft||0)*(1-n.g),c}function Hd(n,t,e,i,s,r,a){if(a.o.set(0,0,0),a.v=0,a.kring="x",n==="ring"){let o=4*us*de((t-.18)/1.62),l=de((t-.18)/.35)*(1-de((t-1.42)/.45)),c=1+.24*l,u=e.x-i.x,f=e.z-i.z;a.o.set((u*ku(o)+f*hs(o))*c-u,.2*l,(f*ku(o)-u*hs(o))*c-f),a.v=o,a.kring="y"}else if(n==="kasta"){let o=s===1;a.o.y=o?.92*Ie(.24,1.08,t)+.36*Ie(1.14,1.62,t):.34*Ie(.3+.05*s,.8+.05*s,t)+.18*Ie(1.1+.05*s,1.46+.05*s,t),a.v=o?2*us*de((t-.3)/.72):0}else if(n==="poppa"){let o=t-.2-.055*(s*5%r);a.o.y=1.05*(.72+.28*hs(s*2.3))*Ie(0,.8,o)+.46*Ie(.84,1.34,o),a.v=2*us*de(o/.8)*(s%2?1:-1)}else if(n==="blom"){let o=de((t-.24)/.3)*(1-de((t-1.15)/.55)),l=e.x-i.x,c=e.y-i.y,u=Math.hypot(l,c)||1;a.o.set(l/u*.3*o,c/u*.22*o+.06*o,.1*o*hs(s*2.1))}return a}var mi=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Rl=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),kl=Math.PI,Vd=Math.sin,ee=()=>new D,fs={sta:{tid:.28},vakt:{tid:.26,a:[.75,.42,-.42,.55],b:[.75,.74,.06,-.1],lut:.05,vrid:-.04},HUGG:{tid:.15,a:[1,-.66,.4,.52],b:[.85,.8,.02,-.05],lut:-.12,vrid:-.34,ner:.05},SLAG:{slag:.105,a:[1,0,0,0],mal:1,b:[.8,-.4,-.45,-.25],lut:.24,vrid:.5,fram:.08,nave:1.2},KROSS:{tid:.18,a:[1,-.22,.94,.3],b:[1,.02,.98,-.14],lut:-.16,nave:1.1},NER:{slag:.105,a:[1,0,-.1,.17],b:[1,0,-.1,-.17],mal:2,lut:.38,nave:1.18},SKOLD:{tid:.15,a:[1,.66,.26,.2],b:[1,.7,.04,-.08],lut:-.04,ner:.04},nere:{tid:.5,a:[.4,.1,-.98,.1],b:[.4,.1,-.98,-.1],lut:.32,ner:.06},JUBEL:{tid:.19,egen:1,a:[1,.06,.84,.56],b:[1,.06,.84,.56],lut:-.1,nave:1.12},LADDA:{tid:.18,egen:1,a:[1,.12,-.55,.6],b:[1,.12,-.55,.6],lut:.06},JUBNER:{tid:.13,egen:1,a:[1,.22,.42,.78],b:[1,.22,.42,.78],lut:.04,nave:1.06},NAVA:{tid:.19,egen:1,a:[1,.1,.97,.24],b:[.85,.42,-.34,.5],lut:-.08,nave:1.14},NAVB:{tid:.19,egen:1,a:[.85,.42,-.34,.5],b:[1,.1,.97,.24],lut:-.08,nave:1.14},DUNS:{slag:.12,egen:1,a:[1,.55,-.66,.36],b:[1,.55,-.66,.36],lut:.42,nave:1.16},KRAFT:{tid:.26,egen:1,a:[.9,.22,.18,.92],b:[.9,.22,.18,.92],lut:-.06,nave:1.08},VINGE:{tid:.24,egen:1,a:[1,0,.42,.92],b:[1,0,.42,.92],lut:-.04,nave:1.06}},to=Object.keys(fs),na=(n,t)=>t.map(e=>Array.isArray(e)?e.map(i=>i+n):e+n),Qe=(...n)=>({V:na("V",n),H:na("H",n)}),Cl=(n,t,e)=>Array.from({length:Math.abs(e-t)+1},(i,s)=>n+(t<e?t+s:t-s)),gy={rullsten:{V:na("V",Cl("kula",0,4)),H:na("H",Cl("kula",0,5))},sot:Qe("arm0","arm1","arm2","arm3","hand"),hall:{...Qe("over","mitt","nedre","ben"),ben:1},granit:{kast:["axelV","huvud","axelH"],ett:["axelV"],rack:1.7},marmor:Qe("arm"),droppsten:{...Qe("axel","over","hand"),ben:1},pelare:Qe("axel","over","nedre","hand"),arg:Qe("axel","over","nedre"),jarn:{kast:["bage1V","bage0V","bage1H","bage0H"],ett:["bage1V","bage0V"],rack:1.6,platt:1},narrguld:Qe("arm0","arm1","arm2","arm3","hand"),fossil:{stil:"klubba",fot:"fot",rack:1.62},lapis:{...Qe("axel","over","nedre","hand"),ben:1},rosen:{...Qe("arm","nedre"),langt:1.9},geod:{V:["axelV","overV",["nedreV","naveV","karnaV","naveVb"]],H:["axelH","overH",["nedreH","naveH"]]},is:Qe("axel","over","nedre","hand"),amber:Qe("leda","over","ledb","nedre","ledc","dropp"),sulfur:{kast:["k1","k3","k5","k0","k2","k4"],ett:["k1","k3","k5","k4"],rack:1.62},opal:{stil:"rulla",rack:1.02},guldader:Qe("axel","over","nedre","hand"),emerald:Qe("axel","over","nedre","hand"),vismut:Qe("steg0","steg1","steg2","steg3","steg4","hand"),svartglas:{...Qe("axel","over","nedre"),sker:1},vulkan:{...Qe("axel","over","nedre","hand"),slar:"H"},jade:{kast:["kula6","kula4","kula7","kula5","kula1","kula0","kula2","kula3"],ett:["kula6","kula4","kula7","kula5"],rack:1.7},rubin:Qe("axel","over","nedre","hand"),nedslag:{stil:"dyk",nos:"huvud",rack:1.25,still:1},fulgurit:Qe("axel","over","under","hand"),brilliant:Qe("lank0","lank1","lank2","lank3","lank4","hand"),safir:{stil:"vag",rack:1.22,vrid:-.5,hel:["bal","huvud","fot","skum"]},uran:{kast:["sten3","sten1","sten5","sten0","sten4","sten2"],ett:["sten3","sten1","sten5"],rack:1.66},moonstone:Qe("mane0","mane1","mane2","mane3","mane4"),stjarnsafir:{stil:"snurra",rack:1.12},norrsken:{V:["armV0","armV1","armV2"],H:["armH0","armH1","armH2"],sker:1,langt:1.35},saturnit:Qe("mane0","mane1","mane2","mane3","mane4","mane5"),komet:{stil:"dyk",nos:"huvud",rack:1.05},tomrum:{V:["berg5","berg4","berg3","berg2","berg1","berg0"],H:["berg7","berg8","berg11","berg12","berg13","berg14"],ben:1,bort:["hal"]},gryning:Qe("axel","over","nedre","hand0","hand1"),kollaps:{V:na("V",[...Cl("spiral",0,5),"hand","spets"]),H:na("H",[...Cl("spiral",0,5),"hand","spets"]),ben:1}},vy=ee(),xy=ee(),fr=ee(),Vi=ee(),yy=ee(),_y=ee(),by=ee(),xn=ee(),Ge=ee(),eo=ee(),Bs=ee(),Gd=ee(),dr=new Ze,Wd=new Ze,My=new Ze,Ci=new Ct,Pi=new Ct,Sy=ee().set(-1,0,0),Ey=ee().set(0,1,0),Y3=ee(),$3=new Ze;function Cu(n,t,e,i){let s=Math.acos(mi(n.dot(t),-1,1)),r=Math.sin(s);return r<.001?i.copy(s>1.5&&e<.5?n:t):i.set(0,0,0).addScaledVector(n,Math.sin((1-e)*s)/r).addScaledVector(t,Math.sin(e*s)/r)}function jd(n,t){if(!t)return null;let e=t.map(u=>(Array.isArray(u)?u:[u]).map(f=>n.nr[f]).filter(f=>f!==void 0)).filter(u=>u.length),i=e.length;if(!i)return null;let s=e.map(u=>n.lada[u[0]].mitt),r=e.map((u,f)=>{let h=ee();return i>1?h.copy(s[Math.min(i-1,f+1)]).sub(s[Math.max(0,f-1)]):h.copy(s[0]).sub(n.led[u[0]]),h.length()<.08&&h.set(Math.sign(s[f].x)||1,-.6,0),h.normalize()}),a=[],o=[];e.forEach((u,f)=>{let h=1e9,d=-1e9;for(let m of u){let v=n.stod[m];for(let g=0;g<v.length;g+=3){let p=(v[g]+n.led[m].x-s[f].x)*r[f].x+(v[g+1]+n.led[m].y-s[f].y)*r[f].y+(v[g+2]+n.led[m].z-s[f].z)*r[f].z;h=Math.min(h,p),d=Math.max(d,p)}}a.push((d-h)/2),o.push((d+h)/2)});let l=e.map((u,f)=>f?Math.max(-.6*Math.min(a[f],a[f-1]),s[f].distanceTo(s[f-1])-a[f]-a[f-1]):0),c=a.reduce((u,f,h)=>u+2*f+l[h],0);return{g:e,n:i,t:r,h:a,o,glapp:l,L:c,c:e.map(ee),r:e.map(ee),vikt:l.map((u,f)=>f||i===1?1:.55)}}var Pl=class{constructor(t){let e=t.B,i=e.n,s=this.S=gy[t.id]||{};this.c=t,this.n=i,t.strid=this;let r=s.slar==="H"?["H","V"]:["V","H"];this.A=jd(e,s[r[0]]),this.B=jd(e,s[r[1]]),this.pose="sta",this.w=Object.fromEntries(to.map(a=>[a,a==="sta"?1:0])),this.w0={...this.w},this.pt=0,this.nr=1,this.e=1,this.th=.65,this.sk=1,this.mal=ee().set(1,1.1,.1),this.lut=0,this.f=ee(),this.kh=ee(),this.v=ee(),this.flyg=ee(),this.snurr=0,this.snurrV=0,this.t=0,this.ras=null,this.rasT=0,this.D=new Float32Array(i*3),this.V=new Float32Array(i*3),this.R=new Float32Array(i*3),this.O=new Float32Array(i*3),this.lugn=!0,this.kast=(s.kast||[]).map((a,o)=>({i:e.nr[a],j:o,ett:(s.ett||s.kast).indexOf(a),o:ee(),o0:ee(),v:0,ax:ee().set(Math.sin(o*2.1),Math.cos(o*1.3),Math.sin(o*3.7+1)).normalize()})).filter(a=>a.i!==void 0),this.hel=new Set((s.hel||[]).map(a=>e.nr[a])),this.karna=new D(e.mitt.x,t.S.karna??e.mitt.y,0),this.nos=s.nos?e.nr[s.nos]:-1,this.fot=s.fot?e.lada[e.nr[s.fot]].mitt.clone().setY(0):null,this.vatten=0}hall(t){if(t!==this.pose){this.pose=t,this.pt=0,this.nr++,this.e=0,Object.assign(this.w0,this.w);for(let e of this.kast)e.o0.copy(e.o)}}hit(t,e,i,s=0){let r=s?1:1/this.sk;return ee().copy(this.f).multiplyScalar(t*r).addScaledVector(this.kh,i*r).setY(e*r)}fronten(t,e){let i=this.c,s=i.B,r=i.info.skala,a=new Set(this.S.ben?[]:[...this.A?.g.flat()||[],...this.B?.g.flat()||[]]),o=0;for(let l=0;l<this.n;l++){if(a.has(l)||s.los[l]||s.ligger[l])continue;let c=i.delM[l].matrixWorld.elements,u=s.stod[l],f=s.led[l];for(let h=0;h<u.length;h+=3){let d=(u[h]+f.x)/r,m=(u[h+1]+f.y)/r,v=(u[h+2]+f.z)/r,g=c[1]*d+c[5]*m+c[9]*v+c[13];g<.35||g>1.75||(o=Math.max(o,(c[0]*d+c[4]*m+c[8]*v+c[12]-t)*e))}}return o}get stangd(){return this.w.HUGG+this.w.SLAG+this.w.KROSS+this.w.NER+this.w.SKOLD>.4}stot(t,e,i=1){let{c:s,V:r,O:a}=this,o=s.B;this.lugn=!1;for(let l=0;l<this.n;l++){this.mitten(l,xn),Ge.copy(xn).sub(t);let c=Ge.length(),u=i*(.35+1.15*Math.exp(-c*c/.9))*(o.los[l]?1.3:1)*(.75+.5*Math.random())*(this.hel.has(l)?.12:1);Ge.multiplyScalar(1/Math.max(c,.25));let f=l*3;r[f]+=(e.x*2.7+Ge.x*3.2+(Math.random()-.5)*1.6)*u,r[f+1]+=(e.y*2.7+Ge.y*3+.9+(Math.random()-.5)*1.4)*u,r[f+2]+=(e.z*2.7+Ge.z*3.2+(Math.random()-.5)*1.8)*u;for(let h=0;h<3;h++)a[f+h]+=(Math.random()-.5)*15*u}}skaka(t=1){let{V:e,O:i}=this;this.lugn=!1;for(let s=0;s<this.n;s++){this.mitten(s,xn);let r=t*(this.hel.has(s)?.1:1)*(.4+.5*xn.y),a=s*3;e[a]+=(Math.random()-.5)*1.2*r+xn.x*.8*r,e[a+1]+=(1.3+Math.random()*1)*r,e[a+2]+=(Math.random()-.5)*1.2*r;for(let o=0;o<3;o++)i[a+o]+=(Math.random()-.5)*5*r}}mitten(t,e){let i=this.c.B,s=i.lada[t].mitt,r=i.led[t];return this.G&&!this.c.B.ligger[t]?e.copy(this.senast[t]):e.copy(s)}fore(t,e){this.ras&&this.ras.steg(e),this.t+=e;let{w:i,S:s,c:r}=this,a=fs[this.pose];this.pt+=e;let o=mi(this.pt/(a.slag?this.slagtid||a.slag:this.lyfttid&&this.pose==="HUGG"?this.lyfttid:a.tid)),l=this.e=a.slag?Math.pow(o,1.6):o*o*(3-2*o);for(let c of to)i[c]=this.w0[c]*(1-l)+(c===this.pose?l:0);if(s.stil==="vag"&&this.ras){let c=t.m,u=Math.floor(c.p);this.lagd??(this.lagd=u+(c.p-u>.82?1.8:.8)),c.p=Rl(c.p,this.lagd,6,e),r.vagfas=c.p}else if(s.stil==="vag"&&this.jub)this.vatten=null,r.vagfas=t.m.p;else if(s.stil==="vag"){let c=t.m,u=Math.floor(c.p),f=c.p-u,h=i.HUGG>.5?.46:i.SLAG>.3?.665:i.KROSS>.5?.5:i.NER>.3?.7:null;this.vatten=h,h!==null?c.p=f>h+.12?c.p+e*1.6:Rl(c.p,u+h,this.pose==="SLAG"||this.pose==="NER"?26:9,e):f>.56&&(c.p+=e*.85),r.vagfas=c.p}this.nos>=0&&r.id==="komet"&&t.R("is0",0,0,-1.15*(i.SLAG+i.NER)-.55*(i.HUGG+i.KROSS)),s.stil==="snurra"&&(t.m.v+=e*(i.HUGG*-5+i.SLAG*30+i.KROSS*9+i.NER*34))}efter(t,e,i){this.dt=i;let{c:s,S:r,w:a,n:o,f:l,kh:c,karna:u}=this,f=s.B;this.G=t,this.senast||(this.senast=Array.from({length:o},ee)),l.set(Math.cos(this.th),0,Math.sin(this.th)),c.set(-Math.sin(this.th),0,Math.cos(this.th));let h=0,d=0,m=0,v=0;for(let B of to){let Y=fs[B],Q=a[B];h+=Q*(Y.lut||0),d+=Q*(Y.vrid||0),m+=Q*(Y.ner||0),v+=Q*(Y.fram||0)}let g=this.T||(this.T=ee());g.copy(l).multiplyScalar(this.mal.x).addScaledVector(c,this.mal.z),g.y+=this.mal.y,g.multiplyScalar(1/this.sk);let p=a.SLAG+a.NER,x=Ci.identity(),b=!s.S.svav,y=Gd.copy(this.fot||u);!this.fot&&b&&r.stil!=="rulla"&&(y.y=0);let S=0;this.flygmal||(this.flygmal=ee());let E=this.flygmal.set(0,0,0);if(r.stil==="klubba")h=-.34*a.HUGG+1.02*a.SLAG-.42*a.KROSS+1.1*a.NER-.1*a.SKOLD+.05*a.vakt+.45*a.nere,d*=.35;else if(r.stil==="rulla"){let B=this.pose==="HUGG"?-9:this.pose==="SLAG"?30:this.pose==="KROSS"?13:this.pose==="NER"?20:null;if(B!==null)this.snurrV=Rl(this.snurrV,B,9,i);else{this.snurrV=Rl(this.snurrV,0,9,i);let Y=Math.round(this.snurr/(2*kl))*2*kl;this.snurr+=(Y-this.snurr)*(1-Math.exp(-6*i))}this.snurr+=this.snurrV*i,S=this.snurr,h=0,d=0,E.addScaledVector(l,-.12*a.HUGG+.1*p)}else r.stil==="snurra"?(h*=.5,d=-.3*(a.HUGG+a.KROSS)-.15*p,E.addScaledVector(l,-.3*a.HUGG+.12*p),E.y+=.15*a.HUGG-.3*a.SLAG+.35*a.KROSS-.45*a.NER):r.stil==="dyk"?(h=s.id==="komet"?.25*a.HUGG+1.05*a.SLAG+.1*a.KROSS+1.25*a.NER:.3*(1-a.sta-a.nere)-.25*a.HUGG-.05*a.SLAG-.4*a.KROSS-.35*a.NER,d*=.2,E.addScaledVector(l,-.45*a.HUGG-.2*a.KROSS),E.y+=.45*a.HUGG+.6*a.KROSS,p>.02&&(this.nosen||(this.nosen=ee()),E.addScaledVector(xn.copy(g).sub(this.nosen).clampLength(0,1.5),p))):r.stil==="vag"?(h=-.1*a.HUGG+.06*a.SLAG-.12*a.KROSS+.05*a.NER,d=0,E.addScaledVector(l,-.12*a.HUGG+.22*p)):this.kast.length&&(h*=.8,d*=.5);this.flyg.lerp(E,1-Math.exp(-(fs[this.pose].slag?95:14)*i));let w=h+this.lut+(r.stil==="dyk"||r.stil==="klubba",0);x.makeTranslation(y.x+l.x*v+this.flyg.x,y.y+this.flyg.y-m,y.z+l.z*v+this.flyg.z),w&&x.multiply(Pi.makeRotationAxis(xn.copy(c).negate(),w));let A=d+(r.vrid||0)*(this.vand??1)*(s.sned??1);A&&x.multiply(Pi.makeRotationY(A)),S&&x.multiply(Pi.makeRotationAxis(xn.copy(c).negate(),S)),x.multiply(Pi.makeTranslation(-y.x,-y.y,-y.z)),e.premultiply(x);for(let B=0;B<o;B++)f.ligger[B]||t[B].premultiply(x);if(this.nos>=0){let B=f.lada[this.nos].mitt,Y=f.led[this.nos];this.nosen||(this.nosen=ee()),this.nosen.set(B.x-Y.x,B.y-Y.y,B.z-Y.z).applyMatrix4(t[this.nos]).sub(this.flyg)}let M=this.arm(this.A,t,"a",g,i),T=this.arm(this.B,t,"b",g,i),C=1e3,P=1e3,R=1e3,U=this.A?.alla,L=this.B?.alla;for(let B=0;B<o;B++)if(f.fast[B]){let Y=t[B].elements,Q=f.stod[B],lt=1e3;for(let pt=0;pt<Q.length;pt+=3)lt=Math.min(lt,Y[1]*Q[pt]+Y[5]*Q[pt+1]+Y[9]*Q[pt+2]+Y[13]);U?.has(B)?P=Math.min(P,lt):L?.has(B)?R=Math.min(R,lt):C=Math.min(C,lt)}let z=(B,Y)=>{let Q=mi(Y/.5),lt=Q*Q*(3-2*Q);return B>C?1e3:B+(C>900?1e3:C-B)*lt};r.stil!=="snurra"?C=Math.min(C,z(P,M),z(R,T)):C=Math.min(C,P,R),r.stil==="vag"&&(C=.02),r.stil==="snurra"&&(this.varv||(this.varv=Math.max(...f.stod.flatMap((B,Y)=>{let Q=[];if(f.fast[Y])for(let lt=0;lt<B.length;lt+=3)Q.push(Math.hypot(B[lt]+f.led[Y].x-u.x,B[lt+1]+f.led[Y].y-u.y));return Q}))),C=xn.copy(u).applyMatrix4(e).y-this.varv*.97);let X=-C+(s.hopp||0)+(s.sprang||0)+((s.flyger||s.rest>.001)&&s.rest||0)+(s.b.y||0),N=C>900?0:b&&!r.stil?r.ben?Math.max(0,X):X:Math.max(0,.02-C);if(N){e.elements[13]+=N;for(let B=0;B<o;B++)f.ligger[B]||(t[B].elements[13]+=N)}M>.001?this.stracka(this.A,t,M,this.ta,p):this.A&&(this.A.nyss=!0),T>.001?this.stracka(this.B,t,T,this.tb,a.NER):this.B&&(this.B.nyss=!0);for(let B of this.kast)f.ligger[B.i]||this.kasta(B,t[B.i],f.lada[B.i].mitt,f.led[B.i],g,i,t);this.lugn||this.fjadra(i);for(let B=0;B<o;B++)f.ligger[B]||this.lagg(B,t[B]);this.vand_(t,e,i);for(let B=0;B<o;B++){let Y=f.lada[B].mitt,Q=f.led[B];this.senast[B].set(Y.x-Q.x,Y.y-Q.y,Y.z-Q.z).applyMatrix4(t[B])}}vand_(t,e,i){let s=this.turmal,r=this.tur;if(s)r=this.tur||(this.tur={vrid:0,rull:0,f:0,y:0}),Object.assign(r,s);else if(r){let h=1-Math.exp(-9*i);for(let d of["vrid","rull"])r[d]+=(Math.round(r[d]/(2*kl))*2*kl-r[d])*h;if(r.f-=r.f*h,r.y-=r.y*h,Math.abs(Vd(r.vrid))+Math.abs(Vd(r.rull))+Math.abs(r.f)+Math.abs(r.y)<.001){this.tur=null;return}}if(!r)return;let{f:a,kh:o}=this,l=(this.turk||(this.turk=ee())).copy(this.karna).applyMatrix4(e),c=this.c.B,u=Ci.makeTranslation(l.x+a.x*r.f,l.y+r.y,l.z+a.z*r.f);r.vrid&&u.multiply(Pi.makeRotationY(r.vrid));let f=(this.turL||(this.turL=new Ct)).copy(u).multiply(Pi.makeTranslation(-l.x,-l.y,-l.z));r.rull&&u.multiply(Pi.makeRotationAxis(xn.copy(o).negate(),r.rull)),u.multiply(Pi.makeTranslation(-l.x,-l.y,-l.z)),e.premultiply(u);for(let h=0;h<this.n;h++)c.ligger[h]||t[h].premultiply(c.los[h]?f:u)}mark(t,e,i){let s=this.c.B;for(let o of this.kast)o.i===t&&this.kasta(o,e,s.lada[t].mitt,s.led[t],this.T,i,null);this.lagg(t,e);let r=s.lada[t].mitt,a=s.led[t];this.senast[t].set(r.x-a.x,r.y-a.y,r.z-a.z).applyMatrix4(e)}arm(t,e,i,s,r){var T;if(!t)return 0;t.alla||(t.alla=new Set(t.g.flat()));let{w:a,S:o,f:l,kh:c}=this,u=t.g[0][0],f=(this[T="t"+i]||(this[T]=ee())).set(0,0,0),h=this.c.B;for(let C=0;C<t.n;C++){let P=t.g[C][0],R=h.lada[P].mitt,U=h.led[P];t.c[C].set(R.x-U.x,R.y-U.y,R.z-U.z).applyMatrix4(e[P]),t.r[C].copy(t.t[C]).transformDirection(e[P])}let d=this.ax||(this.ax=ee()),m=t.n-1;d.copy(t.c[0]).addScaledVector(t.r[0],t.o[0]-t.h[0]);let v=0,g=xy.copy(t.c[m]).addScaledVector(t.r[m],t.o[m]+t.h[m]).sub(d),p=vy.copy(g),x=Math.min(t.L,1.15/this.sk);for(let C of to){let P=fs[C],R=P[i];if(!(!R||o.ben&&(C==="vakt"||C==="nere"||C==="SKOLD"||i==="b"&&(C==="HUGG"||C==="SLAG")))&&(o.sker&&C==="HUGG"&&i==="a"&&(R=[1,-.42,.95,.4]),o.sker&&C==="vakt"&&(R=i==="a"?[.55,-.2,.1,.75]:[.55,.55,.45,-.1]),v+=a[C]*R[0],C===this.pose))if(P.egen){let U=t.sida??(t.sida=Math.sign(h.lada[t.g[m][0]].mitt.x)||1),L=Math.min(t.L,1.7/this.sk);p.set(U*R[3]*L,R[2]*L,R[1]*L)}else P.mal===2||P.mal===1&&i==="a"?p.copy(s).addScaledVector(c,R[3]).sub(d).setY(s.y+R[2]-d.y):p.set(0,R[2]*x,0).addScaledVector(l,R[1]*x).addScaledVector(c,R[3]*x)}t.nr!==this.nr&&(t.nr=this.nr,(t.D0||(t.D0=ee())).copy(t.W>.05?t.D:g)),t.D||(t.D=ee()),t.W=v;let b=this.e,y=t.D0.length()||.001,S=p.length()||.001,E=Vi.copy(t.D0).multiplyScalar(1/y),w=yy.copy(p).multiplyScalar(1/S),A=(1-E.dot(w))/2;this.pose==="SLAG"&&i==="b"?fr.copy(c).multiplyScalar(-.35).setY(-.94):fs[this.pose].egen?fr.set((t.sida||1)*.55,.35,.6).normalize():fr.copy(l).multiplyScalar(.75).addScaledVector(c,i==="a"?.35:-.35).setY(.62);let M=fr.multiplyScalar(1.6*A).add(E).add(w).normalize();return Cu(Cu(E,M,b,_y),Cu(M,w,b,by),b,t.D).multiplyScalar(y+(S-y)*b),f.copy(d).add(t.D),Math.min(1,v)}stracka(t,e,i,s,r){let a=ee().copy(t.c[0]).addScaledVector(t.r[0],t.o[0]-t.h[0]),o=ee().copy(s),l=eo.copy(o).sub(a),c=t.L,u=l.length(),f=c*(this.S.langt??(t.n===1?2.4:1.9));u>f&&(o.copy(a).addScaledVector(l,f/u),u=f),u=Math.max(u,.05);let h=Math.max(0,u-c),d=Math.sqrt(Math.max(0,c*c-u*u)/5),m=ee().copy(a).add(o).multiplyScalar(.5);fs[this.pose].egen?Ge.set((t.sida||1)*.3,-.55,.75):(Ge.copy(this.kh).multiplyScalar(.75).addScaledVector(this.f,-.35),Ge.y-=.55*(1-r)),Ge.addScaledVector(l,-Ge.dot(l)/(u*u));let v=Ge.length();if(v<.5&&(Vi.copy(this.f).multiplyScalar(.3).addScaledVector(this.kh,.2).setY(-1),Vi.addScaledVector(l,-Vi.dot(l)/(u*u)),Ge.addScaledVector(Vi,(.5-v)*2.4)),Ge.normalize(),t.nyss||!t.eb)(t.eb||(t.eb=ee())).copy(Ge);else{let A=t.eb.addScaledVector(l,-t.eb.dot(l)/(u*u));A.length()<.05&&A.copy(Ge),A.normalize();let M=A.dot(Ge);if(M<.999){let T=Math.acos(mi(M,-1,1)),C=T*(1-Math.exp(-11*(this.dt||.016)));Vi.copy(Ge).addScaledVector(A,-M),Vi.length()<.05&&Vi.crossVectors(l,A),A.multiplyScalar(Math.cos(C)).addScaledVector(Vi.normalize(),Math.sin(C)).normalize()}}m.addScaledVector(t.eb,2*d);let g=14,p=this.tab||(this.tab=new Float32Array(g+1)),x=0,b=A=>(1-A)*(1-A),y=(A,M)=>M.copy(a).multiplyScalar(b(A)).addScaledVector(m,2*A*(1-A)).addScaledVector(o,A*A);y(0,xn);for(let A=1;A<=g;A++)y(A/g,Ge),x+=xn.distanceTo(Ge),p[A]=x,xn.copy(Ge);let S=0,E=t.vikt.reduce((A,M)=>A+M,0),w=c+h;for(let A=0;A<t.n;A++){S+=t.glapp[A]+h*t.vikt[A]/E+t.h[A];let M=mi(S/w)*x;S+=t.h[A];let T=1;for(;T<g&&p[T]<M;)T++;let C=(T-1+mi((M-p[T-1])/Math.max(1e-5,p[T]-p[T-1])))/g;y(C,xn),Bs.copy(m).sub(a).multiplyScalar(1-C).addScaledVector(Ge.copy(o).sub(m),C).normalize(),xn.addScaledVector(Bs,-t.o[A]);let P=(t.Q||(t.Q=t.g.map(()=>new Ze)))[A];this.S.sker||i<.03||t.nyss?(fr.copy(t.r[A]).add(Bs).addScaledVector(this.kh,.6).normalize(),this.S.sker?P.setFromUnitVectors(t.r[A],Bs):P.setFromUnitVectors(t.r[A],fr).premultiply(My.setFromUnitVectors(fr,Bs)),P.w<0&&P.set(-P.x,-P.y,-P.z,-P.w)):P.premultiply(dr.setFromUnitVectors(Vi.copy(t.r[A]).applyQuaternion(P),Bs));let R=Math.acos(mi(P.w,-1,1)),U=Math.sin(R),L=U<1e-4?0:Math.sin(i*R)/U;Wd.set(P.x*L,P.y*L,P.z*L,U<1e-4?1:Math.cos(i*R));let z=t.c[A],X=1+(A===t.n-1?this.nave()*i:0);Ci.compose(Ge.copy(z).lerp(xn,i),Wd,eo.setScalar(X)).multiply(Pi.makeTranslation(-z.x,-z.y,-z.z));for(let N of t.g[A])e[N].premultiply(Ci)}t.nyss=!1}nave(){let t=0;for(let e of to)t+=this.w[e]*((fs[e].nave||1)-1);return t}kasta(t,e,i,s,r,a,o){let{w:l,f:c,kh:u,karna:f,pose:h}=this,d=xn.set(i.x-s.x,i.y-s.y,i.z-s.z).applyMatrix4(e),m=Ge.set(0,0,0),v=this.kast.length,g=t.j/v*6.283+this.t*2.2,p=t.ett>=0,x=this.S.ett?.length||v,b=.3;if(h==="HUGG"&&p){let P=(t.ett-(x-1)/2)*.34;m.copy(f).addScaledVector(c,-.7-.08*t.ett).addScaledVector(u,.55+.1*Math.cos(t.j*2)).setY(f.y+.45+P).sub(d),b=.16}else if(h==="SLAG"&&p)m.copy(r).addScaledVector(u,Math.sin(t.ett*2.4)*.13).addScaledVector(c,-.1-.1*t.ett),m.y+=Math.cos(t.ett*2.4)*.13,m.sub(d);else if(h==="KROSS")m.set(f.x+Math.cos(g)*.55,f.y+1.25+.1*Math.sin(g*2),Math.sin(g)*.55).sub(d),b=.22;else if(h==="NER")m.copy(r).addScaledVector(u,Math.sin(t.j*2.4)*.3).addScaledVector(c,Math.cos(t.j*2.4)*.24-.05),m.y+=.05*(t.j%3)-.15,m.sub(d);else if(h==="SKOLD"){let P=(t.j+.5)/v*6.283;m.copy(f).addScaledVector(c,.72).addScaledVector(u,Math.cos(P)*.42).setY(f.y+Math.sin(P)*.55).sub(d),b=.17}let y=t.o.x,S=t.o.y,E=t.o.z,w=fs[h],A=h==="JUBEL"&&this.jub;if(A)Hd(A.vis,A.L,d,f,t.j,v,t),t.nu=t.kring==="y"?Ey:Sy;else if(w.slag&&(p||h==="NER")){let P=mi((this.pt-.01*Math.max(0,t.ett))/(this.slagtid||w.slag));t.o.lerpVectors(t.o0,m,P*(.35+.65*P))}else{let P=mi((this.pt-.008*t.j)/b);t.o.lerpVectors(t.o0,m,P*P*(3-2*P))}if(A||(t.v+=Math.hypot(t.o.x-y,t.o.y-S,t.o.z-E)*(t.nu?0:5.5)),h==="vakt"||h==="sta"){let P=Math.round(t.v/6.2832)*6.2832;t.v+=(P-t.v)*(1-Math.exp(-5*a)),t.o.lengthSq()<1e-6&&Math.abs(t.v-P)<.01&&(t.v=0,t.nu=null)}else A||(t.nu=null);if(t.o.lengthSq()<1e-7&&!t.v)return;let M=ee().copy(d);dr.setFromAxisAngle(t.nu||t.ax,this.S.platt&&!t.nu?0:t.v),this.S.platt&&!t.nu&&dr.setFromAxisAngle(u,-t.v);let T=this.c.B.lada[t.i].r*this.sk,C=1+(mi(.17/Math.max(T,.02),1,2.1)-1)*mi(t.o.length()/.4);Ci.compose(Bs.copy(M).add(t.o),dr,eo.setScalar(C)).multiply(Pi.makeTranslation(-M.x,-M.y,-M.z)),e.premultiply(Ci)}fjadra(t){let{D:e,V:i,R:s,O:r}=this,a=12.5,o=.52,l=0;for(let c=Math.min(t,.05);c>0;c-=.008){let u=Math.min(c,.008);for(let f=0;f<e.length;f++)i[f]+=(-a*a*e[f]-2*o*a*i[f])*u,e[f]+=i[f]*u,r[f]+=(-a*a*.8*s[f]-2*o*a*r[f])*u,s[f]+=r[f]*u}for(let c=0;c<e.length;c++)l+=e[c]*e[c]+i[c]*i[c]*.004;l<1e-6&&(e.fill(0),i.fill(0),s.fill(0),r.fill(0),this.lugn=!0)}lagg(t,e){if(this.lugn)return;let{D:i,R:s}=this,r=t*3,a=this.c.B.lada[t].mitt,o=this.c.B.led[t],l=xn.set(a.x-o.x,a.y-o.y,a.z-o.z).applyMatrix4(e),c=Math.hypot(s[r],s[r+1],s[r+2]);dr.identity(),c>1e-4&&dr.setFromAxisAngle(Ge.set(s[r]/c,s[r+1]/c,s[r+2]/c),c),Ci.compose(Bs.set(l.x+i[r],Math.max(l.y+i[r+1],.06),l.z+i[r+2]),dr,eo.setScalar(1)).multiply(Pi.makeTranslation(-l.x,-l.y,-l.z)),e.premultiply(Ci)}rasa(t,e=1,i=0,s=1.1){let r=this.c,a=r.B,o=r.info.skala,l=Gd.set(i,s,0),c=this.vilka=[];for(let u=0;u<this.n;u++)!(this.S.bort||[]).includes(r.info.delar[u].namn)&&!this.hel.has(u)&&c.push(u);this.ras=new bl(c.map(u=>{let f=a.led[u],h=a.stod[u],d=new Float32Array(h.length);for(let S=0;S<h.length;S+=3)d[S]=(h[S]+f.x)/o,d[S+1]=(h[S+1]+f.y)/o,d[S+2]=(h[S+2]+f.z)/o;let m=r.delM[u].matrixWorld.clone(),v=a.lada[u].mitt.clone().multiplyScalar(1/o),g=v.clone().applyMatrix4(m).sub(l),p=Math.max(.2,g.length()),x=Math.exp(-p*p/1.1),b=()=>Math.random()-.5,y=1/(.75+1.5*a.lada[u].r*this.sk);return g.multiplyScalar(1/p),{M:m,punkter:d,mitt:v,v:new D(t*(.25+1.45*x)*e+g.x*.6+b()*.9,.7+1.7*x*e+g.y*.8+Math.random()*1,g.z*.8+b()*1.3).multiplyScalar(y),w:new D(b()*9,b()*7,-t*(1.5+5*x)+b()*6).multiplyScalar(y)}})),this.start=r.delM.map(u=>u.matrixWorld.clone())}fallna(t){let e=this.c,i=e.B;if(this.hel.size){let s=mi(this.ras.t/.6),r=1-.62*s*s*(3-2*s);for(let a of this.hel)t[a].matrixWorld.premultiply(Ci.makeScale(1,r,1))}this.vilka.forEach((s,r)=>this.ras.matris(r,t[s].matrixWorld));for(let s of this.S.bort||[]){let r=i.nr[s];if(r===void 0)continue;let a=i.lada[r].mitt,o=e.info.skala,l=Math.max(1e-4,1-this.ras.t*3.2);t[r].matrixWorld.copy(this.start[r]).multiply(Ci.makeTranslation(a.x/o,a.y/o,a.z/o)).scale(eo.setScalar(l)).multiply(Ci.makeTranslation(-a.x/o,-a.y/o,-a.z/o))}}};function Yd(n){let t=n.fram*Math.PI/180,e=n.sida*Math.PI/180,i=new D(Math.sin(e),Math.cos(e)*Math.cos(t),Math.sin(t)).normalize().applyAxisAngle(new D(0,1,0),(n.vrid||0)*Math.PI/180),s=new D(1,0,0).addScaledVector(i,-i.x).normalize();return{...n,b:e,N:i,T:s,F:new D().crossVectors(s,i)}}var Fu=Yd({mitt:[0,1.64,0],fram:17,sida:-19,vrid:5,r0:1.225,r1:1.803,ruta:1.92,skala:.66,sten:["RM","vec3(0.700)"]}),wy=Yd({mitt:[0,1,0],fram:15,sida:8,r0:1.12,r1:1.8,ruta:1.92,sten:["vec3(0.0, 1.25, 0.0)","vec3(0.98, 1.0, 0.72)"]}),sa=n=>`vec3(${n.x.toFixed(6)}, ${n.y.toFixed(6)}, ${n.z.toFixed(6)})`,$d=n=>`
  const vec3 RM = vec3(${n.mitt.map(t=>t.toFixed(4)).join(", ")}), RN = ${sa(n.N)}, RT = ${sa(n.T)}, RF = ${sa(n.F)};
  #ifndef STOR
    #define STOR 1.0
  #endif
  const float R0 = ${n.r0.toFixed(3)}, R1 = ${n.r1.toFixed(3)}, VARV = 6.2831853;
  vec3 rh(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
  // En huggen bit som tumlar runt: nio plan. o: var på biten, i dess egen storlek. Ger ytans riktning och hur tjock den är just där.
  vec4 bit(vec2 o, vec3 h, float t) {
    float v = h.x * 40.0 + t * (0.5 + 1.8 * h.y), cv = cos(v), sv = sin(v), fram = 9.0, bak = -9.0; vec3 x = normalize(h - 0.4999), n1 = vec3(0.0, 0.0, 1.0);
    for (int i = 0; i < 9; i++) {
      float q = float(i), z = 1.0 - (2.0 * q + 1.0) / 9.0, w = q * 2.39996 + h.z * 6.0, s = sqrt(1.0 - z * z); vec3 n = vec3(cos(w) * s, sin(w) * s, z); n = n * cv + cross(x, n) * sv + x * dot(x, n) * (1.0 - cv);
      float d = 0.58 + 0.36 * fract(h.y * 17.0 + q * 0.618), e = d - dot(n.xy, o); if (n.z > 0.0) { float f = e / max(n.z, 0.002); if (f < fram) { fram = f; n1 = n; } } else bak = max(bak, e / min(n.z, -0.002));
    }
    return vec4(n1, fram - bak);
  }
  // Hur tät ringen är på olika avstånd: en tunn inre ring, en ljus, ett tomt mellanrum och en yttre.
  float tathet(float r) {
    float x = (r - R0) / (R1 - R0);
    return smoothstep(0.0, 0.05, x) * smoothstep(1.0, 0.93, x) * (0.34 + 0.66 * smoothstep(0.10, 0.17, x)) * (1.0 - 0.94 * smoothstep(0.525, 0.545, x) * smoothstep(0.615, 0.595, x)) * (1.0 - 0.8 * smoothstep(0.855, 0.865, x) * smoothstep(0.895, 0.885, x)) * (1.0 - 0.25 * step(0.60, x));
  }
  float runt(float r, float t) { return t * 0.090 * pow(r, -1.5); }
  // Ett lager bitar. J: från ringens plan till skärmen, Nh: rakt ut ur ringen på skärmen. Lägger bitarna ovanpå det som redan finns.
  void lager(vec2 c, mat2 J, vec2 Nh, float px, float t, float bred, float tat, vec2 stor, float fro, float fyllt, vec3 L, float sol, vec3 aura, inout vec4 ut) {
    float r = length(c), v = atan(c.y, c.x) / VARV + 0.5, k0 = floor((r - R0) / bred);
    for (int i = -1; i <= 1; i++) {
      float k = k0 + float(i), rk = R0 + (k + 0.5) * bred, fin = tathet(rk); if (fin < 0.05) continue;
      float n = floor(VARV * rk / tat), w = runt(rk, t) + rh(vec2(k, fro)).x, j0 = floor((v - w) * n);
      for (int m = -1; m <= 1; m++) {
        float j = j0 + float(m), jj = mod(j, n); vec3 h = rh(vec2(jj + fro * 57.0, k * 3.0 + fro * 13.0)), g = rh(vec2(jj + 191.0, k * 5.0 + fro * 29.0)); if (h.x > fin * fyllt) continue;
        float vv = ((j + 0.5 + (g.x - 0.5) * 0.8) / n + w - 0.5) * VARV, rr = rk + (g.y - 0.5) * bred * 0.9, s = mix(stor.x, stor.y, g.z * g.z * g.z); vec2 p = rr * vec2(cos(vv), sin(vv)), o = J * (c - p) - Nh * (h.y - 0.5) * 0.050; float d = length(o);
        if (d > s) continue;
        vec4 b = bit(o / s, fract(h * 7.31 + g * 3.7), t); float tack = clamp(b.w * s / (px * 1.6), 0.0, 1.0) * min(s / px, 1.0); if (tack <= 0.0) continue;
        float is = step(0.42, h.z), nl = dot(b.xyz, L); vec3 farg = is > 0.5 ? mix(vec3(0.70, 0.80, 0.94), vec3(0.97, 0.95, 0.90), g.x) : mix(vec3(0.24, 0.150, 0.090), vec3(0.60, 0.43, 0.27), g.y);
        vec3 ljus = farg * (sol * (max(nl, 0.0) * 1.35 + is * 0.24 * (nl * 0.5 + 0.5)) + 0.050) + aura * pow(1.0 - clamp(b.z, 0.0, 1.0), 2.0) * (0.35 + 0.5 * is);
        ljus += vec3(1.0, 0.97, 0.92) * sol * is * pow(max(dot(b.xyz, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 60.0) * 3.2; // is blänker till när den tumlar
        ut.rgb = ut.rgb * (1.0 - tack) + ljus * tack; ut.a = ut.a + tack * (1.0 - ut.a);
      }
    }
  }
  /** c: plats i ringens plan. px: hur stor en skärmpunkt är i figurens mått. L: ljuset sett från kameran. Lf: samma ljus sett från figuren. */
  vec4 ringen(vec2 c, mat2 J, vec2 Nh, float px, float t, vec3 L, vec3 Lf, vec3 aura) {
    float r = length(c); if (r < R0 - 0.09 || r > R1 + 0.09) return vec4(0.0);
    vec3 P = RM + (RT * c.x + RF * c.y) * STOR, q = (P - ${n.sten[0]}) / ${n.sten[1]}, l = Lf / ${n.sten[1]}; float s = -dot(q, l) / dot(l, l), sol = mix(1.0, 0.07, step(0.0, s) * smoothstep(1.06, 0.90, length(q + l * max(s, 0.0)))); // stenen skuggar sin egen ring
    sol *= 0.72 + 0.28 * smoothstep(-1.3, 0.9, c.y);
    // Det finaste: is som damm, i hundratals smala varv.
    float x = (r - R0) / 0.0175, k = floor(x), f = x - k, v = atan(c.y, c.x) / VARV + 0.5, damm = 0.0;
    for (int i = 0; i < 2; i++) { float kk = k + float(i), n = floor(150.0 * (0.6 + 0.4 * rh(vec2(kk, 7.0)).x)), u = (v - runt(R0 + kk * 0.0175, t)) * n, j = floor(u), g = u - j; g = g * g * (3.0 - 2.0 * g); vec3 h = rh(vec2(kk, 3.0)); damm += (i == 0 ? 1.0 - f : f) * (0.35 + 0.65 * h.x) * (0.55 + 0.45 * mix(rh(vec2(mod(j, n), kk)).x, rh(vec2(mod(j + 1.0, n), kk)).x, g)); }
    damm *= tathet(r); vec3 fg = mix(vec3(0.80, 0.62, 0.42), vec3(1.0, 0.93, 0.80), smoothstep(0.25, 0.8, damm)); float a0 = clamp(damm * 0.92, 0.0, 0.80);
    // På långt håll är bitarna mindre än en skärmpunkt. Då syns ringen som ett helt band, som genom en kikare, och bara de största bitarna för sig.
    float langt = smoothstep(0.0055, 0.0115, px), band = tathet(r); a0 = mix(a0, clamp(band * 1.15, 0.0, 0.90), langt); fg = mix(fg, mix(vec3(0.72, 0.50, 0.29), vec3(1.0, 0.92, 0.78), clamp(0.5 + 0.34 * sin(r * 41.0) + 0.26 * sin(r * 97.0 + 1.0), 0.0, 1.0)) * (0.55 + 0.50 * smoothstep(0.2, 0.9, band)), langt);
    vec4 ut = vec4((fg * (sol * 0.62 + 0.035) + aura * 0.10) * a0, a0);
    if (langt < 0.99) lager(c, J, Nh, px, t, 0.032, 0.042, vec2(0.0040, 0.0115), 3.0, 1.10 * (1.0 - langt), L, sol, aura, ut);
    lager(c, J, Nh, px, t, 0.078, 0.110, vec2(0.0110, 0.0300), 2.0, 0.95 * (1.0 - 0.75 * langt), L, sol, aura, ut);
    lager(c, J, Nh, px, t, 0.170, 0.330, vec2(0.0280, 0.0660), 1.0, 0.72 * (1.0 - 0.55 * langt), L, sol, aura, ut);
    return ut;
  }`,Z3=$d(Fu),Fl=new D,ia=new D,Ty=new D,Ay=new Ze,Ry=new D(0,1,0),Xd=new Ze,ky=new Ct,no=new D,Pu=new D,Cy=new D,Py=19*Math.PI/180;function Kd(n,t,e){let i=this.userData.fast||this,s=i.userData.c,r=i.userData.plan,a=s?s.rot.matrixWorld:i.parent.matrixWorld;s?s.plats("huvud",...r.mitt,Fl):Fl.copy(i.position).applyMatrix4(a),ia.setFromMatrixPosition(e.matrixWorld).sub(Fl);let o=Py-Math.atan2(ia.y,Math.hypot(ia.x,ia.z));no.set(Math.sin(r.b),Math.cos(r.b)*Math.cos(o),Math.sin(o)).normalize(),Pu.set(1,0,0).addScaledVector(no,-no.x).normalize(),Xd.setFromRotationMatrix(ky.makeBasis(Pu,no,Cy.crossVectors(Pu,no))),this.matrixWorld.compose(Fl,Ay.setFromAxisAngle(Ry,Math.atan2(ia.x,ia.z)).multiply(Xd),Ty.setScalar(a.getMaxScaleOnAxis()*this.material.uniforms.uStor.value))}var Zd=(n,t)=>(t.userData.ring&&(n.userData.fast=t,n.onBeforeRender=Kd),n);function Il(n,t="#ff5fd8",e=wy,i=null){let s=new dt({transparent:!0,depthWrite:!1,side:Se,blending:zn,blendSrc:bn,blendDst:ei,uniforms:{uTid:n,uSynlig:{value:1},uLjus:{value:1},uAura:{value:new ht(t)},uStor:{value:e.skala||1},uSol:{value:new D(-.52,.7,.49).normalize()}},vertexShader:`varying vec2 vC; varying vec3 vT, vF, vN, vP, vLf; uniform vec3 uSol; const vec3 T = ${sa(e.T)}, F = ${sa(e.F)}, N = ${sa(e.N)};
      void main() { vC = position.xy; vec3 p = vec3(position.x, 0.0, position.y); mat3 m = mat3(modelViewMatrix); m /= length(m[0]); vT = m[0]; vN = m[1]; vF = m[2]; vP = (modelViewMatrix * vec4(p, 1.0)).xyz; vLf = T * dot(vT, uSol) + N * dot(vN, uSol) + F * dot(vF, uSol); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`varying vec2 vC; varying vec3 vT, vF, vN, vP, vLf; uniform float uTid, uSynlig, uLjus, uStor; uniform vec3 uAura, uSol;
      #define STOR uStor
      ${$d(e)}
      void main() { vec2 w = vP.xy / -vP.z; mat2 J = mat2(vT.xy + w * vT.z, vF.xy + w * vF.z); vec2 dx = J * dFdx(vC), dy = J * dFdy(vC); float px = max(sqrt(abs(dx.x * dy.y - dx.y * dy.x)), 0.0005); vec4 r = ringen(vC, J, vN.xy + w * vN.z, px, uTid, uSol, vLf, uAura * uAura * 0.55); if (r.a < 0.004) discard; gl_FragColor = vec4(r.rgb * uLjus, r.a) * uSynlig; }`}),r=new mt(new Ue(2*e.ruta,2*e.ruta),s);return r.position.set(...e.mitt),r.userData.ring=1,r.userData.plan=e,r.userData.c=i,r.onBeforeRender=Kd,r.renderOrder=3,r.frustumCulled=!1,r}var Jd={slate:{losa:["flis"],egentakt:1,gang(n,t){let e=n.m,{g:i,t:s}=n,r=[.5,.3,.15],a=[.54,.42,.3];e.n??(e.n=0),ui(n,"u",a[e.n])&&(e.slog=s,n.ner(),e.n=n.v>.2?(e.n+1)%3:0);let o=e.u||0,l=4*o*(1-o),c=s-(e.slog??-9),u=c<3?Kt(-c*13)*_(c*34+.35)*1.25*it(c/.05)*i*[1,.75,.5][e.n]:0;t.hopp+=r[e.n]*l*i,n.b.rx+=(-.2+.16*(o<.18?.5-.82*it(o/.18):o-.5))*i,n.b.rz+=.03*_(s*2.1)*i;for(let f=0;f<8;f++){let h="p"+f;n.F(h,0,(.045*l*r[e.n]*2.2-.016*u)*i,0),n.R(h,.008*_(s*1.1-f*.5)*n.l,0,.01*_(s*.8-f*.7)*n.l),f<7&&n.M(h,0,Mt*it((o-.03-.032*f)/.7),0)}n.R("huvud",.16*i+.1*u,0,0),Ft(n),["tak0","tak1","tak2"].forEach((f,h)=>n.F(f,0,.05*l*i*(h+1)*.5,0)),n.efter("flis",.13,.05)}},chalk:{losa:["korn"],nolla:1,steg:.44,max:7.5,min:2.6,gang(n,t){let{f:e,g:i,t:s}=n,r=Nn(n,.46),a=gn(e,r.s),o=gn(e+q,r.s),l=yd(e+q,r.s),c=.46*r.k,u=a.up*i,f=n.m;n.tar=r.s;let h=f.p??0;i>.5&&l>=0&&(h>0?l>=h:l<.25)?h=xe(l,h+n.dt*3.2):h>0&&(h+=n.dt*3,h>=1&&(h=0)),f.p=h,n.F("fotV",0,.17*u,c*a.l*i),n.R("fotV",(.1*a.l-.16*u)*i,0,.05*u),n.F("bal",.03*u,.16*u,c*.62*a.l*i),n.R("bal",.07*a.l*i,0,.04*u),n.F("fotH",0,.12*u,c*.85*a.l*i),n.F("huvud",.05*H(e)*i,.15*u-.03*zt(a.st)*i,c*.3*a.l*i),n.R("huvud",(.06+.05*_(2*e))*i,.05*_(e)*i,.055*H(e)*i),Ft(n),Mn(n,"smul").forEach((d,m)=>{let v=Ve(n,d),g=kt((v.mitt.y-.2)/1.7),p=-v.lo[1]+.02+.1*Ye(m,3),x=h<=0?0:it((h-.1*g)/.24)*(1-it((h-.5-.24*g)/.24)),b=h<=0?0:it((h-.05)/.88);n.F(d,(.34*(Ye(m,1)-.5)-.12)*x*i+.006*_(s*1.2+m*1.9)*n.l,p*x*i+.01*_(s*1+m*1.3)*n.l,(c*o.l+.3*(Ye(m,2)-.5)*x)*i),n.M(d,Mt*b,0,.9*(Ye(m,4)-.5)*x*i)}),n.efter("korn",.12,.04)},vinka(n,t,e){n.R("huvud",0,0,.16*_(e*8)*t),Mn(n,"smul").forEach((i,s)=>n.F(i,0,.18*t*zt(_(e*7-s*.45)),0))}},pumice:{svav:1,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(1.5+4.3*e),s=.045+.105*e,r=(o,l)=>s*(_(i+l*1.5)+.45*_(i*.62+o*1.3+1.1)),a=n.b;a.y+=.1+r(0,0)+.05*e,a.rx+=(.1+.24*H(i))*e+.05*H(i)*n.l,a.rz+=(.15*e+.04)*H(i*.62+1.1),a.ry+=.1*_(i*.5)*e,a.z+=.13*_(i+.9)*e,Ft(n),Mn(n,"bit").forEach((o,l)=>{let c=Ve(n,o).mitt;n.F(o,.02*_(t*.7+l),r(c.x,c.z-.55*(1+l%3*.3))*1.5-r(0,0),n.mot("z"+l,-n.v*(.05+.03*(l%4)),3)),n.M(o,.35*H(i-l)*(.3+e),t*.3*(l%2?1:-1),.35*_(i*.8+l*2)*(.3+e))})}},limestone:{ligger:["bensten"],steg:.4,max:8.5,gang(n){let{f:t,g:e,t:i}=n,s=_(t),r=n.b;n.tar=0;let a=t/q-Lt(t/q),o=Kt(-a*7)*H(a*15)*e;r.px=s>0?-.66:.68,r.py=0,r.rz+=.2*s*e,n.R("fot",0,.34*H(t)*e,0),n.R("midja",.05*e,-.1*H(t-.4)*e,-.1*_(t-.25)*e+.01*_(i*.8)*n.l),n.R("brost",.02*o,-.1*H(t-.7)*e,-.07*_(t-.6)*e+.012*_(i*.8-.6)*n.l),n.R("huvud",.05*o+.03*e,-.12*H(t-1)*e,.07*_(t-1.3)*e+.014*_(i*.8-1.2)*n.l),Ft(n,"huvud",.6),n.efter("bensten",.05,0)},vinka(n,t,e){n.R("midja",0,0,.1*_(e*6)*t),n.R("huvud",0,0,.12*_(e*6-.7)*t)}},gravel:{nolla:1,storlek:.9,gang(n){let{t,g:e,v:i}=n,s=n.m,r=n.c.B,a=kt(n.mot("rinn",i>.15?1.12:-.12,i>.15?5.5:3.4)),o=_d(n);s.w=(s.w??0)+n.dt*i/.42;let l=[.15,.3,.44,.6,.74],c=[1.12,1.85,1.95,1.55,1.15];for(let d of r.ordning){let m=n.c.info.delar[d].namn;if(m==="huvud"||m==="karna")continue;let v=r.lada[d].mitt,g=kt(v.y/2),p=it(a*1.55-.55*g),x=m[0]==="a",b=x?0:+m[1];if(p<=0){o(m,0,0,0);continue}let y=x?v.x*.8:v.x*c[b]*.92,S=(x?v.z+(Ye(d,2)-.5)*.9:v.z*c[b]*1.35)+.1,E=x?.2+.1*Ye(d,4)-.35*(m[3]==="1"):l[b],w=s.w-2.6*S+.7*Ye(d,3),A=x?.7:1;o(m,(y-v.x+.03*_(w*.7+d))*p,(E-v.y+.11*zt(_(w))*A)*p+.08*_(p*q),(S-v.z+.13*H(w)*A)*p),n.M(m,(.3*_(w)+.1)*p,.16*_(w*.6+d)*p,-.22*Math.sign(v.x)*(x?1:.5)*p)}let u=it(a*1.4-.4),f=s.w-.6;n.F("huvud",.04*_(f*.5)*u,(-1.13+.07*_(f))*u,(.14+.06*H(f))*u),n.R("huvud",(.06+.09*_(f+.8))*u,0,.08*_(f*.5+.6)*u),Ft(n),n.F("karna",0,-1*u,0),n.S("karna",1-.45*u),u>.5&&Lt(s.w/q)!==s.ljud&&(s.ljud=Lt(s.w/q),n.ner());let h=1-u;for(let[d,m,v]of be)n.R("arm0"+d,.03*n.a*h,0,v*.02*_(t*.9+m)*h),n.R("arm1"+d,-.03*n.a*h,0,0)},egentakt:1,vinka:cn("arm0H","arm1H","arm3H")},...Ya,...Ud,...zd};var Qd={rullsten:{steg:.46,max:7.5,gang(n,t){let{f:e,g:i,l:s,t:r}=n;n.tar=.05,t.hopp+=.2*$t(_(e))*i,n.R("bal",.12*H(2*e)*i),["sten1","mage","sten2","brost","hals","huvud"].forEach((a,o)=>{n.R(a,(.02+.06*_(2*e-.55*o-1.2))*i+.012*_(r*1.1-o*.5)*s,0,.022*_(e-o*.4)*i+.014*_(r*.8-o*.6)*s),n.F(a,0,.028*zt(_(2*e-.4*o))*i,0)});for(let[a,o,l]of be)for(let c=0;c<6;c++)n.R("kula"+c+a,(.1+.1*_(2*e-c*.7))*i+.02*_(r*1.2-c*.6+o)*s,0,l*(.035*i*(1+_(2*e-c*.5))+.012*_(r*.9-c*.5+o)));Ft(n)},vinka(n,t,e){for(let i=0;i<5;i++)n.R("kula"+i+"H",-.34*t,0,(.1+.05*_(e*8-i*.6))*t)}},sot:{ligger:["kol"],steg:.36,max:10,gang(n){vn(n,"lar",null,"fot",.66,0,.09),Fs(n,"arm0","arm2","hand",.42,.5),jn(n,.13,.075,.12),n.R("huvud",.05*_(2*n.f+.7)*n.g,0,.05*H(n.f)*n.g),Ft(n);for(let t=0;t<7;t++){let e="kol"+t,i=.6+.5*Ye(t,1);n.F(e,.05*_(n.f*.5+t*2)*n.g,.05*zt(_(n.f*2*i+t*1.9))*n.g,n.mot("k"+t,-n.v*.09*i,3)),n.E(e,.22*_(n.vag*3*i+t)*n.g,.25*_(n.vag*1.7+t*2)*n.g,.18*_(n.vag*2.3+t*3)*n.g)}},vinka:cn("arm0H","arm1H","arm3H")},hall:{steg:.52,max:8,gang(n){let t=n.langd("over","ben",ls),e=Nn(n,t*_(.36)),i=.36*e.k;ar(n,e);for(let[s,r]of be){let a=gn(n.f+r,e.s),o=i*a.l*n.g,l=a.up*n.g;n.R("over"+s,-o-.1*l),n.R("mitt"+s,.07*l),n.R("nedre"+s,.09*l),n.R("ben"+s,ls*o-.06*l),n.F("over"+s,0,(.07+e.D)*l+Ga(e,a,t,o,i*n.g)*n.g,0),n.R("tak"+(s==="V"?0:2),0,0,(s==="V"?1:-1)*.05*l)}jn(n,.03,.05,.07),n.R("huvud",.17*_(2*n.f+.6)*n.g+.12*n.g+.035*_(n.t*.9)*n.l,0,.09*_(n.f+.4)*n.g+.03*_(n.t*.7)*n.l),Ft(n),["lod0","lod1","lod2"].forEach((s,r)=>n.R(s,.12*_(2*n.f-r*.7)*n.g+.14*n.g+.05*_(n.t*1.3-r)*n.l))}},granit:{storlek:.82,steg:.4,max:8,gang(n){let t=Nn(n,.42);ar(n,t);for(let[e,i,s]of be){let r=n.f+i,a=gn(r,t.s),o=a.up*n.g;n.F("ben"+e,0,.17*o+t.D*a.st*n.g,.42*t.k*a.l*n.g),n.R("ben"+e,-.05*o+.05*a.l*n.g,0,-s*.07*o),n.R("axel"+e,.045*_(r+.8)*n.g,0,.008*_(n.t*.9+i)*n.l)}n.b.rx+=.05*n.g,n.F("huvud",.05*H(n.f)*n.g,.06*$t(_(n.f))*n.g+.016*n.a*n.l,.05*_(n.f)*n.g),n.R("huvud",.1*_(2*n.f)*n.g+.05*n.g,.14*_(n.f)*n.g,.13*H(n.f)*n.g),Ft(n)}},marmor:{steg:.8,gang(n){n.m.s=(n.m.s||0)+n.dt*(.1+n.v*2.2),n.E("mage",0,-n.m.s,0),n.b.rx+=.17*n.g,n.b.rz+=.02*_(n.m.s)*n.g,n.R("bal",0,.1*_(n.t*.6)*n.l,0),Ft(n);for(let[t,e,i]of be)n.R("arm"+t,.42*n.g+.06*_(n.f+e)*n.g+.02*n.a*n.l,0,i*(.16*n.g+.02*_(n.t*1.1+e)))},vinka(n,t,e){n.R("armH",-.9*t,0,(.45+.12*_(e*9))*t)}},droppsten:{ligger:["fot"],steg:.56,max:8,gang(n){vn(n,"axel","over",null,.32,.34,.08);for(let[t,e,i]of be)n.R("axel"+t,0,0,i*.015*_(n.t+e)*n.l);jn(n,.05,.06,.1),Ft(n,"huvud",.4),n.F("fot",0,.06*$t(_(n.f))*n.g,n.mot("z",-n.v*.07,4)),n.E("fot",.05*_(n.f*2)*n.g,.1*_(n.f)*n.g,.04*_(n.f)*n.g)}},pelare:{steg:.36,max:9.5,gang(n){vn(n,"ben",null,"fot",.52,0,.06),Fs(n,"over","nedre","hand",.42,.42),jn(n,.08,.05,.08);for(let t=0;t<11;t++)n.F("pelare"+t,0,.022*_(n.t*1.15+t*1.3)*n.l+.075*_(2*n.f+t*.9)*n.g,0);Ft(n,"huvud",.25)},vinka:cn("axelH","overH","nedreH")},arg:{fri:["sate"],langd:{lar:1.3},steg:.52,max:8.5,gang(n){let t=n.v>.12||n.c.strid,e=it(n.mot("upp",t?1.05:-.02,t?7:3.2));for(let i of["V","H"])n.R("lar"+i,1.22*e),n.R("ben"+i,-1.22*e),n.R("over"+i,.05*e),n.R("nedre"+i,.62*e);vn(n,"lar","ben",null,.4,.62),Fs(n,"over","nedre",null,.42,.35),jn(n,.08,.045,.09),Ft(n),n.F("sate",0,.92*e+.05*_(n.t*1.5)*e,-.66*e-n.v*.02),n.E("sate",-.35*e,.3*_(n.t*.6)*e,.1*_(n.t*.9)*e)},vinka:cn("axelH","overH","nedreH")},jarn:{svav:1,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.7+4.4*n.g);let t=n.m.w,e=Wa(n,"v",2.9),{g:i}=n;ci(n,.02,.03,.26),n.b.y+=.05*i*_(t),n.b.rz+=.06*i*_(e),n.b.rx+=.05*i*H(e),Ft(n);for(let[s,,r]of be)n.Y("bage0"+s,e-.1*i),n.Y("bage1"+s,e-.42*i),n.R("bage0"+s,0,0,r*(.04+.05*_(t)+.1*i*(1+_(t)))),n.R("bage1"+s,0,0,r*(.02+.05*_(t-.7)+.09*i*(1+_(t-.7))))}},narrguld:{steg:.34,max:10,gang(n){vn(n,"lar",null,"fot",.62,0,.06),Fs(n,"arm0","arm2","hand",.4,.5),jn(n,.1,.06,.1),Ft(n);let{t}=n;n.R("huvudV",.05*_(t*.8+1),.2*_(t*.55)+.1,.05*_(t*.7)),n.R("huvudH",.05*_(t*.7+3),.2*_(t*.47+2)-.1,.05*_(t*.6+1)),["liten0","liten1","liten2","stenV","stenH"].forEach((e,i)=>{n.F(e,.03*_(t*.8+i*2),.045*_(t*1.1+i*1.7)+.02,.03*H(t*.7+i)),n.E(e,t*.4*(i%2?1:-1),t*.55,.3*_(t*.6+i))})},vinka:cn("arm0H","arm1H","arm3H")},fossil:{gang(n){let t=it(n.mot("hjul",n.v>.12?1.04:-.03,5.5)),e=n.b,i=n.m;for(let o=7;o<11;o++)n.R("led"+o,0,0,-.42*t);n.R("fot",0,0,-.55*t);let s=n.c.hall,r=n.mot("sida",n.mot("vandning",or(i,s),13),13),a=s===void 0?-.36:.34+.52*Math.abs(H(s));uu(n,n.v/.86*r,t>.5),e.px=-.02,e.py=1.8,e.ry-=q/2*t*r,e.rz-=i.v,e.rx=0,e.lz-=a*t*r;for(let o=0;o<11;o++)n.R("led"+o,0,.012*_(n.t*1.1-o*.6)*(1-t),.01*_(n.t*.9-o*.5)*(1-t));n.R("huvud",0,0,0)}},lapis:{kant:[.22,.18],ligger:["bit"],steg:.58,max:8,gang(n){vn(n,"axel","nedre","hand",.36,.42,.07),jn(n,.06,.07,.16),n.R("svans",.42*n.g+.1*_(2*n.f+1)*n.g+.03*_(n.t*.9),.08*_(n.f)*n.g,.05*_(n.t*.7)),Ft(n),n.efter("bit",.05,0)},vinka:cn("axelH","overH","nedreH")},rosen:{svav:1,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(1.2+4.9*e),s=_(i),r=_(i-.9),a=.05*_(t*.9)*n.l+(.12+.15*(1-H(i-.5))/2*1.6)*e;ci(n,.03,.045*n.l,.24),n.b.y+=(.1-.15*_(i-.55))*e,n.b.rx+=.07*_(i+.6)*e,Ft(n),n.R("k1",.05*e,0,-a),n.R("k2",.05*e,0,a),n.R("k3",-a*.9,0,0);for(let[o,l,c]of be)n.R("arm"+o,.16*e+.04*_(t*1.2+l)*n.l,c*.22*H(i)*e,c*(.03+(.62+.62*s)*e+.03*_(t+l)*n.l)),n.R("nedre"+o,.1*e+.07*_(t*1.3+l+1)*n.l,c*.16*H(i-.9)*e,c*(.1+.55*r)*e);["l0","l1"].forEach((o,l)=>{n.F(o,0,.05*_(t*1.1+l*2)-.05*e*_(i-1.4-l*.5),-.12*e),n.E(o,0,t*.7,0)})},vinka(n,t,e){n.R("armH",-1*t,0,.35*t),n.R("nedreH",-.4*t+.25*_(e*9)*t)}},geod:{kant:[0,.06],steg:.27,max:10.5,gang(n){vn(n,"ben",null,null,.75,0,.09),Fs(n,"over","nedre",null,.4,.35),n.b.rx+=.05*n.g,n.b.rz-=.085*H(n.f)*n.g,n.b.ry+=.24*_(n.f)*n.g,n.R("axelV",.12*_(n.f)*n.g),n.R("axelH",-.12*_(n.f)*n.g);let t=.1+.1*_(n.t*.8);n.R("naveVb",0,0,-t*.6),n.R("naveV",0,0,t*.25)},vinka:cn("axelH","overH","nedreH")},is:{kant:[.14,.28],svav:1,losa:["flak"],gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(.9+3.5*e);ci(n,.03,.04,.2),Ft(n),n.b.rz+=.13*_(i+.3)*e,n.b.ry+=.2*H(i)*e,n.b.x+=.07*_(i)*e,n.b.y+=.045*H(2*i)*e,n.R("huvud",0,-.14*H(i)*e,-.07*_(i+.3)*e),n.R("mage",.12*e+.03*_(t*1.1),0,-.09*_(i-.5)*e),n.R("spets",.25*e+.06*_(t*1.1-.8),0,-.12*_(i-1)*e);for(let[s,r,a]of be){let o=i+r,l=H(o),c=zt(-_(o));n.R("axel"+s,(.18-.74*l)*e+.02*_(t*1.3+r)*n.l,0,a*(.16+.42*c)*e),n.R("over"+s,(.1-.26*H(o-.5))*e,0,a*.14*c*e),n.R("nedre"+s,(-.12-.3*zt(-_(o-.4)))*e+.02*_(t*1.3+r-1)*n.l),n.R("hand"+s,(-.05+.26*_(o-.8))*e)}n.efter("flak",.12,.06)},vinka:cn("axelH","overH","nedreH")},amber:{svav:1,gang(n){let{t,g:e}=n,i=n.m.u=((n.m.u??.8)+n.dt*(.05+.66*e))%1,s=it(i/.3)*(1-it((i-.34)/.36)),r=it((i-.3)/.18)*(1-it((i-.52)/.26)),a=it((i-.32)/.14)*(1-it((i-.56)/.4)),o=.022+.022*_(t*.85)+(.03+.1*a)*e;ci(n,.02,.04*n.l,.16),n.b.rx+=(.2*a-.04*s)*e,n.b.y+=(.13*a-.05*s)*e,n.b.z+=(.16*a-.06)*e,Ft(n),[[-1,.2],[-1,-.3],[1,.2],[1,-.3],[0,-.3,1],[-.6,-.7,-.5]].forEach(([l,c,u=0],f)=>{let h=1+.4*_(t*1.2+f*1.1);n.F("skal"+f,l*o*h,c*o*h,u*o*h)}),n.R("droppe",.1*e+.02*_(t));for(let[l,c,u]of be){let f=(.85*(1-s)-1.05*s)*e,h=u*(.1+1*r)*e;n.R("leda"+l,f*.62,0,h*.7),n.R("over"+l,f*.24+.02*_(t*1.4+c),0,h*.22),n.R("ledb"+l,-.16*s*e,0,h*.08),n.R("nedre"+l,(.14-.44*it((i-.04)/.2)*(1-it((i-.28)/.2)))*e+.03*_(t*1.4+c-.8),0,-u*.16*r*e),n.R("ledc"+l,.05*e),n.R("dropp"+l,.12*e*(1-s))}["dropp0","dropp1"].forEach((l,c)=>n.F(l,0,.04*_(t*1.4-c)-.05*a*e,-(.1+.1*a)*e*(c+1)))},vinka:cn("ledaH","overH","nedreH")},sulfur:{svav:1,gang(n,t){let{t:e,g:i}=n,s=n.m.u=((n.m.u??.5)+n.dt*(.05+1.02*i))%1,r=it(s/.16)*(1-it((s-.22)/.74)),a=.045*_(e*.8)*n.l+(.26-.44*r)*i+.16*t.puls;ci(n,.04,.05*n.l,.2),n.b.rx+=.16*r*i,n.b.y+=.17*it(s/.3)*(1-it((s-.34)/.62))*i,n.b.z+=.16*r*i,n.b.rz+=.05*_(e*1.7)*i,n.R("k0",.1*r*i,0,-a),n.R("k1",.1*r*i,0,a),n.R("k2",.16*r*i,0,-a*1.5-.03*_(e*1.3)),n.R("k3",.16*r*i,0,a*1.5+.03*_(e*1.2)),n.R("k4",-a*1.2,0,-a*.6),n.R("k5",-a*1.2,0,a*.6),n.b.ry+=.1*_(e*.5)*n.l}},opal:{kant:[.08,.08],losa:["bit"],gang(n){let t=n.m,e=n.b,i=it(n.mot("ihop",n.v>.12||n.c.strid?.stangd?1.05:-.03,n.v>.12||n.c.strid?.stangd?11:3.6));n.F("over",.1*i,-.3*i,0),n.F("under",-.06*i,.26*i,0),n.R("over",0,0,.02*n.a*n.l-.05*i),n.F("over",0,.018*n.a*n.l,0),n.R("under",0,0,.05*i);let s=n.c.hall,r=n.mot("dr",s!==void 0&&n.v>.12?.78:0,5),a=Math.atan2(-.8,.6*H(s||0));t.mal=t.mal===void 0?a:t.mal+Math.atan2(_(a-t.mal),H(a-t.mal))*(1-Math.exp(-6*n.dt)),uu(n,n.v/.98*i,n.v>.12),e.py=1.17,e.rull=t.v+r*_(t.mal-t.v),e.rz*=.4,n.efter("bit",.16,.1)}},guldader:{steg:.66,max:8,gang(n){vn(n,"axel","nedre","hand",.42,.45,.05),vn(n,"lar",null,"fot",.62,0,.1,n.f+q),jn(n,.16,.055,.12),n.R("huvud",-.16*n.g+.05*_(2*n.f)*n.g),Ft(n),n.F("rygg",0,.012*n.a,0)},vinka:cn("axelH","overH","nedreH")},emerald:{kant:[0,.18],losa:["flis"],steg:.38,max:9.5,gang(n){let t=n.t/2.8,e=(Lt(t)+it((t-Lt(t))*4))*q/3+n.vag*.9;for(let i=0;i<6;i++)n.K("kil"+i,0,1.56,-e,.012+.03*_(Fy((t-Lt(t))*4)*q)+.03*n.g);vn(n,"lar",null,"ben",.6,0,.05),Fs(n,"over","nedre","hand",.42,.42),jn(n,.08,.045,.07),n.efter("flis",.12,.05)},vinka:cn("axelH","overH","nedreH")},vismut:{kant:[0,.1],steg:.36,max:9.5,gang(n){let t=s=>{let r=_(s)*2,a=Math.round(r);return(a+kt((r-a)*1.2,-.5,.5)*.4)/2},e=n.g;for(let[s,r,a]of be){let o=n.mot("w"+s,t(n.f+r),18);n.F("steg0"+s,0,.05*e,0);for(let l=0;l<5;l++)n.R("steg"+l+s,(.13*o-.072*l)*e+.006*_(n.t*1.2-l+r)*n.l,0,a*.008*_(n.t-l*.6))}vn(n,"lar","vad","fot",.6,.22,.08);let i=n.mot("w",t(n.f),26);n.b.rx+=.07*e,n.b.rz-=.05*n.mot("c",t(n.f+q/2),26)*e,[0,1,2].forEach(s=>n.R("bal"+s,0,(s%2?-1:1)*(.14*i*e+.03*_(n.t*.7)*n.l),0)),["topp0","topp1"].forEach((s,r)=>{n.F(s,0,.03+.03*_(n.t*1.2+r*2),0),n.E(s,0,(Lt(n.t/1.6+r*.5)+it((n.t/1.6+r*.5)%1*4))*q/2,0)}),Ft(n,"huvud",.4)},vinka:cn("steg0H","steg1H","steg3H")},svartglas:{kant:[.18,.18],storlek:.98,svav:1,losa:["flisa"],steg:.9,gang(n){ci(n,0,.025,.24),Ft(n);for(let[t,e,i]of be){let s=n.f+e;n.R("axel"+t,.1*n.g,0,i*.02*_(n.t*.9+e)),n.R("over"+t,(.34+.3*_(s))*n.g+.02*n.a*n.l,0,i*(.03*_(n.t*.8+e)+.06*n.g)),n.R("nedre"+t,(.22+.34*_(s-.6))*n.g+.02*_(n.t*1.1+e),i*.25*n.g,i*.14*n.g)}n.efter("flisa",.14,.05)},vinka:cn("axelH","overH","nedreH")},vulkan:{steg:.62,max:8,gang(n){let{f:t,g:e}=n,i=n.langd("axel","hand",ls,"H"),s=Nn(n,i*_(.44)),r=gn(t,s.s),a=.44*s.k*r.l*e,o=r.up*e,l=_(t)*e;ar(n,s),n.R("axelH",-a-.14*o,0,.04*o),n.F("axelH",0,(.09+s.D)*o+Ga(s,r,i,a,.44*s.k*e)*e,0),n.R("nedreH",.32*o),n.R("handH",ls*a-.2*o);let c=n.langd("ben","fot",ls),u=Nn(n,c*_(.62));for(let[f,h]of be){let d=gn(t+q+(h?.26:-.26),u.s),m=.62*u.k*d.l*e,v=d.up*e;n.R("ben"+f,-m-.19*v),n.R("benu"+f,.42*v),n.R("fot"+f,ls*m-.23*v),n.F("ben"+f,0,((f==="V"?.21:.15)+u.D)*v+Ga(u,d,c,m,.62*u.k*e)*e,0)}n.R("overV",.4*l+.02*n.a),n.R("nedreV",-(.35+n.fri("nedre","V"))*e),n.b.rx+=(.12+.05*_(t))*e,n.b.ry+=.16*l,n.b.rz-=.07*H(t)*e,Ft(n),n.F("bal",0,.01*n.a,0)},vinka:cn("axelV","overV","nedreV")},jade:{svav:1,ligger:["kula"],gang(n){let{g:t}=n,e=n.m.V=((n.m.V??0)+n.dt*n.v/2.9)%1,i=[.02,.27,.52,.77,.13,.64,.38,.89],s=[-.26,.24,-.08,.1,-.62,-.8,.6,.82],r=0;for(let o=0;o<8;o++){let l="kula"+o,c=[.16,.18,.14,.16,.12,.07,.09,.06][o],u=(e+i[o])%1,f=n.c.B,h=f.nr[l],d=f.lada[h].mitt,m=Math.sign(s[o]||1),v=kt((u-.66)/.34),g=u<.66,p=g?.86-1.9*u/.66:-1.04+1.9*it(v),x=g?0:4*v*(1-v),b=s[o]+(g?0:m*(.95-Math.abs(s[o]))*_(q*v));o<4&&g&&(r+=Math.exp(-(((p+.05)/.22)**2))*(o%2?1:-1)),n.F(l,(b-d.x)*t,(.55+.15*(o%3))*x*t,(p-d.z)*t),n.E(l,n.vag/c+(g?0:2*q*it(v)),0,0)}let a=n.mot("gupp",r*t,14);n.b.rx+=.12*t,n.b.rz+=.02*_(n.t*.8)+.12*a,n.b.ry+=.1*a,n.b.y+=(.03+.035*Math.abs(a))*t}},rubin:{storlek:.86,steg:.36,max:10,gang(n){vn(n,"lar","smal","fot",.56,.42,.05),jn(n,.06,.075,.12);let t=.05*_(2*n.f+.8)*n.g;n.R("huvud",t,0,.05*H(n.f+.5)*n.g),n.F("huvud",0,.018*n.a*n.l+.03*_(2*n.f+.8)*n.g,0);for(let[e,i,s]of be)n.R("over"+e,.05*_(2*n.f)*n.g,0,s*.012*n.a),n.R("nedre"+e,t*.6,0,-s*.012*n.a);Ft(n,"huvud",.3)},takt:n=>{let t=n%1.45;return .62+.8*Math.exp(-t*6)+(t>.24?.52*Math.exp(-(t-.24)*6):0)}},nedslag:{kant:[.2,.16],storlek:.81,svav:1,losa:["smul"],gang(n){let{t,g:e,b:i}=n,s=n.c.strid?.w,r=Math.max(e,s?1-s.sta-s.nere:0),a=Math.max(e,.5*r);i.px=.35,i.py=1.1,i.rz+=.5*e,i.ry-=.42+1.12*e,i.lz-=(.86+.42*_(t*2))*e,i.y+=.1+.05*_(t*1.3)+(.16+.07*_(t*4))*e,i.x+=(.1*_(t*2+1.2)-.1)*e,n.E("huvud",0,0,0),["armH0","armH1","armH2","armV0","armV1","armV2","lemH0","lemH1","lemV0","lemV1"].forEach((o,l)=>{let c=l<6?l%3:(l-6)%2,u=o[3]==="V"?-1:1,f=t*6.4-c*1+(l<6?0:1.6)+(u>0?0:2.2);n.R(o,.05*_(t*3.1+l*1.3)*(.4+e),.05*_(t*2.7+l*2.1)*(.4+e),.04*_(t*2.3+l*.9)*(.4+e)+(c?.13:.06)*_(f)*a+(l>5?u*.1:c?0:u>0?.86:-.56)*r)});for(let o=0;o<11;o++){let l=.14*e*(.5+Ye(o,3))+.04*_(t*2+o);n.F("smul"+o,-.673*l,.74*l,0)}}},fulgurit:{storlek:.76,oga:"huvud",langd:{ben:.96},steg:.4,max:12,min:4,gang(n){let t=Lt(n.t*11),e=1-(n.t*11-t),i=Ye(Lt(n.t*1.7),9)>.62?1:.25,s=(.012+.03*n.g)*(.4+i);["balV","balH","huvud","huvudu","huvudv","overV","overH","underV","underH","handV","handH"].forEach((r,a)=>n.F(r,(Ye(t+a*7,1)-.5)*s*e*2,(Ye(t+a*7,2)-.5)*s*e*2,(Ye(t+a*7,3)-.5)*s*e)),vn(n,"ben",null,"fot",.62,0,.09);for(let[r,a]of be)n.R("mag"+r,-.16*n.G.k*gn(n.f+a,n.G.s).l*n.g);Fs(n,"over","under","hand",.5,.75),n.b.rx+=.2*n.g,n.b.rz-=.05*H(n.f)*n.g,n.b.x+=(Ye(t,5)-.5)*.05*n.g,Ft(n,"huvud",.6)},takt:n=>{let t=Lt(n/3.1),e=_(t*12.9898)*43758.5453,i=n-3.1*t-.9*(e-Lt(e));return i<0?.42:.42+1.5*Math.exp(-i*1.7)+.75*Math.exp(-i*15)+(i>.12?.55*Math.exp(-(i-.12)*11):0)},vinka:cn("axelH","overH","underH")},brilliant:{svav:1,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(.8+3*e);n.m.s=(n.m.s||0)+n.dt*(.35+1.5*n.v),n.E("bal",0,n.m.s,0),ci(n,.05,.035,.14),n.b.rx+=.12*_(i)*e,n.b.rz+=.13*H(i)*e,n.b.x+=.06*_(i)*e,n.R("huvud",-.08*_(i)*e,0,-.09*H(i)*e),Ft(n);for(let[s,r,a]of be)["lank0","lank1","lank2","lank3","lank4","hand"].forEach((o,l)=>n.R(o+s,(l?.05:.12)*e+(.012+.085*e)*_(i*1-l*.62+r)+.01*_(t*1.3-l*.6+r)*n.l,0,a*((l?.07:.2)*e+.055*e*_(i-l*.62+r+1.4)))),[0,1,2].forEach(o=>{n.F("dropp"+o+s,0,.022*_(t*1.3+o*1.2+r),0),n.E("dropp"+o+s,0,t*.8,0)});["under0","under1"].forEach((s,r)=>{n.F(s,0,.02*_(t*1.2-r),-.05*e),n.E(s,0,-n.m.s*1.3,0)})},vinka:cn("lank0H","lank2H","lank4H")},safir:{kant:[.22,.14],storlek:.78,svav:1,oga:null,mot:1,gang(n,t){let e=n.m,i=n.g;e.p??(e.p=.545),e.t=(e.t||0)+n.dt;let s=Lt(e.p),r=s+(e.p-s>.6?1.5:.5)+.035*_(n.t*.9);if(n.c.strid)e.p-s<.5&&(e.p+=n.dt*.55);else if(n.v>.08)e.p+=n.dt*(.1+.185*n.v);else{let f=r-e.p;e.p+=Math.max(-.05*n.dt,Math.min(f*2.2*n.dt,.42*n.dt))}t.vagfas=e.p,n.b.px=0;let a=t.hall,o=it(n.mot("v",n.v>.1?1.03:-.03,4));if(a===void 0)n.b.ry-=1.22*o;else{let f=10+22*Math.abs(_(a)),h=n.mot("sida",n.mot("vandning",t.kanSpeglas?or(e,a):1,f),f);t.bakvand=h<0,t.sned=h*H(a),n.b.ry+=t.sned*(1.41-.61*o)-q/2}let l=e.p-Lt(e.p),c=it((l-.38)/.12)*(1-it((l-.66)/.14)),u=l<.5?it(l/.42):1-it((l-.6)/.14);n.S("skumny",.02+.98*u);for(let f=0;f<3;f++){n.S("stank"+f,.02+.98*c);let h=zt(l-.545);n.F("stank"+f,.9*h+.02*_(n.t*1.3+f),(.6-.2*f)*h-9*h*h+.02*_(n.t*1.1+f*2),0)}}},uran:{kant:[.22,.1],svav:1,gang(n){n.m.w=(n.m.w||0)+n.dt*(.75+.55*n.v),ci(n,.02,.04,.16),n.R("huvud",0,.05*_(n.t*.6),0),[[90,62],[90,236],[30,150],[30,338],[150,28],[150,205]].forEach(([t,e],i)=>{let s=q/180,r=t*s,a=21*s,o=n.m.w*[1,1,.86,.86,1.14,1.14][i],l=f=>{let h=H(f)*1.25,d=_(f)*1.25;return[h*H(r)-d*_(r)*_(a),h*_(r)+d*H(r)*_(a),d*H(a)]},c=l(e*s+o),u=l(e*s);n.F("sten"+i,c[0]-u[0],c[1]-u[1],c[2]-u[2]),n.E("sten"+i,o*.6,o*.9,0)})}},moonstone:{kant:[.18,.38],storlek:.89,famn:4.3,svav:1,gang(n){let t=n.f*.5,e=.055*_(n.t*.9)*n.l+.4*_(t)*n.g;ci(n,0,.03,.12),n.b.x+=.2*_(t)*n.g,n.b.y+=.1*(1-H(2*t))/2*n.g,n.b.ry+=.16*H(t)*n.g,n.R("bal",0,0,e),n.R("huvud",0,0,-e*.9),n.F("huvud",.16*e,.012*n.a,0),Ft(n,"huvud",.5);for(let[i,s,r]of be)for(let a=0;a<5;a++){let o=_(t-.55-a*.3);n.K("mane"+a+i,0,1.12,r*.035*_(n.t*.8-a*.7+s)+(.34*o+r*.1)*n.g+.5*.055*_(n.t*.9)*n.l),n.F("mane"+a+i,0,0,-.03*n.v*(.5+.2*a)*n.g)}}},stjarnsafir:{svav:1,storlek:.84,gang(n){n.m.v=(n.m.v||0)+n.dt*(.14+.75*n.v),ci(n,.05,.04,.16),Ft(n,"huvud",.3),["T","H","U","N","W","V"].forEach((t,e)=>{n.K("arm"+t+"0",0,1.82,-n.m.v,.012*_(n.t*1.3+e*1.05)),n.F("arm"+t+"1",0,.02*_(n.t*1.6+e),0)})}},norrsken:{kant:[0,.18],svav:1,storlek:.92,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.6+3.6*n.g);let{g:t}=n,e=n.m.w,i=.1+.24*t;n.b.y+=.1+.03*_(n.t)+(.1-.11*_(e-.5))*t,n.b.rx+=.1+.18*t,n.b.rz+=.02*_(n.t*.7)+.07*_(e*.5)*t,n.b.ry+=.15*H(e*.5)*t,Ft(n,"huvud",.6);for(let[s,,r]of be)for(let a=0;a<3;a++)n.R("arm"+s+a,0,-(.06+.3*t)*_(e*.5-r*(.7+.85*a))-r*.1*t,r*i*(1+.1*a)*_(e-.7*a))}},saturnit:{kant:[.14,.32],storlek:.84,famn:4.35,svav:1,gang(n){let{t,g:e}=n,i=Wa(n,"v",2.3);ci(n,.03,.04,.1),n.b.rx+=.07*_(i)*e,n.b.rz+=.08*H(i)*e,Ft(n,"huvud",.7);for(let[s,r,a]of be){n.Y("mane0"+s,i);for(let o=0;o<6;o++)n.R("mane"+o+s,.045*.35*_(t*1.2-o*.75+r)*n.l,o?-.2*e:0,a*(.1*e+.022*_(t*.84-o*.6+r*1.7)))}gd(n,["svans0","svans1","svans2","svans3"],1.3,.12,1.4)},vinka:cn("mane0H","mane1H","mane3H")},komet:{svav:1,storlek:.94,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??t)+n.dt*(1.5+3.4*e),s=_(i*.8);n.b.px=.06,n.b.py=2.3,n.b.y+=.04*_(t*1.2)-(.55-.09*_(i*.5))*e,n.b.x+=.15*s*e,n.b.ry+=.17*H(i*.8)*e,n.b.rx+=.1*e,n.b.rz+=.03*_(t*.8)-.16*s*e,Ft(n);let r=n.mot("sv",n.sv*e,5);n.F("is0",-.12*e,.4*e,-.44*e);let a=n.c.hall===void 0?0:.62*zt(-H(n.c.hall));n.R("is0",(2.02-a)*e+.05*_(t*1.7),0,-.06*e);for(let o=1;o<9;o++)n.R("is"+o,(.05+.07*e)*_(i-o*.65),.05*_(t*1.3-o*.6),.04*_(t*1.2-o*.5)+(vd[o]+(.07+.012*o)*_(i*.8-.7-o*.55))*e+.05*r);for(let o=9;o<13;o++)n.F("is"+o,.03*_(t*1.4+o),.03*_(t*1.7+o*2),0),n.E("is"+o,t*.6,t*.4,0)}},tomrum:{storlek:.8,svav:1,karna:1.45,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.1+1*n.v);let t=n.m.w,{g:e}=n;n.b.y+=.05+.03*_(n.t*.8)+.04*_(t*.5)*e,n.b.rx+=.12*e,n.b.rz+=.014*_(n.t*.6)+.055*_(t*.5)*e,n.b.ry+=.09*H(t*.5)*e;for(let i=0;i<20;i++){let s=n.c.B.lada[n.nr["berg"+i]].mitt,r=s.x,a=s.y-1.45,o=Math.hypot(r,a)||1,l=i<15?zt(_(t-i*.42))**2:0,c=(.022+.02*e)*(1+_(t-i*.62))+.2*l*e;n.F("berg"+i,r/o*c,a/o*c,.03*_(t*.7-i*.9)+(.1*l-.03*o)*e),n.E("berg"+i,.05*_(t*.5+i*1.3)+.1*l*e,.06*_(t*.4+i*2.1),.05*_(t*.6+i)-.3*l*e*Math.sign(r||1))}}},gryning:{storlek:.8,famn:4.35,oga:null,mot:1,karna:1.8,losa:["spill"],steg:.48,max:8.5,gang(n,t){vn(n,"lar","ben",null,.54,.55,.02),jn(n,.07,.05,.05);let e=.012+.012*n.a+.05*t.puls+.17*(t.luft||0);for(let[i,s,r]of be){let a=.05*_(n.f+s)*n.g;n.F("huvud"+i,r*e*.9,.012*_(n.t*1.1+.6),a*.4),n.F("brost"+i,r*e*1.25,.008*n.a,a),n.F("hoft"+i,r*e*.7,0,a),n.R("axel"+i,.05*_(n.f+s)*n.g,0,r*.02*_(n.t*.9+s)),n.R("over"+i,.08*_(n.f+s+.4)*n.g+.02*n.a,0,r*.03*_(n.t*.8+s)),n.R("nedre"+i,.08*_(n.f+s+.8)*n.g,0,r*(.04*_(n.t*.8+s-.6)+.08*n.g)),n.R("hand0"+i,0,0,r*.04*_(n.t*.9+s-1))}n.efter("spill",.12,.05)}},kollaps:{kant:[.2,.32],storlek:.9,oga:null,mot:1,karna:1.52,fri:["spetsV","spetsH","handV","handH",...[0,1,2,3,4,5].flatMap(n=>["spiral"+n+"V","spiral"+n+"H"])],steg:.42,max:10,gang(n){n.m.w=(n.m.w||0)+n.dt*(.22+.85*n.v);let t=n.m.w;vn(n,"lar",null,"ben",.62,0,.06),n.b.y+=0,n.b.rx+=.08*n.g,n.b.rz-=.04*H(n.f)*n.g;let e=[...[0,1,2,3,4,5].map(i=>"spiral"+i),"hand"];for(let[i,,s]of be)e.forEach((r,a)=>{let o=n.c.B.lada[n.nr[r+i]].mitt,l=Math.atan2(o.y-1.52,o.x)-t,c=zt(-_(l));n.K(r+i,0,1.52,-t,-.36*c*c*(a/6)+.012*_(n.t*1.4-a*.7))})}},...Jd};function Fy(n){return kt(n)}var yn={P0:.545,C:[[-.26,-.2825,-.3073,-.3337,-.3607,-.3863,-.4082,-.4239,-.4346,-.4429,-.4497,-.4544,-.4562,-.4559,-.4547,-.4509,-.4375,-.4056,-.3577,-.2981,-.2297,-.1522,-.0649,.0315,.1355,.2455,.36,.4772,.5951,.7116,.824,.9299,1.0262,1.1095,1.178,1.2314,1.2708,1.2948,1.3013,1.2881,1.2532],[0,.0337,.0736,.1214,.1787,.2463,.3241,.4109,.5033,.5978,.6948,.7964,.9051,1.0156,1.1287,1.2641,1.4134,1.5507,1.6763,1.7934,1.9012,1.9988,2.0854,2.1596,2.2203,2.2671,2.2992,2.3158,2.3163,2.3004,2.2677,2.219,2.1547,2.0756,1.9851,1.887,1.7846,1.6794,1.5733,1.4698,1.3726]],TH:[2.165,2.1484,2.1047,2.0458,1.9755,1.8902,1.7979,1.7104,1.6685,1.6492,1.6308,1.6025,1.5749,1.5647,1.5535,1.5252,1.4198,1.268,1.1504,1.0518,.9547,.842,.7199,.5916,.4653,.3383,.2074,.0735,-.0646,-.209,-.3562,-.5075,-.6741,-.8431,-1.0012,-1.1398,-1.2712,-1.4249,-1.5997,-1.8014,-2.0221],FART:[1.511,1.7436,2.0261,2.3537,2.7126,3.0706,3.3911,3.6472,3.7675,3.8337,3.9578,4.2066,4.441,4.3647,4.8478,5.9063,5.886,5.4626,5.3205,5.1889,5.0363,4.9518,4.8934,4.8422,4.8024,4.7698,4.7468,4.7293,4.7137,4.6962,4.6787,4.6548,4.6178,4.577,4.5071,4.436,4.3525,4.2908,4.2193,4.149,4.1452],tal:{Ln:[.62,.6253,.634,.6457,.6599,.6763,.6943,.7137,.7338,.7545,.7751,.7953,.815,.834,.8523,.8698,.8863,.9019,.9164,.9298,.9419,.9527,.9621,.9701,.9768,.9824,.9869,.9905,.9934,.9956,.9974,.9988,1,1.001,1.0018,1.002,1.0015,.9999,.9972,.9931,.9873,.9797,.97,.9583,.9448,.9294,.9124,.8938,.8736,.8521,.8294,.806,.7823,.7587,.7358,.714,.6937,.6753,.6591,.6452,.634,.6256,.6203,.6184],Lu:[.34,.3286,.3225,.3214,.3247,.3321,.3431,.3573,.3742,.3935,.4147,.4373,.4613,.4864,.5126,.5397,.5677,.5964,.6258,.6557,.686,.7166,.7474,.7783,.8088,.8387,.8676,.8951,.9209,.9446,.966,.9845,1,1.0121,1.0212,1.0275,1.0315,1.0336,1.0341,1.0334,1.0319,1.0299,1.0277,1.0244,1.0191,1.0107,.9985,.9813,.9583,.9284,.8917,.8495,.8032,.7541,.7037,.6534,.6046,.5583,.515,.4751,.4389,.4069,.3795,.3571],K:[.7,.6709,.6477,.6298,.6167,.6075,.6018,.5987,.5978,.5983,.5996,.6012,.6028,.6047,.6071,.6101,.614,.6187,.6247,.6319,.6406,.6509,.6631,.6771,.6929,.7102,.7288,.7487,.7696,.7914,.8138,.8367,.86,.8834,.9068,.9298,.9524,.9743,.9953,1.0152,1.0337,1.0506,1.0659,1.0793,1.091,1.1007,1.1086,1.1145,1.1185,1.1205,1.1201,1.1168,1.1097,1.0982,1.0816,1.0591,1.0299,.9944,.9539,.9101,.8647,.8194,.7757,.7354],l:[14,12.7536,11.9193,11.4298,11.2179,11.2166,11.3585,11.5766,11.8036,11.9724,12.0157,11.8734,11.543,11.0515,10.4258,9.6931,8.8802,8.0143,7.1224,6.2314,5.3685,4.5606,3.8347,3.2108,2.6951,2.292,2.0061,1.8417,1.8033,1.8955,2.1227,2.4894,3,3.6594,4.474,5.4505,6.5957,7.9163,9.419,11.1107,12.9979,15.0876,17.3703,19.7801,22.2383,24.6663,26.9854,29.1169,30.9822,32.5032,33.6287,34.346,34.6459,34.5188,33.9553,32.9459,31.4818,29.5986,27.4029,25.0078,22.5264,20.0718,17.7572,15.6955],Wn:[1.12,1.1123,1.1042,1.0956,1.0866,1.0771,1.0672,1.0568,1.046,1.0346,1.0229,1.0107,.9982,.9856,.973,.9607,.9489,.9378,.9276,.9183,.9104,.9039,.899,.8958,.8943,.8942,.8953,.8976,.9008,.9048,.9094,.9146,.92,.9256,.9314,.9375,.9438,.9504,.9573,.9646,.9722,.9803,.9889,.998,1.0075,1.0177,1.0285,1.0399,1.0519,1.0647,1.078,1.0913,1.1042,1.1162,1.1268,1.1354,1.1417,1.1454,1.1467,1.1459,1.1432,1.1391,1.1336,1.1272],Wu:[1.55,1.5985,1.6417,1.6794,1.711,1.7363,1.7549,1.7663,1.7703,1.7664,1.7542,1.7335,1.705,1.6698,1.629,1.5838,1.5353,1.4847,1.4331,1.3817,1.3316,1.2839,1.2398,1.2,1.1644,1.1326,1.1046,1.08,1.0585,1.0401,1.0243,1.011,1,.9909,.9836,.9778,.9732,.9696,.9667,.9643,.9621,.9599,.9575,.9552,.9533,.9522,.9522,.9536,.9569,.9622,.9701,.9814,.9968,1.0169,1.0425,1.0744,1.1132,1.1589,1.2101,1.2653,1.3231,1.3819,1.4403,1.4969],x:[-.12,-.1301,-.1376,-.1429,-.1462,-.1478,-.148,-.1471,-.1454,-.1431,-.1406,-.1381,-.1357,-.1333,-.1308,-.1281,-.1252,-.1219,-.1183,-.1142,-.1096,-.1044,-.0985,-.0919,-.0847,-.0771,-.069,-.0608,-.0524,-.044,-.0357,-.0277,-.02,-.0128,-.0059,7e-4,.0072,.0135,.0199,.0264,.0332,.0403,.0477,.0552,.0623,.0687,.0741,.0779,.0799,.0796,.077,.072,.0647,.0553,.0437,.0303,.0149,-.0021,-.0202,-.0388,-.0574,-.0753,-.0921,-.1072]},oga:[[.2197,.1921,-.1293,-.1405,-.1539,-.1554,-.1464,.1492,.1578,.1682,.1796,.1887,.1771,.1642,.1508,.1369,.1574,.1779,.1988,.2208,.2446,.2709,.3004,.3335,.3695,.4076,.4472,.4872,.5268,.5651,.5954,.62,.6438,.6666,.6888,.7111,.7339,.7575,.7821,.8078,.8346,.8623,.8902,.9159,.9369,.951,.957,.9535,.9398,.9155,.8809,.8381,.7888,.7345,.676,.6142,.5494,.496,.4669,.4283,.3802,.335,.2917,.2648],[.9041,.9539,.8948,.9166,.9523,.9817,1.0247,1.1569,1.1809,1.213,1.2392,1.2654,1.2994,1.3402,1.3856,1.4334,1.4746,1.5145,1.5524,1.5872,1.618,1.6437,1.6631,1.6754,1.6803,1.6777,1.6677,1.6506,1.6266,1.5961,1.5715,1.5516,1.5276,1.4999,1.4685,1.4333,1.3942,1.351,1.3034,1.2511,1.1939,1.1312,1.0632,.9912,.9175,.8445,.7746,.7105,.6544,.6088,.5748,.5524,.5412,.5404,.5493,.5668,.5921,.6155,.6262,.6498,.6855,.723,.7706,.8401]]};var ri=yn.FART.length,pr=13,Ul=.95,ra=yn.tal.K.length,ro=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Iy=n=>-.1*ro(.25,-.65,n)+.02*ro(.2,.6,n),Uy=n=>1-.2*ro(.1,-.75,n),so=(n,t)=>{let e=(t-Math.floor(t))*ra,i=Math.floor(e),s=e-i,r=n[(i+ra-1)%ra],a=n[i%ra],o=n[(i+1)%ra],l=n[(i+2)%ra];return a+.5*s*(o-r+s*(2*r-5*a+4*o-l+s*(3*(a-o)+l-r)))},Iu=[],io=[];for(let n=0;n<ri;n++){let t=n/(ri-1);Iu.push(ro(0,.3,t)),io.push(ro(.14,.62,t))}function tp(n,t){for(let e=0;e<pr;e++){let i=-Ul+2*Ul*e/(pr-1),s=n+Iy(i),r=Uy(i),a={};for(let d in yn.tal)a[d]=so(yn.tal[d],s);let o=yn.C[0][0]+a.x,l=yn.C[1][0],c=0,u=0,f=a.l*Math.PI/180,h=r**.6;for(let d=0;d<ri;d++){let m=yn.TH[0]+(yn.TH[d]-yn.TH[0])*(1+(a.K-1)*Iu[d])-f*Iu[d],v=yn.FART[d]*r*(a.Ln*(1-io[d])+a.Lu*io[d]),g=Math.cos(m)*v,p=Math.sin(m)*v;d&&(o+=(g+c)/2/(ri-1),l+=(p+u)/2/(ri-1)),c=g,u=p;let x=(e*ri+d)*5,b=m-yn.TH[d];t[x]=o,t[x+1]=l,t[x+2]=Math.cos(b),t[x+3]=Math.sin(b),t[x+4]=(a.Wn*(1-io[d])+a.Wu*io[d])*h}}return t}var qd=new Float32Array(5);function ep(n,t,e){let i=Math.min(pr-2,t|0),s=Math.min(ri-2,e|0),r=t-i,a=e-s,o=(i*ri+s)*5,l=o+ri*5,c=(1-r)*(1-a),u=(1-r)*a,f=r*(1-a),h=r*a;for(let d=0;d<5;d++)qd[d]=n[o+d]*c+n[o+5+d]*u+n[l+d]*f+n[l+5+d]*h;return qd}function Dy(n){if(n.vila)return n.vila;let t=n.delar[0].geometri,e=t.attributes.position,i=t.attributes.normal,s=e.count,r=n.skala,a=tp(yn.P0,new Float32Array(pr*ri*5)),o=1+.14*(1-so(yn.tal.Lu,yn.P0)),l=[],c=new Float32Array(s*7),u=[];for(let f=0;f<s;f++){let h=n.vag[f];if(h===65535)continue;let d=e.getZ(f)*r/o,m=Math.max(0,Math.min(pr-1.001,(d+Ul)/(2*Ul)*(pr-1))),v=Math.min(ri-1.001,h/65e3*(ri-1)),g=ep(a,m,v),p=e.getX(f)*r-g[0],x=e.getY(f)*r-g[1],b=g[2],y=g[3],S=g[4],E=i.getX(f),w=i.getY(f),A=l.length*7;c[A]=m,c[A+1]=v,c[A+2]=(p*b+x*y)/S,c[A+3]=(x*b-p*y)/S,c[A+4]=d,c[A+5]=E*b+w*y,c[A+6]=w*b-E*y,l.push(f),h>60500&&u.push(f)}return n.vila={V:Uint32Array.from(l),D:c.slice(0,l.length*7),kam:u}}var Dl=class{constructor(t){this.info=t;let e=t.delar[0].geometri,i=e.attributes.position,s=e.attributes.normal,r=i.count;this.v=Dy(t),this.T=new Float32Array(pr*ri*5),this.p=null,this.P=new Float32Array(r*3),this.N=new Int8Array(r*4);for(let a=0;a<r;a++)this.P[a*3]=i.getX(a),this.P[a*3+1]=i.getY(a),this.P[a*3+2]=i.getZ(a),this.N[a*4]=Math.round(s.getX(a)*127),this.N[a*4+1]=Math.round(s.getY(a)*127),this.N[a*4+2]=Math.round(s.getZ(a)*127);this.egna=[],this.pa=new Rt(this.P,3).setUsage(ve),this.na=new Rt(this.N,4,!0).setUsage(ve),this.oga=[0,0]}gor(t){if(this.oga[0]=so(yn.oga[0],t-.004),this.oga[1]=so(yn.oga[1],t-.004),this.p!==null&&Math.abs(this.p-t)<1e-4)return;this.p=t;let e=tp(t,this.T),{V:i,D:s}=this.v,r=1/this.info.skala,a=(1+.14*(1-so(yn.tal.Lu,t)))*r,o=this.P,l=this.N;for(let c=0,u=0;c<i.length;c++,u+=7){let f=i[c],h=ep(e,s[u],s[u+1]),d=s[u+2]*h[4],m=s[u+3]*h[4],v=h[2],g=h[3],p=f*3;o[p]=(h[0]+d*v-m*g)*r,o[p+1]=Math.max(-.04,h[1]+d*g+m*v)*r,o[p+2]=s[u+4]*a,l[f*4]=(s[u+5]*v-s[u+6]*g)*127,l[f*4+1]=(s[u+5]*g+s[u+6]*v)*127}this.pa.needsUpdate=this.na.needsUpdate=!0}kam(t){let e=this.v.kam,i=e[Math.floor(Math.random()*e.length)]*3,s=this.info.skala;return t.set(this.P[i]*s,this.P[i+1]*s,this.P[i+2]*s)}form(t){let e=new re;for(let i in t.attributes)e.setAttribute(i,t.attributes[i]);return e.setIndex(t.index),e.setAttribute("position",this.pa),e.setAttribute("normal",this.na),this.egna.push(e),e}slut(){for(let t of this.egna){for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);t.setIndex(null),t.dispose()}this.egna=[]}};var Gi=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Os=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Yn=(n,t,e)=>{let i=Gi((e-n)/(t-n));return i*i*(3-2*i)},ds=.95,np=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],...[1,-1].flatMap(n=>[1,-1].flatMap(t=>[1,-1].map(e=>[n*.577,t*.577,e*.577]))),[.7,-.7,0],[-.7,-.7,0],[0,-.7,.7],[0,-.7,-.7]];function Ly(n){if(n.skelett)return n.skelett;let t=n.delar.length,e={};n.delar.forEach((R,U)=>e[R.namn]=U);let i=n.delar[0].geometri,s=i.index.array,r=i.attributes.position,a=n.skala,o=(R,U)=>r.getComponent(R,U)*a,l=n.delar.map(R=>R.under?e[R.under]:-1),c=n.delar.map(R=>new D(...R.led)),u=c.map((R,U)=>l[U]<0?R.clone():R.clone().sub(c[l[U]])),f=[],h=n.delar.map((R,U)=>{let L=np.map(()=>[-1e9,0]),z=[9,9,9],X=[-9,-9,-9],N=new Set;for(let Q=R.fran;Q<R.fran+R.antal;Q++){let lt=s[Q];if(N.has(lt))continue;N.add(lt);let pt=o(lt,0),Z=o(lt,1),st=o(lt,2);[pt,Z,st].forEach((tt,at)=>{tt<z[at]&&(z[at]=tt),tt>X[at]&&(X[at]=tt)}),np.forEach((tt,at)=>{let xt=pt*tt[0]+Z*tt[1]+st*tt[2];xt>L[at][0]&&(L[at]=[xt,lt])})}f.push({lo:z,hi:X,mitt:new D(...z.map((Q,lt)=>(Q+X[lt])/2)),r:Math.hypot(X[0]-z[0],X[1]-z[1],X[2]-z[2])/2});let B=[...new Set(L.map(Q=>Q[1]))],Y=new Float32Array(B.length*3);return B.forEach((Q,lt)=>{Y[lt*3]=o(Q,0)-c[U].x,Y[lt*3+1]=o(Q,1)-c[U].y,Y[lt*3+2]=o(Q,2)-c[U].z}),Y}),d=[],m=R=>{d.includes(R)||(l[R]>=0&&m(l[R]),d.push(R))};for(let R=0;R<t;R++)m(R);let v=l.map((R,U)=>{let L=0,z=U;for(;l[z]>=0;)z=l[z],L++;return L}),g=new Uint8Array(r.count);n.delar.forEach((R,U)=>{for(let L=R.fran;L<R.fran+R.antal;L++)g[s[L]]=U});let p=Qd[n.id]||{},x=n.delar.map(R=>(p.losa||[]).some(U=>R.namn.startsWith(U))),b=n.delar.map(R=>(p.ligger||[]).some(U=>R.namn.startsWith(U)&&/^\d*$/.test(R.namn.slice(U.length)))),y=l.map((R,U)=>!x[U]&&!b[U]&&!(p.fri||[]).includes(n.delar[U].namn)),S=[9,9,9],E=[-9,-9,-9];f.forEach((R,U)=>{if(!x[U])for(let L=0;L<3;L++)S[L]=Math.min(S[L],R.lo[L]),E[L]=Math.max(E[L],R.hi[L])});let w=new D((S[0]+E[0])/2,(S[1]+E[1])/2,0),A=l.map((R,U)=>{let L=R<0?f[U].mitt.clone().sub(w):u[U].clone().add(f[U].mitt).sub(c[U]);return L.lengthSq()>1e-5?L.normalize():new D(0,1,0)}),M=p.armlos?[]:n.delar.map((R,U)=>U).filter(R=>l[R]>=0&&!x[R]&&Math.abs(c[R].x)>.35&&(l[l[R]]===void 0||Math.abs(c[l[R]].x)<.35||v[R]===1)&&f[R].mitt.y>w.y*.75),T=E[1],C=Math.max(E[0],-S[0]),P=R=>{let U=f[R].lo[1];for(let L=0;L<t;L++){let z=l[L];for(;z>=0&&z!==R;)z=l[z];z===R&&(U=Math.min(U,f[L].lo[1]))}return U};return n.skelett={n:t,nr:e,far:l,led:c,hem:u,lada:f,under:P,stod:h,ordning:d,djup:v,los:x,ligger:b,delAv:g,N:i.attributes.normal,P:r,sk:a,fast:y,ut:A,mitt:w,armar:M,S:p,h:T,b:C,storlek:p.storlek??Gi(Math.min(2.34/T,2.5/(2*C)),.7,1.02)}}var oa=new Ze,Nl=new Wn,Ll=new D,zy=new D,mr=new Ct,zl=new Ct,Pb=new D(1,1,1),aa=new D,ip=["x","y","z","rx","ry","rz","lz","px","py","pz","s"],ao=(n,t,e,i)=>(Nl.set(t,e,i),oa.setFromEuler(Nl),n.multiply(zl.makeRotationFromQuaternion(oa))),Bl=class{constructor(t,e,i,s={}){let r=this.B=Ly(e),a=r.n;Object.assign(this,{id:t,info:e,mat:i,val:s,ny:!0,S:r.S,art:t}),this.rot=new qn,this.led={},this.extra=[],this.skivor=[],this.linje=null,this.r=new Float32Array(a*3),this.d=new Float32Array(a*3),this.e=new Float32Array(a*3),this.k=new Float32Array(a).fill(1),this.em=new Uint8Array(a),this.M=Array.from({length:a},()=>new Ct),this.G=Array.from({length:a},()=>new Ct),this.kroppM=new Ct,this.delM=e.delar.map(()=>({matrixWorld:new Ct})),e.delar.forEach((l,c)=>this.led[l.namn]={userData:{nat:this.delM[c],del:l}}),this.b={x:0,y:0,z:0,rx:0,ry:0,rz:0,px:r.mitt.x,py:r.mitt.y,pz:0,s:1},this.t=Math.random()*40,this.blink=1+Math.random()*3,this.blinkar=0,this.fas=Math.random()*6.28,this.vag=0,this.g=0,this.fart=0,this.lutning=0,this.svang=0,this.forraV=null,this.titt=new St,this.tittMal=new St,this.eld=0,this.eldMal=0,this.lage="sta",this.lagesTid=0,this.tryck=this.tryckV=0,this.slag=1,this.puls=0,this.mer=1,this.oka=0,this.minne={},this.golv=0,this.synlig_=1,this.framat=new D(0,0,1);let o=r.S.oga===null?-1:r.nr[r.S.oga??e.ansikte]??0;this.KW=new Ct,this.mot=new D(0,.79,.61),this.ogon=e.ogon.map(l=>({userData:l,bar:r.nr[l.del]??o,position:new D(l.x,l.y,l.z),matrixWorld:new Ct,material:{uniforms:{uFarg:{value:new ht(l.farg||s.glod||e.glod)},uBlink:{value:0},uEld:{value:0},uStyrka:{value:1},uVisir:{value:0},uHalv:{value:new St(l.b,l.h)},uArg:{value:new St(l.arg||0,l.sida||1)}}}})),e.vag&&(this.vagen=new Dl(e)),this.styrka(s.renhet??50,s.klass??0)}get u(){return this.mat.uniforms_}get matt(){return{h:this.B.h*this.B.storlek,b:this.B.b*this.B.storlek}}get topp(){return this.B.h*this.storMal}get mattL(){return{h:this.B.h,b:this.B.b,k:this.S.karna}}get skalan(){return this.rot.matrixWorld.elements[5]||this.storMal}plats(t,e,i,s,r){let a=t===null?void 0:this.B.nr[t];return a===void 0?r.set(e,i,s).applyMatrix4(this.KW):r.set(e,i,s).multiplyScalar(1/this.info.skala).applyMatrix4(this.delM[a].matrixWorld)}mitten(t,e){let i=this.B.nr[t],s=this.B.lada[i??0].mitt;return this.plats(t,s.x,s.y,s.z,e)}glimt(t,e){let{delAv:i}=this.B,s=this.vagen?.pa||this.B.P,r=this.vagen?.na||this.B.N;for(let a=0;a<6;a++){let o=Math.floor(Math.random()*s.count),l=this.delM[i[o]].matrixWorld;if(e.set(r.getX(o),r.getY(o),r.getZ(o)).transformDirection(l),!(e.dot(this.mot)<.35))return t.set(s.getX(o),s.getY(o),s.getZ(o)).applyMatrix4(l).addScaledVector(e,.03*this.skalan),!0}return!1}gor(t,e){t!=="sla"&&(this.byter=!0),this.lage=t,this.lagesTid=0,e&&(this.auraSek=e)}studs(t=-3){this.tryckV+=t}traffad(t,e,i=0){if(this.lage==="vinka"||this.hackar>0||this.strid){t==="sjunk"&&(this.sedan=[e,this.t+i]);return}this.sedan=null,this.gor(t),this.vagv=e,this.sjunkSek=i}styrka(t,e=0){let i=this.ren=Gi(t/100);this.klass=e,this.storMal=this.B.storlek*(.955+.075*i)*(1+.018*e),this.ogonljus=.62+.62*i,this.u.uGlodStyrka.value=this.glodBas=(this.info.ljus??1)*(.45+1.15*i)*(1+.035*e),this.isar=(this.S.isar??1)*(.004+.012*i+.002*e)}losa(t){this.synlig_=1-Math.min(1,t*1.6)}steg(t){let e=this.B,i=this.S,s=this.b,r=e.n;this.t+=t,this.dt_=t,this.lagesTid+=t*(this.sedan&&this.lage==="vinka"?3.2:1);let a=this.t;if(this.sedan&&this.lage==="sta"&&!(this.hackar>0)&&!this.strid){let[g,p]=this.sedan;this.sedan=null,p-a>.6&&this.traffad("sjunk",g,p-a)}let o=this.lagesTid;this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let l=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.titt.x=Os(this.titt.x,this.tittMal.x,6,t),this.titt.y=Os(this.titt.y,this.tittMal.y,6,t);let c=this.fart/this.storMal;this.g=Os(this.g,Gi(this.fart/1.3),this.fart>.1?7:5,t),this.v=c,this.vag+=c*t;let u=i.steg??.7,f=c>.05?Math.min(i.max??12,Math.max(i.min??2.2,c/u)):(i.vila??0)+(this.g>.03?3:0);this.fas+=t*f;let h=this.rot.rotation.y;if(this.forraV!==null&&t>0){let g=h-this.forraV;g=Math.atan2(Math.sin(g),Math.cos(g)),this.svang=Os(this.svang,Gi(g/t,-5,5),6,t)}this.forraV=h,this.tryckV+=(-this.tryck*190-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let d=Gi(this.tryck,-.35,.35);this.r.fill(0),this.d.fill(0),this.e.fill(0),this.k.fill(1),this.em.fill(0),s.x=s.y=s.z=s.rx=s.ry=s.rz=s.lz=0,s.px=e.mitt.x,s.py=e.mitt.y,s.pz=0,s.s=1,s.rull=0,this.oka=0,this.hopp=0,this.sprang=0,this.flyger=!1,this.svav=i.svav?1:0;let m=this.g,v=this.q||(this.q=new Uu(this));if(v.tt=this.tt=(this.tt??a)+t*(1+m),v.t=a,v.g=m,v.l=1-m,v.f=this.fas,v.w=f,v.paren=null,v.tar=null,v.v=c,v.a=Math.sin(a*1.12),v.dt=t,v.sv=this.svang,v.vag=this.vag,s.rz-=Gi(this.svang*.055,-.2,.2)*m,i.gang?.(v,this),v.tar!==null){let g=Math.floor((this.fas+v.tar)/Math.PI);g!==this.trampN&&(this.trampN=g,m>.35&&(this.tramp=(this.tramp||0)+1))}this.trampar=v.tar!==null||!!i.egentakt,this.lagena(v,o,t,a),this.strid?.fore(v,t),this.overgang(t),this.oka-=d*.35,this.stall(a,t,l)}overgang(t){let{r:e,d:i,b:s}=this,r=e.length,a=this.forra||(this.forra={t:9,nu:new Float32Array(2*r+13),av:new Float32Array(2*r+13),ny:new Float32Array(2*r+13)}),o=a.ny;if(o.set(e),o.set(i,r),ip.forEach((l,c)=>o[2*r+c]=s[l]),o[2*r+11]=this.oka,o[2*r+12]=this.hopp,this.byter&&(this.byter=!1,a.klar)){for(let l=0;l<o.length;l++)a.av[l]=a.nu[l]-o[l];a.t=0}if(a.klar=!0,a.t<.3){a.t+=t;let l=Gi(a.t/.3),c=(1-l)*(1-l)*(1+2*l);for(let u=0;u<o.length;u++)o[u]+=a.av[u]*c;e.set(o.subarray(0,r)),i.set(o.subarray(r,2*r)),ip.forEach((u,f)=>s[u]=o[2*r+f]),this.oka=o[2*r+11],this.hopp=o[2*r+12]}a.nu.set(o)}lagena(t,e,i,s){let{b:r,S:a,B:o}=this,l=0,c=1,u=(m,v)=>{for(let g of o.armar){let p=Math.sign(o.led[g].x)||1;this.r[g*3+2]+=p*m,this.r[g*3]-=v}},f=Math.exp(-14*i);this.luft=(this.luft||0)*f,this.huk=(this.huk||0)*f;let h=null;if(this.lage==="jubla")(!this.strid||this.hackar>0)&&(this.hackar=1.6),h=Od(this,t,e,i),l=h.eld,this.lattad=a.svav?1:0,h.klar&&(this.lage="sta");else if(this.lage==="aura"){let m=ds,v=this.auraSek||3,g=Yn(0,m*.9,e)*(1-Yn(m,m+.09,e)),p=Yn(m,m+.2,e)*(1-Yn(m+v,m+v+1.1,e)),x=Math.exp(-(((e-m-.13)/.12)**2)),b=Math.sin(s*1.5);u(-.16*g+(.46+.05*b)*p+.14*x,-.2*g+.14*p),this.hopp+=(.34+.03*b)*p+.1*x,r.rx+=.2*g-.1*p,r.rz+=Math.sin(e*54)*.01*g,l=Math.max(.35*g,p),this.oka+=-.8*this.isar*g+(.075+.04*this.ren+.006*this.klass)*p*(1+.1*b)+.075*x,this.samman=g;let y=this.klass>8;c=1-.45*g+(y?.18:.8)*p+(y?.1:.5)*x,e>m+v+1.15&&(this.lage="sta")}else if(this.lage==="vinka"){let m=Yn(0,.45,e)*(1-Yn(1.35,2,e));l=.55*m,a.vinka?a.vinka(t,m,e):(r.rx+=.24*Math.sin(Yn(.4,1.3,e)*Math.PI),this.hopp+=.2*Math.sin(Yn(.15,.65,e)*Math.PI)+.14*Math.sin(Yn(.75,1.15,e)*Math.PI),r.rz+=.13*Math.sin(e*7)*m),e>2&&(this.lage="sta")}else if(this.lage==="sla")this.hackar=1.6,l=.35,e>(this.igen?.7:.55)&&(this.lage="sta");else if(this.lage==="skydda")this.hackar=1.6,l=.7*(1-Yn(.85,1.2,e)),e>1.2&&(this.lage="sta");else if(this.lage==="traff"){let m=Math.max(0,1-e/.45);r.rx-=.24*m,this.oka+=.09*m*m,r.rz+=Math.sin(e*40)*.05*m,e>.5&&(this.lage="sta")}else if(this.lage==="sjunk"){let m=this.sjunkSek,v=1-this.g,g=Yn(.08,.52,e)*(1-Yn(m,m+.85,e))*v,p=.24*Math.exp(-(((e-.1)/.08)**2))*v,x=(this.vagv||0)-this.rot.rotation.y;r.rx+=p*Math.cos(x)+.32*g,r.rz-=p*Math.sin(x)-.01*g*Math.sin(s*1.3),r.y-=.9*g,this.huk=1.05*g,this.oka-=.55*this.isar*g,u(-.08*g,-.2*g),c=1-.93*g,e>m+.95&&(this.lage="sta")}else if(this.lage==="emot"){let m=1-.6*this.g,v=Yn(.05,.2,e)*(1-Yn(.6,1.1,e))*m,g=Math.exp(-(((e-.06)/.05)**2))*m,p=(this.vagv||0)-this.rot.rotation.y,x=.15*g-.17*v;r.rx+=x*Math.cos(p),r.rz-=x*Math.sin(p)+Math.sin(e*46)*.014*v,this.huk=.45*v*(1-this.g),l=.7*v,c=1+.35*v,e>1.15&&(this.lage="sta")}if(this.hackar>0){let m=this.strid||new Pl(this);m.th=Math.PI/2,m.sk=this.skalan,m.vand=1-m.w.sta,m.mal.set(1.35,.62,0),m.slagtid=.135,m.hall(h?h.pose:this.lage==="skydda"&&e<.95?"SKOLD":this.lage!=="sla"?"sta":e<.115?"HUGG":e<.33?"SLAG":this.igen?"HUGG":"sta"),m.lyfttid=e>.32?.3:e<.02&&m.pose!=="HUGG"?.12:m.lyfttid,r.z+=(m.S.stil?.62:.34)*m.w.SLAG-.1*m.w.HUGG,this.hackar-=i,this.hackar<=0&&(this.strid=null)}else h&&this.strid.hall(h.pose);if(this.strid){let m=this.strid;m.jub=h&&{vis:h.vis,L:e},m.turmal=h&&h.tur}this.eld=Os(this.eld,Math.max(l,this.eldMal||0),10,i);let d=this.lage==="jubla"||this.lage==="aura";this.puls=Os(this.puls||0,d?l:0,d?24:4,i),this.slag=a.takt?a.takt(s,this):1,this.u.uGlodStyrka.value=this.glodBas*c*this.slag}stall(t,e,i=0){let{B:s,S:r,b:a,r:o,d:l,e:c,k:u,M:f,G:h}=this,d=this.isar+this.oka*(r.hel??1);for(let w of s.ordning){let A=s.far[w],M=w*3,T=s.ut[w],C=s.los[w]?d*1.5:d*(s.djup[w]?1:.8),P=s.los[w]?.03:.0022+.006*this.ren*(r.isar??1);Ll.set(s.hem[w].x+l[M]+T.x*C,s.hem[w].y+l[M+1]+T.y*C+P*Math.sin(t*(s.los[w]?.95:1.4)+w*1.7),s.hem[w].z+l[M+2]+T.z*C);let R=f[w];if(Nl.set(o[M],o[M+1],o[M+2]),oa.setFromEuler(Nl),R.compose(Ll,oa,aa.setScalar(u[w])),A>=0&&R.premultiply(f[A]),h[w].copy(R),s.los[w])ao(h[w],c[M]+Math.sin(t*.45+w)*.16,c[M+1]+Math.sin(t*.35+w*2)*.4,c[M+2]+Math.sin(t*.5+w*3)*.14);else if(c[M]||c[M+1]||c[M+2])if(this.em[w]){let U=s.lada[w].mitt,L=s.led[w],z=U.x-L.x,X=U.y-L.y,N=U.z-L.z;h[w].multiply(zl.makeTranslation(z,X,N)),ao(h[w],c[M],c[M+1],c[M+2]),h[w].multiply(zl.makeTranslation(-z,-X,-N))}else ao(h[w],c[M],c[M+1],c[M+2])}let m=this.kroppM;m.makeTranslation(a.px+a.x,a.py,a.pz+a.z),a.lz&&m.multiply(zl.makeRotationZ(a.lz)),ao(m,a.rx-this.lutning,a.ry,a.rz);let v=null;a.rull&&(v=(this.kropp0||(this.kropp0=new Ct)).copy(m),ao(m,a.rull,0,0)),a.s!==1&&m.scale(aa.setScalar(a.s)),this.bakvand&&m.scale(aa.set(1,1,-1)),m.multiply(mr.makeTranslation(-a.px,-a.py,-a.pz)),v&&v.multiply(mr);let g=1e3,p=m.elements;for(let w=0;w<s.n;w++)if(s.fast[w]){let A=mr.multiplyMatrices(m,h[w]).elements,M=s.stod[w];for(let T=0;T<M.length;T+=3){let C=A[1]*M[T]+A[5]*M[T+1]+A[9]*M[T+2]+A[13];C<g&&(g=C)}}let x=-g;if(this.flyger)x=Math.max(x,this.avstamp??x),this.rest=x+g;else{let w=this.rest||0;this.rest=Math.max(w*Math.exp(-30*this.dt_),w-2.2*this.dt_),x+=this.rest,this.avstamp=x}let y=(r.nolla?0:this.vagen?.02:this.svav>.999?Math.max(0,.05-g-a.y-(this.lattad?this.hopp:0)):x*(1-this.svav)+this.svav*Math.max(0,.05-g-a.y))+a.y+this.hopp+this.sprang;if(p[13]+=y,v&&(v.elements[13]+=y),this.golv=g,this.vagen){this.vagen.gor(this.vagfas??.545);let w=this.ogon[0].position,A=this.vagen.oga;w.x=A[0],w.y=A[1]}this.lattad&&this.lage!=="jubla"&&Math.abs(this.hopp)<.001&&(this.lattad=0),this.efter?.(m,h,e);for(let w=0;w<s.n;w++)s.ligger[w]||h[w].premultiply(v&&s.los[w]?v:m);let S=p[13];if(this.strid?.efter(h,m,e),this.strid&&r.nolla&&this.hackar>0&&!this.strid.tur?.y&&!this.strid.tur?.rull){let w=p[13]-S;p[13]-=w;for(let A=0;A<s.n;A++)s.ligger[A]||(h[A].elements[13]-=w)}this.rot.scale.setScalar(this.storMal);let E=this.info.skala;for(let w=0;w<s.n;w++){let A=h[w],M=s.led[w];if(s.ligger[w]){let T=w*3,C=s.stod[w],P=A.elements,R=1e3;for(let U=0;U<C.length;U+=3)R=Math.min(R,P[1]*C[U]+P[5]*C[U+1]+P[9]*C[U+2]);P[13]=-R+Math.max(0,l[T+1])-.012,this.strid?.mark(w,A,e)}A.multiply(mr.makeTranslation(-M.x,-M.y,-M.z)).scale(aa.setScalar(E))}for(let w of this.ogon){let A=w.material.uniforms;A.uBlink.value=i,A.uEld.value=this.eld,A.uStyrka.value=this.synlig_*this.ogonljus*(w.ljus??1)}}varld(t){this.rot.updateMatrix(),this.rot.matrixWorld.copy(this.rot.matrix),this.framat.set(Math.sin(this.rot.rotation.y),0,Math.cos(this.rot.rotation.y));let e=this.rot.matrixWorld,i=this.info.skala,s=this.S;this.KW.multiplyMatrices(e,this.kroppM);for(let r=0;r<this.B.n;r++)this.delM[r].matrixWorld.multiplyMatrices(e,this.G[r]);if(this.strid?.ras&&this.strid.fallna(this.delM),t)for(let r=0;r<this.B.n;r++)t[r].copy(this.delM[r].matrixWorld);for(let r of this.ogon){let a=r.position;if(r.bar<0){if(r.matrixWorld.copy(this.KW),s.mot){Ll.set(a.x,a.y,a.z).applyMatrix4(this.KW);let o=this.skalan;oa.setFromUnitVectors(zy.set(0,0,1),this.mot),r.matrixWorld.compose(Ll,oa,aa.setScalar(o)).multiply(mr.makeTranslation(-a.x,-a.y,-a.z))}}else r.matrixWorld.copy(this.delM[r.bar].matrixWorld).scale(aa.setScalar(1/i));r.matrixWorld.multiply(mr.makeTranslation(a.x+this.titt.x*.035,a.y+this.titt.y*.03,a.z)),r.userData.lut&&r.matrixWorld.multiply(mr.makeRotationZ(-r.userData.lut))}}slut(){if(!this.borta){this.borta=!0,this.mat.dispose(),this.vagen?.slut();for(let t of this.extra)t.dispose?.();this.rot.removeFromParent(),this.slapp?.()}}},Uu=class{constructor(t){this.c=t,this.b=t.b,this.m=t.minne,this.nr=t.B.nr}finns(t){return this.nr[t]!==void 0}langd(t,e,i=1,s="V"){let r=this.c.B;return this.c.S.langd?.[t]??r.led[this.nr[t+s]].y-(e?r.led[this.nr[e+s]].y*i:0)}fri(t,e){let i=this.m;if(i.fri_===void 0){let s=this.c.B,r=9;for(let o of e?[e]:["V","H"]){let l=this.nr[t+o];l!==void 0&&(r=Math.min(r,s.under(l)))}let a=s.led[this.nr[t+"V"]??this.nr[t+"H"]].y-r;i.fri_=Math.acos(1-Gi((.3-r)/a,0,.55))}return i.fri_}jamn(t){let e=this.m;if(e.jamn_===void 0){let i=this.c.B,s=this.nr[t+"V"],r=this.nr[t+"H"];e.jamn_=s===void 0||r===void 0?0:Gi(-(i.under(s)-i.under(r))/(i.lada[s].mitt.x-i.lada[r].mitt.x||1),-.16,.16)}return e.jamn_}R(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.r;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}F(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.d;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}E(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.e;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}M(t,e,i=0,s=0){let r=this.nr[t];r!==void 0&&(this.E(t,e,i,s),this.c.em[r]=1)}S(t,e){let i=this.nr[t];i!==void 0&&(this.c.k[i]*=e)}ner(){this.g>.35&&(this.c.tramp=(this.c.tramp||0)+1)}K(t,e,i,s,r=0,a=1){let o=this.nr[t];if(o===void 0)return;let l=this.c.B.lada[o].mitt,c=this.c.B.led[o],u=c.x-e,f=c.y-i,h=Math.sin(s),d=Math.cos(s),m=Math.hypot(l.x-e,l.y-i)||1,v=(l.x-e)/m*r,g=(l.y-i)/m*r,p=(u+v)*d-(f+g)*h,x=(u+v)*h+(f+g)*d;this.F(t,p-u,x-f,0),this.R(t,0,0,s*a)}Y(t,e){let i=this.nr[t];if(i===void 0)return;let s=this.c.B.led[i],r=Math.sin(e),a=Math.cos(e);this.F(t,s.x*a+s.z*r-s.x,0,s.z*a-s.x*r-s.z),this.R(t,0,e,0)}efter(t,e=.1,i=.05){let s=this.m,r=s["z"+t]=Os(s["z"+t]||0,-this.v*e,2.6,this.dt),a=0;for(let o in this.nr)if(o.startsWith(t)&&/^\d*$/.test(o.slice(t.length))){let l=.6+a*7%5*.2;this.F(o,0,i*this.g*l,r*l),a++}}mot(t,e,i=5){return this.m[t]=Os(this.m[t]??e,e,i,this.dt)}};var ji=new Map,Lu=new Map,Xe={value:0},Ny={lugnt:()=>!1};function By(n=3,t=26){let e=[...ji.keys()].filter(i=>!Lu.get(i));for(let[i,s]of[[r=>!r.endsWith(".s"),n],[r=>r.endsWith(".s"),t]]){let r=e.filter(i);for(;r.length>s;)Oy(r.shift())}}function Oy(n){let t=ji.get(n);t&&(ji.delete(n),t.then(e=>{e.farg.dispose(),e.form.dispose(),e.mat.dispose(),e.info.delar.forEach(i=>i.geometri.dispose())}).catch(()=>{}))}function la(n,t){if(Lu.set(n,Math.max(0,(Lu.get(n)||0)+t)),t>0){let e=ji.get(n);e&&(ji.delete(n),ji.set(n,e))}else By()}async function Hs(n,{srgb:t=!1,sida:e=0}={}){let i=await fetch(n);if(!i.ok)throw new Error(`${i.status} ${n}`);let s=await i.blob(),r={colorSpaceConversion:"none",premultiplyAlpha:"none"};e&&Object.assign(r,{resizeWidth:e,resizeHeight:e,resizeQuality:"medium"});let a=await createImageBitmap(s,r).catch(()=>createImageBitmap(s)),o=new _n(a);return o.flipY=!1,o.colorSpace=t?Hn:Mi,o.generateMipmaps=!0,o.minFilter=zi,o.anisotropy=4,o.needsUpdate=!0,o.onUpdate=()=>{a.close?.(),o.onUpdate=null},o}function Hy(n){let t=new DataView(n);if(t.getUint32(0,!1)!==1129271887)throw new Error("Inte en Coro");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=i.horn,a=new Int16Array(n,s,r*4);s+=r*8;let o=new Int8Array(n,s,r*4);s+=r*4;let l=new Uint16Array(n,s,r*2);s+=r*4;let c=new Uint16Array(n,s,i.index);s+=i.index*2,i.vag&&(i.vag=new Uint16Array(n.slice(s,s+r*2)));let u=new Kr(a,4),f=new Kr(o,4),h={position:new Na(u,3,0,!0),normal:new Na(f,3,0,!0),uv:new Rt(l,2,!0)},d=new Rt(c,1),m=0,v=0;for(let g=0;g<r*4;g+=4){a[g+1]>m&&(m=a[g+1]);let p=Math.abs(a[g]);p>v&&(v=p)}i.matt={h:m/32767*i.skala,b:v/32767*i.skala};for(let g of i.delar){let p=new re;for(let x in h)p.setAttribute(x,h[x]);p.setIndex(d),p.setDrawRange(g.fran,g.antal),p.boundingSphere=new Bi(new D(0,1.2/i.skala,0),2.2/i.skala),g.geometri=p}return i}var Db=(n,t="data/c/")=>la(t+n,1),Lb=(n,t="data/c/")=>la(t+n,-1);function Vy(n,{liten:t=!1,bas:e="data/c/"}={}){let i=e+n+(t?".s":"");if(!ji.has(i)){let s=i,r=Promise.all([fetch(s+".bin").then(a=>{if(!a.ok)throw new Error(`${a.status} ${s}`);return a.arrayBuffer()}).then(Hy),Hs(s+".f.webp",{srgb:!0}),Hs(s+".n.webp"),Hs(s+".m.webp")]).then(([a,o,l,c])=>({info:a,farg:o,form:l,mat:c}));r.catch(()=>ji.delete(i)),ji.set(i,r)}return ji.get(i)}var Du=null,rp={value:null};function Gy(){return Du||(Du=Hs("data/t/fin.webp").then(n=>(n.wrapS=n.wrapT=Pa,rp.value=n,!0)).catch(()=>(Du=null,!1))),Du}var Nu=`
  #ifdef KOD2
  float lasMetall(float b) { return clamp((0.485 - b) * 2.70, 0.0, 1.0); }
  float lasGlod(float b) { return clamp((b - 0.52) * 2.15, 0.0, 1.0); }
  #else
  float lasMetall(float b) { return clamp(b * 2.083, 0.0, 1.0) * step(b, 0.515); }
  float lasGlod(float b) { return clamp((b - 0.53) * 2.13, 0.0, 1.0); }
  #endif`;function Wy({farg:n,form:t,mat:e,info:i},{glod:s="#ffffff",ljusstyrka:r=1,kant:a=1,env:o=1,nara:l=!1}={}){let c=i?.metall===!1?0:1,u=new dl({map:n,normalMap:t,normalMapType:iu,roughnessMap:e,metalnessMap:e,metalness:c,roughness:1,envMapIntensity:o});return i?.kod===2&&(u.defines.KOD2=""),u.uniforms_={uGlod:{value:new ht(s)},uGlodStyrka:{value:r},uKant:{value:a},uKantFarg:{value:new ht(s)},uTid:Xe,uLos:{value:0},uLosFarg:{value:new ht(s)},uVit:{value:0},tKorn:rp,uKorn:{value:i?.korn??1},uAdel:{value:i?.adel??1},uSkala:{value:i?.skala??1},uSkimmer:{value:i?.skimmer??0},uStjarna:{value:i?.stjarna??0},uByter:{value:i?.byter??0},uHal:{value:i?.hal??0}},u.onBeforeCompile=f=>{Object.assign(f.uniforms,u.uniforms_),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>${Nu}
        varying vec3 vObj;
        uniform vec3 uGlod, uKantFarg, uLosFarg; uniform float uGlodStyrka, uKant, uTid, uLos, uVit, uHal;
        float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float brus3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
        vec3 rymd(vec3 w) { // Tomrum är ett hål: genom det ser man stjärnor långt bort. De står stilla när figuren vänder sig.
          float dm = brus3(w * 9.0 + 4.0) * 0.6 + brus3(w * 23.0) * 0.4; vec3 ut = mix(vec3(0.020, 0.028, 0.075), vec3(0.075, 0.022, 0.070), brus3(w * 6.0 + 20.0)) * smoothstep(0.40, 0.85, dm);
          for (int i = 0; i < 3; i++) {
            float n = float(i); vec3 q = w * (52.0 + 58.0 * n) + n * 31.0, c = floor(q); float a = hash3(c), b = hash3(c + 7.1), l = hash3(c + 13.7);
            float r = 0.20 * (0.32 + 0.68 * l * l), d = length(fract(q) - 0.2 - 0.6 * vec3(a, b, hash3(c + 3.3)));
            ut += mix(vec3(0.70, 0.82, 1.0), vec3(1.0, 0.88, 0.74), a * a) * smoothstep(r, r * 0.2, d) * step(0.80 - 0.06 * n + 0.10 * smoothstep(0.55, 0.30, dm), hash3(c + 19.0)) * (0.35 + 1.7 * l) * (0.78 + 0.22 * sin(uTid * (1.0 + 2.0 * b) + a * 40.0));
          }
          return ut;
        }`).replace("#include <roughnessmap_fragment>",`
        vec3 orm = texture2D(roughnessMap, vRoughnessMapUv).rgb;
        float roughnessFactor = roughness * orm.g;
        float glodMask = lasGlod(orm.b);`).replace("#include <metalnessmap_fragment>","float metalnessFactor = metalness * lasMetall(orm.b);").replace("#include <aomap_fragment>",`
        float skugga = orm.r;
        reflectedLight.indirectDiffuse *= skugga;
        reflectedLight.indirectSpecular *= mix(skugga * skugga, 1.0, 0.25);
        reflectedLight.directSpecular = min(reflectedLight.directSpecular * (0.4 + 0.6 * skugga), vec3(mix(1.35, 0.70, metalnessFactor)));`).replace("#include <opaque_fragment>",`
        float puls = 0.82 + 0.18 * sin(uTid * 1.7 + vObj.y * 9.0) + 0.10 * brus3(vObj * 14.0 + vec3(0.0, -uTid * 0.8, 0.0));
        outgoingLight *= 1.0 - 0.85 * glodMask;
        outgoingLight += diffuseColor.rgb * uGlod * glodMask * uGlodStyrka * puls * 2.2;
        if (uHal > 0.0) outgoingLight = rymd(inverseTransformDirection(-normalize(vViewPosition), viewMatrix));
        float blick = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
        float rand = pow(1.0 - blick, 3.2) * (0.35 + 0.65 * skugga);
        outgoingLight += uKantFarg * rand * uKant * 0.55;
        if (uLos > 0.0) {
          float b = brus3(vObj * 9.0) * 0.6 + brus3(vObj * 26.0) * 0.4 + (vObj.y - 0.4) * 0.35;
          float g = uLos * 1.5 - 0.15;
          if (b < g) discard;
          outgoingLight += uLosFarg * (1.0 - smoothstep(0.0, 0.10, b - g)) * 5.0;
        }
        outgoingLight = mix(outgoingLight, vec3(1.0), uVit);
        #include <opaque_fragment>`),l&&jy(f)},u.customProgramCacheKey=()=>"coro-yta-14"+(l?"n":""),u}function jy(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMotObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMotObj = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz - position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vMotObj; uniform sampler2D tKorn;
      #ifndef TILL_VY
      #define TILL_VY(v) (normalMatrix * (v))
      #endif
      uniform float uKorn, uAdel, uSkala, uSkimmer, uStjarna, uByter; vec3 nObj; float adel, kornLjus;
      vec3 vridFarg(vec3 c, float v) { const vec3 k = vec3(0.57735); return max(c * cos(v) + cross(k, c) * sin(v) + k * dot(k, c) * (1.0 - cos(v)), 0.0); }
      vec3 h33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
      const mat3 V1 = mat3(0.36, 0.48, -0.80, -0.80, 0.60, 0.0, 0.48, 0.64, 0.60), V2 = mat3(0.80, -0.36, 0.48, 0.0, 0.80, 0.60, -0.60, -0.48, 0.64);`).replace("#include <map_fragment>",`#include <map_fragment>
      vec4 mt = texture2D(roughnessMap, vRoughnessMapUv);
      vec3 nS = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0, nJ = texture2D(normalMap, vNormalMapUv, 3.0).xyz * 2.0 - 1.0;
      nObj = normalize(mix(nJ, nS, smoothstep(0.035, 0.10, length(nS - nJ))));   // Packningen ger ett svagt rutmönster på blanka, nästan plana ytor. Där används den jämna bilden.
      float metall_ = lasMetall(mt.b), glod_ = lasGlod(mt.b);
      adel = (1.0 - smoothstep(0.20, 0.34, mt.g)) * (1.0 - metall_) * uAdel;
      float kornS = uKorn * smoothstep(0.24, 0.62, mt.g) * (1.0 - 0.75 * metall_) * (1.0 - glod_); kornLjus = 1.0;
      if (kornS > 0.01) {
        vec3 w = pow(abs(nObj), vec3(5.0)); w /= w.x + w.y + w.z; vec3 q = vObj * uSkala * 1.55;
        vec3 a = texture2D(tKorn, q.zy).rgb - 0.5, b = texture2D(tKorn, q.xz + 0.37).rgb - 0.5, c = texture2D(tKorn, q.xy + 0.71).rgb - 0.5;
        nObj = normalize(nObj + 1.9 * kornS * (w.x * vec3(0.0, a.g, a.r) + w.y * vec3(b.r, 0.0, b.g) + w.z * vec3(c.r, c.g, 0.0)));
        kornLjus = 1.0 + 1.25 * kornS * (w.x * a.b + w.y * b.b + w.z * c.b);
        diffuseColor.rgb *= kornLjus * kornLjus;
      }
      if (uSkimmer > 0.0 && glod_ > 0.01) { // Färgerna i stenen byter plats när man vänder på den.
        vec3 Vs = normalize(vMotObj); float fas = dot(Vs, normalize(vec3(0.9, 0.35, 0.25))) * 5.0 + dot(nObj, Vs) * 2.0 + vObj.y * uSkala * 1.4;
        diffuseColor.rgb = vridFarg(diffuseColor.rgb, uSkimmer * 1.1 * sin(fas)) * (1.0 + uSkimmer * 0.45 * sin(fas * 1.7 + vObj.x * uSkala * 5.0));
      }
      if (uByter > 0.0) { // Alexandrit: grön från ett håll och röd från ett annat. Gränsen vandrar över kroppen när den vänder sig.
        vec3 Vb = normalize(vMotObj), pb = vObj * uSkala, cb = diffuseColor.rgb;
        float vb = smoothstep(-0.26, 0.26, sin(atan(Vb.x, Vb.z) * 2.4 + pb.x * 1.35 + (pb.y - 1.2) * 0.60 + uTid * 0.20 + 0.10));
        diffuseColor.rgb = mix(cb, vec3(cb.g * 1.10 + cb.r * 0.10, cb.r * 0.62, cb.b * 0.52 + cb.r * 0.18), vb * uByter);
      }`).replace("#include <normal_fragment_maps>","normal = normalize(TILL_VY(nObj));").replace("float puls =",`
      #ifdef USE_ENVMAP
      if (adel > 0.01) { // Inuti kristallen: plana sprickor som fångar ljuset, och flyttar sig när man vänder på den.
        vec3 Vo = normalize(vMotObj), Ro = refract(-Vo, nObj, 0.66); float dj = 0.0; vec3 inre = vec3(0.0); vec3 p0 = vObj * uSkala;
        for (int i = 0; i < 2; i++) {
          vec3 q = (i == 0 ? V1 : V2) * (p0 + Ro * (i == 0 ? 0.05 : 0.13)) * (i == 0 ? vec3(13.0, 7.0, 13.0) : vec3(6.0, 9.0, 6.0));
          vec3 fr = min(fract(q), 1.0 - fract(q)); float mj = smoothstep(0.0, 0.30, min(fr.x, min(fr.y, fr.z)));   // Sprickorna tonar ut mot kanten.
          vec3 h = h33(floor(q) + float(i) * 17.0), n = normalize(h - 0.5), r = reflect(Ro, n);
          vec3 v = inverseTransformDirection(normalize(TILL_VY(r)), viewMatrix);
          inre += textureCubeUV(envMap, v, 0.10).rgb * (0.35 + 0.9 * h.z) * mj * (i == 0 ? 0.90 : 0.72);
        }
        float bl = clamp(dot(Vo, nObj), 0.0, 1.0);
        outgoingLight += diffuseColor.rgb * inre * envMapIntensity * adel * (0.35 + 0.65 * bl) * (0.4 + 0.6 * skugga) * 1.5;
      }
      #endif
      if (uStjarna > 0.0) { // Stjärnsafir: tre knippen av hårfina nålar inuti stenen blir en stjärna med sex strålar, som glider när man vänder på den.
        float slat = 1.0 - smoothstep(0.14, 0.26, mt.g);
        if (slat > 0.0) {
          vec3 ps = vObj * uSkala; bool br = abs(ps.x) < 0.78;
          vec3 ms = br ? vec3(0.0, 1.24, -0.12) : vec3(sign(ps.x) * 1.12, ps.y < 0.84 ? 0.48 : 1.10, -0.06), rs = br ? vec3(1.0, 1.02, 0.72) : vec3(0.42, 0.42, 0.50);
          vec3 ns = normalize((ps - ms) / (rs * rs)), Vs = normalize(vMotObj);
          vec2 hs = (ns.xy - (br ? vec2(0.0, -0.24) : vec2(0.0, 0.02))) * 0.60 - Vs.xy * vec2(0.30, 0.16); float str = 0.0, av = dot(hs, hs);   // Mitt på bröstet när man står framför den.
          for (int i = 0; i < 3; i++) { float v = 0.26 + float(i) * 1.0472; float a = dot(hs, vec2(cos(v), sin(v))) / (0.0085 + 0.020 * exp(-av * 90.0)); str += exp(-a * a); }
          outgoingLight += (vec3(0.62, 0.80, 1.0) * str * (0.75 * exp(-av * 16.0) + 0.55 * exp(-av * 160.0)) + vec3(0.9, 0.96, 1.0) * 0.9 * exp(-av * 1400.0)) * slat * uStjarna * (0.86 + 0.14 * sin(uTid * 1.3));
        }
      }
      float puls =`)}function Xy(n){return new dt({side:nn,uniforms:{uFarg:{value:new ht("#e9f0ff")},uTjock:{value:.011},uSynlig:{value:1},uOga:{value:new Gt(.5/n,1.6/n,.3/n,.05/n)}},vertexShader:"uniform float uTjock; varying vec3 vO; void main() { vO = position; vec4 p = modelViewMatrix * vec4(position, 1.0); vec3 n = normalMatrix * normal; p.xyz += normalize(vec3(n.xy, 0.0) + vec3(1e-5, 0.0, 0.0)) * uTjock; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uFarg; uniform float uSynlig; uniform vec4 uOga; varying vec3 vO; void main() { if (uSynlig < 0.01 || (abs(vO.x) < uOga.x && abs(vO.y - uOga.y) < uOga.z && vO.z > uOga.w)) discard; gl_FragColor = vec4(uFarg * uSynlig, 1.0); }"})}function Yy([n,t,e,i]){let s=new dt({transparent:!0,depthWrite:!1,blending:zn,blendSrc:bn,blendDst:ei,uniforms:{uTid:Xe,uSynlig:{value:1},uR:{value:i}},vertexShader:"varying vec2 vP; uniform float uR; void main() { vP = position.xy * 3.6; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); float s = length(modelMatrix[0].xyz); vec2 q = mat2(0.966, -0.259, 0.259, 0.966) * vP * uR * s; gl_Position = projectionMatrix * vec4(c.xy + q, c.z + 0.34 * s, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig;
      float h1(vec2 p) { p = fract(p * vec2(0.1031, 0.1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
      float br(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
      vec3 glod(float t) { return mix(mix(vec3(0.55, 0.035, 0.0), vec3(1.0, 0.36, 0.05), smoothstep(0.0, 0.45, t)), vec3(1.0, 0.93, 0.82), smoothstep(0.40, 1.0, t)); }
      vec3 skiva(float rd, float v, float fart) { // Gruset snurrar fortare ju närmare det kommer.
        float a = v - uTid * 1.6 / pow(max(rd, 1.0), 1.5), n = br(vec2(rd * 7.0, a * 3.0 + 40.0)) * 0.55 + br(vec2(rd * 19.0, a * 6.0 + 9.0)) * 0.45;
        float l = smoothstep(1.22, 1.42, rd) * exp(-(rd - 1.35) * 0.95) * smoothstep(3.45, 2.3, rd) * (0.45 + 0.95 * n), ljus = 1.0 + 0.62 * fart;       // Den sida som kommer emot en är ljusare och blåare.
        return mix(glod(clamp(l * ljus * 1.05, 0.0, 1.0)), vec3(0.62, 0.80, 1.0), 0.42 * max(fart, 0.0)) * l * ljus * 2.3;
      }
      void main() {
        float r = length(vP), v = atan(vP.y, vP.x), sk = smoothstep(1.03, 0.97, r); vec3 c = vec3(0.0); float tack = sk;
        vec2 q = vec2(vP.x, vP.y / 0.235); float rd = length(q), fram = smoothstep(0.02, -0.02, vP.y);
        vec3 plan = skiva(rd, atan(q.y, q.x), -q.x / max(rd, 0.01));
        c += plan * (1.0 - sk) * (1.0 - fram);                                                       // Skivan bakom hålet …
        float b = (r - 1.02) / (0.42 + 0.20 * sin(v)); c += skiva(1.35 + max(b, 0.0) * 1.7, v * 1.0, -cos(v)) * step(0.0, b) * smoothstep(1.0, 0.55, b) * mix(0.35, 1.05, smoothstep(-0.5, 0.6, sin(v))) * (1.0 - fram * 0.35);   // … syns ovanför det, för ljuset böjs runt.
        c += vec3(1.0, 0.90, 0.74) * exp(-pow((r - 1.045) / 0.022, 2.0)) * (1.15 - 0.45 * cos(v));      // Ljusringen.
        c = mix(c, plan + c * 0.25, fram * smoothstep(0.02, 0.16, max(plan.r, plan.b)));                  // Skivan framför.
        c += vec3(1.0, 0.42, 0.12) * 0.10 * exp(-max(r - 1.0, 0.0) * 1.9) * (1.0 - sk);
        float kant = smoothstep(3.55, 2.6, r); c *= kant * uSynlig;
        gl_FragColor = vec4(c, clamp(tack + 0.55 * exp(-max(r - 1.0, 0.0) * 3.2) + max(c.r, c.b) * 0.5, 0.0, 1.0) * uSynlig * kant);
      }`}),r=new mt(new Ue(2,2),s);return r.position.set(n,t,e),r.renderOrder=4,r.frustumCulled=!1,r}var $y="varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Hl=`
  varying vec2 vUv; uniform vec3 uFarg; uniform float uBlink, uEld, uStyrka, uVisir, uTid; uniform vec2 uHalv, uArg;
  float rund(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  void main() {
    vec2 p = vUv * uHalv * 2.6;
    float oppen = max(1.0 - uBlink, 0.04);
    vec2 h = vec2(uHalv.x * (1.0 + 0.10 * uBlink + 0.06 * uEld), uHalv.y * oppen * (1.0 + 0.10 * uEld));
    float d = rund(p, h, min(h.x, h.y));
    if (uArg.x != 0.0) { // Arg: ögats överkant sluttar in mot mitten.
      vec2 nb = normalize(vec2(-uArg.y * uArg.x, 1.0)); float sn = dot(p - vec2(0.0, h.y * (0.96 - 0.62 * abs(uArg.x))), nb), ks = 0.30 * uHalv.x, hj = max(ks - abs(d - sn), 0.0);
      d = max(d, sn) + hj * hj / (4.0 * ks);
    }
    float m = min(uHalv.x, uHalv.y), inne = 1.0 - smoothstep(-0.10 * m, 0.10 * m, d), rand_ = smoothstep(1.0, 0.72, max(abs(vUv.x), abs(vUv.y)));   // Skenet tar slut innan rutan gör det.
    float sken = exp(-max(d, 0.0) / (m * (0.55 + 0.35 * uEld))) * (0.16 + 0.30 * uEld) * rand_;
    if (uVisir > 0.5) inne *= 0.75 + 0.25 * sin(vUv.x * 9.0 - uTid * 3.0);
    float djup = clamp(-d / (m * 0.85), 0.0, 1.0), sluttning = mix(0.72, 1.08, smoothstep(0.9, -0.7, p.y / max(h.y, 0.001)));
    vec3 f = (mix(uFarg * uFarg, mix(uFarg, vec3(1.0), 0.55), smoothstep(0.10, 0.75, djup)) * inne * mix(0.95, 1.75, djup) * (1.0 + 0.75 * uEld) * sluttning + uFarg * sken) * uStyrka;
    gl_FragColor = vec4(f, 1.0);
    if (max(f.r, max(f.g, f.b)) < 0.004) discard;
  }`;function Ky(n,t){let e=new qn,i=n.ogon.map(s=>{let r=new dt({vertexShader:$y,fragmentShader:Hl,transparent:!0,depthWrite:!1,blending:Te,uniforms:{uFarg:{value:new ht(s.farg||t)},uBlink:{value:0},uEld:{value:0},uStyrka:{value:1},uTid:Xe,uVisir:{value:s.slag==="visir"?1:0},uHalv:{value:new St(s.b,s.h)},uArg:{value:new St(s.arg||0,s.sida||1)}}}),a=new mt(new Ue(s.b*5.2,s.h*5.2),r);return a.position.set(s.x,s.y,s.z),a.rotation.z=-(s.lut||0),a.userData=s,a.renderOrder=5,e.add(a),a});return{grupp:e,alla:i}}function Zy([n,t,e,i]){let s=new dt({transparent:!0,depthWrite:!1,side:Se,blending:Te,uniforms:{uTid:Xe,uSynlig:{value:1}},vertexShader:"varying vec2 vP; void main() { vP = position.xy * 2.1; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig;
      float h1(vec3 p) { p = fract(p * vec3(0.1031, 0.1130, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      float br(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main() {
        float r = length(vP); vec2 u = vP / max(r, 0.001);
        float n = br(vec3(u * 3.2, uTid * 0.10)) * 0.6 + br(vec3(u * 9.0, uTid * 0.16 + 5.0)) * 0.4, fin = br(vec3(u * 26.0, uTid * 0.22 + 9.0));
        float str = pow(n, 2.6) * (0.45 + 0.9 * fin) * smoothstep(0.55, 1.02, r) * exp(-max(r - 1.0, 0.0) * (2.2 + 3.0 * (1.0 - n)));       // Strålarna.
        float linje = exp(-pow((r - 1.0) / 0.0065, 2.0)) * 0.85 + exp(-abs(r - 1.0) / 0.045) * 0.20, inne = 0.30 * exp(-r * r * 1.8);
        float s = (str * 1.9 + linje * (0.6 + 0.8 * n) + inne) * smoothstep(2.05, 1.35, r);
        gl_FragColor = vec4(mix(vec3(1.0, 0.62, 0.24), vec3(1.0, 0.95, 0.82), clamp(s * 0.9, 0.0, 1.0)) * s * uSynlig, 1.0);
      }`}),r=new mt(new Ue(2,2),s);return r.scale.setScalar(2.1*i),r.position.set(n,t,e-.02),r.renderOrder=3,r}async function Bu(n,t={}){let e=(t.bas||"data/c/")+n+(t.liten?".s":""),i=Vy(n,t);la(e,1);let s=await i.catch(x=>{throw la(e,-1),x}),r=!t.liten&&await Gy(),{info:a}=s,o=t.glod||a.glod,l=new qn,c=Wy(s,{glod:o,kant:a.kant??1,nara:!t.liten,...t});if(r||(c.uniforms_.uKorn.value=0),a.ny){let x=new Bl(n,a,c,t);return x.nyckel=e,x.slapp=()=>la(e,-1),x}let u={},f=[],h=[],d=a.hal?Xy(a.skala):null;d&&f.push(d);for(let x of a.delar){let b=new qn;b.position.set(...x.led);let y=new mt(x.geometri,c);if(y.scale.setScalar(a.skala),y.position.set(-x.led[0],-x.led[1],-x.led[2]),y.castShadow=y.receiveShadow=!!t.skugga,y.layers.enable(1),b.add(y),d){let S=new mt(x.geometri,d);S.scale.copy(y.scale),S.position.copy(y.position),b.add(S)}b.userData={hem:b.position.clone(),del:x,nat:y},u[x.namn]=b}for(let x of a.delar){let b=x.under&&u[x.under];b?(u[x.namn].position.sub(new D(...a.delar.find(y=>y.namn===x.under).led)),u[x.namn].userData.hem.copy(u[x.namn].position),b.add(u[x.namn])):l.add(u[x.namn])}let m=Ky(a,o),v=a.ansikte||"huvud",g=a.delar.find(x=>x.namn===v)?.led||[0,0,0];if(m.grupp.position.set(-g[0],-g[1],-g[2]),(u[v]||l).add(m.grupp),a.korona){let x=Zy(a.korona);(u.kropp?(x.position.sub(new D(...a.delar.find(b=>b.namn==="kropp").led)),u.kropp):l).add(x),f.push(x.material),h.push(x)}if(a.ring){let x=Il(Xe);(u.kropp?(x.position.sub(new D(...a.delar.find(b=>b.namn==="kropp").led)),u.kropp):l).add(x),f.push(x.material),h.push(x)}if(a.avgrund){let x=Yy(a.avgrund);(u.kropp?(x.position.sub(new D(...a.delar.find(b=>b.namn==="kropp").led)),u.kropp):l).add(x),f.push(x.material),h.push(x)}let p=new zu(n,a,l,u,m.alla,c,t);return Object.assign(p,{nyckel:e,extra:f,skivor:h,linje:d}),p}var Jy={huvud:[0,1.05,.1],brost:[0,.1,.35],brostV:[-.62,.05,.55],brostH:[.62,.05,.55],mage:[0,-.35,.3],hoft:[0,-.95,.05],armV:[-1.05,.1,0],armH:[1.05,.1,0],underV:[-.2,-.95,.1],underH:[.2,-.95,.1]};var Ol=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Wi=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Qy=n=>{let t=n%1.45;return .62+.8*Math.exp(-t*6)+(t>.24?.52*Math.exp(-(t-.24)*6):0)},sp=n=>{let t=Math.floor(n/3.1),e=Math.sin(t*12.9898)*43758.5453,i=n-3.1*t-.9*(e-Math.floor(e));return i<0?.42:.42+1.5*Math.exp(-i*1.7)+.75*Math.exp(-i*15)+(i>.12?.55*Math.exp(-(i-.12)*11):0)},qy=[new as({color:16711680,blending:Vn,depthTest:!1}),new as({color:65280,blending:Te,depthTest:!1})],zu=class{constructor(t,e,i,s,r,a,o){Object.assign(this,{id:t,info:e,rot:i,led:s,ogon:r,mat:a,val:o}),this.t=Math.random()*10,this.blink=1+Math.random()*3,this.blinkar=0,this.gang=0,this.fart=0,this.titt=new St,this.tittMal=new St,this.eld=0,this.mer=1,this.lage="sta",this.lagesTid=0,this.hopp=0,this.tryck=0,this.tryckV=0,this.utat=Object.entries({...Jy,...e.utat}).filter(([l])=>s[l]),this.svavar=Object.values(s).filter(l=>l.userData.del.slag==="svav"||l.userData.del.slag==="snurra"),this.takt=e.hjarta?Qy:e.blixt?sp:null,this.slag=1,this.styrka(o.renhet??50,o.klass??0)}get u(){return this.mat.uniforms_}get matt(){return this.info.matt}gor(t,e){this.lage=t,this.lagesTid=0,e&&(this.auraSek=e)}styrka(t,e=0){let i=this.ren=Math.max(0,Math.min(1,t/100)),{led:s,info:r}=this;this.klass=e,this.storMal=.955+.075*i,this.ogonljus=.62+.62*i,this.u.uGlodStyrka.value=this.glodBas=(r.ljus??1)*(.45+1.15*i)*(1+.035*e),this.isar=(r.isar??1)*(.002+.02*i+.0055*e);let a=1+.17*(i-.45),o=1+.3*(i-.45);for(let l of["V","H"])s["arm"+l]?.userData.nat.parent.scale.setScalar(a),s["under"+l]&&s["under"+l].userData.nat.parent.scale.setScalar(o/a);for(let l in r.vaxt||{}){let c=Math.max(0,Math.min(1,(t-r.vaxt[l]+10)/34)),u=s[l];u&&(u.scale.setScalar(Math.max(.001,c*c*(3-2*c)*(.75+.35*i))),u.visible=c>.02)}}losa(t){this.u.uLos.value=t;let e=1-Math.min(1,t*1.6);for(let i of this.extra||[])i.uniforms.uSynlig.value=e;if(this.synlig_=e,this.lage!=="falla")for(let i of this.ogon)i.material.uniforms.uStyrka.value=e*this.ogonljus}maskera(t){let e=t<0?this.mat:qy[t];for(let i in this.led)this.led[i].userData.nat.material=e}studs(t=-3){this.tryckV+=t}steg(t){let{led:e}=this;this.t+=t,this.lagesTid+=t;let i=this.t,s=this.lagesTid;this.tryckV+=(-this.tryck*190-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let r=Math.max(-.35,Math.min(.35,this.tryck)),a=this.storMal;this.rot.scale.set(a*(1-r*.55),a*(1+r),a*(1-r*.55)),this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let o=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.titt.x=Ol(this.titt.x,this.tittMal.x,6,t),this.titt.y=Ol(this.titt.y,this.tittMal.y,6,t);for(let R of this.ogon){let U=R.material.uniforms;U.uBlink.value=o,U.uEld.value=this.eld,R.position.x=R.userData.x+this.titt.x*.035,R.position.y=R.userData.y+this.titt.y*.03}let l=Math.min(1,this.fart/1.6),c=1-l;this.gang+=t*(3.6+this.fart*3.1);let u=Math.sin(this.gang),f=Math.sin(i*1.12),h=e.kropp,d=e.huvud,m=f*.009*c+Math.abs(u)*.05*l,v=u*.055*l,g=Math.sin(i*.52)*.02*c-u*.03*l,p=Math.sin(i*.9+1)*.02*c-this.titt.y*.16,x=Math.sin(i*.41)*.06*c+this.titt.x*.34,b=Math.min(2.35,this.info.upp??1.2),y=Math.min(2.7,this.info.fram??1.4),S=[0,0,0],E=[0,0,0],w=0,A=.1*l;S=[u*.75*l+f*.03*c,0,-.03+f*.035*c],E=[-u*.75*l+f*.03*c,0,.03-f*.035*c];let M=0,T=0,C=0,P=1;if(this.lage==="jubla"){let R=Wi(0,.42,s),U=Wi(.42,.62,s),L=1-Wi(1.75,2.5,s),z=U*L,X=R*(1-U);S=[S[0]-.1*z+.16*X,0,S[2]-(.34*z-.1*X)],E=[E[0]-.1*z+.16*X,0,E[2]+(.34*z-.1*X)],C=.075*X-.03*z,A+=.1*X-.07*z,p+=.16*X-.1*z,M=Math.max(.35*X,z),T=.03*z+.045*Math.exp(-Math.pow((s-.62)/.12,2)),v+=Math.sin(s*46)*.006*X,s>2.5&&(this.lage="sta")}else if(this.lage==="aura"){let R=ds,U=this.auraSek||3,L=Wi(0,R*.9,s)*(1-Wi(R,R+.09,s)),z=Wi(R,R+.2,s)*(1-Wi(R+U,R+U+1.1,s)),X=Math.exp(-(((s-R-.13)/.12)**2)),N=Math.sin(i*1.5);S=[S[0]*(1-z)+.42*L-.24*z,0,S[2]+.2*L-(.66+.05*N)*z-.16*X],E=[E[0]*(1-z)+.42*L-.24*z,0,E[2]-.2*L+(.66+.05*N)*z+.16*X],C=.15*L,w=(.3+.03*N)*z+.1*X,A=A*(1-z)+.24*L-.12*z,p+=.34*L-.26*z,M=Math.max(.35*L,z),T=-.4*this.isar*L+(.115+.045*this.ren+.007*this.klass)*z*(1+.1*N)+.085*X,v=v*(1-z)+Math.sin(s*54)*.011*L;let B=this.klass>8||this.takt===sp;P=1-.45*L+(B?.18:.8)*z+(B?.1:.5)*X,s>R+U+1.15&&(this.lage="sta")}else if(this.lage==="vinka"){let R=Wi(0,.45,s)*(1-Wi(1.35,2,s));E=[E[0]-Math.min(1.35,y)*.85*R,0,E[2]+.1*R],v-=.025*R,p+=.13*Math.sin(Wi(.5,1.2,s)*Math.PI),M=.55*R,s>2&&(this.lage="sta")}else if(this.lage==="sla"){let R=s<.16?-(s/.16)*.7:Math.max(0,1-Math.abs(s-.26)/.34)*1.9;E=[-Math.min(R*1.35,y),0,.35],A+=R*.16,x-=R*.22,s>.62&&(this.lage="sta")}else if(this.lage==="skydda"){let R=Math.min(1,s*9)*Math.max(0,1-Math.max(0,s-.7)*4);S=[-Math.min(1.45,y)*R,0,-.35*R],E=[-Math.min(1.45,y)*R,0,.35*R],A-=.06*R,p+=.12*R,s>1&&(this.lage="sta")}else if(this.lage==="krossa"){let R=s<.3?s/.3:Math.max(0,1-(s-.3)*6),U=s<.3?0:Math.max(0,1-Math.abs(s-.42)/.3);S=[-y*R-.6*U,0,-.35*R],E=[-y*R-.6*U,0,.35*R],w=.34*Math.sin(Math.min(1,s/.42)*Math.PI),A+=U*.24-R*.12,s>.85&&(this.lage="sta")}else if(this.lage==="traff"){let R=Math.max(0,1-s/.45);A-=.32*R,p-=.25*R,g+=Math.sin(s*40)*.09*R,s>.5&&(this.lage="sta")}else if(this.lage==="falla"){let R=Math.min(1,s*1.7);A-=1.32*R*R,m-=.1*R;for(let U of this.ogon)U.material.uniforms.uStyrka.value=Math.max(.08,1-s*1.2)*this.ogonljus}h&&(h.position.copy(h.userData.hem),h.position.y+=m+w-C,h.rotation.set(A,0,v)),d&&d.rotation.set(p*.5,x*.3,g*.4),e.armV?.rotation.set(...S),e.armH?.rotation.set(...E),this.eld=Ol(this.eld,Math.max(M,this.eldMal||0),10,t),this.puls=this.lage==="jubla"||this.lage==="aura"?M:Ol(this.puls||0,0,4,t),(P!==1||this.mer!==1)&&(this.mer=P,this.u.uGlodStyrka.value=this.glodBas*P);for(let[R,[U,L,z]]of this.utat){let X=e[R],N=X.userData.hem,B=this.isar+T,Y=(.1+.16*this.ren)*B*Math.sin(i*1.15+U*3+L*5)+.0015*Math.sin(i*1.5+L*2);X.position.set(N.x+U*B+U*Y,N.y+L*B+(R==="huvud"?1:.5)*Y,N.z+z*B+z*Y)}h&&(h.position.y+=(this.isar+T)*.9),e.benV&&(e.benV.rotation.x=-u*.62*l,e.benH.rotation.x=u*.62*l,e.benV.position.y=e.benV.userData.hem.y+Math.max(0,-Math.cos(this.gang))*.05*l+w,e.benH.position.y=e.benH.userData.hem.y+Math.max(0,Math.cos(this.gang))*.05*l+w),this.takt&&(this.slag=1+(this.takt(i)-1)*(Ny.lugnt()?.35:1),this.u.uGlodStyrka.value=this.glodBas*P*this.slag),this.svavar.forEach((R,U)=>{let L=R.userData.hem;if(this.info.snurr&&R.userData.del.namn==="ring"){R.position.set(L.x,L.y+Math.sin(i*.8)*.012,L.z),R.rotation.z=i*this.info.snurr;return}R.userData.del.slag==="snurra"?(R.rotation.y=i*.55,R.position.set(L.x,L.y+Math.sin(i*1.1)*.03,L.z)):(R.position.set(L.x*(1+T*1.6)+Math.sin(i*.6+U*2.1)*.012,L.y+Math.sin(i*.95+U*1.7)*.035+T*.8,L.z),R.rotation.set(Math.sin(i*.45+U)*.1,Math.sin(i*.35+U*2)*.24,Math.sin(i*.5+U*3)*.08))})}slut(){if(!this.borta){this.borta=!0,this.mat.dispose();for(let t of this.extra||[])t.dispose();for(let t of this.skivor||[])t.geometry.dispose();this.ogon.forEach(t=>{t.geometry.dispose(),t.material.dispose()}),this.rot.removeFromParent(),la(this.nyckel,-1)}}};var fn=`float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
  float br(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float br3(vec3 x) { float i = floor(x.z), f = fract(x.z); f = f * f * (3.0 - 2.0 * f); return mix(br(x.xy + i * vec2(17.3, 41.7)), br(x.xy + (i + 1.0) * vec2(17.3, 41.7)), f); }`,Ou="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",cp=`varying vec2 vUv; uniform sampler2D tB; uniform vec2 uSteg;
  void main() { vec4 s = texture2D(tB, vUv) * 0.1964; for (int i = 1; i < 5; i++) { float f = float(i), v = exp(-f * f / 8.0) * 0.1964; s += (texture2D(tB, vUv + uSteg * f) + texture2D(tB, vUv - uSteg * f)) * v; } gl_FragColor = s; }`,ap={9:1,10:3,11:2},t_=`#define PROV 8
  varying vec2 vUv; uniform sampler2D tNara, tFjarr; uniform vec3 uFarg[10]; uniform vec4 uVar[2], uKraft[2], uSlag[2]; uniform float uAsp, uTid;
  ${fn}
  float sten(sampler2D t, vec2 u, float kanal) { vec4 b = texture2D(t, u); return kanal < 0.5 ? b.r : b.g; }
  // Har stenen flera färger går de in i varandra från sida till sida.
  vec3 tonen(int b, float antal, vec2 p, float n) { if (antal < 1.5) return uFarg[b]; float q = clamp(0.5 + p.x * 0.62 + (n - 0.5) * 0.22 + 0.10 * sin(p.y * 5.0 + 1.0), 0.0, 0.9999) * (antal - 1.0); int i = int(q); return mix(uFarg[b + i], uFarg[b + i + 1], q - float(i)); }
  // Den som faller har ingen låga uppåt: luften brinner framför stenen och dras ut till en lång, mjuk svans efter den.
  vec3 vinden(vec4 v, float kr, vec2 w, int b, float kanal) {
    if (kr < 0.004 || v.z < 0.001) return vec3(0.0);
    vec2 p = (vUv - v.xy) / v.z * vec2(uAsp, 1.0), e = v.z / vec2(uAsp, 1.0); float t = uTid, s = dot(p, w), q = p.y * w.x - p.x * w.y; q += 0.020 * sin(s * 7.0 - t * 2.0) + 0.010 * sin(s * 17.0 + q * 5.0 - t * 3.4);
    float n = smoothstep(0.20, 0.80, br(vec2(q * 7.0 + 30.0, s * 1.3 - t)) * 0.60 + br(vec2(q * 15.0 + 70.0, s * 2.4 - t * 1.7)) * 0.40), f = br(vec2(q * 34.0 + 90.0, s * 2.2 - t * 2.4)) * 0.6 + br(vec2(q * 66.0 + 150.0, s * 4.0 - t * 3.6)) * 0.4, lang = (0.45 + 0.95 * n) * (0.55 + 0.45 * kr), vikt = 0.0; vec3 a = vec3(0.0);
    for (int i = 0; i < 20; i++) { float j = (float(i) + 0.5) / 20.0, m = pow(1.0 - j, 0.8); vec2 d = w * lang * j * e; a += m * vec3(sten(tNara, vUv - d * 0.26, kanal), mix(sten(tNara, vUv - d * 0.60, kanal), sten(tFjarr, vUv - d * 0.60, kanal), 0.35), mix(sten(tNara, vUv - d * 1.45, kanal), sten(tFjarr, vUv - d * 1.45, kanal), 0.75)); vikt += m; }
    a = smoothstep(0.03, 0.85, a / vikt) * (0.18 + 0.95 * n) * (0.10 + 1.50 * f);
    float skal = smoothstep(0.05, 1.0, sten(tNara, vUv + w * 0.022 * e, kanal)) * (0.1 + 0.9 * smoothstep(-0.05, -0.42, s)) * (0.35 + 0.8 * f);         // Den tunna glöden som pressas ihop framför.
    return (uFarg[b] * a.x * 0.72 + uFarg[b + 1] * a.y * 0.85 + uFarg[b + 2] * a.z * 0.95 + uFarg[b + 3] * skal * 1.5 + uFarg[b + 4] * sten(tFjarr, vUv, kanal) * 0.26) * kr;
  }
  vec3 en(vec4 v, vec4 k, vec4 w, int b, float kanal) {
    if (w.w > 0.5) return vinden(v, k.x, w.xy, b, kanal); vec3 farg;
    if (k.x < 0.004 || v.z < 0.001) return vec3(0.0);
    vec2 p = (vUv - v.xy) / v.z * vec2(uAsp, 1.0), d; float r = length(p) + 1e-4, slag = v.w, t = uTid, n, f;      // En enhet är en figur hög.
    if (slag < 1.5) { // Lågor: uppåt, eller nedåt som rinnande mörker. De dras ihop mot mitten på vägen, så att ingen låga får en rak kant.
      float up = slag < 0.5 ? 1.0 : -1.0, y = p.y * up, x = p.x + 0.050 * sin(y * 6.0 - t * 1.6 + p.x * 3.0) + 0.022 * sin(y * 15.0 - t * 2.9);
      d = vec2(0.12 * sin(y * 7.0 - t * 1.7 + p.x * 3.0) * up - p.x * 0.42 * up, up); float g = slag < 0.5 ? 1.0 : 0.45;
      n = br(vec2(x * 5.4, y * 1.7 - t * 0.95 * g)) * 0.60 + br(vec2(x * 12.0 + 7.0, y * 3.4 - t * 1.7 * g)) * 0.40; f = br(vec2(x * 27.0, y * 3.2 - t * 2.4 * g)) * 0.6 + br(vec2(x * 52.0, y * 6.0 - t * 3.6 * g)) * 0.4;
    } else { // Runt om: solens krona utåt, eller virveln in mot bröstet. Riktningen är en punkt på en cirkel, så att varvet aldrig får en skarv.
      float ut = slag > 2.5 ? 1.0 : -1.0, v2 = slag > 2.5 ? r * 0.35 + t * 0.03 : r * 2.6 - t * 0.22, c = cos(v2), s_ = sin(v2); vec2 u = p / r, w = vec2(u.x * c - u.y * s_, u.x * s_ + u.y * c); d = u + (slag > 2.5 ? vec2(0.0) : vec2(-u.y, u.x) * 1.5);
      n = br3(vec3(w * 3.4 + 9.0, r * 0.9 - t * ut * 0.34)) * 0.55 + br3(vec3(w * 8.0 + 21.0, r * 1.5 - t * ut * 0.55)) * 0.45; f = slag > 2.5 ? br3(vec3(w * 24.0 + 40.0, r * 1.9 - t * ut * 0.9)) : br3(vec3(w * 7.0 + 40.0, r * 5.0 + t * 0.5)) * 0.65 + br3(vec3(w * 15.0 + 60.0, r * 11.0 + t * 0.8)) * 0.35;
      if (slag < 2.15) { float dop = smoothstep(-0.75, 0.75, -p.x + p.y * 0.25); farg = mix(vec3(1.0, 0.22, 0.07), vec3(0.34, 0.56, 1.0), dop * dop) * (0.75 + 0.55 * dop); }          // Det som rusar mot oss blir blått, det som rusar bort rött.
    }
    n = smoothstep(0.20, 0.80, n); if (slag < 1.5 || slag > 2.15) farg = tonen(b, w.z, p, n); float lang = k.y * (slag > 1.5 && slag < 2.5 ? 0.30 + 0.62 * n : (0.16 + 1.20 * n * n) * (slag > 1.5 ? 1.25 : 1.0)), s = 0.0, vikt = 0.0;
    for (int i = 0; i < PROV; i++) { float j = (float(i) + 0.5) / float(PROV), w = 1.0 - j * (slag > 1.5 && slag < 2.5 ? 0.97 : 0.78); vec4 b = texture2D(tNara, vUv - d * lang * j * v.z / vec2(uAsp, 1.0)); s += (kanal < 0.5 ? b.r : b.g) * w; vikt += w; }
    s /= vikt; vec4 bn = texture2D(tNara, vUv), bf = texture2D(tFjarr, vUv); float nara = kanal < 0.5 ? bn.r : bn.g, fj = kanal < 0.5 ? bf.r : bf.g;
    float flamma = smoothstep(0.02, 0.78, s) * (0.24 + 1.0 * n) * (0.34 + 1.12 * f), glod = nara * nara * 0.40 + fj * 0.36;
    float karna = smoothstep(0.45, 1.05, s * (0.42 + 0.80 * n) * (0.72 + 0.5 * f));                                              // Ljusast närmast stenen.
    return (farg * (flamma * k.z + glod * k.w) + mix(farg, vec3(1.0), 0.34) * karna * k.z * 0.62) * k.x;
  }
  void main() { vec3 c = en(uVar[0], uKraft[0], uSlag[0], 0, 0.0) + en(uVar[1], uKraft[1], uSlag[1], 5, 1.0); gl_FragColor = vec4(c, 1.0); }`,up="varying vec2 vUv; uniform sampler2D tB; uniform float uTid; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main() { vec3 c = texture2D(tB, vUv).rgb; c *= 0.96 + 0.08 * h(gl_FragCoord.xy + fract(uTid)); if (c.r + c.g + c.b < 0.0015) discard; gl_FragColor = vec4(c, 1.0); }",e_=(n,t)=>(.05+.95*Zn(n/100)**1.6)*(.34+.08*t),hp=(n,t)=>(.05+.95*Zn(n/100)**1.6)*(.52+.058*t),fp=(n,t)=>{let e=Ki[n].aura;return{farger:(t?[t]:e.farg).map(i=>new ht(i)),styrka:e.styrka,vind:e.vind,egen:n!=="kollaps"}},ca=new D,Vl=new D,op=class{constructor(t,e=220){this.motor=t,this.bredd=e;let i={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Ke,magFilter:Ke},s=o=>new Pn(4,4,{...i,...o});this.form=s({}),this.tmp=s({}),this.nara=s({}),this.fjarr=s({}),this.ut=s({type:t.hdr?li:Ln});let r=(o,l,c)=>new dt({vertexShader:Ou,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,...c});this.mSudd=r(cp,{tB:{value:null},uSteg:{value:new St}});let a=()=>[new Gt,new Gt];this.u={tNara:{value:this.nara.texture},tFjarr:{value:this.fjarr.texture},uFarg:{value:Array.from({length:10},()=>new ht)},uVar:{value:a()},uKraft:{value:a()},uSlag:{value:a()},uAsp:{value:1},uTid:{value:0}},this.mAura=r(t_,this.u),this.nat=new mt(new Ue(2,2),r(up,{tB:{value:this.ut.texture},uTid:this.u.uTid},{vertexShader:Ou.replace("0.0, 1.0); }","1.0, 1.0); }"),depthTest:!0,transparent:!0,blending:Te})),this.nat.frustumCulled=!1,this.nat.renderOrder=-2,this.nat.visible=!1,this.tid=0}storlek(){let{b:t,h:e}=this.motor,i=this.bredd,s=Math.max(8,Math.round(i*e/Math.max(1,t)));if(!(this.W===i&&this.H===s)){this.W=i,this.H=s;for(let r of[this.form,this.tmp,this.nara,this.fjarr,this.ut])r.setSize(i,s);this.u.uAsp.value=i/s}}sudda(t,e,i){let s=this.mSudd.uniforms,r=this.motor;s.tB.value=t.texture,s.uSteg.value.set(i/this.W,0),r.pass(this.mSudd,this.tmp),s.tB.value=this.tmp.texture,s.uSteg.value.set(0,i/this.H),r.pass(this.mSudd,e)}gor(t,e,i){let s=e.filter(l=>l?.f&&l.kraft*(1-(l.los||0))>.004);if(this.nat.visible=!!s.length,!s.length||!this.motor.b)return;this.storlek(),this.tid=(this.tid+i)%600,this.u.uTid.value=this.tid;let{r}=this.motor,a=t.layers.mask;r.setRenderTarget(this.form),r.setClearColor(0,0),r.clear(!0,!1,!1),t.layers.set(1);for(let l=0;l<2;l++){let c=s[l];if(!c){this.u.uKraft.value[l].x=0;continue}c.f.maskrot?(c.f.maskmat.uniforms.uF.value.setRGB(l?0:1,l?1:0,0),r.render(c.f.maskrot,t)):(c.f.maskera(l),r.render(c.f.rot,t),c.f.maskera(-1));let u=c.f.mattL||c.f.matt,f=u.l||0,h=u.h-f,d=u.k??f+h*.5;ca.set(u.m||0,d,0),c.f.rot.localToWorld(ca),ca.project(t),Vl.set(u.m||0,d+h,0),c.f.rot.localToWorld(Vl),Vl.project(t);let m=c.puls||0,v=c.kraft*(1-(c.los||0));this.u.uVar.value[l].set(ca.x*.5+.5,ca.y*.5+.5,Math.abs(Vl.y-ca.y)*.5,(ap[c.raritet]||0)+(ap[c.raritet]===2&&c.aura?.egen?.3:0));let g=c.aura,p=g?.farger||[c.farg],x=g?.vind,b=x?Math.hypot(...x):1;for(let y=0;y<5;y++)this.u.uFarg.value[l*5+y].copy(p[Math.min(y,p.length-1)]).multiplyScalar(g?.styrka??1);this.u.uSlag.value[l].set(x?x[0]/b:0,x?x[1]/b:0,p.length,x?1:0),this.u.uKraft.value[l].set((x?v/e_(92,c.raritet):v)*(1+m*(x?.6:1.4)),(.12+.46*v)*(1+m*.8),1+m*.3,.75+m)}t.layers.mask=a,r.setClearColor(0,1);let o=this.H/480;this.sudda(this.form,this.nara,1.5*o),this.sudda(this.nara,this.fjarr,5*o),this.sudda(this.fjarr,this.fjarr,8*o),this.motor.pass(this.mAura,this.ut)}slut(){for(let t of[this.form,this.tmp,this.nara,this.fjarr,this.ut])t.dispose();this.mSudd.dispose(),this.mAura.dispose(),this.nat.geometry.dispose(),this.nat.material.dispose(),this.nat.removeFromParent()}},n_=`#define PROV 9
  varying vec2 vUv; uniform sampler2D tNara, tFjarr; uniform float uAsp, uTid, uHojd, uStark; uniform vec2 uSkift;
  ${fn}
  float st3(vec3 c) { return max(c.r, max(c.g, c.b)); }
  void main() {
    vec2 p = (vUv + uSkift) / uHojd * vec2(uAsp, 1.0); float t = uTid, y = p.y, x = p.x + 0.050 * sin(y * 6.0 - t * 1.6 + p.x * 3.0) + 0.022 * sin(y * 15.0 - t * 2.9); vec2 d = vec2(0.12 * sin(y * 7.0 - t * 1.7 + p.x * 3.0), 1.0), e = d * uHojd / vec2(uAsp, 1.0);
    // Hur stark figuren närmast är. Färgen och kraften ligger i samma tal, och letas upp längs hela vägen ner som en låga kan nå: annars klipps den av rakt över huvudet.
    vec4 fj = texture2D(tFjarr, vUv), v = fj; for (int i = 0; i < 5; i++) { float j = float(i); v += texture2D(tFjarr, vUv - e * (0.30 + 0.42 * j)) * (0.80 - 0.10 * j); }
    if (v.a < 0.003) discard; float kr = st3(v.rgb) / max(v.a, 0.003) * 1.6 * smoothstep(0.003, 0.030, v.a);
    float n = br(vec2(x * 5.4, y * 1.7 - t * 0.95)) * 0.60 + br(vec2(x * 12.0 + 7.0, y * 3.4 - t * 1.7)) * 0.40, f = br(vec2(x * 27.0, y * 3.2 - t * 2.4)) * 0.6 + br(vec2(x * 52.0, y * 6.0 - t * 3.6)) * 0.4;
    // När någon släpper loss sin aura blir lågorna mycket längre. Då dras de ut och rusar uppåt, annars går de av i bitar som hänger för sig själva i luften.
    float st = uStark * smoothstep(0.30, 0.80, kr); if (st > 0.001) { n = mix(n, br(vec2(x * 4.6 + 11.0, y * 0.60 - t * 1.30)) * 0.60 + br(vec2(x * 10.5 + 3.0, y * 1.15 - t * 2.30)) * 0.40, st); f = mix(f, br(vec2(x * 24.0 + 5.0, y * 1.5 - t * 3.0)) * 0.6 + br(vec2(x * 46.0, y * 2.8 - t * 4.8)) * 0.4, st); } n = smoothstep(0.20, 0.80, n);
    float lang = (0.14 + 0.78 * kr) * (0.18 + 1.25 * n * n), s = 0.0, vikt = 0.0; vec3 farg = fj.rgb * 0.5;
    for (int i = 0; i < PROV; i++) { float j = (float(i) + 0.5) / float(PROV), w = 1.0 - j * 0.78; vec4 b = texture2D(tNara, vUv - e * lang * j); s += b.a * w; farg += b.rgb * w; vikt += w; }
    s /= vikt; farg /= max(st3(farg), 1e-3); float nara = texture2D(tNara, vUv).a;
    float flamma = smoothstep(0.02, 0.78, s) * (0.24 + 1.0 * n) * (0.34 + 1.12 * f), glod = nara * nara * 0.40 + fj.a * 0.42, karna = smoothstep(0.45, 1.05, s * (0.42 + 0.80 * n) * (0.72 + 0.5 * f));
    gl_FragColor = vec4((farg * (flamma * 1.35 + glod * 0.85) + mix(farg, vec3(1.0), 0.40) * karna * 0.85) * kr, 1.0);
  }`,lp=class{constructor(t,e=240){this.motor=t,this.bredd=e;let i={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Ke,magFilter:Ke},s=a=>new Pn(4,4,{...i,...a});this.form=s({}),this.tmp=s({}),this.nara=s({}),this.fjarr=s({}),this.ut=s({type:t.hdr?li:Ln}),this.scen=new ks,this.scen.matrixWorldAutoUpdate=!1;let r=(a,o,l)=>new dt({vertexShader:Ou,fragmentShader:a,uniforms:o,depthTest:!1,depthWrite:!1,...l});this.mSudd=r(cp,{tB:{value:null},uSteg:{value:new St}}),this.u={tNara:{value:this.nara.texture},tFjarr:{value:this.fjarr.texture},uAsp:{value:1},uTid:{value:0},uHojd:{value:.1},uStark:{value:0},uSkift:{value:new St}},this.mFolk=r(n_,this.u),this.tid=0,this.nat=i_(new mt(new Ue(2,2),r(up,{tB:{value:this.ut.texture},uTid:this.u.uTid},{blending:Te})))}gor(t,e,i,s=0,r=0,a=0){let o=0;for(let d of this.scen.children)d.visible&&o++;this.nat.visible=o>0;let l=this.motor,{r:c}=l;if(!o||!l.b)return;let u=this.bredd,f=Math.max(8,Math.round(u*l.h/Math.max(1,l.b)));if(this.W!==u||this.H!==f){this.W=u,this.H=f;for(let d of[this.form,this.tmp,this.nara,this.fjarr,this.ut])d.setSize(u,f);this.u.uAsp.value=u/f}this.tid=(this.tid+i)%600,this.u.uTid.value=this.tid,this.u.uHojd.value=e,this.u.uStark.value=Math.min(1,a),this.u.uSkift.value.set(s,r),c.setRenderTarget(this.form),c.setClearColor(0,0),c.clear(!0,!1,!1),c.render(this.scen,t),c.setClearColor(0,1);let h=e*f/60;this.sudda(this.form,this.nara,.9*h),this.sudda(this.nara,this.fjarr,2.2*h),this.sudda(this.fjarr,this.fjarr,3.6*h),c.setRenderTarget(this.ut),c.clear(!0,!1,!1),l.pass(this.mFolk,this.ut)}sudda(t,e,i){let s=this.mSudd.uniforms,r=this.motor;s.tB.value=t.texture,s.uSteg.value.set(i/this.W,0),r.pass(this.mSudd,this.tmp),s.tB.value=this.tmp.texture,s.uSteg.value.set(0,i/this.H),r.pass(this.mSudd,e)}slut(){for(let t of[this.form,this.tmp,this.nara,this.fjarr,this.ut])t.dispose();this.mSudd.dispose(),this.mFolk.dispose(),this.nat.geometry.dispose(),this.nat.material.dispose(),this.nat.removeFromParent()}};function i_(n){let t=n.material;return t.depthTest=!1,t.transparent=!1,n.renderOrder=1,n.frustumCulled=!1,n}var s_=Eh.map((n,t)=>({farg:n.ljus,rgb:new ht(t===10?"#ffc983":n.ljus),r:[4.8,5.9,7.4,9.6,12.2,14.8,17,19.2,21.6,25,32,28][t],styrka:[1.45,1.25,1.55,1.85,1.75,1.85,1.45,1.45,1.8,1.25,3.3,2.5][t],typ:{9:1,10:3,11:4}[t]||0}));function pp(n,t=50){let e=Zn(n|0,0,11),i=s_[e],s=Zn(t/100);return{n:e,rgb:i.rgb,typ:i.typ,R:i.r*(.64+.46*s),styrka:i.styrka*(.26+.88*s**1.2)}}function mp(n,t=50){let e=Zn(n|0,0,11),i=Zn(t/100);return{n:e,k:i,R:[7.5,9,11,13.5,16,18.5,21,23,25.5,28,40,46][e]*(.6+.44*i),styrka:[.95,1.1,1.3,1.55,1.75,1.95,1.75,1.75,2,1.5,3,2.6][e]*(.42+.72*i**1.2),sek:2.4+.3*e+1.3*i,zoom:[.05,.09,.14,.21,.28,.34,.38,.42,.46,.5,.62,.68][e]*(.55+.45*i),ringar:[1,1,1,2,2,3,2,2,3,1,3,3][e],takt:e===5?.86:.42,slag:[0,0,0,6,1,0,7,2,3,4,1,5][e]}}var gp=(n,t=50)=>Zn(n|0,0,11)+.9*Zn(t/100),r_=n=>{if(n<.002)return 0;let t=Zn(n/1.1);return .55+.42*t*t*(3-2*t)},a_=99,Hu=8,Gl=160,Vu=10,o_=2.4,oo=`
  float lampa(float d, float R, float typ) {
    float t = clamp(d / R, 0.0, 1.0), a = 1.0 - t * t;
    a = a * a / (1.35 + d * d * (3.1 / (R + 5.0)));
    if (typ > 0.5 && typ < 1.5) a *= smoothstep(0.7, 3.6, d) * 1.5 + 0.05;
    if (typ > 3.5 && typ < 4.5) a *= smoothstep(0.5, 2.6, d) * 1.45 + 0.04;
    if (typ > 4.5) { a = 1.0 - t * t; a = a * sqrt(a) / (1.0 + d * d * 0.17 / (R + 2.0)) * (0.52 + 0.48 * smoothstep(0.5, 6.0, d)); }
    if (typ > 5.5) { float u = (R - d) / 2.6; a = smoothstep(0.0, 0.10, u) * exp(-max(u, 0.0) * 2.4); }
    return a;
  }`,Vs=`
  uniform sampler2D tLjus, tRikt; uniform vec3 uRuta; uniform float uBland;
  vec2 ljusUv(vec2 p) { return (p - uRuta.xy) / uRuta.z; }
  // Där många ljus i olika färg blandas blir summan grå. Då lyfts färgen fram igen, så att var och en syns. En ensam lampa rörs inte.
  vec3 rent(vec3 c) { float M = max(c.r, max(c.g, c.b)), s = (M - min(c.r, min(c.g, c.b))) / max(M, 1e-4); return max(mix(vec3(dot(c, vec3(0.30, 0.50, 0.20))), c, 1.0 + uBland * (1.0 - s)), 0.0); }
  vec3 ljusVid(vec2 p) { return rent(texture2D(tLjus, ljusUv(p)).rgb); }`,dp=class{constructor(t,{sida:e=256,yta:i=42,hdr:s=!0}={}){this.r=t,this.sida=e,this.yta=this.vanlig=i,this.lilla=null,this.stora=null,this.nytt=a=>new Pn(a,a,{count:2,type:s?li:Ln,minFilter:Ke,magFilter:Ke,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.mal=this.lilla=this.nytt(e),this.uniform={tLjus:{value:this.mal.textures[0]},tRikt:{value:this.mal.textures[1]},uRuta:{value:new D(0,0,i)},uBland:{value:0}};let r=this.g=new tn;r.setAttribute("position",new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.a=new Ae(new Float32Array(Gl*4),4).setUsage(ve),this.b=new Ae(new Float32Array(Gl*4),4).setUsage(ve),this.m=new Ae(new Float32Array(Gl),1).setUsage(ve),r.setAttribute("iA",this.a),r.setAttribute("iB",this.b),r.setAttribute("iM",this.m),this.falten=Array.from({length:Hu},()=>new Gt(0,0,1,-1)),this.nf=0,this.hind=Array.from({length:Vu},()=>new Gt(0,0,0,0)),this.mat=new dt({glslVersion:Qo,depthTest:!1,depthWrite:!1,transparent:!0,blending:zn,blendSrc:bn,blendDst:bn,blendEquation:ns,side:Se,uniforms:{uRuta:this.uniform.uRuta,tFalt:{value:null},uHind:{value:this.hind},uAntal:{value:0},uTid:{value:0},uMakt:{value:this.falten},uMakter:{value:0}},vertexShader:`in vec4 iA, iB; in float iM; uniform vec3 uRuta; out vec2 vP; flat out vec4 vA, vB; flat out float vM;
        void main() { vP = iA.xy + position.xy * iA.z; vA = iA; vB = iB; vM = iM; gl_Position = vec4((vP - uRuta.xy) / uRuta.z * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in vec2 vP; flat in vec4 vA, vB; flat in float vM; uniform sampler2D tFalt; uniform vec4 uHind[${Vu}], uMakt[${Hu}]; uniform int uAntal, uMakter; uniform float uTid;
        layout(location = 0) out vec4 ljus; layout(location = 1) out vec4 rikt;
        ${oo}
        float falt(vec2 p) { return texture(tFalt, (p + ${240 .toFixed(1)}) / ${480 .toFixed(1)} * ${(640/641).toFixed(8)} + ${(.5/641).toFixed(8)}).r * 16.0 - 4.0; }
        void main() {
          vec2 q = vP - vA.xy; float d = length(q); if (d >= vA.z) discard;
          float typ = floor(vA.w + 0.001), stopp = typ > 4.5 ? 0.12 : max(0.12, (vA.w - typ) * 16.0), a = lampa(d, vA.z, typ), s = 1.0; if (typ > 5.5 && vA.w - typ > 0.2) { float w = vA.z - 1.6 - d; a = w > 0.0 ? exp(-w * 0.95) : exp(-w * w * 1.3); } // 6.5: kanten på den egna auran när man har zoomat ut, mjuk åt båda håll
          vec2 mot = d > 0.001 ? -q / d : vec2(0.0);
          // Dominansen: där en starkare aura härskar trycks den svagare ihop. Närmast den egna kroppen blir alltid en glöd kvar, och vid gränsen tornar ljuset upp sig.
          if (vM < 50.0) {
            float kvar = 1.0, grans = 0.0;
            for (int i = 0; i < uMakter; i++) {
              vec4 F = uMakt[i]; float mer = F.w - vM; if (mer < 0.002) continue;
              vec2 e = vP - F.xy; float D = length(e), v = atan(e.y, e.x), G = F.z * (1.0 + 0.045 * sin(v * 5.0 + uTid * 0.8) + 0.030 * sin(v * 11.0 - uTid * 1.3)), tr = 0.55 + 0.42 * smoothstep(0.0, 1.1, mer);
              kvar *= 1.0 - tr * smoothstep(G, G * 0.74, D); float b = (D - G * 1.03) / (0.20 + 0.018 * F.z); grans = max(grans, tr * exp(-b * b));
            }
            a *= max(kvar, 0.50 * exp(-d * d / 1.7)) * (1.0 + (typ > 4.5 ? 2.8 : 0.8) * grans); if (a < 0.0004) discard;
          }
          float bredd = vB.a;
          if (abs(typ - 2.0) > 0.5 && d > stopp) {
            // Går från punkten mot lampan och ser hur nära berget kommer.
            float x = 0.10;
            for (int i = 0; i < 22; i++) {
              if (x >= d - stopp) break;
              float h = falt(vP + mot * x);
              s = min(s, h / (bredd * x / d + 0.02));
              if (s < -1.0) break;
              x += clamp(h * 0.85, 0.16, 3.0);
            }
            s = clamp(s * 0.5 + 0.5, 0.0, 1.0); s = s * s * (3.0 - 2.0 * s);
            // Figurerna kastar egna skuggor i varandras ljus.
            for (int i = 0; i < uAntal; i++) {
              vec4 h = uHind[i]; vec2 c = h.xy - vP;
              if (length(h.xy - vA.xy) < 0.5) continue;
              float t = clamp(dot(c, mot), 0.0, d);
              float n = (length(c - mot * t) - h.z) / (0.16 + bredd * 0.7 * t / d);
              s *= mix(1.0, smoothstep(-1.0, 1.0, n), h.w * smoothstep(0.0, 0.25, t + 0.2) * (1.0 - 0.75 * smoothstep(2.0, 7.5, t)));
            }
          }
          // Mörkt precis under fötterna, så att den som bär ljuset står på marken.
          if (vA.w - typ < 0.001 && abs(typ - 2.0) > 0.5) a *= 1.0 - 0.72 * exp(-d * d / 0.20);
          if (typ > 0.5 && typ < 1.5) a *= 0.86 + 0.14 * sin(d * 2.6 - uTid * 2.2);
          float vi = atan(q.y, q.x); vec3 farg = vB.rgb;
          if (typ > 2.5 && typ < 3.5) { float st = 0.5 + 0.5 * sin(vi * 7.0 + uTid * 0.17 + 1.5 * sin(vi * 3.0 - uTid * 0.11)), s2 = 0.5 + 0.5 * sin(vi * 16.0 - uTid * 0.23 + 1.2 * sin(vi * 5.0 + uTid * 0.19)); a *= mix(1.0, 0.10 + 1.55 * st * st * st + 0.45 * s2 * st, smoothstep(0.8, 3.6, d)); }          // Gryningens strålar sveper över berget.
          if (typ > 4.5 && typ < 5.5) { // Utlösningen: varje sällsynthet kastar sitt ljus på sitt eget sätt.
            int slag = int((vA.w - typ) * 10.0 + 0.5); float ute = smoothstep(0.8, 4.0, d);
            if (slag == 1) { float st = 0.5 + 0.5 * sin(vi * 9.0 + uTid * 0.35 + 1.5 * sin(vi * 4.0 - uTid * 0.23)); a *= mix(1.0, 0.30 + 1.45 * st * st, ute); }
            else if (slag == 2) { // En stjärnhimmel kastad över berget: två lager som vrider sig åt var sitt håll.
              float st = 0.0; for (int k = 0; k < 2; k++) { float w = uTid * (k == 0 ? 0.045 : -0.030) + float(k) * 1.1, sk = k == 0 ? 0.44 : 0.27; vec2 c = mat2(cos(w), sin(w), -sin(w), cos(w)) * q * sk + float(k) * 37.0, i = floor(c), f = fract(c) - 0.5; vec3 h = fract(sin(vec3(dot(i, vec2(127.1, 311.7)), dot(i, vec2(269.5, 183.3)), dot(i, vec2(419.2, 371.9)))) * 43758.5453);
                float r = 0.09 + 0.12 * h.z * h.z; st += step(0.22, fract(h.x * 7.7)) * smoothstep(r, r * 0.25, length(f - (h.xy - 0.5) * 0.66)) * (0.60 + 0.40 * sin(uTid * (0.9 + 2.4 * h.z) + h.x * 40.0)); }
              a *= mix(1.0, 0.40 + 3.6 * st, ute); }
            else if (slag == 3) { float st = smoothstep(-0.45, 0.45, sin(vi * 3.0 + d * 0.42 - uTid * 0.95)); farg = mix(farg, vec3(0.16, 1.0, 0.42) * max(vB.r, max(vB.g, vB.b)), st * ute); }
            else if (slag == 4) { float st = 0.5 + 0.5 * sin(d * 2.1 - uTid * 5.2); a *= 0.16 + 1.25 * st * st * st; }
            else if (slag == 5) { float ar = 0.5 + 0.5 * sin(vi * 3.0 + 6.5 * log(d + 0.35) + uTid * 2.6), fi = 0.5 + 0.5 * sin(vi * 8.0 + 11.0 * log(d + 0.35) + uTid * 4.0), dop = 0.5 - 0.5 * cos(vi + 0.5);
              a *= mix(1.0, 0.24 + 1.25 * ar * ar + 0.45 * fi * ar, ute); farg = mix(farg, mix(vec3(1.0, 0.34, 0.10), vec3(0.40, 0.60, 1.0), dop * dop) * max(vB.r, max(vB.g, vB.b)), ute); }
            else if (slag == 6) { float v = vi * 1.7508 + uTid * 0.10, i = floor(v), f = fract(v), h0 = fract(sin(mod(i, 11.0) * 78.233) * 43758.5), h1 = fract(sin(mod(i + 1.0, 11.0) * 78.233) * 43758.5); a *= mix(1.0, 0.45 + 1.15 * mix(h0, h1, smoothstep(0.90, 1.0, f)), ute); }
            else if (slag == 7) a *= 0.84 + 0.16 * sin(uTid * 31.0 + d * 1.5) * sin(uTid * 13.0) + 0.10 * sin(uTid * 5.0 - d * 0.8);
          }
          if (typ > 3.5 && typ < 4.5) { // Ljuset snurrar in mot bröstet. Den sida som kommer emot en är blå, den andra röd.
            float ar = 0.5 + 0.5 * sin(vi * 3.0 + 6.5 * log(d + 0.35) + uTid * 1.9), fi = 0.5 + 0.5 * sin(vi * 8.0 + 11.0 * log(d + 0.35) + uTid * 3.1), dop = 0.5 - 0.5 * cos(vi + 0.5);
            a *= 0.34 + 0.95 * ar * ar + 0.35 * fi * ar; farg = mix(vec3(1.0, 0.30, 0.09), vec3(0.42, 0.62, 1.0), dop * dop) * max(vB.r, max(vB.g, vB.b));
          }
          float v = a * s; vec3 f = farg * v; float l = max(f.r, max(f.g, f.b));
          f = mix(f, vec3(l), 0.26 * exp(-d * d / (0.020 * vA.z * vA.z + 0.5)));  // närmast lampan är ljuset nästan vitt
          ljus = vec4(f, l);
          rikt = vec4(mot * l, l * min(1.35 / max(d, 0.45), 2.2), l);
        }`}),this.nat=new mt(r,this.mat),this.nat.frustumCulled=!1,this.scen=new ks,this.scen.add(this.nat),this.kam=new $r,this.n=0,this.nh=0,this.summa=this.storst=this.en=0,this.oga=1,this.fx=this.fz=0}falt(t){let e=new Uint8Array(t.length);for(let s=0;s<e.length;s++){let r=(t[s]+4)/16*255;e[s]=r<0?0:r>255?255:r}let i=new Ba(e,641,641,Ha,Ln);return i.minFilter=i.magFilter=Ke,i.unpackAlignment=1,i.needsUpdate=!0,this.mat.uniforms.tFalt.value?.dispose(),this.mat.uniforms.tFalt.value=i,i}borja(t,e,i=0,s=t,r=e,a=1){this.yta=this.vanlig*a;let o=a>1.4?this.stora||(this.stora=this.nytt(384)):this.lilla;o!==this.mal&&(this.mal=o,this.sida=o.width,this.uniform.tLjus.value=o.textures[0],this.uniform.tRikt.value=o.textures[1]);let l=this.summa,c=Math.max(o_,this.storst),u=l>c?(c+(l-c)*.12)/l:1;this.oga+=(u-this.oga)*(1-Math.exp(-(u<this.oga?9:2.5)*i));let f=this.uniform.uBland;f.value+=(Zn((l/Math.max(this.storst,.3)-1.15)/1.5)*1.1-f.value)*(1-Math.exp(-3*i)),this.summa=this.storst=this.en=0,this.lx=this.lz=NaN,this.fx=s,this.fz=r;let h=this.yta/this.sida;this.uniform.uRuta.value.set(Math.floor((t-this.yta/2)/h)*h,Math.floor((e-this.yta/2)/h)*h,this.yta),this.n=this.nh=this.nf=0,this.mork=null}falt_(t,e,i,s){this.nf<Hu&&this.falten[this.nf++].set(t,e,i,s)}kvar(t,e,i){let s=1;for(let r=0;r<this.nf;r++){let a=this.falten[r],o=r_(a.w-t);if(!o)continue;let l=Zn((a.z-Math.hypot(e-a.x,i-a.y))/(a.z*.26));s*=1-o*l*l*(3-2*l)}return s}lagg(t,e,i,s,r,a,o=.55,l=0,c=a_){let u=this.uniform.uRuta.value,f=this.mork;if(f){let x=Math.hypot(t-f.x,e-f.z)/f.R,b=1-f.k*(x<.55?1:x>1.15?0:(1.15-x)/.6);s*=b,r*=b,a*=b}if(this.n>=Gl||i<.05||s+r+a<.002||t+i<u.x||e+i<u.y||t-i>u.x+u.z||e-i>u.y+u.z)return;let h=this.n++*4,d=this.a.array,m=this.b.array,v=this.oga,g=(t-this.fx)**2+(e-this.fz)**2,p=1-g/(i*i);if(p>0&&l<5.9){let x=Math.max(s,r,a)*(c<50&&this.nf?this.kvar(c,this.fx,this.fz):1)*(l>4.5?p*Math.sqrt(p)/(1+g*.17/(i+2)):p*p/(1.35+g*3.1/(i+5)));(t!==this.lx||e!==this.lz)&&(this.lx=t,this.lz=e,this.en=0),this.en+=x,this.summa+=x,this.en>this.storst&&(this.storst=this.en)}d[h]=t,d[h+1]=e,d[h+2]=i,d[h+3]=l,m[h]=s*v,m[h+1]=r*v,m[h+2]=a*v,m[h+3]=o,this.m.array[h>>2]=c}figur(t,e,i=.4,s=.85){this.nh<Vu&&this.hind[this.nh++].set(t,e,i,s)}rita(t){let e=this.r,i=this.mat.uniforms;i.uTid.value=t,i.uAntal.value=this.nh,i.uMakter.value=this.nf,this.g.instanceCount=this.n,this.a.clearUpdateRanges(),this.b.clearUpdateRanges(),this.m.clearUpdateRanges(),this.m.addUpdateRange(0,this.n),this.m.needsUpdate=!0,this.a.addUpdateRange(0,this.n*4),this.b.addUpdateRange(0,this.n*4),this.a.needsUpdate=this.b.needsUpdate=!0,e.setRenderTarget(this.mal),e.setClearColor(0,0),e.clear(!0,!1,!1),this.n&&e.render(this.scen,this.kam),e.setClearColor(0,1),e.setRenderTarget(null)}slut(){this.lilla.dispose(),this.stora?.dispose(),this.g.dispose(),this.mat.uniforms.tFalt.value?.dispose(),this.mat.dispose()}};var l_=(n,t,e)=>n<t?t:n>e?e:n,lo=(n,t,e)=>{let i=l_((e-n)/(t-n),0,1);return i*i*(3-2*i)},Gu=1.5,Wl=class{constructor(t,e){Object.assign(this,mp(t,e)),this.t=0,this.samla=0,this.ut=0,this.slappt=!1,this.steg(0)}steg(t){let e=this.t+=t,i=this.efter=e-ds,s=this.sek;return this.samla=lo(0,ds*.92,e)*(1-lo(ds,ds+.07,e)),this.ut=lo(0,.14,i)*(1-lo(s,s+Gu,i)),this.nar=this.R*(1-Math.exp(-2.4*Math.max(0,i)))*(1-.22*lo(s,s+Gu,i)),i<s+Gu}ring(t){let e=this.efter-t*this.takt;if(e<=0)return null;let i=Math.exp(-(1.5+5/this.R)*e)*(t?.72:1);return i<.012?null:{F:.4+this.R*1.32*(1-Math.exp(-1.55*e)),k:i}}},Wu=300,vp=class{constructor(t,e){let i=new re,s=new Float32Array(Wu*4);for(let r=0;r<s.length;r++)s[r]=Math.random();i.setAttribute("position",new Rt(new Float32Array(Wu*3),3)),i.setAttribute("aS",new Rt(s,4)),this.u={uTid:t,uPx:e,uMitt:{value:new D},uFarg:{value:new ht},uFarg2:{value:new ht},uD:{value:new Gt},uSlag:{value:0}},this.mat=new dt({transparent:!0,depthWrite:!1,blending:Te,uniforms:this.u,vertexShader:`attribute vec4 aS; varying vec3 vF; varying float vM; uniform vec3 uMitt, uFarg, uFarg2; uniform vec4 uD; uniform float uTid, uPx, uSlag;
        void main() {
          float a = aS.x * 6.28318, s, stor = 0.030 + 0.060 * aS.y * aS.y; vec3 p;
          if (uD.x < 0.0) { // In mot bröstet.
            float k = clamp((uD.x + ${ds.toFixed(2)} - aS.y * 0.36) / 0.56, 0.0, 1.0), r = mix(1.5 + 3.2 * aS.z, 0.10, k * k); a += k * k * 2.6;
            p = vec3(sin(a) * r, mix(0.06 + 1.7 * aS.w * aS.w, 0.80, k * k), cos(a) * r); s = smoothstep(0.0, 0.2, k) * (1.0 - smoothstep(0.90, 1.0, k)); stor *= 0.8;
          } else {
            float t = uD.x, u = 1.0 - exp(-t * (1.1 + 1.9 * aS.y)), r = u * uD.w * 0.66 * sqrt(aS.z) + 0.25;
            if (uSlag > 4.5 && uSlag < 5.5) { a += (1.0 - exp(-t * 0.9)) * 9.0 / (1.0 + r * 0.5) + t * 1.4 / (1.0 + r * 0.6); r *= mix(0.12, 1.0, uD.z); }        // Hålet drar dem runt, och till slut in.
            p = vec3(sin(a) * r, 0.80 * (1.0 - u) + u * (0.12 + 3.3 * aS.w) + t * 0.20 * aS.y + 0.10 * sin(uTid * (0.6 + aS.y) + aS.w * 30.0), cos(a) * r);
            s = smoothstep(0.0, 0.10, t) * uD.z * (0.42 + 0.58 * sin(uTid * (1.6 + 4.4 * aS.y) + aS.w * 44.0)) + 0.9 * exp(-t * 5.0); if (uSlag > 1.5 && uSlag < 2.5) { stor *= 1.0 + 1.1 * step(0.86, aS.x); s *= 1.35; }
          }
          vec4 v = viewMatrix * vec4(uMitt + p, 1.0); gl_Position = projectionMatrix * v; float px = stor * uPx / -v.z; gl_PointSize = clamp(px, 1.4, 14.0); vM = min(1.0, px / 1.4);
          vF = mix(uFarg, uFarg2, step(0.62, aS.w)) * max(s, 0.0) * 2.6; if (s < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:"varying vec3 vF; varying float vM; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, a = max(1.0 - d * d, 0.0); gl_FragColor = vec4(vF * a * a * vM + vF * smoothstep(0.35, 0.0, d) * 0.8 * vM, 1.0); }"}),this.nat=new Cs(i,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=8,this.nat.visible=!1,this.s={uTid:t,uFarg:this.u.uFarg,uFarg2:this.u.uFarg2,uK:{value:0},uB:{value:1},uMitt:this.u.uMitt,uSlag:this.u.uSlag},this.stralar=new mt(new Ue(2,2),new dt({depthWrite:!1,depthTest:!1,blending:Te,uniforms:this.s,vertexShader:"varying vec2 vU; uniform vec3 uMitt; uniform float uB; void main() { vU = position.xy; vec4 p = viewMatrix * vec4(uMitt + vec3(0.0, 0.95, 0.0), 1.0); p.xy += position.xy * uB; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vU; uniform vec3 uFarg, uFarg2; uniform float uTid, uK, uSlag;
        void main() { float r = length(vU), v = atan(vU.y, vU.x); if (r > 1.0) discard;
          float a = pow(0.5 + 0.5 * sin(v * 7.0 + uTid * 0.42 + 1.7 * sin(v * 3.0 - uTid * 0.31)), 3.0), b = pow(0.5 + 0.5 * sin(v * 19.0 - uTid * 0.60 + 2.1 * sin(v * 5.0 + uTid * 0.23)), 4.0), ut = 1.0 - r;
          float s = (a * 0.62 + b * 0.55 * (0.35 + a)) * ut * ut * smoothstep(0.03, 0.22, r) + 0.42 * exp(-r * r * 17.0); float vit = 0.30; if (uSlag > 3.5 && uSlag < 5.5) { s = (uSlag < 4.5 ? 0.20 : 0.10) * exp(-r * r * 9.0); vit = 0.0; }   // Tomheten och hålet strålar inte: de slukar.
          gl_FragColor = vec4((mix(uFarg, uFarg2, b * 0.6) * s + vec3(vit) * exp(-r * r * 30.0)) * uK, 1.0); }`})),this.stralar.frustumCulled=!1,this.stralar.renderOrder=1,this.stralar.visible=!1}visa(t){let e=t?.utl;if(this.nat.visible=!!e&&t.synlig>.1,this.stralar.visible=!!e&&e.ut>.004&&e.n>1&&t.synlig>.1,!e)return;this.u.uMitt.value.set(t.x,t.y,t.z),this.u.uD.value.set(e.efter,e.samla,e.ut,e.R),this.u.uSlag.value=e.slag;let i=Math.max(t.farg.r,t.farg.g,t.farg.b,.001);this.u.uFarg.value.copy(t.farg).multiplyScalar(1/i),this.u.uFarg2.value.set(...e.slag===3?[.3,1,.55]:e.slag===5?[.45,.62,1]:[1,1,1]),this.nat.geometry.setDrawRange(0,Math.min(Wu,50+22*e.n)),this.s.uK.value=e.ut*(.16+.035*e.n+.16*e.k)*(1+1.6*Math.exp(-Math.max(0,e.efter)*3.2)),this.s.uB.value=2+.3*e.n+.6*e.k}slut(){for(let t of[this.nat,this.stralar])t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}};var Fi=`
  float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float br(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fb(vec2 p) { return br(p) * 0.55 + br(p * 2.1 + 7.7) * 0.28 + br(p * 4.3 + 3.1) * 0.17; }`,xp=class{constructor(t,e,i=620){let s=new re,r=new Float32Array(i*3),a=new Float32Array(i*2);for(let o=0;o<i;o++)r[o*3]=Math.random()*36,r[o*3+1]=Math.random()*6,r[o*3+2]=Math.random()*42,a[o*2]=Math.random(),a[o*2+1]=Math.random()*100;s.setAttribute("position",new Rt(r,3)),s.setAttribute("aS",new Rt(a,2)),this.u={...t.uniform,uTid:e,uMitt:{value:new D},uPx:{value:2},uStil:{value:new D},uHal:{value:new St(Xs.find(o=>o.slag==="hal").x,Xs.find(o=>o.slag==="hal").z)},uStyrka:{value:1}},this.mat=new dt({transparent:!0,depthWrite:!1,blending:Te,uniforms:this.u,vertexShader:`attribute vec2 aS; varying vec3 vF; varying float vM; uniform vec3 uMitt, uStil; uniform float uTid, uPx, uStyrka; uniform vec2 uHal; ${Vs}
        void main() {
          vec3 b = vec3(36.0, 6.0, 42.0), d = vec3(sin(uTid * 0.13 + aS.y) * 0.7, uTid * (0.05 + 0.10 * aS.x) * (1.0 + 7.0 * uStil.y + 2.0 * uStil.x), cos(uTid * 0.11 + aS.y * 1.7) * 0.7);
          vec3 p = position + d; p.xz += uTid * vec2(0.10, -0.06);
          p = mod(p - uMitt + b * 0.5, b) - b * 0.5 + uMitt; p.y = mod(position.y + d.y, b.y);
          if (uStil.z > 0.01) { vec2 q = p.xz - uHal; float r = length(q); if (r < 16.0) { float a = uTid * 2.2 / (0.6 + r * 0.22) * uStil.z * 0.35; q = mat2(cos(a), sin(a), -sin(a), cos(a)) * q; p.xz = uHal + q; p.y -= smoothstep(12.0, 4.0, r) * 5.0; } }
          vec3 l = ljusVid(p.xz); float hojd = smoothstep(0.0, 0.5, p.y) * smoothstep(6.0, 2.2, p.y);
          float blink = 0.55 + 0.45 * sin(uTid * (0.7 + aS.x * 1.7) + aS.y);
          vF = l * 0.85 * blink; vF = mix(vF, vec3(0.25, 1.0, 0.72) * (0.35 + l * 0.5) * blink * step(0.35, aS.x), uStil.x); vF = mix(vF, vec3(3.2, 0.85, 0.12) * blink * step(0.55, aS.x) * smoothstep(5.0, 0.5, p.y), uStil.y);
          vF *= hojd * uStyrka;
          vec4 v = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v;
          float stor = (0.030 + 0.050 * aS.x * aS.x) * (1.0 + uStil.x * 0.8); gl_PointSize = clamp(stor * uPx / -v.z, 1.0, 9.0);
          vM = min(1.0, stor * uPx / -v.z);
          if (dot(vF, vF) < 1e-5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:"varying vec3 vF; varying float vM; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = max(1.0 - d * d, 0.0); gl_FragColor = vec4(vF * a * a * vM, 1.0); }"}),this.nat=new Cs(s,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=7}slut(){this.nat.geometry.dispose(),this.mat.dispose()}},ju=class{constructor(t,e=2){this.y=t,this.del=e,this.m=new Ct,this.kam=new Cn,this.kam.matrixAutoUpdate=!1,this.mal=new Pn(4,4,{type:li,depthBuffer:!0,minFilter:Ke,magFilter:Ke}),this.v=[0,1,2,3].map(()=>new D),this.plan=new bi,this.k4=new Gt,this.q4=new Gt}rita(t,e,i,s){let r=Math.max(2,Math.round(t.bild.width/this.del)),a=Math.max(2,Math.round(t.bild.height/this.del)),o=this.kam,l=this.y,c=i.matrixWorld.elements,[u,f,h,d]=this.v;(this.mal.width!==r||this.mal.height!==a)&&this.mal.setSize(r,a),o.projectionMatrix.copy(i.projectionMatrix),o.position.set(c[12],2*l-c[13],c[14]),u.set(-c[8],c[9],-c[10]),f.set(c[4],-c[5],c[6]),o.matrixWorldAutoUpdate=!1,o.matrixWorld.lookAt(o.position,h.copy(o.position).add(u),f).setPosition(o.position),o.matrixWorldInverse.copy(o.matrixWorld).invert(),this.m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let m=this.plan.set(d.set(0,1,0),-(l-.02)).applyMatrix4(o.matrixWorldInverse),v=this.k4.set(m.normal.x,m.normal.y,m.normal.z,m.constant),g=o.projectionMatrix.elements,p=this.q4;p.set((Math.sign(v.x)+g[8])/g[0],(Math.sign(v.y)+g[9])/g[5],-1,(1+g[10])/g[14]),v.multiplyScalar(2/v.dot(p)),g[2]=v.x,g[6]=v.y,g[10]=v.z+1,g[14]=v.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();let x=t.r;for(let b of s)b.userData.sag=b.visible,b.visible=!1;x.setRenderTarget(this.mal),x.clear(!0,!0,!1),x.render(e,o),x.setRenderTarget(null);for(let b of s)b.visible=b.userData.sag}slut(){this.mal.dispose()}},yp=class{constructor(t,e){let i=Xs.find(s=>s.slag==="sjo");this.p=i,this.y=-.055,this.sp=new ju(this.y),this.ringar=Array.from({length:12},()=>new Gt(0,0,99,0)),this.nr=0,this.u={...t.uniform,uTid:e,tSpegel:{value:this.sp.mal.texture},uM:{value:this.sp.m},uKam:{value:new D},uRing:{value:this.ringar},uFinns:{value:0}},this.mat=new dt({uniforms:this.u,vertexShader:"varying vec3 vV; varying vec4 vS; uniform mat4 uM; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; vS = uM * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vV; varying vec4 vS; uniform sampler2D tSpegel; uniform vec3 uKam; uniform vec4 uRing[12]; uniform float uTid, uFinns; ${Vs} ${Fi}
        void main() {
          vec2 p = vV.xz, g = vec2(0.0);
          float a = br(p * 1.1 + uTid * vec2(0.16, 0.10)) - 0.5, b = br(p * 1.1 + vec2(9.0, 3.0) - uTid * vec2(0.12, 0.17)) - 0.5; g += vec2(a, b) * 0.022;
          for (int i = 0; i < 12; i++) { vec4 r = uRing[i]; if (r.z > 5.0) continue; vec2 q = p - r.xy; float d = length(q) + 1e-3, f = d - r.z * 1.75; float w = exp(-f * f * 2.6) * exp(-r.z * 0.85) * r.w; g += q / d * cos(f * 9.0) * w * 0.17; }
          vec3 v = normalize(uKam - vV), N = normalize(vec3(-g.x, 1.0, -g.y));
          float fr = 0.12 + 0.88 * pow(1.0 - max(dot(N, v), 0.0), 3.0);
          vec2 uv = vS.xy / vS.w + g * vec2(0.55, 0.9);
          vec3 sp = texture2D(tSpegel, uv).rgb * uFinns; 
          vec2 lp = ljusUv(p); vec4 L = texture2D(tLjus, lp), D = texture2D(tRikt, lp); L.rgb = rent(L.rgb); float lum = max(L.a, 1e-4);
          vec3 l = normalize(vec3(D.x / lum, D.z / lum + 0.08, D.y / lum)), h = normalize(l + v);
          float krus = smoothstep(0.016, 0.06, length(g)); L.rgb /= 1.0 + 0.15 * L.a;
          vec3 c = sp * (0.62 + fr * 0.9) + L.rgb * (pow(max(dot(N, h), 0.0), 240.0) * 0.9 * krus + vec3(0.006, 0.013, 0.017));
          c += L.rgb * clamp(length(g) - 0.02, 0.0, 0.2) * 0.9;
          // Tunn dimma som drar över vattnet. Den syns bara där det finns ljus.
          vec2 dp = p * 0.13 + uTid * vec2(0.020, 0.008); float dis = fb(dp + 1.7 * vec2(br(dp * 1.7 + uTid * 0.02), br(dp * 1.7 + 5.2 - uTid * 0.017))); dis = smoothstep(0.38, 0.78, dis); dis *= dis;
          c += L.rgb * dis * 0.085;
          vec2 lut = (vV.xz - uKam.xz) / (vV.y - uKam.y); c += (ljusVid(p + lut * 0.8) + ljusVid(p + lut * 1.9)) * 0.030;
          gl_FragColor = vec4(c, 1.0);
        }`}),this.nat=new mt(new Ps(i.r+9,48).rotateX(-Math.PI/2),this.mat),this.nat.position.set(i.x,this.y,i.z),this.nat.updateMatrixWorld(),this.nat.visible=!1}avst(t,e){let i=t-this.p.x,s=e-this.p.z;return Math.sqrt(i*i+s*s)-this.p.r}ring(t,e,i=1){this.ringar[this.nr++%12].set(t,e,0,i)}steg(t){for(let e of this.ringar)e.z+=t}spegla(t,e,i,s){this.nat.visible=!1,this.sp.rita(t,e,i,s),this.nat.visible=!0,this.u.uFinns.value=1}slut(){this.sp.slut(),this.nat.geometry.dispose(),this.mat.dispose()}},Xu="varying vec2 vP; varying vec3 vV; void main() { vP = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function Zb(n){let t=Xs.find(i=>i.slag==="magma"),e=new mt(new Ps(7.6,48),new dt({uniforms:{uTid:n},vertexShader:Xu,fragmentShader:`varying vec2 vP; varying vec3 vV; uniform float uTid; ${Fi}
    vec2 h22(vec2 p) { return vec2(h2(p), h2(p + 17.3)); }
    vec3 flak(vec2 x) { vec2 n = floor(x), f = fract(x); float a = 9.0, b = 9.0; vec2 id = vec2(0.0); for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(float(i), float(j)), o = 0.5 + 0.42 * sin(uTid * 0.11 + 6.2831 * h22(n + g)); float d = length(g + o - f); if (d < a) { b = a; a = d; id = n + g; } else if (d < b) b = d; } return vec3(a, b - a, h2(id)); }
    void main() { float r = length(vP), a = atan(vP.y, vP.x) + 0.035 * uTid * smoothstep(8.0, 0.0, r); vec2 p = vec2(cos(a), sin(a)) * r; float t = uTid * 0.05;
      vec2 w = vec2(fb(p * 0.5 + t), fb(p * 0.5 + 5.2 - t)) - 0.5; vec3 f = flak(p * 0.62 + w * 1.3); float korn = fb(p * 3.2 + w * 2.0), het = fb(p * 0.34 + vec2(t * 1.6, -t));
      float spr = f.y + (korn - 0.5) * 0.10, s = smoothstep(0.22 + 0.16 * het, 0.0, spr);
      float yta = smoothstep(0.60, 0.80, korn + (het - 0.5) * 0.7);
      vec3 c = vec3(0.020, 0.012, 0.012) * (0.5 + korn) + vec3(0.40, 0.045, 0.004) * (0.10 + 0.9 * f.z * het) * 0.5;
      c = mix(c, vec3(1.9, 0.34, 0.03), s * 0.92); c += vec3(2.6, 1.15, 0.22) * pow(s, 5.0) * (0.35 + het); c += vec3(1.3, 0.22, 0.02) * yta * 0.55;
      float kant = smoothstep(5.6, 7.2, r + (korn - 0.5) * 0.9); c += vec3(2.4, 0.66, 0.07) * kant * 0.75; c *= 0.90 + 0.10 * sin(uTid * 0.7 + r); gl_FragColor = vec4(c, 1.0); }`}));return e.rotation.x=-Math.PI/2,e.position.set(t.x,-.4,t.z),e.updateMatrixWorld(),e}function Jb(n){let t=Xs.find(i=>i.slag==="hal"),e=new mt(new hl(.1,14.5,72,1),new dt({uniforms:{uTid:n},transparent:!0,depthWrite:!1,depthTest:!1,blending:zn,blendSrc:bn,blendDst:ei,vertexShader:Xu,fragmentShader:`varying vec2 vP; varying vec3 vV; uniform float uTid; ${Fi}
    void main() { float r = length(vP), a = atan(vP.y, vP.x); float sp = a + 5.2 * log(max(r, 0.3)) + uTid * 0.22;
      // Strimmor av ljus som dras in i en spiral, tunnare ju längre ut.
      vec2 e = vec2(cos(sp), sin(sp)); float n = fb(e * 2.6 + r * 0.05), m2 = fb(e * 7.0 + vec2(uTid * 0.05, r * 0.25)); float str = pow(max(n * 1.15 + m2 * 0.35 - 0.52, 0.0) * 2.2, 2.0);
      float ut = smoothstep(14.2, 8.6, r) * smoothstep(7.9, 8.5, r); float ljus = str * ut * 0.42;
      float ring = exp(-pow((r - 8.15) / 0.055, 2.0)) * 1.9 + exp(-abs(r - 8.15) / 0.42) * 0.42; ring *= 0.55 + 0.75 * fb(vec2(cos(a), sin(a)) * 1.6 + uTid * 0.12);
      float inne = smoothstep(8.25, 7.9, r); gl_FragColor = vec4(vec3(0.82, 0.90, 1.0) * (ljus * (1.0 - inne) + ring), inne); }`}));return e.rotation.x=-Math.PI/2,e.position.set(t.x,-.12,t.z),e.updateMatrixWorld(),e.renderOrder=4,e}function Qb(n){let t=new Ue(2,1,1,12);t.translate(0,.5,0);let e=new mt(t,new dt({uniforms:{uTid:n},transparent:!0,depthWrite:!1,depthTest:!1,side:Se,blending:Te,vertexShader:"varying vec2 vU; void main() { vU = vec2(position.x, position.y); vec3 h = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); float b = mix(7.6, 3.4, position.y); vec3 w = vec3(0.0, position.y * 17.0 - 0.5, 0.0) + h * position.x * b; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }",fragmentShader:`varying vec2 vU; uniform float uTid; ${Fi}
      void main() { float x = vU.x, g = exp(-x * x * 5.0) * (1.0 - x * x); float s = 0.72 + 0.75 * (br(vec2(x * 3.4 + uTid * 0.07, 2.0)) - 0.5) + 0.42 * (br(vec2(x * 8.5 - uTid * 0.05, 7.0)) - 0.5);
        float k = g * s * smoothstep(0.0, 0.16, vU.y) * smoothstep(1.0, 0.2, vU.y); gl_FragColor = vec4(vec3(0.42, 0.62, 1.0) * k * 0.115, 1.0); }`}));return e.frustumCulled=!1,e.renderOrder=8,e}function qb(n,t){let e=new mt(new Ps(8.2,64),new dt({uniforms:{...n.uniform,uTid:t,uTand:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:zn,blendSrc:bn,blendDst:ei,vertexShader:Xu,fragmentShader:`varying vec2 vP; varying vec3 vV; uniform float uTid, uTand; ${Vs} ${Fi}
      float falt(vec2 p) {
        float r = length(p), a = atan(p.y, p.x); float d = min(abs(r - 7.0) - 0.045, abs(r - 5.55) - 0.020); d = min(d, abs(r - 2.1) - 0.032);
        // Streck mellan ringarna, var femte längre.
        float n = 60.0, k = floor((a / 6.28318 + 0.5) * n), aa = (k + 0.5) / n * 6.28318 - 3.14159; vec2 e = vec2(cos(aa), sin(aa)); float lang = mod(k, 5.0) < 0.5 ? 0.50 : 0.20; float t = dot(p, e), s = abs(dot(p, vec2(-e.y, e.x)));
        d = min(d, max(s - 0.018, abs(t - 6.80 + lang * 0.5) - lang * 0.5));
        // Åtta märken: kristallen med två ögon.
        float m = 8.0, q = floor((a / 6.28318 + 0.5) * m), qa = (q + 0.5) / m * 6.28318 - 3.14159; vec2 f = vec2(cos(qa), sin(qa)), u = vec2(dot(p, vec2(-f.y, f.x)), dot(p, f) - 3.8); vec2 b = abs(u);
        float sex = max(b.x, b.x * 0.5 + b.y * 0.866) - 0.55; d = min(d, abs(sex) - 0.022); d = min(d, max(b.x - 0.19, 0.0) + max(0.0, 0.0) + length(max(vec2(abs(b.x - 0.19) - 0.03, b.y - 0.11), 0.0)) - 0.022);
        d = min(d, max(abs(u.x) - 0.014, abs(dot(p, f) - 2.65) - 0.52)); return d; }
      void main() { float d = falt(vP); float r = length(vP); vec2 e = vec2(0.03, 0.0); vec2 g = vec2(falt(vP + e.xy) - d, falt(vP + e.yx) - d) / 0.03;
        float slit = 0.35 + 0.65 * smoothstep(0.34, 0.56, fb(vP * 0.9)); float inne = smoothstep(0.012, -0.018, d), kant = smoothstep(0.05, 0.0, abs(d - 0.012)) * (1.0 - inne);
        vec4 L = texture2D(tLjus, ljusUv(vV.xz)), D = texture2D(tRikt, ljusUv(vV.xz)); L.rgb /= 1.0 + 0.15 * L.a; vec2 l = D.xy / max(D.w, 1e-3); float mot = dot(vec2(g.x, -g.y), l);
        vec3 c = L.rgb * kant * (0.04 + 0.42 * max(-mot, 0.0)) * slit; float varv = 0.5 + 0.5 * sin(atan(vP.y, vP.x) * 2.0 - uTid * 0.5 + r * 0.7);
        vec3 gl = vec3(0.42, 0.66, 1.0) * (inne * 1.1 + exp(-max(d, 0.0) * 16.0) * 0.12) * uTand * (0.30 + 0.90 * varv * varv) * slit; gl_FragColor = vec4(c + gl, inne * 0.88 * slit); }`}));return e.rotation.x=-Math.PI/2,e.position.set(0,.045,0),e.updateMatrixWorld(),e.renderOrder=1,e}var _p=class{constructor(t=160){this.max=t,this.i=0,this.b=Array.from({length:t},()=>({l:0}));let e=this.g=new tn;e.setAttribute("position",new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),this.p=new Ae(new Float32Array(t*4),4).setUsage(ve),this.f=new Ae(new Float32Array(t*4),4).setUsage(ve),e.setAttribute("iP",this.p),e.setAttribute("iF",this.f),this.mat=new dt({transparent:!0,depthWrite:!1,blending:Te,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec3 vF; void main() { vU = position.xy; vF = iF.rgb; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); float c = cos(iF.a), s = sin(iF.a); p.xy += mat2(c, s, -s, c) * (position.xy * vec2(0.45, 1.0)) * iP.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec3 vF; void main() { float d = abs(vU.x) + abs(vU.y); float a = smoothstep(1.0, 0.55, d); gl_FragColor = vec4(vF * a, 1.0); }"}),this.nat=new mt(e,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=9,this.nat.visible=!1}skur(t,e,i,s,r,a=4,o=.09,l=.8){for(let c=0;c<r;c++){let u=this.b[this.i++%this.max],f=Math.random()*6.283,h=Math.random(),d=a*(.35+Math.random()*.85);u.x=t,u.y=e,u.z=i,u.vx=Math.cos(f)*d*(1-h*.5),u.vz=Math.sin(f)*d*(1-h*.5),u.vy=d*(.5+h),u.l=u.l0=l*(.5+Math.random()*.8),u.s=o*(.4+Math.random()),u.f=s,u.r=f,u.w=(Math.random()-.5)*14}}steg(t){let e=0,i=this.p.array,s=this.f.array;for(let r of this.b){if(r.l<=0)continue;r.l-=t,r.vy-=11*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y<.06&&(r.y=.06,r.vy*=-.38,r.vx*=.6,r.vz*=.6),r.r+=r.w*t;let a=Math.max(0,r.l/r.l0),o=e++*4;i[o]=r.x,i[o+1]=r.y,i[o+2]=r.z,i[o+3]=r.s*(.5+.5*a);let l=3.4*a;s[o]=r.f[0]*l,s[o+1]=r.f[1]*l,s[o+2]=r.f[2]*l,s[o+3]=r.r}this.nat.visible=e>0,this.g.instanceCount=e,e&&(this.p.needsUpdate=this.f.needsUpdate=!0)}slut(){this.g.dispose(),this.mat.dispose()}};var bp=class{constructor(){let t=Xs.find(e=>e.slag==="sjo");this.p=t,this.alla=Array.from({length:42},(e,i)=>{let s=Rh(i*7+3),r=3+Math.sqrt(Mr(i,9,401))*28;return{x:t.x+s[0]*r,z:t.z+s[1]*r,a:1.5+Mr(i,9,402)*3.5,f:Mr(i,9,403)*100,v:.06+Mr(i,9,404)*.07,s:.7+Mr(i,9,405)*.6,k:i%5===0?[1,.66,.3]:i%3===0?[.4,.95,.85]:[.45,.68,1]}})}rita(t,e,i,s,r,a=1){if(!(Math.abs(s-this.p.x)>50+10*a||Math.abs(r-this.p.z)>46+20*a))for(let o of this.alla){let l=t*o.v+o.f,c=o.x+Math.sin(l)*o.a,u=o.z+Math.sin(l*1.37+1)*o.a,f=1.25+Math.sin(l*3.1)*.35,h=o.s*(.78+.22*Math.sin(t*1.9+o.f)),d=o.k;Math.abs(c-s)<8+9*a&&Math.abs(u-r)<24*a&&e.lagg(c,u,5,d[0]*.8*h,d[1]*.8*h,d[2]*.8*h,.4,2),i.lagg(c,f,u,1.5,d[0]*.16*h,d[1]*.16*h,d[2]*.16*h),i.lagg(c,f,u,.55,d[0]*.45*h,d[1]*.45*h,d[2]*.45*h),i.lagg(c,f,u,.19,(.5+d[0])*2.4*h,(.5+d[1])*2.4*h,(.5+d[2])*2.4*h)}}};var Mp=11.5,co=`
  uniform vec4 uLA, uLB; uniform vec3 uFA, uFB, uBP, uBF;
  float fall(vec3 d, float R) { float q = dot(d, d), a = 1.0 - clamp(q / (R * R), 0.0, 1.0); return a * a / (1.0 + q * 0.30); }
  vec3 ljusI(vec3 p) { return uFA * fall(uLA.xyz - p, uLA.w) + uFB * fall(uLB.xyz - p, uLB.w) + uBF * fall(uBP - p, 13.0); }`,nM=()=>({uLA:{value:new Gt(-1.2,1.05,0,8)},uFA:{value:new ht(0,0,0)},uLB:{value:new Gt(1.2,1.05,0,8)},uFB:{value:new ht(0,0,0)},uBP:{value:new D(0,1,0)},uBF:{value:new ht(0,0,0)}});function iM(n,t,e,i){let s={...n,uTid:t,tN:{value:e.golvN},tC:{value:e.golvC},tSpegel:{value:i.mal.texture},uM:{value:i.m},uTand:{value:0},uTandF:{value:new ht(.42,.62,1)},uSvep:{value:0},uKA:{value:new D(-1.2,0,1)},uKB:{value:new D(1.2,0,1)},uVag:{value:[0,1,2].map(()=>new Gt(0,0,0,0))},uVagF:{value:[0,1,2].map(()=>new ht(1,1,1))},uSpr:{value:new Gt(0,0,1,0)},uSprF:{value:new ht(1,1,1)},uTopp:{value:0}},r=new mt(new Ps(20,72).rotateX(-Math.PI/2),new dt({uniforms:s,vertexShader:"varying vec3 vV; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vV; uniform sampler2D tN, tC, tSpegel; uniform mat4 uM; uniform float uTid, uTand, uSvep, uTopp; uniform vec3 uTandF, uSprF, uKA, uKB; uniform vec4 uVag[3], uSpr; uniform vec3 uVagF[3];
      ${co} ${Fi}
      float linje(float d, float b) { float w = max(fwidth(d), 1e-4); return (1.0 - smoothstep(b - 0.5 * w, b + w, abs(d))) * min(1.0, 2.2 * b / w); }
      // Den andres kropp står i vägen för ljuset: skuggan är skarp vid fötterna och mjuk längre bort.
      float skugga(vec2 p, vec2 l, vec3 k) { vec2 d = l - p; float n = length(d); d /= max(n, 1e-3); vec2 q = k.xy - p; float t = dot(q, d); if (t < 0.0 || t > n) return 1.0; float s = length(q - d * t), mj = 0.06 + 0.20 * t; return mix(1.0, smoothstep(-mj, mj, s - 0.44), k.z); }
      void lys(vec3 pos, float R, vec3 F, float s, vec3 N, vec3 v, float gl, float pw, inout vec3 dif, inout vec3 spek) {
        vec3 d = pos - vV; float a = fall(d, R) * s; vec3 l = normalize(d); float nl = dot(N, l);
        dif += F * a * (max(nl, 0.0) * 0.95 + 0.05); vec3 h = normalize(l + v); spek += F * a * pow(max(dot(N, h), 0.0), pw) * (0.4 + pw * 0.035) * smoothstep(-0.02, 0.12, nl);
      }
      void main() {
        vec2 p = vV.xz; float r = length(p); vec3 v = normalize(cameraPosition - vV);
        vec3 n = texture2D(tN, p * 0.128 + 0.21).rgb, c = texture2D(tC, p * 0.128 + 0.21).rgb;
        float inne = 1.0 - smoothstep(4.62, 4.70, r + (c.b - 0.5) * 0.05), grop = 1.0 - smoothstep(0.18, 0.62, n.b), fl = fb(p * 0.42 + 3.7), vat = smoothstep(0.40, 0.66, fl) * (0.4 + 0.6 * inne);
        vec2 g = (n.xy * 2.0 - 1.0) * mix(1.0, 0.34, inne) * (1.0 - 0.80 * vat);
        // Ringen: två cirklar, streck och åtta märken, huggna i stenen.
        float a = atan(p.y, p.x), aa = a / 6.28318 + 0.5;
        float k60 = floor(aa * 72.0), va = (k60 + 0.5) / 72.0 * 6.28318 - 3.14159; vec2 e = vec2(cos(va), sin(va)); float lang = mod(k60, 6.0) < 0.5 ? 0.30 : 0.13, tr = dot(p, e), ts = dot(p, vec2(-e.y, e.x));
        float hugg = max(linje(r - 2.02, 0.026), linje(r - 4.40, 0.030)); hugg = max(hugg, linje(r - 2.17, 0.009)); hugg = max(hugg, linje(r - 4.24, 0.010));
        hugg = max(hugg, linje(ts, 0.010) * step(2.17, tr) * step(tr, 2.17 + lang));
        float k8 = floor(aa * 8.0), ma = (k8 + 0.5) / 8.0 * 6.28318 - 3.14159; vec2 f = vec2(cos(ma), sin(ma)), q = vec2(dot(p, vec2(-f.y, f.x)), dot(p, f) - 3.25), b = abs(q);
        float sex = max(b.x, b.x * 0.5 + b.y * 0.866) - 0.42; hugg = max(hugg, linje(sex, 0.016)); hugg = max(hugg, linje(max(abs(b.x - 0.15) - 0.020, b.y - 0.085), 0.012)); hugg = max(hugg, linje(q.x, 0.008) * step(2.52, tr) * step(r, 2.82));
        float slit = 0.45 + 0.55 * smoothstep(0.32, 0.56, fb(p * 0.9 + 9.0)); hugg *= slit * inne;
        // Tryckvågorna lyfter ljuset där de går fram.
        vec3 vagor = vec3(0.0); for (int i = 0; i < 3; i++) { vec4 w = uVag[i]; if (w.w < 0.002) continue; vec2 o = p - w.xy; float dd = length(o), x = dd - w.z; float kam = exp(-x * x * 34.0) + 0.35 * exp(-max(-x, 0.0) * 1.6) * step(x, 0.0); g += o / max(dd, 0.01) * exp(-x * x * 20.0) * w.w * 0.5; vagor += uVagF[i] * kam * w.w * (0.35 + 0.9 * c.b); }
        vec3 N = normalize(vec3(g.x, 1.0, g.y));
        float alb = c.r, matt = mix(mix(c.g, 0.34 + 0.25 * grop, inne), 0.06, vat), gl = 1.0 - matt, pw = exp2(2.0 + gl * 8.0), ao = mix(n.b, 1.0, 0.25);
        vec3 bas = mix(vec3(0.15, 0.152, 0.165), vec3(0.075, 0.078, 0.092), inne) * (0.45 + 1.15 * alb) * (0.7 + 0.6 * fl); bas *= 1.0 - 0.5 * vat;
        vec3 dif = vec3(0.0), spek = vec3(0.0);
        lys(uLA.xyz, uLA.w, uFA, skugga(p, uLA.xz, uKB), N, v, gl, pw, dif, spek); lys(uLB.xyz, uLB.w, uFB, skugga(p, uLB.xz, uKA), N, v, gl, pw, dif, spek); lys(uBP, 13.0, uBF, 1.0, N, v, gl, pw, dif, spek);
        // Mörkt precis under fötterna.
        float fot = 1.0; { vec2 o = (p - uKA.xy); fot *= 1.0 - 0.80 * uKA.z * exp(-dot(o, o) * 4.2); o = p - uKB.xy; fot *= 1.0 - 0.80 * uKB.z * exp(-dot(o, o) * 4.2); }
        float fr = 0.05 + 0.95 * pow(1.0 - max(v.y, 0.0), 5.0);
        vec3 ut = (bas * dif * 2.6 * ao + spek * (0.03 + 0.30 * gl * gl) * (0.45 + 0.55 * fr)) * mix(1.0, 0.22, hugg) * fot;
        // Kallt ljus uppifrån, så att ringen alltid anas.
        ut += bas * vec3(0.55, 0.72, 1.0) * uTopp * exp(-r * r * 0.055) * ao * 0.9 * fot;
        // Spegelbilden, suddigare där stenen är sträv.
        vec4 s = uM * vec4(vV, 1.0); vec2 su = s.xy / s.w + g * vec2(0.030, 0.055); float sb = mix(0.0105, 0.0016, max(vat, 0.0)); vec3 sp = texture2D(tSpegel, su).rgb * 0.34;
        sp += (texture2D(tSpegel, su + vec2(0.0, sb)).rgb + texture2D(tSpegel, su - vec2(0.0, sb)).rgb) * 0.20; sp += (texture2D(tSpegel, su + vec2(sb * 0.7, -sb * 2.2)).rgb + texture2D(tSpegel, su + vec2(-sb * 0.7, sb * 2.2)).rgb) * 0.13;
        float blank = mix(0.10, 0.55, inne) * (1.0 - 0.75 * grop) * (1.0 - 0.8 * hugg); blank = mix(blank, 0.95, vat); ut += min(sp, vec3(6.0)) * blank * fr;
        // Ringens glöd.
        float svep = smoothstep(uSvep + 0.02, uSvep - 0.02, abs(a) / 3.14159), varv = 0.62 + 0.38 * sin(a * 3.0 - uTid * 0.8 + r);
        ut += uTandF * hugg * uTand * svep * varv * 1.7;
        // Sprickorna glöder där det slog ner.
        if (uSpr.w > 0.002) { vec2 o = p - uSpr.xy; float dd = length(o), ar = atan(o.y, o.x), st = br(vec2(ar * 2.6, 1.0)) * 0.7 + br(vec2(ar * 7.0, 4.0)) * 0.5; float nar = exp(-dd * dd / (uSpr.z * uSpr.z)); float sk = abs(fract(ar * 1.75 + (br(p * 2.4) - 0.5) * 0.55 + st * 0.25) - 0.5) * dd; float str = (1.0 - smoothstep(0.0, 0.030 + 0.02 / (dd + 0.3), sk)) * smoothstep(0.62, 0.40, dd / (uSpr.z * (0.9 + st))); ut += uSprF * uSpr.w * (str * 2.6 + grop * nar * 1.6 + nar * 0.06); }
        ut += vagor;
        float fram = smoothstep(-3.0, 5.0, p.y); ut *= 1.0 - smoothstep(mix(7.4, 11.0, fram), mix(11.2, 19.0, fram), r);
        gl_FragColor = vec4(ut, 1.0);
      }`}));return r.updateMatrixWorld(),r.matrixAutoUpdate=!1,r}function sM(n,t,e){let i=new mt(new ul(Mp,Mp,26,72,1,!0).translate(0,13,0),new dt({side:nn,uniforms:{...n,uTid:t,uTopp:e},vertexShader:"varying vec3 vV; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vV; uniform float uTid, uTopp; ${co} ${Fi}
      void main() { vec2 p = vec2(atan(vV.x, -vV.z) * 11.5, vV.y); float n = fb(p * vec2(0.15, 0.24) + uTid * vec2(0.014, -0.006) + br(p * 0.3 + uTid * 0.02)), m = fb(p * 0.40 + 4.0 - uTid * vec2(0.020, 0.004)); float d = 0.10 + 2.1 * n * m; d *= 0.6 + 0.9 * smoothstep(0.30, 0.62, n);
        vec2 q = (p - vec2(uLA.x * 1.75, 1.0)) * vec2(1.0, 0.80), w = (p - vec2(uLB.x * 1.75, 1.0)) * vec2(1.0, 0.80), z = p - uBP.xy;
        vec3 c = uFA * exp(-dot(q, q) / (2.0 + uLA.w * uLA.w * 0.085)) + uFB * exp(-dot(w, w) / (2.0 + uLB.w * uLB.w * 0.085)) + uBF * 0.55 * exp(-dot(z, z) / 16.0);
        c *= d * 0.115; float str = exp(-p.x * p.x * 0.11) * (0.55 + 0.45 * br(vec2(p.x * 1.3 + uTid * 0.05, 3.0))); c += vec3(0.40, 0.58, 1.0) * uTopp * str * smoothstep(-1.0, 10.0, p.y) * (0.5 + n) * 0.10;
        c *= smoothstep(0.0, 3.2, p.y) * smoothstep(26.0, 14.0, p.y); c /= 1.0 + 0.75 * max(c.r, max(c.g, c.b)); // annars dränker en sällsynt Coro hela bakgrunden
        gl_FragColor = vec4(c, 1.0); }`}));return i.frustumCulled=!1,i.updateMatrixWorld(),i.matrixAutoUpdate=!1,i.renderOrder=-5,i}function rM(n,t,e){let i=e.info.delar[0].geometri,s=new re;for(let c of["position","normal","uv"])s.setAttribute(c,i.attributes[c]);s.setIndex(i.index);let r=[];for(let c=2;c<11;c++){let u=-Math.PI/2+.2+(c-6)*.4+(c===6?0:Math.sin(c*12.9)*.07),f=6.4+Math.sin(c*7.7)*.55;r.push([Math.cos(u)*f,Math.sin(u)*f,.95+.34*Math.abs(Math.sin(c*4.3+.6))+(c===6?.34:0),Math.sin(c*5.1)*.05,Math.sin(c*3.3)*.06])}let a=new dt({uniforms:{...n,uTid:t,map:{value:e.mat.map},nor:{value:e.mat.normalMap},orm:{value:e.mat.roughnessMap},uSkala:{value:e.info.skala},uMark:{value:.1},uMarkF:{value:new ht(.42,.62,1)}},vertexShader:"varying vec2 vUv; varying vec3 vV; varying mat3 vR; uniform float uSkala; void main() { vUv = uv; mat3 m = mat3(instanceMatrix); vec3 s = vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])); vR = mat3(m[0] / s.x, m[1] / s.y, m[2] / s.z); vec4 w = instanceMatrix * vec4(position * uSkala, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec2 vUv; varying vec3 vV; varying mat3 vR; uniform sampler2D map, nor, orm; uniform float uTid, uMark; uniform vec3 uMarkF; ${co}
      vec3 en(vec3 pos, float R, vec3 F, vec3 N, vec3 v, vec3 a, float gl) { vec3 d = pos + vec3(0.0, 0.5, 0.0) - vV; float q = dot(d, d), w = 1.0 - clamp(q / (R * R * 1.5), 0.0, 1.0); vec3 l = normalize(d), h = normalize(l + v); return F * w * w / (1.0 + q * 0.10) * (a * max(dot(N, l) * 0.9 + 0.1, 0.0) + pow(max(dot(N, h), 0.0), 18.0) * gl * 0.35); }
      void main() { vec3 a = texture2D(map, vUv).rgb, o = texture2D(orm, vUv).rgb, N = normalize(vR * (texture2D(nor, vUv).xyz * 2.0 - 1.0)), v = normalize(cameraPosition - vV); float glod = clamp((o.b - 0.53) * 2.13, 0.0, 1.0);
        vec3 c = (en(uLA.xyz, uLA.w, uFA, N, v, a, 1.0 - o.g) + en(uLB.xyz, uLB.w, uFB, N, v, a, 1.0 - o.g) + en(uBP, 15.0, uBF, N, v, a, 1.0 - o.g)) * o.r;
        c += uMarkF * glod * uMark * (0.85 + 0.15 * sin(uTid * 1.3 + vV.x)); c *= smoothstep(-0.1, 0.5, vV.y) * 0.6 + 0.4; gl_FragColor = vec4(c, 1.0); }`}),o=new cl(s,a,r.length),l=new sn;return r.forEach(([c,u,f,h,d],m)=>{l.position.set(c,-.08,u),l.rotation.set(h,Math.atan2(-c,-u)*.9,d),l.scale.set(.92+(f-1)*.5,f,.92+(f-1)*.5),l.updateMatrix(),o.setMatrixAt(m,l.matrix)}),o.frustumCulled=!1,o.matrixAutoUpdate=!1,o}var c_=()=>{let n=new tn;return n.setAttribute("position",new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n},jl=class{constructor(t,e,i,s){this.max=t,this.i=0;let r=this.g=c_(),a=o=>{let l=new Ae(new Float32Array(t*4),4).setUsage(ve);return r.setAttribute(o,l),l};this.a=[a("iA"),a("iB"),a("iC")];for(let o=0;o<t;o++)this.a[0].array[o*4+3]=-99;r.instanceCount=t,this.nat=new mt(r,new dt({transparent:!0,depthWrite:!1,blending:Te,uniforms:s,vertexShader:e,fragmentShader:i})),this.nat.frustumCulled=!1,this.sist=-99}en(t,e,i,s,r,a,o,l,c,u,f,h){let d=this.i++%this.max*4,m=this.a[0].array,v=this.a[1].array,g=this.a[2].array;m[d]=e,m[d+1]=i,m[d+2]=s,m[d+3]=t,v[d]=r,v[d+1]=a,v[d+2]=o,v[d+3]=l,g[d]=c,g[d+1]=u,g[d+2]=f,g[d+3]=h,this.nya=!0,this.sist=Math.max(this.sist,t+l)}steg(t){if(this.nat.visible=t<this.sist,this.nya){this.nya=!1;for(let e of this.a)e.needsUpdate=!0}}slut(){this.g.dispose(),this.nat.material.dispose()}},Sp=class extends jl{constructor(t){super(360,`attribute vec4 iA, iB, iC; uniform float uNu; varying vec2 vU; varying vec3 vF; varying float vK;
      void main() { float t = uNu - iA.w; vU = position.xy; if (t < 0.0 || t > iB.w) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float k = 1.7, e = exp(-k * t), s = t / iB.w; vec3 p = iA.xyz + iB.xyz * (1.0 - e) / k, h = iB.xyz * e; p.y -= 4.6 * t * t; h.y -= 9.2 * t; if (p.y < 0.025) { p.y = 0.025 + (0.025 - p.y) * 0.20 * e; h.y = -h.y * 0.25; }
        vec4 c = viewMatrix * vec4(p, 1.0); vec2 r = (viewMatrix * vec4(h, 0.0)).xy; float l = length(r); r = l > 0.01 ? r / l : vec2(0.0, 1.0); float bredd = iC.w * (1.0 - s * 0.7), lang = bredd + min(l * 0.030, 0.42) * (1.0 - s);
        c.xy += r * position.y * lang + vec2(-r.y, r.x) * position.x * bredd; gl_Position = projectionMatrix * c; vK = 1.0 - s; vF = iC.rgb; }`,"varying vec2 vU; varying vec3 vF; varying float vK; void main() { float a = max(1.0 - abs(vU.x), 0.0) * max(1.0 - vU.y * vU.y, 0.0); a *= a; gl_FragColor = vec4(mix(vF, vec3(max(vF.r, max(vF.g, vF.b))), a * vK * 0.8) * a * (0.25 + 3.6 * vK * vK), 1.0); }",{uNu:t}),this.nat.renderOrder=9}skur(t,e,i,s,r,a,o,l=0,c=.5,u=0,f=.8,h=.022,d=.7){for(let m=0;m<a;m++){let v=Math.random()*6.283,g=Math.random()*2-1,p=Math.sqrt(1-g*g),x=o*(.25+Math.random()**1.6*1.15);this.en(t,e,i,s,(l+Math.cos(v)*p*f)*x,(c+g*f)*x,(u+Math.sin(v)*p*f)*x,d*(.45+Math.random()*.9),r.r,r.g,r.b,h*(.6+Math.random()*.9))}}},Ep=class extends jl{constructor(t,e){super(48,`attribute vec4 iA, iB, iC; uniform float uNu; varying vec2 vU; varying vec3 vF; varying vec3 vK; ${co}
      void main() { float t = uNu - iA.w; vU = position.xy; if (t < 0.0 || t > iB.w) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float s = t / iB.w, e = (1.0 - exp(-3.0 * t)) / 3.0; vec3 p = iA.xyz + iB.xyz * e; p.y += t * 0.10; float r = iC.w * (0.45 + 1.5 * sqrt(s)); p.y = max(p.y, r * 0.34);
        vec4 c = viewMatrix * vec4(p, 1.0); c.xy += position.xy * vec2(1.0, 0.72) * r; gl_Position = projectionMatrix * c; vec3 lj = ljusI(p + vec3(0.0, 0.2, 0.0)); vF = (lj / (1.0 + 0.55 * max(lj.r, max(lj.g, lj.b))) * 0.62 + iC.rgb) * smoothstep(0.0, 0.08, s) * (1.0 - s) * (1.0 - s); vK = vec3(iA.x * 7.0 + iA.w * 3.0, s, r); }`,`varying vec2 vU; varying vec3 vF; varying vec3 vK; ${Fi} void main() { float d = length(vU); if (d > 1.0) discard; float n = fb(vU * (1.3 + vK.z * 0.5) + vK.x + vec2(0.0, -vK.y * 0.8)); float a = smoothstep(1.0, 0.15, d + (n - 0.5) * 1.1) * smoothstep(0.22 + vK.y * 0.30, 0.75, n + 0.12); gl_FragColor = vec4(vF * a * 0.42, 1.0); }`,{...t,uNu:e}),this.nat.renderOrder=7}puff(t,e,i,s,r,a=.7,o=.15,l=0){for(let c=0;c<s;c++){let u=(c+Math.random())/s*6.283,f=r*(.5+Math.random()*.8);this.en(t,e+Math.cos(u)*.2,o,i+Math.sin(u)*.2,Math.cos(u)*f+l,Math.random()*.5,Math.sin(u)*f*.7,.9+Math.random()*.9,0,0,0,a*(.7+Math.random()*.7))}}};function aM(n,t,e,i,s=260){let r=new re,a=new Float32Array(s*3),o=new Float32Array(s*2);for(let c=0;c<s;c++)a[c*3]=Math.random()*11,a[c*3+1]=Math.random()*7,a[c*3+2]=Math.random()*12,o[c*2]=Math.random(),o[c*2+1]=Math.random()*100;r.setAttribute("position",new Rt(a,3)),r.setAttribute("aS",new Rt(o,2));let l=new Cs(r,new dt({transparent:!0,depthWrite:!1,blending:Te,uniforms:{...n,uTid:t,uPx:e,uTopp:i},vertexShader:`attribute vec2 aS; varying vec3 vF; uniform float uTid, uPx, uTopp; ${co} void main() { vec3 b = vec3(11.0, 7.0, 12.0), p = position + vec3(sin(uTid * 0.17 + aS.y) * 0.5 + uTid * 0.05, uTid * (0.04 + 0.07 * aS.x), cos(uTid * 0.13 + aS.y * 1.7) * 0.5); p = mod(p, b) - vec3(5.5, 0.0, 7.0);
      vec3 l = ljusI(p) + vec3(0.4, 0.58, 1.0) * uTopp * exp(-p.x * p.x * 0.3) * 0.25; vF = l * (0.55 + 0.45 * sin(uTid * (0.7 + aS.x * 1.7) + aS.y)) * smoothstep(0.0, 0.4, p.y) * smoothstep(7.0, 4.0, p.y); vec4 v = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; float s = (0.007 + 0.016 * aS.x * aS.x) * uPx / -v.z; gl_PointSize = clamp(s * 2.0, 1.0, 9.0); vF *= min(1.0, s); }`,fragmentShader:"varying vec3 vF; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, a = max(1.0 - d * d, 0.0); gl_FragColor = vec4(vF * a * a * 1.2, 1.0); }"}));return l.frustumCulled=!1,l.renderOrder=8,l}function wp(n,t){let e=new mt(new fl(1.22,44,30,Math.PI-1.02,2.04,.5,1.72),new dt({transparent:!0,depthWrite:!1,side:Se,blending:Te,uniforms:{uTid:t,uFarg:{value:n},uPa:{value:0},uKross:{value:0},uRing:{value:9}},vertexShader:"varying vec3 vN, vS; varying vec2 vU; uniform float uKross; void main() { vec3 p = position; vU = vec2(atan(p.z, p.x), asin(clamp(p.y / 1.22, -1.0, 1.0))) * 1.22; p *= 1.0 + uKross * 0.55; vec4 w = modelMatrix * vec4(p, 1.0); vN = normalize(mat3(modelMatrix) * normal); vS = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vN, vS; varying vec2 vU; uniform vec3 uFarg; uniform float uTid, uPa, uKross, uRing; ${Fi}
      vec4 sex(vec2 p) { const vec2 s = vec2(1.0, 1.7320508); vec4 c = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5; vec4 h = vec4(p - c.xy * s, p - (c.zw + 0.5) * s); vec4 q = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? vec4(h.xy, c.xy) : vec4(h.zw, c.zw + 9.4); vec2 a = abs(q.xy); return vec4(0.5 - max(a.x, dot(a, normalize(s))), q.zw, 0.0); }
      void main() { if (uPa < 0.01) discard; vec2 p = vU; float d = length(p);
        vec4 h = sex(p * 4.3); float sl = h2(h.yz), kant = smoothstep(0.075, 0.0, h.x), fr = pow(1.0 - abs(dot(normalize(vN), vS)), 2.0);
        float syns = smoothstep(uPa * 1.75, uPa * 1.75 - 0.35, d), ytter = smoothstep(1.32, 0.75, d), rand = exp(-pow((d - uPa * 1.60) / 0.05, 2.0)) * (1.0 - uPa);
        float bryt = step(uKross * 1.35, sl + 0.02 + d * 0.15), vag = exp(-pow((d - uRing) / 0.16, 2.0));
        float f = (kant * 0.55 + 0.045 + fr * 0.55 + 0.10 * step(0.86, fract(sl * 7.0 + uTid * 0.35))) * syns * ytter + rand * 1.4 + vag * (0.5 + kant * 1.5) * ytter; f *= bryt * (1.0 - uKross) + kant * uKross * (1.0 - uKross) * 3.0 * step(sl, 0.8);
        gl_FragColor = vec4(mix(uFarg, vec3(max(uFarg.r, max(uFarg.g, uFarg.b))), 0.25 + 0.4 * vag) * f, 1.0); }`}));return e.renderOrder=8,e.visible=!1,e}function oM(){let n=new mt(new Ue(2,2),new dt({transparent:!0,depthWrite:!1,depthTest:!1,side:Se,blending:Te,uniforms:{uFarg:{value:new ht(1,1,1)},uS:{value:0}},vertexShader:"varying vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vU; uniform vec3 uFarg; uniform float uS; void main() { float r = length(vU), a = atan(vU.y, vU.x) / 3.14159; float huvud = mix(0.55, -0.62, smoothstep(0.0, 0.50, uS)), bak = mix(0.55, -0.62, smoothstep(0.22, 1.0, uS)); float s = clamp((a - huvud) / max(bak - huvud, 0.02), 0.0, 1.0), pa = step(huvud, a) * step(a, bak);
      float b = 0.17 * sin(clamp((a + 0.64) / 1.20, 0.0, 1.0) * 3.14159) * (1.0 - 0.55 * uS), d = abs(r - 0.80 + b * 0.55) / max(b, 0.002), k = max(1.0 - d, 0.0) * (1.0 - s * 0.75) * pa; float karna = smoothstep(0.45, 1.0, k); gl_FragColor = vec4((uFarg * k * 1.5 + vec3(1.0) * karna * 2.4) * (1.0 - uS * uS), 1.0); }`}));return n.renderOrder=10,n.visible=!1,n}function lM(){let n=new mt(new Ue(2,2),new dt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Te,uniforms:{uFarg:{value:new ht(1,1,1)},uS:{value:0},uFas:{value:0}},vertexShader:"varying vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec2 vU; uniform vec3 uFarg; uniform float uS, uFas; ${Fi}
      void main() { float r = length(vU), e = 1.0 - uS, ut = 1.0 - e * e * e, ray = 0.0; if (r > 1.0) discard;
        for (int i = 0; i < 9; i++) { float f = float(i), s1 = h2(vec2(f, uFas)), L = (i < 3 ? 0.95 : 0.22 + 0.40 * s1) * (0.40 + 0.60 * ut), th = f * 0.698 + s1 * 0.7 + uFas; vec2 d = vec2(cos(th), sin(th)); float l = dot(vU, d), b = (i < 3 ? 0.016 : 0.011) * (1.0 - l / L) * (0.3 + 0.7 * e); if (l > 0.0 && l < L) { float q = dot(vU, vec2(-d.y, d.x)) / b; ray += exp(-q * q) * smoothstep(uS * 0.8, uS * 0.8 + 0.25, l / L + 0.14); } }
        float karna = exp(-r * r * mix(110.0, 480.0, ut)) * e * e, sken = exp(-r * 9.0) * e * e, ring = exp(-pow((r - 0.10 - 0.62 * ut) / (0.006 + 0.016 * e), 2.0)) * e * e * e;
        gl_FragColor = vec4(mix(uFarg, vec3(1.0), 0.6) * ray * 2.4 * e + vec3(2.6) * karna + uFarg * (sken * 0.55 + ring * 1.3), 1.0); }`}));return n.renderOrder=11,n.visible=!1,n}var u_=2.6,ua=new Map;var Xl=new Map;function h_(n){let t=ua.get(n);!t||Xl.get(n)||(ua.delete(n),t.then(e=>e.bild.dispose()).catch(()=>{}))}function f_(n,t){if(Xl.set(n,Math.max(0,(Xl.get(n)||0)+t)),t>0){let e=ua.get(n);e&&(ua.delete(n),ua.set(n,e))}else{let e=[...ua.keys()].filter(i=>!Xl.get(i));for(;e.length>5;)h_(e.shift())}}var Ap=`
  varying vec2 vUv; varying vec3 vObj; uniform float uTid, uAndas, uLuta, uVrid; uniform vec2 uTryck;
  void main() {
    vUv = vec2(uv.x, 1.0 - uv.y); vec3 p = position; vObj = p;
    float h = clamp(p.y / 2.2, 0.0, 1.2);
    // Andas: mitten sväller, huvudet följer med. Lutar och vrider sig som ett utklippt papper.
    p.x *= 1.0 + uAndas * 0.016 * sin(uTid * 1.5) * smoothstep(0.1, 0.5, h) * (1.0 - smoothstep(0.6, 1.0, h));
    p.y += uAndas * 0.016 * sin(uTid * 1.5) * h;
    p.x += (uLuta + uAndas * 0.018 * sin(uTid * 0.73)) * h * h;
    float v = uVrid * (0.25 + 0.75 * h); p.z += sin(v) * p.x; p.x *= cos(v);
    p.xy *= uTryck;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`,Rp=(n,t="")=>`
  varying vec2 vUv; varying vec3 vObj; uniform sampler2D tBild; uniform vec3 uLosFarg, uTon; uniform float uLos, uVit, uTid, uLjus, uSyns; ${t}
  float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float b2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec4 t = texture2D(tBild, vUv); if (t.a < 0.01) discard;
    vec3 f = ${n} * uTon * uLjus;
    if (uLos > 0.0) { float b = b2(vObj.xy * 9.0) * 0.6 + b2(vObj.xy * 26.0) * 0.4 + (vObj.y - 1.0) * 0.12, g = uLos * 1.3 - 0.15; if (b < g) discard; f += uLosFarg * (1.0 - smoothstep(0.0, 0.10, b - g)) * 4.0; }
    f = mix(f, vec3(1.4), uVit);
    gl_FragColor = vec4(f * t.a, t.a) * uSyns;
  }`,pM=Rp(`pow(max(t.rgb / max(t.a, 0.001), 0.0), vec3(2.2)) * ${u_.toFixed(1)}`),Yu="vec3 ljusAv(vec3 e) { vec3 y = pow(clamp(e, 0.0, 0.990), vec3(2.2)), A = 2.51 - 2.43 * y, B = 0.03 - 0.59 * y; return (sqrt(B * B + 0.56 * A * y) - B) / (1.84 * A); }";var mM=new Ue(1,1),gM=n=>.9+.1*n,vM=n=>{let t=n.matt,e=t.l||0,i=Math.max((t.t??t.h)-(t.c??t.h/2),(t.c??t.h/2)-Math.min(e,0));return{l:e,x:0,m:0,g:0,c:t.h/2,t:t.h,p:[i,t.b,(t.t??t.h)-(t.g||0)],...t,halv:i}},Tp=class{constructor(t,e,i,s,r,a){Object.assign(this,{id:t,info:e,rot:i,nat:s,ogon:r,u_:a}),this.t=Math.random()*9,this.blink=1+Math.random()*3,this.blinkar=0,this.eld=0,this.puls=0,this.storMal=1,this.ogonljus=1,this.tryck=0,this.tryckV=0,this.titt={x:0,y:0},this.tittMal={x:0,y:0},this.lage="sta",this.L=0,this.tva=!0}get matt(){let t=this.info;return t.matt||{h:t.y+t.h/2,b:Math.abs(t.x)+t.b/2}}gor(t){this.lage=t,this.L=0}studs(t=-3){this.tryckV+=t}styrka(t,e=0){let i=this.ren=Math.max(0,Math.min(1,t/100));this.klass=e,this.storMal=.955+.075*i,this.ogonljus=.62+.62*i,this.losa(this.u_.uLos.value)}losa(t){this.u_.uLos.value=t;let e=this.synlig_=1-Math.min(1,t*1.6);this.ogon.forEach(i=>i.material.uniforms.uStyrka.value=e*this.ogonljus)}maskera(t){if(t<0){this.nat.material=this.mat_;return}this.mat_=this.nat.material,this.masker||(this.masker=[0,1].map(e=>new dt({vertexShader:Ap,fragmentShader:`varying vec2 vUv; varying vec3 vObj; uniform sampler2D tBild; void main() { if (texture2D(tBild, vUv).a < 0.5) discard; gl_FragColor = vec4(${e?"0.0, 1.0":"1.0, 0.0"}, 0.0, 1.0); }`,uniforms:this.u_,side:Se,depthTest:!1,depthWrite:!1,transparent:!0,blending:e?Te:Vn}))),this.nat.material=this.masker[t]}steg(t){this.t+=t,this.L+=t,this.tryckV+=(-this.tryck*210-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let e=0,i=0,s=0,r=0,a=this.L;if(this.lage==="jubla"){let c=js(0,.42,a),u=js(.42,.6,a),f=1-js(1.75,2.5,a),h=u*f,d=c*(1-u),m=Math.exp(-(((a-.62)/.12)**2));s=-.045*d+.03*h+.035*m,i=.02*d+.035*h+.03*m,e=Math.sin(a*46)*.004*d,r=Math.max(.35*d,h),a>2.5&&(this.lage="sta")}if(this.lage==="vinka"){let c=js(0,.45,a)*(1-js(1.35,2,a));e=.045*c,s=-.02*Math.sin(js(.5,1.2,a)*Math.PI),r=.55*c,a>2&&(this.lage="sta")}let o=Math.max(-.3,Math.min(.3,this.tryck));this.u_.uTryck.value.set(1-o*.6+i,1+o+s),this.u_.uLuta.value=e,this.puls=this.lage==="jubla"?r:_a(this.puls,0,4,t),this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let l=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.eld=_a(this.eld,Math.max(r,this.eldMal||0),10,t),this.titt.x=_a(this.titt.x,this.tittMal.x,6,t),this.titt.y=_a(this.titt.y,this.tittMal.y,6,t);for(let c of this.ogon){let u=c.material.uniforms,f=c.userData;u.uBlink.value=l,u.uEld.value=this.eld,u.uMitt.value.set(f.x+this.titt.x*.035,f.y+this.titt.y*.03)}this.rot.scale.setScalar(this.storMal)}slut(){this.borta||(this.borta=!0,this.id&&f_(this.id,-1),this.nat.geometry.dispose(),this.nat.material.dispose(),this.masker?.forEach(t=>t.dispose()),this.ogon.forEach(t=>t.material.dispose()),this.rot.removeFromParent())}},xM=Ap,yM=Rp("ljusAv(t.rgb) / max(t.a, 0.001)",Yu);var $u=[.78,.181],kp={agate:1,amber:.4,aquamarine:.58,arg:.92,blackdiamond:.01,bloodstone:.54,brilliant:.15,chalk:.42,desertrose:.51,droppsten:1,emerald:0,fossil:.41,fulgurit:.05,garnet:.45,geod:1,geyser:.69,granit:.96,gravel:.84,gryning:.88,guldader:.61,hall:.89,is:.7,jade:1,jarn:.96,kollaps:1,komet:.66,lapis:.9,limestone:.83,malachite:.78,marmor:.8,moonstone:1,narrguld:.7,nedslag:0,norrsken:1,onyx:.21,opal:.64,pelare:.67,petrified:.5,phantom:.46,platinum:.67,pumice:1,quartz:.02,quicksilver:.21,rainbowrock:.82,rosen:.63,rubin:.82,rullsten:.83,safir:.21,saturnit:1,silver:.25,slate:.69,sot:.84,stjarnsafir:.64,sulfur:.01,svartglas:.62,tanzanite:.27,tigerseye:1,tomrum:0,topaz:.22,tungsten:.52,turquoise:.81,uran:.68,vismut:.27,vulkan:0,earthcore:.18,fireice:.29,sandstorm:.89,radium:0,sunstone:.01,stjarnbild:.01,nebula:0,pulsar:0,galaxy:0,antimatter:0,bigbang:0,wormhole:.92};var d_=`float studio(float y) { return max(1.0 + y * (${$u[0].toFixed(3)} + ${$u[1].toFixed(3)} * y), 0.25); }
      vec3 omLjus(vec3 foto, vec3 farg, float y0, float y, float s) { vec3 f = foto * clamp((1.0 + s * (studio(y) - 1.0)) / (1.0 + s * (studio(y0) - 1.0)), 0.40, 2.8); return mix(f, max(f, farg * studio(y) * 0.5), smoothstep(0.3, 1.1, abs(y - y0))); }`,p_=n=>kp[n]??.6,m_=new Set(["emerald","brilliant","rubin","safir","stjarnsafir","is","amber","rosen","opal","geod","jade","gryning","komet"]),Yl=new Set(["slate","chalk","pumice","limestone","gravel","petrified","quartz","desertrose","tungsten","turquoise","tigerseye","agate","onyx","silver","garnet","malachite","topaz","radium","sunstone","stjarnbild","nebula","pulsar","galaxy","antimatter","bigbang","wormhole","bloodstone","platinum","aquamarine","geyser","rainbowrock","tanzanite","phantom","quicksilver","blackdiamond","earthcore","sandstorm","fireice"]),Ju=n=>Zu[n.id]?(n.delar.findIndex(t=>t.namn===Zu[n.id])-.5).toFixed(1):null,Ku={platinum:[1,1,1],quicksilver:[.86,.96,1.16]},Qu=`vec3 kromV(vec3 n, vec3 v) { vec3 R = reflect(-v, n); float y = R.y, x = R.x, a = abs(y) + 0.30; vec2 g = R.xz / a; float moln = br(g * 1.7 + 7.0) * 0.55 + br(g * 4.3 + 3.0) * 0.30 + br(g * 9.0) * 0.15;
      vec3 himmel = mix(vec3(0.34, 0.36, 0.42), vec3(0.075, 0.083, 0.11), smoothstep(0.45, 1.0, y)) * (0.75 + 0.55 * moln);
      himmel += vec3(1.25, 1.24, 1.20) * smoothstep(0.10, 0.36, y + 0.10 * x) * smoothstep(0.96, 0.66, y) * smoothstep(0.42, -0.12, x) * smoothstep(-1.15, -0.55, x) + vec3(0.75, 0.79, 0.90) * smoothstep(0.50, 0.56, x) * smoothstep(0.70, 0.64, x) * smoothstep(0.08, 0.16, y) * smoothstep(0.62, 0.52, y);
      vec3 golv = mix(vec3(0.012, 0.013, 0.018), vec3(0.24, 0.25, 0.29), smoothstep(0.46, 0.70, moln) * smoothstep(-0.95, -0.10, y));
      golv += vec3(1.3, 1.35, 1.5) * (smoothstep(0.060, 0.050, abs(x + 0.30)) * smoothstep(0.035, 0.028, abs(y + 0.13)) + smoothstep(0.075, 0.065, abs(x - 0.10)) * smoothstep(0.045, 0.036, abs(y + 0.24)));
      vec3 c = mix(golv, himmel, smoothstep(-0.11, 0.09, y)) + vec3(0.30, 0.31, 0.34) * exp(-pow((y + 0.10) * 13.0, 2.0)) * moln;
      return c * 1.55; }
    vec3 krom(vec3 N, vec3 V) { mat3 m = mat3(viewMatrix); return kromV(normalize(m * N), normalize(m * V)); }`,g_={platinum:[["huvud","svans0",[-.97,1.41,-.09],[-.83,.51,-.23],.55],["svans0","svans1",[-1.16,2.19,-.13],[-.11,.99,-.04],.46],["svans1","svans2",[-.64,2.7,-.04],[.84,.52,.16],.36],["svans2","svans3",[.18,2.69,.08],[.95,-.28,.14],.3]],quicksilver:[["pelare","huvud",[.02,1.3,.05],[0,1,0],.27]],geyser:[["huvud","kupol0",[-.77,1.38,.04],[-.3,1,0],.42],["huvud","kupol1",[.02,1.8,-.12],[0,1,0],.27],["huvud","kupol2",[.75,1.39,.08],[.3,1,0],.42]]};function qu(n,t){let e=g_[n.id];if(!e)return t;let i=c=>c.toFixed(4),s=c=>`vec3(${c.map(i).join(", ")})`,r=c=>n.delar.findIndex(u=>u.namn===c),a=([,,c,u,f])=>`smoothstep(${i(-f)}, ${i(f)}, dot(p - ${s(c)}, normalize(${s(u)})))`,o=e.map(c=>`if (e == ${r(c[1])}) { w = ${a(c)}; m = uDel[${r(c[0])}] * (1.0 - w) + m * w; }`),l=[...new Set(e.map(c=>c[0]))].map(c=>{let u=e.filter(f=>f[0]===c);return`if (e == ${r(c)}) { mat4 m0 = m; float S = 0.0, k; vec3 q; ${u.map((f,h)=>`q = p - ${s(f[2])}; k = 1.0 / (pow(dot(q, q), 3.0) + 1e-4); S += k; float w${h} = k * ${a(f)} * smoothstep(${i(f[4]*3.4)}, ${i(f[4]*2.2)}, length(q));`).join(" ")} ${u.map((f,h)=>`m += (uDel[${r(f[1])}] - m0) * (w${h} / S);`).join(" ")} }`});return t.replace("uDel[int(aDel + 0.5)]","bojd(position, aDel)").replace("void main()",`mat4 bojd(vec3 x, float d) { int e = int(d + 0.5); mat4 m = uDel[e]; vec3 p = x * ${i(n.skala)}; float w;
    ${[...o,...l].join(`
    `)} return m; }
 void main()`)}var Zu={phantom:"spoke0"},v_=new Set(["tanzanite"]),x_=`#ifdef TREFARG
      // t: 0 blå, en halv lila, 1 vinröd, läst ur fotot. v: hur mycket stenen har vridit sig. Hel sten från samma håll som när den fotades: precis som på fotot.
      vec3 tre(vec3 f, float v) { float l = max(f.r, max(f.g, f.b)), t = f.r / max(f.r + f.b, 1e-4), a = (t - 0.10) * 4.6 + v; vec3 w = pow(max(0.5 + 0.5 * cos(a - vec3(0.0, 2.0944, 4.18879)), 0.0), vec3(2.2)); w /= w.x + w.y + w.z; vec3 c = (w.x * vec3(0.06, 0.13, 1.0) + w.y * vec3(0.60, 0.17, 1.0) + w.z * vec3(0.84, 0.05, 0.22)) * l * 1.06 + vec3(0.8) * min(f.r, min(f.g, f.b)) * smoothstep(0.18, 0.75, min(f.r, min(f.g, f.b))); return mix(f, c, 0.30 + 0.70 * smoothstep(0.10, 0.75, abs(sin(v * 0.5)))); }
      #endif`,y_=.45+1.15*.5,ha=new Map;function Cp(n,t){return ha.has(n)||ha.set(n,(async()=>{let e=await Promise.allSettled([Hs(`${t}${n}.s.p.webp`),Hs(`${t}${n}.s.q.webp`),n==="tomrum"?Hs(t.replace(/e\/$/,"n/")+"rymd.webp"):null]),i=()=>e.forEach(s=>s.value?.dispose?.());if(e.some(s=>s.status==="rejected"))throw i(),e.find(s=>s.reason).reason;return e[2].value&&(e[2].value.wrapS=e[2].value.wrapT=Fa),{foto:e[0].value,andel:e[1].value,rymd:e[2].value,slut:i}})().catch(e=>{throw ha.delete(n),e})),ha.get(n)}function Pp(){for(let n of ha.values())n.then(t=>t.slut()).catch(()=>{});ha.clear()}function Fp(n,t,e,i,s){let{info:r,mat:a}=n,o=a.uniforms_;return new dt({side:Yl.has(r.id)?Se:Gn,defines:{...r.kod===2&&{KOD2:""},...t.rymd&&{HAL:r.delar.findIndex(l=>l.namn==="hal").toFixed(1)},...m_.has(r.id)&&{KLAR:""},...Zu[r.id]&&{SPOKE:Ju(r)},...v_.has(r.id)&&{TREFARG:""},...r.id==="bloodstone"&&{BLOD:""},...Yl.has(r.id)&&{INSIDA:""},...r.id==="quicksilver"&&{HALS:`vec2(${r.delar.findIndex(l=>l.namn==="krans0")}.0, ${r.delar.findIndex(l=>l.namn==="krans5")}.0)`},...Ku[r.id]&&{SPEGEL:`vec3(${Ku[r.id].map(l=>l.toFixed(2)).join(", ")})`,OGA:`vec3(${["x","y","z"].map(l=>(r.ogon?.[0]?.[l]??9).toFixed(3)).join(", ")})`},EGENFARG:"0.5"},uniforms:{...e.uniform,...s,uDel:{value:i},tFoto:{value:t.foto},tAndel:{value:t.andel},tRymd:{value:t.rymd||null},tNorm:{value:a.normalMap},tMat:{value:a.roughnessMap},tFarg:{value:a.map},uTid:Xe,uSkala:{value:r.skala},uGlodStyrka:o.uGlodStyrka,uGlodRef:{value:(r.ljus??1)*y_*(1+.035*n.klass)},uKantFarg:o.uKantFarg,uMet:{value:r.metall===!1?0:1},uStudio:{value:.4},uInre:{value:2.4},uFram:{value:n.framat},uMatt:{value:p_(r.id)}},vertexShader:qu(r,`attribute float aDel; uniform mat4 uDel[${gr}]; varying vec2 vU; varying vec3 vV, vO, vN; varying mat3 vR; varying float vDel;
      void main() { vDel = aDel; mat4 dm = uDel[int(aDel + 0.5)]; vR = mat3(normalize(dm[0].xyz), normalize(dm[1].xyz), normalize(dm[2].xyz)); vec4 w = dm * vec4(position, 1.0); vV = w.xyz; vU = uv; vO = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * w;
      #ifdef SPOKE
        if (aDel > SPOKE) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      #endif
      }`),fragmentShader:`precision highp float; varying vec2 vU; varying vec3 vV, vO, vN; varying mat3 vR; varying float vDel; uniform sampler2D tFoto, tAndel, tNorm, tMat, tFarg, tRymd;
      uniform float uTid, uSkala, uGlodStyrka, uGlodRef, uMet, uStudio, uInre, uSynlig, uGrund, uUt; uniform vec4 uEgen; uniform vec3 uEgenFarg, uEgenAura, uKantFarg, uFram; uniform float uMatt; ${d_} ${Vs} ${oo} ${Nu}
      ${Yu}
      ${x_}
      ${Ku[r.id]?fn+`
      `+Qu:""}
      void main() {
        vec3 foto = ljusAv(texture2D(tFoto, vU).rgb); float glod = texture2D(tAndel, vU).r;
        vec3 orm = texture2D(tMat, vU).rgb, farg = texture2D(tFarg, vU).rgb, N0 = normalize(texture2D(tNorm, vU).xyz * 2.0 - 1.0), N = normalize(vR * N0);
        #ifdef BLOD // Blodstenens snittytor är röda, inte rosa: studioljusets vita sken tas bort där stenen är röd.
        { float rod = smoothstep(0.03, 0.14, farg.r - max(farg.g, farg.b)), l = max(foto.r, max(foto.g, foto.b)), m = min(foto.r, min(foto.g, foto.b)); foto = mix(foto, vec3(1.0, 0.055, 0.045) * l + vec3(0.30) * m * m * m, rod * 0.88); }
        #endif
        #ifdef TREFARG
        { vec3 h = transpose(vR) * normalize(cameraPosition - vV); float v = atan(h.x, h.z); foto = tre(foto, v); farg = tre(farg, v); }
        #endif
        vec3 vd = normalize(cameraPosition - vV); float metall = uMet * lasMetall(orm.b), skugga = orm.r;
        vec3 sten = omLjus(foto, farg, N0.y, N.y, uMatt);
        #ifdef SPEGEL
        float skal = 0.0;
        { vec3 n0 = normalize(vR * vN); float hals = 0.0;
          #ifdef HALS // Kvicksilvrets kula och pelare möts i en ojämn skarv med små hål. Där räknas ytan ut som ett klot som smalnar av: vad man än ser genom hålet speglar den som droppens framsida.
          { vec3 q = vO * uSkala - vec3(0.01, 1.82, 0.04), d = transpose(vR) * vd; float h = q.y, r = length(q.xz), rp = h > -0.38 ? sqrt(max(0.3136 - h * h, 0.0)) : 0.41 + (h + 0.38) * 0.92, b = dot(q, d), c = dot(q, q) - 0.3136; hals = smoothstep(-0.80, -0.70, h) * smoothstep(0.02, -0.12, h) * smoothstep(0.17, 0.08, r - rp);
            if (c < 0.0) q += d * (-b + sqrt(b * b - c)); float ny = clamp(q.y / 0.56, -0.68, 1.0); vec3 n = vec3(normalize(q.xz + 1e-4) * sqrt(1.0 - ny * ny), ny).xzy; if (dot(n, d) < 0.0) n = reflect(n, d); n0 = normalize(mix(gl_FrontFacing ? n0 : reflect(n0, vd), vR * n, hals)); }
          // Kronans insida är en skål av samma vätska.
          if (vDel > HALS.x - 0.5 && vDel < HALS.y + 0.5) { vec3 p = vO * uSkala; vec2 x = p.xz; float r = max(length(x), 1e-3), k = smoothstep(0.35, -0.10, dot(normalize(vN).xz, x / r)) * smoothstep(0.80, 0.50, p.y); vec3 n = normalize(vec3(-x.x / r, 0.0, -x.y / r) * 1.7 * smoothstep(0.35, 1.0, r) + vec3(0.0, 1.0, 0.0)); hals = max(hals, k); n0 = normalize(mix(n0, vR * n, k)); }
          #endif
          vec3 n1 = normalize(mix(n0, N, 0.40 * (1.0 - hals) * smoothstep(0.45, 0.80, dot(n0, N)))); if (!gl_FrontFacing && hals < 0.01) n1 = reflect(n1, vd); N = normalize(mix(N, n1, hals)); skal = hals; /* Genom en springa ser man insidan. Den speglar som om ytan vore hel. */ sten = mix(sten, krom(n1, vd) * SPEGEL * mix(0.30, 1.0, max(skugga, hals)), 0.92 * smoothstep(0.125, 0.185, distance(vO * uSkala, OGA))); } // Gropen runt ögat är mörk som på fotot.
        #endif
        float puls = 0.90 + 0.10 * sin(uTid * 1.7 + vO.y * 9.0) + 0.05 * sin(uTid * 4.3 + vO.x * 11.0);
        // Ryggen är fotad i kantljus. I Grottan ska den vara den mörka sidan, så att man ser åt vilket håll gubben går.
        float rygg = 0.60 + 0.40 * smoothstep(-0.55, 0.25, dot(uFram, N));
        vec3 inre = foto * (glod * uGlodStyrka / uGlodRef * puls * uInre);
        #ifdef KLAR
        { float h = max(inre.r, max(inre.g, inre.b)), o = max(h - 0.45, 0.0); inre *= (h - o + o / (1.0 + 1.8 * o)) / max(h, 1e-3); }
        #endif
        vec3 ut = sten * ((1.0 - glod) * uStudio * uGrund * rygg) + inre;
        #ifdef HAL
        if (abs(vDel - HAL) < 0.5) { vec4 q = viewMatrix * vec4(vV, 1.0); ut += ljusAv(texture2D(tRymd, vec2(0.5) + (q.xy / -q.z * vec2(1.0, -1.0) * 2.1 + vec2(uTid * 0.0016, 0.0))).rgb); }
        #endif
        // Andras ljus: det som finns på kartan minus det jag själv lyser med.
        vec3 fg = mix(farg, min(sten, vec3(0.9)), EGENFARG); vec2 lp = ljusUv(vV.xz + N.xz * uUt + vec2(0.0, uUt * 0.35)); vec4 L = texture2D(tLjus, lp), D = texture2D(tRikt, lp); L.rgb /= 1.0 + 0.05 * uUt * max(vV.y - 1.5, 0.0);
        vec3 mitt = uEgenFarg * lampa(length(vV.xz - uEgen.xy), uEgen.z, uEgen.w) + uEgenAura, andra = max(L.rgb - mitt, 0.0); float lu = max(L.a, 1e-3);
        #ifdef SPEGEL // Nere i skålen når Grottans andra ljus knappt in. Annars blir de bruna och rosa fläckar i metallen.
        andra *= 1.0 - 0.88 * skal;
        #endif
        vec3 rl = normalize(vec3(D.x / lu, 0.35, D.y / lu)); float blank = (1.0 - orm.g) * (1.0 - orm.g), w = max(dot(N, rl) * 0.8 + 0.2, 0.0);
        ut += andra * skugga * 1.1 * (fg * (1.0 - 0.6 * metall) * w + mix(vec3(0.05), fg, metall) * pow(max(dot(N, normalize(rl + vd)), 0.0), mix(6.0, 90.0, blank)) * mix(0.25, 1.8, blank));
        // Ett svagt ljus snett uppifrån som står still i Grottan: det glider över stenen när gubben går, och får guld och slipade ytor att glimma.
        { vec3 K = vec3(-0.389, 0.800, 0.457); float nk = max(dot(N, K), 0.0), hk = pow(max(dot(N, normalize(K + vd)), 0.0), mix(12.0, 110.0, blank)) * smoothstep(0.0, 0.15, nk);
          ut += uGrund * skugga * vec3(1.0, 0.95, 0.90) * (fg * (1.0 - 0.7 * metall) * nk * 0.20 + mix(vec3(0.05), fg * 1.5, metall) * hk * mix(0.25, 2.2, max(blank, metall * 0.7))); }
        // Golvet kastar tillbaka mitt eget ljus underifrån, och kanten syns mot mörkret i min egen färg.
        ut += fg * mitt * (0.10 + 0.34 * max(-N.y, 0.0)) * skugga;
        float nd = dot(N, vd), tk = 1.0 - clamp(nd, 0.0, 1.0);
        #ifdef INSIDA // En yta inne i en springa vetter bort från ögat fast den syns. Den är ingen kant och ska inte lysa som en.
        tk *= smoothstep(-0.40, -0.04, nd);
        #endif
        ut += uKantFarg * pow(tk, 3.0) * 0.30 * (0.35 + 0.65 * skugga);
        #if defined(INSIDA) && !defined(SPEGEL)
        if (!gl_FrontFacing) ut *= 0.30;
        #endif
        gl_FragColor = vec4(ut * uSynlig, 1.0);
      }`})}var th=class{constructor(t,{antal:e=14,stor:i=1.12,liv:s=1.35,farg:r="#a9c8ff"}={}){this.c=t,this.n=e,this.stor=i,this.liv=s,this.sett=null,this.nasta=0,this.v=Yt(),this.d=Array.from({length:e},()=>({t:9,x:0,y:0,z:0,r:1,fro:0,k:0}));let a=new tn;a.setAttribute("position",new Rt(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),a.setIndex([0,2,1,0,3,2]),a.instanceCount=e,this.p=new Ae(new Float32Array(e*4),4).setUsage(ve),this.f=new Ae(new Float32Array(e*4),4).setUsage(ve),a.setAttribute("iP",this.p),a.setAttribute("iF",this.f),this.u={uFarg:{value:new ht(r)},uSynlig:{value:1}},this.nat=qe(new mt(a,new dt({...Ii,uniforms:this.u,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"attribute vec4 iP, iF; varying vec2 vP; varying vec4 vF; void main() { vP = position.xz; vF = iF; gl_Position = projectionMatrix * viewMatrix * vec4(iP.xyz + position * iP.w, 1.0); }",fragmentShader:`varying vec2 vP; varying vec4 vF; uniform vec3 uFarg; uniform float uSynlig; ${fn}
        void main() { if (vF.x >= 1.0) discard; float r = length(vP), fro = vF.y, ut = smoothstep(0.0, 0.055, vF.x) * 1.02, m = 0.0, in_ = 0.0, ka = 0.0; vec2 q = vP + 0.085 * (vec2(br(vP * 4.2 + fro), br(vP * 4.2 + fro + 31.7)) - 0.5) + 0.05 * (vec2(br(vP * 11.0 + fro * 1.7), br(vP * 11.0 + fro + 77.0)) - 0.5);
          for (int i = 0; i < 7; i++) { float f = float(i), a = (f + 0.62 * h2(vec2(f + fro, 3.1))) * 0.8976, L = (0.50 + 0.50 * h2(vec2(f * 1.7 + fro, 9.3))) * min(ut, 1.0); vec2 d = vec2(cos(a), sin(a)); float l = dot(q, d), s = abs(dot(q, vec2(-d.y, d.x))), b = 0.052 * max(1.0 - l / L, 0.0) + 0.006, inn = step(0.0, l) * step(l, L); m = max(m, inn * smoothstep(b, b * 0.55, s)); ka = max(ka, inn * smoothstep(b * 1.2 + 0.030, b * 1.05, s)); in_ = max(in_, inn * exp(-s * 20.0) * (1.0 - l / L));
            float g = a + (h2(vec2(f, fro)) > 0.5 ? 0.62 : -0.62), l0 = L * (0.30 + 0.25 * h2(vec2(fro, f))); vec2 e = vec2(cos(g), sin(g)), k = q - d * l0; float w = dot(k, e), z = abs(dot(k, vec2(-e.y, e.x))), M = L * 0.42, bb = 0.032 * max(1.0 - w / M, 0.0) + 0.005, i2 = step(0.0, w) * step(w, M); m = max(m, i2 * smoothstep(bb, bb * 0.5, z)); ka = max(ka, i2 * smoothstep(bb * 1.2 + 0.022, bb * 1.05, z)); }
          float grop = smoothstep(0.24, 0.05, r + 0.10 * (br(vP * 9.0 + fro) - 0.5)), bort = 1.0 - smoothstep(0.45, 1.0, vF.x), ljus = exp(-vF.x * 6.5) * vF.z, damm = exp(-vF.x * 9.0) * smoothstep(0.22, 0.0, abs(r - ut * 0.72 - vF.x * 0.4)) * 0.22 * smoothstep(1.0, 0.7, r);
          float tack = clamp(m * 0.95 + grop * 0.42, 0.0, 0.95) * bort, rand = ka * (1.0 - m); vec3 g_ = uFarg * ((m * 0.42 + rand * 0.85 + in_ * 0.34) * ljus + rand * 0.085 * bort + damm * vF.z); gl_FragColor = vec4(g_ + vec3(0.010, 0.012, 0.016) * tack, tack) * uSynlig * smoothstep(1.0, 0.86, r); }`})),1)}folj(t,e){let i=this.c,s=i.minne.ned,r=i.skalan,a=i.rot.position.y+.022;if(this.u.uSynlig.value=e,s&&this.sett===null&&(this.sett=s.n-(i.t-(i.minne.lt??-9)<.1?1:0)),s&&s.n!==this.sett){this.sett=s.n;for(let c of s.fot){let u=i.B.nr[c],f=i.B.lada[u].mitt;i.plats(c,f.x,.02,f.z,this.v);let h=this.d[this.nasta=(this.nasta+1)%this.n];h.t=0,h.x=this.v.x,h.z=this.v.z,h.y=a+.001*this.nasta,h.r=this.stor*r*jt(.88,1.12)*(.72+.28*s.kraft),h.fro=Math.random()*60,h.k=.55+.65*s.kraft}}let o=this.p.array,l=this.f.array;this.d.forEach((c,u)=>{let f=u*4;c.t<this.liv&&(c.t+=t);let h=$n(c.t/this.liv);o[f]=c.x,o[f+1]=c.y,o[f+2]=c.z,o[f+3]=h>=1?0:c.r,l[f]=h,l[f+1]=c.fro,l[f+2]=c.k}),this.p.needsUpdate=this.f.needsUpdate=!0}},Ip=(n,t,e="lt")=>{let i=n.t-(n.minne[e]??-9);return i>=0&&i<t?1:0},Up={petrified:n=>[ke(n,["#ffb45e","#ff8a34"],{var:.62,antal:4,stor:.13}),new me(n,{slag:"glod",antal:7,farg:["#ff9a44","#ffc47a"],ur:[["huvud",0,2.3,.2],["huvud",.2,2.45,-.1]],sprid:.16,var:.55,liv:2.2,upp:.3,fart:.08,stor:.017,ljus:1.5})],quartz:n=>[ke(n,["#ffffff","#dcecff","#ffffff","#ffe3f4","#e2ffe9"],{var:.15,antal:9,stor:.2,ljus:1.9})],desertrose:n=>{let t=[[null,-.75,.1,.35],[null,.75,.1,.35],[null,0,.1,.7],[null,.35,.1,.6],[null,-.35,.1,.6],[null,.2,.1,-.3]];return[new me(n,{slag:"dropp",antal:60,farg:["#ffc48c","#ffd8ac","#e09a64"],ur:t,sprid:.24,var:.0045,liv:.85,upp:1.75,fart:1.55,tyngd:4.2,stor:.041,ljus:1.45,gang:0,nar:e=>Ip(e,.18)?1:.002}),new me(n,{slag:"snö",antal:16,farg:["#c98a62","#b87a55"],ur:t,sprid:.2,var:.01,liv:.8,upp:.38,fart:1.05,stor:.4,ljus:.17,gang:0,nar:e=>Ip(e,.12)?1:.001})]},tungsten:n=>[new th(n)],turquoise:n=>[ke(n,["#c4fff4","#7fe9ff"],{var:.55,stor:.13})],tigerseye:n=>{let t=new dn(n,{mitt:["huvud",0,1.05,0],halv:[1.05,1.05],fram:1.12,ordning:4,mer:{uLut:{value:new St(0,1)}},kod:"uniform vec2 uLut; void main() { vec2 p = vec2(vP.x * uLut.y - vP.y * uLut.x, dot(vP, uLut)); float r = length(vP) / 0.98, x = p.x - uA * sqrt(max(1.0 - p.y * p.y, 0.0)), k = smoothstep(1.0, 0.62, r), f = 0.80 + 0.40 * br(vec2(p.y * 9.0, p.x * 2.0 + uA * 3.0)); gl_FragColor = vec4((vec3(1.0, 0.86, 0.46) * exp(-abs(x) * 15.0) * 0.34 + vec3(1.0, 0.62, 0.16) * exp(-x * x * 20.0) * 0.15) * k * f * uSynlig * (1.0 + 0.8 * uPuls), 1.0); }"});return t.mer=(e,i,s)=>{let r=s.ogon[0].matrixWorld.elements,a=i.uMitt.value,o=s.skalan,l=Math.hypot(s.mot.x,s.mot.z)||1,c=(x,b,y)=>[(x*s.mot.z-y*s.mot.x)/l,b*l-(x*s.mot.x+y*s.mot.z)/l*s.mot.y],[u,f]=c(r[4],r[5],r[6]),h=Math.hypot(u,f)||1,[d,m]=c((r[12]-a.x)/o,(r[13]-a.y)/o,(r[14]-a.z)/o),v=u/h,g=f/h,p=d*v+m*g;i.uLut.value.set(v,g),i.uA.value=$n((d*g-m*v)/Math.sqrt(Math.max(.15,1-p*p)),-.95,.95)+.035*Math.sin((s.minne.th||0)+s.t*.7)},[t,ke(n,["#ffe9a8","#ffc65a"],{var:.75,antal:3,stor:.14})]},agate:n=>[ke(n,["#ffd2b0","#ff9a6a","#ffffff"],{var:.42,antal:5,stor:.15})],onyx:n=>[ke(n,["#ffffff","#d5dcea"],{var:.5,antal:4,stor:.19})],silver:n=>[ke(n,["#ffffff","#e8efff"],{var:.17,antal:8,stor:.17,ljus:1.9})],garnet:n=>[ke(n,["#ffb3b8","#ff4a58"],{var:.45,stor:.17})],malachite:n=>[ke(n,["#a8ffc9","#4dff9a"],{var:.55,stor:.14})],topaz:n=>[new me(n,{slag:"glod",antal:40,farg:["#fff6d2","#ffe08a","#ffc04a"],ur:[["spets",0,.06,0]],sprid:.02,var:.015,liv:.5,upp:1.75,fart:1.9,tyngd:5.5,studs:.4,stor:.034,ljus:3.6,gang:0,nar:t=>(t.minne.gnist||0)>0?1.4:(t.minne.far||0)>.45&&t.lage!=="jubla"?1:.006}),ke(n,["#fff2b0","#ffd257"],{var:.6,antal:4,stor:.15})]};var{sin:En,cos:wn,PI:__,abs:Dp,exp:mo,max:Lp,min:Gs,hypot:b_}=Math,zp=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],Np=n=>(n=$n(n),n*n*(3-2*n)),Bp=(n,t)=>{let e=n.folj.bind(n);return n.folj=(i,s)=>{t(i,s),e(i,s)},n},M_=(n,t,e)=>Bp(n,()=>{let i=e(t);t.u.uGlodStyrka.value*=i,t.slag*=.45+.55*i}),fa=class{constructor(t,{antal:e,farg:i,mork:s=i,tack:r=1,drag:a=1.6,lyft:o=.25,gor:l,ordning:c=4,kod:u="",lag:f=Ii,sega:h=1}){this.c=t,this.n=e,this.gor=l,this.drag=a,this.lyft=o,this.i=0,this.v=Yt();let d=new tn;d.setAttribute("position",new Rt(new Float32Array(zp),3)),d.setIndex([0,1,2,0,2,3]),d.instanceCount=e,this.p=new Ae(new Float32Array(e*4),4).setUsage(ve),this.f=new Ae(new Float32Array(e*4),4).setUsage(ve),d.setAttribute("iP",this.p),d.setAttribute("iF",this.f),this.d=Array.from({length:e},()=>({t:1,liv:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,r0:0,r1:0,a:0,s:Math.random()})),this.u={uTid:Xe,uSynlig:{value:1},uFarg:{value:new ht(i)},uMork:{value:new ht(s)},uTack:{value:r}},this.nat=qe(new mt(d,new dt({...f,uniforms:this.u,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec4 vF; void main() { vU = position.xy; vF = iF; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); p.xy += position.xy * iP.w; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vU; varying vec4 vF; uniform float uTid, uSynlig, uTack; uniform vec3 uFarg, uMork; ${fn}
        void main() { float a = vF.x, r = length(vU), v = vF.y * 6.283 + a * ${(.9*h).toFixed(2)}, c = cos(v), s = sin(v); vec2 q = vec2(vU.x * c - vU.y * s, vU.x * s + vU.y * c) * 1.1 + vF.y * 41.0; float n = br(q * 1.3 + vec2(0.0, -a * 0.9)) * 0.62 + br(q * 3.1 + 7.0) * 0.38;
          float form = smoothstep(1.0, 0.0, r + (n - 0.5) * (0.55 + 0.5 * a)) * smoothstep(1.0, 0.70, r), t = form * form * vF.z; vec3 f = mix(uMork, uFarg, clamp(n * 0.9 + vU.y * 0.40 + 0.08, 0.0, 1.0)); float tat = t; ${u}
          gl_FragColor = vec4(f * tat, tat * uTack) * uSynlig; }`})),c)}ny(t,e,i,s,r,a,o,l=1){let c=this.d[this.i=(this.i+1)%this.n],u=this.c.skalan;c.t=0,c.liv=r,c.x=t.x,c.y=t.y,c.z=t.z,c.vx=e*u,c.vy=i*u,c.vz=s*u,c.r0=a*u,c.r1=o*u,c.a=l,c.s=Math.random()}folj(t,e){let{c:i,d:s}=this,r=this.p.array,a=this.f.array,o=i.skalan,l=mo(-this.drag*t);this.gor(t,this,i),this.u.uSynlig.value=e;let c=i.rot.position.y;s.forEach((u,f)=>{let h=f*4;if(u.t>=1){r[h+3]=0,a[h+2]=0;return}u.t+=t/u.liv,u.vx*=l,u.vz*=l,u.vy=u.vy*l+this.lyft*o*t,u.x+=u.vx*t,u.y+=u.vy*t,u.z+=u.vz*t;let d=Gs(1,u.t),m=u.r0+(u.r1-u.r0)*(1-(1-d)*(1-d));u.y<c+m*.35&&(u.y=c+m*.35,u.vy=Lp(0,u.vy)),r[h]=u.x,r[h+1]=u.y,r[h+2]=u.z,r[h+3]=m,a[h]=d,a[h+1]=u.s,a[h+2]=u.a*Gs(1,d*9)*(1-d)**.6}),this.p.needsUpdate=this.f.needsUpdate=!0}},fo=class{constructor(t,{antal:e=3,farg:i,gor:s,smal:r=1,romb:a=!1}){this.c=t,this.n=e,this.gor=s,this.i=0,this.d=Array.from({length:e},()=>({t:1,liv:1,x:0,z:0,r0:0,r1:0,a:0,v:0}));let o=new tn;o.setAttribute("position",new Rt(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),o.setIndex([0,2,1,0,3,2]),o.instanceCount=e,this.p=new Ae(new Float32Array(e*4),4).setUsage(ve),this.f=new Ae(new Float32Array(e*3),3).setUsage(ve),o.setAttribute("iP",this.p),o.setAttribute("iF",this.f),this.u={uTid:Xe,uSynlig:{value:1},uFarg:{value:new ht(i)}},this.nat=qe(new mt(o,new dt({...In,uniforms:this.u,vertexShader:"attribute vec4 iP; attribute vec3 iF; varying vec2 vU; varying vec3 vF; varying float vR; void main() { vU = position.xz; vF = iF; vR = iP.w; gl_Position = projectionMatrix * viewMatrix * vec4(iP.xyz + position * iP.w, 1.0); }",fragmentShader:`varying vec2 vU; varying vec3 vF; varying float vR; uniform float uTid, uSynlig; uniform vec3 uFarg; ${fn}
        void main() { ${a?"vec2 e = vec2(vU.x * cos(vF.z) - vU.y * sin(vF.z), vU.x * sin(vF.z) + vU.y * cos(vF.z)); float r = abs(e.x) + abs(e.y)":"float r = length(vU)"}, d = (r - 0.84) * vR * ${(9*r).toFixed(1)}, n = br(vU * vR * 5.0 + 9.0) * 0.6 + br(vU * vR * 13.0) * 0.4, i = (exp(-d * d) + exp(-d * d * 14.0) * 0.8 + smoothstep(0.84, 0.2, r) * 0.0 + smoothstep(0.30, 0.84, r) * step(r, 0.84) * 0.22) * (0.45 + 0.9 * n) * smoothstep(1.0, 0.94, r); gl_FragColor = vec4(uFarg * i * vF.y * uSynlig, 1.0); }`})),2.5)}ny(t,e,i,s,r,a,o=0){let l=this.d[this.i=(this.i+1)%this.n],c=this.c.skalan;l.t=0,l.v=o,l.x=t,l.z=e,l.r0=i*c,l.r1=s*c,l.liv=r,l.a=a}folj(t,e){this.gor(t,this,this.c),this.u.uSynlig.value=e;let i=this.p.array,s=this.f.array,r=this.c.rot.position.y+.035,a=!1;this.d.forEach((o,l)=>{let c=l*4;if(o.t>=1){i[c+3]=0,s[l*3+1]=0;return}a=!0,o.t+=t/o.liv;let u=Gs(1,o.t),f=1-(1-u)**2;i[c]=o.x,i[c+1]=r,i[c+2]=o.z,i[c+3]=(o.r0+(o.r1-o.r0)*f)/.84,s[l*3]=u,s[l*3+1]=o.a*Gs(1,u*12)*(1-u)**1.6,s[l*3+2]=o.v}),this.nat.visible=a&&e>.01,this.p.needsUpdate=this.f.needsUpdate=!0}},da=(n,t,e,i,s)=>{let a=Array.from({length:90},()=>({p:Yt(),t:-99})),o=Yt(),l=0,c=0,u=f=>(f+90)%90;return{steg(f){c+=f,n.plats(t,e,i,s,o),(o.distanceToSquared(a[l].p)>9||a[l].t<0)&&a.forEach((h,d)=>{h.p.copy(o),h.t=c-u(l-d)*.02}),l=u(l+1),a[l].p.copy(o),a[l].t=c},da(f,h){let d=c-f,m=l,v=0;for(;v<88&&a[u(m-1)].t>d;)m=u(m-1),v++;let g=a[m],p=a[u(m-1)];return h.copy(g.p).lerp(p.p,g.t>p.t?$n((g.t-d)/(g.t-p.t)):0)}}},S_=(n,t,e,i,s,{langd:r=.8,antal:a=12,...o})=>{let l=da(n,t,e,i,s);return new pn(n,{antal:a,ordning:4,...o,punkter(c,u){l.steg(u);for(let f=0;f<a;f++)l.da(r*f/(a-1),c[f])}})},po=class{constructor(t,e,i){let s=this.i=t.info.delar.findIndex(o=>o.namn==="spoke"+e),r=t.info.delar[s].geometri,a=new re;this.c=t,this.styrka=i;for(let o of["position","normal","uv"])a.setAttribute(o,r.attributes[o]);a.setAttribute("aDel",new Rt(new Uint8Array(r.attributes.position.count).fill(s),1)),a.setIndex(r.index),a.setDrawRange(r.drawRange.start,r.drawRange.count),this.u={uAlfa:{value:i}},this.v=Yt(),this.nat=qe(new mt(a,new as({transparent:!0,opacity:0})),2.2)}folj(t,e){let i=this.c,s=i.ytan;if(!s){this.nat.visible=!1;return}if(this.av!==s){this.av=s,this.nat.material.dispose();let{SPOKE:r,...a}=s.defines;this.nat.material=new dt({...Ii,side:Gn,defines:a,uniforms:{...s.uniforms,...this.u},vertexShader:s.vertexShader,fragmentShader:s.fragmentShader.replace("void main() {",`uniform float uAlfa;
 void main() {`).replace("gl_FragColor = vec4(ut * uSynlig, 1.0);","float kt = pow(tk, 1.5), sp = clamp(uAlfa * (0.45 + 1.0 * kt), 0.0, 1.0); gl_FragColor = vec4((ut * (0.85 + 0.6 * kt) + vec3(0.60, 0.46, 1.0) * pow(tk, 2.2) * 0.40) * sp, sp * 0.78) * uSynlig;")})}i.mitten("spoke"+(this.i-i.info.delar.findIndex(r=>r.namn==="spoke0")),this.v),this.nat.renderOrder=2.3+$n(this.v.sub(i.rot.position).dot(i.mot)*.05,-.2,.2),this.u.uAlfa.value=this.styrka*(1+.5*(i.puls||0))}},$l=n=>(n.nat.material.vertexShader=n.nat.material.vertexShader.replace("cameraPosition - p)","vec3(0.0, 1.0, 0.0))"),n.nat.renderOrder=2.4,n),E_=n=>{let t=n.nat.material;return t.vertexShader=t.vertexShader.replace("varying vec2 vU;","varying vec2 vU; varying vec3 vV;").replace("gl_Position = ","vV = p + sida * position.y * mix(uBredd.x, uBredd.y, s) * uStor; gl_Position = "),n},rh=Qu+" vec3 metall(vec3 n, vec3 k) { return krom(n, k) * vec3(0.86, 0.96, 1.16) * 0.42; }",ho=(n,t,e,i)=>{let s=n.rot.position,r=n.rot.rotation.y,a=(n.b.x+t)*n.skalan,o=(n.b.z+e)*n.skalan;return i.set(s.x+a*wn(r)+o*En(r),s.y,s.z+o*wn(r)-a*En(r))},eh=class{constructor(t,{antal:e,gor:i,tyngd:s=7.5}){this.c=t,this.gor=i,this.tyngd=s,this.i=0,this.n=e;let r=new tn;r.setAttribute("position",new Rt(new Float32Array(zp),3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=e,this.p=new Ae(new Float32Array(e*4),4).setUsage(ve),r.setAttribute("iP",this.p),this.d=Array.from({length:e},()=>({t:1,liv:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,r:0})),this.u={uSynlig:{value:1}},this.nat=qe(new mt(r,new dt({...Ii,uniforms:this.u,vertexShader:"attribute vec4 iP; varying vec2 vU; void main() { vU = position.xy; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); p.xy += position.xy * iP.w; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vU; uniform float uSynlig; ${fn}
 ${rh}
 void main() { float r = dot(vU, vU); if (r > 1.0) discard; vec3 n = vec3(vU, sqrt(1.0 - r)), c = kromV(n, vec3(0.0, 0.0, 1.0)) * vec3(0.86, 0.96, 1.16) * 0.62 + vec3(0.05, 0.06, 0.09); vec2 h = vU - vec2(-0.32, 0.42); c += vec3(1.25) * exp(-dot(h, h) * 26.0) + vec3(0.30, 0.42, 0.70) * smoothstep(0.55, 1.0, r) * 0.5; float a = smoothstep(1.0, 0.80, sqrt(r)); gl_FragColor = vec4(c * a, a) * uSynlig; }`})),3.4)}ny(t,e,i,s,r,a){let o=this.d[this.i=(this.i+1)%this.n],l=this.c.skalan;o.t=0,o.liv=r,o.x=t.x,o.y=t.y,o.z=t.z,o.vx=e*l,o.vy=i*l,o.vz=s*l,o.r=a*l}folj(t,e){let i=this.p.array,s=this.c,r=s.skalan;this.gor(t,this,s),this.u.uSynlig.value=e,this.d.forEach((a,o)=>{let l=o*4;if(a.t>=1){i[l+3]=0;return}a.t+=t/a.liv,a.vy-=this.tyngd*r*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let c=Gs(1,a.t),u=a.r*Gs(1,c*10)*(1-Np((c-.62)/.38)),f=s.rot.position.y+u*.8;if(a.y<f){a.y=f,a.vy<-.5*r?a.vy*=-.34:a.vy=0;let h=mo(-1.3*t);a.vx*=h,a.vz*=h}i[l]=a.x,i[l+1]=a.y,i[l+2]=a.z,i[l+3]=u}),this.p.needsUpdate=!0}},nh=class{constructor(t,{x:e=0,z:i=0,y:s=.05,halv:r,hojd:a=.15,kraft:o}){this.c=t,this.o={x:e,z:i,y:s,kraft:o};let l=new Ue(2,2,22,22);l.rotateX(-__/2),this.u={uTid:Xe,uSynlig:{value:1},uMitt:{value:Yt()},uStor:{value:new D(1,1,1)},uVrid:{value:0},uK:{value:0}};let c="float yta(vec2 p) { float r = length(p); return (br(p * 1.7 + vec2(uTid * 0.55, -uTid * 0.35)) * 0.62 + br(p * 3.9 - vec2(uTid * 0.50, uTid * 0.75)) * 0.30) * 0.20 + 0.020 * sin(r * 21.0 - uTid * 10.0) * exp(-r * 1.6); }";this.nat=qe(new mt(l,new dt({...Ii,uniforms:this.u,vertexShader:`uniform vec3 uMitt, uStor; uniform float uVrid, uTid; varying vec2 vP; varying vec3 vV; ${fn}
 ${c}
 void main() { vP = position.xz; float r2 = dot(vP, vP), c = cos(uVrid), s = sin(uVrid); vec2 q = vP * uStor.xz; vV = uMitt + vec3(q.x * c + q.y * s, uStor.y * max(1.0 - r2, 0.0) + yta(vP) * 0.35 * uStor.y * smoothstep(1.0, 0.6, r2), q.y * c - q.x * s); gl_Position = projectionMatrix * viewMatrix * vec4(vV, 1.0); }`,fragmentShader:`varying vec2 vP; varying vec3 vV; uniform float uTid, uSynlig, uK, uVrid; ${fn}
 ${rh}
 ${c}
 void main() { float r = length(vP), h = yta(vP), a = smoothstep(1.0, 0.94, r + (br(vP * 2.4 + 30.0) - 0.5) * 0.16) * uK; vec2 g = vec2(yta(vP + vec2(0.04, 0.0)) - h, yta(vP + vec2(0.0, 0.04)) - h) / 0.04 - vP * (0.22 + 0.9 * smoothstep(0.72, 1.0, r)); g = vec2(g.x * cos(uVrid) + g.y * sin(uVrid), g.y * cos(uVrid) - g.x * sin(uVrid)); vec3 c = metall(normalize(vec3(-g.x, 1.0, -g.y)), normalize(cameraPosition - vV)); gl_FragColor = vec4(c * a, a) * uSynlig; }`})),2.45),this.halv=r,this.hojd=a}folj(t,e){let{c:i,o:s,u:r}=this,a=i.skalan;ho(i,s.x,s.z,r.uMitt.value),r.uMitt.value.y=i.rot.position.y+(s.y+(i.hopp||0))*a,r.uVrid.value=i.rot.rotation.y,r.uK.value=s.kraft(i),r.uStor.value.set(this.halv[0]*a,this.hojd*a*r.uK.value,this.halv[1]*a),r.uSynlig.value=e,this.nat.visible=e>.01&&r.uK.value>.01}},ih=class{constructor(t,e,{farg:i="#ffffff",bredd:s=.01,fram:r=.02,kraft:a}){this.c=t,this.par=e,this.kraft=a;let o=e.length,l=new re,c=[],u=[];for(let f=0;f<o;f++){let h=f*4;c.push(0,-1,0,0,1,0,1,-1,0,1,1,0),u.push(h,h+1,h+2,h+1,h+3,h+2)}l.setAttribute("position",new Rt(new Float32Array(c),3)),this.A=new Rt(new Float32Array(o*12),3).setUsage(ve),this.B=new Rt(new Float32Array(o*12),3).setUsage(ve),l.setAttribute("aA",this.A),l.setAttribute("aB",this.B),l.setIndex(u),this.a=Yt(),this.b=Yt(),this.u={uSynlig:{value:1},uK:{value:0},uStor:{value:1},uFarg:{value:new ht(i)}},this.nat=qe(new mt(l,new dt({...In,uniforms:this.u,vertexShader:`attribute vec3 aA, aB; uniform float uStor; varying float vS; void main() { vS = position.y; vec3 p = mix(aA, aB, position.x), k = cameraPosition - p, d = normalize(aB - aA + vec3(1e-5)), n = normalize(cross(d, k)); float w = max(${s.toFixed(4)} * uStor, length(k) * 0.0011) * 5.0; gl_Position = projectionMatrix * viewMatrix * vec4(p + normalize(k) * ${r.toFixed(3)} * uStor + n * position.y * w, 1.0); }`,fragmentShader:"varying float vS; uniform float uSynlig, uK; uniform vec3 uFarg; void main() { float d = vS * vS; gl_FragColor = vec4(uFarg * (exp(-d * 60.0) * 1.0 + exp(-d * 7.0) * 0.20 * smoothstep(1.0, 0.6, d)) * uK * uSynlig, 1.0); }"})),3)}folj(t,e){let{c:i,a:s,b:r}=this,a=this.A.array,o=this.B.array;this.par.forEach(([l,c,u],f)=>{i.plats(l,c[0],c[1],c[2],s),i.plats(l,u[0],u[1],u[2],r);for(let h=0;h<4;h++){let d=(f*4+h)*3;a[d]=s.x,a[d+1]=s.y,a[d+2]=s.z,o[d]=r.x,o[d+1]=r.y,o[d+2]=r.z}}),this.A.needsUpdate=this.B.needsUpdate=!0,this.u.uSynlig.value=e,this.u.uStor.value=i.skalan,this.u.uK.value=this.kraft(i)}},w_=(n,t,e)=>{let i=n.info.delar.find(d=>d.namn===t),s=i.geometri.attributes.position,r=i.geometri.index,a=n.info.skala,o=i.geometri.drawRange,l=[0,0,0],c=[],u=o.start||0,f=r?Gs(r.count,u+(isFinite(o.count)?o.count:1e9)):s.count;for(let d=u;d<f;d++){let m=r?r.getX(d):d,v=[s.getX(m)*a-e[0],s.getY(m)*a-e[1],s.getZ(m)*a-e[2]];c.push(v),l[0]+=v[0],l[1]+=v[1],l[2]+=v[2]}let h=l.map(Math.sign);return[0,1,2].map(d=>{let m=-9,v=c[0];for(let g of c){let p=g[d]*h[d]-.25*Dp(g[(d+1)%3])-.25*Dp(g[(d+2)%3]);p>m&&(m=p,v=g)}return[v[0]+e[0],v[1]+e[1],v[2]+e[2]]})},uo=(n,t,e,i,s,{hojd:r=1,bredd:a=[.2,.12],kraft:o=()=>1,i:l=0,sug:c=.26,antal:u=7})=>{let f=da(n,t,e,i,s),h=new pn(n,{antal:u,bredd:a,ordning:3.2+l*.01,tacker:!0,mer:{uK:{value:0}},punkter(d,m){f.steg(m);let v=n.skalan;for(let g=0;g<u;g++){let p=g/(u-1);if(f.da(c*p,d[g]),g){let x=d[g].x-d[0].x,b=d[g].z-d[0].z,y=b_(x,b),S=.5*r*p*v;y>S&&(d[g].x=d[0].x+x*S/y,d[g].z=d[0].z+b*S/y)}d[g].y+=r*p*v,d[g].x+=.075*En(n.t*5.7-p*4.6+l*2.1)*p*v,d[g].z+=.06*wn(n.t*4.9-p*4.2+l)*p*v}},kod:`uniform float uK; void main() { float s = vU.x, q = vU.y, t = uTid + ${(l*5.7).toFixed(1)}, n = br(vec2(q * 1.5 + 3.0, s * 1.8 - t * 2.1)) * 0.52 + br(vec2(q * 3.8 + 9.0, s * 4.0 - t * 3.7)) * 0.48, w = smoothstep(1.0, 0.10, abs(q + (n - 0.5) * 1.9 * s) / (1.0 - 0.35 * s)), i = w * smoothstep(0.0, 0.12, s) * pow(max(1.0 - s, 0.0), 0.65) * smoothstep(0.34, 0.66, n + 0.42 * (0.72 - s)) * uK; vec3 c = mix(mix(vec3(0.07, 0.20, 1.0), vec3(0.50, 0.16, 1.0), smoothstep(0.02, 0.26, s)), vec3(1.0, 0.33, 0.04), smoothstep(0.18, 0.44, s)); c = mix(c, c + vec3(0.45, 0.36, 0.14), clamp(i * 1.4 - 0.55, 0.0, 1.0)); gl_FragColor = vec4(c * i * 1.45, clamp(i * 0.92, 0.0, 0.94)) * uSynlig; }`});return h.mer=(d,m)=>{m.uK.value+=(o(n)-m.uK.value)*(1-mo(-11*d))},h},sh=class{constructor(t,{mitt:e,halv:i,kod:s,ordning:r=3}){this.c=t,this.mitt=e,this.u={uTid:Xe,uSynlig:{value:1},uO:{value:Yt()},uX:{value:Yt()},uY:{value:Yt()},uA:{value:0},uB:{value:0},uK:{value:1}},this.nat=qe(new mt(new Ue(2,2),new dt({...In,uniforms:this.u,vertexShader:`uniform vec3 uO, uX, uY; varying vec2 vP; void main() { vP = position.xy * ${i.toFixed(3)}; gl_Position = projectionMatrix * viewMatrix * vec4(uO + (uX - uO) * vP.x + (uY - uO) * vP.y, 1.0); }`,fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig, uA, uB, uK; ${fn}
${s}`})),r)}folj(t,e){let{c:i,u:s,mitt:r}=this;i.plats(r[0],r[1],r[2],r[3],s.uO.value),i.plats(r[0],r[1]+1,r[2],r[3],s.uX.value),i.plats(r[0],r[1],r[2]+1,r[3],s.uY.value),s.uSynlig.value=e,this.mer?.(t,s,i)}},T_=n=>{let t=n.u;return t.uMitt={value:Yt()},n.nat.material.vertexShader=n.nat.material.vertexShader.replace("void main()","uniform vec3 uMitt; void main()").replace("normalize(cross(b - a + vec3(1e-4, 0.0, 0.0), cameraPosition - p))","normalize(vec3(p.x - uMitt.x, 0.0, p.z - uMitt.z) * 0.62 / max(length(p.xz - uMitt.xz), 1e-3) + vec3(0.0, 1.0, 0.0))").replace("varying vec2 vU;","varying vec2 vU; varying float vK;").replace("; gl_Position","; vK = smoothstep(0.02, 0.50, abs(dot(normalize(cross(b - a + vec3(1e-4, 0.0, 0.0), sida)), normalize(cameraPosition - p)))); gl_Position"),Bp(n,()=>n.c.plats(null,0,1,0,t.uMitt.value))},A_=(n,{a:t,y:e,upp:i,ut:s,fart:r,bredd:a,i:o})=>T_(new pn(n,{antal:8,bredd:a,ordning:3.1+o*.01,tacker:!0,mer:{uFas:{value:0}},punkter(l,c){let u=n.minne,f=1+.35*(u.storm||0);this.f=(this.f??t)+c*r*(.42+.8*(n.g||0)+1.2*(u.storm||0)),u.storm=(u.storm||0)*mo(-5*c),l.forEach((h,d)=>{let m=d/7,v=e+i*m+.06*En(n.t*1.3+o*2+m*3),g=(.2+.5*v)*(1+s)*f,p=this.f+m*4.4;n.plats(null,(u.X?.(v)||0)+g*En(p),v-g*wn(p)*(u.lx||0),(u.Z?.(v)||0)+g*wn(p),h)})},kod:`varying float vK; void main() { float s = vU.x, q = vU.y, w = q + 0.10 * sin(s * 9.0 + ${(o*1.7).toFixed(1)}), n = br(vec2(w * 2.2 + ${(o*7).toFixed(1)}, s * 3.4 - uTid * 1.2)), st = br(vec2(w * 6.0 + 5.0, s * 2.1 - uTid * 2.2)), fin = br(vec2(w * 12.0 + 11.0, s * 3.4 - uTid * 3.6)), k = smoothstep(1.0, 0.25, abs(q + (n - 0.5) * 0.8)) * smoothstep(0.0, 0.32, s) * smoothstep(1.0, 0.40, s) * vK, d = smoothstep(0.38, 0.80, n) * 0.42, l = smoothstep(0.56, 0.82, st) * smoothstep(0.25, 0.60, n + 0.12) * 0.8 + smoothstep(0.60, 0.84, fin) * 0.7; vec3 c = vec3(0.42, 0.25, 0.10) * d + vec3(0.98, 0.70, 0.36) * l * 0.80; float a = clamp(d + l * 0.75, 0.0, 0.92) * k; gl_FragColor = vec4(c * k, a) * uSynlig; }`})),Op={bloodstone:n=>{let t=new fo(n,{antal:3,farg:"#ff1a1a",gor(i,s){let r=n.minne;if(r.slagit!==s.sag){s.sag=r.slagit;let a=n.rot.position,o=n.b;s.ny(a.x+(o.x*wn(n.rot.rotation.y)+o.z*En(n.rot.rotation.y))*n.skalan,a.z+(o.z*wn(n.rot.rotation.y)-o.x*En(n.rot.rotation.y))*n.skalan,.25,1.35+.35*n.g,.55,.16+.26*n.g)}}}),e=new dn(n,{mitt:["huvud",0,1.5,0],halv:[.78,.78],fram:.34,ordning:3,kod:"void main() { float r = length(vP), n = br(vP * 5.0 + vec2(0.0, -uTid * 0.8)); gl_FragColor = vec4((vec3(1.0, 0.05, 0.03) * exp(-r * r * 6.5) * (0.65 + 0.5 * n) + vec3(1.0, 0.20, 0.10) * exp(-r * r * 26.0) * 0.35) * smoothstep(0.78, 0.45, r) * uA * uSynlig, 1.0); }"});return e.mer=(i,s)=>{s.uA.value=.3+.75*(n.minne.glod||0)},[M_(t,n,i=>.62+1.15*(i.minne.glod||0)),e,new me(n,{slag:"glod",antal:14,farg:["#ff2a22","#ff5a40","#c80a10"],ur:[["huvud",0,1.5,.3],["huvud",-.3,1.9,.1],["huvud",.35,1.2,.1]],sprid:.35,var:.1,liv:.9,upp:.25,fart:.55,stor:.019,ljus:2.2,nar:i=>.15+3.2*(i.minne.glod||0)})]},platinum:n=>[S_(n,"svans3",.5,1.98,.08,{langd:.95,bredd:[.1,.03],kod:"void main() { float q = vU.y, s = vU.x; float i = (exp(-q * q * 26.0) * 1.5 + exp(-q * q * 4.0) * 0.28) * pow(1.0 - s, 1.4) * smoothstep(0.0, 0.03, s) * clamp(uFart + uPuls * 1.4, 0.0, 1.4); gl_FragColor = vec4(mix(vec3(0.95, 0.98, 1.0), vec3(0.42, 0.60, 1.0), s) * i * uSynlig, 1.0); }"}),new me(n,{slag:"dropp",antal:5,farg:["#ffffff","#cfe0ff"],ur:[["svans3",.5,1.98,.08]],sprid:.01,var:1.2,liv:.95,upp:0,fart:.02,tyngd:2.6,stor:.036,ljus:1.7,gang:1.5}),ke(n,["#ffffff","#dfe9ff"],{var:.3,antal:6,stor:.22,ljus:2})],aquamarine:n=>{let t="uniform float uFall, uIs; void main() { float s = vU.x, q = vU.y, y = s * 5.0 - uFall * 2.6; float n = br(vec2(q * 6.0 + 3.0, y * 0.9)) * 0.55 + br(vec2(q * 15.0 + 9.0, y * 1.7)) * 0.45, st = smoothstep(0.52, 0.86, n), k = smoothstep(1.0, 0.45, abs(q)) * smoothstep(0.0, 0.07, s) * smoothstep(1.0, 0.86, s); gl_FragColor = vec4((vec3(0.10, 0.62, 0.92) * st * 0.75 + vec3(0.75, 0.96, 1.0) * st * st * (0.45 + 0.75 * uIs)) * k * (0.30 + 0.85 * uIs) * uSynlig * (1.0 + uPuls), 1.0); }",e=(i,s)=>{let r=new pn(n,{antal:i.length,bredd:s,ordning:3,punkter:vr(...i.map(a=>[null,...a])),kod:t,mer:{uFall:{value:0},uIs:{value:0}}});return r.mer=(a,o)=>{o.uFall.value=n.minne.fallit||0,o.uIs.value+=((n.minne.faller||0)-o.uIs.value)*(1-mo(-10*a))},r};return[e([[-.42,2.52,.3],[-.48,2.05,.6],[-.58,1.35,.68],[-.72,.7,.76],[-.8,.06,.92]],[.24,.36]),e([[.42,2.52,.3],[.48,2.05,.58],[.58,1.4,.66],[.7,.7,.76],[.82,.06,.92]],[.24,.36]),e([[0,1.22,.62],[0,.75,.74],[0,.35,.86],[.02,.05,1]],[.26,.36]),new me(n,{slag:"dropp",antal:30,farg:["#c8f6ff","#6fdcff","#ffffff"],ur:[["stank0",-.8,.22,.6],["stank2",.8,.22,.65],["stank0",-.2,.18,.75],["stank2",.35,.18,.78]],sprid:.16,var:.05,liv:.8,upp:1.5,fart:.75,tyngd:4.6,stor:.021,ljus:1.6,gang:0,nar:i=>(i.minne.stank||0)*1.6+.02}),ke(n,["#e8ffff","#8fe8ff"],{var:.3,stor:.17})]},geyser:n=>{let t=[["kupol0",-.85,2.34,.02],["kupol1",.12,2.68,-.1],["kupol2",.88,2.14,.1]],e=Yt(),i=0,s=0,r=0;return[new fa(n,{antal:108,farg:"#e9eff7",mork:"#8d9bb0",tack:.62,drag:2,lyft:.8,ordning:4.1,gor(a,o){let l=Lp(n.g||0,n.minne.far||0),c=n.framat,u=.42*n.fart/n.skalan;for(s-=a*(.42+.58*l+.5*(n.puls||0));s<=0;){s+=.01;let f=r++%3,h=n.minne.puff?.[f]||0,d=.55+.75*h;l<.12&&Math.random()>.55+.45*h||(n.plats(...t[f],e),o.ny(e,jt(-.16,.16)+c.x*u,jt(.6,1.35)*d,jt(-.16,.16)+c.z*u,jt(.42,.8)*(1.75-.75*l),.085,jt(.24,.44),jt(.45,.8)))}}}),new fa(n,{antal:64,farg:"#dfe8f4",mork:"#6d7c92",tack:.85,drag:2.6,lyft:.45,gor(a,o){let l=n.minne;if(l.skjut>.02)for(i-=a;i<=0;){i+=.009;let c=Math.random()*6.283,u=En(c),f=wn(c),h=jt(.9,2.3);n.plats(null,u*.7,0,f*.5,e),e.y=n.rot.position.y+jt(.05,.3)*n.skalan,o.ny(e,u*h,jt(0,.4),f*h,jt(.6,1),.26,jt(.55,.9),.95*l.skjut)}}})]},rainbowrock:n=>{let t=da(n,null,0,0,0);return[$l(new pn(n,{antal:9,bredd:[1.62,1.5],punkter(e,i){t.steg(i);let s=n.rot.position.y+.045;e.forEach((r,a)=>{t.da(.62*a/8,r),r.y=s})},kod:`const vec3 F[10] = vec3[10](vec3(1.0, 0.30, 0.16), vec3(1.0, 0.66, 0.14), vec3(1.0, 0.22, 0.12), vec3(1.0, 0.86, 0.62), vec3(0.16, 0.86, 0.50), vec3(0.66, 0.26, 0.95), vec3(1.0, 0.70, 0.16), vec3(1.0, 0.26, 0.12), vec3(0.16, 0.88, 0.56), vec3(0.62, 0.30, 1.0));
      void main() { float s = vU.x, x = clamp(vU.y * 5.0 + 5.0, 0.0, 9.999), f = fract(x), n = br(vec2(vU.y * 26.0 + 9.0, s * 2.2)) * 0.6 + br(vec2(vU.y * 60.0, s * 4.0 + 5.0)) * 0.4; int i = int(x); float d = float(i) * 0.61803, lg = 0.70 + 0.30 * sin(float(i) * 2.4), k = smoothstep(0.0, 0.18, f) * smoothstep(1.0, 0.82, f) * smoothstep(lg, lg * 0.25, s) * smoothstep(0.02, 0.22, s) * (0.35 + 0.9 * n); gl_FragColor = vec4(F[i] * k * 0.62 * clamp(uFart, 0.0, 1.0) * uSynlig, 1.0); }`})),new me(n,{slag:"glod",antal:12,farg:["#ff6a3a","#ffc04a","#4ae08a","#b76aff","#fff0d0"],ur:[["rand1",-.6,.15,.95],["rand3",-.1,.2,.95],["huvud",.9,.2,.95],["rand7",1.3,.3,.8]],sprid:.25,var:.3,liv:.9,upp:.45,fart:.35,tyngd:.6,stor:.018,ljus:1.8,gang:4})]},tanzanite:n=>[ke(n,["#8f9bff","#d08bff","#ff7aa8","#ffffff"],{var:.17,antal:8,stor:.2,ljus:2})],phantom:n=>[new po(n,2,.42),new po(n,1,.55),new po(n,0,.7),ke(n,["#f2eaff","#cdb4ff"],{var:.4,stor:.17})],quicksilver:n=>{let t=Yt(),e=da(n,null,0,0,0),i=(l,c)=>ho(n,l,c,t),s=n.framat,r=(l,c,u,f,h,d,m)=>{for(let v=0;v<c;v++){let g=Math.random()*6.283,p=jt(.15,.75),x=jt(.4,1)*f;i(p*En(g),p*wn(g)),t.y+=jt(...u)*n.skalan,l.ny(t,En(g)*x+s.x*d*n.fart/n.skalan,jt(.3,1)*h,wn(g)*x+s.z*d*n.fart/n.skalan,jt(.7,1.15)*m,jt(.028,.085))}},a=new eh(n,{antal:80,gor(l,c){let u=n.minne;for(c.r??(c.r=[u.ras,u.plask,u.upp]),u.ras!==c.r[0]&&(c.r[0]=u.ras,r(c,18,[.9,2.1],1.1,.8,.95,1)),u.plask!==c.r[1]&&(c.r[1]=u.plask,r(c,20,[.05,.25],1.9,2.3,.95,.95)),u.upp!==c.r[2]&&(c.r[2]=u.upp,r(c,24,[.05,.3],1.35,4.3,1,1)),c.tid=(c.tid||0)-l*(u.nere||0)*(n.g||0);c.tid<0;){c.tid+=.028;let f=Math.random()*6.283;i(1*En(f),.75*wn(f)),t.y+=.05*n.skalan,c.ny(t,En(f)*.5+s.x*.72*n.fart/n.skalan,jt(.2,1.5),wn(f)*.5+s.z*.72*n.fart/n.skalan,jt(.5,.9),jt(.025,.065))}}}),o=new fo(n,{antal:4,farg:"#8fb6ff",smal:1.3,gor(l,c){let u=n.minne;c.r??(c.r=[u.plask,u.upp]),u.plask!==c.r[0]&&(c.r[0]=u.plask,i(0,.1),c.ny(t.x,t.z,.9,2.1,.6,.42)),u.upp!==c.r[1]&&(c.r[1]=u.upp,i(0,.1),c.ny(t.x,t.z,1.5,.6,.35,.35))}});return[new nh(n,{x:.07,z:.02,y:.06,halv:[1.22,.86],hojd:.2,kraft:l=>Np((l.minne.nere||0)*2.2)}),E_($l(new pn(n,{antal:9,bredd:[1.05,.85],tacker:!0,punkter(l,c){e.steg(c);let u=n.rot.position.y+.03;l.forEach((f,h)=>{e.da(.8*h/8,f),f.y=u})},kod:`varying vec3 vV; ${rh}
 float yta(vec2 p) { return br(p * 1.9 + 7.0) * 0.55 + br(p * 4.3 + 3.0) * 0.45; }
 void main() { float s = vU.x, q = vU.y; vec2 p = vV.xz; float h = yta(p), gr = 0.44 + 0.34 * s + 0.26 * q * q * q * q + 0.30 * smoothstep(0.10, 0.0, s) + 0.5 * (1.0 - clamp(uFart * 1.2, 0.0, 1.0)), a = smoothstep(gr, gr + 0.035, h) * smoothstep(1.0, 0.92, s) * smoothstep(1.0, 0.9, abs(q)); if (a < 0.004) discard; vec2 g = vec2(yta(p + vec2(0.03, 0.0)) - h, yta(p + vec2(0.0, 0.03)) - h) / 0.03; float kant = 1.0 - smoothstep(gr, gr + 0.20, h), lut = 0.16 + 0.85 * kant * kant; vec3 c = metall(normalize(vec3(-g.x * lut, 1.0, -g.y * lut)), normalize(cameraPosition - vV)); gl_FragColor = vec4(c * a, a) * uSynlig; }`}))),o,a,ke(n,["#ffffff","#cfe2ff"],{var:.22,antal:7,stor:.22,ljus:2})]},blackdiamond:n=>{let t=[0,1.42,0],e=[];for(let s=0;s<8;s++){let r=w_(n,"sida"+s,t);for(let a=0;a<3;a++)e.push(["sida"+s,r[a],r[(a+1)%3]])}let i=Yt();return[new ih(n,e,{farg:"#f4f7ff",bredd:.011,kraft:s=>.42+.95*(s.minne.lys||0)+.5*(s.puls||0)}),new fo(n,{antal:4,farg:"#eef3ff",smal:2,romb:!0,gor(s,r){let a=n.minne;a.vikt!==r.r&&(r.r=a.vikt,a.vikt&&(ho(n,0,0,i),r.ny(i.x,i.z,1.02,1.16,.75,.55,n.rot.rotation.y)))}}),ke(n,["#ffffff"],{var:.34,stor:.2,ljus:2})]},earthcore:n=>{let t=new sh(n,{mitt:[null,0,1.34,.06],halv:1.24,kod:"void main() { float r = length(vP), a = atan(vP.y, vP.x); vec2 e = vec2(cos(a - uA + r * 2.4), sin(a - uA + r * 2.4)), f = vec2(cos(a - uB - r * 2.8), sin(a - uB - r * 2.8)); float n = br3(vec3(e * 2.2 + 9.0, r * 2.2 - uTid * 0.25)), k = br3(vec3(f * 3.2 + 4.0, r * 2.6 + uTid * 0.3)), in_ = smoothstep(0.40, 0.50, r) * smoothstep(0.74, 0.62, r), ut_ = smoothstep(0.66, 0.78, r) * smoothstep(1.14, 0.94, r), i = in_ * smoothstep(0.46, 0.78, k) * 1.15 + ut_ * smoothstep(0.50, 0.80, n) * 0.85 + exp(-pow((r - 0.42) * 9.0, 2.0)) * 0.30; gl_FragColor = vec4(mix(vec3(1.0, 0.24, 0.02), vec3(1.0, 0.74, 0.30), clamp(i * 0.8, 0.0, 1.0)) * i * uK * uSynlig, 1.0); }"});t.mer=(a,o)=>{let l=n.minne;o.uA.value=(l.v1||0)*1.25,o.uB.value=(l.v2||0)*1.2,o.uK.value=.42+.55*(l.lys||0)};let e=Yt(),i=Yt(),s=0,r=(a,o)=>{a.mitten("platta"+(a.minne.oppen??0),o),a.plats(null,0,1.34,.1,i),o.lerp(i,jt(.25,.5))};return[t,new me(n,{slag:"glod",antal:40,farg:["#ffb347","#ff7a1c","#ffe0a0","#ff4a10"],ur:[[null,0,1.34,.1]],fran:(a,o)=>r(a,o),var:.075,liv:1.1,upp:.55,fart:.75,tyngd:.4,stor:.021,ljus:2.5,gang:2.2,nar:a=>.35+.9*(a.minne.opp||0)*(a.g||0)+3*(a.puls||0)}),new fa(n,{antal:44,farg:"#ffb04a",mork:"#ff3a06",lag:In,tack:0,drag:2.2,lyft:.9,ordning:3.5,kod:"tat *= 0.55; f = mix(vec3(1.0, 0.62, 0.22), vec3(0.62, 0.10, 0.01), clamp(a * 1.5 + 0.25 - n * 0.5, 0.0, 1.0));",gor(a,o){let l=(n.minne.opp||0)*(n.g||0)+1.2*(n.puls||0);if(!(l<.15))for(s-=a;s<=0;){s+=.022,r(n,e),i.subVectors(e,i).normalize();let c=jt(.6,1.5);o.ny(e,i.x*c,i.y*c,i.z*c,jt(.35,.65),.1,jt(.22,.4),.7*Gs(1,l))}}})]},sandstorm:n=>{let t=Yt(),e={t:0},i=da(n,null,0,0,0),s=Yt(),r=60,a=Array.from({length:r},Yt),o=0,l=0,c=!0;return[$l(new pn(n,{antal:12,bredd:[.34,.2],tacker:!0,ordning:2.4,punkter(u,f){for(ho(n,n.minne.fotx||0,n.minne.fotz||0,s),s.y=n.rot.position.y+.03,(c||s.distanceToSquared(a[o])>9)&&(a.forEach(h=>h.copy(s)),c=!1),e.t+=f;e.t>.016;)e.t-=.016,o=(o+1)%r,a[o].copy(s);u.forEach((h,d)=>h.copy(a[(o-Math.round(d*4.6)+r*2)%r]))},kod:"void main() { float s = vU.x, q = vU.y, n = br(vec2(q * 5.0 + 3.0, s * 9.0)) * 0.6 + br(vec2(q * 15.0, s * 26.0 + 7.0)) * 0.4, k = smoothstep(1.0, 0.55, abs(q) + (n - 0.5) * 0.7) * smoothstep(1.0, 0.25, s) * smoothstep(0.0, 0.06, s) * clamp(uFart, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.30, 0.18, 0.08), vec3(0.95, 0.72, 0.42), smoothstep(0.25, 0.75, n) * (0.45 + 0.55 * abs(q))) * k * 0.9, k * 0.85) * uSynlig; }"})),...[[.2,.1,.6,.25,8.4,.15],[3.3,.55,.7,.2,6.6,.2],[1.7,1.02,.75,.12,5.2,.17],[4.9,1.6,.7,.1,4.2,.22],[2.9,2.05,.6,.08,3.5,.2]].map(([u,f,h,d,m,v],g)=>A_(n,{a:u,y:f,upp:h,ut:d,fart:m,bredd:[v*1.25,v*.8],i:g})),new fa(n,{antal:100,farg:"#d9a866",mork:"#6e4a28",tack:.95,drag:2,lyft:.35,gor(u,f){let h=n.g||0,d=n.minne.storm||0;for(l-=u*(.45+1*h+1.6*d);l<=0;){if(l+=.02,Math.random()<.55){let x=jt(.25,2.35),b=Math.random()*6.283,y=(.24+.5*x)*(1+.35*d),S=b+n.rot.rotation.y,E=jt(1.6,2.6)*(.55+.6*h+d);n.plats(null,(n.minne.X?.(x)||0)+y*En(b),x,(n.minne.Z?.(x)||0)+y*wn(b),t),f.ny(t,wn(S)*E+.75*n.framat.x*n.fart/n.skalan,jt(0,.5),-En(S)*E+.75*n.framat.z*n.fart/n.skalan,jt(.5,.95),.14,jt(.32,.56),jt(.35,.7));continue}let m=Math.random()*6.283,v=jt(.1,.42),g=jt(.9,2.2)*(.5+.6*h+d);ho(n,(n.minne.fotx||0)+v*En(m),(n.minne.fotz||0)+v*wn(m),t),t.y+=jt(.03,.22)*n.skalan;let p=m+n.rot.rotation.y;f.ny(t,wn(p)*g+.35*En(p)*g,jt(.1,.7),-En(p)*g+.35*wn(p)*g,jt(.55,1),.13,jt(.34,.62),jt(.45,.8))}}})]},fireice:n=>{let t=da(n,null,0,0,0),e=s=>.85+.55*(s.minne.flamma||0)+.5*(s.puls||0),i=Yt();return[$l(new pn(n,{antal:10,bredd:[.8,.42],tacker:!0,punkter(s,r){t.steg(r);let a=n.rot.position.y+.025;s.forEach((o,l)=>{t.da(.8*l/9,o),o.y=a})},kod:"void main() { float s = vU.x, q = vU.y, n = br(vec2(q * 2.2 + 5.0, s * 3.4 - uTid * 0.25)), m = br(vec2(q * 4.6 + n * 1.6, s * 5.2 + uTid * 0.35)), h = br(vec2(q * 7.5 - n * 2.0 + 20.0, s * 8.0 - uTid * 0.3)), a = smoothstep(1.0, 0.60, abs(q) + (n - 0.5) * 0.5 + 0.40 * s) * smoothstep(1.0, 0.20, s) * smoothstep(0.0, 0.12, s) * clamp(uFart, 0.0, 1.0), l = pow(1.0 - abs(2.0 * m - 1.0), 7.0) * 0.8 + pow(1.0 - abs(2.0 * h - 1.0), 9.0) * 0.6, o = smoothstep(0.55, 0.0, abs(q + (n - 0.5) * 0.4)) * smoothstep(0.8, 0.1, s); gl_FragColor = vec4((vec3(0.03, 0.09, 0.24) + vec3(0.34, 0.60, 1.0) * l * 0.80 + vec3(1.0, 0.36, 0.08) * o * (0.10 + 0.50 * l)) * a, a * 0.58) * uSynlig; }"})),uo(n,null,.13,.1,.04,{i:0,hojd:1.25,bredd:[.36,.3],kraft:e,sug:.17}),uo(n,null,.16,.72,-.05,{i:1,hojd:1.45,bredd:[.34,.28],kraft:e,sug:.17}),uo(n,"huvud",-.42,2.34,0,{i:2,hojd:.85,bredd:[.4,.3],kraft:s=>.85*e(s),sug:.14}),uo(n,"topH",.7,1.98,0,{i:3,hojd:.78,bredd:[.36,.28],kraft:s=>.85*e(s),sug:.14}),uo(n,"basV",-1.22,.55,.22,{i:4,hojd:.95,bredd:[.26,.22],kraft:s=>.8*e(s),sug:.15}),new me(n,{slag:"glod",antal:26,farg:["#ff9a3a","#ffd08a","#7aa8ff","#b06aff"],ur:[[null,.14,1.5,0],[null,.14,.8,.1],["huvud",-.45,2.6,0],["topH",.72,2.2,0]],sprid:.16,var:.09,liv:1.1,upp:1.1,fart:.35,stor:.018,ljus:2.3,gang:1.6,nar:s=>.7+2.4*(s.minne.flamma||0)})]}};var oh=n=>(n=$n(n),n*n*(3-2*n)),lh=Math.PI*2,ps=(n,t)=>new Ae(new Float32Array(n*t),t).setUsage(ve),Hp=n=>({value:new Float32Array(n)});function Xi(n,t,{vert:e,frag:i,u:s={},tacker:r=!1,ordning:a=3,gor:o=null}){let l={uTid:Xe,uKW:{value:new Ct},uStor:{value:1},uSynlig:{value:1},uPuls:{value:0},...s};return{nat:qe(new mt(t,new dt({...r?Ii:In,uniforms:l,vertexShader:`uniform mat4 uKW; uniform float uTid, uStor; ${e}`,fragmentShader:`uniform float uTid, uSynlig, uPuls; ${fn}
${i}`})),a),u:l,folj(u,f){l.uKW.value.copy(n.KW),l.uStor.value=n.skalan,l.uSynlig.value=f,l.uPuls.value=n.puls||0,o?.(u,l,n)}}}function xr(n,{frag:t,u:e={},insida:i=!1,fast:s=!1,extra:r="",form:a=null,ordning:o=i?1.9:s?2.4:2.5,gor:l=null}){if(!n.maskrot)return null;let c=n.maskmat.uniforms.uDel,u={uTid:Xe,uDel:c,uSkala:{value:n.info.skala},uSynlig:{value:1},uPuls:{value:0},...e},f=new dt({...i?{side:a?Se:nn}:{...s?{}:In,side:Gn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4},uniforms:u,vertexShader:`attribute float aDel; uniform mat4 uDel[${c.value.length}]; uniform float uSkala; varying vec3 vO, vN, vV; void main() { mat4 m = uDel[int(aDel + 0.5)]; vec4 w = m * vec4(position, 1.0); vO = position * uSkala; vN = mat3(m) * normal; vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vO, vN, vV; uniform float uTid, uSynlig, uPuls; ${Object.keys(e).map(m=>`uniform ${e[m].value?.isVector3?"vec3":e[m].value?.isMatrix3?"mat3":"float"} ${m};`).join(" ")} ${fn}
 ${r}
 void main() { vec3 N = normalize(vN), E = normalize(cameraPosition - vV); ${t} }`}),h=qe(new mt(a||n.maskrot.children[0].geometry,f),o),d=new sn;return d.matrixAutoUpdate=d.matrixWorldAutoUpdate=!1,d.add(h),d.geometry={dispose(){a?.dispose()}},d.material=f,{nat:d,u,folj(m,v){u.uSynlig.value=v,u.uPuls.value=n.puls||0,h.matrixWorld.elements[10]=n.bakvand?-1:1,l?.(m,u,n)}}}function Gp(n,t=/^korn/,e=36,i=.13){let s=n.maskrot?.children[0].geometry;if(!s||s.userData.stadad)return;s.userData.stadad=!0;let r=s.attributes.position,a=s.attributes.aDel,o=s.index.array,l=n.info.skala,c=new Map,u=new Int32Array(r.count),f=[];for(let p=0;p<r.count;p++){let x=[r.getX(p)*l,r.getY(p)*l,r.getZ(p)*l],b=x.map(y=>Math.round(y*2e3)).join()+","+a.getX(p);c.has(b)||(c.set(b,f.length),f.push(x)),u[p]=c.get(b)}let h=Int32Array.from(f,(p,x)=>x),d=p=>{for(;h[p]!==p;)p=h[p]=h[h[p]];return p};for(let p=0;p<o.length;p+=3)for(let x of[1,2])h[d(u[o[p+x]])]=d(u[o[p]]);let m=new Map;for(let p=0;p<o.length;p+=3){let x=d(u[o[p]]);m.set(x,(m.get(x)||0)+1)}let v=f.filter((p,x)=>m.get(d(x))>=e),g=new Map;s.userData.stor=Uint8Array.from(u,p=>m.get(d(p))>=100?1:0),f.forEach((p,x)=>{let b=d(x);if(!m.has(b)||m.get(b)>=e)return;let y=9;for(let S of v)y=Math.min(y,Math.hypot(p[0]-S[0],p[1]-S[1],p[2]-S[2]));g.set(b,Math.max(g.get(b)||0,y))});for(let p=0;p<o.length;p+=3)(g.get(d(u[o[p]]))||0)>i&&!t.test(n.info.delar[Math.round(a.getX(o[p]))].namn)&&(o[p+1]=o[p+2]=o[p]);s.index.needsUpdate=!0}function uh(n,t=()=>!0){let e=n.maskrot?.children[0].geometry;if(!e||e.userData.taggar)return;e.userData.taggar=!0;let i=e.attributes.position,s=e.attributes.aDel,r=e.index.array,a=n.info.skala,o=new Map,l=new Int32Array(i.count),c=[],u=[],f=[];for(let d=0;d<i.count;d++){let m=[i.getX(d)*a,i.getY(d)*a,i.getZ(d)*a],v=m.map(g=>Math.round(g*1200)).join()+","+s.getX(d);o.has(v)||(o.set(v,c.length),c.push(m),u.push(new Set),f.push([])),l[d]=o.get(v),f[l[d]].push(d)}for(let d=0;d<r.length;d+=3)if(t(n.info.delar[Math.round(s.getX(r[d]))].namn))for(let m=0;m<3;m++){let v=l[r[d+m]],g=l[r[d+(m+1)%3]];v!==g&&(u[v].add(g),u[g].add(v))}let h=0;for(let d=0;d<3;d++)c.forEach((m,v)=>{let g=[...u[v]];if(!g.length)return;let p=[0,0,0],x=[0,0,0],b=9;for(let y of g){let S=[0,1,2].map(w=>c[y][w]-m[w]),E=Math.hypot(...S)||1e-6;b=Math.min(b,E);for(let w=0;w<3;w++)p[w]+=c[y][w]/g.length,x[w]+=S[w]/E/g.length}if(b>.075&&Math.hypot(...x)>.9){c[v]=p,h++;for(let y of f[v])i.setXYZ(y,p[0]/a,p[1]/a,p[2]/a)}});for(let d=0;d<r.length;d+=3){if(!t(n.info.delar[Math.round(s.getX(r[d]))].namn))continue;let m=[c[l[r[d]]],c[l[r[d+1]]],c[l[r[d+2]]]],v=[0,1,2].map(b=>Math.hypot(...[0,1,2].map(y=>m[b][y]-m[(b+1)%3][y]))),g=Math.max(...v),p=(v[0]+v[1]+v[2])/2,x=Math.sqrt(Math.max(0,p*(p-v[0])*(p-v[1])*(p-v[2])));g>.14&&2*x/g<.032&&(r[d+1]=r[d+2]=r[d],h++)}e.index.needsUpdate=!0,i.needsUpdate=!0,e.userData.taggar=h+1}function Zl(n,t){if(!n.maskrot)return null;let e=n.maskrot.children[0].geometry,i=e.attributes.aDel,s=e.index.array,r=[];for(let o=0;o<s.length;o+=3)t(n.info.delar[Math.round(i.getX(s[o]))].namn)&&r.push(s[o],s[o+1],s[o+2]);let a=new re;for(let o of["position","normal","aDel"])a.setAttribute(o,e.attributes[o]);return a.setIndex(r),a}function Wp(n,t){if(!n.maskrot)return null;let e=n.maskrot.children[0].geometry,i=e.attributes.position,s=e.attributes.aDel,r=e.index.array,a=n.info.skala,o=new Map,l=new Int32Array(i.count),c=[],u=[],f=new Map,h=[],d=[],m=[],v=[];for(let y=0;y<i.count;y++){let S=[i.getX(y)*a,i.getY(y)*a,i.getZ(y)*a],E=Math.round(s.getX(y)),w=S.map(A=>Math.round(A*1200)).join()+","+E;o.has(w)||(o.set(w,c.length),c.push(S),u.push(E)),l[y]=o.get(w)}let g=c.length,p=new Set;for(let y=0;y<r.length;y+=3){let S=[l[r[y]],l[r[y+1]],l[r[y+2]]];if(!(S[0]===S[1]||S[1]===S[2]||S[2]===S[0]||!t(n.info.delar[u[S[0]]].namn)))for(let E=0;E<3;E++)p.add(S[E]*g+S[(E+1)%3])}for(let y of p){let S=Math.floor(y/g),E=y%g;p.has(E*g+S)||(f.get(S)||f.set(S,[]).get(S)).push(E)}let x=y=>{if(y.length<3)return;let S=[0,1,2].map(M=>y.reduce((T,C)=>T+c[C][M],0)/y.length),E=[0,0,0];y.forEach((M,T)=>{let C=c[M],P=c[y[(T+1)%y.length]];for(let R=0;R<3;R++)E[R]-=(C[(R+1)%3]-P[(R+1)%3])*(C[(R+2)%3]+P[(R+2)%3])});let w=Math.hypot(...E);if(w<1e-5)return;let A=h.length/3;for(let M of[S,...y.map(T=>c[T])])h.push(...M.map(T=>T/a)),d.push(...E.map(T=>T/w)),m.push(u[y[0]]);y.forEach((M,T)=>v.push(A,A+1+(T+1)%y.length,A+1+T))};for(let[y,S]of f)for(;S.length;){let E=[y],w=S.pop(),A=new Map([[y,0]]);for(;;){let M=A.get(w);if(M!==void 0){x(E.slice(M));for(let C of E.slice(M+1))A.delete(C);E=E.slice(0,M+1)}else A.set(w,E.length),E.push(w);let T=f.get(w);if(!T?.length){E.length>2&&x(E);break}w=T.pop()}}let b=new re;return b.setAttribute("position",new Rt(new Float32Array(h),3)),b.setAttribute("normal",new Rt(new Float32Array(d),3)),b.setAttribute("aDel",new Rt(new Float32Array(m),1)),b.setIndex(v),b}function R_(n,t=96,e=1){let i=[],s=[];for(let a=0;a<n;a++)for(let o=0;o<=t;o++)for(let l=0;l<=e;l++){let c=i.length/3;i.push(o/t*lh,l/e,a),o<t&&l<e&&s.push(c,c+1,c+e+1,c+1,c+e+2,c+e+1)}let r=new re;return r.setAttribute("position",new Rt(new Float32Array(i),3)),r.setIndex(s),r}function k_(n){let t=[],e=[];for(let s=0;s<=n;s++)for(let r=0;r<=n;r++)if(t.push(r/n*2-1,s/n*2-1,0),r<n&&s<n){let a=s*(n+1)+r;e.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}let i=new re;return i.setAttribute("position",new Rt(new Float32Array(t),3)),i.setIndex(e),i}function Jl(n){let t=[],e=[];for(let s=0;s<n;s++){t.push(-1,-1,s,1,-1,s,1,1,s,-1,1,s);let r=s*4;e.push(r,r+1,r+2,r,r+2,r+3)}let i=new re;return i.setAttribute("position",new Rt(new Float32Array(t),3)),i.setIndex(e),i}var ma=(n,t,e)=>{let i=new tn;return i.setAttribute("position",new Rt(new Float32Array(t),3)),i.setIndex(e),i.instanceCount=n,i},hh=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],ga=[0,1,2,0,2,3],ch=class{constructor(t,e,{farg:i=[.2,.34,1],ordning:s=3,kraft:r=null}={}){this.c=t,this.par=e,this.kraft=r;let a=e.length,o=ma(a,[0,-1,0,1,-1,0,1,1,0,0,1,0],ga);this.A=ps(a,4),this.B=ps(a,4),o.setAttribute("iA",this.A),o.setAttribute("iB",this.B),this.a=Yt(),this.u={uTid:Xe,uSynlig:{value:1},uStor:{value:1},uPuls:{value:0},uFarg:{value:new D(...i)}},this.nat=qe(new mt(o,new dt({...In,uniforms:this.u,vertexShader:"attribute vec4 iA, iB; uniform float uStor; varying vec2 vU; varying float vL, vI; void main() { vec3 a = iA.xyz, b = iB.xyz, p = mix(a, b, position.x), n = normalize(cross(b - a + vec3(1e-5, 0.0, 0.0), cameraPosition - p)); vU = position.xy; vL = iB.w; vI = float(gl_InstanceID); gl_Position = projectionMatrix * viewMatrix * vec4(p + n * position.y * max(iA.w * uStor, distance(cameraPosition, p) * 0.0052), 1.0); }",fragmentShader:"varying vec2 vU; varying float vL, vI; uniform float uTid, uSynlig, uPuls; uniform vec3 uFarg; void main() { float d = vU.y * vU.y, k = smoothstep(1.0, 0.6, abs(vU.y)), x = (vU.x - fract(uTid * 0.42 + vI * 0.381) * 1.5 + 0.25) * 6.0, p = exp(-x * x); gl_FragColor = vec4((vec3(0.80, 0.88, 1.0) * exp(-d * 44.0) * 1.25 + uFarg * (exp(-d * 8.0) * 0.85 + exp(-d * 2.4) * 0.24) * k) * vL * (0.80 + 0.95 * p) * uSynlig * (1.0 + uPuls), 1.0); }"})),s)}folj(t,e){let{c:i,a:s,A:r,B:a}=this;this.u.uSynlig.value=e,this.u.uStor.value=i.skalan,this.u.uPuls.value=i.puls||0,this.par.forEach(([o,l,c=.06,u=1],f)=>{i.plats(o[0],o[1],o[2],o[3],s),r.setXYZW(f,s.x,s.y,s.z,c),i.plats(l[0],l[1],l[2],l[3],s),a.setXYZW(f,s.x,s.y,s.z,u*(this.kraft?this.kraft(f,i):1))}),r.needsUpdate=a.needsUpdate=!0}},pa=class{constructor(t,e,{ljus:i=null,fram:s=.1,ordning:r=4,plats:a=null}={}){this.c=t,this.ur=e,this.ljus=i,this.fram=s,this.plats=a;let o=e.length,l=ma(o,hh,ga);this.P=ps(o,4),this.F=ps(o,4),l.setAttribute("iP",this.P),l.setAttribute("iF",this.F),this.v=Yt(),this.farg=e.map(c=>new ht(c[5]||"#dfe8ff")),this.nat=qe(new mt(l,new dt({...In,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec3 vF; void main() { vU = position.xy; vF = iF.rgb; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); p.xyz *= 1.0 - iF.w / max(length(p.xyz), 0.01); p.xy += position.xy * iP.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec3 vF; void main() { float r = length(vU), x = abs(vU.x), y = abs(vU.y), a = abs(vU.x + vU.y) * 0.7071, b = abs(vU.x - vU.y) * 0.7071, k = exp(-x * 34.0) * exp(-y * 3.1) + exp(-y * 34.0) * exp(-x * 3.1) + 0.55 * (exp(-a * 40.0) * exp(-b * 8.5) + exp(-b * 40.0) * exp(-a * 8.5)); gl_FragColor = vec4(vF * (k + exp(-r * r * 90.0) * 1.3 + exp(-r * r * 11.0) * 0.16) * smoothstep(1.0, 0.6, r), 1.0); }"})),r)}folj(t,e){let{c:i,v:s,P:r,F:a,farg:o}=this,l=i.skalan;this.ur.forEach((c,u)=>{this.plats?this.plats(u,i,s):i.plats(c[0],c[1],c[2],c[3],s);let f=(this.ljus?this.ljus(u,i):1)*e,h=o[u];r.setXYZW(u,s.x,s.y,s.z,f>.004?c[4]*l*(.62+.38*Math.min(1.6,f)):0),a.setXYZW(u,h.r*f*1.7,h.g*f*1.7,h.b*f*1.7,this.fram*l)}),r.needsUpdate=a.needsUpdate=!0}},go=class{constructor(t,{antal:e=5,farg:i="#ffffff",radie:s=.8,liv:r=.9,ljus:a=1,lyft:o=.02,ordning:l=3,namn:c="ringar",mjuk:u=1,glod:f=.9}={}){this.c=t,this.o={radie:s,liv:r,ljus:a,lyft:o,namn:c};let h=ma(e,hh,ga);this.P=ps(e,4),this.F=ps(e,2),h.setAttribute("iP",this.P),h.setAttribute("iF",this.F),this.d=Array.from({length:e},()=>({t:9,x:0,y:0,z:0,k:0})),this.v=Yt(),this.u={uFarg:{value:new ht(i)},uSynlig:{value:1},uMjuk:{value:u},uGlod:{value:f}},this.nat=qe(new mt(h,new dt({...In,uniforms:this.u,vertexShader:"attribute vec4 iP; attribute vec2 iF; varying vec2 vU, vF; void main() { vU = position.xy; vF = iF; gl_Position = projectionMatrix * viewMatrix * vec4(iP.x + position.x * iP.w, iP.y, iP.z + position.y * iP.w, 1.0); }",fragmentShader:"varying vec2 vU, vF; uniform vec3 uFarg; uniform float uSynlig, uMjuk, uGlod; void main() { float r = length(vU), e = 1.0 - (1.0 - vF.x) * (1.0 - vF.x), q = (r - 0.12 - 0.76 * e) / (0.045 * uMjuk), q2 = (r - 0.12 - 0.44 * e) / (0.040 * uMjuk), i = (exp(-q * q) + 0.40 * exp(-q2 * q2)) * (1.0 - vF.x) / uMjuk + exp(-r * r * 22.0 / uMjuk) * pow(1.0 - vF.x, 3.0) * uGlod; gl_FragColor = vec4(uFarg * i * smoothstep(1.0, max(0.2, 0.97 - 0.05 * uMjuk * uMjuk), r) * vF.y * uSynlig, 1.0); }"})),l)}folj(t,e){let{c:i,o:s,v:r,P:a,F:o}=this,l=i.minne[s.namn];if(l){for(let c of l){let u=this.d.reduce((f,h)=>h.t>f.t?h:f);i.plats(null,c.x,c.y,c.z,r),Object.assign(u,{t:0,x:r.x,y:c.golv?i.rot.position.y+s.lyft:r.y+s.lyft,z:r.z,k:c.k??1})}l.length=0}this.u.uSynlig.value=e,this.d.forEach((c,u)=>{c.t+=t/s.liv;let f=c.t<1;a.setXYZW(u,c.x,c.y,c.z,f?s.radie*i.skalan:0),o.setXY(u,Math.min(1,c.t),f?c.k*s.ljus:0)}),a.needsUpdate=o.needsUpdate=!0}};function C_(n,{antal:t=90,bredd:e=3.6,hojd:i=3.2,djup:s=2.4,fart:r=1.1,langd:a=.16,farg:o=[.86,.92,1],ljus:l=1.2,golv:c=0}){let u=ma(t,[-1,0,0,1,0,0,1,1,0,-1,1,0],ga),f=ps(t,4);for(let d=0;d<t;d++)f.setXYZW(d,Math.random(),Math.random(),Math.random(),Math.random());u.setAttribute("iS",f);let h=Math.random()*9;return Xi(n,u,{u:{uMitt:{value:Yt()},uLada:{value:new D(e,i,s)},uUpp:{value:0},uLang:{value:a},uFarg:{value:new D(...o).multiplyScalar(l)}},vert:"attribute vec4 iS; uniform vec3 uMitt, uLada; uniform float uUpp, uLang; varying vec2 vU; varying float vL; void main() { vec3 L = uLada * uStor; vec2 q = vec2(mod(iS.x * L.x - uMitt.x, L.x) / L.x - 0.5, mod(iS.z * L.z - uMitt.z, L.z) / L.z - 0.5); float y = fract(iS.y + uUpp * (0.55 + 0.9 * iS.w)), l = uLang * uStor * (0.45 + 1.1 * iS.w); vec3 p = uMitt + vec3(q.x * L.x, y * L.y + position.y * l, q.y * L.z), n = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p)); vU = position.xy; float r = length(q) * 2.0; vL = smoothstep(1.0, 0.55, r) * smoothstep(0.0, 0.10, y) * smoothstep(1.0, 0.75, y) * (0.35 + 0.65 * fract(iS.w * 7.3)); gl_Position = projectionMatrix * viewMatrix * vec4(p + n * position.x * max(0.0085 * uStor, distance(cameraPosition, p) * 0.0012), 1.0); }",frag:"uniform vec3 uFarg; varying vec2 vU; varying float vL; void main() { gl_FragColor = vec4(uFarg * vL * (1.0 - vU.x * vU.x) * smoothstep(0.0, 0.3, vU.y) * smoothstep(1.0, 0.7, vU.y) * uSynlig * (1.0 + uPuls), 1.0); }",gor(d,m){h+=d*r/i*(1+.6*(n.g||0))*(1+2*(n.puls||0)),m.uUpp.value=h,m.uMitt.value.set(n.rot.position.x,n.rot.position.y+c*n.skalan,n.rot.position.z)}})}var P_=n=>{let t=Yt(),e=Xi(n,R_(5),{u:{uR:Hp(5),uS:Hp(5),uB:{value:Array.from({length:5},Yt)}},vert:"uniform float uR[5], uS[5]; uniform vec3 uB[5]; varying vec3 vP; varying float vR; void main() { int k = int(position.z + 0.5); float r = uR[k] * mix(0.55, 1.0, position.y), a = position.x; vP = vec3(a, position.y, uS[k]); vR = uR[k]; vec4 p = uKW * vec4(cos(a) * r, 1.42 + sin(a) * r * 0.12187, sin(a) * r * 0.99255, 1.0); p.xyz += uB[k]; gl_Position = projectionMatrix * viewMatrix * p; }",frag:"varying vec3 vP; varying float vR; void main() { float a = vP.y, n = br(vec2(cos(vP.x), sin(vP.x)) * 1.7 + 6.0 + vec2(0.0, uTid * 0.25)), f2 = br(vec2(cos(vP.x), sin(vP.x)) * 9.0 + 20.0), k = pow(a, 5.0) * (0.50 + 0.70 * smoothstep(0.28, 0.66, n)) * (0.75 + 0.5 * f2), e = (a - 0.955) / 0.022, vit = exp(-e * e); vec3 f = mix(vec3(0.0, 0.30, 0.22), vec3(0.06, 1.0, 0.68), smoothstep(0.0, 0.80, a)) * k * 1.10 + vec3(0.72, 1.0, 0.93) * vit * (0.75 + 0.55 * n); gl_FragColor = vec4(f * smoothstep(1.0, 0.985, a) * vP.z * uSynlig * (1.0 + 0.8 * uPuls), 1.0); }",gor(s,r){let a=n.minne,o=a.p||0,l=Math.floor(o),c=o-l,u=1-(1-c)**2.6,f=Math.min(5,n.v||0)*(n.g||0),h=a.stor||0;for(let d=0;d<5;d++){let m=d+u;r.uR.value[d]=(.45+.345*m)*(1+.45*h),r.uS.value[d]=oh(m/.4)*(1-oh((m-2.75)/(1+.9*h)))*(1.25-.13*m)*(1+.55*Math.exp(-c*5)*(d<1?1:.5)),r.uB.value[d].copy(t.copy(n.framat).multiplyScalar(-.03*f*m*n.skalan))}}}),i=new dn(n,{mitt:["huvud",0,1.42,0],halv:[1.75,1.75],fram:-.45,ordning:1.5,kod:"void main() { float r = length(vP), a = atan(vP.y, vP.x), t = uTid * 0.12; vec2 d = vec2(cos(a), sin(a)); float s = br(d * 5.0 + vec2(t, -t) + 9.0) * 0.6 + br(d * 13.0 + vec2(-t, t) * 2.0 + 30.0) * 0.4, st = pow(smoothstep(0.34, 0.86, s), 1.6) * exp(-r * (2.0 - 0.7 * uA)) * 1.6; gl_FragColor = vec4((vec3(0.05, 1.0, 0.70) * (st * (0.55 + 0.9 * uA) + exp(-r * r * 3.4) * (0.34 + 0.5 * uA)) + vec3(0.8, 1.0, 0.95) * exp(-r * r * 15.0) * (0.5 + 0.9 * uA)) * smoothstep(1.75, 0.9, r) * uSynlig * (1.0 + 0.8 * uPuls), 1.0); }"});return i.mer=(s,r)=>{let a=n.minne.p||0;r.uA.value=Math.exp(-(a-Math.floor(a))*4.2)},[i,e,new me(n,{slag:"glod",antal:22,farg:["#9affe6","#e6fff8","#3affd4"],ur:[["huvud",0,1.42,0]],sprid:.26,var:.085,liv:1.4,upp:.1,fart:1.15,stor:.017,ljus:2.2})]},F_=n=>{uh(n,c=>!/^ben/.test(c));let t=new dn(n,{mitt:["huvud",0,1.76,0],halv:[1.55,1.55],fram:-.62,ordning:1.5,kod:"void main() { float r = length(vP), a = atan(vP.y, vP.x), t = uTid; vec2 d = vec2(cos(a), sin(a)); float n = br3(vec3(d * 3.2 + 9.0, r * 2.2 - t * 0.55)), f = br3(vec3(d * 8.5 + 30.0, r * 4.0 - t * 1.1)), h = max(r - 0.60, 0.0), k = exp(-h * mix(7.5, 2.6, smoothstep(0.35, 0.80, n))) * (0.35 + 0.95 * f), l = exp(-h * 9.0); vec3 g = mix(vec3(1.0, 0.16, 0.01), vec3(1.0, 0.62, 0.14), clamp(k * 1.1, 0.0, 1.0)); gl_FragColor = vec4((g * k * 1.05 + vec3(1.0, 0.86, 0.48) * l * 0.75) * smoothstep(1.55, 1.0, r) * uSynlig * (1.0 + 1.1 * uPuls + 0.5 * uA), 1.0); }"});t.mer=(c,u)=>u.uA.value=n.minne.flamma||0;let e=[[-.5,1.6,.15],[.5,1.6,.15],[-.47,1.6,-.24],[.48,1.6,-.21]],i=[[-1.31,.95,.38],[1.25,.92,.37],[-1.1,.89,-.5],[1.1,.89,-.48]],s=[[-1.06,.12,.32],[1.01,.12,.3],[-.89,.16,-.41],[.88,.14,-.37]],r=[0,1,2,3].map(c=>new pn(n,{antal:5,bredd:[.34,.24],ordning:3,punkter(u){n.plats(`ben${c}o`,...e[c],u[0]),n.mitten(`ben${c}o`,u[1]),n.plats(`ben${c}n`,...i[c],u[2]),n.mitten(`ben${c}n`,u[3]),n.plats(`fot${c}`,...s[c],u[4])},kod:`void main() { float s = vU.x, q = vU.y, t = uTid * 1.25 + ${c}.7, n = br(vec2(q * 3.4 + 5.0, s * 7.0 - t * 2.2)) * 0.6 + br(vec2(q * 8.0 + 11.0, s * 15.0 - t * 4.4)) * 0.4, kl = br(vec2(${c}.0 * 7.0 + 3.0, s * 3.2 - t * 1.3)), k = exp(-q * q * 2.6) * smoothstep(1.0, 0.6, abs(q)) * smoothstep(0.0, 0.10, s) * smoothstep(1.0, 0.93, s); vec3 g = mix(vec3(1.0, 0.18, 0.01), vec3(1.0, 0.66, 0.20), smoothstep(0.35, 0.85, n)); gl_FragColor = vec4(g * k * (0.16 + 0.75 * n * n + 0.55 * smoothstep(0.62, 0.90, kl)) * uSynlig * (1.0 + 0.9 * uPuls), 1.0); }`})),a="vec3 glod(float h) { vec3 g = mix(vec3(0.50, 0.045, 0.002), vec3(1.0, 0.30, 0.02), smoothstep(0.0, 0.42, h)); g = mix(g, vec3(1.0, 0.66, 0.15), smoothstep(0.38, 0.72, h)); return mix(g, vec3(1.0, 0.95, 0.72), smoothstep(0.74, 1.0, h)); }",o=xr(n,{fast:!0,form:Zl(n,c=>c==="huvud"),extra:a,u:{uOga:{value:n.ogon[0].position},uA:{value:0}},frag:"vec3 q = vO - vec3(-0.02, 1.79, -0.01); if (distance(vO, uOga) < 0.185) discard; vec3 d = normalize(q); float t = uTid, a = br3(d * 2.6 + vec3(0.0, t * 0.05, 3.0)), b = br3(d * 6.0 + a * 2.4 + vec3(0.0, -t * 0.11, 0.0)), k = br3(d * 15.0 + b * 1.8 + vec3(t * 0.13, 0.0, 7.0)), h = smoothstep(0.30, 0.70, a * 0.42 + b * 0.36 + k * 0.22), m = clamp(dot(N, E), 0.0, 1.0); vec3 g = glod(h * (0.72 + 0.28 * m) + 0.10 * uA) * (0.62 + 0.45 * m) + vec3(1.0, 0.42, 0.06) * pow(1.0 - m, 3.0) * 0.55; gl_FragColor = vec4(g * uSynlig * (1.0 + 0.6 * uPuls + 0.25 * uA), 1.0);",gor:(c,u)=>u.uA.value=n.minne.flamma||0}),l=xr(n,{fast:!0,form:Zl(n,c=>/^ben/.test(c)),extra:a,frag:"float t = uTid, n = br3(vO * vec3(9.0, 3.2, 9.0) + vec3(0.0, t * 1.5, 0.0)), k = br3(vO * vec3(22.0, 8.0, 22.0) + vec3(3.0, t * 2.6, 0.0)), m = abs(dot(N, E)); gl_FragColor = vec4(glod(smoothstep(0.28, 0.74, n * 0.62 + k * 0.38) * (0.55 + 0.55 * m)) * (0.60 + 0.42 * m) * uSynlig * (1.0 + 0.6 * uPuls), 1.0);"});return[o,l,t,...r,new go(n,{antal:5,farg:"#d8520e",radie:.66,liv:.5,ljus:.4,mjuk:3.4,glod:1.6}),new me(n,{slag:"glod",antal:30,farg:["#ffcf5a","#ff8a1c","#fff2c0"],ur:[["huvud",.6,2,.2],["huvud",-.6,2.1,.2],["huvud",0,2.42,0],["ben0n",-1.25,.6,.38],["ben1n",1.2,.6,.36],["ben2n",-1.08,.6,-.5],["ben3n",1.05,.6,-.46]],sprid:.16,var:.07,liv:1.15,upp:.75,fart:.28,stor:.019,ljus:2.4})].filter(Boolean)},I_={A:["horn0",1.06,2.46,.02],B:["horn1",1,1.56,.06],C:["horn2",.12,1.4,.1],D:["horn3",.04,2.18,.02],E:["skaft0",-.44,2.4,.04],F:["skaft1",-.9,2.54,0],G:["skaft2",-1.38,2.22,.04],M:["huvud",.61,1.53,-.1],k0:["lar0",1.26,.88,.22],f0:["ben0",1.04,.09,.1],k1:["lar1",-.1,.8,.34],f1:["ben1",.2,.09,.46],k2:["lar2",.46,.84,-.4],f2:["ben2",.72,.09,-.52],k3:["lar3",-.62,1.28,.16],f3:["ben3",-.86,.09,.1]},U_=n=>{let t=I_,e=["AB","BC","CD","DA","DE","EF","FG"].map(r=>[t[r[0]],t[r[1]],.07,1]);[["B","k0","f0"],["C","k1","f1"],["M","k2","f2"],["E","k3","f3"]].forEach(([r,a,o])=>e.push([t[r],t[a],.062,.95],[t[a],t[o],.062,.95]));let i=Object.keys(t).filter(r=>r!=="M"),s={D:"#ffdcb8",k2:"#ffe0b8",f2:"#ffd2a0",G:"#bcd0ff",k0:"#bcd0ff",B:"#c6d6ff"};return[new ch(n,e),new pa(n,i.map(r=>[...t[r],r.length>1?.22:.38,s[r]||"#e4ecff"]),{fram:.17,ljus(r){let a=n.minne,o=i[r],l=n.t,c=.8+.2*Math.sin(l*(1.1+.13*r)+r*2.4),u=o[0]==="f"&&a.tand?.[+o[1]]||0;return c*(o.length>1?.62:.85)+1.5*u+(a.vagljus?a.vagljus*Math.exp(-((((a.vagt||0)-r*.06)/.1)**2))*2:0)}}),new go(n,{antal:5,farg:"#6f92ff",radie:.7,liv:1.15,ljus:.6}),jp(n)]};function jp(n,{antal:t=70,lada:e=[3.6,2.9,1.9],mitt:i=[0,1.65,-.1],farg:s=[[.12,.24,1],[1,1,1],[1,.72,.5]],stor:r=.018,ljus:a=1.5}={}){let o=ma(t,hh,ga),l=ps(t,4);for(let f=0;f<t;f++)l.setXYZW(f,Math.random(),Math.random(),Math.random(),Math.random());o.setAttribute("iS",l);let c=Yt(),u=s.flat();return Xi(n,o,{u:{uMitt:{value:c},uLada:{value:new D(...e)},uF:{value:u},uR:{value:r},uL:{value:a}},vert:"attribute vec4 iS; uniform vec3 uMitt, uLada; uniform float uF[9], uR; varying vec2 vU; varying vec3 vF; void main() { vec3 L = uLada * uStor, q = fract(iS.xyz - uMitt / L * 0.55 + vec3(0.0, uTid * 0.004, 0.0)) - 0.5; vec3 p = uMitt + q * L; float r = length(q) * 2.0; vU = position.xy; vec3 f = iS.w < 0.5 ? mix(vec3(uF[0], uF[1], uF[2]), vec3(uF[3], uF[4], uF[5]), iS.w * 2.0) : mix(vec3(uF[3], uF[4], uF[5]), vec3(uF[6], uF[7], uF[8]), iS.w * 2.0 - 1.0); float k = 0.55 + 0.45 * sin(uTid * (0.8 + 2.0 * fract(iS.w * 9.7)) + iS.w * 40.0); vF = f * k * smoothstep(1.0, 0.55, r); vec4 v = viewMatrix * vec4(p, 1.0); v.xy += position.xy * max(uR * uStor * (0.6 + 0.9 * fract(iS.w * 5.3)), -v.z * 0.0016); gl_Position = projectionMatrix * v; }",frag:"uniform float uL; varying vec2 vU; varying vec3 vF; void main() { float r = length(vU); gl_FragColor = vec4(vF * exp(-r * r * 5.0) * smoothstep(1.0, 0.7, r) * uL * uSynlig * (1.0 + uPuls), 1.0); }",gor(){n.plats(null,...i,c)}})}var ah=[["huvud",.5,2.61,.13,.3],["topp",-.46,2.71,.11,.27],["nedreV",-1.54,2.1,.13,.29],["nedreH",1.62,2.16,.15,.27],["handV",-1.25,1,.31,.23],["handH",1.42,.86,.39,.23],["nedreV",-1.44,2.8,.06,.24],["nedreH",1.23,2.62,.08,.21],["brost",.1,1.52,.46,.2]],D_=n=>{Gp(n);let t=Xi(n,Jl(5),{u:{uMitt:{value:Yt()},uHall:{value:new St(0,1)}},tacker:!0,ordning:3,vert:"uniform vec3 uMitt; varying vec3 vP; varying vec2 vW; varying float vX; void main() { float k = position.z; vec4 p = uKW * vec4(position.x * (1.85 + 0.12 * k), 0.0, position.y * (1.30 + 0.10 * k) - 0.05, 1.0); p.y = uMitt.y + (0.03 + 0.045 * k) * uStor; vP = vec3(position.xy, k); vX = position.x; vW = p.xz / uStor; gl_Position = projectionMatrix * viewMatrix * p; }",frag:"varying vec3 vP; varying vec2 vW; varying float vX; void main() { float t = uTid, k = vP.z, r = length(vP.xy), n = br(vW * 1.6 + vec2(k * 3.7, t * 0.22)) * 0.55 + br(vW * 3.9 + vec2(-t * 0.30, k * 5.1)) * 0.30 + br(vW * 9.0 + vec2(t * 0.4, k)) * 0.15, a = smoothstep(1.0, 0.25, r) * smoothstep(0.34, 0.74, n) * (0.80 - 0.15 * k); vec3 f = vX < 0.0 ? mix(vec3(0.30, 0.20, 0.72), vec3(0.03, 0.62, 0.60), clamp(-vX * 1.5, 0.0, 1.0)) : mix(vec3(0.30, 0.20, 0.72), vec3(0.95, 0.12, 0.42), clamp(vX * 1.5, 0.0, 1.0)); gl_FragColor = vec4(f * a * (0.62 + 0.6 * n) * (1.0 + 0.7 * uPuls), a * 0.62) * uSynlig; }",gor(l,c){c.uMitt.value.set(n.rot.position.x,n.rot.position.y,n.rot.position.z)}}),e=(l,c,u)=>new me(n,{slag:"glod",antal:14,farg:l,ur:c,sprid:.22,var:.15,liv:1.9,upp:.2,fart:.12,stor:.34,ljus:u,gang:2.4}),i=ah.map(l=>[...l,"#fff2fa"]),s=n.minne.stj=ah.map((l,c)=>({t:-c*.9-Math.random()*2,l:0}));return[xr(n,{frag:"vec3 f = vO.x < 0.06 ? mix(vec3(0.34, 0.22, 1.0), vec3(0.02, 0.92, 0.80), smoothstep(-0.18, -0.52, vO.x)) : mix(vec3(0.34, 0.22, 1.0), vec3(1.0, 0.10, 0.48), smoothstep(0.32, 0.66, vO.x)); if (dot(N, E) < 0.0) N = -N; vec3 kn = vec3(br3(vO * 10.0), br3(vO * 10.0 + 17.3), br3(vO * 10.0 + 41.7)) - 0.5; float n = br3(vO * 2.6 + vec3(0.0, -uTid * 0.16, uTid * 0.05)), k = 1.0 - clamp(dot(normalize(N + kn * 1.7), E), 0.0, 1.0); vec3 sken = (f * (pow(k, 2.4) * (0.30 + 0.95 * n) + 0.16 * smoothstep(0.52, 0.80, n)) + vec3(1.0, 0.85, 0.95) * pow(k, 6.0) * 0.16) * uSynlig * (1.0 + 0.8 * uPuls); gl_FragColor = vec4(sken, 1.0);"}),e(["#0fa39c","#2a6fd0"],[["nedreV",-1.14,2,-.1],["handV",-1.1,.75,.2],["fotV",-.52,.16,.1]],.15),e(["#c02a80","#7a3ad0"],[["nedreH",1.2,1.95,-.1],["handH",1.18,.72,.2],["fotH",.58,.16,0],["huvud",.05,2.2,-.2]],.15),t,new pa(n,i,{fram:.14,ljus(l){return s[l].l}}),new pa(n,ah.map(l=>[l[0],l[1],l[2],l[3],.62,l[1]>0?"#ffb0dc":"#a8fff4"]),{fram:.1,ljus(l){return s[l].b||0}}),jp(n,{antal:80,lada:[3.4,3.2,2],mitt:[0,1.5,0],farg:[[.1,.85,1],[1,1,1],[1,.25,.6]],stor:.017})].filter(Boolean)},Kl=[.5011,.84185,.20044],L_=[.85929,-.51148,0],z_=[.10252,.17224,-.97971],N_=n=>{let t={value:new te},e=new re,i=[],s=[],r=18;for(let g=0;g<2;g++)for(let p=0;p<=r;p++){let x=i.length/3;i.push(p/r,-1,g,p/r,1,g),p<r&&s.push(x,x+1,x+2,x+1,x+3,x+2)}e.setAttribute("position",new Rt(new Float32Array(i),3)),e.setIndex(s);let a=Xi(n,e,{u:{uR:t,uL:{value:3},uK:{value:1}},ordning:3,vert:`uniform mat3 uR; uniform float uL; varying vec3 vP; varying float vT; void main() { float t = position.x, s = position.z < 0.5 ? 1.0 : -1.0; vec3 d = uR * vec3(${Kl}) * s; vec4 p = uKW * vec4(vec3(0.0, 1.42, 0.0) + d * mix(0.36, uL, t), 1.0); vec3 w = normalize(mat3(uKW) * d), k = cameraPosition - p.xyz, n = normalize(cross(w, k) + vec3(1e-4, 0.0, 0.0)); vT = abs(dot(w, normalize(k))); float b = mix(0.105, 0.62, t); vP = vec3(t, position.y, s); gl_Position = projectionMatrix * viewMatrix * vec4(p.xyz + n * position.y * b * uStor, 1.0); }`,frag:"uniform float uK; varying vec3 vP; varying float vT; void main() { float t = vP.x, q = abs(vP.y), n = br(vec2(vP.y * 7.0 + 20.0 * vP.z, t * 3.0 - uTid * 7.0)), n2 = br(vec2(vP.y * 19.0 + 9.0, t * 2.0 - uTid * 11.0)), a = (1.0 - q * q) * smoothstep(1.0, 0.55, q), b = exp(-q * q * 9.0), k = exp(-q * q * 95.0), ut = pow(max(1.0 - t, 0.0), 0.85) * smoothstep(0.0, 0.03, t); gl_FragColor = vec4((vec3(0.10, 0.42, 1.0) * a * (0.22 + 0.35 * n) + vec3(0.42, 0.76, 1.0) * b * (0.40 + 0.45 * n2) + vec3(1.0) * k * 1.15) * ut * (1.0 + 0.8 * vT * vT) * uK * uSynlig * (1.0 + 0.7 * uPuls), 1.0); }",gor(g,p){let x=n.minne;x.R&&p.uR.value.set(...x.R),p.uL.value=2.75+.9*(x.lang||0),p.uK.value=1+.55*(x.blink||0)}}),o=240,l=ma(o,[0,-1,0,1,-1,0,1,1,0,0,1,0],ga),c=ps(o,4);for(let g=0;g<o;g++)c.setXYZW(g,Math.random()*lh,1.05+.7*Math.random(),Math.random(),Math.random());l.setAttribute("iS",c);let u=Xi(n,l,{u:{uR:t,uV:{value:0}},ordning:3,vert:`attribute vec4 iS; uniform mat3 uR; uniform float uV; varying float vL; varying vec2 vU; vec3 pa(float la, float lo, float L) { float k = cos(la); return vec3(0.0, 1.42, 0.0) + uR * ((vec3(${L_}) * cos(lo) + vec3(${z_}) * sin(lo)) * k * k * k * L + vec3(${Kl}) * k * k * sin(la) * L); } void main() { float f = fract(iS.z + uV * (0.5 + iS.w)), la = mix(-1.05, 1.05, f), lo = iS.x + uV * 0.8, l = 0.035 + 0.075 * iS.w; vec3 a = (uKW * vec4(pa(la, lo, iS.y), 1.0)).xyz, b = (uKW * vec4(pa(la + l, lo, iS.y), 1.0)).xyz, p = mix(a, b, position.x), n = normalize(cross(b - a, cameraPosition - p)); vU = position.xy; vL = smoothstep(0.0, 0.15, f) * smoothstep(1.0, 0.85, f) * (0.3 + 0.7 * fract(iS.w * 13.7)); gl_Position = projectionMatrix * viewMatrix * vec4(p + n * position.y * max(0.0075 * uStor, distance(cameraPosition, p) * 0.0011), 1.0); }`,frag:"varying float vL; varying vec2 vU; void main() { gl_FragColor = vec4(vec3(0.42, 0.74, 1.0) * vL * (1.0 - vU.y * vU.y) * 1.5 * uSynlig * (1.0 + uPuls), 1.0); }",gor(g,p){p.uV.value+=g*(.2+.45*(n.g||0)+1.2*(n.puls||0))}}),f=Yt(),h=Yt(),d=Xi(n,Jl(1),{u:{uM:{value:Yt()},uD:{value:new St(0,1)},uA:{value:0},uB:{value:new St(.5,.5)}},ordning:3,vert:"uniform vec3 uM; uniform vec2 uD, uB; varying vec2 vU; void main() { vU = position.xy; vec2 q = uD * position.y * uB.x + vec2(-uD.y, uD.x) * position.x * uB.y; gl_Position = projectionMatrix * viewMatrix * vec4(uM.x + q.x, uM.y, uM.z + q.y, 1.0); }",frag:"uniform float uA; varying vec2 vU; void main() { float r = length(vU); gl_FragColor = vec4((vec3(0.35, 0.70, 1.0) * exp(-r * r * 4.0) * 0.8 + vec3(1.0) * exp(-r * r * 22.0) * 0.7) * smoothstep(1.0, 0.6, r) * uA * uSynlig, 1.0); }",gor(g,p){n.plats(null,0,1.42,0,f);let x=t.value.elements,b=Kl,y=x[0]*b[0]+x[3]*b[1]+x[6]*b[2],S=x[1]*b[0]+x[4]*b[1]+x[7]*b[2],E=x[2]*b[0]+x[5]*b[1]+x[8]*b[2];h.set(y,S,E).transformDirection(n.KW),h.y>0&&h.negate();let w=n.rot.position.y+.02,A=(w-f.y)/Math.min(-.02,h.y),M=2.9*n.skalan,T=$n(1-A/M),C=Math.hypot(h.x,h.z)||1,P=(.1+.2*A/n.skalan)*n.skalan;p.uM.value.set(f.x+h.x*A,w,f.z+h.z*A),p.uD.value.set(h.x/C,h.z/C),p.uB.value.set(P*1.7/$n(-h.y,.3,1),P*1.7),p.uA.value=oh(T*2.2)*1.3}}),m=new dn(n,{mitt:["huvud",0,1.42,0],halv:[1.5,1.5],fram:-.5,ordning:1.5,kod:"void main() { float r = length(vP); gl_FragColor = vec4((vec3(0.10, 0.40, 1.0) * exp(-r * 2.4) * (0.75 + 0.8 * uA) + vec3(0.7, 0.88, 1.0) * exp(-r * r * 6.0) * (0.35 + 0.7 * uA)) * smoothstep(1.5, 0.8, r) * uSynlig * (1.0 + 0.8 * uPuls), 1.0); }"});return m.mer=(g,p)=>p.uA.value=n.minne.blink||0,[xr(n,{fast:!0,form:Zl(n,g=>g==="huvud"),u:{uOga:{value:n.ogon[0].position},uR:t,uV:{value:0},uA:{value:0}},frag:`if (distance(vO, uOga) < 0.175) discard; vec3 A = vec3(${Kl}), d = transpose(uR) * normalize(vO - vec3(0.0, 1.42, 0.0)); float a = dot(d, A), co = cos(uV), si = sin(uV); d = d * co + cross(A, d) * si + A * a * (1.0 - co); float n1 = br3(d * 4.0 + 4.0), st = br3((d - A * a) * 2.0 + A * (a * 13.0 + n1 * 1.6)), n2 = br3(d * 15.0 + n1 * 2.0), n3 = br3(d * 34.0), h = smoothstep(0.26, 0.70, st * 0.46 + n2 * 0.30 + n3 * 0.24), pol = smoothstep(0.72, 0.98, abs(a)), m = clamp(dot(N, E), 0.0, 1.0);
    vec3 g = mix(vec3(0.06, 0.26, 0.78), vec3(0.24, 0.58, 1.0), smoothstep(0.0, 0.45, h)); g = mix(mix(g, vec3(0.74, 0.90, 1.0), smoothstep(0.40, 0.95, h)), vec3(1.0), pol * 0.9); gl_FragColor = vec4((g * (0.46 + 0.46 * m) + vec3(0.22, 0.60, 1.0) * pow(1.0 - m, 2.2) * 0.85) * uSynlig * (1.0 + 0.6 * uPuls + 0.40 * uA), 1.0);`,gor(g,p){p.uV.value=(p.uV.value+g*(.9+1.4*(n.g||0)))%lh,p.uA.value=n.minne.blink||0}}),m,a,u,d].filter(Boolean)},B_=n=>{let t=d=>d==="huvud";uh(n,t);let e="if (distance(vO, uOga) < 0.150) discard; if (dot(N, E) < 0.0) N = -N; vec3 d = normalize(vO - vec3(0.0, 1.44, 0.0)); float t = uTid, a = br3(d * 3.0 + vec3(0.0, t * 0.05, 0.0)), b = br3(d * 8.0 + a * 2.0 - vec3(t * 0.08, 0.0, 0.0)), k = br3(d * 25.0 + vec3(0.0, 0.0, t * 0.12)), h = smoothstep(0.32, 0.68, a * 0.30 + b * 0.38 + k * 0.32), m = clamp(dot(N, E), 0.0, 1.0); vec3 g = mix(vec3(0.34, 0.10, 0.006), vec3(1.0, 0.52, 0.09), smoothstep(0.0, 0.62, h)); g = mix(g, vec3(1.0, 0.88, 0.56), smoothstep(0.62, 1.0, h)); gl_FragColor = vec4((g * (0.60 + 0.50 * m) + vec3(1.0, 0.62, 0.22) * pow(1.0 - m, 2.4) * 0.75) * uSynlig * (1.0 + 0.6 * uPuls), 1.0);",i=xr(n,{fast:!0,form:Zl(n,t),u:{uOga:{value:n.ogon[0].position}},frag:e}),s=xr(n,{insida:!0,ordning:1.95,form:Wp(n,t),u:{uOga:{value:n.ogon[0].position}},frag:e}),r=Xi(n,k_(24),{u:{uV:{value:0},uSno:{value:0},uGolv:{value:0}},ordning:1.5,tacker:!0,vert:"uniform float uGolv; varying vec2 vQ; varying float vH; void main() { vQ = position.xy * 1.90; vec4 w = uKW * vec4(vec3(0.0, 1.44, 0.0) + vec3(0.9563, 0.29237, 0.0) * vQ.x + vec3(-0.2031, 0.66431, 0.71934) * vQ.y, 1.0); vH = (w.y - uGolv) / uStor; gl_Position = projectionMatrix * viewMatrix * w; vec4 z = projectionMatrix * viewMatrix * vec4(w.xyz + normalize(w.xyz - cameraPosition) * clamp(vH * 0.85, 0.0, 0.60) * uStor, 1.0); gl_Position.z = z.z / z.w * gl_Position.w; }",frag:`uniform float uV, uSno; varying vec2 vQ; varying float vH; float H(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec3 stjarnor(vec2 p, float n) { p = mat2(0.8, 0.6, -0.6, 0.8) * p * n; vec2 c1 = floor(p); float a = H(c1), b = H(c1 + 17.3), e = H(c1 + 41.9); vec2 d = fract(p) - 0.5 - (vec2(b, e) - 0.5) * 0.78; return mix(vec3(0.50, 0.70, 1.0), vec3(1.0, 0.80, 0.62), b) * step(0.55, a) * exp(-dot(d, d) * mix(260.0, 90.0, e * e)) * (0.35 + 1.1 * e * e) * (0.6 + 0.4 * sin(uTid * (0.8 + 3.0 * b) + a * 60.0)); }
      void main() { float R = length(vQ); if (R > 1.88) discard; float co = cos(uV), si = sin(uV); vec2 p = vec2(vQ.x * co + vQ.y * si, vQ.y * co - vQ.x * si); float v = atan(p.y, p.x), q = log(max(R, 0.01) / 0.400) / 1.36098, t = (-0.90 + sqrt(max(0.81 + 0.40 * q, 0.0))) / 0.20, fas = v - (2.617994 - 5.235988 * t) + uSno * R, d = mod(fas + 1.570796, 3.141593) - 1.570796, b = d - 0.26, w = b > 0.0 ? 0.62 : 0.34, arm = exp(-b * b / (w * w));
      float l = clamp((0.20 + 0.90 * arm) * exp(-pow(max(R - 0.60, 0.0), 1.9)) + 0.95 * exp(-pow(R / 0.52, 2.4)), 0.0, 1.0) * pow(clamp((1.84 - R) / 0.62, 0.0, 1.0), 1.3);
      vec2 k = p + 0.16 * (vec2(br(p * 3.0 + 7.0), br(p * 3.0 + 31.0)) - 0.5); float m = br(k * 3.4 + 11.0) * 0.5 + br(k * 7.6 + 3.0) * 0.3 + br(k * 17.0 + 9.0) * 0.2, fin = br(p * 34.0 + 40.0) * 0.6 + br(p * 70.0 + 8.0) * 0.4, h = clamp(l * (0.25 + 1.15 * smoothstep(0.32, 0.68, m)) * (0.55 + 0.9 * fin), 0.0, 1.0);
      vec3 bl = mix(mix(vec3(0.002, 0.004, 0.034), vec3(0.025, 0.080, 0.70), smoothstep(0.0, 0.30, h)), mix(vec3(0.28, 0.46, 1.0), vec3(1.0), smoothstep(0.74, 1.0, h)), smoothstep(0.30, 0.68, h)), vr = mix(mix(vec3(0.04, 0.007, 0.002), vec3(0.81, 0.32, 0.08), smoothstep(0.0, 0.40, h)), vec3(1.0, 0.90, 0.72), smoothstep(0.40, 1.0, h)), f = mix(bl, vr, smoothstep(0.62, 0.10, R));
      f = mix(f, vec3(1.0, 0.108, 0.42), smoothstep(0.54, 0.70, br(p * 5.2 + vec2(2.0, 8.0)) * 0.7 + br(p * 11.0) * 0.3) * smoothstep(0.30, 0.55, R) * 0.75);
      float golv = smoothstep(0.02, 0.34, vH), kant = smoothstep(1.86, 1.15, R); vec3 st = (stjarnor(p, 13.0) + stjarnor(p + 5.3, 23.0) * 0.8) * kant * (0.35 + 1.2 * l);
      vec3 ut = (f * (0.25 * h + 0.95 * pow(h, 1.2)) + st * 1.5) * smoothstep(0.20, 0.36, R) * (1.0 + 0.9 * uPuls); float a = (0.86 * smoothstep(1.84, 0.95, R) * (0.62 + 0.38 * smoothstep(0.0, 0.35, l)));
      gl_FragColor = vec4(ut, a) * golv * uSynlig; }`,gor(d,m){m.uV.value=n.minne.v||0,m.uSno.value=n.minne.sno||0,m.uGolv.value=n.rot.position.y}}),a=12,o=Array.from({length:a},(d,m)=>[null,0,0,0,.13+.13*(m*7%5)/4,m%4?"#e8f0ff":"#ffe0c0"]),l=o.map((d,m)=>.62+1.12*(m*.618%1)),c=o.map((d,m)=>m*2.39996),u=[.9563,.29237,0],f=[-.2031,.66431,.71934],h=[.21031,-.68791,.69466];return[r,i,s,new pa(n,o,{fram:.05,ljus:d=>(.45+.55*Math.sin(n.t*(.7+.11*d)+d*1.9))**2*.9,plats(d,m,v){let g=c[d]+(m.minne.v||0),p=Math.cos(g)*l[d],x=Math.sin(g)*l[d];m.plats(null,u[0]*p+f[0]*x+h[0]*.03,1.44+u[1]*p+f[1]*x+h[1]*.03,f[2]*x+h[2]*.03,v)}}),new dn(n,{mitt:["huvud",0,1.44,0],halv:[1,1],fram:-.3,ordning:1.5,kod:"void main() { float r = length(vP); gl_FragColor = vec4((vec3(1.0, 0.56, 0.20) * exp(-r * r * 5.0) * 0.40 + vec3(1.0, 0.86, 0.60) * exp(-r * r * 13.0) * 0.35) * uSynlig * (1.0 + 0.6 * uPuls), 1.0); }"})].filter(Boolean)},O_=n=>(Gp(n,/^bit/,18,.02),uh(n,t=>!t.startsWith("bit")),[xr(n,{insida:!0,ordning:1.95,form:Wp(n,t=>!t.startsWith("bit")),frag:"if (dot(N, E) < 0.0) N = -N; float a = br3(vO * 5.0), b = br3(vO * 26.0), k = smoothstep(0.52, 0.72, b) * (0.4 + a); gl_FragColor = vec4((vec3(0.008, 0.010, 0.018) + vec3(0.10, 0.13, 0.26) * k) * (0.35 + 0.8 * dot(N, E)) * uSynlig, 1.0);"}),C_(n,{antal:110,bredd:4.2,hojd:3.1,djup:3,fart:1.7,langd:.2,ljus:1.15}),new go(n,{antal:6,farg:"#eaf0ff",radie:.52,liv:.62,ljus:.95,lyft:.01,mjuk:1.25}),new me(n,{slag:"snö",antal:18,farg:["#ffffff","#cfdcff"],ur:[["huvud",0,.2,.1],["hand0",-1.16,1.6,.4],["hand1",1.31,1.45,.1]],sprid:.22,var:.1,liv:1.3,upp:.35,fart:.1,tyngd:-1.5,stor:.016,ljus:2})].filter(Boolean)),Vp=null,H_=(n,t,e)=>((n.plats(null,0,t,0,Vp||(Vp=Yt()))||Vp).y-n.rot.position.y)/n.skalan+e*n.mot.y,V_=n=>{let t="vec3 regn(float h) { return clamp(abs(fract(h + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }",e=new dn(n,{mitt:[null,0,1.43,0],halv:[2.55,2.55],fram:-.35,ordning:1.5,mer:{uRad:{value:1.61},uRing:{value:1},uUt:{value:0},uSti:{value:1},uHo:{value:1.4},uUp:{value:.61}},kod:`uniform float uRad, uRing, uUt, uSti, uHo, uUp; ${t}
    void main() { float r = length(vP), v = atan(vP.y, vP.x), h = v / 6.283185, t = uTid; vec2 d = vec2(cos(v), sin(v));
      float s = br(d * 3.4 + vec2(4.0, t * 0.10)) * 0.55 + br(d * 9.0 + vec2(t * 0.14, 21.0)) * 0.45, st = pow(smoothstep(0.36, 0.80, s), 1.5) * exp(-r * 0.95) * smoothstep(2.45, 1.2, r); vec3 f = regn(h) * regn(h) * 0.9 + 0.07;
      vec3 c = f * st * 1.15 * uSti;                                                                                              // strålarna
      float a = h * 150.0, i = floor(a), k = h2(vec2(i, 5.0)), l = r - uUt * (0.5 + 0.8 * k), z = fract(l * 0.62 + k * 7.0), y = fract(a) - 0.5; c += (f * 0.6 + 0.5) * step(0.42, h2(vec2(i, 9.0))) * exp(-y * y * 60.0 * r * r) * smoothstep(0.0, 0.03, z) * smoothstep(0.10, 0.03, z) * smoothstep(0.42, 0.7, r) * smoothstep(2.3, 1.3, r) * 1.2 * uSti;   // allt som slungas ut
      float b = (r - uRad) / 0.115; vec3 g = vec3(exp(-pow((b - 0.52) / 0.36, 2.0)), exp(-pow(b / 0.36, 2.0)), exp(-pow((b + 0.52) / 0.36, 2.0))); c += (g * 0.85 + 0.12 * exp(-b * b * 2.0)) * (0.55 + 0.75 * smoothstep(0.34, 0.64, br(d * 1.8 + 15.0 + t * 0.05))) * uRing;   // tryckvågen
      float ho = uHo + vP.y * uUp; c *= smoothstep(0.02, mix(0.62, 0.16, exp(-b * b * 0.6)), ho);   // tonar ut innan golvet, så att inget skärs av i en rak kant
      gl_FragColor = vec4(c * uSynlig * (1.0 + 0.6 * uPuls), 1.0); }`});e.mer=(l,c)=>{let u=n.minne;c.uHo.value=H_(n,1.43,-.35),c.uUp.value=Math.sqrt(1-n.mot.y**2),c.uRad.value=u.rad??1.61,c.uRing.value=u.ring??1,c.uSti.value=u.sti??1,c.uUt.value+=l*(.55+2.6*(u.small||0))};let i=new dn(n,{mitt:[null,0,1.43,0],halv:[1.9,1.9],fram:.7,ordning:4,mer:{uPrick:{value:0},uSmall:{value:0}},kod:"uniform float uPrick, uSmall; void main() { float r = length(vP), x = abs(vP.x), y = abs(vP.y), kors = exp(-y * 60.0) * exp(-x * 1.9) + exp(-x * 60.0) * exp(-y * 2.6), p = exp(-r * r * 260.0) * 3.0 + exp(-r * r * 26.0) * 0.8 + kors * 1.0, s = exp(-r * r * 1.7) * 1.3 + kors * 0.8; gl_FragColor = vec4((vec3(1.0, 0.95, 0.88) * p * uPrick + mix(vec3(1.0, 0.72, 0.40), vec3(1.0), exp(-r * r * 3.0)) * s * uSmall) * smoothstep(1.9, 1.1, r) * uSynlig, 1.0); }"});i.mer=(l,c)=>{c.uPrick.value=n.minne.prick||0,c.uSmall.value=n.minne.blixt||0};let s=n.ogon[0].position,r=new dn(n,{mitt:["huvud",s.x,s.y,s.z],halv:[.3,.3],fram:.05,ordning:4.5,kod:"void main() { float r = length(vP), a = smoothstep(0.076, 0.104, r) * smoothstep(0.180, 0.128, r); gl_FragColor = vec4(vec3(0.10, 0.07, 0.15), a * (0.52 + 0.33 * clamp(uPuls, 0.0, 1.0)) * uSynlig); }"});r.nat.material.blending=Es;let a=Yt(),o=Yt();return r.mer=(l,c)=>{n.plats("huvud",s.x,s.y,s.z,a),n.plats("huvud",s.x,s.y,s.z+.2,o),c.uStor.value=a.distanceTo(o)/.2,c.uSynlig.value*=Math.max(0,1-1.4*(n.minne.prick||0))},[e,i,r,new me(n,{slag:"glod",antal:24,farg:["#ff5a5a","#ffd24a","#5aff8a","#5ac8ff","#b06aff","#ffffff"],ur:[["huvud",0,1.43,.1]],sprid:.15,var:.075,liv:1.1,upp:.1,fart:1.7,stor:.02,ljus:2.4})].filter(Boolean)},G_=n=>{let t=s=>{let r=new ht(s);return`vec3(${r.r.toFixed(4)}, ${r.g.toFixed(4)}, ${r.b.toFixed(4)})`},e=Xi(n,Jl(1),{tacker:!0,ordning:1.5,u:{uB:{value:new Gt(0,0,0,0)},uNy:{value:0},uVr:{value:0}},vert:"uniform vec4 uB; varying vec2 vQ; void main() { vQ = position.xy * 1.08; gl_Position = projectionMatrix * viewMatrix * uKW * vec4(vec3(0.0, 1.45, -0.70) + uB.xyz + vec3(vQ, 0.0) * uB.w, 1.0); }",frag:`uniform float uNy, uVr; varying vec2 vQ; void main() { float r = length(vQ); if (r > 1.07 || uNy < 0.004) discard; float cv = cos(uVr), sv = sin(uVr); vec2 p = vec2(vQ.x * cv + vQ.y * sv, vQ.y * cv - vQ.x * sv) / 1.07; r /= 1.07; float fi = max(1.0 - r, 0.0) * 1.15, co = cos(fi), si = sin(fi); vec2 q = vec2(p.x * co - p.y * si, p.x * si + p.y * co) / (0.62 + r * 0.38); float h = q.y * 0.5 + 0.5;
      vec3 g = mix(${t("#ffb06a")}, ${t("#ff6a8c")}, smoothstep(0.04, 0.22, h)); g = mix(g, ${t("#d048d8")}, smoothstep(0.22, 0.40, h)); g = mix(g, ${t("#6a2ce0")}, smoothstep(0.40, 0.60, h)); g = mix(g, ${t("#24107a")}, smoothstep(0.60, 0.80, h)); g = mix(g, ${t("#0a0530")}, smoothstep(0.80, 1.0, h));
      float mo = br(vec2(q.x * 1.7 + 3.0, q.y * 4.2 + uTid * 0.05)) * 0.55 + br(vec2(q.x * 4.1, q.y * 9.0) + 11.0) * 0.30 + br(q * vec2(9.0, 20.0)) * 0.15, moln = smoothstep(0.48, 0.70, mo), sol = smoothstep(-0.55, 0.9, 0.25 - q.y); vec3 l = mix(g, mix(${t("#8a50ff")}, ${t("#ffe0b8")}, sol), moln * 0.72) * (0.36 + sol * 0.52 + moln * 0.26);
      vec2 k = (q - vec2(0.40, 0.42)) / 0.34; float d = length(k), z = sqrt(max(1.0 - d * d, 0.0)), li = max(dot(vec3(k, z), vec3(-0.62, -0.50, 0.45)), 0.0), bd = br(vec2(3.0, (k.y + k.x * 0.25) * 5.0)); l = mix(l, mix(${t("#d9a08c")}, ${t("#ffe4c8")}, smoothstep(0.32, 0.66, bd)) * (li * 1.15 + 0.03), smoothstep(1.02, 0.97, d));
      vec2 e2 = vec2((q.x - 0.40) * 0.92 + (q.y - 0.42) * 0.39, (q.y - 0.42) * 0.92 - (q.x - 0.40) * 0.39); float e = length(e2 / vec2(0.58, 0.13)), ri = smoothstep(0.80, 0.85, e) * smoothstep(1.03, 0.97, e); l = mix(l, ${t("#ffd8c0")}, clamp(ri * (1.0 - step(d, 1.0) * step(0.0, e2.y)), 0.0, 1.0) * 0.8);
      vec2 mk = (q - vec2(-0.50, 0.20)) / 0.085; float md = length(mk); l = mix(l, ${t("#e8e0ff")} * (0.35 + 0.8 * max(dot(mk, vec2(-0.6, -0.5)) + 0.4, 0.0)), smoothstep(1.05, 0.92, md));
      float a = smoothstep(1.0, 0.985, r) * uNy; gl_FragColor = vec4((l * 1.12 + ${t("#cda0ff")} * smoothstep(0.90, 1.0, r) * 0.9) * a, a) * uSynlig; }`,gor(s,r){let a=n.minne.hal?.[1];r.uNy.value=a&&a.r>.02&&a.ny||0,a&&r.uB.value.set(a.x,a.y,a.z,Math.max(.02,a.r)),r.uVr.value=(n.minne.v||0)*.35}}),i=Xi(n,Jl(2),{u:{uH:{value:[new Gt(0,0,0,1),new Gt]},uS:{value:new St(1,0)},uN:{value:new St}},ordning:3,vert:"uniform vec4 uH[2]; varying vec2 vQ; varying float vK; void main() { int k = int(position.z + 0.5); vQ = position.xy * 1.95; vK = position.z; vec4 h = uH[k]; gl_Position = projectionMatrix * viewMatrix * uKW * vec4(vec3(0.0, 1.44, 0.04) + h.xyz + vec3(vQ, 0.0) * h.w, 1.0); }",frag:`uniform vec2 uS, uN; varying vec2 vQ; varying float vK; void main() { float s = vK < 0.5 ? uS.x : uS.y, ny = vK < 0.5 ? uN.x : uN.y; if (s < 0.004) discard; float r = length(vQ), v = atan(vQ.y, vQ.x), t = uTid, b = (r - 0.985) / 0.030, b2 = (r - 0.985) / 0.13, n = br(vec2(cos(v), sin(v)) * 2.4 + t * 0.5); vec3 c = vec3(0.93, 0.82, 1.0) * exp(-b * b) * (1.05 + 0.4 * n) + vec3(0.36, 0.08, 1.0) * exp(-b2 * b2) * (0.45 + 0.4 * n);
      for (int i = 0; i < 2; i++) { float f = float(i), N = 34.0 + 22.0 * f, a = (v + 1.5 * log(r) + t * (0.75 + 0.35 * f)) / 6.283185 * N * 0.5, R = log(r) * N * 0.55 + t * (0.55 + 0.25 * f); vec2 i2 = vec2(mod(floor(a), N * 0.5), floor(R)), q = vec2(fract(a), fract(R) - 0.5); float h = h2(i2 + f * 31.0), y = q.y - (h2(i2 + 7.0) - 0.5) * 0.6; c += vec3(0.68, 0.45, 1.0) * step(0.66, h) * smoothstep(0.0, 0.35, q.x) * smoothstep(0.95, 0.55, q.x) * exp(-y * y * 130.0) * smoothstep(0.42, 0.62, r) * smoothstep(1.90, 1.25, r) * 1.05; }
      float inne = smoothstep(0.985, 0.94, r), vr = v + (3.0 * log(max(r, 0.03)) + t * 1.6) * 0.5236, sp = br3(vec3(vec2(cos(vr), sin(vr)) * 1.909859 + 9.0, r * 3.0 + t)); c += (vec3(0.55, 0.22, 1.0) * smoothstep(0.55, 0.9, sp) * 0.35 + vec3(1.0, 0.85, 1.0) * exp(-r * r * 16.0) * 0.40) * inne * ny;
      gl_FragColor = vec4(c * s * uSynlig * (1.0 + 0.8 * uPuls), 1.0); }`,gor(s,r){let a=n.minne.hal;for(let o=0;o<2;o++){let l=a?.[o];if(!l){if(a||o){r.uS.value.setComponent(o,0);continue}r.uH.value[0].set(0,0,0,1),r.uS.value.x=1,r.uN.value.x=0;continue}r.uH.value[o].set(l.x,l.y,l.z,Math.max(.02,l.r)),r.uS.value.setComponent(o,l.s),r.uN.value.setComponent(o,l.ny||0)}}});return[e,i,new me(n,{slag:"glod",antal:16,farg:["#d8b4ff","#9a50ff","#ffffff"],ur:[["ring1",.78,2.35,.1],["ring5",-1,.81,.1],["ring3",-.79,2.32,.1],["ring8",1.06,.9,.1]],sprid:.22,var:.14,liv:1.3,upp:.1,fart:.25,stor:.017,ljus:2})]},Xp={radium:P_,sunstone:F_,stjarnbild:U_,nebula:D_,pulsar:N_,galaxy:B_,antimatter:O_,bigbang:V_,wormhole:G_};var Yt=()=>new D,$n=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),jt=(n,t)=>n+(t-n)*Math.random(),qe=(n,t=3)=>(n.frustumCulled=!1,n.matrixAutoUpdate=n.matrixWorldAutoUpdate=!1,n.renderOrder=t,n),In={transparent:!0,depthWrite:!1,side:Se,blending:Te},Ii={transparent:!0,depthWrite:!1,side:Se,blending:zn,blendSrc:bn,blendDst:ei},dn=class{constructor(t,{mitt:e,halv:i,fram:s=0,kod:r,tacker:a=!1,mer:o={},ordning:l=3}){this.c=t,this.mitt=e,this.u={uTid:Xe,uSynlig:{value:1},uMitt:{value:Yt()},uStor:{value:1},uHalv:{value:new St(...i)},uFram:{value:s},uH:{value:1},uPuls:{value:0},uA:{value:0},...o},this.nat=qe(new mt(new Ue(2,2),new dt({...a?Ii:In,uniforms:this.u,vertexShader:"uniform vec3 uMitt; uniform float uStor, uFram, uH; uniform vec2 uHalv; varying vec2 vP; void main() { vP = position.xy * uHalv; vec3 h = uH * vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), m = uMitt + normalize(cameraPosition - uMitt) * uFram * uStor; gl_Position = projectionMatrix * viewMatrix * vec4(m + (h * vP.x + u * vP.y) * uStor, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig, uPuls, uA; ${fn}
${r}`})),l)}folj(t,e){let i=this.c,s=this.u;i.plats(this.mitt[0],this.mitt[1],this.mitt[2],this.mitt[3]||0,s.uMitt.value),s.uStor.value=i.skalan,s.uH.value=i.spegel?-1:1,s.uSynlig.value=e,s.uPuls.value=i.puls||0,this.mer?.(t,s,i)}},ms=22,pn=class{constructor(t,{antal:e,punkter:i,bredd:s=[.3,.3],upp:r=!1,kod:a,mer:o={},ordning:l=3,tacker:c=!1}){this.c=t,this.punkter=i,this.P=Array.from({length:e},Yt);let u=new re,f=new Float32Array(ms*6),h=[];for(let d=0;d<ms;d++)f.set([d,r?0:-1,0,d,1,0],d*6),d<ms-1&&h.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2);u.setAttribute("position",new Rt(f,3)),u.setIndex(h),this.u={uTid:Xe,uSynlig:{value:1},uStor:{value:1},uP:{value:Array.from({length:ms},Yt)},uBredd:{value:new St(...s)},uPuls:{value:0},uFart:{value:0},...o},this.nat=qe(new mt(u,new dt({...c?Ii:In,uniforms:this.u,vertexShader:`uniform vec3 uP[${ms}]; uniform vec2 uBredd; uniform float uStor; varying vec2 vU; void main() { int i = int(position.x + 0.5); vec3 p = uP[i], a = uP[max(i - 1, 0)], b = uP[min(i + 1, ${ms-1})]; float s = position.x / ${ms-1}.0; vU = vec2(s, position.y); vec3 sida = ${r?"vec3(0.0, 1.0, 0.0)":"normalize(cross(b - a + vec3(1e-4, 0.0, 0.0), cameraPosition - p))"}; gl_Position = projectionMatrix * viewMatrix * vec4(p + sida * position.y * mix(uBredd.x, uBredd.y, s) * uStor, 1.0); }`,fragmentShader:`varying vec2 vU; uniform float uTid, uSynlig, uPuls, uFart; ${fn}
${a}`})),l)}folj(t,e){let i=this.c,s=this.P,r=this.u.uP.value,a=s.length;this.punkter(s,t,i),this.u.uStor.value=i.skalan,this.u.uSynlig.value=e,this.u.uPuls.value=i.puls||0,this.u.uFart.value=i.g||0;for(let o=0;o<ms;o++){let l=o/(ms-1)*(a-1),c=Math.min(a-2,Math.floor(l)),u=l-c,f=s[Math.max(0,c-1)],h=s[c],d=s[c+1],m=s[Math.min(a-1,c+2)],v=r[o];for(let g of["x","y","z"])v[g]=.5*(2*h[g]+(d[g]-f[g])*u+(2*f[g]-5*h[g]+4*d[g]-m[g])*u*u+(3*h[g]-f[g]-3*d[g]+m[g])*u*u*u)}this.mer?.(t,this.u,i)}},me=class{constructor(t,e){this.c=t,this.o=e;let i=this.n=e.antal,s=new tn;s.setAttribute("position",new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),s.instanceCount=i,this.p=new Ae(new Float32Array(i*4),4).setUsage(ve),this.f=new Ae(new Float32Array(i*4),4).setUsage(ve),s.setAttribute("iP",this.p),s.setAttribute("iF",this.f),this.d=Array.from({length:i},()=>({liv:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,t:1,r:.01,s:Math.random()*40,f:null})),this.farger=e.farg.map(r=>new ht(r)),this.nasta=0,this.v=Yt(),this.w=Yt(),this.nat=qe(new mt(s,new dt({...In,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec4 vF; void main() { vU = position.xy; vF = iF; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); p.xy += position.xy * iP.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec4 vF; void main() { float r = length(vU), a = vF.a > 0.5 ? (exp(-abs(vU.x) * 16.0) * exp(-abs(vU.y) * 3.4) + exp(-abs(vU.y) * 16.0) * exp(-abs(vU.x) * 3.4)) * smoothstep(1.0, 0.5, r) + exp(-r * r * 40.0) * 0.8 : exp(-r * r * 5.0) * smoothstep(1.0, 0.6, r); gl_FragColor = vec4(vF.rgb * a, 1.0); }"})),5)}folj(t,e){let{c:i,o:s,v:r,w:a}=this,o=i.skalan,l=this.p.array,c=this.f.array,u=s.slag;this.nasta-=t*(1+(s.gang??.6)*(i.g||0))*(1+3*(i.puls||0))*(s.nar?s.nar(i):1);let f=3;for(;this.nasta<=0&&f-- >0;){this.nasta+=s.var*jt(.4,1.6);let h=this.d.find(v=>v.liv<=0);if(!h)break;let d=s.ur[Math.floor(Math.random()*s.ur.length)],m=s.sprid??.05;if(u==="glimt"){if(!i.glimt(r,a))continue;h.x=r.x,h.y=r.y,h.z=r.z,h.vx=h.vy=h.vz=0,h.del=null}else{s.fran?s.fran(i,r):i.plats(d[0],d[1]+jt(-m,m),d[2]+jt(-m,m),d[3]+jt(-m,m),r),h.x=r.x,h.y=r.y,h.z=r.z;let v=s.fart??.3,g=Math.random()*6.28;h.vx=Math.cos(g)*v*jt(.2,1)*o,h.vz=Math.sin(g)*v*jt(.2,1)*o,h.vy=(s.upp??.5)*jt(.6,1.4)*o,s.bak&&(h.vx+=s.bak[0]*i.framat.z*o,h.vz+=-s.bak[0]*i.framat.x*o,h.vy+=s.bak[1]*o)}h.liv=1,h.t=(s.liv??1.6)*jt(.7,1.3),h.r=(s.stor??.018)*jt(.6,1.4)*o,h.f=this.farger[Math.floor(Math.random()*this.farger.length)]}this.d.forEach((h,d)=>{let m=d*4;if(h.liv<=0){l[m+3]=0;return}h.liv-=t/h.t;let v=s.tyngd??0;h.vy-=v*t*o,u==="glod"&&(h.vx+=Math.sin(i.t*2.3+h.s)*.5*t*o,h.vz+=Math.cos(i.t*1.9+h.s)*.4*t*o),h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t;let g=i.rot.position.y+.02;v&&h.y<g&&(h.y=g,s.studs?(h.vy*=-s.studs,h.vx*=.7,h.vz*=.7):(h.vy=0,h.vx=h.vz=0,h.liv=Math.min(h.liv,.25)));let p=$n(h.liv),x=u==="glimt"?Math.sin(p*Math.PI)**2:Math.min(1,(1-p)*8)*p**.7*(u==="glod"?.75+.25*Math.sin(i.t*13+h.s):1),b=(s.ljus??1.5)*x*e;l[m]=h.x,l[m+1]=h.y,l[m+2]=h.z,l[m+3]=h.r*(u==="glimt"?.5+.5*x:1),c[m]=h.f.r*b,c[m+1]=h.f.g*b,c[m+2]=h.f.b*b,c[m+3]=u==="glimt"?1:0}),this.p.needsUpdate=this.f.needsUpdate=!0}},dh=class{constructor(t){this.c=t;let e=96,i=[],s=[];for(let a=0;a<3;a++)for(let o=0;o<=e;o++){let l=a*(e+1)*2+o*2;i.push(o/e*6.283185,a,-1,o/e*6.283185,a,1),o<e&&s.push(l,l+1,l+2,l+1,l+3,l+2)}let r=new re;r.setAttribute("position",new Rt(new Float32Array(i),3)),r.setIndex(s),this.u={uKW:{value:new Ct},uSten:{value:new Float32Array(6)},uSynlig:{value:1},uPuls:{value:0},uStor:{value:1}},this.nat=qe(new mt(r,new dt({...In,uniforms:this.u,vertexShader:`uniform mat4 uKW; uniform float uStor; varying float vV, vS; flat varying int vK;
        vec3 plats(float x, float v) { const float ST = 0.35837, CT = 0.93358; float c = cos(x) * 1.25, s = sin(x) * 1.25; return (uKW * vec4(c * cos(v) - s * sin(v) * ST, 1.64 + c * sin(v) + s * cos(v) * ST, s * CT, 1.0)).xyz; }
        void main() { vV = position.x; vS = position.z; vK = int(position.y + 0.5); float v = vK == 0 ? 1.570796 : vK == 1 ? 0.523599 : 2.617994; vec3 p = plats(position.x, v), q = plats(position.x + 0.03, v), sida = normalize(cross(q - p, cameraPosition - p)); gl_Position = projectionMatrix * viewMatrix * vec4(p + sida * position.z * max(0.050 * uStor, distance(cameraPosition, p) * 0.0034), 1.0); }`,fragmentShader:`varying float vV, vS; flat varying int vK; uniform float uSten[6], uSynlig, uPuls;
        void main() { float d = abs(vS), linje = exp(-d * d * 26.0), sken = exp(-d * d * 4.5) * smoothstep(1.0, 0.7, d), b1 = mod(uSten[vK * 2] - vV, 6.283185), b2 = mod(uSten[vK * 2 + 1] - vV, 6.283185), k = exp(-b1 * 1.5) + exp(-b2 * 1.5);
          vec3 g = vec3(0.50, 1.0, 0.10); gl_FragColor = vec4(((g * 0.55 + (g * 1.5 + vec3(0.7)) * k * k) * linje + g * sken * (0.06 + 0.42 * k * k)) * uSynlig * (1.0 + uPuls), 1.0); }`})),3)}folj(t,e){let i=this.u,s=this.c;i.uKW.value.copy(s.KW),i.uStor.value=s.skalan,i.uSynlig.value=e,i.uPuls.value=s.puls||0,[62,236,150,338,28,205].forEach((r,a)=>i.uSten.value[a]=r*Math.PI/180+(s.minne.w||0)*[1,1,.86,.86,1.14,1.14][a])}},ph=class{constructor(t,e){this.c=t,this.vagar=e;let i=this.K=15,s=e.length,r=this.g=new re,a=[];this.p=new Rt(new Float32Array(s*i*6),3).setUsage(ve),this.q=new Rt(new Float32Array(s*i*6),3).setUsage(ve),this.s=new Rt(new Float32Array(s*i*4),2).setUsage(ve);for(let o=0;o<s;o++)for(let l=0;l<i-1;l++){let c=(o*i+l)*2;a.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",this.p),r.setAttribute("aT",this.q),r.setAttribute("aS",this.s),r.setIndex(a),this.bytt=e.map(()=>0),this.krok=e.map(()=>new Float32Array(i*3)),this.a=Yt(),this.b=Yt(),this.P=Array.from({length:i},Yt),this.u={uSynlig:{value:1},uStor:{value:1}},this.nat=qe(new mt(r,new dt({...In,uniforms:this.u,vertexShader:"attribute vec3 aT; attribute vec2 aS; uniform float uStor; varying vec2 vS; void main() { vS = aS; vec3 n = normalize(cross(aT, cameraPosition - position)); gl_Position = projectionMatrix * viewMatrix * vec4(position + n * aS.x * max(0.085 * uStor, distance(cameraPosition, position) * 0.005), 1.0); }",fragmentShader:"varying vec2 vS; uniform float uSynlig; void main() { float d = vS.x * vS.x; gl_FragColor = vec4((vec3(1.0) * exp(-d * 60.0) * 2.6 + vec3(0.30, 0.42, 1.0) * (exp(-d * 9.0) * 0.9 + exp(-d * 3.0) * 0.22) * smoothstep(1.0, 0.7, d)) * vS.y * uSynlig, 1.0); }"})),5)}folj(t,e){let{c:i,K:s,a:r,b:a}=this,o=this.P,l=this.p.array,c=this.q.array,u=this.s.array;this.u.uSynlig.value=e,this.u.uStor.value=i.skalan;let f=!1;this.vagar.forEach((h,d)=>{let m=h.kraft(i);this.bytt[d]-=t;let v=this.krok[d];if(this.bytt[d]<=0){this.bytt[d]=jt(.03,.09);for(let p=0;p<s*3;p++)v[p]=0;for(let p=(s-1)/2,x=1;p>=1;p=Math.floor(p/2),x*=.55)for(let b=0;b<s;b++)for(let y=0;y<3;y++)b%Math.max(1,Math.round(p))===0&&(v[b*3+y]+=jt(-1,1)*x*.13)}h.fran(i,r),h.till(i,a);let g=r.distanceTo(a);for(let p=0;p<s;p++){let x=p/(s-1),b=Math.sin(x*Math.PI)**.5*g;o[p].set(r.x+(a.x-r.x)*x+v[p*3]*b,r.y+(a.y-r.y)*x+v[p*3+1]*b*.5,r.z+(a.z-r.z)*x+v[p*3+2]*b)}for(let p=0;p<s;p++){let x=o[p],b=o[Math.max(0,p-1)],y=o[Math.min(s-1,p+1)];for(let S=0;S<2;S++){let E=((d*s+p)*2+S)*3;l[E]=x.x,l[E+1]=x.y,l[E+2]=x.z,c[E]=y.x-b.x,c[E+1]=y.y-b.y,c[E+2]=y.z-b.z;let w=((d*s+p)*2+S)*2;u[w]=S?1:-1,u[w+1]=m}}m>.01&&(f=!0)}),this.nat.visible=f&&e>.01,this.p.needsUpdate=this.q.needsUpdate=this.s.needsUpdate=!0}},Yp=(n,t)=>`void main() { float s = vU.x, q = vU.y, t = uTid, n = br(vec2(q * 2.6 + 5.0, s * 3.2 - t * 1.5)) * 0.6 + br(vec2(q * 7.0 + 11.0, s * 5.4 - t * 2.5)) * 0.4, f = br(vec2(q * 22.0 + 30.0, s * 4.6 - t * 3.1)) * 0.6 + br(vec2(q * 44.0, s * 8.0 - t * 4.6)) * 0.4, kant = smoothstep(1.0, 0.18, abs(q + (n - 0.5) * 0.5 * s)) * smoothstep(0.0, 0.05, s); ${t} gl_FragColor = vec4(${n} * uSynlig * (1.0 + 0.7 * uPuls), 1.0); }`,vr=(...n)=>{let t=n.map(e=>Array.isArray(e)?e:[e]);return(e,i,s)=>t.forEach((r,a)=>{r.length>1?s.plats(r[0],r[1],r[2],r[3],e[a]):s.mitten(r[0],e[a])})},$p=(n,t,e,i,s)=>{let r=[Yt(),0],a=Yt();return new pn(n,{antal:5,bredd:[.028,.06],ordning:3,punkter(o,l){n.plats(t,e,i,s,a),r[1]||(r[0].copy(a),r[1]=1);let c=1-Math.exp(-5.5*l),u=n.rot.position.y+.02;r[0].x+=(a.x-r[0].x)*c,r[0].z+=(a.z-r[0].z)*c;for(let f=0;f<5;f++){let h=f/4,d=h**.6;o[f].set(a.x+(r[0].x-a.x)*d,a.y+(u-a.y)*h,a.z+(r[0].z-a.z)*d)}},kod:"void main() { float s = vU.x, q = vU.y, l = sqrt(s + 0.02), k = br(vec2(q * 5.0 + 3.0, l * 30.0 - uTid * 8.0)) * 0.5 + br(vec2(q * 9.0 + 9.0, l * 60.0 - uTid * 16.0)) * 0.5; float a = smoothstep(0.36, 0.72, k + 0.22 * (1.0 - abs(q))) * smoothstep(1.0, 0.5, abs(q)); gl_FragColor = vec4(vec3(1.0, 0.68, 0.36) * a * 0.85 * uSynlig, 1.0); }"})},ke=(n,t,e={})=>new me(n,{slag:"glimt",antal:5,farg:t,ur:[[null,0,0,0]],var:.38,liv:.42,stor:.17,ljus:1.7,gang:.8,...e}),fh=(n,t)=>{let e=Math.floor(n.t*2.7+t*3.1),i=Math.sin(e*91.7+t*17.3)*43758.5453,s=i-Math.floor(i);return s>.55?(.35+.65*s)*(.6+.4*Math.sin(n.t*57+t)):0},W_=n=>{let t=n.folj.bind(n);return n.folj=(e,i)=>{t(e,i);let s=n.P,r=s[0],a=s[s.length-1],o=a.x-r.x,l=a.z-r.z,c=n.c.mot;n.u.uKant.value=$n(.14+1.6*Math.abs(o*c.z-l*c.x)/(Math.hypot(o,l)||1),.14,1)},n},j_={sot:n=>[new me(n,{slag:"glod",antal:10,farg:["#ff5a1c","#ff8a2a","#ff3a10"],ur:[["mage",0,1.2,.2],["bal",0,1.5,.25],["fotV",-.45,.25,.2],["fotH",.45,.25,.2]],sprid:.16,var:.24,liv:1.7,upp:.55,fart:.12,stor:.02,ljus:2.2})],hall:n=>[$p(n,"tak0",-.4,1.98,.1),$p(n,"tak2",.38,1.96,.1)],droppsten:n=>[new me(n,{slag:"dropp",antal:3,farg:["#bffff0"],ur:[["huvud",0,1.2,.14]],sprid:.01,var:1.5,liv:1.1,upp:0,fart:0,tyngd:2.4,stor:.03,ljus:1.6,gang:0})],narrguld:n=>[ke(n,["#fff0b0","#ffe07a"])],lapis:n=>[ke(n,["#ffd98a","#8fb0ff"],{var:.6,stor:.12})],rosen:n=>[new me(n,{slag:"glod",antal:8,farg:["#ff8fb6","#ffc2d8"],ur:[["bal",0,1.2,.1],["k3",0,.8,.1]],sprid:.35,var:.42,liv:2.4,upp:.22,fart:.06,stor:.02,ljus:1.3})],geod:n=>[ke(n,["#e2c6ff","#b983ff"],{var:.34,stor:.15})],is:n=>[new me(n,{slag:"snö",antal:14,farg:["#cfeeff","#8fd2ff"],ur:[["bal",0,1.2,0],["huvud",0,2.1,0],["handV",-.9,.7,0],["handH",.9,.7,0]],sprid:.28,var:.2,liv:2.2,upp:-.18,fart:.1,stor:.016,ljus:1.2})],amber:n=>[new me(n,{slag:"dropp",antal:4,farg:["#ffb14a","#ff8a1e"],ur:[["dropp1",0,.3,.05],["droppV",-.9,.25,.1],["droppH",.9,.25,.1]],sprid:.01,var:1.1,liv:1,upp:0,fart:0,tyngd:1.6,stor:.034,ljus:1.5,gang:0})],sulfur:n=>[new dn(n,{mitt:[null,0,.72,0],halv:[1.05,.85],ordning:3,tacker:!0,kod:"void main() { float t = uTid, y = (vP.y + 0.72) / 1.35, x = vP.x * (1.0 + 0.5 * y) + 0.26 * (br(vec2(vP.x * 2.6, y * 2.4 - t * 1.5)) - 0.5) * y; float n = br(vec2(x * 3.6 + 9.0, y * 2.0 - t * 1.35)) * 0.6 + br(vec2(x * 8.5, y * 3.8 - t * 2.4)) * 0.4, f = br(vec2(x * 19.0, y * 4.4 - t * 3.0)); float i = smoothstep(1.0, 0.25, abs(x)) * smoothstep(-0.02, 0.14, y) * pow(max(1.0 - y, 0.0), 1.2) * smoothstep(0.30, 0.86, n + 0.34 * (1.0 - y)) * (0.55 + 0.75 * f); gl_FragColor = vec4((mix(vec3(0.05, 0.11, 1.0), vec3(0.30, 0.16, 1.0), y) * i * 1.9 + vec3(0.35, 0.50, 1.0) * i * i * 0.55) * (1.0 + 0.5 * uPuls), clamp(i * 1.15, 0.0, 0.92)) * uSynlig; }"})],opal:n=>[ke(n,["#58ffd2","#5aa0ff","#ff6fd0","#ffe25a","#8dff5a"],{var:.22,stor:.14})],guldader:n=>[ke(n,["#fff2b8","#ffdf70"],{var:.22,antal:7,stor:.2,ljus:2})],emerald:n=>[ke(n,["#b8ffc8","#5dff8a"],{var:.42})],vismut:n=>[ke(n,["#ff8ae8","#7ae0ff","#ffe27a","#9aff9a"],{var:.26})],svartglas:n=>[ke(n,["#d6b8ff","#ffffff"],{var:.45,stor:.18})],vulkan:n=>[new me(n,{slag:"glod",antal:22,farg:["#ff7a1c","#ffb03a","#ff4a10"],ur:[["huvud",-.52,2.55,.05],["huvud",-.52,2.55,.05],["handH",1,.5,.3],["nedreH",.9,.9,.25]],sprid:.05,var:.085,liv:1.25,upp:1.05,fart:.42,tyngd:1,studs:.3,stor:.021,ljus:2.6})],rubin:n=>[ke(n,["#ffd0d6","#ff5a6a"],{var:.5})],nedslag:n=>{let t=Yp("c * i","float i = kant * (0.10 + 1.15 * n) * (0.25 + 1.15 * f) * pow(max(1.0 - s, 0.0), 0.75) * 2.1; vec3 c = mix(mix(vec3(1.0, 0.80, 0.42), vec3(1.0, 0.42, 0.05), smoothstep(0.0, 0.30, s)), vec3(0.62, 0.07, 0.01), smoothstep(0.35, 1.0, s));");return[new pn(n,{antal:4,bredd:[.5,.95],ordning:1.5,punkter:vr(["huvud",.7,.62,-.1],"huvud","mage",["mage",-1.55,3.05,-.1]),kod:t}),new pn(n,{antal:4,bredd:[.26,.34],punkter:vr("bal","armH0","armH1",["armH2",.02,3.6,-.05]),kod:t}),new pn(n,{antal:4,bredd:[.26,.34],punkter:vr("bal","armV0","armV1",["armV2",-2.2,2.05,0]),kod:t}),new me(n,{slag:"glod",antal:24,farg:["#ffb347","#ff7a1c","#ffe0a0"],ur:[["huvud",.46,.85,.2],["mage",-.47,1.82,0],["bal",0,1.2,0]],sprid:.3,var:.07,liv:.8,upp:.9,fart:.35,bak:[-1.4,.9],stor:.02,ljus:2.6})]},fulgurit:n=>[new ph(n,[{fran:(t,e)=>{t.plats("huvud",0,2.55,0,e),e.y+=3.4*t.skalan,e.x+=.5*t.skalan},till:(t,e)=>t.plats("huvud",0,2.45,.05,e),kraft:t=>$n((t.slag-1.15)*1.5,0,1.6)},{fran:(t,e)=>t.mitten("handV",e),till:(t,e)=>{t.mitten("handV",e),e.x-=.35*t.skalan*Math.sin(t.t*3),e.y=t.rot.position.y+.03,e.z+=.25*t.skalan},kraft:t=>.8*fh(t,0)},{fran:(t,e)=>t.mitten("handH",e),till:(t,e)=>{t.mitten("handH",e),e.x+=.35*t.skalan*Math.cos(t.t*2.6),e.y=t.rot.position.y+.03,e.z+=.2*t.skalan},kraft:t=>.8*fh(t,1)},{fran:(t,e)=>t.mitten("overV",e),till:(t,e)=>t.mitten("overH",e),kraft:t=>.65*fh(t,2)}])],brilliant:n=>{let t=new dn(n,{mitt:["bal",0,1.35,0],halv:[2.3,1.9],fram:.45,kod:`vec3 regn(float x) { return clamp(vec3(1.0 - abs(x - 0.02) * 3.6, 1.0 - abs(x - 0.42) * 3.4, 1.0 - abs(x - 0.82) * 3.2) + vec3(0.55 * smoothstep(0.80, 1.0, x), 0.0, 0.0), 0.0, 1.0); }
      void main() { vec2 a = vec2(-1.75, 1.70), b = vec2(-0.28, 0.48), d = normalize(b - a), p = vP - b; float l = dot(p, d), q = abs(p.x * d.y - p.y * d.x), st = step(l, 0.0) * smoothstep(-1.9, -0.6, l) * (exp(-q * q * 5200.0) * 1.1 + exp(-q * 34.0) * 0.12); vec2 e = vP - vec2(0.40, 0.18); float r = length(e), v = (atan(e.y, e.x) + 0.36) / 0.30 + 0.5; vec3 c = regn(1.0 - v) * smoothstep(0.0, 0.10, v) * smoothstep(1.0, 0.90, v) * smoothstep(0.02, 0.30, r) * exp(-r * 1.05) * smoothstep(1.85, 1.0, r) * (0.75 + 0.35 * br(vec2(v * 26.0, r * 2.0 - uTid * 0.4))); gl_FragColor = vec4((vec3(0.92, 0.97, 1.0) * st + c * 1.25) * uA * uSynlig, 1.0); }`});return t.mer=(e,i,s)=>{let r=(s.minne.s||0)*.8;i.uA.value=.3+.7*Math.max(0,Math.sin(r))**2+.5*(s.puls||0)},[t,ke(n,["#ffffff","#cfe6ff","#ffd0f0","#d0ffe6"],{var:.2,antal:7,stor:.22,ljus:2.2})]},uran:n=>[new dh(n),new me(n,{slag:"glod",antal:8,farg:["#b6ff2e","#e6ff8a"],ur:[["huvud",0,1.64,0]],sprid:.6,var:.35,liv:1.8,upp:.3,fart:.15,stor:.018,ljus:1.6})],moonstone:n=>[new me(n,{slag:"glod",antal:10,farg:["#cfe4ff","#8fb8ff"],ur:[["bal",0,.9,0],["huvud",0,2,0],["mane3V",-1.38,1.06,.1],["mane3H",1.38,.8,.1]],sprid:.35,var:.32,liv:2.6,upp:.16,fart:.05,stor:.017,ljus:1.4})],stjarnsafir:n=>{let t=new dn(n,{mitt:["huvud",0,1.82,0],halv:[.72,.72],fram:.52,ordning:4,kod:"void main() { float r = length(vP), s = 0.0; for (int i = 0; i < 3; i++) { float v = float(i) * 1.0471976 + uA; vec2 d = vec2(cos(v), sin(v)); float q = abs(dot(vP, vec2(-d.y, d.x))), l = abs(dot(vP, d)); s += exp(-q * 90.0) * exp(-l * 2.9) * 1.1 + exp(-q * 24.0) * exp(-l * 4.6) * 0.32; } float f = smoothstep(0.70, 0.30, r); gl_FragColor = vec4((vec3(0.55, 0.68, 1.0) * s + vec3(0.7, 0.8, 1.0) * exp(-r * r * 90.0) * 0.35) * f * uSynlig * (0.80 + 0.20 * sin(uTid * 1.6) + 0.8 * uPuls), 1.0); }"});return t.mer=(e,i,s)=>i.uA.value=.5236+.12*Math.sin(s.t*.5)+s.titt.x*.3,[t,ke(n,["#c8d6ff","#7f9bff"],{var:.5})]},norrsken:n=>[W_(new pn(n,{antal:7,upp:!0,bredd:[1.75,1.75],ordning:3,mer:{uKant:{value:1}},punkter:vr("armV2","armV1","armV0",["huvud",0,1.3,.1],"armH0","armH1","armH2"),kod:"uniform float uKant; void main() { float s = vU.x, h = vU.y, t = uTid, v = br(vec2(s * 6.0 + t * 0.22, t * 0.13)), st = br(vec2(s * 34.0 + v * 4.0, t * 0.40)), fin = br(vec2(s * 96.0 + v * 6.0, t * 0.9)), hojd = 0.38 + 0.62 * br(vec2(s * 10.0 - t * 0.24, 3.0)) * smoothstep(-0.1, 0.35, s) * smoothstep(1.1, 0.65, s), y = h / hojd; float i = smoothstep(0.0, 0.05, h) * pow(max(1.0 - y, 0.0), 1.5) * (0.16 + 1.5 * st * st) * (0.65 + 0.6 * fin) * smoothstep(0.0, 0.07, s) * smoothstep(1.0, 0.93, s); gl_FragColor = vec4(mix(mix(vec3(0.06, 1.0, 0.72), vec3(0.16, 0.72, 1.0), smoothstep(0.10, 0.45, y)), vec3(0.58, 0.18, 1.0), smoothstep(0.35, 0.85, y)) * i * 1.55 * uKant * uSynlig * (1.0 + uPuls), 1.0); }"}))],saturnit:n=>{let t=Il(Xe,"#ff9a7a",Fu,n);return qe(t,3),[{nat:t,folj(e,i){t.material.uniforms.uSynlig.value=i}}]},komet:n=>[new pn(n,{antal:7,bredd:[.4,.3],ordning:3,punkter:vr(["huvud",.1,2.3,.04],["is0",.29,1.66,.04],["is2",.32,1.28,.04],["is4",.25,.98,.04],["is6",.05,.73,.04],["is7",-.32,.56,.04],["is12",-1.05,.48,.04]),kod:Yp("c * i","float i = kant * (0.14 + 1.05 * n) * (0.35 + 1.05 * f) * pow(max(1.0 - s, 0.0), 0.55) * 1.55 + kant * exp(-s * 7.0) * 0.35; vec3 c = mix(vec3(0.62, 0.90, 1.0), vec3(0.10, 0.34, 1.0), smoothstep(0.05, 0.85, s));")}),new me(n,{slag:"snö",antal:26,farg:["#e4f6ff","#9fd8ff","#6fb4ff"],ur:[["is4",.35,1.07,0],["is7",-.09,.64,.05],["is10",-.58,.52,.1],["is12",-.74,.52,0]],sprid:.1,var:.055,liv:1.1,upp:-.05,fart:.16,stor:.017,ljus:2})],safir:n=>[new me(n,{slag:"dropp",antal:20,farg:["#9fc4ff","#5a8cff","#dfeaff"],ur:[["skum",0,0,0]],fran:(t,e)=>t.vagen.kam(e).applyMatrix4(t.KW),var:.11,liv:1.1,upp:.5,fart:.35,tyngd:2,stor:.024,ljus:1.6})],tomrum:n=>[new me(n,{slag:"glod",antal:18,farg:["#b78cff","#e6d8ff","#7a4bff"],ur:[["berg2",-.9,1.2,.2],["berg6",.1,2.9,.1],["berg12",1,1.1,.2],["berg15",0,.5,.2]],sprid:.3,var:.12,liv:2,upp:.12,fart:.2,stor:.016,ljus:1.6})],gryning:n=>[new dn(n,{mitt:[null,0,1.82,.02],halv:[1.15,1.55],ordning:3,kod:"void main() { float x = abs(vP.x), y = vP.y, k = 0.94 + 0.06 * sin(uTid * 7.0); gl_FragColor = vec4((vec3(1.0, 0.97, 0.88) * exp(-x * 60.0) * smoothstep(1.30, 0.55, abs(y)) * 2.0 + vec3(1.0, 0.80, 0.42) * (exp(-x * 11.0) * exp(-y * y * 1.7) * 0.70 + exp(-(x * x * 5.0 + y * y * 2.6)) * 0.26)) * k * uSynlig * (1.0 + 0.9 * uPuls), 1.0); }"}),new me(n,{slag:"glod",antal:20,farg:["#ffe9b0","#ffc45a","#ffffff"],ur:[["hand1V",-1.45,3.05,.09],["hand1H",1.45,3.09,.09],[null,0,1.8,.1]],sprid:.06,var:.075,liv:1,upp:.8,fart:.5,stor:.019,ljus:2.6})],kollaps:n=>[new dn(n,{mitt:[null,0,1.52,.02],halv:[1.3,1.05],tacker:!0,ordning:3,kod:`void main() { const float C = 0.9925, S = 0.1219; vec2 p = vec2(vP.x * C + vP.y * S, vP.y * C - vP.x * S); float t = uTid, r = length(p), a = atan(p.y, p.x), upp = smoothstep(-0.25, 0.35, p.y / max(r, 1e-3));
      vec2 q = vec2(p.x, p.y / 0.205); float R = length(q), v = atan(q.y, q.x) / 6.283185 + 0.5; // skivan, sedd snett
      float w = t * 0.10 / max(R, 0.3), kr = br(vec2(R * 46.0, 3.0)) * 0.5 + br(vec2(R * 17.0, 9.0)) * 0.5, st = br3(vec3(cos((v + w) * 6.283185) * 5.0 + 9.0, sin((v + w) * 6.283185) * 5.0 + 9.0, R * 9.0)), skiva = smoothstep(0.40, 0.52, R) * pow(max(1.0 - (R - 0.45) / 0.72, 0.0), 1.5) * (0.35 + 0.95 * kr) * (0.55 + 0.75 * st) * smoothstep(1.17, 1.0, R);
      skiva *= p.y > 0.0 ? smoothstep(0.37, 0.40, r) : 1.0;                                                                                     // bakom hålet syns den inte
      float bk = r - 0.375, kr2 = br(vec2(r * 70.0, 5.0)), bage = smoothstep(0.0, 0.018, bk) * (exp(-bk * mix(24.0, 9.5, upp)) * (0.50 + 0.65 * kr2) * mix(0.75, 1.0, upp)) * smoothstep(0.42, 0.20, bk), ring = exp(-bk * bk * 9000.0) * 1.3;  // ljuset bakom hålet böjs runt det
      float i = max(skiva * 1.45, bage * 1.25) + ring, d = 1.0 - 0.50 * clamp(p.x, -1.0, 1.0); vec3 c = mix(vec3(0.95, 0.36, 0.13), vec3(1.0, 0.86, 0.70), clamp(i * 0.75, 0.0, 1.0)) * i * d * (1.0 + 0.6 * uPuls);
      float kant = smoothstep(1.30, 1.0, abs(vP.x)) * smoothstep(1.05, 0.8, abs(vP.y)), svart = smoothstep(0.385, 0.360, r); float tack = max(svart, clamp(i * 0.55, 0.0, 0.9)) * kant; gl_FragColor = vec4(c * kant, tack) * uSynlig; }`}),new me(n,{slag:"glod",antal:18,farg:["#ffb08a","#ffd8c0","#ff7a4a"],ur:[["handV",-1.07,.66,.2],["handH",1.07,2.38,.2],["spiral4V",-1.05,1.43,.2],["spiral4H",1.06,1.61,.2]],sprid:.14,var:.1,liv:.9,upp:.05,fart:.35,stor:.016,ljus:2.2})],...Up,...Op,...Xp};function Kp(n){let t=j_[n.id];if(!t)return null;let e=t(n);return{alla:e,folj(i,s,r=1){for(let a of e){let o=r<1&&a.nat.material.blending===Te?s*r:s;a.nat.visible=o>.01,o>.01&&a.folj(i,o)}},syns(i){if(!i)for(let s of e)s.nat.visible=!1},slut(){for(let i of e)i.nat.removeFromParent(),i.nat.geometry.dispose(),i.nat.material.dispose()}}}var Zp=(n,t,e)=>n<t?t:n>e?e:n,Jp=.94,gr=24,yr=new Map,fS=new Ct,va=new Map;function X_(n,t){let e=n+(t.liten?".s":"");return va.has(e)||va.set(e,Bu(n,t).catch(i=>{throw va.delete(e),i})),va.get(e)}function dS(){Pp();for(let n of va.values())n.then(t=>t.slut()).catch(()=>{});va.clear();for(let n of yr.values())n.dispose();yr.clear()}function pS(n){yr.get(n)?.dispose(),yr.delete(n)}function Y_(n,t){if(yr.has(t))return yr.get(t);let e=n.delar[0].geometri,i=e.index.array,s=new Uint8Array(e.attributes.position.count);n.delar.forEach((a,o)=>{for(let l=a.fran;l<a.fran+a.antal;l++)s[i[l]]=o});let r=new re;for(let a of["position","normal","uv"])r.setAttribute(a,e.attributes[a]);return r.setAttribute("aDel",new Rt(s,1)),r.setIndex(e.index),yr.set(t,r),r}function $_(n,t,e=""){n.uniforms.uDel={value:t},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aDel; uniform mat4 uDel[${gr}]; varying mat3 vDelR; varying vec3 vVarld;`).replace("#include <beginnormal_vertex>","mat4 dm = uDel[int(aDel + 0.5)]; mat3 dr = mat3(normalize(dm[0].xyz), normalize(dm[1].xyz), normalize(dm[2].xyz)); vDelR = dr; vec3 objectNormal = dr * normal;").replace("#include <begin_vertex>","vec3 transformed = (dm * vec4(position, 1.0)).xyz; vVarld = transformed;").replace("inverse(modelViewMatrix)","inverse(modelViewMatrix * dm)"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying mat3 vDelR; varying vec3 vVarld;
#define TILL_VY(v) (normalMatrix * (vDelR * (v)))
${e}`).replace("#include <normal_fragment_maps>","vec3 nVarld = normalize(vDelR * (texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0)); normal = normalize(normalMatrix * nVarld);").replace("normal = normalize(TILL_VY(nObj));","vec3 nVarld = normalize(vDelR * nObj); normal = normalize(normalMatrix * nVarld);")}function K_(n,t,e,i,s){let r=n.onBeforeCompile;n.onBeforeCompile=(a,o)=>{r.call(n,a,o),Object.assign(a.uniforms,t.uniform,i),$_(a,e,`${Vs} ${oo} uniform vec4 uEgen; uniform vec3 uEgenFarg, uEgenAura; uniform float uSynlig, uGrund, uUt;`),a.fragmentShader=a.fragmentShader.replace("float puls =",`
        // Andras ljus: det som finns på kartan minus det jag själv lyser med.
        outgoingLight *= uGrund;
        { vec2 lp = ljusUv(vVarld.xz + nVarld.xz * uUt + vec2(0.0, uUt * 0.35)); vec4 L = texture2D(tLjus, lp); vec4 D = texture2D(tRikt, lp); L.rgb /= 1.0 + 0.05 * uUt * max(vVarld.y - 1.5, 0.0);
          vec3 mitt = uEgenFarg * lampa(length(vVarld.xz - uEgen.xy), uEgen.z, uEgen.w) + uEgenAura;
          vec3 andra = max(L.rgb - mitt, 0.0); float lu = max(L.a, 1e-3);
          vec3 rl = normalize(vec3(D.x / lu, 0.35, D.y / lu)); float w = max(dot(nVarld, rl) * 0.8 + 0.2, 0.0);
          outgoingLight += diffuseColor.rgb * andra * w * skugga * 1.1;
          // Golvet kastar tillbaka mitt eget ljus underifrån.
          outgoingLight += diffuseColor.rgb * mitt * (0.10 + 0.34 * max(-nVarld.y, 0.0)) * skugga; }
        outgoingLight *= uSynlig;
        float puls =`)},n.customProgramCacheKey=()=>"coro-grotta-5"+(s?"n":""),n.needsUpdate=!0}var Z_=(n,t=[new ht(1,1,1)])=>new dt({depthTest:!1,depthWrite:!1,blending:Vn,uniforms:{uDel:{value:n},uK:{value:0},uF:{value:Array.from({length:5},(e,i)=>{let s=t[Math.min(i,t.length-1)];return s.clone().multiplyScalar(1/Math.max(s.r,s.g,s.b,.001))})},uN:{value:t.length}},vertexShader:`attribute float aDel; varying vec3 vO; uniform mat4 uDel[${gr}]; void main() { vO = position; gl_Position = projectionMatrix * viewMatrix * uDel[int(aDel + 0.5)] * vec4(position, 1.0); }`,fragmentShader:"varying vec3 vO; uniform float uK, uN; uniform vec3 uF[5]; void main() { float q = clamp(0.5 + vO.x * 0.62 + 0.08 * sin(vO.y * 9.0), 0.0, 0.9999) * (uN - 1.0); int i = int(q); gl_FragColor = vec4(mix(uF[i], uF[i < 4 ? i + 1 : 4], q - float(i)) * uK, 1.0); }"}),J_=n=>new dt({depthTest:!1,depthWrite:!1,blending:zn,blendSrc:bn,blendDst:bn,uniforms:{uDel:{value:n},uF:{value:new ht(1,0,0)}},vertexShader:`attribute float aDel; uniform mat4 uDel[${gr}]; void main() { gl_Position = projectionMatrix * viewMatrix * uDel[int(aDel + 0.5)] * vec4(position, 1.0); }`,fragmentShader:"uniform vec3 uF; void main() { gl_FragColor = vec4(uF, 1.0); }"}),mh=class{constructor(t,e,i,s=null,r=void 0){this.c=e,this.matriser=Array.from({length:gr},()=>new Ct),this.delar=e.info.delar.map(c=>e.led[c.namn].userData.nat),this.aura=s;let a=Y_(e.info,i),o=e.vagen?e.vagen.form(a):a,l=(c,u=t)=>(c.frustumCulled=!1,c.matrixAutoUpdate=c.matrixWorldAutoUpdate=!1,u.add(c),c);if(this.nat=l(new mt(o,e.mat)),this.nat.renderOrder=2,this.alla=[this.nat],e.linje){let c=this.linje=e.linje.clone();c.uniforms.uDel={value:this.matriser},c.vertexShader=c.vertexShader.replace("void main()",`attribute float aDel; uniform mat4 uDel[${gr}]; void main()`).replace("modelViewMatrix * vec4","viewMatrix * uDel[int(aDel + 0.5)] * vec4").replace("normalMatrix * normal","mat3(viewMatrix) * mat3(uDel[int(aDel + 0.5)]) * normal");let u=l(new mt(o,c));u.renderOrder=2,this.alla.push(u)}if(this.skivor=(e.skivor||[]).map(c=>{let u=Zd(l(new mt(c.geometry,c.material)),c),f=c.material.uniforms;return u.renderOrder=c.renderOrder,this.alla.push(u),f.uStor&&(f.uStor.value=s?.86:.78,f.uLjus.value=s?.8:.62),[c,u]}),s&&(this.mask=l(new mt(o,Z_(this.matriser,r)),s),this.alla.push(this.mask)),e.ny){let c=new mt(o,J_(this.matriser)),u=new ks;c.frustumCulled=!1,c.layers.enable(1),c.matrixAutoUpdate=c.matrixWorldAutoUpdate=u.matrixWorldAutoUpdate=!1,u.add(c),e.maskrot=u,e.maskmat=c.material;let f=Ju(e.info);if(f)for(let h of[this.mask?.material,c.material])h&&(h.vertexShader=h.vertexShader.replace("gl_Position = projectionMatrix",`if (aDel > ${f}) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; } gl_Position = projectionMatrix`));if(Yl.has(e.info.id))for(let h of[this.mask?.material,c.material])h&&(h.side=Se);for(let h of[this.mask?.material,c.material])h&&(h.vertexShader=qu(e.info,h.vertexShader));this.vanda=[this.nat,this.mask,c].filter(Boolean),this.egna=Kp(e),this.egna?.alla.forEach(h=>t.add(h.nat))}}folj(t=1,e=.016,i=1,s=1){if(this.c.varld)this.c.varld(this.matriser);else{this.c.rot.updateMatrixWorld(!0);for(let r=0;r<this.delar.length;r++)this.matriser[r].copy(this.delar[r].matrixWorld)}for(let[r,a]of this.skivor)a.matrixWorld.copy(r.matrixWorld),a.material.uniforms.uSynlig.value=t;if(this.linje&&(this.linje.uniforms.uSynlig.value=t),this.syns(t>.01),this.c.bakvand!==void 0)for(let r of this.vanda)r.matrixWorld.elements[10]=this.c.bakvand?-1:1;this.egna&&(i>.01||t<=.01?this.egna.folj(e,t*i,s):this.egna.syns(!1))}syns(t){for(let e of this.alla)e.visible=t;t||this.egna?.syns(!1)}lys(t){this.mask&&(this.mask.material.uniforms.uK.value=Math.min(1,t/1.6),this.mask.visible=t>.01)}slut(){for(let t of this.alla)t.removeFromParent();this.linje?.dispose(),this.mask?.material.dispose(),this.c.maskmat?.dispose(),this.egna?.slut()}},Qp=class{constructor(t=96){let e=this.g=new tn;e.setAttribute("position",new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=(s,r)=>{let a=new Ae(new Float32Array(t*r),r).setUsage(ve);return e.setAttribute(s,a),a};this.m=[i("iM0",4),i("iM1",4),i("iM2",4)],this.f=i("iFarg",4),this.d=i("iData",4),this.g2=i("iArg",2),this.max=t,this.n=0,this.mat=new dt({transparent:!0,depthWrite:!1,side:Se,blending:Te,uniforms:{uTid:Xe},vertexShader:`attribute vec4 iM0, iM1, iM2, iFarg, iData; attribute vec2 iArg; varying vec2 vUv, vArg; varying vec4 vF, vD;
        void main() { vUv = position.xy; vF = iFarg; vD = iData; vArg = iArg; vec4 p = vec4(position.xy * iData.xy * 2.6, 0.0, 1.0);
          vec3 w = vec3(dot(iM0, p), dot(iM1, p), dot(iM2, p)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:Hl.replace(/uniform vec3 uFarg;[^\n]*\n/,`varying vec4 vF, vD; varying vec2 vArg; uniform float uTid;
        #define uFarg vF.rgb
        #define uStyrka vF.a
        #define uHalv vD.xy
        #define uBlink vD.z
        #define uEld min(mod(vD.w, 2.0), 1.0)
        #define uVisir step(1.99, vD.w)
        #define uArg vArg
`)}),this.nat=new mt(e,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=6}borja(){this.n=0}lagg(t,e){if(this.n>=this.max)return;let i=this.n++*4,s=t.matrixWorld.elements,r=t.material.uniforms,a=this.m[0].array,o=this.m[1].array,l=this.m[2].array,c=this.f.array,u=this.d.array;a[i]=s[0],a[i+1]=s[4],a[i+2]=s[8],a[i+3]=s[12],o[i]=s[1],o[i+1]=s[5],o[i+2]=s[9],o[i+3]=s[13],l[i]=s[2],l[i+1]=s[6],l[i+2]=s[10],l[i+3]=s[14];let f=r.uFarg.value;c[i]=f.r,c[i+1]=f.g,c[i+2]=f.b,c[i+3]=r.uStyrka.value*e,u[i]=r.uHalv.value.x,u[i+1]=r.uHalv.value.y,u[i+2]=r.uBlink.value,u[i+3]=(r.uVisir.value>.5?2:0)+Math.min(.98,r.uEld.value);let h=this.g2.array,d=r.uArg.value;h[i/2]=d.x,h[i/2+1]=d.y}fritt(t,e,i,s,r,a,o,l,c,u,f,h,d=0,m=1){if(this.n>=this.max)return;let v=this.n++*4,g=Math.cos(s),p=Math.sin(s),x=this.m[0].array,b=this.m[1].array,y=this.m[2].array,S=this.f.array,E=this.d.array;x[v]=g,x[v+1]=0,x[v+2]=p,x[v+3]=t,b[v]=0,b[v+1]=1,b[v+2]=0,b[v+3]=e,y[v]=-p,y[v+1]=0,y[v+2]=g,y[v+3]=i,S[v]=o,S[v+1]=l,S[v+2]=c,S[v+3]=u,E[v]=r,E[v+1]=a,E[v+2]=f,E[v+3]=Math.min(.98,h);let w=this.g2.array;w[v/2]=d,w[v/2+1]=m}klar(){this.g.instanceCount=this.n;for(let t of[...this.m,this.f,this.d,this.g2])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}slut(){this.g.dispose(),this.mat.dispose()}},qp=class{constructor(t=160){let e=this.g=new tn;e.setAttribute("position",new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=(s,r)=>{let a=new Ae(new Float32Array(t*r),r).setUsage(ve);return e.setAttribute(s,a),a};this.p=i("iP",4),this.f=i("iF",4),this.max=t,this.n=0,this.mat=new dt({transparent:!0,depthWrite:!1,depthTest:!0,blending:Te,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec4 vF; void main() { vU = position.xy; vF = iF; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); p.xy += position.xy * iP.w; if (cameraPosition.y > 0.0) p.z += iP.w * 0.55; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec4 vF; void main() { float d = length(vU); float a = max(1.0 - d, 0.0); a = a * a * (0.35 + 0.65 * a); if (vF.a > 1.5) { a = smoothstep(1.0, 0.92, d) * smoothstep(0.80, 0.92, d); } gl_FragColor = vec4(vF.rgb * a, 1.0); }"}),this.nat=new mt(e,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=5}borja(){this.n=0}lagg(t,e,i,s,r,a,o,l=1){if(this.n>=this.max)return;let c=this.n++*4,u=this.p.array,f=this.f.array;u[c]=t,u[c+1]=e,u[c+2]=i,u[c+3]=s,f[c]=r,f[c+1]=a,f[c+2]=o,f[c+3]=l}klar(){this.g.instanceCount=this.n;for(let t of[this.p,this.f])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}slut(){this.g.dispose(),this.mat.dispose()}},tm=class{constructor(t,e,i,s=null){this.scen=t,this.ljus=e,this.aura=s,this.x=i.x||0,this.z=i.z||0,this.y=0,this.v=i.v||0,this.fart=0,this.mx=this.x,this.mz=this.z,this.mv=this.v,this.vx=this.vz=0,this.synlig=0,this.tryck=0,this.glans=1,this.slocknad=this.skakad=this.tand=this.fredad=0,this.sjunk=null,this.vill=1,this.steg_=0,this.djup=0,this.byt(i)}byt(t){let e=pp(t.raritet,t.renhet??50);this.id=t.id,this.namn=t.namn,this.raritet=e.n,this.renhet=t.renhet??50,this.niva=t.niva??1,this.bot=!!t.bot,this.R=e.R,this.styrka=e.styrka*(Ki[t.art]?.aura.styrka??1)**.5,this.farg=Ki[t.art]?new ht(Ki[t.art].ton):e.rgb,this.auran=Ki[t.art]?fp(t.art):null,this.typ=e.typ,this.kraft=hp(this.renhet,e.n),this.makt=gp(e.n,this.renhet),this.art!==t.art?(this.art=t.art,this.utl=this.sjunk=null,this.fredad=0,this.slapp3d()):this.coro?.styrka(this.renhet,this.raritet)}ladda(t,e=!0){if(this.laddar||this.coro)return;this.laddar=!0;let i=this.art,s=i;t=wh(i,t);let r=e?this.fotot(s,t):null;X_(s,{liten:e,bas:t}).then(()=>Bu(s,{liten:e,bas:t,renhet:this.renhet,klass:this.raritet})).then(async a=>(await Promise.race([r,new Promise(o=>setTimeout(o,1500))]),a)).then(a=>{if(this.laddar=!1,this.borta||i!==this.art){a.slut();return}if(a.styrka(this.renhet,this.raritet),this.egen={uEgen:{value:new Gt},uEgenFarg:{value:new ht},uEgenAura:{value:new ht(0,0,0)},uSynlig:{value:1},uGrund:{value:1},uUt:{value:0}},this.kropp=new mh(this.scen,a,s,this.aura,this.auran?.farger),this.nat=this.kropp.nat,K_(a.mat,this.ljus,this.kropp.matriser,this.egen,!e),!a.ny)for(let o of a.ogon)o.position.z+=.2;r&&this.kla(a,r,t),this.coro=a,this.fram=0,this.emote_&&(a.gor(this.emote_),this.emote_=null)}).catch(a=>{this.laddar=!1,this.trasig=(this.trasig||0)+1,this.trasig<3&&!this.borta?setTimeout(()=>this.ladda(t,e),3e3):console.warn("gestalt: "+a.message)})}fotot(t,e){return Cp(t,e).catch(i=>(console.warn("Grottans foto",t,i.message),null))}kla(t,e,i,s=0){e.then(r=>{this.coro===t&&(r?(this.nat.material=this.yta=Fp(t,r,this.ljus,this.kropp.matriser,this.egen),t.kanSpeglas=!0,t.ytan=this.yta,r.nat&&(this.nat.geometry=r.nat)):s<5&&setTimeout(()=>{this.coro===t&&this.kla(t,this.fotot(this.art,i),i,s+1)},4e3*2**s))})}slapp3d(){this.coro&&(this.yta?.dispose(),this.yta=null,this.kropp.slut(),this.coro.slut(),this.coro=this.kropp=this.nat=null)}drabbas(t,e,i){return e<3||this.fredad>0||this.hackar?(this.skakad=1,this.coro?.traffad?.("emot",t),"emot"):(this.sjunk={t:0,sek:Math.min(3.9,1.5+.26*(e-3))*(.86+.24*i)},this.fredad=this.sjunk.sek+7,this.utl=null,this.coro?.traffad?.("sjunk",t,this.sjunk.sek),"sjunk")}kansla(t){let e=this.sjunk,i=this.T=(this.T||0)+t;this.fredad=Math.max(0,this.fredad-t);let s=0;if(e){e.t+=t*(this.fart>.5?2.4:1);let r=Zp((e.t-e.sek)/.9,0,1),a=Zp(e.t/.2,0,1);s=a*a*(3-2*a)*(1-r*r*(3-2*r)),r>.05&&r<.8&&(s=Math.min(1,s+.45*Math.max(0,Math.sin(r*15.7)))),r>=1&&(this.sjunk=null)}this.slocknad=s,this.skakad=this.skakad>.01?this.skakad*Math.exp(-2.6*t):0,this.tand=this.tand>.01?this.tand*Math.exp(-1.5*t):0,this.glans=(1-.96*s)*(1-.55*this.skakad*(.5+.5*Math.sin(i*15)))*(1+.8*this.tand)}emote(t){if(t==="aura"){this.slocknad>.3||this.utlos();return}this.utl||(t==="skydda"&&Ki[this.art]&&this.skoldUpp(),this.coro?this.coro.gor(t):this.emote_=t)}skoldUpp(){this.skold||(this.skold=wp(this.farg.clone(),Xe),this.scen.add(this.skold)),this.skoldT=0}skoldning(t){let e=this.skold,i=this.skoldT+=t,s=e.material.uniforms;if(i>1.3){e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),this.skold=null;return}let r=Math.min(1,i/.24),a=Math.max(0,Math.min(1,(i-.92)/.36));e.visible=this.synlig>.3,e.position.set(this.x,this.y+1,this.z),e.rotation.y=this.v-Math.PI/2,e.scale.setScalar(1.12),s.uFarg.value.copy(this.farg),s.uPa.value=1-(1-r)**3,s.uKross.value=a,s.uRing.value=(i-.2)*3.4}utlos(){this.utl||(this.utl=new Wl(this.raritet,this.renhet),this.coro?.gor("aura",this.utl.sek))}get valde(){let t=this.utl,e=this.R*.46*(.4+.6*this.synlig)*(1-.92*this.slocknad)*(1+.14*this.tand);return t&&t.efter>0?e+(Math.max(e,t.nar*.95)-e)*t.ut:e}get dampad(){return this.utl?1-.72*this.utl.samla:1}rora(t,e){this.skold&&this.skoldning(t);let i=this.coro;if(!i)return;if(this.fram=Math.min(1,this.fram+t*2.5),i.ny){i.fart=this.fart/Jp;let u=Math.cos(this.v+(i.strid?.tur?.vrid||0));i.lutning=.24*(i.vagen?u:Math.max(0,u)),i.hall=this.v}else i.fart=this.fart*.52;i.steg(t),!i.ny&&i.led.kropp&&i.lage!=="falla"&&(i.led.kropp.rotation.x-=.26*Math.max(0,Math.cos(this.v))),i.rot.position.set(this.x,this.y,this.z),i.rot.rotation.y=this.v,i.rot.scale.multiplyScalar(Jp);let s=this.egen,r=this.synlig*this.fram,a=this.renhet/100,o=Math.max(1-(this.tryckt||0),.42);this.kropp.folj(r,t,1,1-.8*this.slocknad),s.uEgen.value.set(this.x,this.z,this.R,this.typ),s.uEgenFarg.value.copy(this.farg).multiplyScalar(this.styrka*this.synlig*this.dampad*i.slag*o*this.glans),s.uEgenAura.value.copy(this.farg).multiplyScalar((this.utl?.ut||0)*(this.utl?.styrka||0)*(this.raritet>8?.14:.38)*this.synlig*o),s.uSynlig.value=r,s.uGrund.value=.62+.4*a;let l=this.utl,c=l?Math.max(this.kraft*(1-.8*l.samla),l.ut*(.62+.055*l.n+.45*l.k)):this.kraft;this.kropp.lys(c*r*(this.auran?.styrka??1)*(1+.9*(i.puls||0))*(1-.74*this.tryck)*this.glans),this.glans<.98&&i.u?.uGlodStyrka&&(i.u.uGlodStyrka.value*=this.glans);for(let u of i.ogon)this.slocknad>.01&&(u.material.uniforms.uBlink.value=Math.max(u.material.uniforms.uBlink.value,this.slocknad)),e.lagg(u,r*(1.25+(l?.9*l.ut:0))*(1-.9*this.slocknad))}slut(){this.borta=!0,this.skold&&(this.skoldT=9,this.skoldning(0)),this.slapp3d()}};export{Yf as a,Gn as b,nn as c,Se as d,Vn as e,Es as f,Te as g,zn as h,ns as i,bn as j,ei as k,ws as l,Pa as m,Fa as n,ti as o,Ke as p,zi as q,Ln as r,li as s,Ha as t,Mi as u,Hn as v,Jr as w,ve as x,Qo as y,St as z,_n as A,Gt as B,Pn as C,Ze as D,D as E,Bi as F,Ua as G,Ct as H,Wn as I,ht as J,as as K,Rt as L,re as M,mt as N,dt as O,Cn as P,Ue as Q,al as R,ol as S,qn as T,Af as U,ks as V,Kr as W,Na as X,Ba as Y,Ae as Z,cl as _,Ff as $,If as aa,Ps as ba,Uf as ca,Df as da,dl as ea,Lf as fa,Of as ga,Hf as ha,tn as ia,Vf as ja,Gf as ka,jf as la,Fu as ma,Z3 as na,Dl as oa,Pl as pa,Xe as qa,Ny as ra,Hs as sa,Hy as ta,Db as ua,Lb as va,Vy as wa,Nu as xa,Wy as ya,Hl as za,Bu as Aa,Yu as Ba,mM as Ca,gM as Da,vM as Ea,Tp as Fa,xM as Ga,yM as Ha,fn as Ia,e_ as Ja,hp as Ka,fp as La,op as Ma,lp as Na,i_ as Oa,s_ as Pa,pp as Qa,mp as Ra,Vs as Sa,dp as Ta,vp as Ua,xp as Va,ju as Wa,yp as Xa,Zb as Ya,Jb as Za,Qb as _a,qb as $a,_p as ab,bp as bb,co as cb,nM as db,iM as eb,sM as fb,rM as gb,Sp as hb,Ep as ib,aM as jb,wp as kb,oM as lb,lM as mb,Jp as nb,gr as ob,X_ as pb,dS as qb,pS as rb,$_ as sb,mh as tb,Qp as ub,qp as vb,tm as wb,d_ as xb,p_ as yb,m_ as zb,y_ as Ab};
