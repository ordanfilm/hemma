import{D as Ta,a as wa,c as Cs,d as mi}from"./del.MHLM5G2C.js";var Iu=0,nc=1,Du=2;var Th=1,Uu=2,zn=3,ri=0,Ue=1,Oe=2,en=0,ts=1,pn=2,ic=3,sc=4,ds=5,bi=100,Lu=101,Nu=102,Fu=103,ku=104,Ou=200,fs=201,Bu=202,zu=203,ro=204,ai=205,Vu=206,Hu=207,Gu=208,Wu=209,Xu=210,Yu=211,ju=212,Zu=213,Ju=214,ao=0,oo=1,lo=2,ss=3,co=4,ho=5,uo=6,fo=7,Ah=0,$u=1,Ku=2,ii=0,Qu=1,qu=2,td=3,ed=4,nd=5,id=6,sd=7;var Rh=300,rs=301,as=302,po=303,mo=304,ea=306,zs=1e3,Ti=1001,go=1002,$e=1003,rd=1004;var ar=1005;var Be=1006,Aa=1007;var En=1008;var nn=1009,Ch=1010,Ph=1011,Vs=1012,El=1013,Ai=1014,wn=1015,ci=1016,wl=1017,Tl=1018,os=1020,Ih=35902,Dh=1021,Uh=1022,fn=1023,Lh=1024,Nh=1025,es=1026,ls=1027,Al=1028,Rl=1029,Fh=1030,Cl=1031;var Pl=1033,Dr=33776,Ur=33777,Lr=33778,Nr=33779,vo=35840,xo=35841,_o=35842,yo=35843,Mo=36196,So=37492,bo=37496,Eo=37808,wo=37809,To=37810,Ao=37811,Ro=37812,Co=37813,Po=37814,Io=37815,Do=37816,Uo=37817,Lo=37818,No=37819,Fo=37820,ko=37821,Fr=36492,Oo=36494,Bo=36495,kh=36283,zo=36284,Vo=36285,Ho=36286;var kr=2300,Go=2301,Ra=2302,rc=2400,ac=2401,oc=2402;var ad=3200,od=3201;var Oh=0,Il=1,dn="",Ge="srgb",ps="srgb-linear",na="linear",te="srgb";var Oi=7680;var lc=519,ld=512,cd=513,hd=514,Bh=515,ud=516,dd=517,fd=518,pd=519,Wo=35044,Dl=35048;var cc="300 es",Hn=2e3,Or=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,Xo=180/Math.PI;function si(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]).toLowerCase()}function We(n,t,e){return Math.max(t,Math.min(e,n))}function md(n,t){return(n%t+t)%t}function Pa(n,t,e){return(1-e)*n+e*t}function bn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],v=s[0],p=s[3],f=s[6],x=s[1],M=s[4],_=s[7],I=s[2],E=s[5],C=s[8];return r[0]=a*v+o*x+l*I,r[3]=a*p+o*M+l*E,r[6]=a*f+o*_+l*C,r[1]=c*v+h*x+u*I,r[4]=c*p+h*M+u*E,r[7]=c*f+h*_+u*C,r[2]=d*v+m*x+g*I,r[5]=d*p+m*M+g*E,r[8]=d*f+m*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*u+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new Ft;function zh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){let n=Br("canvas");return n.style.display="block",n}var hc={};function ks(n){n in hc||(hc[n]=!0,console.warn(n))}function vd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function xd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _d(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===dn?na:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var uc=[.64,.33,.3,.6,.15,.06],dc=[.2126,.7152,.0722],fc=[.3127,.329],pc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[ps]:{primaries:uc,whitePoint:fc,transfer:na,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:uc,whitePoint:fc,transfer:te,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});var Bi,Yo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=Br("canvas")),Bi.width=t.width,Bi.height=t.height;let i=Bi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yd=0,zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Da(s[a].image)):r.push(Da(s[a]))}else r=Da(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Md=0,Ce=class n extends oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=Be,a=En,o=fn,l=nn,c=n.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=si(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Rh;Ce.DEFAULT_ANISOTROPY=1;var Zt=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(m+1)/2,I=(f+1)/2,E=(h+d)/4,C=(u+v)/4,T=(g+p)/4;return M>_&&M>I?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=C/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=T/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=T/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends oi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ce(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vr=class extends Ce{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Ce{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==m||h!==g){let p=1-o,f=l*d+c*m+h*g+u*v,x=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let I=Math.sqrt(M),E=Math.atan2(I,f*x);p=Math.sin(p*E)/I,o=Math.sin(o*E)/I}let _=o*x;if(l=l*p+d*_,c=c*p+m*_,h=h*p+g*_,u=u*p+v*_,p===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new U,gc=new xe,Wn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),or.copy(i.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),lr.subVectors(this.max,Ps),zi.subVectors(t.a,Ps),Vi.subVectors(t.b,Ps),Hi.subVectors(t.c,Ps),Kn.subVectors(Vi,zi),Qn.subVectors(Hi,Vi),gi.subVectors(zi,Hi);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-gi.z,gi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,gi.z,0,-gi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-gi.y,gi.x,0];return!La(e,zi,Vi,Hi,lr)||(e=[1,0,0,0,1,0,0,0,1],!La(e,zi,Vi,Hi,lr))?!1:(cr.crossVectors(Kn,Qn),e=[cr.x,cr.y,cr.z],La(e,zi,Vi,Hi,lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Nn=[new U,new U,new U,new U,new U,new U,new U,new U],cn=new U,or=new Wn,zi=new U,Vi=new U,Hi=new U,Kn=new U,Qn=new U,gi=new U,Ps=new U,lr=new U,cr=new U,vi=new U;function La(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vi.fromArray(n,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=i.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sd=new Wn,Is=new U,Na=new U,Tn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Is,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Na)),this.expandByPoint(Is.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new U,Fa=new U,hr=new U,qn=new U,ka=new U,ur=new U,Oa=new U,Hs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fa.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(Fa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hr),o=qn.dot(this.direction),l=-qn.dot(hr),c=qn.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(hr,d),m}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,i,s,r){ka.subVectors(e,t),ur.subVectors(i,t),Oa.crossVectors(ka,ur);let a=this.direction.dot(Oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,t);let l=o*this.direction.dot(ur.crossVectors(qn,ur));if(l<0)return null;let c=o*this.direction.dot(ka.cross(qn));if(c<0||l+c>a)return null;let h=-o*qn.dot(Oa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,m,g,v,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,m,g,v,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bd,t,Ed)}lookAt(t,e,i){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),ti.crossVectors(i,je),ti.lengthSq()===0&&(Math.abs(i.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),ti.crossVectors(i,je)),ti.normalize(),dr.crossVectors(je,ti),s[0]=ti.x,s[4]=dr.x,s[8]=je.x,s[1]=ti.y,s[5]=dr.y,s[9]=je.y,s[2]=ti.z,s[6]=dr.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],f=i[14],x=i[3],M=i[7],_=i[11],I=i[15],E=s[0],C=s[4],T=s[8],S=s[12],y=s[1],P=s[5],N=s[9],A=s[13],L=s[2],V=s[6],B=s[10],Z=s[14],G=s[3],Y=s[7],q=s[11],et=s[15];return r[0]=a*E+o*y+l*L+c*G,r[4]=a*C+o*P+l*V+c*Y,r[8]=a*T+o*N+l*B+c*q,r[12]=a*S+o*A+l*Z+c*et,r[1]=h*E+u*y+d*L+m*G,r[5]=h*C+u*P+d*V+m*Y,r[9]=h*T+u*N+d*B+m*q,r[13]=h*S+u*A+d*Z+m*et,r[2]=g*E+v*y+p*L+f*G,r[6]=g*C+v*P+p*V+f*Y,r[10]=g*T+v*N+p*B+f*q,r[14]=g*S+v*A+p*Z+f*et,r[3]=x*E+M*y+_*L+I*G,r[7]=x*C+M*P+_*V+I*Y,r[11]=x*T+M*N+_*B+I*q,r[15]=x*S+M*A+_*Z+I*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*m-i*l*m)+v*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+e*c*u-e*o*m-r*a*u+i*a*m+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],x=u*p*c-v*d*c+v*l*m-o*p*m-u*l*f+o*d*f,M=g*d*c-h*p*c-g*l*m+a*p*m+h*l*f-a*d*f,_=h*v*c-g*u*c+g*o*m-a*v*m-h*o*f+a*u*f,I=g*u*l-h*v*l-g*o*d+a*v*d+h*o*p-a*u*p,E=e*x+i*M+s*_+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=x*C,t[1]=(v*d*r-u*p*r-v*s*m+i*p*m+u*s*f-i*d*f)*C,t[2]=(o*p*r-v*l*r+v*s*c-i*p*c-o*s*f+i*l*f)*C,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*m-i*l*m)*C,t[4]=M*C,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*f+e*d*f)*C,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*f-e*l*f)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*C,t[8]=_*C,t[9]=(g*u*r-h*v*r-g*i*m+e*v*m+h*i*f-e*u*f)*C,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*f+e*o*f)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*m-e*o*m)*C,t[12]=I*C,t[13]=(h*v*s-g*u*s+g*i*d-e*v*d-h*i*p+e*u*p)*C,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*p-e*o*p)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,v=a*h,p=a*u,f=o*u,x=l*c,M=l*h,_=l*u,I=i.x,E=i.y,C=i.z;return s[0]=(1-(v+f))*I,s[1]=(m+_)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(m-_)*E,s[5]=(1-(d+f))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(g+M)*C,s[9]=(p-x)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Gi.set(s[0],s[1],s[2]).length(),a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Hn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,g;if(o===Hn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Or)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,m=(i+s)*h,g,v;if(o===Hn)g=(a+r)*u,v=-2*u;else if(o===Or)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gi=new U,hn=new Rt,bd=new U(0,0,0),Ed=new U(1,1,1),ti=new U,dr=new U,je=new U,vc=new Rt,xc=new xe,rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wd=0,_c=new U,Wi=new xe,kn=new Rt,fr=new U,Ds=new U,Td=new U,Ad=new xe,yc=new U(1,0,0),Mc=new U(0,1,0),Sc=new U(0,0,1),bc={type:"added"},Rd={type:"removed"},Xi={type:"childadded",child:null},Ba={type:"childremoved",child:null},Le=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new rn,i=new xe,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ft}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fr.copy(t):fr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ds,fr,this.up):kn.lookAt(fr,Ds,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(kn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new U(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new U,On=new U,za=new U,Bn=new U,Yi=new U,ji=new U,Ec=new U,Va=new U,Ha=new U,Ga=new U,Wa=new Zt,Xa=new Zt,Ya=new Zt,Ei=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){un.subVectors(s,e),On.subVectors(i,e),za.subVectors(t,e);let a=un.dot(un),o=un.dot(On),l=un.dot(za),c=On.dot(On),h=On.dot(za),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Wa.setScalar(0),Xa.setScalar(0),Ya.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,i),Ya.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wa,r.x),a.addScaledVector(Xa,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(t,e,i,s){return un.subVectors(i,e),On.subVectors(t,e),un.cross(On).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),On.subVectors(this.a,this.b),un.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,i),ji.subVectors(r,i),Va.subVectors(t,i);let l=Yi.dot(Va),c=ji.dot(Va);if(l<=0&&c<=0)return e.copy(i);Ha.subVectors(t,s);let h=Yi.dot(Ha),u=ji.dot(Ha);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Yi,a);Ga.subVectors(t,r);let m=Yi.dot(Ga),g=ji.dot(Ga);if(g>=0&&m<=g)return e.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ji,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Ec.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Ec,o);let f=1/(p+v+d);return a=v*f,o=d*f,e.copy(i).addScaledVector(Yi,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},pr={h:0,s:0,l:0};function ja(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=md(t,1),e=We(e,0,1),i=We(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ja(a,r,t+1/3),this.g=ja(a,r,t),this.b=ja(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=Vh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return jt.fromWorkingColorSpace(De.copy(this),t),Math.round(We(De.r*255,0,255))*65536+Math.round(We(De.g*255,0,255))*256+Math.round(We(De.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(De.copy(this),e);let i=De.r,s=De.g,r=De.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Ge){jt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,i=De.g,s=De.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(pr);let i=Pa(ei.h,pr.h,e),s=Pa(ei.s,pr.s,e),r=Pa(ei.l,pr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Tt;Tt.NAMES=Vh;var Cd=0,li=class extends oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=si(),this.name="",this.blending=ts,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ai,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ro&&(i.blendSrc=this.blendSrc),this.blendDst!==ai&&(i.blendDst=this.blendDst),this.blendEquation!==bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ri=class extends li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new U,mr=new St,Se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wo&&(t.usage=this.usage),t}};var Hr=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Gr=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pd=0,tn=new Rt,Za=new Le,Zi=new U,Ze=new Wn,Us=new Wn,we=new U,Te=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Gr:Hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Ze.min,Us.min),Ze.expandByPoint(we),we.addVectors(Ze.max,Us.max),Ze.expandByPoint(we)):(Ze.expandByPoint(Us.min),Ze.expandByPoint(Us.max))}Ze.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)we.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),we.add(Zi)),s=Math.max(s,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new U,l[T]=new U;let c=new U,h=new U,u=new U,d=new St,m=new St,g=new St,v=new U,p=new U;function f(T,S,y){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),o[T].add(v),o[S].add(v),o[y].add(v),l[T].add(p),l[S].add(p),l[y].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,S=x.length;T<S;++T){let y=x[T],P=y.start,N=y.count;for(let A=P,L=P+N;A<L;A+=3)f(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new U,_=new U,I=new U,E=new U;function C(T){I.fromBufferAttribute(s,T),E.copy(I);let S=o[T];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),_.crossVectors(E,S);let P=_.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,P)}for(let T=0,S=x.length;T<S;++T){let y=x[T],P=y.start,N=y.count;for(let A=P,L=P+N;A<L;A+=3)C(t.getX(A+0)),C(t.getX(A+1)),C(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new Se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=new Rt,xi=new Hs,gr=new Tn,Tc=new U,vr=new U,xr=new U,_r=new U,Ja=new U,yr=new U,Ac=new U,Mr=new U,ce=class extends Le{constructor(t=new Te,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ja.fromBufferAttribute(u,t),a?yr.addScaledVector(Ja,h):yr.addScaledVector(Ja.sub(e),h))}e.add(yr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(gr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(gr,Tc)===null||xi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(wc.copy(r).invert(),xi.copy(t.ray).applyMatrix4(wc),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=a[p.materialIndex],x=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,I=M;_<I;_+=3){let E=o.getX(_),C=o.getX(_+1),T=o.getX(_+2);s=Sr(this,f,t,i,c,h,u,E,C,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let x=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);s=Sr(this,a,t,i,c,h,u,x,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=a[p.materialIndex],x=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,I=M;_<I;_+=3){let E=_,C=_+1,T=_+2;s=Sr(this,f,t,i,c,h,u,E,C,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let x=p,M=p+1,_=p+2;s=Sr(this,a,t,i,c,h,u,x,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Id(n,t,e,i,s,r,a,o){let l;if(t.side===Ue?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;Mr.copy(o),Mr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Mr);return c<e.near||c>e.far?null:{distance:c,point:Mr.clone(),object:n}}function Sr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,vr),n.getVertexPosition(l,xr),n.getVertexPosition(c,_r);let h=Id(n,t,e,i,vr,xr,_r,Ac);if(h){let u=new U;Ei.getBarycoord(Ac,vr,xr,_r,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,l,c,u,new St)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,l,c,u,new St)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Ei.getNormal(vr,xr,_r,d.normal),h.face=d,h.barycoord=u}return h}var Ws=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(v,p,f,x,M,_,I,E,C,T,S){let y=_/C,P=I/T,N=_/2,A=I/2,L=E/2,V=C+1,B=T+1,Z=0,G=0,Y=new U;for(let q=0;q<B;q++){let et=q*P-A;for(let pt=0;pt<V;pt++){let Vt=pt*y-N;Y[v]=Vt*x,Y[p]=et*M,Y[f]=L,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[f]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(pt/C),u.push(1-q/T),Z+=1}}for(let q=0;q<T;q++)for(let et=0;et<C;et++){let pt=d+et+V*q,Vt=d+et+V*(q+1),J=d+(et+1)+V*(q+1),nt=d+(et+1)+V*q;l.push(pt,Vt,nt),l.push(Vt,J,nt),G+=6}o.addGroup(m,G,S),m+=G,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ke(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Dd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Ud={clone:cs,merge:ke},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Wr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new U,Rc=new St,Cc=new St,Xe=class extends Wr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ji=-90,$i=1,Jo=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Ji,$i,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Ji,$i,t,e);r.layers=this.layers,this.add(r);let a=new Xe(Ji,$i,t,e);a.layers=this.layers,this.add(a);let o=new Xe(Ji,$i,t,e);o.layers=this.layers,this.add(o);let l=new Xe(Ji,$i,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Ji,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Xr=class extends Ce{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$o=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Be}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:en});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===En&&(e.minFilter=Be),new Jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},$a=new U,Fd=new U,kd=new Ft,Vn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$a.subVectors(i,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($a),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kd.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new Tn,br=new U,Xs=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],v=s[10],p=s[11],f=s[12],x=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,p-m,_-f).normalize(),i[1].setComponents(l+r,d+c,p+m,_+f).normalize(),i[2].setComponents(l+a,d+h,p+g,_+x).normalize(),i[3].setComponents(l-a,d-h,p-g,_-x).normalize(),i[4].setComponents(l-o,d-u,p-v,_-M).normalize(),e===Hn)i[5].setComponents(l+o,d+u,p+v,_+M).normalize();else if(e===Or)i[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Od(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ze=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){let x=f*d-a;for(let M=0;M<c;M++){let _=M*u-r;g.push(_,-x,0),v.push(0,0,1),p.push(M/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let M=x+c*f,_=x+c*(f+1),I=x+1+c*(f+1),E=x+1+c*f;m.push(M,_,E),m.push(_,I,E)}this.setIndex(m),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,qd=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cf=`#define PI 3.141592653589793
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
} // validated`,hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uf=`vec3 transformedNormal = objectNormal;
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
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Af=`#ifdef USE_GRADIENTMAP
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
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kf=`PhysicalMaterial material;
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
#endif`,Of=`struct PhysicalMaterial {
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
}`,Bf=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Bd,alphahash_pars_fragment:zd,alphamap_fragment:Vd,alphamap_pars_fragment:Hd,alphatest_fragment:Gd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:Yd,batching_pars_vertex:jd,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:$d,bsdfs:Kd,iridescence_fragment:Qd,bumpmap_pars_fragment:qd,clipping_planes_fragment:tf,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:rf,color_pars_fragment:af,color_pars_vertex:of,color_vertex:lf,common:cf,cube_uv_reflection_fragment:hf,defaultnormal_vertex:uf,displacementmap_pars_vertex:df,displacementmap_vertex:ff,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:vf,envmap_fragment:xf,envmap_common_pars_fragment:_f,envmap_pars_fragment:yf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Df,envmap_vertex:Sf,fog_vertex:bf,fog_pars_vertex:Ef,fog_fragment:wf,fog_pars_fragment:Tf,gradientmap_pars_fragment:Af,lightmap_pars_fragment:Rf,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Pf,lights_pars_begin:If,lights_toon_fragment:Uf,lights_toon_pars_fragment:Lf,lights_phong_fragment:Nf,lights_phong_pars_fragment:Ff,lights_physical_fragment:kf,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:zf,lights_fragment_end:Vf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:Yf,map_pars_fragment:jf,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Qf,morphcolor_vertex:qf,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:fp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:vp,dithering_pars_fragment:xp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:bp,shadowmask_pars_fragment:Ep,skinbase_vertex:wp,skinning_pars_vertex:Tp,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Pp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Dp,transmission_fragment:Up,transmission_pars_fragment:Lp,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:kp,worldpos_vertex:Op,background_vert:Bp,background_frag:zp,backgroundCube_vert:Vp,backgroundCube_frag:Hp,cube_vert:Gp,cube_frag:Wp,depth_vert:Xp,depth_frag:Yp,distanceRGBA_vert:jp,distanceRGBA_frag:Zp,equirect_vert:Jp,equirect_frag:$p,linedashed_vert:Kp,linedashed_frag:Qp,meshbasic_vert:qp,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:v0,sprite_frag:x0},at={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Sn={basic:{uniforms:ke([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:ke([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:ke([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:ke([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:ke([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:ke([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:ke([at.points,at.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:ke([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:ke([at.common,at.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:ke([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:ke([at.sprite,at.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:ke([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:ke([at.lights,at.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Sn.physical={uniforms:ke([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Er={r:0,b:0,g:0},yi=new rn,_0=new Rt;function y0(n,t,e,i,s,r,a){let o=new Tt(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function v(x){let M=!1,_=g(x);_===null?f(o,l):_&&_.isColor&&(f(_,1),M=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===ea)?(h===void 0&&(h=new ce(new Ws(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:cs(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(M.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(yi)),h.material.toneMapped=jt.getTransfer(_.colorSpace)!==te,(u!==_||d!==_.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,m=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ce(new ze(2,2),new me({name:"BackgroundMaterial",uniforms:cs(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=jt.getTransfer(_.colorSpace)!==te,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,m=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,M){x.getRGB(Er,Hh(n)),i.buffers.color.setClear(Er.r,Er.g,Er.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:v,addToRenderList:p}}function M0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,P,N,A,L){let V=!1,B=u(A,N,P);r!==B&&(r=B,c(r.object)),V=m(y,A,N,L),V&&g(y,A,N,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(y,P,N,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,P,N){let A=N.wireframe===!0,L=i[y.id];L===void 0&&(L={},i[y.id]=L);let V=L[P.id];V===void 0&&(V={},L[P.id]=V);let B=V[A];return B===void 0&&(B=d(l()),V[A]=B),B}function d(y){let P=[],N=[],A=[];for(let L=0;L<e;L++)P[L]=0,N[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:A,object:y,attributes:{},index:null}}function m(y,P,N,A){let L=r.attributes,V=P.attributes,B=0,Z=N.getAttributes();for(let G in Z)if(Z[G].location>=0){let q=L[G],et=V[G];if(et===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),q===void 0||q.attribute!==et||et&&q.data!==et.data)return!0;B++}return r.attributesNum!==B||r.index!==A}function g(y,P,N,A){let L={},V=P.attributes,B=0,Z=N.getAttributes();for(let G in Z)if(Z[G].location>=0){let q=V[G];q===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));let et={};et.attribute=q,q&&q.data&&(et.data=q.data),L[G]=et,B++}r.attributes=L,r.attributesNum=B,r.index=A}function v(){let y=r.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function p(y){f(y,0)}function f(y,P){let N=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;N[y]=1,A[y]===0&&(n.enableVertexAttribArray(y),A[y]=1),L[y]!==P&&(n.vertexAttribDivisor(y,P),L[y]=P)}function x(){let y=r.newAttributes,P=r.enabledAttributes;for(let N=0,A=P.length;N<A;N++)P[N]!==y[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function M(y,P,N,A,L,V,B){B===!0?n.vertexAttribIPointer(y,P,N,L,V):n.vertexAttribPointer(y,P,N,A,L,V)}function _(y,P,N,A){v();let L=A.attributes,V=N.getAttributes(),B=P.defaultAttributeValues;for(let Z in V){let G=V[Z];if(G.location>=0){let Y=L[Z];if(Y===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){let q=Y.normalized,et=Y.itemSize,pt=t.get(Y);if(pt===void 0)continue;let Vt=pt.buffer,J=pt.type,nt=pt.bytesPerElement,dt=J===n.INT||J===n.UNSIGNED_INT||Y.gpuType===El;if(Y.isInterleavedBufferAttribute){let rt=Y.data,bt=rt.stride,Dt=Y.offset;if(rt.isInstancedInterleavedBuffer){for(let zt=0;zt<G.locationSize;zt++)f(G.location+zt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let zt=0;zt<G.locationSize;zt++)p(G.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let zt=0;zt<G.locationSize;zt++)M(G.location+zt,et/G.locationSize,J,q,bt*nt,(Dt+et/G.locationSize*zt)*nt,dt)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)f(G.location+rt,Y.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let rt=0;rt<G.locationSize;rt++)M(G.location+rt,et/G.locationSize,J,q,et*nt,et/G.locationSize*rt*nt,dt)}}else if(B!==void 0){let q=B[Z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(G.location,q);break;case 3:n.vertexAttrib3fv(G.location,q);break;case 4:n.vertexAttrib4fv(G.location,q);break;default:n.vertexAttrib1fv(G.location,q)}}}}x()}function I(){T();for(let y in i){let P=i[y];for(let N in P){let A=P[N];for(let L in A)h(A[L].object),delete A[L];delete P[N]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let P=i[y.id];for(let N in P){let A=P[N];for(let L in A)h(A[L].object),delete A[L];delete P[N]}delete i[y.id]}function C(y){for(let P in i){let N=i[P];if(N[y.id]===void 0)continue;let A=N[y.id];for(let L in A)h(A[L].object),delete A[L];delete N[y.id]}}function T(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function S0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function l(c,h,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function b0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==fn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let T=C===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==nn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!T)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:E}}function E0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Vn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,M=x*4,_=f.clippingState||null;l.value=_,_=h(g,d,M,m);for(let I=0;I!==M;++I)_[I]=e[I];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let f=m+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,_=m;M!==v;++M,_+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function w0(n){let t=new WeakMap;function e(a,o){return o===po?a.mapping=rs:o===mo&&(a.mapping=as),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===po||o===mo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $o(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Yr=class extends Wr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qi=4,Pc=[.125,.215,.35,.446,.526,.582],wi=20,Ka=new Yr,Ic=new Tt,Qa=null,qa=0,to=0,eo=!1,Si=(1+Math.sqrt(5))/2,Ki=1/Si,Dc=[new U(-Si,Ki,0),new U(Si,Ki,0),new U(-Ki,0,Si),new U(Ki,0,Si),new U(0,Si,-Ki),new U(0,Si,Ki),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Qa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,qa,to),this._renderer.xr.enabled=eo,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:ci,format:fn,colorSpace:ps,depthBuffer:!1},s=Uc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=A0(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,i,s){let o=new Xe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ic),h.toneMapping=ii,h.autoClear=!1;let m=new Ri({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new ce(new Ws,m),v=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Ic),v=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let M=this._cubeSize;wr(s,x*M,f>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rs||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;wr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ka)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dc[(s-r-1)%Dc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*wi-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):wi;p>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wi}`);let f=[],x=0;for(let C=0;C<wi;++C){let T=C/v,S=Math.exp(-T*T/2);f.push(S),C===0?x+=S:C<p&&(x+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let _=this._sizeLods[s],I=3*_*(s>M-qi?s-M+qi:0),E=4*(this._cubeSize-_);wr(e,I,E,3*_,2*_),l.setRenderTarget(e),l.render(u,Ka)}};function T0(n){let t=[],e=[],i=[],s=n,r=n-qi+1+Pc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-qi?l=Pc[a-n+qi-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,f=1,x=new Float32Array(v*g*m),M=new Float32Array(p*g*m),_=new Float32Array(f*g*m);for(let E=0;E<m;E++){let C=E%3*2/3-1,T=E>2?0:-1,S=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];x.set(S,v*g*E),M.set(d,p*g*E);let y=[E,E,E,E,E,E];_.set(y,f*g*E)}let I=new Te;I.setAttribute("position",new Se(x,v)),I.setAttribute("uv",new Se(M,p)),I.setAttribute("faceIndex",new Se(_,f)),t.push(I),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Uc(n,t,e){let i=new sn(n,t,e);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function A0(n,t,e){let i=new Float32Array(wi),s=new U(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Lc(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Nc(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:en,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function R0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===po||l===mo,h=l===rs||l===as;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new jr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new jr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function C0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function P0(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let v=m[g];for(let p=0,f=v.length;p<f;p++)t.update(v[p],n.ARRAY_BUFFER)}}function c(u){let d=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let x=m.array;v=m.version;for(let M=0,_=x.length;M<_;M+=3){let I=x[M+0],E=x[M+1],C=x[M+2];d.push(I,E,E,C,C,I)}}else if(g!==void 0){let x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){let I=M+0,E=M+1,C=M+2;d.push(I,E,E,C,C,I)}}else return;let p=new(zh(d)?Gr:Hr)(d,1);p.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function I0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*a),e.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,d*a,g),e.update(m,i,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,i,1)}function u(d,m,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/a,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=m[x]*v[x];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U0(n,t,e){let i=new WeakMap,s=new Zt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*I*4*u),C=new Vr(E,_,I,u);C.type=wn,C.needsUpdate=!0;let T=M*4;for(let y=0;y<u;y++){let P=p[y],N=f[y],A=x[y],L=_*I*4*y;for(let V=0;V<P.count;V++){let B=V*T;m===!0&&(s.fromBufferAttribute(P,V),E[L+B+0]=s.x,E[L+B+1]=s.y,E[L+B+2]=s.z,E[L+B+3]=0),g===!0&&(s.fromBufferAttribute(N,V),E[L+B+4]=s.x,E[L+B+5]=s.y,E[L+B+6]=s.z,E[L+B+7]=0),v===!0&&(s.fromBufferAttribute(A,V),E[L+B+8]=s.x,E[L+B+9]=s.y,E[L+B+10]=s.z,E[L+B+11]=A.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new St(_,I)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function L0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Zr=class extends Ce{constructor(t,e,i,s,r,a,o,l,c,h=es){if(h!==es&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===es&&(i=Ai),i===void 0&&h===ls&&(i=os),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wh=new Ce,Fc=new Zr(1,1),Xh=new Vr,Yh=new Zo,jh=new Xr,kc=[],Oc=[],Bc=new Float32Array(16),zc=new Float32Array(9),Vc=new Float32Array(4);function ms(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=kc[s];if(r===void 0&&(r=new Float32Array(s),kc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ia(n,t){let e=Oc[t];e===void 0&&(e=new Int32Array(t),Oc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function N0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function k0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function B0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,i))return;Vc.set(i),n.uniformMatrix2fv(this.addr,!1,Vc),Ee(e,i)}}function z0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,i))return;zc.set(i),n.uniformMatrix3fv(this.addr,!1,zc),Ee(e,i)}}function V0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,i))return;Bc.set(i),n.uniformMatrix4fv(this.addr,!1,Bc),Ee(e,i)}}function H0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function Y0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function Z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function $0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fc.compareFunction=Bh,r=Fc):r=Wh,e.setTexture2D(t||r,s)}function K0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yh,s)}function Q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||jh,s)}function q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xh,s)}function tm(n){switch(n){case 5126:return N0;case 35664:return F0;case 35665:return k0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return Y0;case 36294:return j0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return q0}}function em(n,t){n.uniform1fv(this.addr,t)}function nm(n,t){let e=ms(t,this.size,2);n.uniform2fv(this.addr,e)}function im(n,t){let e=ms(t,this.size,3);n.uniform3fv(this.addr,e)}function sm(n,t){let e=ms(t,this.size,4);n.uniform4fv(this.addr,e)}function rm(n,t){let e=ms(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function am(n,t){let e=ms(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function om(n,t){let e=ms(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lm(n,t){n.uniform1iv(this.addr,t)}function cm(n,t){n.uniform2iv(this.addr,t)}function hm(n,t){n.uniform3iv(this.addr,t)}function um(n,t){n.uniform4iv(this.addr,t)}function dm(n,t){n.uniform1uiv(this.addr,t)}function fm(n,t){n.uniform2uiv(this.addr,t)}function pm(n,t){n.uniform3uiv(this.addr,t)}function mm(n,t){n.uniform4uiv(this.addr,t)}function gm(n,t,e){let i=this.cache,s=t.length,r=ia(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Wh,r[a])}function vm(n,t,e){let i=this.cache,s=t.length,r=ia(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yh,r[a])}function xm(n,t,e){let i=this.cache,s=t.length,r=ia(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||jh,r[a])}function _m(n,t,e){let i=this.cache,s=t.length,r=ia(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xh,r[a])}function ym(n){switch(n){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return _m}}var Ko=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tm(e.type)}},Qo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ym(e.type)}},qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},no=/(\w+)(\])?(\[|\.)?/g;function Hc(n,t){n.seq.push(t),n.map[t.id]=t}function Mm(n,t,e){let i=n.name,s=i.length;for(no.lastIndex=0;;){let r=no.exec(i),a=no.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hc(e,c===void 0?new Ko(o,n,t):new Qo(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new qo(o),Hc(e,u)),e=u}}}var is=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Mm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Gc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Sm=37297,bm=0;function Em(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Wc=new Ft;function wm(n){jt._getMatrix(Wc,jt.workingColorSpace,n);let t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case na:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xc(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Em(n.getShaderSource(t),a)}else return s}function Tm(n,t){let e=wm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Am(n,t){let e;switch(t){case Qu:e="Linear";break;case qu:e="Reinhard";break;case td:e="Cineon";break;case ed:e="ACESFilmic";break;case id:e="AgX";break;case sd:e="Neutral";break;case nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tr=new U;function Rm(){jt.getLuminanceCoefficients(Tr);let n=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function Pm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Im(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Os(n){return n!==""}function Yc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(n){return n.replace(Dm,Lm)}var Um=new Map;function Lm(n,t){let e=Ot[t];if(e===void 0){let i=Um.get(t);if(i!==void 0)e=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}var Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(n){return n.replace(Nm,Fm)}function Fm(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function km(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Om(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bm(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function zm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case Ku:t="ENVMAP_BLENDING_ADD";break}return t}function Vm(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hm(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=km(e),c=Om(e),h=Bm(e),u=zm(e),d=Vm(e),m=Cm(e),g=Pm(r),v=s.createProgram(),p,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),f.length>0&&(f+=`
`)):(p=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),f=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Ot.tonemapping_pars_fragment:"",e.toneMapping!==ii?Am("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Tm("linearToOutputTexel",e.outputColorSpace),Rm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),a=tl(a),a=Yc(a,e),a=jc(a,e),o=tl(o),o=Yc(o,e),o=jc(o,e),a=Zc(a),o=Zc(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=x+p+a,_=x+f+o,I=Gc(s,s.VERTEX_SHADER,M),E=Gc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(v).trim(),A=s.getShaderInfoLog(I).trim(),L=s.getShaderInfoLog(E).trim(),V=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,E);else{let Z=Xc(s,I,"vertex"),G=Xc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+Z+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(A===""||L==="")&&(B=!1);B&&(P.diagnostics={runnable:V,programLog:N,vertexShader:{log:A,prefix:p},fragmentShader:{log:L,prefix:f}})}s.deleteShader(I),s.deleteShader(E),T=new is(s,v),S=Im(s,v)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Sm)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=E,this}var Gm=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nl(t),e.set(t,i)),i}},nl=class{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}};function Wm(n,t,e,i,s,r,a){let o=new Gs,l=new el,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,y,P,N,A){let L=N.fog,V=A.geometry,B=S.isMeshStandardMaterial?N.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),G=Z&&Z.mapping===ea?Z.image.height:null,Y=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,et=q!==void 0?q.length:0,pt=0;V.morphAttributes.position!==void 0&&(pt=1),V.morphAttributes.normal!==void 0&&(pt=2),V.morphAttributes.color!==void 0&&(pt=3);let Vt,J,nt,dt;if(Y){let qt=Sn[Y];Vt=qt.vertexShader,J=qt.fragmentShader}else Vt=S.vertexShader,J=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),dt=l.getFragmentShaderID(S);let rt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Dt=A.isInstancedMesh===!0,zt=A.isBatchedMesh===!0,pe=!!S.map,Xt=!!S.matcap,ye=!!Z,z=!!S.aoMap,Qe=!!S.lightMap,Ht=!!S.bumpMap,Gt=!!S.normalMap,wt=!!S.displacementMap,ae=!!S.emissiveMap,Et=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,H=S.clearcoat>0,K=S.dispersion>0,tt=S.iridescence>0,$=S.sheen>0,yt=S.transmission>0,lt=b&&!!S.anisotropyMap,ft=H&&!!S.clearcoatMap,Yt=H&&!!S.clearcoatNormalMap,it=H&&!!S.clearcoatRoughnessMap,mt=tt&&!!S.iridescenceMap,At=tt&&!!S.iridescenceThicknessMap,Ct=$&&!!S.sheenColorMap,gt=$&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,kt=!!S.specularColorMap,ie=!!S.specularIntensityMap,F=yt&&!!S.transmissionMap,ot=yt&&!!S.thicknessMap,j=!!S.gradientMap,Q=!!S.alphaMap,ut=S.alphaTest>0,ct=!!S.alphaHash,Lt=!!S.extensions,ve=ii;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ve=n.toneMapping);let Pe={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:Vt,fragmentShader:J,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:dt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:zt,batchingColor:zt&&A._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&A.instanceColor!==null,instancingMorph:Dt&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ps,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:Xt,envMap:ye,envMapMode:ye&&Z.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:Qe,bumpMap:Ht,normalMap:Gt,displacementMap:d&&wt,emissiveMap:ae,normalMapObjectSpace:Gt&&S.normalMapType===Il,normalMapTangentSpace:Gt&&S.normalMapType===Oh,metalnessMap:Et,roughnessMap:R,anisotropy:b,anisotropyMap:lt,clearcoat:H,clearcoatMap:ft,clearcoatNormalMap:Yt,clearcoatRoughnessMap:it,dispersion:K,iridescence:tt,iridescenceMap:mt,iridescenceThicknessMap:At,sheen:$,sheenColorMap:Ct,sheenRoughnessMap:gt,specularMap:Wt,specularColorMap:kt,specularIntensityMap:ie,transmission:yt,transmissionMap:F,thicknessMap:ot,gradientMap:j,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:ut,alphaHash:ct,combine:S.combine,mapUv:pe&&v(S.map.channel),aoMapUv:z&&v(S.aoMap.channel),lightMapUv:Qe&&v(S.lightMap.channel),bumpMapUv:Ht&&v(S.bumpMap.channel),normalMapUv:Gt&&v(S.normalMap.channel),displacementMapUv:wt&&v(S.displacementMap.channel),emissiveMapUv:ae&&v(S.emissiveMap.channel),metalnessMapUv:Et&&v(S.metalnessMap.channel),roughnessMapUv:R&&v(S.roughnessMap.channel),anisotropyMapUv:lt&&v(S.anisotropyMap.channel),clearcoatMapUv:ft&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(S.sheenRoughnessMap.channel),specularMapUv:Wt&&v(S.specularMap.channel),specularColorMapUv:kt&&v(S.specularColorMap.channel),specularIntensityMapUv:ie&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:ot&&v(S.thicknessMap.channel),alphaMapUv:Q&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Gt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!V.attributes.uv&&(pe||Q),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:A.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===te,decodeVideoTextureEmissive:ae&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===Ue,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Lt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&S.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function f(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let y=g[S.type],P;if(y){let N=Sn[y];P=Ud.clone(N.uniforms)}else P=S.uniforms;return P}function I(S,y){let P;for(let N=0,A=h.length;N<A;N++){let L=h[N];if(L.cacheKey===y){P=L,++P.usedTimes;break}}return P===void 0&&(P=new Hm(n,y,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:_,acquireProgram:I,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:T}}function Xm(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ym(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $c(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,m,g,v,p){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=p),t++,f}function o(u,d,m,g,v,p){let f=a(u,d,m,g,v,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,d,m,g,v,p){let f=a(u,d,m,g,v,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Ym),i.length>1&&i.sort(d||$c),s.length>1&&s.sort(d||$c)}function h(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function jm(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Kc,n.set(i,[a])):s>=r.length?(a=new Kc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Zm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Tt};break;case"SpotLight":e={position:new U,direction:new U,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Jm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $m=0;function Km(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qm(n){let t=new Zm,e=Jm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Rt,a=new Rt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,x=0,M=0,_=0,I=0,E=0,C=0;c.sort(Km);for(let S=0,y=c.length;S<y;S++){let P=c[S],N=P.color,A=P.intensity,L=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*A,u+=N.g*A,d+=N.b*A;else if(P.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(P.sh.coefficients[B],A);C++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,G=e.get(P);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=P.shadow.matrix,x++}i.directional[m]=B,m++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(N).multiplyScalar(A),B.distance=L,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,i.spot[v]=B;let Z=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,Z.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=Z.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=V,_++}v++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(N).multiplyScalar(A),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=B,p++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let Z=P.shadow,G=e.get(P);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=B,g++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(A),B.groundColor.copy(P.groundColor).multiplyScalar(A),i.hemi[f]=B,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==m||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==p||T.hemiLength!==f||T.numDirectionalShadows!==x||T.numPointShadows!==M||T.numSpotShadows!==_||T.numSpotMaps!==I||T.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,T.directionalLength=m,T.pointLength=g,T.spotLength=v,T.rectAreaLength=p,T.hemiLength=f,T.numDirectionalShadows=x,T.numPointShadows=M,T.numSpotShadows=_,T.numSpotMaps=I,T.numLightProbes=C,i.version=$m++)}function l(c,h){let u=0,d=0,m=0,g=0,v=0,p=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let M=c[f];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(M.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Qc(n){let t=new Qm(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function qm(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qc(n),t.set(s,[o])):r>=a.length?(o=new Qc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var il=class extends li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ng(n,t,e){let i=new Xs,s=new St,r=new St,a=new Zt,o=new il({depthPacking:od}),l=new sl,c={},h=e.maxTextureSize,u={[ri]:Ue,[Ue]:ri,[Oe]:Oe},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let f=this.type;this.render=function(E,C,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(en),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let A=f!==zn&&this.type===zn,L=f===zn&&this.type!==zn;for(let V=0,B=E.length;V<B;V++){let Z=E[V],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Y=G.getFrameExtents();if(s.multiply(Y),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,G.mapSize.y=r.y)),G.map===null||A===!0||L===!0){let et=this.type!==zn?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new sn(s.x,s.y,et),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let q=G.getViewportCount();for(let et=0;et<q;et++){let pt=G.getViewport(et);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),N.viewport(a),G.updateMatrices(Z,et),i=G.getFrustum(),_(C,T,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===zn&&x(G,T),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(S,y,P)};function x(E,C){let T=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new sn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,T,d,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,T,m,v,null)}function M(E,C,T,S){let y=null,P=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=T.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let N=y.uuid,A=C.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let V=L[A];V===void 0&&(V=y.clone(),L[A]=V,C.addEventListener("dispose",I)),y=V}if(y.visible=C.visible,y.wireframe=C.wireframe,S===zn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=n.properties.get(y);N.light=T}return y}function _(E,C,T,S,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===zn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let A=t.update(E),L=E.material;if(Array.isArray(L)){let V=A.groups;for(let B=0,Z=V.length;B<Z;B++){let G=V[B],Y=L[G.materialIndex];if(Y&&Y.visible){let q=M(E,Y,S,y);E.onBeforeShadow(n,E,C,T,A,q,G),n.renderBufferDirect(T,null,A,q,E,G),E.onAfterShadow(n,E,C,T,A,q,G)}}}else if(L.visible){let V=M(E,L,S,y);E.onBeforeShadow(n,E,C,T,A,V,null),n.renderBufferDirect(T,null,A,V,E,null),E.onAfterShadow(n,E,C,T,A,V,null)}}let N=E.children;for(let A=0,L=N.length;A<L;A++)_(N[A],C,T,S,y)}function I(E){E.target.removeEventListener("dispose",I);for(let T in c){let S=c[T],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var ig={[ao]:oo,[lo]:uo,[co]:fo,[ss]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:ss};function sg(n,t){function e(){let F=!1,ot=new Zt,j=null,Q=new Zt(0,0,0,0);return{setMask:function(ut){j!==ut&&!F&&(n.colorMask(ut,ut,ut,ut),j=ut)},setLocked:function(ut){F=ut},setClear:function(ut,ct,Lt,ve,Pe){Pe===!0&&(ut*=ve,ct*=ve,Lt*=ve),ot.set(ut,ct,Lt,ve),Q.equals(ot)===!1&&(n.clearColor(ut,ct,Lt,ve),Q.copy(ot))},reset:function(){F=!1,j=null,Q.set(-1,0,0,0)}}}function i(){let F=!1,ot=!1,j=null,Q=null,ut=null;return{setReversed:function(ct){if(ot!==ct){let Lt=t.get("EXT_clip_control");ot?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);let ve=ut;ut=null,this.setClear(ve)}ot=ct},getReversed:function(){return ot},setTest:function(ct){ct?rt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(ct){j!==ct&&!F&&(n.depthMask(ct),j=ct)},setFunc:function(ct){if(ot&&(ct=ig[ct]),Q!==ct){switch(ct){case ao:n.depthFunc(n.NEVER);break;case oo:n.depthFunc(n.ALWAYS);break;case lo:n.depthFunc(n.LESS);break;case ss:n.depthFunc(n.LEQUAL);break;case co:n.depthFunc(n.EQUAL);break;case ho:n.depthFunc(n.GEQUAL);break;case uo:n.depthFunc(n.GREATER);break;case fo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ct}},setLocked:function(ct){F=ct},setClear:function(ct){ut!==ct&&(ot&&(ct=1-ct),n.clearDepth(ct),ut=ct)},reset:function(){F=!1,j=null,Q=null,ut=null,ot=!1}}}function s(){let F=!1,ot=null,j=null,Q=null,ut=null,ct=null,Lt=null,ve=null,Pe=null;return{setTest:function(qt){F||(qt?rt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(qt){ot!==qt&&!F&&(n.stencilMask(qt),ot=qt)},setFunc:function(qt,on,Un){(j!==qt||Q!==on||ut!==Un)&&(n.stencilFunc(qt,on,Un),j=qt,Q=on,ut=Un)},setOp:function(qt,on,Un){(ct!==qt||Lt!==on||ve!==Un)&&(n.stencilOp(qt,on,Un),ct=qt,Lt=on,ve=Un)},setLocked:function(qt){F=qt},setClear:function(qt){Pe!==qt&&(n.clearStencil(qt),Pe=qt)},reset:function(){F=!1,ot=null,j=null,Q=null,ut=null,ct=null,Lt=null,ve=null,Pe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,x=null,M=null,_=null,I=null,E=null,C=new Tt(0,0,0),T=0,S=!1,y=null,P=null,N=null,A=null,L=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=Z>=2);let Y=null,q={},et=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),Vt=new Zt().fromArray(et),J=new Zt().fromArray(pt);function nt(F,ot,j,Q){let ut=new Uint8Array(4),ct=n.createTexture();n.bindTexture(F,ct),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<j;Lt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(ot+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ct}let dt={};dt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(ss),Ht(!1),Gt(nc),rt(n.CULL_FACE),z(en);function rt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function bt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Dt(F,ot){return u[F]!==ot?(n.bindFramebuffer(F,ot),u[F]=ot,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function zt(F,ot){let j=m,Q=!1;if(F){j=d.get(ot),j===void 0&&(j=[],d.set(ot,j));let ut=F.textures;if(j.length!==ut.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Lt=ut.length;ct<Lt;ct++)j[ct]=n.COLOR_ATTACHMENT0+ct;j.length=ut.length,Q=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,Q=!0);Q&&n.drawBuffers(j)}function pe(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let Xt={[bi]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Nu]:n.FUNC_REVERSE_SUBTRACT};Xt[Fu]=n.MIN,Xt[ku]=n.MAX;let ye={[Ou]:n.ZERO,[fs]:n.ONE,[Bu]:n.SRC_COLOR,[ro]:n.SRC_ALPHA,[Xu]:n.SRC_ALPHA_SATURATE,[Gu]:n.DST_COLOR,[Vu]:n.DST_ALPHA,[zu]:n.ONE_MINUS_SRC_COLOR,[ai]:n.ONE_MINUS_SRC_ALPHA,[Wu]:n.ONE_MINUS_DST_COLOR,[Hu]:n.ONE_MINUS_DST_ALPHA,[Yu]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[Zu]:n.CONSTANT_ALPHA,[Ju]:n.ONE_MINUS_CONSTANT_ALPHA};function z(F,ot,j,Q,ut,ct,Lt,ve,Pe,qt){if(F===en){v===!0&&(bt(n.BLEND),v=!1);return}if(v===!1&&(rt(n.BLEND),v=!0),F!==ds){if(F!==p||qt!==S){if((f!==bi||_!==bi)&&(n.blendEquation(n.FUNC_ADD),f=bi,_=bi),qt)switch(F){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pn:n.blendFunc(n.ONE,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,M=null,I=null,E=null,C.set(0,0,0),T=0,p=F,S=qt}return}ut=ut||ot,ct=ct||j,Lt=Lt||Q,(ot!==f||ut!==_)&&(n.blendEquationSeparate(Xt[ot],Xt[ut]),f=ot,_=ut),(j!==x||Q!==M||ct!==I||Lt!==E)&&(n.blendFuncSeparate(ye[j],ye[Q],ye[ct],ye[Lt]),x=j,M=Q,I=ct,E=Lt),(ve.equals(C)===!1||Pe!==T)&&(n.blendColor(ve.r,ve.g,ve.b,Pe),C.copy(ve),T=Pe),p=F,S=!1}function Qe(F,ot){F.side===Oe?bt(n.CULL_FACE):rt(n.CULL_FACE);let j=F.side===Ue;ot&&(j=!j),Ht(j),F.blending===ts&&F.transparent===!1?z(en):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Q=F.stencilWrite;o.setTest(Q),Q&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function Gt(F){F!==Iu?(rt(n.CULL_FACE),F!==P&&(F===nc?n.cullFace(n.BACK):F===Du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),P=F}function wt(F){F!==N&&(B&&n.lineWidth(F),N=F)}function ae(F,ot,j){F?(rt(n.POLYGON_OFFSET_FILL),(A!==ot||L!==j)&&(n.polygonOffset(ot,j),A=ot,L=j)):bt(n.POLYGON_OFFSET_FILL)}function Et(F){F?rt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+V-1),Y!==F&&(n.activeTexture(F),Y=F)}function b(F,ot,j){j===void 0&&(Y===null?j=n.TEXTURE0+V-1:j=Y);let Q=q[j];Q===void 0&&(Q={type:void 0,texture:void 0},q[j]=Q),(Q.type!==F||Q.texture!==ot)&&(Y!==j&&(n.activeTexture(j),Y=j),n.bindTexture(F,ot||dt[F]),Q.type=F,Q.texture=ot)}function H(){let F=q[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(F){Vt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Vt.copy(F))}function gt(F){J.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function Wt(F,ot){let j=c.get(ot);j===void 0&&(j=new WeakMap,c.set(ot,j));let Q=j.get(F);Q===void 0&&(Q=n.getUniformBlockIndex(ot,F.name),j.set(F,Q))}function kt(F,ot){let Q=c.get(ot).get(F);l.get(ot)!==Q&&(n.uniformBlockBinding(ot,Q,F.__bindingPointIndex),l.set(ot,Q))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,q={},u={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,x=null,M=null,_=null,I=null,E=null,C=new Tt(0,0,0),T=0,S=!1,y=null,P=null,N=null,A=null,L=null,Vt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:bt,bindFramebuffer:Dt,drawBuffers:zt,useProgram:pe,setBlending:z,setMaterial:Qe,setFlipSided:Ht,setCullFace:Gt,setLineWidth:wt,setPolygonOffset:ae,setScissorTest:Et,activeTexture:R,bindTexture:b,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:mt,texImage3D:At,updateUBOMapping:Wt,uniformBlockBinding:kt,texStorage2D:Yt,texStorage3D:it,texSubImage2D:$,texSubImage3D:yt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ft,scissor:Ct,viewport:gt,reset:ie}}function qc(n,t,e,i){let s=rg(i);switch(e){case Dh:return n*t;case Lh:return n*t;case Nh:return n*t*2;case Al:return n*t/s.components*s.byteLength;case Rl:return n*t/s.components*s.byteLength;case Fh:return n*t*2/s.components*s.byteLength;case Cl:return n*t*2/s.components*s.byteLength;case Uh:return n*t*3/s.components*s.byteLength;case fn:return n*t*4/s.components*s.byteLength;case Pl:return n*t*4/s.components*s.byteLength;case Dr:case Ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xo:case yo:return Math.max(n,16)*Math.max(t,8)/4;case vo:case _o:return Math.max(n,8)*Math.max(t,8)/2;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fr:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kh:case zo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vo:case Ho:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(n){switch(n){case nn:case Ch:return{byteLength:1,components:1};case Vs:case Ph:case ci:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case Ai:case El:case wn:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ag(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):Br("canvas")}function v(R,b,H){let K=1,tt=Et(R);if((tt.width>H||tt.height>H)&&(K=H/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(K*tt.width),yt=Math.floor(K*tt.height);u===void 0&&(u=g($,yt));let lt=b?g($,yt):u;return lt.width=$,lt.height=yt,lt.getContext("2d").drawImage(R,0,0,$,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+yt+")."),lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function p(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,b,H,K,tt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),b===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),b===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),b===n.RGBA){let yt=tt?na:jt.getTransfer(K);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=yt===te?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,b){let H;return R?b===null||b===Ai||b===os?H=n.DEPTH24_STENCIL8:b===wn?H=n.DEPTH32F_STENCIL8:b===Vs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ai||b===os?H=n.DEPTH_COMPONENT24:b===wn?H=n.DEPTH_COMPONENT32F:b===Vs&&(H=n.DEPTH_COMPONENT16),H}function I(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==Be?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){let b=R.target;b.removeEventListener("dispose",E),T(b),b.isVideoTexture&&h.delete(b)}function C(R){let b=R.target;b.removeEventListener("dispose",C),y(b)}function T(R){let b=i.get(R);if(b.__webglInit===void 0)return;let H=R.source,K=d.get(H);if(K){let tt=K[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(R),Object.keys(K).length===0&&d.delete(H)}i.remove(R)}function S(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let H=R.source,K=d.get(H);delete K[b.__cacheKey],a.memory.textures--}function y(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let tt=0;tt<b.__webglFramebuffer[K].length;tt++)n.deleteFramebuffer(b.__webglFramebuffer[K][tt]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=R.textures;for(let K=0,tt=H.length;K<tt;K++){let $=i.get(H[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(H[K])}i.remove(R)}let P=0;function N(){P=0}function A(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function L(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function V(R,b){let H=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,R,b);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function B(R,b){let H=i.get(R);if(R.version>0&&H.__version!==R.version){J(H,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function Z(R,b){let H=i.get(R);if(R.version>0&&H.__version!==R.version){J(H,R,b);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function G(R,b){let H=i.get(R);if(R.version>0&&H.__version!==R.version){nt(H,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let Y={[zs]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[go]:n.MIRRORED_REPEAT},q={[$e]:n.NEAREST,[rd]:n.NEAREST_MIPMAP_NEAREST,[ar]:n.NEAREST_MIPMAP_LINEAR,[Be]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[En]:n.LINEAR_MIPMAP_LINEAR},et={[ld]:n.NEVER,[pd]:n.ALWAYS,[cd]:n.LESS,[Bh]:n.LEQUAL,[hd]:n.EQUAL,[fd]:n.GEQUAL,[ud]:n.GREATER,[dd]:n.NOTEQUAL};function pt(R,b){if(b.type===wn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Be||b.magFilter===Aa||b.magFilter===ar||b.magFilter===En||b.minFilter===Be||b.minFilter===Aa||b.minFilter===ar||b.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Y[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Y[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Y[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,q[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,q[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==ar&&b.minFilter!==En||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Vt(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));let K=b.source,tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));let $=L(b);if($!==R.__cacheKey){tt[$]===void 0&&(tt[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[$].usedTimes++;let yt=tt[R.__cacheKey];yt!==void 0&&(tt[R.__cacheKey].usedTimes--,yt.usedTimes===0&&S(b)),R.__cacheKey=$,R.__webglTexture=tt[$].texture}return H}function J(R,b,H){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);let tt=Vt(R,b),$=b.source;e.bindTexture(K,R.__webglTexture,n.TEXTURE0+H);let yt=i.get($);if($.version!==yt.__version||tt===!0){e.activeTexture(n.TEXTURE0+H);let lt=jt.getPrimaries(jt.workingColorSpace),ft=b.colorSpace===dn?null:jt.getPrimaries(b.colorSpace),Yt=b.colorSpace===dn||lt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let it=v(b.image,!1,s.maxTextureSize);it=ae(b,it);let mt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),Ct=M(b.internalFormat,mt,At,b.colorSpace,b.isVideoTexture);pt(K,b);let gt,Wt=b.mipmaps,kt=b.isVideoTexture!==!0,ie=yt.__version===void 0||tt===!0,F=$.dataReady,ot=I(b,it);if(b.isDepthTexture)Ct=_(b.format===ls,b.type),ie&&(kt?e.texStorage2D(n.TEXTURE_2D,1,Ct,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Ct,it.width,it.height,0,mt,At,null));else if(b.isDataTexture)if(Wt.length>0){kt&&ie&&e.texStorage2D(n.TEXTURE_2D,ot,Ct,Wt[0].width,Wt[0].height);for(let j=0,Q=Wt.length;j<Q;j++)gt=Wt[j],kt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(n.TEXTURE_2D,j,Ct,gt.width,gt.height,0,mt,At,gt.data);b.generateMipmaps=!1}else kt?(ie&&e.texStorage2D(n.TEXTURE_2D,ot,Ct,it.width,it.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,mt,At,it.data)):e.texImage2D(n.TEXTURE_2D,0,Ct,it.width,it.height,0,mt,At,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Ct,Wt[0].width,Wt[0].height,it.depth);for(let j=0,Q=Wt.length;j<Q;j++)if(gt=Wt[j],b.format!==fn)if(mt!==null)if(kt){if(F)if(b.layerUpdates.size>0){let ut=qc(gt.width,gt.height,b.format,b.type);for(let ct of b.layerUpdates){let Lt=gt.data.subarray(ct*ut/gt.data.BYTES_PER_ELEMENT,(ct+1)*ut/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,ct,gt.width,gt.height,1,mt,Lt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,gt.width,gt.height,it.depth,mt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Ct,gt.width,gt.height,it.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,gt.width,gt.height,it.depth,mt,At,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,Ct,gt.width,gt.height,it.depth,0,mt,At,gt.data)}else{kt&&ie&&e.texStorage2D(n.TEXTURE_2D,ot,Ct,Wt[0].width,Wt[0].height);for(let j=0,Q=Wt.length;j<Q;j++)gt=Wt[j],b.format!==fn?mt!==null?kt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(n.TEXTURE_2D,j,Ct,gt.width,gt.height,0,mt,At,gt.data)}else if(b.isDataArrayTexture)if(kt){if(ie&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Ct,it.width,it.height,it.depth),F)if(b.layerUpdates.size>0){let j=qc(it.width,it.height,b.format,b.type);for(let Q of b.layerUpdates){let ut=it.data.subarray(Q*j/it.data.BYTES_PER_ELEMENT,(Q+1)*j/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,mt,At,ut)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,At,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,it.width,it.height,it.depth,0,mt,At,it.data);else if(b.isData3DTexture)kt?(ie&&e.texStorage3D(n.TEXTURE_3D,ot,Ct,it.width,it.height,it.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,At,it.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,it.width,it.height,it.depth,0,mt,At,it.data);else if(b.isFramebufferTexture){if(ie)if(kt)e.texStorage2D(n.TEXTURE_2D,ot,Ct,it.width,it.height);else{let j=it.width,Q=it.height;for(let ut=0;ut<ot;ut++)e.texImage2D(n.TEXTURE_2D,ut,Ct,j,Q,0,mt,At,null),j>>=1,Q>>=1}}else if(Wt.length>0){if(kt&&ie){let j=Et(Wt[0]);e.texStorage2D(n.TEXTURE_2D,ot,Ct,j.width,j.height)}for(let j=0,Q=Wt.length;j<Q;j++)gt=Wt[j],kt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt,At,gt):e.texImage2D(n.TEXTURE_2D,j,Ct,mt,At,gt);b.generateMipmaps=!1}else if(kt){if(ie){let j=Et(it);e.texStorage2D(n.TEXTURE_2D,ot,Ct,j.width,j.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,At,it)}else e.texImage2D(n.TEXTURE_2D,0,Ct,mt,At,it);p(b)&&f(K),yt.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function nt(R,b,H){if(b.image.length!==6)return;let K=Vt(R,b),tt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let $=i.get(tt);if(tt.version!==$.__version||K===!0){e.activeTexture(n.TEXTURE0+H);let yt=jt.getPrimaries(jt.workingColorSpace),lt=b.colorSpace===dn?null:jt.getPrimaries(b.colorSpace),ft=b.colorSpace===dn||yt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let Q=0;Q<6;Q++)!Yt&&!it?mt[Q]=v(b.image[Q],!0,s.maxCubemapSize):mt[Q]=it?b.image[Q].image:b.image[Q],mt[Q]=ae(b,mt[Q]);let At=mt[0],Ct=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Wt=M(b.internalFormat,Ct,gt,b.colorSpace),kt=b.isVideoTexture!==!0,ie=$.__version===void 0||K===!0,F=tt.dataReady,ot=I(b,At);pt(n.TEXTURE_CUBE_MAP,b);let j;if(Yt){kt&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Wt,At.width,At.height);for(let Q=0;Q<6;Q++){j=mt[Q].mipmaps;for(let ut=0;ut<j.length;ut++){let ct=j[ut];b.format!==fn?Ct!==null?kt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ct.width,ct.height,Ct,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ct.width,ct.height,Ct,gt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Wt,ct.width,ct.height,0,Ct,gt,ct.data)}}}else{if(j=b.mipmaps,kt&&ie){j.length>0&&ot++;let Q=Et(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,mt[Q].width,mt[Q].height,Ct,gt,mt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,mt[Q].width,mt[Q].height,0,Ct,gt,mt[Q].data);for(let ut=0;ut<j.length;ut++){let Lt=j[ut].image[Q].image;kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Lt.width,Lt.height,Ct,gt,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Wt,Lt.width,Lt.height,0,Ct,gt,Lt.data)}}else{kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct,gt,mt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Ct,gt,mt[Q]);for(let ut=0;ut<j.length;ut++){let ct=j[ut];kt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Ct,gt,ct.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Wt,Ct,gt,ct.image[Q])}}}p(b)&&f(n.TEXTURE_CUBE_MAP),$.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function dt(R,b,H,K,tt,$){let yt=r.convert(H.format,H.colorSpace),lt=r.convert(H.type),ft=M(H.internalFormat,yt,lt,H.colorSpace),Yt=i.get(b),it=i.get(H);if(it.__renderTarget=b,!Yt.__hasExternalTextures){let mt=Math.max(1,b.width>>$),At=Math.max(1,b.height>>$);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,ft,mt,At,b.depth,0,yt,lt,null):e.texImage2D(tt,$,ft,mt,At,0,yt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,tt,it.__webglTexture,0,Ht(b)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,tt,it.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(R,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let K=b.depthTexture,tt=K&&K.isDepthTexture?K.type:null,$=_(b.stencilBuffer,tt),yt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=Ht(b);Gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,$,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,$,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,$,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,R)}else{let K=b.textures;for(let tt=0;tt<K.length;tt++){let $=K[tt],yt=r.convert($.format,$.colorSpace),lt=r.convert($.type),ft=M($.internalFormat,yt,lt,$.colorSpace),Yt=Ht(b);H&&Gt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,ft,b.width,b.height):Gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,ft,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ft,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let tt=K.__webglTexture,$=Ht(b);if(b.depthTexture.format===es)Gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(b.depthTexture.format===ls)Gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Dt(R){let b=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");bt(b.__webglFramebuffer,R)}else if(H){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),rt(b.__webglDepthbuffer[K],R,!1);else{let tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),rt(b.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(R,b,H){let K=i.get(R);b!==void 0&&dt(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Dt(R)}function pe(R){let b=R.texture,H=i.get(R),K=i.get(b);R.addEventListener("dispose",C);let tt=R.textures,$=R.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,a.memory.textures++),$){H.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[lt]=[];for(let ft=0;ft<b.mipmaps.length;ft++)H.__webglFramebuffer[lt][ft]=n.createFramebuffer()}else H.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)H.__webglFramebuffer[lt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(yt)for(let lt=0,ft=tt.length;lt<ft;lt++){let Yt=i.get(tt[lt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Gt(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let ft=tt[lt];H.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[lt]);let Yt=r.convert(ft.format,ft.colorSpace),it=r.convert(ft.type),mt=M(ft.internalFormat,Yt,it,ft.colorSpace,R.isXRRenderTarget===!0),At=Ht(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,mt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,H.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),pt(n.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)dt(H.__webglFramebuffer[lt][ft],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else dt(H.__webglFramebuffer[lt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);p(b)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let lt=0,ft=tt.length;lt<ft;lt++){let Yt=tt[lt],it=i.get(Yt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),pt(n.TEXTURE_2D,Yt),dt(H.__webglFramebuffer,R,Yt,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),p(Yt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,K.__webglTexture),pt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)dt(H.__webglFramebuffer[ft],R,b,n.COLOR_ATTACHMENT0,lt,ft);else dt(H.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,lt,0);p(b)&&f(lt),e.unbindTexture()}R.depthBuffer&&Dt(R)}function Xt(R){let b=R.textures;for(let H=0,K=b.length;H<K;H++){let tt=b[H];if(p(tt)){let $=x(R),yt=i.get(tt).__webglTexture;e.bindTexture($,yt),f($),e.unbindTexture()}}}let ye=[],z=[];function Qe(R){if(R.samples>0){if(Gt(R)===!1){let b=R.textures,H=R.width,K=R.height,tt=n.COLOR_BUFFER_BIT,$=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(R),lt=b.length>1;if(lt)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Yt=i.get(b[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,tt,n.NEAREST),l===!0&&(ye.length=0,z.length=0,ye.push(n.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ye.push($),z.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Yt=i.get(b[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ht(R){return Math.min(s.maxSamples,R.samples)}function Gt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ae(R,b){let H=R.colorSpace,K=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ps&&H!==dn&&(jt.getTransfer(H)===te?(K!==fn||tt!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=zt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Gt}function og(n,t){function e(i,s=dn){let r,a=jt.getTransfer(s);if(i===nn)return n.UNSIGNED_BYTE;if(i===wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return n.BYTE;if(i===Ph)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===Dh)return n.ALPHA;if(i===Uh)return n.RGB;if(i===fn)return n.RGBA;if(i===Lh)return n.LUMINANCE;if(i===Nh)return n.LUMINANCE_ALPHA;if(i===es)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===Al)return n.RED;if(i===Rl)return n.RED_INTEGER;if(i===Fh)return n.RG;if(i===Cl)return n.RG_INTEGER;if(i===Pl)return n.RGBA_INTEGER;if(i===Dr||i===Ur||i===Lr||i===Nr)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vo||i===xo||i===_o||i===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mo||i===So||i===bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mo||i===So)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Do||i===Uo||i===Lo||i===No||i===Fo||i===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===To)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ao)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ro)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Co)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Po)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Io)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===No)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fr||i===Oo||i===Bo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fr)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kh||i===zo||i===Vo||i===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var rl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Je=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`,al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ce,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new me({vertexShader:cg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new ze(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ol=class extends oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,v=new al,p=e.getContextAttributes(),f=null,x=null,M=[],_=[],I=new St,E=null,C=new Xe;C.viewport=new Zt;let T=new Xe;T.viewport=new Zt;let S=[C,T],y=new rl,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=M[J];return nt===void 0&&(nt=new Bs,M[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=M[J];return nt===void 0&&(nt=new Bs,M[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=M[J];return nt===void 0&&(nt=new Bs,M[J]=nt),nt.getHandSpace()};function A(J){let nt=_.indexOf(J.inputSource);if(nt===-1)return;let dt=M[nt];dt!==void 0&&(dt.update(J.inputSource,J.frame,c||a),dt.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let J=0;J<M.length;J++){let nt=_[J];nt!==null&&(_[J]=null,M[J].disconnect(nt))}P=null,N=null,v.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,x=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let nt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new sn(m.framebufferWidth,m.framebufferHeight,{format:fn,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let nt=null,dt=null,rt=null;p.depth&&(rt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=p.stencil?ls:es,dt=p.stencil?os:Ai);let bt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new sn(d.textureWidth,d.textureHeight,{format:fn,type:nn,depthTexture:new Zr(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(J){for(let nt=0;nt<J.removed.length;nt++){let dt=J.removed[nt],rt=_.indexOf(dt);rt>=0&&(_[rt]=null,M[rt].disconnect(dt))}for(let nt=0;nt<J.added.length;nt++){let dt=J.added[nt],rt=_.indexOf(dt);if(rt===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=_.length){_.push(dt),rt=Dt;break}else if(_[Dt]===null){_[Dt]=dt,rt=Dt;break}if(rt===-1)break}let bt=M[rt];bt&&bt.connect(dt)}}let B=new U,Z=new U;function G(J,nt,dt){B.setFromMatrixPosition(nt.matrixWorld),Z.setFromMatrixPosition(dt.matrixWorld);let rt=B.distanceTo(Z),bt=nt.projectionMatrix.elements,Dt=dt.projectionMatrix.elements,zt=bt[14]/(bt[10]-1),pe=bt[14]/(bt[10]+1),Xt=(bt[9]+1)/bt[5],ye=(bt[9]-1)/bt[5],z=(bt[8]-1)/bt[0],Qe=(Dt[8]+1)/Dt[0],Ht=zt*z,Gt=zt*Qe,wt=rt/(-z+Qe),ae=wt*-z;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ae),J.translateZ(wt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),bt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Et=zt+wt,R=pe+wt,b=Ht-ae,H=Gt+(rt-ae),K=Xt*pe/R*Et,tt=ye*pe/R*Et;J.projectionMatrix.makePerspective(b,H,K,tt,Et,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Y(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let nt=J.near,dt=J.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),y.near=T.near=C.near=nt,y.far=T.far=C.far=dt,(P!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,N=y.far),C.layers.mask=J.layers.mask|2,T.layers.mask=J.layers.mask|4,y.layers.mask=C.layers.mask|T.layers.mask;let rt=J.parent,bt=y.cameras;Y(y,rt);for(let Dt=0;Dt<bt.length;Dt++)Y(bt[Dt],rt);bt.length===2?G(y,C,T):y.projectionMatrix.copy(C.projectionMatrix),q(J,y,rt)};function q(J,nt,dt){dt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(dt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let et=null;function pt(J,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let dt=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let rt=!1;dt.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Dt=0;Dt<dt.length;Dt++){let zt=dt[Dt],pe=null;if(m!==null)pe=m.getViewport(zt);else{let ye=u.getViewSubImage(d,zt);pe=ye.viewport,Dt===0&&(t.setRenderTargetTextures(x,ye.colorTexture,d.ignoreDepthValues?void 0:ye.depthStencilTexture),t.setRenderTarget(x))}let Xt=S[Dt];Xt===void 0&&(Xt=new Xe,Xt.layers.enable(Dt),Xt.viewport=new Zt,S[Dt]=Xt),Xt.matrix.fromArray(zt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(zt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(pe.x,pe.y,pe.width,pe.height),Dt===0&&(y.matrix.copy(Xt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(Xt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Dt=u.getDepthInformation(dt[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,s.renderState)}}for(let dt=0;dt<M.length;dt++){let rt=_[dt],bt=M[dt];rt!==null&&bt!==void 0&&bt.update(rt,nt,c||a)}et&&et(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Vt=new Gh;Vt.setAnimationLoop(pt),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},Mi=new rn,ug=new Rt;function dg(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Hh(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,x,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,x,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ue&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ue&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=t.get(f),M=x.envMap,_=x.envMapRotation;M&&(p.envMap.value=M,Mi.copy(_),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),p.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Mi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,x,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=M*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ue&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let x=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fg(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let _=M.program;i.uniformBlockBinding(x,_)}function c(x,M){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",p));let I=M.program;i.updateUBOMapping(x,I);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let M=u();x.__bindingPointIndex=M;let _=n.createBuffer(),I=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=s[x.id],_=x.uniforms,I=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,C=_.length;E<C;E++){let T=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,y=T.length;S<y;S++){let P=T[S];if(m(P,E,S,I)===!0){let N=P.__offset,A=Array.isArray(P.value)?P.value:[P.value],L=0;for(let V=0;V<A.length;V++){let B=A[V],Z=v(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,N+L,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,L),L+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,M,_,I){let E=x.value,C=M+"_"+_;if(I[C]===void 0)return typeof E=="number"||typeof E=="boolean"?I[C]=E:I[C]=E.clone(),!0;{let T=I[C];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return I[C]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(x){let M=x.uniforms,_=0,I=16;for(let C=0,T=M.length;C<T;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,P=S.length;y<P;y++){let N=S[y],A=Array.isArray(N.value)?N.value:[N.value];for(let L=0,V=A.length;L<V;L++){let B=A[L],Z=v(B),G=_%I,Y=G%Z.boundary,q=G+Y;_+=Y,q!==0&&I-q<Z.storage&&(_+=I-q),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=Z.storage}}}let E=_%I;return E>0&&(_+=I-E),x.__size=_,x.__cache={},this}function v(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){let M=x.target;M.removeEventListener("dispose",p);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var th=class{constructor(t={}){let{canvas:e=gd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,f=null,x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=ii,this.toneMappingExposure=1;let _=this,I=!1,E=0,C=0,T=null,S=-1,y=null,P=new Zt,N=new Zt,A=null,L=new Tt(0),V=0,B=e.width,Z=e.height,G=1,Y=null,q=null,et=new Zt(0,0,B,Z),pt=new Zt(0,0,B,Z),Vt=!1,J=new Xs,nt=!1,dt=!1,rt=new Rt,bt=new Rt,Dt=new U,zt=new Zt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function ye(){return T===null?G:1}let z=i;function Qe(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),z===null){let k="webgl2";if(z=Qe(k,w),z===null)throw Qe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Gt,wt,ae,Et,R,b,H,K,tt,$,yt,lt,ft,Yt,it,mt,At,Ct,gt,Wt,kt,ie,F;function ot(){Ht=new C0(z),Ht.init(),kt=new og(z,Ht),Gt=new b0(z,Ht,t,kt),wt=new sg(z,Ht),Gt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),ae=new D0(z),Et=new Xm,R=new ag(z,Ht,wt,Et,Gt,kt,ae),b=new w0(_),H=new R0(_),K=new Od(z),ie=new M0(z,K),tt=new P0(z,K,ae,ie),$=new L0(z,tt,K,ae),Ct=new U0(z,Gt,R),it=new E0(Et),yt=new Wm(_,b,H,Ht,Gt,ie,it),lt=new dg(_,Et),ft=new jm,Yt=new qm(Ht),At=new y0(_,b,H,wt,$,m,l),mt=new ng(_,$,Gt),F=new fg(z,ae,Gt,wt),gt=new S0(z,Ht,ae),Wt=new I0(z,Ht,ae),ae.programs=yt.programs,_.capabilities=Gt,_.extensions=Ht,_.properties=Et,_.renderLists=ft,_.shadowMap=mt,_.state=wt,_.info=ae}ot();let j=new ol(_,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(B,Z,!1))},this.getSize=function(w){return w.set(B,Z)},this.setSize=function(w,k,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,Z=k,e.width=Math.floor(w*G),e.height=Math.floor(k*G),W===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(B*G,Z*G).floor()},this.setDrawingBufferSize=function(w,k,W){B=w,Z=k,G=W,e.width=Math.floor(w*W),e.height=Math.floor(k*W),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,k,W,X){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,k,W,X),wt.viewport(P.copy(et).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(pt)},this.setScissor=function(w,k,W,X){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,k,W,X),wt.scissor(N.copy(pt).multiplyScalar(G).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(w){wt.setScissorTest(Vt=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){q=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(w=!0,k=!0,W=!0){let X=0;if(w){let O=!1;if(T!==null){let st=T.texture.format;O=st===Pl||st===Cl||st===Rl}if(O){let st=T.texture.type,ht=st===nn||st===Ai||st===Vs||st===os||st===wl||st===Tl,vt=At.getClearColor(),xt=At.getClearAlpha(),Pt=vt.r,Nt=vt.g,_t=vt.b;ht?(g[0]=Pt,g[1]=Nt,g[2]=_t,g[3]=xt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Pt,v[1]=Nt,v[2]=_t,v[3]=xt,z.clearBufferiv(z.COLOR,0,v))}else X|=z.COLOR_BUFFER_BIT}k&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Yt.dispose(),Et.dispose(),b.dispose(),H.dispose(),$.dispose(),ie.dispose(),F.dispose(),yt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Zl),j.removeEventListener("sessionend",Jl),pi.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=ae.autoReset,k=mt.enabled,W=mt.autoUpdate,X=mt.needsUpdate,O=mt.type;ot(),ae.autoReset=w,mt.enabled=k,mt.autoUpdate=W,mt.needsUpdate=X,mt.type=O}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Lt(w){let k=w.target;k.removeEventListener("dispose",Lt),ve(k)}function ve(w){Pe(w),Et.remove(w)}function Pe(w){let k=Et.get(w).programs;k!==void 0&&(k.forEach(function(W){yt.releaseProgram(W)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,W,X,O,st){k===null&&(k=pe);let ht=O.isMesh&&O.matrixWorld.determinant()<0,vt=Ru(w,k,W,X,O);wt.setMaterial(X,ht);let xt=W.index,Pt=1;if(X.wireframe===!0){if(xt=tt.getWireframeAttribute(W),xt===void 0)return;Pt=2}let Nt=W.drawRange,_t=W.attributes.position,Jt=Nt.start*Pt,se=(Nt.start+Nt.count)*Pt;st!==null&&(Jt=Math.max(Jt,st.start*Pt),se=Math.min(se,(st.start+st.count)*Pt)),xt!==null?(Jt=Math.max(Jt,0),se=Math.min(se,xt.count)):_t!=null&&(Jt=Math.max(Jt,0),se=Math.min(se,_t.count));let oe=se-Jt;if(oe<0||oe===1/0)return;ie.setup(O,X,vt,W,xt);let He,$t=gt;if(xt!==null&&(He=K.get(xt),$t=Wt,$t.setIndex(He)),O.isMesh)X.wireframe===!0?(wt.setLineWidth(X.wireframeLinewidth*ye()),$t.setMode(z.LINES)):$t.setMode(z.TRIANGLES);else if(O.isLine){let Mt=X.linewidth;Mt===void 0&&(Mt=1),wt.setLineWidth(Mt*ye()),O.isLineSegments?$t.setMode(z.LINES):O.isLineLoop?$t.setMode(z.LINE_LOOP):$t.setMode(z.LINE_STRIP)}else O.isPoints?$t.setMode(z.POINTS):O.isSprite&&$t.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)$t.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))$t.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Mt=O._multiDrawStarts,Ln=O._multiDrawCounts,Kt=O._multiDrawCount,ln=xt?K.get(xt).bytesPerElement:1,ki=Et.get(X).currentProgram.getUniforms();for(let Ye=0;Ye<Kt;Ye++)ki.setValue(z,"_gl_DrawID",Ye),$t.render(Mt[Ye]/ln,Ln[Ye])}else if(O.isInstancedMesh)$t.renderInstances(Jt,oe,O.count);else if(W.isInstancedBufferGeometry){let Mt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ln=Math.min(W.instanceCount,Mt);$t.renderInstances(Jt,oe,Ln)}else $t.render(Jt,oe)};function qt(w,k,W){w.transparent===!0&&w.side===Oe&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,rr(w,k,W),w.side=ri,w.needsUpdate=!0,rr(w,k,W),w.side=Oe):rr(w,k,W)}this.compile=function(w,k,W=null){W===null&&(W=w),f=Yt.get(W),f.init(k),M.push(f),W.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==W&&w.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let st=O.material;if(st)if(Array.isArray(st))for(let ht=0;ht<st.length;ht++){let vt=st[ht];qt(vt,W,O),X.add(vt)}else qt(st,W,O),X.add(st)}),M.pop(),f=null,X},this.compileAsync=function(w,k,W=null){let X=this.compile(w,k,W);return new Promise(O=>{function st(){if(X.forEach(function(ht){Et.get(ht).currentProgram.isReady()&&X.delete(ht)}),X.size===0){O(w);return}setTimeout(st,10)}Ht.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let on=null;function Un(w){on&&on(w)}function Zl(){pi.stop()}function Jl(){pi.start()}let pi=new Gh;pi.setAnimationLoop(Un),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(w){on=w,j.setAnimationLoop(w),w===null?pi.stop():pi.start()},j.addEventListener("sessionstart",Zl),j.addEventListener("sessionend",Jl),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,k,T),f=Yt.get(w,M.length),f.init(k),M.push(f),bt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(bt),dt=this.localClippingEnabled,nt=it.init(this.clippingPlanes,dt),p=ft.get(w,x.length),p.init(),x.push(p),j.enabled===!0&&j.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&Ea(st,k,-1/0,_.sortObjects)}Ea(w,k,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(Y,q),Xt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Xt&&At.addToRenderList(p,w),this.info.render.frame++,nt===!0&&it.beginShadows();let W=f.state.shadowsArray;mt.render(W,w,k),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=p.opaque,O=p.transmissive;if(f.setupLights(),k.isArrayCamera){let st=k.cameras;if(O.length>0)for(let ht=0,vt=st.length;ht<vt;ht++){let xt=st[ht];Kl(X,O,w,xt)}Xt&&At.render(w);for(let ht=0,vt=st.length;ht<vt;ht++){let xt=st[ht];$l(p,w,xt,xt.viewport)}}else O.length>0&&Kl(X,O,w,k),Xt&&At.render(w),$l(p,w,k);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(_,w,k),ie.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],nt===!0&&it.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Ea(w,k,W,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){X&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(bt);let ht=$.update(w),vt=w.material;vt.visible&&p.push(w,ht,vt,W,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let ht=$.update(w),vt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),zt.copy(ht.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(bt)),Array.isArray(vt)){let xt=ht.groups;for(let Pt=0,Nt=xt.length;Pt<Nt;Pt++){let _t=xt[Pt],Jt=vt[_t.materialIndex];Jt&&Jt.visible&&p.push(w,ht,Jt,W,zt.z,_t)}}else vt.visible&&p.push(w,ht,vt,W,zt.z,null)}}let st=w.children;for(let ht=0,vt=st.length;ht<vt;ht++)Ea(st[ht],k,W,X)}function $l(w,k,W,X){let O=w.opaque,st=w.transmissive,ht=w.transparent;f.setupLightsView(W),nt===!0&&it.setGlobalState(_.clippingPlanes,W),X&&wt.viewport(P.copy(X)),O.length>0&&sr(O,k,W),st.length>0&&sr(st,k,W),ht.length>0&&sr(ht,k,W),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Kl(w,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new sn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?ci:nn,minFilter:En,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let st=f.state.transmissionRenderTarget[X.id],ht=X.viewport||P;st.setSize(ht.z,ht.w);let vt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(L),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Xt&&At.render(W);let xt=_.toneMapping;_.toneMapping=ii;let Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),nt===!0&&it.setGlobalState(_.clippingPlanes,X),sr(w,W,X),R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let _t=0,Jt=k.length;_t<Jt;_t++){let se=k[_t],oe=se.object,He=se.geometry,$t=se.material,Mt=se.group;if($t.side===Oe&&oe.layers.test(X.layers)){let Ln=$t.side;$t.side=Ue,$t.needsUpdate=!0,Ql(oe,W,X,He,$t,Mt),$t.side=Ln,$t.needsUpdate=!0,Nt=!0}}Nt===!0&&(R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st))}_.setRenderTarget(vt),_.setClearColor(L,V),Pt!==void 0&&(X.viewport=Pt),_.toneMapping=xt}function sr(w,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let O=0,st=w.length;O<st;O++){let ht=w[O],vt=ht.object,xt=ht.geometry,Pt=X===null?ht.material:X,Nt=ht.group;vt.layers.test(W.layers)&&Ql(vt,k,W,xt,Pt,Nt)}}function Ql(w,k,W,X,O,st){w.onBeforeRender(_,k,W,X,O,st),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,k,W,X,w,st),O.transparent===!0&&O.side===Oe&&O.forceSinglePass===!1?(O.side=Ue,O.needsUpdate=!0,_.renderBufferDirect(W,k,X,O,w,st),O.side=ri,O.needsUpdate=!0,_.renderBufferDirect(W,k,X,O,w,st),O.side=Oe):_.renderBufferDirect(W,k,X,O,w,st),w.onAfterRender(_,k,W,X,O,st)}function rr(w,k,W){k.isScene!==!0&&(k=pe);let X=Et.get(w),O=f.state.lights,st=f.state.shadowsArray,ht=O.state.version,vt=yt.getParameters(w,O.state,st,k,W),xt=yt.getProgramCacheKey(vt),Pt=X.programs;X.environment=w.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(w.isMeshStandardMaterial?H:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",Lt),Pt=new Map,X.programs=Pt);let Nt=Pt.get(xt);if(Nt!==void 0){if(X.currentProgram===Nt&&X.lightsStateVersion===ht)return tc(w,vt),Nt}else vt.uniforms=yt.getUniforms(w),w.onBeforeCompile(vt,_),Nt=yt.acquireProgram(vt,xt),Pt.set(xt,Nt),X.uniforms=vt.uniforms;let _t=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=it.uniform),tc(w,vt),X.needsLights=Pu(w),X.lightsStateVersion=ht,X.needsLights&&(_t.ambientLightColor.value=O.state.ambient,_t.lightProbe.value=O.state.probe,_t.directionalLights.value=O.state.directional,_t.directionalLightShadows.value=O.state.directionalShadow,_t.spotLights.value=O.state.spot,_t.spotLightShadows.value=O.state.spotShadow,_t.rectAreaLights.value=O.state.rectArea,_t.ltc_1.value=O.state.rectAreaLTC1,_t.ltc_2.value=O.state.rectAreaLTC2,_t.pointLights.value=O.state.point,_t.pointLightShadows.value=O.state.pointShadow,_t.hemisphereLights.value=O.state.hemi,_t.directionalShadowMap.value=O.state.directionalShadowMap,_t.directionalShadowMatrix.value=O.state.directionalShadowMatrix,_t.spotShadowMap.value=O.state.spotShadowMap,_t.spotLightMatrix.value=O.state.spotLightMatrix,_t.spotLightMap.value=O.state.spotLightMap,_t.pointShadowMap.value=O.state.pointShadowMap,_t.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Nt,X.uniformsList=null,Nt}function ql(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=is.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function tc(w,k){let W=Et.get(w);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Ru(w,k,W,X,O){k.isScene!==!0&&(k=pe),R.resetTextureUnits();let st=k.fog,ht=X.isMeshStandardMaterial?k.environment:null,vt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ps,xt=(X.isMeshStandardMaterial?H:b).get(X.envMap||ht),Pt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Nt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),_t=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,se=!!W.morphAttributes.color,oe=ii;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(oe=_.toneMapping);let He=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$t=He!==void 0?He.length:0,Mt=Et.get(X),Ln=f.state.lights;if(nt===!0&&(dt===!0||w!==y)){let qe=w===y&&X.id===S;it.setState(X,w,qe)}let Kt=!1;X.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Ln.state.version||Mt.outputColorSpace!==vt||O.isBatchedMesh&&Mt.batching===!1||!O.isBatchedMesh&&Mt.batching===!0||O.isBatchedMesh&&Mt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Mt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Mt.instancing===!1||!O.isInstancedMesh&&Mt.instancing===!0||O.isSkinnedMesh&&Mt.skinning===!1||!O.isSkinnedMesh&&Mt.skinning===!0||O.isInstancedMesh&&Mt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Mt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Mt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Mt.instancingMorph===!1&&O.morphTexture!==null||Mt.envMap!==xt||X.fog===!0&&Mt.fog!==st||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==it.numPlanes||Mt.numIntersection!==it.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Nt||Mt.morphTargets!==_t||Mt.morphNormals!==Jt||Mt.morphColors!==se||Mt.toneMapping!==oe||Mt.morphTargetsCount!==$t)&&(Kt=!0):(Kt=!0,Mt.__version=X.version);let ln=Mt.currentProgram;Kt===!0&&(ln=rr(X,k,O));let ki=!1,Ye=!1,As=!1,le=ln.getUniforms(),Mn=Mt.uniforms;if(wt.useProgram(ln.program)&&(ki=!0,Ye=!0,As=!0),X.id!==S&&(S=X.id,Ye=!0),ki||y!==w){wt.buffers.depth.getReversed()?(rt.copy(w.projectionMatrix),xd(rt),_d(rt),le.setValue(z,"projectionMatrix",rt)):le.setValue(z,"projectionMatrix",w.projectionMatrix),le.setValue(z,"viewMatrix",w.matrixWorldInverse);let Jn=le.map.cameraPosition;Jn!==void 0&&Jn.setValue(z,Dt.setFromMatrixPosition(w.matrixWorld)),Gt.logarithmicDepthBuffer&&le.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&le.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Ye=!0,As=!0)}if(O.isSkinnedMesh){le.setOptional(z,O,"bindMatrix"),le.setOptional(z,O,"bindMatrixInverse");let qe=O.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),le.setValue(z,"boneTexture",qe.boneTexture,R))}O.isBatchedMesh&&(le.setOptional(z,O,"batchingTexture"),le.setValue(z,"batchingTexture",O._matricesTexture,R),le.setOptional(z,O,"batchingIdTexture"),le.setValue(z,"batchingIdTexture",O._indirectTexture,R),le.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&le.setValue(z,"batchingColorTexture",O._colorsTexture,R));let Rs=W.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&Ct.update(O,W,ln),(Ye||Mt.receiveShadow!==O.receiveShadow)&&(Mt.receiveShadow=O.receiveShadow,le.setValue(z,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Mn.envMap.value=xt,Mn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Ye&&(le.setValue(z,"toneMappingExposure",_.toneMappingExposure),Mt.needsLights&&Cu(Mn,As),st&&X.fog===!0&&lt.refreshFogUniforms(Mn,st),lt.refreshMaterialUniforms(Mn,X,G,Z,f.state.transmissionRenderTarget[w.id]),is.upload(z,ql(Mt),Mn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(is.upload(z,ql(Mt),Mn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&le.setValue(z,"center",O.center),le.setValue(z,"modelViewMatrix",O.modelViewMatrix),le.setValue(z,"normalMatrix",O.normalMatrix),le.setValue(z,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let qe=X.uniformsGroups;for(let Jn=0,$n=qe.length;Jn<$n;Jn++){let ec=qe[Jn];F.update(ec,ln),F.bind(ec,ln)}}return ln}function Cu(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Pu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,k,W){Et.get(w.texture).__webglTexture=k,Et.get(w.depthTexture).__webglTexture=W;let X=Et.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let W=Et.get(w);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,W=0){T=w,E=k,C=W;let X=!0,O=null,st=!1,ht=!1;if(w){let xt=Et.get(w);if(xt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(xt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(xt.__hasExternalTextures)R.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let _t=w.depthTexture;if(xt.__boundDepthTexture!==_t){if(_t!==null&&Et.has(_t)&&(w.width!==_t.image.width||w.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ht=!0);let Nt=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?O=Nt[k][W]:O=Nt[k],st=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?O=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[W]:O=Nt,P.copy(w.viewport),N.copy(w.scissor),A=w.scissorTest}else P.copy(et).multiplyScalar(G).floor(),N.copy(pt).multiplyScalar(G).floor(),A=Vt;if(wt.bindFramebuffer(z.FRAMEBUFFER,O)&&X&&wt.drawBuffers(w,O),wt.viewport(P),wt.scissor(N),wt.setScissorTest(A),st){let xt=Et.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,W)}else if(ht){let xt=Et.get(w.texture),Pt=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.__webglTexture,W||0,Pt)}S=-1},this.readRenderTargetPixels=function(w,k,W,X,O,st,ht){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){wt.bindFramebuffer(z.FRAMEBUFFER,vt);try{let xt=w.texture,Pt=xt.format,Nt=xt.type;if(!Gt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&W>=0&&W<=w.height-O&&z.readPixels(k,W,X,O,kt.convert(Pt),kt.convert(Nt),st)}finally{let xt=T!==null?Et.get(T).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(w,k,W,X,O,st,ht){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){let xt=w.texture,Pt=xt.format,Nt=xt.type;if(!Gt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-X&&W>=0&&W<=w.height-O){wt.bindFramebuffer(z.FRAMEBUFFER,vt);let _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,st.byteLength,z.STREAM_READ),z.readPixels(k,W,X,O,kt.convert(Pt),kt.convert(Nt),0);let Jt=T!==null?Et.get(T).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Jt);let se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vd(z,se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,st),z.deleteBuffer(_t),z.deleteSync(se),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,W=0){w.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(w.image.width*X),st=Math.floor(w.image.height*X),ht=k!==null?k.x:0,vt=k!==null?k.y:0;R.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,ht,vt,O,st),wt.unbindTexture()},this.copyTextureToTexture=function(w,k,W=null,X=null,O=0){w.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],k=arguments[2],O=arguments[3]||0,W=null);let st,ht,vt,xt,Pt,Nt,_t,Jt,se,oe=w.isCompressedTexture?w.mipmaps[O]:w.image;W!==null?(st=W.max.x-W.min.x,ht=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,xt=W.min.x,Pt=W.min.y,Nt=W.isBox3?W.min.z:0):(st=oe.width,ht=oe.height,vt=oe.depth||1,xt=0,Pt=0,Nt=0),X!==null?(_t=X.x,Jt=X.y,se=X.z):(_t=0,Jt=0,se=0);let He=kt.convert(k.format),$t=kt.convert(k.type),Mt;k.isData3DTexture?(R.setTexture3D(k,0),Mt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Mt=z.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Mt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Ln=z.getParameter(z.UNPACK_ROW_LENGTH),Kt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ln=z.getParameter(z.UNPACK_SKIP_PIXELS),ki=z.getParameter(z.UNPACK_SKIP_ROWS),Ye=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Pt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Nt);let As=w.isDataArrayTexture||w.isData3DTexture,le=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Mn=Et.get(w),Rs=Et.get(k),qe=Et.get(Mn.__renderTarget),Jn=Et.get(Rs.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,qe.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let $n=0;$n<vt;$n++)As&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,O,Nt+$n),w.isDepthTexture?(le&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Et.get(k).__webglTexture,O,se+$n),z.blitFramebuffer(xt,Pt,st,ht,_t,Jt,st,ht,z.DEPTH_BUFFER_BIT,z.NEAREST)):le?z.copyTexSubImage3D(Mt,O,_t,Jt,se+$n,xt,Pt,st,ht):z.copyTexSubImage2D(Mt,O,_t,Jt,se+$n,xt,Pt,st,ht);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else le?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Mt,O,_t,Jt,se,st,ht,vt,He,$t,oe.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Mt,O,_t,Jt,se,st,ht,vt,He,oe.data):z.texSubImage3D(Mt,O,_t,Jt,se,st,ht,vt,He,$t,oe):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,_t,Jt,st,ht,He,$t,oe.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,_t,Jt,oe.width,oe.height,He,oe.data):z.texSubImage2D(z.TEXTURE_2D,O,_t,Jt,st,ht,He,$t,oe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ln),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Kt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ln),z.pixelStorei(z.UNPACK_SKIP_ROWS,ki),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ye),O===0&&k.generateMipmaps&&z.generateMipmap(Mt),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,k,W=null,X=null,O=0){return w.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],k=arguments[3],O=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,W,X,O)},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){E=0,C=0,T=null,wt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Jr=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},hs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fe=new U,Ys=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ll=class extends Ce{constructor(t=null,e=1,i=1,s,r,a,o,l,c=$e,h=$e,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qi=new Rt,eh=new Rt,Ar=[],nh=new Wn,pg=new Rt,Ls=new ce,Ns=new Tn,ih=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qi),nh.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qi),Ns.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(i),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),eh.multiplyMatrices(i,Qi),Ls.matrixWorld=eh,Ls.raycast(t,Ar);for(let a=0,o=Ar.length;a<o;a++){let l=Ar[a];l.instanceId=r,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(s*this.count),s,this.count,Al,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cl=class extends li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sh=new Rt,hl=new Hs,Rr=new Tn,Cr=new U,rh=class extends Le{constructor(t=new Te,e=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;sh.copy(s).invert(),hl.copy(t.ray).applyMatrix4(sh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,v=m;g<v;g++){let p=c.getX(g);Cr.fromBufferAttribute(u,p),ah(Cr,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,v=m;g<v;g++)Cr.fromBufferAttribute(u,g),ah(Cr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ah(n,t,e,i,s,r,a){let o=hl.distanceSqToPoint(n);if(o<e){let l=new U;hl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var oh=class extends Ce{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var lh=class n extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=i+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ch=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,v=[],p=i/2,f=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(m,2));function x(){let _=new U,I=new U,E=0,C=(e-t)/i;for(let T=0;T<=r;T++){let S=[],y=T/r,P=y*(e-t)+t;for(let N=0;N<=s;N++){let A=N/s,L=A*l+o,V=Math.sin(L),B=Math.cos(L);I.x=P*V,I.y=-y*i+p,I.z=P*B,u.push(I.x,I.y,I.z),_.set(V,C,B).normalize(),d.push(_.x,_.y,_.z),m.push(A,1-y),S.push(g++)}v.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){let y=v[S][T],P=v[S+1][T],N=v[S+1][T+1],A=v[S][T+1];(t>0||S!==0)&&(h.push(y,P,A),E+=3),(e>0||S!==r-1)&&(h.push(P,N,A),E+=3)}c.addGroup(f,E,0),f+=E}function M(_){let I=g,E=new St,C=new U,T=0,S=_===!0?t:e,y=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*y,0),d.push(0,y,0),m.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let L=N/s*l+o,V=Math.cos(L),B=Math.sin(L);C.x=S*B,C.y=p*y,C.z=S*V,u.push(C.x,C.y,C.z),d.push(0,y,0),E.x=V*.5+.5,E.y=B*.5*y+.5,m.push(E.x,E.y),g++}for(let N=0;N<s;N++){let A=I+N,L=P+N;_===!0?h.push(L,L+1,A):h.push(L+1,L,A),T+=3}c.addGroup(f,T,_===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ul=class n extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new U,_=new U,I=new U;for(let E=0;E<e.length;E+=3)m(e[E+0],M),m(e[E+1],_),m(e[E+2],I),l(M,_,I,x)}function l(x,M,_,I){let E=I+1,C=[];for(let T=0;T<=E;T++){C[T]=[];let S=x.clone().lerp(_,T/E),y=M.clone().lerp(_,T/E),P=E-T;for(let N=0;N<=P;N++)N===0&&T===E?C[T][N]=S:C[T][N]=S.clone().lerp(y,N/P)}for(let T=0;T<E;T++)for(let S=0;S<2*(E-T)-1;S++){let y=Math.floor(S/2);S%2===0?(d(C[T][y+1]),d(C[T+1][y]),d(C[T][y])):(d(C[T][y+1]),d(C[T+1][y+1]),d(C[T+1][y]))}}function c(x){let M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(x),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let x=new U;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let _=p(x)/2/Math.PI+.5,I=f(x)/Math.PI+.5;a.push(_,1-I)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let M=a[x+0],_=a[x+2],I=a[x+4],E=Math.max(M,_,I),C=Math.min(M,_,I);E>.9&&C<.1&&(M<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),I<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function m(x,M){let _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let x=new U,M=new U,_=new U,I=new U,E=new St,C=new St,T=new St;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),T.set(a[y+4],a[y+5]),I.copy(x).add(M).add(_).divideScalar(3);let P=p(I);v(E,y+0,x,P),v(C,y+2,M,P),v(T,y+4,_,P)}}function v(x,M,_,I){I<0&&x.x===1&&(a[M]=x.x-1),_.x===0&&_.z===0&&(a[M]=I/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var hh=class n extends ul{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var uh=class n extends Te{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,m=new U,g=new St;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){let f=r+p/i*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let p=v*(i+1);for(let f=0;f<i;f++){let x=f+p,M=x,_=x+i+1,I=x+i+2,E=x+1;o.push(M,_,E),o.push(_,I,E)}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var dh=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,m=[],g=[],v=[],p=[];for(let f=0;f<=i;f++){let x=[],M=f/i,_=0;f===0&&a===0?_=.5/e:f===i&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let E=I/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(E+_,1-M),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){let M=h[f][x+1],_=h[f][x],I=h[f+1][x],E=h[f+1][x+1];(f!==0||a>0)&&m.push(M,_,E),(f!==i-1||l<Math.PI)&&m.push(_,I,E)}this.setIndex(m),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fh=class extends me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Kr=class extends li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Pr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:r=t,o=2*e-i;break;case oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:a=t,l=2*i-e;break;case oc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),v=g*g,p=v*g,f=-d*p+2*d*v-d*g,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-m)*p+(1.5+m)*v+.5*g,_=m*p-m*v;for(let I=0;I!==o;++I)r[I]=f*a[h+I]+x*a[c+I]+M*a[l+I]+_*a[u+I];return r}},fl=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},pl=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Go;var Ci=class extends mn{constructor(t,e,i){super(t,e,i)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=kr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends mn{};ml.prototype.ValueTypeName="color";var gl=class extends mn{};gl.prototype.ValueTypeName="number";var vl=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends mn{InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends mn{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=kr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends mn{};xl.prototype.ValueTypeName="vector";var Ir={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},_l=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},gg=new _l,qr=class{constructor(t){this.manager=t!==void 0?t:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ph=class extends js{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},io=new Rt,mh=new U,gh=new U,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vh=new Rt,Fs=new U,so=new U,yl=class extends ta{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Fs),so.copy(i.position),so.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(so),i.updateMatrixWorld(),s.makeTranslation(-Fs.x,-Fs.y,-Fs.z),vh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh)}},xh=class extends js{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ml=class extends ta{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_h=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yh=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mh=class extends qr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ir.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ir.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Ir.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ir.add(t,l),r.manager.itemStart(t)}};var Ll="\\[\\]\\.:\\/",vg=new RegExp("["+Ll+"]","g"),Nl="[^"+Ll+"]",xg="[^"+Ll.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",Nl),yg=/(WCOD+)?/.source.replace("WCOD",xg),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),bg=new RegExp("^"+_g+yg+Mg+Sg+"$"),Eg=["material","materials","bones","map"],Sl=class{constructor(t,e,i){let s=i||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(t){let e=bg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Sl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);var Sh=class extends hs{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var bh=new Rt,Eh=class{constructor(t,e,i=0,s=1/0){this.ray=new Hs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(t,e=!0,i=[]){return bl(t,this,i,e),i.sort(wh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)bl(t[s],this,i,e);return i.sort(wh),i}};function wh(n,t){return n.distance-t.distance}function bl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var wg=9.4,Xn=1/120,Tg=.6,Ag=5,Zs=new U,Zh=new xe,Pv=new Rt,ra=class{constructor(t,e=0){this.mark=e,this.over=0,this.t=0,this.klart=!1,this.s=t.map(i=>{let s=i.punkter.length/3,r=new Float32Array(s*3),a=i.mitt.clone().applyMatrix4(i.M),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9],c=0,h=0,u=0,d=0,m=0,g=0;for(let _=0;_<s;_++){Zs.fromArray(i.punkter,_*3).applyMatrix4(i.M).sub(a);let{x:I,y:E,z:C}=Zs;r.set([I,E,C],_*3),c+=E*E+C*C,h+=I*I+C*C,u+=I*I+E*E,d-=I*E,m-=I*C,g-=E*C,[I,E,C].forEach((T,S)=>{o[S]=Math.min(o[S],T),l[S]=Math.max(l[S],T)})}let v=l.map((_,I)=>Math.max(.02,(_-o[I])/2)).sort((_,I)=>_-I),p=Math.max(.004,v[0]*v[1]*v[2]*8),f=.52*p/s,x=4e-4*p,M=[c*f+x,d*f,m*f,d*f,h*f+x,g*f,m*f,g*f,u*f+x];return{M:new Rt().makeTranslation(-a.x,-a.y,-a.z).multiply(i.M),a:r,n:s,p:a,q:new xe,v:i.v.clone(),w:i.w.clone(),m:p,im:1/p,I:Cg(M),W:new Float32Array(9),r:Math.min(v[1],v[0]*1.5)*.92,R:new Float32Array(9),lugn:0,b:new Float32Array(s*3)}})}steg(t){if(!this.klart)for(this.over+=Math.min(t,.06);this.over>=Xn;)this.over-=Xn,this.ett()}fardigt(){for(let t=0;t<360&&!this.klart;t++)this.ett();this.klart=!0}ett(){let t=this.s,e=this.mark;this.t+=Xn;let i=[];for(let r of t){r.v.y-=wg*Xn,r.v.multiplyScalar(1-.25*Xn),r.w.multiplyScalar(1-1.1*Xn),Rg(r);let a=0;for(let o=0;o<r.n;o++){let l=o*3,c=r.b[l],h=r.b[l+1],u=r.b[l+2],d=r.p.y+h-e;d<.004&&(i.push({s:r,x:c,y:h,z:u,d,jn:0,jx:0,jz:0,e:sa(r,c,h,u,1)}),a=1)}r.lag=a}for(let r=0;r<t.length;r++)for(let a=r+1;a<t.length;a++){let o=t[r],l=t[a],c=l.p.x-o.p.x,h=l.p.y-o.p.y,u=l.p.z-o.p.z,d=o.r+l.r,m=c*c+h*h+u*u;if(m>d*d||m<1e-8)continue;let g=Math.sqrt(m),v=c/g,p=h/g,f=u/g,x=(l.v.x-o.v.x)*v+(l.v.y-o.v.y)*p+(l.v.z-o.v.z)*f,M=Math.min(1.6,(d-g)*14);if(x>M)continue;let _=(M-x)/(o.im+l.im)*.6;o.v.addScaledVector(Zs.set(v,p,f),-_*o.im),l.v.addScaledVector(Zs,_*l.im)}for(let r=0;r<Ag;r++)for(let a of i){let{s:o,x:l,y:c,z:h}=a,u=sa(o,l,c,h,1),m=((a.e<-.9?-a.e*.26:Math.min(1.2,Math.max(0,-a.d-.004)*16))-u)/Fl(o,l,c,h,0,1,0),g=a.jn;a.jn=Math.max(0,g+m),m=a.jn-g,kl(o,l,c,h,0,m,0);let v=Tg*a.jn,p=sa(o,l,c,h,0),f=-p/Fl(o,l,c,h,1,0,0);g=a.jx,a.jx=Math.max(-v,Math.min(v,g+f)),kl(o,l,c,h,a.jx-g,0,0),p=sa(o,l,c,h,2),f=-p/Fl(o,l,c,h,0,0,1),g=a.jz,a.jz=Math.max(-v,Math.min(v,g+f)),kl(o,l,c,h,0,0,a.jz-g)}let s=!0;for(let r of t){let a=r.v.lengthSq()+r.w.lengthSq()*.02;if(r.lugn=r.lag&&a<.02?r.lugn+Xn:0,r.lugn>.22){r.v.set(0,0,0),r.w.set(0,0,0);continue}s=!1,r.p.addScaledVector(r.v,Xn);let o=r.w.length()*Xn;o>1e-6&&(Zh.setFromAxisAngle(Zs.copy(r.w).normalize(),o),r.q.premultiply(Zh).normalize()),r.p.y<e+.01&&(r.p.y=e+.01)}(s||this.t>7)&&(this.klart=!0)}matris(t,e){let i=this.s[t];return e.makeRotationFromQuaternion(i.q).setPosition(i.p).multiply(i.M)}};function Rg(n){let t=n.q,e=t.x,i=t.y,s=t.z,r=t.w,a=n.R;a[0]=1-2*(i*i+s*s),a[1]=2*(e*i-r*s),a[2]=2*(e*s+r*i),a[3]=2*(e*i+r*s),a[4]=1-2*(e*e+s*s),a[5]=2*(i*s-r*e),a[6]=2*(e*s-r*i),a[7]=2*(i*s+r*e),a[8]=1-2*(e*e+i*i);let o=n.a,l=n.b;for(let u=0;u<o.length;u+=3){let d=o[u],m=o[u+1],g=o[u+2];l[u]=a[0]*d+a[1]*m+a[2]*g,l[u+1]=a[3]*d+a[4]*m+a[5]*g,l[u+2]=a[6]*d+a[7]*m+a[8]*g}let c=n.I,h=n.W;for(let u=0;u<3;u++)for(let d=0;d<3;d++){let m=0;for(let g=0;g<3;g++)for(let v=0;v<3;v++)m+=a[u*3+g]*c[g*3+v]*a[d*3+v];h[u*3+d]=m}}var sa=(n,t,e,i,s)=>s===0?n.v.x+n.w.y*i-n.w.z*e:s===1?n.v.y+n.w.z*t-n.w.x*i:n.v.z+n.w.x*e-n.w.y*t;function Fl(n,t,e,i,s,r,a){let o=e*a-i*r,l=i*s-t*a,c=t*r-e*s,h=n.W,u=h[0]*o+h[1]*l+h[2]*c,d=h[3]*o+h[4]*l+h[5]*c,m=h[6]*o+h[7]*l+h[8]*c;return n.im+(d*i-m*e)*s+(m*t-u*i)*r+(u*e-d*t)*a}function kl(n,t,e,i,s,r,a){n.v.x+=s*n.im,n.v.y+=r*n.im,n.v.z+=a*n.im;let o=e*a-i*r,l=i*s-t*a,c=t*r-e*s,h=n.W;n.w.x+=h[0]*o+h[1]*l+h[2]*c,n.w.y+=h[3]*o+h[4]*l+h[5]*c,n.w.z+=h[6]*o+h[7]*l+h[8]*c}function Cg(n){let[t,e,i,s,r,a,o,l,c]=n,h=r*c-a*l,u=a*o-s*c,d=s*l-r*o,m=1/(t*h+e*u+i*d);return[h*m,(i*l-e*c)*m,(e*a-i*r)*m,u*m,(t*c-i*o)*m,(i*s-t*a)*m,d*m,(e*o-t*l)*m,(t*r-e*s)*m]}var{sin:jn,cos:Ol,PI:Yn,exp:Dv}=Math,Jh=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Bt=n=>(n=Jh(n),n*n*(3-2*n)),ne=(n,t,e)=>{let i=(e-n)/(t-n);return i>0&&i<1?4*i*(1-i):0},aa=(n,t,e,i)=>Bt((i-n)/(t-n))*(1-Bt((i-t)/(e-t))),Pg={rullsten:"hopp",sot:"nave",hall:"hopp",granit:"kasta",marmor:"snurr",droppsten:"hopp",pelare:"dunder",arg:"nave",jarn:"ring",narrguld:"hopp",fossil:"piruett",lapis:"hopp",rosen:"snurr",geod:"nave",is:"snurr",amber:"hopp",sulfur:"blom",opal:"volt",guldader:"dunder",emerald:"hopp",vismut:"nave",svartglas:"snurr",vulkan:"dunder",jade:"poppa",rubin:"dunder",nedslag:"loop",fulgurit:"hopp",brilliant:"snurr",safir:"vag",uran:"atom",moonstone:"snurr",stjarnsafir:"stjarna",norrsken:"hopp",saturnit:"snurr",komet:"loop",tomrum:"hopp",gryning:"hopp",kollaps:"virvel"},Ig={hopp:2.15,nave:2.15,dunder:2.45,snurr:2.25,kasta:2.2,ring:2.3,atom:2.3,blom:2.2,poppa:2.1,volt:1.9,piruett:2,loop:1.9,stjarna:2.2,vag:2.3,virvel:2.3};function $h(n,t,e,i){let s=Pg[n.id]||"hopp",r=n.b,a=!n.S.svav,o=Ig[s],l={vis:s,pose:"sta",eld:0,tur:null,klar:e>o},c=e-i,h=p=>c<p&&e>=p,u=aa(0,.2,.36,e),d=1-Bt((e-o+.55)/.5),m=(p,f)=>{a&&h(p)&&(n.studs(-2.6*f),n.tramp=(n.tramp||0)+1)},g=n.id==="gryning"||n.id==="rubin",v=(p,f)=>{for(let x of n.B.armar){let M=Math.sign(n.B.led[x].x)||1;n.r[x*3+2]+=M*p,n.r[x*3]-=f}};if(n.huk=.85*u,l.eld=Math.max(.35*Bt(e/.25),Bt((e-.24)/.14))*d,s==="hopp"||s==="nave"){let p=s==="nave",f=a?1:.8,x=ne(.3,.82,e),M=ne(.95,1.38,e);if(n.hopp+=((p?.24:.36)*x+(p?.24:.25)*M)*f,n.luft=Math.max(x,.8*M),n.huk+=.55*aa(.8,.87,1,e)+.5*aa(1.36,1.44,1.66,e),m(.82,1),m(1.38,.8),r.rx+=.17*u-.05*Bt((e-.26)/.12)*d,v(-.03*u,-.45*u),l.eld*=.62+.38*Math.max(x,M),l.pose=e<.22&&g?"LADDA":e<.22||e>1.62?"sta":p?e<.86?"NAVA":"NAVB":e>.78&&e<.92?"JUBNER":"JUBEL",p){let _=(Bt((e-.24)/.2)*(1-Bt((e-.8)/.2))-Bt((e-.86)/.2)*d)*(n.S.slar==="H"?-1:1);r.ry+=.24*_,r.rz+=.07*_}}else if(s==="dunder"){let p=n.g>.35,f=Bt((e-.26)/.14)*(1-Bt((e-.98)/.1));n.hopp+=.13*ne(.3,.62,e)+.1*ne(.94,1.13,e),n.luft=.5*ne(.3,.62,e),n.huk+=p?0:.8*aa(1.06,1.16,1.52,e),m(.62,.7),r.rx+=.18*u,v(0,-.4*u),r.rz+=jn(e*44)*.014*f,n.oka+=.03*f,l.pose=e<.24&&g?"LADDA":e<.24||e>1.95?"sta":e<1.02||p?"JUBEL":e<1.4?"DUNS":"KRAFT",h(1.14)&&!p&&(n.studs(-4.2),a&&(n.tramp=(n.tramp||0)+1),n.strid?.skaka(.45))}else if(s==="snurr"){let p=Bt((e-.26)/.42)*(1-Bt((e-1.3)/.55));n.hopp+=a?.16*ne(.3,.8,e)+.12*ne(.92,1.3,e):.36*p-.06*u,n.luft=a?ne(.3,.8,e):0,a&&(m(.8,.8),m(1.3,.6)),r.rx+=.1*u,v(-.06*u,-.2*u),l.pose=e<.2||e>1.55?"sta":e<.95?"VINGE":"JUBEL",l.tur={vrid:2*Yn*Bt((e-.24)/1.1),rull:0,f:0,y:0}}else if(s==="kasta"||s==="poppa"||s==="ring"||s==="blom")if(l.pose=e<.16||e>o-.45?"sta":"JUBEL",s==="kasta")n.hopp+=.1*ne(.98,1.22,e),r.rx+=.1*u,m(1.08,.9),m(1.62,.6);else if(s==="poppa")n.hopp+=.36*ne(.26,.76,e)+.22*ne(.86,1.26,e),r.rz+=.18*jn((e-.26)*6.5)*Bt((e-.24)/.1)*(1-Bt((e-1.2)/.3)),m(.76,.8),m(1.26,.6);else if(s==="ring"){let p=Bt((e-.22)/.4)*d;n.hopp+=a?.22*ne(.3,.76,e)+.15*ne(.9,1.26,e):.3*p,a&&(m(.76,.8),m(1.26,.6))}else{let p=Bt((e-.24)/.4)*(1-Bt((e-1.3)/.6));n.hopp+=.3*p,l.tur={vrid:2*Yn*Bt((e-.26)/1.2),rull:0,f:0,y:0}}else if(s==="volt")n.hopp+=.7*ne(.28,.98,e)+.16*ne(1.1,1.44,e),m(.98,1),m(1.44,.6),l.tur={vrid:0,rull:-2*Yn*Bt((e-.28)/.7),f:0,y:0},r.rx+=.12*u;else if(s==="piruett")n.hopp+=.42*ne(.28,.86,e)+.18*ne(1.02,1.38,e),m(.86,1),m(1.38,.6),l.tur={vrid:2*Yn*Bt((e-.26)/.64),rull:0,f:0,y:0},r.rx+=.16*u-.1*ne(1.02,1.38,e);else if(s==="loop"){let p=Jh((e-.24)/1.06),f=2*Yn*(p-.1*jn(2*Yn*p)/1),x=.52;l.tur={vrid:0,rull:-f,f:x*jn(f)-.1*u,y:x*(1-Ol(f))-.05*u}}else if(s==="stjarna"){let p=Bt((e-.22)/.4)*(1-Bt((e-1.25)/.7));t.m.v+=i*15*p,n.hopp+=.42*p}else if(s==="atom"){let p=Bt((e-.18)/.4)*(1-Bt((e-1.3)/.75));t.m.w=(t.m.w||0)+i*11*p,n.hopp+=.34*p,r.rz+=.1*jn(e*5.2)*p}else if(s==="vag"){let p=t.m;(e<=.1||p.jp===void 0)&&(p.jp=p.p);let f=Math.floor(p.jp)+(p.jp-Math.floor(p.jp)>.3?1.5:.5);e>.1&&e<1.75&&(p.p=p.jp+(f-p.jp)*Bt((e-.1)/1.05));let x=Bt((e-.86)/.34)*(1-Bt((e-1.62)/.6));r.s=1+.24*x-.05*u,n.hopp+=(r.s-1)*n.B.mitt.y,l.eld*=.45+.55*x}else if(s==="virvel"){let p=Bt((e-.18)/.35)*(1-Bt((e-1.25)/.8));t.m.w=(t.m.w||0)+i*11*p,n.hopp+=.26*ne(.3,.86,e)+.18*ne(1,1.42,e),n.luft=ne(.3,.86,e),n.oka+=.05*p,m(.86,1),m(1.42,.7)}return n.huk*=1-n.g,n.luft=(n.luft||0)*(1-n.g),l}function Kh(n,t,e,i,s,r,a){if(a.o.set(0,0,0),a.v=0,a.kring="x",n==="ring"){let o=4*Yn*Bt((t-.18)/1.62),l=Bt((t-.18)/.35)*(1-Bt((t-1.42)/.45)),c=1+.24*l,h=e.x-i.x,u=e.z-i.z;a.o.set((h*Ol(o)+u*jn(o))*c-h,.2*l,(u*Ol(o)-h*jn(o))*c-u),a.v=o,a.kring="y"}else if(n==="kasta"){let o=s===1;a.o.y=o?.92*ne(.24,1.08,t)+.36*ne(1.14,1.62,t):.34*ne(.3+.05*s,.8+.05*s,t)+.18*ne(1.1+.05*s,1.46+.05*s,t),a.v=o?2*Yn*Bt((t-.3)/.72):0}else if(n==="poppa"){let o=t-.2-.055*(s*5%r);a.o.y=1.05*(.72+.28*jn(s*2.3))*ne(0,.8,o)+.46*ne(.84,1.34,o),a.v=2*Yn*Bt(o/.8)*(s%2?1:-1)}else if(n==="blom"){let o=Bt((t-.24)/.3)*(1-Bt((t-1.15)/.55)),l=e.x-i.x,c=e.y-i.y,h=Math.hypot(l,c)||1;a.o.set(l/h*.3*o,c/h*.22*o+.06*o,.1*o*jn(s*2.1))}return a}var an=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),oa=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),la=Math.PI,Qh=Math.sin,Ut=()=>new U,Zn={sta:{tid:.28},vakt:{tid:.26,a:[.75,.42,-.42,.55],b:[.75,.74,.06,-.1],lut:.05,vrid:-.04},HUGG:{tid:.15,a:[1,-.66,.4,.52],b:[.85,.8,.02,-.05],lut:-.12,vrid:-.34,ner:.05},SLAG:{slag:.105,a:[1,0,0,0],mal:1,b:[.8,-.4,-.45,-.25],lut:.24,vrid:.5,fram:.08,nave:1.2},KROSS:{tid:.18,a:[1,-.22,.94,.3],b:[1,.02,.98,-.14],lut:-.16,nave:1.1},NER:{slag:.105,a:[1,0,-.1,.17],b:[1,0,-.1,-.17],mal:2,lut:.38,nave:1.18},SKOLD:{tid:.15,a:[1,.66,.26,.2],b:[1,.7,.04,-.08],lut:-.04,ner:.04},nere:{tid:.5,a:[.4,.1,-.98,.1],b:[.4,.1,-.98,-.1],lut:.32,ner:.06},JUBEL:{tid:.19,egen:1,a:[1,.06,.84,.56],b:[1,.06,.84,.56],lut:-.1,nave:1.12},LADDA:{tid:.18,egen:1,a:[1,.12,-.55,.6],b:[1,.12,-.55,.6],lut:.06},JUBNER:{tid:.13,egen:1,a:[1,.22,.42,.78],b:[1,.22,.42,.78],lut:.04,nave:1.06},NAVA:{tid:.19,egen:1,a:[1,.1,.97,.24],b:[.85,.42,-.34,.5],lut:-.08,nave:1.14},NAVB:{tid:.19,egen:1,a:[.85,.42,-.34,.5],b:[1,.1,.97,.24],lut:-.08,nave:1.14},DUNS:{slag:.12,egen:1,a:[1,.55,-.66,.36],b:[1,.55,-.66,.36],lut:.42,nave:1.16},KRAFT:{tid:.26,egen:1,a:[.9,.22,.18,.92],b:[.9,.22,.18,.92],lut:-.06,nave:1.08},VINGE:{tid:.24,egen:1,a:[1,0,.42,.92],b:[1,0,.42,.92],lut:-.04,nave:1.06}},Js=Object.keys(Zn),gs=(n,t)=>t.map(e=>Array.isArray(e)?e.map(i=>i+n):e+n),_e=(...n)=>({V:gs("V",n),H:gs("H",n)}),ca=(n,t,e)=>Array.from({length:Math.abs(e-t)+1},(i,s)=>n+(t<e?t+s:t-s)),Dg={rullsten:{V:gs("V",ca("kula",0,4)),H:gs("H",ca("kula",0,5))},sot:_e("arm0","arm1","arm2","arm3","hand"),hall:{..._e("over","mitt","nedre","ben"),ben:1},granit:{kast:["axelV","huvud","axelH"],ett:["axelV"],rack:1.7},marmor:_e("arm"),droppsten:{..._e("axel","over","hand"),ben:1},pelare:_e("axel","over","nedre","hand"),arg:_e("axel","over","nedre"),jarn:{kast:["bage1V","bage0V","bage1H","bage0H"],ett:["bage1V","bage0V"],rack:1.6,platt:1},narrguld:_e("arm0","arm1","arm2","arm3","hand"),fossil:{stil:"klubba",fot:"fot",rack:1.62},lapis:{..._e("axel","over","nedre","hand"),ben:1},rosen:{..._e("arm","nedre"),langt:1.9},geod:{V:["axelV","overV",["nedreV","naveV","karnaV","naveVb"]],H:["axelH","overH",["nedreH","naveH"]]},is:_e("axel","over","nedre","hand"),amber:_e("leda","over","ledb","nedre","ledc","dropp"),sulfur:{kast:["k1","k3","k5","k0","k2","k4"],ett:["k1","k3","k5","k4"],rack:1.62},opal:{stil:"rulla",rack:1.02},guldader:_e("axel","over","nedre","hand"),emerald:_e("axel","over","nedre","hand"),vismut:_e("steg0","steg1","steg2","steg3","steg4","hand"),svartglas:{..._e("axel","over","nedre"),sker:1},vulkan:{..._e("axel","over","nedre","hand"),slar:"H"},jade:{kast:["kula6","kula4","kula7","kula5","kula1","kula0","kula2","kula3"],ett:["kula6","kula4","kula7","kula5"],rack:1.7},rubin:_e("axel","over","nedre","hand"),nedslag:{stil:"dyk",nos:"huvud",rack:1.25,still:1},fulgurit:_e("axel","over","under","hand"),brilliant:_e("lank0","lank1","lank2","lank3","lank4","hand"),safir:{stil:"vag",rack:1.22,vrid:-.5,hel:["bal","huvud","fot","skum"]},uran:{kast:["sten3","sten1","sten5","sten0","sten4","sten2"],ett:["sten3","sten1","sten5"],rack:1.66},moonstone:_e("mane0","mane1","mane2","mane3","mane4"),stjarnsafir:{stil:"snurra",rack:1.12},norrsken:{V:["armV0","armV1","armV2"],H:["armH0","armH1","armH2"],sker:1,langt:1.35},saturnit:_e("mane0","mane1","mane2","mane3","mane4","mane5"),komet:{stil:"dyk",nos:"huvud",rack:1.05},tomrum:{V:["berg5","berg4","berg3","berg2","berg1","berg0"],H:["berg7","berg8","berg11","berg12","berg13","berg14"],ben:1,bort:["hal"]},gryning:_e("axel","over","nedre","hand0","hand1"),kollaps:{V:gs("V",[...ca("spiral",0,5),"hand","spets"]),H:gs("H",[...ca("spiral",0,5),"hand","spets"]),ben:1}},Ug=Ut(),Lg=Ut(),Ii=Ut(),An=Ut(),Ng=Ut(),Fg=Ut(),kg=Ut(),Ae=Ut(),he=Ut(),$s=Ut(),ui=Ut(),qh=Ut(),Di=new xe,tu=new xe,Og=new xe,gn=new Rt,vn=new Rt,Bg=Ut().set(-1,0,0),zg=Ut().set(0,1,0),Fv=Ut(),kv=new xe;function Bl(n,t,e,i){let s=Math.acos(an(n.dot(t),-1,1)),r=Math.sin(s);return r<.001?i.copy(s>1.5&&e<.5?n:t):i.set(0,0,0).addScaledVector(n,Math.sin((1-e)*s)/r).addScaledVector(t,Math.sin(e*s)/r)}function eu(n,t){if(!t)return null;let e=t.map(h=>(Array.isArray(h)?h:[h]).map(u=>n.nr[u]).filter(u=>u!==void 0)).filter(h=>h.length),i=e.length;if(!i)return null;let s=e.map(h=>n.lada[h[0]].mitt),r=e.map((h,u)=>{let d=Ut();return i>1?d.copy(s[Math.min(i-1,u+1)]).sub(s[Math.max(0,u-1)]):d.copy(s[0]).sub(n.led[h[0]]),d.length()<.08&&d.set(Math.sign(s[u].x)||1,-.6,0),d.normalize()}),a=[],o=[];e.forEach((h,u)=>{let d=1e9,m=-1e9;for(let g of h){let v=n.stod[g];for(let p=0;p<v.length;p+=3){let f=(v[p]+n.led[g].x-s[u].x)*r[u].x+(v[p+1]+n.led[g].y-s[u].y)*r[u].y+(v[p+2]+n.led[g].z-s[u].z)*r[u].z;d=Math.min(d,f),m=Math.max(m,f)}}a.push((m-d)/2),o.push((m+d)/2)});let l=e.map((h,u)=>u?Math.max(-.6*Math.min(a[u],a[u-1]),s[u].distanceTo(s[u-1])-a[u]-a[u-1]):0),c=a.reduce((h,u,d)=>h+2*u+l[d],0);return{g:e,n:i,t:r,h:a,o,glapp:l,L:c,c:e.map(Ut),r:e.map(Ut),vikt:l.map((h,u)=>u||i===1?1:.55)}}var ha=class{constructor(t){let e=t.B,i=e.n,s=this.S=Dg[t.id]||{};this.c=t,this.n=i,t.strid=this;let r=s.slar==="H"?["H","V"]:["V","H"];this.A=eu(e,s[r[0]]),this.B=eu(e,s[r[1]]),this.pose="sta",this.w=Object.fromEntries(Js.map(a=>[a,a==="sta"?1:0])),this.w0={...this.w},this.pt=0,this.nr=1,this.e=1,this.th=.65,this.sk=1,this.mal=Ut().set(1,1.1,.1),this.lut=0,this.f=Ut(),this.kh=Ut(),this.v=Ut(),this.flyg=Ut(),this.snurr=0,this.snurrV=0,this.t=0,this.ras=null,this.rasT=0,this.D=new Float32Array(i*3),this.V=new Float32Array(i*3),this.R=new Float32Array(i*3),this.O=new Float32Array(i*3),this.lugn=!0,this.kast=(s.kast||[]).map((a,o)=>({i:e.nr[a],j:o,ett:(s.ett||s.kast).indexOf(a),o:Ut(),o0:Ut(),v:0,ax:Ut().set(Math.sin(o*2.1),Math.cos(o*1.3),Math.sin(o*3.7+1)).normalize()})).filter(a=>a.i!==void 0),this.hel=new Set((s.hel||[]).map(a=>e.nr[a])),this.karna=new U(e.mitt.x,t.S.karna??e.mitt.y,0),this.nos=s.nos?e.nr[s.nos]:-1,this.fot=s.fot?e.lada[e.nr[s.fot]].mitt.clone().setY(0):null,this.vatten=0}hall(t){if(t!==this.pose){this.pose=t,this.pt=0,this.nr++,this.e=0,Object.assign(this.w0,this.w);for(let e of this.kast)e.o0.copy(e.o)}}hit(t,e,i,s=0){let r=s?1:1/this.sk;return Ut().copy(this.f).multiplyScalar(t*r).addScaledVector(this.kh,i*r).setY(e*r)}fronten(t,e){let i=this.c,s=i.B,r=i.info.skala,a=new Set(this.S.ben?[]:[...this.A?.g.flat()||[],...this.B?.g.flat()||[]]),o=0;for(let l=0;l<this.n;l++){if(a.has(l)||s.los[l]||s.ligger[l])continue;let c=i.delM[l].matrixWorld.elements,h=s.stod[l],u=s.led[l];for(let d=0;d<h.length;d+=3){let m=(h[d]+u.x)/r,g=(h[d+1]+u.y)/r,v=(h[d+2]+u.z)/r,p=c[1]*m+c[5]*g+c[9]*v+c[13];p<.35||p>1.75||(o=Math.max(o,(c[0]*m+c[4]*g+c[8]*v+c[12]-t)*e))}}return o}get stangd(){return this.w.HUGG+this.w.SLAG+this.w.KROSS+this.w.NER+this.w.SKOLD>.4}stot(t,e,i=1){let{c:s,V:r,O:a}=this,o=s.B;this.lugn=!1;for(let l=0;l<this.n;l++){this.mitten(l,Ae),he.copy(Ae).sub(t);let c=he.length(),h=i*(.35+1.15*Math.exp(-c*c/.9))*(o.los[l]?1.3:1)*(.75+.5*Math.random())*(this.hel.has(l)?.12:1);he.multiplyScalar(1/Math.max(c,.25));let u=l*3;r[u]+=(e.x*2.7+he.x*3.2+(Math.random()-.5)*1.6)*h,r[u+1]+=(e.y*2.7+he.y*3+.9+(Math.random()-.5)*1.4)*h,r[u+2]+=(e.z*2.7+he.z*3.2+(Math.random()-.5)*1.8)*h;for(let d=0;d<3;d++)a[u+d]+=(Math.random()-.5)*15*h}}skaka(t=1){let{V:e,O:i}=this;this.lugn=!1;for(let s=0;s<this.n;s++){this.mitten(s,Ae);let r=t*(this.hel.has(s)?.1:1)*(.4+.5*Ae.y),a=s*3;e[a]+=(Math.random()-.5)*1.2*r+Ae.x*.8*r,e[a+1]+=(1.3+Math.random()*1)*r,e[a+2]+=(Math.random()-.5)*1.2*r;for(let o=0;o<3;o++)i[a+o]+=(Math.random()-.5)*5*r}}mitten(t,e){let i=this.c.B,s=i.lada[t].mitt,r=i.led[t];return this.G&&!this.c.B.ligger[t]?e.copy(this.senast[t]):e.copy(s)}fore(t,e){this.ras&&this.ras.steg(e),this.t+=e;let{w:i,S:s,c:r}=this,a=Zn[this.pose];this.pt+=e;let o=an(this.pt/(a.slag?this.slagtid||a.slag:this.lyfttid&&this.pose==="HUGG"?this.lyfttid:a.tid)),l=this.e=a.slag?Math.pow(o,1.6):o*o*(3-2*o);for(let c of Js)i[c]=this.w0[c]*(1-l)+(c===this.pose?l:0);if(s.stil==="vag"&&this.ras){let c=t.m,h=Math.floor(c.p);this.lagd??(this.lagd=h+(c.p-h>.82?1.8:.8)),c.p=oa(c.p,this.lagd,6,e),r.vagfas=c.p}else if(s.stil==="vag"&&this.jub)this.vatten=null,r.vagfas=t.m.p;else if(s.stil==="vag"){let c=t.m,h=Math.floor(c.p),u=c.p-h,d=i.HUGG>.5?.46:i.SLAG>.3?.665:i.KROSS>.5?.5:i.NER>.3?.7:null;this.vatten=d,d!==null?c.p=u>d+.12?c.p+e*1.6:oa(c.p,h+d,this.pose==="SLAG"||this.pose==="NER"?26:9,e):u>.56&&(c.p+=e*.85),r.vagfas=c.p}this.nos>=0&&r.id==="komet"&&t.R("is0",0,0,-1.15*(i.SLAG+i.NER)-.55*(i.HUGG+i.KROSS)),s.stil==="snurra"&&(t.m.v+=e*(i.HUGG*-5+i.SLAG*30+i.KROSS*9+i.NER*34))}efter(t,e,i){this.dt=i;let{c:s,S:r,w:a,n:o,f:l,kh:c,karna:h}=this,u=s.B;this.G=t,this.senast||(this.senast=Array.from({length:o},Ut)),l.set(Math.cos(this.th),0,Math.sin(this.th)),c.set(-Math.sin(this.th),0,Math.cos(this.th));let d=0,m=0,g=0,v=0;for(let Y of Js){let q=Zn[Y],et=a[Y];d+=et*(q.lut||0),m+=et*(q.vrid||0),g+=et*(q.ner||0),v+=et*(q.fram||0)}let p=this.T||(this.T=Ut());p.copy(l).multiplyScalar(this.mal.x).addScaledVector(c,this.mal.z),p.y+=this.mal.y,p.multiplyScalar(1/this.sk);let f=a.SLAG+a.NER,x=gn.identity(),M=!s.S.svav,_=qh.copy(this.fot||h);!this.fot&&M&&r.stil!=="rulla"&&(_.y=0);let I=0;this.flygmal||(this.flygmal=Ut());let E=this.flygmal.set(0,0,0);if(r.stil==="klubba")d=-.34*a.HUGG+1.02*a.SLAG-.42*a.KROSS+1.1*a.NER-.1*a.SKOLD+.05*a.vakt+.45*a.nere,m*=.35;else if(r.stil==="rulla"){let Y=this.pose==="HUGG"?-9:this.pose==="SLAG"?30:this.pose==="KROSS"?13:this.pose==="NER"?20:null;if(Y!==null)this.snurrV=oa(this.snurrV,Y,9,i);else{this.snurrV=oa(this.snurrV,0,9,i);let q=Math.round(this.snurr/(2*la))*2*la;this.snurr+=(q-this.snurr)*(1-Math.exp(-6*i))}this.snurr+=this.snurrV*i,I=this.snurr,d=0,m=0,E.addScaledVector(l,-.12*a.HUGG+.1*f)}else r.stil==="snurra"?(d*=.5,m=-.3*(a.HUGG+a.KROSS)-.15*f,E.addScaledVector(l,-.3*a.HUGG+.12*f),E.y+=.15*a.HUGG-.3*a.SLAG+.35*a.KROSS-.45*a.NER):r.stil==="dyk"?(d=s.id==="komet"?.25*a.HUGG+1.05*a.SLAG+.1*a.KROSS+1.25*a.NER:.3*(1-a.sta-a.nere)-.25*a.HUGG-.05*a.SLAG-.4*a.KROSS-.35*a.NER,m*=.2,E.addScaledVector(l,-.45*a.HUGG-.2*a.KROSS),E.y+=.45*a.HUGG+.6*a.KROSS,f>.02&&(this.nosen||(this.nosen=Ut()),E.addScaledVector(Ae.copy(p).sub(this.nosen).clampLength(0,1.5),f))):r.stil==="vag"?(d=-.1*a.HUGG+.06*a.SLAG-.12*a.KROSS+.05*a.NER,m=0,E.addScaledVector(l,-.12*a.HUGG+.22*f)):this.kast.length&&(d*=.8,m*=.5);this.flyg.lerp(E,1-Math.exp(-(Zn[this.pose].slag?95:14)*i));let C=d+this.lut+(r.stil==="dyk"||r.stil==="klubba",0);x.makeTranslation(_.x+l.x*v+this.flyg.x,_.y+this.flyg.y-g,_.z+l.z*v+this.flyg.z),C&&x.multiply(vn.makeRotationAxis(Ae.copy(c).negate(),C));let T=m+(r.vrid||0)*(this.vand??1)*(s.sned??1);T&&x.multiply(vn.makeRotationY(T)),I&&x.multiply(vn.makeRotationAxis(Ae.copy(c).negate(),I)),x.multiply(vn.makeTranslation(-_.x,-_.y,-_.z)),e.premultiply(x);for(let Y=0;Y<o;Y++)u.ligger[Y]||t[Y].premultiply(x);if(this.nos>=0){let Y=u.lada[this.nos].mitt,q=u.led[this.nos];this.nosen||(this.nosen=Ut()),this.nosen.set(Y.x-q.x,Y.y-q.y,Y.z-q.z).applyMatrix4(t[this.nos]).sub(this.flyg)}let S=this.arm(this.A,t,"a",p,i),y=this.arm(this.B,t,"b",p,i),P=1e3,N=1e3,A=1e3,L=this.A?.alla,V=this.B?.alla;for(let Y=0;Y<o;Y++)if(u.fast[Y]){let q=t[Y].elements,et=u.stod[Y],pt=1e3;for(let Vt=0;Vt<et.length;Vt+=3)pt=Math.min(pt,q[1]*et[Vt]+q[5]*et[Vt+1]+q[9]*et[Vt+2]+q[13]);L?.has(Y)?N=Math.min(N,pt):V?.has(Y)?A=Math.min(A,pt):P=Math.min(P,pt)}let B=(Y,q)=>{let et=an(q/.5),pt=et*et*(3-2*et);return Y>P?1e3:Y+(P>900?1e3:P-Y)*pt};r.stil!=="snurra"?P=Math.min(P,B(N,S),B(A,y)):P=Math.min(P,N,A),r.stil==="vag"&&(P=.02),r.stil==="snurra"&&(this.varv||(this.varv=Math.max(...u.stod.flatMap((Y,q)=>{let et=[];if(u.fast[q])for(let pt=0;pt<Y.length;pt+=3)et.push(Math.hypot(Y[pt]+u.led[q].x-h.x,Y[pt+1]+u.led[q].y-h.y));return et}))),P=Ae.copy(h).applyMatrix4(e).y-this.varv*.97);let Z=-P+(s.hopp||0)+(s.sprang||0)+((s.flyger||s.rest>.001)&&s.rest||0)+(s.b.y||0),G=P>900?0:M&&!r.stil?r.ben?Math.max(0,Z):Z:Math.max(0,.02-P);if(G){e.elements[13]+=G;for(let Y=0;Y<o;Y++)u.ligger[Y]||(t[Y].elements[13]+=G)}S>.001?this.stracka(this.A,t,S,this.ta,f):this.A&&(this.A.nyss=!0),y>.001?this.stracka(this.B,t,y,this.tb,a.NER):this.B&&(this.B.nyss=!0);for(let Y of this.kast)u.ligger[Y.i]||this.kasta(Y,t[Y.i],u.lada[Y.i].mitt,u.led[Y.i],p,i,t);this.lugn||this.fjadra(i);for(let Y=0;Y<o;Y++)u.ligger[Y]||this.lagg(Y,t[Y]);this.vand_(t,e,i);for(let Y=0;Y<o;Y++){let q=u.lada[Y].mitt,et=u.led[Y];this.senast[Y].set(q.x-et.x,q.y-et.y,q.z-et.z).applyMatrix4(t[Y])}}vand_(t,e,i){let s=this.turmal,r=this.tur;if(s)r=this.tur||(this.tur={vrid:0,rull:0,f:0,y:0}),Object.assign(r,s);else if(r){let d=1-Math.exp(-9*i);for(let m of["vrid","rull"])r[m]+=(Math.round(r[m]/(2*la))*2*la-r[m])*d;if(r.f-=r.f*d,r.y-=r.y*d,Math.abs(Qh(r.vrid))+Math.abs(Qh(r.rull))+Math.abs(r.f)+Math.abs(r.y)<.001){this.tur=null;return}}if(!r)return;let{f:a,kh:o}=this,l=(this.turk||(this.turk=Ut())).copy(this.karna).applyMatrix4(e),c=this.c.B,h=gn.makeTranslation(l.x+a.x*r.f,l.y+r.y,l.z+a.z*r.f);r.vrid&&h.multiply(vn.makeRotationY(r.vrid));let u=(this.turL||(this.turL=new Rt)).copy(h).multiply(vn.makeTranslation(-l.x,-l.y,-l.z));r.rull&&h.multiply(vn.makeRotationAxis(Ae.copy(o).negate(),r.rull)),h.multiply(vn.makeTranslation(-l.x,-l.y,-l.z)),e.premultiply(h);for(let d=0;d<this.n;d++)c.ligger[d]||t[d].premultiply(c.los[d]?u:h)}mark(t,e,i){let s=this.c.B;for(let o of this.kast)o.i===t&&this.kasta(o,e,s.lada[t].mitt,s.led[t],this.T,i,null);this.lagg(t,e);let r=s.lada[t].mitt,a=s.led[t];this.senast[t].set(r.x-a.x,r.y-a.y,r.z-a.z).applyMatrix4(e)}arm(t,e,i,s,r){var y;if(!t)return 0;t.alla||(t.alla=new Set(t.g.flat()));let{w:a,S:o,f:l,kh:c}=this,h=t.g[0][0],u=(this[y="t"+i]||(this[y]=Ut())).set(0,0,0),d=this.c.B;for(let P=0;P<t.n;P++){let N=t.g[P][0],A=d.lada[N].mitt,L=d.led[N];t.c[P].set(A.x-L.x,A.y-L.y,A.z-L.z).applyMatrix4(e[N]),t.r[P].copy(t.t[P]).transformDirection(e[N])}let m=this.ax||(this.ax=Ut()),g=t.n-1;m.copy(t.c[0]).addScaledVector(t.r[0],t.o[0]-t.h[0]);let v=0,p=Lg.copy(t.c[g]).addScaledVector(t.r[g],t.o[g]+t.h[g]).sub(m),f=Ug.copy(p),x=Math.min(t.L,1.15/this.sk);for(let P of Js){let N=Zn[P],A=N[i];if(!(!A||o.ben&&(P==="vakt"||P==="nere"||P==="SKOLD"||i==="b"&&(P==="HUGG"||P==="SLAG")))&&(o.sker&&P==="HUGG"&&i==="a"&&(A=[1,-.42,.95,.4]),o.sker&&P==="vakt"&&(A=i==="a"?[.55,-.2,.1,.75]:[.55,.55,.45,-.1]),v+=a[P]*A[0],P===this.pose))if(N.egen){let L=t.sida??(t.sida=Math.sign(d.lada[t.g[g][0]].mitt.x)||1),V=Math.min(t.L,1.7/this.sk);f.set(L*A[3]*V,A[2]*V,A[1]*V)}else N.mal===2||N.mal===1&&i==="a"?f.copy(s).addScaledVector(c,A[3]).sub(m).setY(s.y+A[2]-m.y):f.set(0,A[2]*x,0).addScaledVector(l,A[1]*x).addScaledVector(c,A[3]*x)}t.nr!==this.nr&&(t.nr=this.nr,(t.D0||(t.D0=Ut())).copy(t.W>.05?t.D:p)),t.D||(t.D=Ut()),t.W=v;let M=this.e,_=t.D0.length()||.001,I=f.length()||.001,E=An.copy(t.D0).multiplyScalar(1/_),C=Ng.copy(f).multiplyScalar(1/I),T=(1-E.dot(C))/2;this.pose==="SLAG"&&i==="b"?Ii.copy(c).multiplyScalar(-.35).setY(-.94):Zn[this.pose].egen?Ii.set((t.sida||1)*.55,.35,.6).normalize():Ii.copy(l).multiplyScalar(.75).addScaledVector(c,i==="a"?.35:-.35).setY(.62);let S=Ii.multiplyScalar(1.6*T).add(E).add(C).normalize();return Bl(Bl(E,S,M,Fg),Bl(S,C,M,kg),M,t.D).multiplyScalar(_+(I-_)*M),u.copy(m).add(t.D),Math.min(1,v)}stracka(t,e,i,s,r){let a=Ut().copy(t.c[0]).addScaledVector(t.r[0],t.o[0]-t.h[0]),o=Ut().copy(s),l=$s.copy(o).sub(a),c=t.L,h=l.length(),u=c*(this.S.langt??(t.n===1?2.4:1.9));h>u&&(o.copy(a).addScaledVector(l,u/h),h=u),h=Math.max(h,.05);let d=Math.max(0,h-c),m=Math.sqrt(Math.max(0,c*c-h*h)/5),g=Ut().copy(a).add(o).multiplyScalar(.5);Zn[this.pose].egen?he.set((t.sida||1)*.3,-.55,.75):(he.copy(this.kh).multiplyScalar(.75).addScaledVector(this.f,-.35),he.y-=.55*(1-r)),he.addScaledVector(l,-he.dot(l)/(h*h));let v=he.length();if(v<.5&&(An.copy(this.f).multiplyScalar(.3).addScaledVector(this.kh,.2).setY(-1),An.addScaledVector(l,-An.dot(l)/(h*h)),he.addScaledVector(An,(.5-v)*2.4)),he.normalize(),t.nyss||!t.eb)(t.eb||(t.eb=Ut())).copy(he);else{let T=t.eb.addScaledVector(l,-t.eb.dot(l)/(h*h));T.length()<.05&&T.copy(he),T.normalize();let S=T.dot(he);if(S<.999){let y=Math.acos(an(S,-1,1)),P=y*(1-Math.exp(-11*(this.dt||.016)));An.copy(he).addScaledVector(T,-S),An.length()<.05&&An.crossVectors(l,T),T.multiplyScalar(Math.cos(P)).addScaledVector(An.normalize(),Math.sin(P)).normalize()}}g.addScaledVector(t.eb,2*m);let p=14,f=this.tab||(this.tab=new Float32Array(p+1)),x=0,M=T=>(1-T)*(1-T),_=(T,S)=>S.copy(a).multiplyScalar(M(T)).addScaledVector(g,2*T*(1-T)).addScaledVector(o,T*T);_(0,Ae);for(let T=1;T<=p;T++)_(T/p,he),x+=Ae.distanceTo(he),f[T]=x,Ae.copy(he);let I=0,E=t.vikt.reduce((T,S)=>T+S,0),C=c+d;for(let T=0;T<t.n;T++){I+=t.glapp[T]+d*t.vikt[T]/E+t.h[T];let S=an(I/C)*x;I+=t.h[T];let y=1;for(;y<p&&f[y]<S;)y++;let P=(y-1+an((S-f[y-1])/Math.max(1e-5,f[y]-f[y-1])))/p;_(P,Ae),ui.copy(g).sub(a).multiplyScalar(1-P).addScaledVector(he.copy(o).sub(g),P).normalize(),Ae.addScaledVector(ui,-t.o[T]);let N=(t.Q||(t.Q=t.g.map(()=>new xe)))[T];this.S.sker||i<.03||t.nyss?(Ii.copy(t.r[T]).add(ui).addScaledVector(this.kh,.6).normalize(),this.S.sker?N.setFromUnitVectors(t.r[T],ui):N.setFromUnitVectors(t.r[T],Ii).premultiply(Og.setFromUnitVectors(Ii,ui)),N.w<0&&N.set(-N.x,-N.y,-N.z,-N.w)):N.premultiply(Di.setFromUnitVectors(An.copy(t.r[T]).applyQuaternion(N),ui));let A=Math.acos(an(N.w,-1,1)),L=Math.sin(A),V=L<1e-4?0:Math.sin(i*A)/L;tu.set(N.x*V,N.y*V,N.z*V,L<1e-4?1:Math.cos(i*A));let B=t.c[T],Z=1+(T===t.n-1?this.nave()*i:0);gn.compose(he.copy(B).lerp(Ae,i),tu,$s.setScalar(Z)).multiply(vn.makeTranslation(-B.x,-B.y,-B.z));for(let G of t.g[T])e[G].premultiply(gn)}t.nyss=!1}nave(){let t=0;for(let e of Js)t+=this.w[e]*((Zn[e].nave||1)-1);return t}kasta(t,e,i,s,r,a,o){let{w:l,f:c,kh:h,karna:u,pose:d}=this,m=Ae.set(i.x-s.x,i.y-s.y,i.z-s.z).applyMatrix4(e),g=he.set(0,0,0),v=this.kast.length,p=t.j/v*6.283+this.t*2.2,f=t.ett>=0,x=this.S.ett?.length||v,M=.3;if(d==="HUGG"&&f){let N=(t.ett-(x-1)/2)*.34;g.copy(u).addScaledVector(c,-.7-.08*t.ett).addScaledVector(h,.55+.1*Math.cos(t.j*2)).setY(u.y+.45+N).sub(m),M=.16}else if(d==="SLAG"&&f)g.copy(r).addScaledVector(h,Math.sin(t.ett*2.4)*.13).addScaledVector(c,-.1-.1*t.ett),g.y+=Math.cos(t.ett*2.4)*.13,g.sub(m);else if(d==="KROSS")g.set(u.x+Math.cos(p)*.55,u.y+1.25+.1*Math.sin(p*2),Math.sin(p)*.55).sub(m),M=.22;else if(d==="NER")g.copy(r).addScaledVector(h,Math.sin(t.j*2.4)*.3).addScaledVector(c,Math.cos(t.j*2.4)*.24-.05),g.y+=.05*(t.j%3)-.15,g.sub(m);else if(d==="SKOLD"){let N=(t.j+.5)/v*6.283;g.copy(u).addScaledVector(c,.72).addScaledVector(h,Math.cos(N)*.42).setY(u.y+Math.sin(N)*.55).sub(m),M=.17}let _=t.o.x,I=t.o.y,E=t.o.z,C=Zn[d],T=d==="JUBEL"&&this.jub;if(T)Kh(T.vis,T.L,m,u,t.j,v,t),t.nu=t.kring==="y"?zg:Bg;else if(C.slag&&(f||d==="NER")){let N=an((this.pt-.01*Math.max(0,t.ett))/(this.slagtid||C.slag));t.o.lerpVectors(t.o0,g,N*(.35+.65*N))}else{let N=an((this.pt-.008*t.j)/M);t.o.lerpVectors(t.o0,g,N*N*(3-2*N))}if(T||(t.v+=Math.hypot(t.o.x-_,t.o.y-I,t.o.z-E)*(t.nu?0:5.5)),d==="vakt"||d==="sta"){let N=Math.round(t.v/6.2832)*6.2832;t.v+=(N-t.v)*(1-Math.exp(-5*a)),t.o.lengthSq()<1e-6&&Math.abs(t.v-N)<.01&&(t.v=0,t.nu=null)}else T||(t.nu=null);if(t.o.lengthSq()<1e-7&&!t.v)return;let S=Ut().copy(m);Di.setFromAxisAngle(t.nu||t.ax,this.S.platt&&!t.nu?0:t.v),this.S.platt&&!t.nu&&Di.setFromAxisAngle(h,-t.v);let y=this.c.B.lada[t.i].r*this.sk,P=1+(an(.17/Math.max(y,.02),1,2.1)-1)*an(t.o.length()/.4);gn.compose(ui.copy(S).add(t.o),Di,$s.setScalar(P)).multiply(vn.makeTranslation(-S.x,-S.y,-S.z)),e.premultiply(gn)}fjadra(t){let{D:e,V:i,R:s,O:r}=this,a=12.5,o=.52,l=0;for(let c=Math.min(t,.05);c>0;c-=.008){let h=Math.min(c,.008);for(let u=0;u<e.length;u++)i[u]+=(-a*a*e[u]-2*o*a*i[u])*h,e[u]+=i[u]*h,r[u]+=(-a*a*.8*s[u]-2*o*a*r[u])*h,s[u]+=r[u]*h}for(let c=0;c<e.length;c++)l+=e[c]*e[c]+i[c]*i[c]*.004;l<1e-6&&(e.fill(0),i.fill(0),s.fill(0),r.fill(0),this.lugn=!0)}lagg(t,e){if(this.lugn)return;let{D:i,R:s}=this,r=t*3,a=this.c.B.lada[t].mitt,o=this.c.B.led[t],l=Ae.set(a.x-o.x,a.y-o.y,a.z-o.z).applyMatrix4(e),c=Math.hypot(s[r],s[r+1],s[r+2]);Di.identity(),c>1e-4&&Di.setFromAxisAngle(he.set(s[r]/c,s[r+1]/c,s[r+2]/c),c),gn.compose(ui.set(l.x+i[r],Math.max(l.y+i[r+1],.06),l.z+i[r+2]),Di,$s.setScalar(1)).multiply(vn.makeTranslation(-l.x,-l.y,-l.z)),e.premultiply(gn)}rasa(t,e=1,i=0,s=1.1){let r=this.c,a=r.B,o=r.info.skala,l=qh.set(i,s,0),c=this.vilka=[];for(let h=0;h<this.n;h++)!(this.S.bort||[]).includes(r.info.delar[h].namn)&&!this.hel.has(h)&&c.push(h);this.ras=new ra(c.map(h=>{let u=a.led[h],d=a.stod[h],m=new Float32Array(d.length);for(let I=0;I<d.length;I+=3)m[I]=(d[I]+u.x)/o,m[I+1]=(d[I+1]+u.y)/o,m[I+2]=(d[I+2]+u.z)/o;let g=r.delM[h].matrixWorld.clone(),v=a.lada[h].mitt.clone().multiplyScalar(1/o),p=v.clone().applyMatrix4(g).sub(l),f=Math.max(.2,p.length()),x=Math.exp(-f*f/1.1),M=()=>Math.random()-.5,_=1/(.75+1.5*a.lada[h].r*this.sk);return p.multiplyScalar(1/f),{M:g,punkter:m,mitt:v,v:new U(t*(.25+1.45*x)*e+p.x*.6+M()*.9,.7+1.7*x*e+p.y*.8+Math.random()*1,p.z*.8+M()*1.3).multiplyScalar(_),w:new U(M()*9,M()*7,-t*(1.5+5*x)+M()*6).multiplyScalar(_)}})),this.start=r.delM.map(h=>h.matrixWorld.clone())}fallna(t){let e=this.c,i=e.B;if(this.hel.size){let s=an(this.ras.t/.6),r=1-.62*s*s*(3-2*s);for(let a of this.hel)t[a].matrixWorld.premultiply(gn.makeScale(1,r,1))}this.vilka.forEach((s,r)=>this.ras.matris(r,t[s].matrixWorld));for(let s of this.S.bort||[]){let r=i.nr[s];if(r===void 0)continue;let a=i.lada[r].mitt,o=e.info.skala,l=Math.max(1e-4,1-this.ras.t*3.2);t[r].matrixWorld.copy(this.start[r]).multiply(gn.makeTranslation(a.x/o,a.y/o,a.z/o)).scale($s.setScalar(l)).multiply(gn.makeTranslation(-a.x/o,-a.y/o,-a.z/o))}}};function iu(n){let t=n.fram*Math.PI/180,e=n.sida*Math.PI/180,i=new U(Math.sin(e),Math.cos(e)*Math.cos(t),Math.sin(t)).normalize().applyAxisAngle(new U(0,1,0),(n.vrid||0)*Math.PI/180),s=new U(1,0,0).addScaledVector(i,-i.x).normalize();return{...n,b:e,N:i,T:s,F:new U().crossVectors(s,i)}}var Vg=iu({mitt:[0,1.64,0],fram:17,sida:-19,vrid:5,r0:1.225,r1:1.803,ruta:1.92,skala:.66,sten:["RM","vec3(0.700)"]}),Hg=iu({mitt:[0,1,0],fram:15,sida:8,r0:1.12,r1:1.8,ruta:1.92,sten:["vec3(0.0, 1.25, 0.0)","vec3(0.98, 1.0, 0.72)"]}),xs=n=>`vec3(${n.x.toFixed(6)}, ${n.y.toFixed(6)}, ${n.z.toFixed(6)})`,su=n=>`
  const vec3 RM = vec3(${n.mitt.map(t=>t.toFixed(4)).join(", ")}), RN = ${xs(n.N)}, RT = ${xs(n.T)}, RF = ${xs(n.F)};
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
  }`,Bv=su(Vg),ua=new U,vs=new U,Gg=new U,Wg=new xe,Xg=new U(0,1,0),nu=new xe,Yg=new Rt,Ks=new U,zl=new U,jg=new U,Zg=19*Math.PI/180;function ru(n,t,e){let i=this.userData.fast||this,s=i.userData.c,r=i.userData.plan,a=s?s.rot.matrixWorld:i.parent.matrixWorld;s?s.plats("huvud",...r.mitt,ua):ua.copy(i.position).applyMatrix4(a),vs.setFromMatrixPosition(e.matrixWorld).sub(ua);let o=Zg-Math.atan2(vs.y,Math.hypot(vs.x,vs.z));Ks.set(Math.sin(r.b),Math.cos(r.b)*Math.cos(o),Math.sin(o)).normalize(),zl.set(1,0,0).addScaledVector(Ks,-Ks.x).normalize(),nu.setFromRotationMatrix(Yg.makeBasis(zl,Ks,jg.crossVectors(zl,Ks))),this.matrixWorld.compose(ua,Wg.setFromAxisAngle(Xg,Math.atan2(vs.x,vs.z)).multiply(nu),Gg.setScalar(a.getMaxScaleOnAxis()*this.material.uniforms.uStor.value))}var zv=(n,t)=>(t.userData.ring&&(n.userData.fast=t,n.onBeforeRender=ru),n);function au(n,t="#ff5fd8",e=Hg,i=null){let s=new me({transparent:!0,depthWrite:!1,side:Oe,blending:ds,blendSrc:fs,blendDst:ai,uniforms:{uTid:n,uSynlig:{value:1},uLjus:{value:1},uAura:{value:new Tt(t)},uStor:{value:e.skala||1},uSol:{value:new U(-.52,.7,.49).normalize()}},vertexShader:`varying vec2 vC; varying vec3 vT, vF, vN, vP, vLf; uniform vec3 uSol; const vec3 T = ${xs(e.T)}, F = ${xs(e.F)}, N = ${xs(e.N)};
      void main() { vC = position.xy; vec3 p = vec3(position.x, 0.0, position.y); mat3 m = mat3(modelViewMatrix); m /= length(m[0]); vT = m[0]; vN = m[1]; vF = m[2]; vP = (modelViewMatrix * vec4(p, 1.0)).xyz; vLf = T * dot(vT, uSol) + N * dot(vN, uSol) + F * dot(vF, uSol); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`varying vec2 vC; varying vec3 vT, vF, vN, vP, vLf; uniform float uTid, uSynlig, uLjus, uStor; uniform vec3 uAura, uSol;
      #define STOR uStor
      ${su(e)}
      void main() { vec2 w = vP.xy / -vP.z; mat2 J = mat2(vT.xy + w * vT.z, vF.xy + w * vF.z); vec2 dx = J * dFdx(vC), dy = J * dFdy(vC); float px = max(sqrt(abs(dx.x * dy.y - dx.y * dy.x)), 0.0005); vec4 r = ringen(vC, J, vN.xy + w * vN.z, px, uTid, uSol, vLf, uAura * uAura * 0.55); if (r.a < 0.004) discard; gl_FragColor = vec4(r.rgb * uLjus, r.a) * uSynlig; }`}),r=new ce(new ze(2*e.ruta,2*e.ruta),s);return r.position.set(...e.mitt),r.userData.ring=1,r.userData.plan=e,r.userData.c=i,r.onBeforeRender=ru,r.renderOrder=3,r.frustumCulled=!1,r}var{sin:D,cos:It,PI:Qt,abs:qs,floor:yn}=Math,Rn=n=>n>0?n:0,ge=[["V",0,-1],["H",Qt,1]],tr=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),fe=n=>(n=tr(n),n*n*(3-2*n)),Ui=(n,t)=>{let e=D(n*127.1+t*311.7)*43758.5453;return e-yn(e)};function Qs(n,t,e=n.w){let i=t*e/Math.max(n.v,.25),s=tr(i,.5,Qt/2),r=1-2*s/Qt,a=r*Qt/Math.max(e,1),o=Math.min(.065,1.2*a*a);return{s,k:i>Qt/2?Qt/2/i:1,H:o,D:r>.01?Math.min(.05,o*8*s/(Qt*Qt*r)):0,p:r,R:t}}function _s(n,t){let e=(n-Qt)/(2*Qt);if(e=(e-Math.round(e))*2*Qt,qs(e)<=t)return{l:-e/t,up:0,st:It(Qt*e/(2*t))};let i=2*(Qt-t),s=((e>0?e:e+2*Qt)-t)/i,r=Math.min(1.8,i/t);return{l:-1+s*s*(6-4*s)-r*s*(1+s*(2*s-3)),up:D(Qt*s),st:0}}var di=.55;function da(n,t,e=n.f){n.G=t,n.tar=t.s;let i=qs(e-Qt*Math.round(e/Qt));if(i>t.s&&t.p>.01){let s=1-(i-t.s)/(Qt/2-t.s);n.c.flyger=!0,n.c.sprang=Math.max(n.c.sprang,t.H*(1-s*s)*n.g)}}var fa=(n,t,e,i,s)=>n.D*t.st+Rn(e*(It(i)-It(s)))*Math.min(1,n.p*3);function Ve(n,t,e,i,s,r=0,a=0,o=n.f,l=n.w){let c=n.langd(t,i,di),h=Qs(n,c*D(s),l),u=n.g,d=s*h.k;l===n.w&&!n.paren&&(n.paren=h,da(n,h,o),n.b.rz+=n.jamn(i||e||t)*u);for(let[v,p]of ge){let f=_s(o+p,h.s),x=d*f.l*u,M=f.up*u;n.R(t+v,-x-r*.45*M),e&&n.R(e+v,r*M),i&&n.R(i+v,di*x-r*.55*M),n.F(t+v,0,(a+h.D)*M+fa(h,f,c,x,d*u)*u,0)}let m=n.c.huk||0,g=n.c.luft||0;if(m||g)for(let[v]of ge){let p=g*(v==="V"?1:.6);n.R(t+v,-(e?.46:.16)*m-.34*p),e&&n.R(e+v,.92*m+.8*p),i&&n.R(i+v,(e?-.46:.16)*m-.1*p)}return h}function Li(n,t,e,i,s,r=.3){let a=e?n.fri(e):0;for(let[o,l,c]of ge){let h=n.f+l;n.R(t+o,s*D(h)*n.g+.022*n.a*n.l,0,c*(.03*n.g+.018*n.a*n.l)),e&&n.R(e+o,-(a+r*(.35+.65*Rn(-It(h-.55))))*n.g-.02*n.a*n.l),i&&n.R(i+o,-r*.35*n.g)}}function xn(n,t=.08,e=.05,i=.06){let s=n.b;s.rx+=t*n.g,s.rz-=e*It(n.f)*n.g,s.x+=e*.5*It(n.f)*n.g,s.ry+=i*D(n.f)*n.g}function Jg(n,t,e,i=.05,s=1.6,r=0,a=0){t.forEach((o,l)=>{let c=l/Math.max(1,t.length-1);n.R(o,e*n.g*(.7+.6*c)/t.length+i*(.35+.65*n.g)*D(n.tt*s-l*.75+r),0,a*(.2+.8*n.g)/t.length+i*.5*D(n.t*s*.7-l*.6+r*1.7))})}function _n(n,t=.05,e=.035,i=.2){let s=n.b;s.y+=t+e*D(n.t*1.25)+.05*n.g,s.rx+=i*n.g+.012*D(n.t*.9),s.rz+=.018*D(n.t*.7)}function ou(n,t,e){let i=n.m;if(i.v??(i.v=0),i.o??(i.o=0),e)i.o+=(t-i.o)*(1-Math.exp(-18*n.dt));else for(let s=n.dt;s>1e-5;s-=.008){let r=Math.min(s,.008),a=Math.atan2(D(i.v),It(i.v));i.o+=(-34*a-7.5*i.o)*r,i.v+=i.o*r}e&&(i.v+=i.o*n.dt)}function lu(n,t,e){let i=n.m,s=2*Qt,r=i[t]??0,a=i[t+"o"]??0,o=n.v>.25&&!n.c.strid,l=Math.ceil((r-.002)/s)*s,c=o?e:Math.min(Math.max(e*.7,1.6),(l-r)*3.2);return a+=(c-a)*(1-Math.exp(-(o?4:9)*n.dt)),r+=Math.max(0,a)*n.dt,!o&&l-r<.002&&(r=0,a=0),i[t]=r,i[t+"o"]=a,r}function cu(n,t){if(n.vand??(n.vand=1),t!==void 0){let e=D(t);e>.22?n.vand=1:e<-.22&&(n.vand=-1)}return n.vand}var $g=[0,0,0,.1,.28,.26,.34,.26,0],re=(n,t="huvud",e=1)=>{let i=n.c;n.R(t,.02*D(n.t*.9+1)*n.l*e-i.titt.y*.12*e,(.06*D(n.t*.41)*n.l+i.titt.x*.3)*e,.016*D(n.t*.52)*n.l*e)},Ne=(n,t,e)=>(i,s,r)=>{i.R(n,-.35*s,0,.3*s),i.R(t,-.75*s,0,.1*s),e&&i.R(e,-.45*s+.22*D(r*9)*s),i.b.rz-=.03*s},hu={rullsten:{steg:.46,max:7.5,gang(n,t){let{f:e,g:i,l:s,t:r}=n;n.tar=.05,t.hopp+=.2*qs(D(e))*i,n.R("bal",.12*It(2*e)*i),["sten1","mage","sten2","brost","hals","huvud"].forEach((a,o)=>{n.R(a,(.02+.06*D(2*e-.55*o-1.2))*i+.012*D(r*1.1-o*.5)*s,0,.022*D(e-o*.4)*i+.014*D(r*.8-o*.6)*s),n.F(a,0,.028*Rn(D(2*e-.4*o))*i,0)});for(let[a,o,l]of ge)for(let c=0;c<6;c++)n.R("kula"+c+a,(.1+.1*D(2*e-c*.7))*i+.02*D(r*1.2-c*.6+o)*s,0,l*(.035*i*(1+D(2*e-c*.5))+.012*D(r*.9-c*.5+o)));re(n)},vinka(n,t,e){for(let i=0;i<5;i++)n.R("kula"+i+"H",-.34*t,0,(.1+.05*D(e*8-i*.6))*t)}},sot:{ligger:["kol"],steg:.36,max:10,gang(n){Ve(n,"lar",null,"fot",.66,0,.09),Li(n,"arm0","arm2","hand",.42,.5),xn(n,.13,.075,.12),n.R("huvud",.05*D(2*n.f+.7)*n.g,0,.05*It(n.f)*n.g),re(n);for(let t=0;t<7;t++){let e="kol"+t,i=.6+.5*Ui(t,1);n.F(e,.05*D(n.f*.5+t*2)*n.g,.05*Rn(D(n.f*2*i+t*1.9))*n.g,n.mot("k"+t,-n.v*.09*i,3)),n.E(e,.22*D(n.vag*3*i+t)*n.g,.25*D(n.vag*1.7+t*2)*n.g,.18*D(n.vag*2.3+t*3)*n.g)}},vinka:Ne("arm0H","arm1H","arm3H")},hall:{steg:.52,max:8,gang(n){let t=n.langd("over","ben",di),e=Qs(n,t*D(.36)),i=.36*e.k;da(n,e);for(let[s,r]of ge){let a=_s(n.f+r,e.s),o=i*a.l*n.g,l=a.up*n.g;n.R("over"+s,-o-.1*l),n.R("mitt"+s,.07*l),n.R("nedre"+s,.09*l),n.R("ben"+s,di*o-.06*l),n.F("over"+s,0,(.07+e.D)*l+fa(e,a,t,o,i*n.g)*n.g,0),n.R("tak"+(s==="V"?0:2),0,0,(s==="V"?1:-1)*.05*l)}xn(n,.03,.05,.07),n.R("huvud",.17*D(2*n.f+.6)*n.g+.12*n.g+.035*D(n.t*.9)*n.l,0,.09*D(n.f+.4)*n.g+.03*D(n.t*.7)*n.l),re(n),["lod0","lod1","lod2"].forEach((s,r)=>n.R(s,.12*D(2*n.f-r*.7)*n.g+.14*n.g+.05*D(n.t*1.3-r)*n.l))}},granit:{storlek:.82,steg:.4,max:8,gang(n){let t=Qs(n,.42);da(n,t);for(let[e,i,s]of ge){let r=n.f+i,a=_s(r,t.s),o=a.up*n.g;n.F("ben"+e,0,.17*o+t.D*a.st*n.g,.42*t.k*a.l*n.g),n.R("ben"+e,-.05*o+.05*a.l*n.g,0,-s*.07*o),n.R("axel"+e,.045*D(r+.8)*n.g,0,.008*D(n.t*.9+i)*n.l)}n.b.rx+=.05*n.g,n.F("huvud",.05*It(n.f)*n.g,.06*qs(D(n.f))*n.g+.016*n.a*n.l,.05*D(n.f)*n.g),n.R("huvud",.1*D(2*n.f)*n.g+.05*n.g,.14*D(n.f)*n.g,.13*It(n.f)*n.g),re(n)}},marmor:{steg:.8,gang(n){n.m.s=(n.m.s||0)+n.dt*(.1+n.v*2.2),n.E("mage",0,-n.m.s,0),n.b.rx+=.17*n.g,n.b.rz+=.02*D(n.m.s)*n.g,n.R("bal",0,.1*D(n.t*.6)*n.l,0),re(n);for(let[t,e,i]of ge)n.R("arm"+t,.42*n.g+.06*D(n.f+e)*n.g+.02*n.a*n.l,0,i*(.16*n.g+.02*D(n.t*1.1+e)))},vinka(n,t,e){n.R("armH",-.9*t,0,(.45+.12*D(e*9))*t)}},droppsten:{ligger:["fot"],steg:.56,max:8,gang(n){Ve(n,"axel","over",null,.32,.34,.08);for(let[t,e,i]of ge)n.R("axel"+t,0,0,i*.015*D(n.t+e)*n.l);xn(n,.05,.06,.1),re(n,"huvud",.4),n.F("fot",0,.06*qs(D(n.f))*n.g,n.mot("z",-n.v*.07,4)),n.E("fot",.05*D(n.f*2)*n.g,.1*D(n.f)*n.g,.04*D(n.f)*n.g)}},pelare:{steg:.36,max:9.5,gang(n){Ve(n,"ben",null,"fot",.52,0,.06),Li(n,"over","nedre","hand",.42,.42),xn(n,.08,.05,.08);for(let t=0;t<11;t++)n.F("pelare"+t,0,.022*D(n.t*1.15+t*1.3)*n.l+.075*D(2*n.f+t*.9)*n.g,0);re(n,"huvud",.25)},vinka:Ne("axelH","overH","nedreH")},arg:{fri:["sate"],langd:{lar:1.3},steg:.52,max:8.5,gang(n){let t=n.v>.12||n.c.strid,e=fe(n.mot("upp",t?1.05:-.02,t?7:3.2));for(let i of["V","H"])n.R("lar"+i,1.22*e),n.R("ben"+i,-1.22*e),n.R("over"+i,.05*e),n.R("nedre"+i,.62*e);Ve(n,"lar","ben",null,.4,.62),Li(n,"over","nedre",null,.42,.35),xn(n,.08,.045,.09),re(n),n.F("sate",0,.92*e+.05*D(n.t*1.5)*e,-.66*e-n.v*.02),n.E("sate",-.35*e,.3*D(n.t*.6)*e,.1*D(n.t*.9)*e)},vinka:Ne("axelH","overH","nedreH")},jarn:{svav:1,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.7+4.4*n.g);let t=n.m.w,e=lu(n,"v",2.9),{g:i}=n;_n(n,.02,.03,.26),n.b.y+=.05*i*D(t),n.b.rz+=.06*i*D(e),n.b.rx+=.05*i*It(e),re(n);for(let[s,,r]of ge)n.Y("bage0"+s,e-.1*i),n.Y("bage1"+s,e-.42*i),n.R("bage0"+s,0,0,r*(.04+.05*D(t)+.1*i*(1+D(t)))),n.R("bage1"+s,0,0,r*(.02+.05*D(t-.7)+.09*i*(1+D(t-.7))))}},narrguld:{steg:.34,max:10,gang(n){Ve(n,"lar",null,"fot",.62,0,.06),Li(n,"arm0","arm2","hand",.4,.5),xn(n,.1,.06,.1),re(n);let{t}=n;n.R("huvudV",.05*D(t*.8+1),.2*D(t*.55)+.1,.05*D(t*.7)),n.R("huvudH",.05*D(t*.7+3),.2*D(t*.47+2)-.1,.05*D(t*.6+1)),["liten0","liten1","liten2","stenV","stenH"].forEach((e,i)=>{n.F(e,.03*D(t*.8+i*2),.045*D(t*1.1+i*1.7)+.02,.03*It(t*.7+i)),n.E(e,t*.4*(i%2?1:-1),t*.55,.3*D(t*.6+i))})},vinka:Ne("arm0H","arm1H","arm3H")},fossil:{gang(n){let t=fe(n.mot("hjul",n.v>.12?1.04:-.03,5.5)),e=n.b,i=n.m;for(let o=7;o<11;o++)n.R("led"+o,0,0,-.42*t);n.R("fot",0,0,-.55*t);let s=n.c.hall,r=n.mot("sida",n.mot("vandning",cu(i,s),13),13),a=s===void 0?-.36:.34+.52*Math.abs(It(s));ou(n,n.v/.86*r,t>.5),e.px=-.02,e.py=1.8,e.ry-=Qt/2*t*r,e.rz-=i.v,e.rx=0,e.lz-=a*t*r;for(let o=0;o<11;o++)n.R("led"+o,0,.012*D(n.t*1.1-o*.6)*(1-t),.01*D(n.t*.9-o*.5)*(1-t));n.R("huvud",0,0,0)}},lapis:{kant:[.22,.18],ligger:["bit"],steg:.58,max:8,gang(n){Ve(n,"axel","nedre","hand",.36,.42,.07),xn(n,.06,.07,.16),n.R("svans",.42*n.g+.1*D(2*n.f+1)*n.g+.03*D(n.t*.9),.08*D(n.f)*n.g,.05*D(n.t*.7)),re(n),n.efter("bit",.05,0)},vinka:Ne("axelH","overH","nedreH")},rosen:{svav:1,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(1.2+4.9*e),s=D(i),r=D(i-.9),a=.05*D(t*.9)*n.l+(.12+.15*(1-It(i-.5))/2*1.6)*e;_n(n,.03,.045*n.l,.24),n.b.y+=(.1-.15*D(i-.55))*e,n.b.rx+=.07*D(i+.6)*e,re(n),n.R("k1",.05*e,0,-a),n.R("k2",.05*e,0,a),n.R("k3",-a*.9,0,0);for(let[o,l,c]of ge)n.R("arm"+o,.16*e+.04*D(t*1.2+l)*n.l,c*.22*It(i)*e,c*(.03+(.62+.62*s)*e+.03*D(t+l)*n.l)),n.R("nedre"+o,.1*e+.07*D(t*1.3+l+1)*n.l,c*.16*It(i-.9)*e,c*(.1+.55*r)*e);["l0","l1"].forEach((o,l)=>{n.F(o,0,.05*D(t*1.1+l*2)-.05*e*D(i-1.4-l*.5),-.12*e),n.E(o,0,t*.7,0)})},vinka(n,t,e){n.R("armH",-1*t,0,.35*t),n.R("nedreH",-.4*t+.25*D(e*9)*t)}},geod:{kant:[0,.06],steg:.27,max:10.5,gang(n){Ve(n,"ben",null,null,.75,0,.09),Li(n,"over","nedre",null,.4,.35),n.b.rx+=.05*n.g,n.b.rz-=.085*It(n.f)*n.g,n.b.ry+=.24*D(n.f)*n.g,n.R("axelV",.12*D(n.f)*n.g),n.R("axelH",-.12*D(n.f)*n.g);let t=.1+.1*D(n.t*.8);n.R("naveVb",0,0,-t*.6),n.R("naveV",0,0,t*.25)},vinka:Ne("axelH","overH","nedreH")},is:{kant:[.14,.28],svav:1,losa:["flak"],gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(.9+3.5*e);_n(n,.03,.04,.2),re(n),n.b.rz+=.13*D(i+.3)*e,n.b.ry+=.2*It(i)*e,n.b.x+=.07*D(i)*e,n.b.y+=.045*It(2*i)*e,n.R("huvud",0,-.14*It(i)*e,-.07*D(i+.3)*e),n.R("mage",.12*e+.03*D(t*1.1),0,-.09*D(i-.5)*e),n.R("spets",.25*e+.06*D(t*1.1-.8),0,-.12*D(i-1)*e);for(let[s,r,a]of ge){let o=i+r,l=It(o),c=Rn(-D(o));n.R("axel"+s,(.18-.74*l)*e+.02*D(t*1.3+r)*n.l,0,a*(.16+.42*c)*e),n.R("over"+s,(.1-.26*It(o-.5))*e,0,a*.14*c*e),n.R("nedre"+s,(-.12-.3*Rn(-D(o-.4)))*e+.02*D(t*1.3+r-1)*n.l),n.R("hand"+s,(-.05+.26*D(o-.8))*e)}n.efter("flak",.12,.06)},vinka:Ne("axelH","overH","nedreH")},amber:{svav:1,gang(n){let{t,g:e}=n,i=n.m.u=((n.m.u??.8)+n.dt*(.05+.66*e))%1,s=fe(i/.3)*(1-fe((i-.34)/.36)),r=fe((i-.3)/.18)*(1-fe((i-.52)/.26)),a=fe((i-.32)/.14)*(1-fe((i-.56)/.4)),o=.022+.022*D(t*.85)+(.03+.1*a)*e;_n(n,.02,.04*n.l,.16),n.b.rx+=(.2*a-.04*s)*e,n.b.y+=(.13*a-.05*s)*e,n.b.z+=(.16*a-.06)*e,re(n),[[-1,.2],[-1,-.3],[1,.2],[1,-.3],[0,-.3,1],[-.6,-.7,-.5]].forEach(([l,c,h=0],u)=>{let d=1+.4*D(t*1.2+u*1.1);n.F("skal"+u,l*o*d,c*o*d,h*o*d)}),n.R("droppe",.1*e+.02*D(t));for(let[l,c,h]of ge){let u=(.85*(1-s)-1.05*s)*e,d=h*(.1+1*r)*e;n.R("leda"+l,u*.62,0,d*.7),n.R("over"+l,u*.24+.02*D(t*1.4+c),0,d*.22),n.R("ledb"+l,-.16*s*e,0,d*.08),n.R("nedre"+l,(.14-.44*fe((i-.04)/.2)*(1-fe((i-.28)/.2)))*e+.03*D(t*1.4+c-.8),0,-h*.16*r*e),n.R("ledc"+l,.05*e),n.R("dropp"+l,.12*e*(1-s))}["dropp0","dropp1"].forEach((l,c)=>n.F(l,0,.04*D(t*1.4-c)-.05*a*e,-(.1+.1*a)*e*(c+1)))},vinka:Ne("ledaH","overH","nedreH")},sulfur:{svav:1,gang(n,t){let{t:e,g:i}=n,s=n.m.u=((n.m.u??.5)+n.dt*(.05+1.02*i))%1,r=fe(s/.16)*(1-fe((s-.22)/.74)),a=.045*D(e*.8)*n.l+(.26-.44*r)*i+.16*t.puls;_n(n,.04,.05*n.l,.2),n.b.rx+=.16*r*i,n.b.y+=.17*fe(s/.3)*(1-fe((s-.34)/.62))*i,n.b.z+=.16*r*i,n.b.rz+=.05*D(e*1.7)*i,n.R("k0",.1*r*i,0,-a),n.R("k1",.1*r*i,0,a),n.R("k2",.16*r*i,0,-a*1.5-.03*D(e*1.3)),n.R("k3",.16*r*i,0,a*1.5+.03*D(e*1.2)),n.R("k4",-a*1.2,0,-a*.6),n.R("k5",-a*1.2,0,a*.6),n.b.ry+=.1*D(e*.5)*n.l}},opal:{kant:[.08,.08],losa:["bit"],gang(n){let t=n.m,e=n.b,i=fe(n.mot("ihop",n.v>.12||n.c.strid?.stangd?1.05:-.03,n.v>.12||n.c.strid?.stangd?11:3.6));n.F("over",.1*i,-.3*i,0),n.F("under",-.06*i,.26*i,0),n.R("over",0,0,.02*n.a*n.l-.05*i),n.F("over",0,.018*n.a*n.l,0),n.R("under",0,0,.05*i);let s=n.c.hall,r=n.mot("dr",s!==void 0&&n.v>.12?.78:0,5),a=Math.atan2(-.8,.6*It(s||0));t.mal=t.mal===void 0?a:t.mal+Math.atan2(D(a-t.mal),It(a-t.mal))*(1-Math.exp(-6*n.dt)),ou(n,n.v/.98*i,n.v>.12),e.py=1.17,e.rull=t.v+r*D(t.mal-t.v),e.rz*=.4,n.efter("bit",.16,.1)}},guldader:{steg:.66,max:8,gang(n){Ve(n,"axel","nedre","hand",.42,.45,.05),Ve(n,"lar",null,"fot",.62,0,.1,n.f+Qt),xn(n,.16,.055,.12),n.R("huvud",-.16*n.g+.05*D(2*n.f)*n.g),re(n),n.F("rygg",0,.012*n.a,0)},vinka:Ne("axelH","overH","nedreH")},emerald:{kant:[0,.18],losa:["flis"],steg:.38,max:9.5,gang(n){let t=n.t/2.8,e=(yn(t)+fe((t-yn(t))*4))*Qt/3+n.vag*.9;for(let i=0;i<6;i++)n.K("kil"+i,0,1.56,-e,.012+.03*D(Kg((t-yn(t))*4)*Qt)+.03*n.g);Ve(n,"lar",null,"ben",.6,0,.05),Li(n,"over","nedre","hand",.42,.42),xn(n,.08,.045,.07),n.efter("flis",.12,.05)},vinka:Ne("axelH","overH","nedreH")},vismut:{kant:[0,.1],steg:.36,max:9.5,gang(n){let t=s=>{let r=D(s)*2,a=Math.round(r);return(a+tr((r-a)*1.2,-.5,.5)*.4)/2},e=n.g;for(let[s,r,a]of ge){let o=n.mot("w"+s,t(n.f+r),18);n.F("steg0"+s,0,.05*e,0);for(let l=0;l<5;l++)n.R("steg"+l+s,(.13*o-.072*l)*e+.006*D(n.t*1.2-l+r)*n.l,0,a*.008*D(n.t-l*.6))}Ve(n,"lar","vad","fot",.6,.22,.08);let i=n.mot("w",t(n.f),26);n.b.rx+=.07*e,n.b.rz-=.05*n.mot("c",t(n.f+Qt/2),26)*e,[0,1,2].forEach(s=>n.R("bal"+s,0,(s%2?-1:1)*(.14*i*e+.03*D(n.t*.7)*n.l),0)),["topp0","topp1"].forEach((s,r)=>{n.F(s,0,.03+.03*D(n.t*1.2+r*2),0),n.E(s,0,(yn(n.t/1.6+r*.5)+fe((n.t/1.6+r*.5)%1*4))*Qt/2,0)}),re(n,"huvud",.4)},vinka:Ne("steg0H","steg1H","steg3H")},svartglas:{kant:[.18,.18],storlek:.98,svav:1,losa:["flisa"],steg:.9,gang(n){_n(n,0,.025,.24),re(n);for(let[t,e,i]of ge){let s=n.f+e;n.R("axel"+t,.1*n.g,0,i*.02*D(n.t*.9+e)),n.R("over"+t,(.34+.3*D(s))*n.g+.02*n.a*n.l,0,i*(.03*D(n.t*.8+e)+.06*n.g)),n.R("nedre"+t,(.22+.34*D(s-.6))*n.g+.02*D(n.t*1.1+e),i*.25*n.g,i*.14*n.g)}n.efter("flisa",.14,.05)},vinka:Ne("axelH","overH","nedreH")},vulkan:{steg:.62,max:8,gang(n){let{f:t,g:e}=n,i=n.langd("axel","hand",di,"H"),s=Qs(n,i*D(.44)),r=_s(t,s.s),a=.44*s.k*r.l*e,o=r.up*e,l=D(t)*e;da(n,s),n.R("axelH",-a-.14*o,0,.04*o),n.F("axelH",0,(.09+s.D)*o+fa(s,r,i,a,.44*s.k*e)*e,0),n.R("nedreH",.32*o),n.R("handH",di*a-.2*o);let c=n.langd("ben","fot",di),h=Qs(n,c*D(.62));for(let[u,d]of ge){let m=_s(t+Qt+(d?.26:-.26),h.s),g=.62*h.k*m.l*e,v=m.up*e;n.R("ben"+u,-g-.19*v),n.R("benu"+u,.42*v),n.R("fot"+u,di*g-.23*v),n.F("ben"+u,0,((u==="V"?.21:.15)+h.D)*v+fa(h,m,c,g,.62*h.k*e)*e,0)}n.R("overV",.4*l+.02*n.a),n.R("nedreV",-(.35+n.fri("nedre","V"))*e),n.b.rx+=(.12+.05*D(t))*e,n.b.ry+=.16*l,n.b.rz-=.07*It(t)*e,re(n),n.F("bal",0,.01*n.a,0)},vinka:Ne("axelV","overV","nedreV")},jade:{svav:1,ligger:["kula"],gang(n){let{g:t}=n,e=n.m.V=((n.m.V??0)+n.dt*n.v/2.9)%1,i=[.02,.27,.52,.77,.13,.64,.38,.89],s=[-.26,.24,-.08,.1,-.62,-.8,.6,.82],r=0;for(let o=0;o<8;o++){let l="kula"+o,c=[.16,.18,.14,.16,.12,.07,.09,.06][o],h=(e+i[o])%1,u=n.c.B,d=u.nr[l],m=u.lada[d].mitt,g=Math.sign(s[o]||1),v=tr((h-.66)/.34),p=h<.66,f=p?.86-1.9*h/.66:-1.04+1.9*fe(v),x=p?0:4*v*(1-v),M=s[o]+(p?0:g*(.95-Math.abs(s[o]))*D(Qt*v));o<4&&p&&(r+=Math.exp(-(((f+.05)/.22)**2))*(o%2?1:-1)),n.F(l,(M-m.x)*t,(.55+.15*(o%3))*x*t,(f-m.z)*t),n.E(l,n.vag/c+(p?0:2*Qt*fe(v)),0,0)}let a=n.mot("gupp",r*t,14);n.b.rx+=.12*t,n.b.rz+=.02*D(n.t*.8)+.12*a,n.b.ry+=.1*a,n.b.y+=(.03+.035*Math.abs(a))*t}},rubin:{storlek:.86,steg:.36,max:10,gang(n){Ve(n,"lar","smal","fot",.56,.42,.05),xn(n,.06,.075,.12);let t=.05*D(2*n.f+.8)*n.g;n.R("huvud",t,0,.05*It(n.f+.5)*n.g),n.F("huvud",0,.018*n.a*n.l+.03*D(2*n.f+.8)*n.g,0);for(let[e,i,s]of ge)n.R("over"+e,.05*D(2*n.f)*n.g,0,s*.012*n.a),n.R("nedre"+e,t*.6,0,-s*.012*n.a);re(n,"huvud",.3)},takt:n=>{let t=n%1.45;return .62+.8*Math.exp(-t*6)+(t>.24?.52*Math.exp(-(t-.24)*6):0)}},nedslag:{kant:[.2,.16],storlek:.81,svav:1,losa:["smul"],gang(n){let{t,g:e,b:i}=n,s=n.c.strid?.w,r=Math.max(e,s?1-s.sta-s.nere:0),a=Math.max(e,.5*r);i.px=.35,i.py=1.1,i.rz+=.5*e,i.ry-=.42+1.12*e,i.lz-=(.86+.42*D(t*2))*e,i.y+=.1+.05*D(t*1.3)+(.16+.07*D(t*4))*e,i.x+=(.1*D(t*2+1.2)-.1)*e,n.E("huvud",0,0,0),["armH0","armH1","armH2","armV0","armV1","armV2","lemH0","lemH1","lemV0","lemV1"].forEach((o,l)=>{let c=l<6?l%3:(l-6)%2,h=o[3]==="V"?-1:1,u=t*6.4-c*1+(l<6?0:1.6)+(h>0?0:2.2);n.R(o,.05*D(t*3.1+l*1.3)*(.4+e),.05*D(t*2.7+l*2.1)*(.4+e),.04*D(t*2.3+l*.9)*(.4+e)+(c?.13:.06)*D(u)*a+(l>5?h*.1:c?0:h>0?.86:-.56)*r)});for(let o=0;o<11;o++){let l=.14*e*(.5+Ui(o,3))+.04*D(t*2+o);n.F("smul"+o,-.673*l,.74*l,0)}}},fulgurit:{storlek:.76,oga:"huvud",langd:{ben:.96},steg:.4,max:12,min:4,gang(n){let t=yn(n.t*11),e=1-(n.t*11-t),i=Ui(yn(n.t*1.7),9)>.62?1:.25,s=(.012+.03*n.g)*(.4+i);["balV","balH","huvud","huvudu","huvudv","overV","overH","underV","underH","handV","handH"].forEach((r,a)=>n.F(r,(Ui(t+a*7,1)-.5)*s*e*2,(Ui(t+a*7,2)-.5)*s*e*2,(Ui(t+a*7,3)-.5)*s*e)),Ve(n,"ben",null,"fot",.62,0,.09);for(let[r,a]of ge)n.R("mag"+r,-.16*n.G.k*_s(n.f+a,n.G.s).l*n.g);Li(n,"over","under","hand",.5,.75),n.b.rx+=.2*n.g,n.b.rz-=.05*It(n.f)*n.g,n.b.x+=(Ui(t,5)-.5)*.05*n.g,re(n,"huvud",.6)},takt:n=>{let t=yn(n/3.1),e=D(t*12.9898)*43758.5453,i=n-3.1*t-.9*(e-yn(e));return i<0?.42:.42+1.5*Math.exp(-i*1.7)+.75*Math.exp(-i*15)+(i>.12?.55*Math.exp(-(i-.12)*11):0)},vinka:Ne("axelH","overH","underH")},brilliant:{svav:1,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(.8+3*e);n.m.s=(n.m.s||0)+n.dt*(.35+1.5*n.v),n.E("bal",0,n.m.s,0),_n(n,.05,.035,.14),n.b.rx+=.12*D(i)*e,n.b.rz+=.13*It(i)*e,n.b.x+=.06*D(i)*e,n.R("huvud",-.08*D(i)*e,0,-.09*It(i)*e),re(n);for(let[s,r,a]of ge)["lank0","lank1","lank2","lank3","lank4","hand"].forEach((o,l)=>n.R(o+s,(l?.05:.12)*e+(.012+.085*e)*D(i*1-l*.62+r)+.01*D(t*1.3-l*.6+r)*n.l,0,a*((l?.07:.2)*e+.055*e*D(i-l*.62+r+1.4)))),[0,1,2].forEach(o=>{n.F("dropp"+o+s,0,.022*D(t*1.3+o*1.2+r),0),n.E("dropp"+o+s,0,t*.8,0)});["under0","under1"].forEach((s,r)=>{n.F(s,0,.02*D(t*1.2-r),-.05*e),n.E(s,0,-n.m.s*1.3,0)})},vinka:Ne("lank0H","lank2H","lank4H")},safir:{kant:[.22,.14],storlek:.78,svav:1,oga:null,mot:1,gang(n,t){let e=n.m,i=n.g;e.p??(e.p=.545),e.t=(e.t||0)+n.dt;let s=yn(e.p),r=s+(e.p-s>.6?1.5:.5)+.035*D(n.t*.9);if(n.c.strid)e.p-s<.5&&(e.p+=n.dt*.55);else if(n.v>.08)e.p+=n.dt*(.1+.185*n.v);else{let u=r-e.p;e.p+=Math.max(-.05*n.dt,Math.min(u*2.2*n.dt,.42*n.dt))}t.vagfas=e.p,n.b.px=0;let a=t.hall,o=fe(n.mot("v",n.v>.1?1.03:-.03,4));if(a===void 0)n.b.ry-=1.22*o;else{let u=10+22*Math.abs(D(a)),d=n.mot("sida",n.mot("vandning",t.kanSpeglas?cu(e,a):1,u),u);t.bakvand=d<0,t.sned=d*It(a),n.b.ry+=t.sned*(1.41-.61*o)-Qt/2}let l=e.p-yn(e.p),c=fe((l-.38)/.12)*(1-fe((l-.66)/.14)),h=l<.5?fe(l/.42):1-fe((l-.6)/.14);n.S("skumny",.02+.98*h);for(let u=0;u<3;u++){n.S("stank"+u,.02+.98*c);let d=Rn(l-.545);n.F("stank"+u,.9*d+.02*D(n.t*1.3+u),(.6-.2*u)*d-9*d*d+.02*D(n.t*1.1+u*2),0)}}},uran:{kant:[.22,.1],svav:1,gang(n){n.m.w=(n.m.w||0)+n.dt*(.75+.55*n.v),_n(n,.02,.04,.16),n.R("huvud",0,.05*D(n.t*.6),0),[[90,62],[90,236],[30,150],[30,338],[150,28],[150,205]].forEach(([t,e],i)=>{let s=Qt/180,r=t*s,a=21*s,o=n.m.w*[1,1,.86,.86,1.14,1.14][i],l=u=>{let d=It(u)*1.25,m=D(u)*1.25;return[d*It(r)-m*D(r)*D(a),d*D(r)+m*It(r)*D(a),m*It(a)]},c=l(e*s+o),h=l(e*s);n.F("sten"+i,c[0]-h[0],c[1]-h[1],c[2]-h[2]),n.E("sten"+i,o*.6,o*.9,0)})}},moonstone:{kant:[.18,.38],storlek:.89,famn:4.3,svav:1,gang(n){let t=n.f*.5,e=.055*D(n.t*.9)*n.l+.4*D(t)*n.g;_n(n,0,.03,.12),n.b.x+=.2*D(t)*n.g,n.b.y+=.1*(1-It(2*t))/2*n.g,n.b.ry+=.16*It(t)*n.g,n.R("bal",0,0,e),n.R("huvud",0,0,-e*.9),n.F("huvud",.16*e,.012*n.a,0),re(n,"huvud",.5);for(let[i,s,r]of ge)for(let a=0;a<5;a++){let o=D(t-.55-a*.3);n.K("mane"+a+i,0,1.12,r*.035*D(n.t*.8-a*.7+s)+(.34*o+r*.1)*n.g+.5*.055*D(n.t*.9)*n.l),n.F("mane"+a+i,0,0,-.03*n.v*(.5+.2*a)*n.g)}}},stjarnsafir:{svav:1,storlek:.84,gang(n){n.m.v=(n.m.v||0)+n.dt*(.14+.75*n.v),_n(n,.05,.04,.16),re(n,"huvud",.3),["T","H","U","N","W","V"].forEach((t,e)=>{n.K("arm"+t+"0",0,1.82,-n.m.v,.012*D(n.t*1.3+e*1.05)),n.F("arm"+t+"1",0,.02*D(n.t*1.6+e),0)})}},norrsken:{kant:[0,.18],svav:1,storlek:.92,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.6+3.6*n.g);let{g:t}=n,e=n.m.w,i=.1+.24*t;n.b.y+=.1+.03*D(n.t)+(.1-.11*D(e-.5))*t,n.b.rx+=.1+.18*t,n.b.rz+=.02*D(n.t*.7)+.07*D(e*.5)*t,n.b.ry+=.15*It(e*.5)*t,re(n,"huvud",.6);for(let[s,,r]of ge)for(let a=0;a<3;a++)n.R("arm"+s+a,0,-(.06+.3*t)*D(e*.5-r*(.7+.85*a))-r*.1*t,r*i*(1+.1*a)*D(e-.7*a))}},saturnit:{kant:[.14,.32],storlek:.84,famn:4.35,svav:1,gang(n){let{t,g:e}=n,i=lu(n,"v",2.3);_n(n,.03,.04,.1),n.b.rx+=.07*D(i)*e,n.b.rz+=.08*It(i)*e,re(n,"huvud",.7);for(let[s,r,a]of ge){n.Y("mane0"+s,i);for(let o=0;o<6;o++)n.R("mane"+o+s,.045*.35*D(t*1.2-o*.75+r)*n.l,o?-.2*e:0,a*(.1*e+.022*D(t*.84-o*.6+r*1.7)))}Jg(n,["svans0","svans1","svans2","svans3"],1.3,.12,1.4)},vinka:Ne("mane0H","mane1H","mane3H")},komet:{svav:1,storlek:.94,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??t)+n.dt*(1.5+3.4*e),s=D(i*.8);n.b.px=.06,n.b.py=2.3,n.b.y+=.04*D(t*1.2)-(.55-.09*D(i*.5))*e,n.b.x+=.15*s*e,n.b.ry+=.17*It(i*.8)*e,n.b.rx+=.1*e,n.b.rz+=.03*D(t*.8)-.16*s*e,re(n);let r=n.mot("sv",n.sv*e,5);n.F("is0",-.12*e,.4*e,-.44*e);let a=n.c.hall===void 0?0:.62*Rn(-It(n.c.hall));n.R("is0",(2.02-a)*e+.05*D(t*1.7),0,-.06*e);for(let o=1;o<9;o++)n.R("is"+o,(.05+.07*e)*D(i-o*.65),.05*D(t*1.3-o*.6),.04*D(t*1.2-o*.5)+($g[o]+(.07+.012*o)*D(i*.8-.7-o*.55))*e+.05*r);for(let o=9;o<13;o++)n.F("is"+o,.03*D(t*1.4+o),.03*D(t*1.7+o*2),0),n.E("is"+o,t*.6,t*.4,0)}},tomrum:{storlek:.8,svav:1,karna:1.45,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.1+1*n.v);let t=n.m.w,{g:e}=n;n.b.y+=.05+.03*D(n.t*.8)+.04*D(t*.5)*e,n.b.rx+=.12*e,n.b.rz+=.014*D(n.t*.6)+.055*D(t*.5)*e,n.b.ry+=.09*It(t*.5)*e;for(let i=0;i<20;i++){let s=n.c.B.lada[n.nr["berg"+i]].mitt,r=s.x,a=s.y-1.45,o=Math.hypot(r,a)||1,l=i<15?Rn(D(t-i*.42))**2:0,c=(.022+.02*e)*(1+D(t-i*.62))+.2*l*e;n.F("berg"+i,r/o*c,a/o*c,.03*D(t*.7-i*.9)+(.1*l-.03*o)*e),n.E("berg"+i,.05*D(t*.5+i*1.3)+.1*l*e,.06*D(t*.4+i*2.1),.05*D(t*.6+i)-.3*l*e*Math.sign(r||1))}}},gryning:{storlek:.8,famn:4.35,oga:null,mot:1,karna:1.8,losa:["spill"],steg:.48,max:8.5,gang(n,t){Ve(n,"lar","ben",null,.54,.55,.02),xn(n,.07,.05,.05);let e=.012+.012*n.a+.05*t.puls+.17*(t.luft||0);for(let[i,s,r]of ge){let a=.05*D(n.f+s)*n.g;n.F("huvud"+i,r*e*.9,.012*D(n.t*1.1+.6),a*.4),n.F("brost"+i,r*e*1.25,.008*n.a,a),n.F("hoft"+i,r*e*.7,0,a),n.R("axel"+i,.05*D(n.f+s)*n.g,0,r*.02*D(n.t*.9+s)),n.R("over"+i,.08*D(n.f+s+.4)*n.g+.02*n.a,0,r*.03*D(n.t*.8+s)),n.R("nedre"+i,.08*D(n.f+s+.8)*n.g,0,r*(.04*D(n.t*.8+s-.6)+.08*n.g)),n.R("hand0"+i,0,0,r*.04*D(n.t*.9+s-1))}n.efter("spill",.12,.05)}},kollaps:{kant:[.2,.32],storlek:.9,oga:null,mot:1,karna:1.52,fri:["spetsV","spetsH","handV","handH",...[0,1,2,3,4,5].flatMap(n=>["spiral"+n+"V","spiral"+n+"H"])],steg:.42,max:10,gang(n){n.m.w=(n.m.w||0)+n.dt*(.22+.85*n.v);let t=n.m.w;Ve(n,"lar",null,"ben",.62,0,.06),n.b.y+=0,n.b.rx+=.08*n.g,n.b.rz-=.04*It(n.f)*n.g;let e=[...[0,1,2,3,4,5].map(i=>"spiral"+i),"hand"];for(let[i,,s]of ge)e.forEach((r,a)=>{let o=n.c.B.lada[n.nr[r+i]].mitt,l=Math.atan2(o.y-1.52,o.x)-t,c=Rn(-D(l));n.K(r+i,0,1.52,-t,-.36*c*c*(a/6)+.012*D(n.t*1.4-a*.7))})}}};function Kg(n){return tr(n)}var Re={P0:.545,C:[[-.26,-.2825,-.3073,-.3337,-.3607,-.3863,-.4082,-.4239,-.4346,-.4429,-.4497,-.4544,-.4562,-.4559,-.4547,-.4509,-.4375,-.4056,-.3577,-.2981,-.2297,-.1522,-.0649,.0315,.1355,.2455,.36,.4772,.5951,.7116,.824,.9299,1.0262,1.1095,1.178,1.2314,1.2708,1.2948,1.3013,1.2881,1.2532],[0,.0337,.0736,.1214,.1787,.2463,.3241,.4109,.5033,.5978,.6948,.7964,.9051,1.0156,1.1287,1.2641,1.4134,1.5507,1.6763,1.7934,1.9012,1.9988,2.0854,2.1596,2.2203,2.2671,2.2992,2.3158,2.3163,2.3004,2.2677,2.219,2.1547,2.0756,1.9851,1.887,1.7846,1.6794,1.5733,1.4698,1.3726]],TH:[2.165,2.1484,2.1047,2.0458,1.9755,1.8902,1.7979,1.7104,1.6685,1.6492,1.6308,1.6025,1.5749,1.5647,1.5535,1.5252,1.4198,1.268,1.1504,1.0518,.9547,.842,.7199,.5916,.4653,.3383,.2074,.0735,-.0646,-.209,-.3562,-.5075,-.6741,-.8431,-1.0012,-1.1398,-1.2712,-1.4249,-1.5997,-1.8014,-2.0221],FART:[1.511,1.7436,2.0261,2.3537,2.7126,3.0706,3.3911,3.6472,3.7675,3.8337,3.9578,4.2066,4.441,4.3647,4.8478,5.9063,5.886,5.4626,5.3205,5.1889,5.0363,4.9518,4.8934,4.8422,4.8024,4.7698,4.7468,4.7293,4.7137,4.6962,4.6787,4.6548,4.6178,4.577,4.5071,4.436,4.3525,4.2908,4.2193,4.149,4.1452],tal:{Ln:[.62,.6253,.634,.6457,.6599,.6763,.6943,.7137,.7338,.7545,.7751,.7953,.815,.834,.8523,.8698,.8863,.9019,.9164,.9298,.9419,.9527,.9621,.9701,.9768,.9824,.9869,.9905,.9934,.9956,.9974,.9988,1,1.001,1.0018,1.002,1.0015,.9999,.9972,.9931,.9873,.9797,.97,.9583,.9448,.9294,.9124,.8938,.8736,.8521,.8294,.806,.7823,.7587,.7358,.714,.6937,.6753,.6591,.6452,.634,.6256,.6203,.6184],Lu:[.34,.3286,.3225,.3214,.3247,.3321,.3431,.3573,.3742,.3935,.4147,.4373,.4613,.4864,.5126,.5397,.5677,.5964,.6258,.6557,.686,.7166,.7474,.7783,.8088,.8387,.8676,.8951,.9209,.9446,.966,.9845,1,1.0121,1.0212,1.0275,1.0315,1.0336,1.0341,1.0334,1.0319,1.0299,1.0277,1.0244,1.0191,1.0107,.9985,.9813,.9583,.9284,.8917,.8495,.8032,.7541,.7037,.6534,.6046,.5583,.515,.4751,.4389,.4069,.3795,.3571],K:[.7,.6709,.6477,.6298,.6167,.6075,.6018,.5987,.5978,.5983,.5996,.6012,.6028,.6047,.6071,.6101,.614,.6187,.6247,.6319,.6406,.6509,.6631,.6771,.6929,.7102,.7288,.7487,.7696,.7914,.8138,.8367,.86,.8834,.9068,.9298,.9524,.9743,.9953,1.0152,1.0337,1.0506,1.0659,1.0793,1.091,1.1007,1.1086,1.1145,1.1185,1.1205,1.1201,1.1168,1.1097,1.0982,1.0816,1.0591,1.0299,.9944,.9539,.9101,.8647,.8194,.7757,.7354],l:[14,12.7536,11.9193,11.4298,11.2179,11.2166,11.3585,11.5766,11.8036,11.9724,12.0157,11.8734,11.543,11.0515,10.4258,9.6931,8.8802,8.0143,7.1224,6.2314,5.3685,4.5606,3.8347,3.2108,2.6951,2.292,2.0061,1.8417,1.8033,1.8955,2.1227,2.4894,3,3.6594,4.474,5.4505,6.5957,7.9163,9.419,11.1107,12.9979,15.0876,17.3703,19.7801,22.2383,24.6663,26.9854,29.1169,30.9822,32.5032,33.6287,34.346,34.6459,34.5188,33.9553,32.9459,31.4818,29.5986,27.4029,25.0078,22.5264,20.0718,17.7572,15.6955],Wn:[1.12,1.1123,1.1042,1.0956,1.0866,1.0771,1.0672,1.0568,1.046,1.0346,1.0229,1.0107,.9982,.9856,.973,.9607,.9489,.9378,.9276,.9183,.9104,.9039,.899,.8958,.8943,.8942,.8953,.8976,.9008,.9048,.9094,.9146,.92,.9256,.9314,.9375,.9438,.9504,.9573,.9646,.9722,.9803,.9889,.998,1.0075,1.0177,1.0285,1.0399,1.0519,1.0647,1.078,1.0913,1.1042,1.1162,1.1268,1.1354,1.1417,1.1454,1.1467,1.1459,1.1432,1.1391,1.1336,1.1272],Wu:[1.55,1.5985,1.6417,1.6794,1.711,1.7363,1.7549,1.7663,1.7703,1.7664,1.7542,1.7335,1.705,1.6698,1.629,1.5838,1.5353,1.4847,1.4331,1.3817,1.3316,1.2839,1.2398,1.2,1.1644,1.1326,1.1046,1.08,1.0585,1.0401,1.0243,1.011,1,.9909,.9836,.9778,.9732,.9696,.9667,.9643,.9621,.9599,.9575,.9552,.9533,.9522,.9522,.9536,.9569,.9622,.9701,.9814,.9968,1.0169,1.0425,1.0744,1.1132,1.1589,1.2101,1.2653,1.3231,1.3819,1.4403,1.4969],x:[-.12,-.1301,-.1376,-.1429,-.1462,-.1478,-.148,-.1471,-.1454,-.1431,-.1406,-.1381,-.1357,-.1333,-.1308,-.1281,-.1252,-.1219,-.1183,-.1142,-.1096,-.1044,-.0985,-.0919,-.0847,-.0771,-.069,-.0608,-.0524,-.044,-.0357,-.0277,-.02,-.0128,-.0059,7e-4,.0072,.0135,.0199,.0264,.0332,.0403,.0477,.0552,.0623,.0687,.0741,.0779,.0799,.0796,.077,.072,.0647,.0553,.0437,.0303,.0149,-.0021,-.0202,-.0388,-.0574,-.0753,-.0921,-.1072]},oga:[[.2197,.1921,-.1293,-.1405,-.1539,-.1554,-.1464,.1492,.1578,.1682,.1796,.1887,.1771,.1642,.1508,.1369,.1574,.1779,.1988,.2208,.2446,.2709,.3004,.3335,.3695,.4076,.4472,.4872,.5268,.5651,.5954,.62,.6438,.6666,.6888,.7111,.7339,.7575,.7821,.8078,.8346,.8623,.8902,.9159,.9369,.951,.957,.9535,.9398,.9155,.8809,.8381,.7888,.7345,.676,.6142,.5494,.496,.4669,.4283,.3802,.335,.2917,.2648],[.9041,.9539,.8948,.9166,.9523,.9817,1.0247,1.1569,1.1809,1.213,1.2392,1.2654,1.2994,1.3402,1.3856,1.4334,1.4746,1.5145,1.5524,1.5872,1.618,1.6437,1.6631,1.6754,1.6803,1.6777,1.6677,1.6506,1.6266,1.5961,1.5715,1.5516,1.5276,1.4999,1.4685,1.4333,1.3942,1.351,1.3034,1.2511,1.1939,1.1312,1.0632,.9912,.9175,.8445,.7746,.7105,.6544,.6088,.5748,.5524,.5412,.5404,.5493,.5668,.5921,.6155,.6262,.6498,.6855,.723,.7706,.8401]]};var Ke=Re.FART.length,Ni=13,pa=.95,ys=Re.tal.K.length,ir=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Qg=n=>-.1*ir(.25,-.65,n)+.02*ir(.2,.6,n),qg=n=>1-.2*ir(.1,-.75,n),nr=(n,t)=>{let e=(t-Math.floor(t))*ys,i=Math.floor(e),s=e-i,r=n[(i+ys-1)%ys],a=n[i%ys],o=n[(i+1)%ys],l=n[(i+2)%ys];return a+.5*s*(o-r+s*(2*r-5*a+4*o-l+s*(3*(a-o)+l-r)))},Vl=[],er=[];for(let n=0;n<Ke;n++){let t=n/(Ke-1);Vl.push(ir(0,.3,t)),er.push(ir(.14,.62,t))}function du(n,t){for(let e=0;e<Ni;e++){let i=-pa+2*pa*e/(Ni-1),s=n+Qg(i),r=qg(i),a={};for(let m in Re.tal)a[m]=nr(Re.tal[m],s);let o=Re.C[0][0]+a.x,l=Re.C[1][0],c=0,h=0,u=a.l*Math.PI/180,d=r**.6;for(let m=0;m<Ke;m++){let g=Re.TH[0]+(Re.TH[m]-Re.TH[0])*(1+(a.K-1)*Vl[m])-u*Vl[m],v=Re.FART[m]*r*(a.Ln*(1-er[m])+a.Lu*er[m]),p=Math.cos(g)*v,f=Math.sin(g)*v;m&&(o+=(p+c)/2/(Ke-1),l+=(f+h)/2/(Ke-1)),c=p,h=f;let x=(e*Ke+m)*5,M=g-Re.TH[m];t[x]=o,t[x+1]=l,t[x+2]=Math.cos(M),t[x+3]=Math.sin(M),t[x+4]=(a.Wn*(1-er[m])+a.Wu*er[m])*d}}return t}var uu=new Float32Array(5);function fu(n,t,e){let i=Math.min(Ni-2,t|0),s=Math.min(Ke-2,e|0),r=t-i,a=e-s,o=(i*Ke+s)*5,l=o+Ke*5,c=(1-r)*(1-a),h=(1-r)*a,u=r*(1-a),d=r*a;for(let m=0;m<5;m++)uu[m]=n[o+m]*c+n[o+5+m]*h+n[l+m]*u+n[l+5+m]*d;return uu}function tv(n){if(n.vila)return n.vila;let t=n.delar[0].geometri,e=t.attributes.position,i=t.attributes.normal,s=e.count,r=n.skala,a=du(Re.P0,new Float32Array(Ni*Ke*5)),o=1+.14*(1-nr(Re.tal.Lu,Re.P0)),l=[],c=new Float32Array(s*7),h=[];for(let u=0;u<s;u++){let d=n.vag[u];if(d===65535)continue;let m=e.getZ(u)*r/o,g=Math.max(0,Math.min(Ni-1.001,(m+pa)/(2*pa)*(Ni-1))),v=Math.min(Ke-1.001,d/65e3*(Ke-1)),p=fu(a,g,v),f=e.getX(u)*r-p[0],x=e.getY(u)*r-p[1],M=p[2],_=p[3],I=p[4],E=i.getX(u),C=i.getY(u),T=l.length*7;c[T]=g,c[T+1]=v,c[T+2]=(f*M+x*_)/I,c[T+3]=(x*M-f*_)/I,c[T+4]=m,c[T+5]=E*M+C*_,c[T+6]=C*M-E*_,l.push(u),d>60500&&h.push(u)}return n.vila={V:Uint32Array.from(l),D:c.slice(0,l.length*7),kam:h}}var ma=class{constructor(t){this.info=t;let e=t.delar[0].geometri,i=e.attributes.position,s=e.attributes.normal,r=i.count;this.v=tv(t),this.T=new Float32Array(Ni*Ke*5),this.p=null,this.P=new Float32Array(r*3),this.N=new Int8Array(r*4);for(let a=0;a<r;a++)this.P[a*3]=i.getX(a),this.P[a*3+1]=i.getY(a),this.P[a*3+2]=i.getZ(a),this.N[a*4]=Math.round(s.getX(a)*127),this.N[a*4+1]=Math.round(s.getY(a)*127),this.N[a*4+2]=Math.round(s.getZ(a)*127);this.egna=[],this.pa=new Se(this.P,3).setUsage(Dl),this.na=new Se(this.N,4,!0).setUsage(Dl),this.oga=[0,0]}gor(t){if(this.oga[0]=nr(Re.oga[0],t-.004),this.oga[1]=nr(Re.oga[1],t-.004),this.p!==null&&Math.abs(this.p-t)<1e-4)return;this.p=t;let e=du(t,this.T),{V:i,D:s}=this.v,r=1/this.info.skala,a=(1+.14*(1-nr(Re.tal.Lu,t)))*r,o=this.P,l=this.N;for(let c=0,h=0;c<i.length;c++,h+=7){let u=i[c],d=fu(e,s[h],s[h+1]),m=s[h+2]*d[4],g=s[h+3]*d[4],v=d[2],p=d[3],f=u*3;o[f]=(d[0]+m*v-g*p)*r,o[f+1]=Math.max(-.04,d[1]+m*p+g*v)*r,o[f+2]=s[h+4]*a,l[u*4]=(s[h+5]*v-s[h+6]*p)*127,l[u*4+1]=(s[h+5]*p+s[h+6]*v)*127}this.pa.needsUpdate=this.na.needsUpdate=!0}kam(t){let e=this.v.kam,i=e[Math.floor(Math.random()*e.length)]*3,s=this.info.skala;return t.set(this.P[i]*s,this.P[i+1]*s,this.P[i+2]*s)}form(t){let e=new Te;for(let i in t.attributes)e.setAttribute(i,t.attributes[i]);return e.setIndex(t.index),e.setAttribute("position",this.pa),e.setAttribute("normal",this.na),this.egna.push(e),e}slut(){for(let t of this.egna){for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);t.setIndex(null),t.dispose()}this.egna=[]}};var Pn=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),fi=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Cn=(n,t,e)=>{let i=Pn((e-n)/(t-n));return i*i*(3-2*i)},Gl=.95,pu=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],...[1,-1].flatMap(n=>[1,-1].flatMap(t=>[1,-1].map(e=>[n*.577,t*.577,e*.577]))),[.7,-.7,0],[-.7,-.7,0],[0,-.7,.7],[0,-.7,-.7]];function ev(n){if(n.skelett)return n.skelett;let t=n.delar.length,e={};n.delar.forEach((A,L)=>e[A.namn]=L);let i=n.delar[0].geometri,s=i.index.array,r=i.attributes.position,a=n.skala,o=(A,L)=>r.getComponent(A,L)*a,l=n.delar.map(A=>A.under?e[A.under]:-1),c=n.delar.map(A=>new U(...A.led)),h=c.map((A,L)=>l[L]<0?A.clone():A.clone().sub(c[l[L]])),u=[],d=n.delar.map((A,L)=>{let V=pu.map(()=>[-1e9,0]),B=[9,9,9],Z=[-9,-9,-9],G=new Set;for(let et=A.fran;et<A.fran+A.antal;et++){let pt=s[et];if(G.has(pt))continue;G.add(pt);let Vt=o(pt,0),J=o(pt,1),nt=o(pt,2);[Vt,J,nt].forEach((dt,rt)=>{dt<B[rt]&&(B[rt]=dt),dt>Z[rt]&&(Z[rt]=dt)}),pu.forEach((dt,rt)=>{let bt=Vt*dt[0]+J*dt[1]+nt*dt[2];bt>V[rt][0]&&(V[rt]=[bt,pt])})}u.push({lo:B,hi:Z,mitt:new U(...B.map((et,pt)=>(et+Z[pt])/2)),r:Math.hypot(Z[0]-B[0],Z[1]-B[1],Z[2]-B[2])/2});let Y=[...new Set(V.map(et=>et[1]))],q=new Float32Array(Y.length*3);return Y.forEach((et,pt)=>{q[pt*3]=o(et,0)-c[L].x,q[pt*3+1]=o(et,1)-c[L].y,q[pt*3+2]=o(et,2)-c[L].z}),q}),m=[],g=A=>{m.includes(A)||(l[A]>=0&&g(l[A]),m.push(A))};for(let A=0;A<t;A++)g(A);let v=l.map((A,L)=>{let V=0,B=L;for(;l[B]>=0;)B=l[B],V++;return V}),p=new Uint8Array(r.count);n.delar.forEach((A,L)=>{for(let V=A.fran;V<A.fran+A.antal;V++)p[s[V]]=L});let f=hu[n.id]||{},x=n.delar.map(A=>(f.losa||[]).some(L=>A.namn.startsWith(L))),M=n.delar.map(A=>(f.ligger||[]).some(L=>A.namn.startsWith(L)&&/^\d*$/.test(A.namn.slice(L.length)))),_=l.map((A,L)=>!x[L]&&!M[L]&&!(f.fri||[]).includes(n.delar[L].namn)),I=[9,9,9],E=[-9,-9,-9];u.forEach((A,L)=>{if(!x[L])for(let V=0;V<3;V++)I[V]=Math.min(I[V],A.lo[V]),E[V]=Math.max(E[V],A.hi[V])});let C=new U((I[0]+E[0])/2,(I[1]+E[1])/2,0),T=l.map((A,L)=>{let V=A<0?u[L].mitt.clone().sub(C):h[L].clone().add(u[L].mitt).sub(c[L]);return V.lengthSq()>1e-5?V.normalize():new U(0,1,0)}),S=n.delar.map((A,L)=>L).filter(A=>l[A]>=0&&!x[A]&&Math.abs(c[A].x)>.35&&(l[l[A]]===void 0||Math.abs(c[l[A]].x)<.35||v[A]===1)&&u[A].mitt.y>C.y*.75),y=E[1],P=Math.max(E[0],-I[0]),N=A=>{let L=u[A].lo[1];for(let V=0;V<t;V++){let B=l[V];for(;B>=0&&B!==A;)B=l[B];B===A&&(L=Math.min(L,u[V].lo[1]))}return L};return n.skelett={n:t,nr:e,far:l,led:c,hem:h,lada:u,under:N,stod:d,ordning:m,djup:v,los:x,ligger:M,delAv:p,N:i.attributes.normal,P:r,sk:a,fast:_,ut:T,mitt:C,armar:S,S:f,h:y,b:P,storlek:f.storlek??Pn(Math.min(2.34/y,2.5/(2*P)),.7,1.02)}}var Ss=new xe,xa=new rn,ga=new U,nv=new U,Fi=new Rt,gu=new Rt,$v=new U(1,1,1),Ms=new U,mu=["x","y","z","rx","ry","rz","lz","px","py","pz","s"],va=(n,t,e,i)=>(xa.set(t,e,i),Ss.setFromEuler(xa),n.multiply(gu.makeRotationFromQuaternion(Ss))),_a=class{constructor(t,e,i,s={}){let r=this.B=ev(e),a=r.n;Object.assign(this,{id:t,info:e,mat:i,val:s,ny:!0,S:r.S,art:t}),this.rot=new Je,this.led={},this.extra=[],this.skivor=[],this.linje=null,this.r=new Float32Array(a*3),this.d=new Float32Array(a*3),this.e=new Float32Array(a*3),this.k=new Float32Array(a).fill(1),this.M=Array.from({length:a},()=>new Rt),this.G=Array.from({length:a},()=>new Rt),this.kroppM=new Rt,this.delM=e.delar.map(()=>({matrixWorld:new Rt})),e.delar.forEach((l,c)=>this.led[l.namn]={userData:{nat:this.delM[c],del:l}}),this.b={x:0,y:0,z:0,rx:0,ry:0,rz:0,px:r.mitt.x,py:r.mitt.y,pz:0,s:1},this.t=Math.random()*40,this.blink=1+Math.random()*3,this.blinkar=0,this.fas=Math.random()*6.28,this.vag=0,this.g=0,this.fart=0,this.lutning=0,this.svang=0,this.forraV=null,this.titt=new St,this.tittMal=new St,this.eld=0,this.eldMal=0,this.lage="sta",this.lagesTid=0,this.tryck=this.tryckV=0,this.slag=1,this.puls=0,this.mer=1,this.oka=0,this.minne={},this.golv=0,this.synlig_=1,this.framat=new U(0,0,1);let o=r.S.oga===null?-1:r.nr[r.S.oga??e.ansikte]??0;this.KW=new Rt,this.mot=new U(0,.79,.61),this.ogon=e.ogon.map(l=>({userData:l,bar:r.nr[l.del]??o,position:new U(l.x,l.y,l.z),matrixWorld:new Rt,material:{uniforms:{uFarg:{value:new Tt(l.farg||s.glod||e.glod)},uBlink:{value:0},uEld:{value:0},uStyrka:{value:1},uVisir:{value:0},uHalv:{value:new St(l.b,l.h)},uArg:{value:new St(l.arg||0,l.sida||1)}}}})),e.vag&&(this.vagen=new ma(e)),this.styrka(s.renhet??50,s.klass??0)}get u(){return this.mat.uniforms_}get matt(){return{h:this.B.h*this.B.storlek,b:this.B.b*this.B.storlek}}get topp(){return this.B.h*this.storMal}get mattL(){return{h:this.B.h,b:this.B.b,k:this.S.karna}}get skalan(){return this.rot.matrixWorld.elements[5]||this.storMal}plats(t,e,i,s,r){let a=t===null?void 0:this.B.nr[t];return a===void 0?r.set(e,i,s).applyMatrix4(this.KW):r.set(e,i,s).multiplyScalar(1/this.info.skala).applyMatrix4(this.delM[a].matrixWorld)}mitten(t,e){let i=this.B.nr[t],s=this.B.lada[i??0].mitt;return this.plats(t,s.x,s.y,s.z,e)}glimt(t,e){let{delAv:i}=this.B,s=this.vagen?.pa||this.B.P,r=this.vagen?.na||this.B.N;for(let a=0;a<6;a++){let o=Math.floor(Math.random()*s.count),l=this.delM[i[o]].matrixWorld;if(e.set(r.getX(o),r.getY(o),r.getZ(o)).transformDirection(l),!(e.dot(this.mot)<.35))return t.set(s.getX(o),s.getY(o),s.getZ(o)).applyMatrix4(l).addScaledVector(e,.03*this.skalan),!0}return!1}gor(t,e){t!=="sla"&&(this.byter=!0),this.lage=t,this.lagesTid=0,e&&(this.auraSek=e)}studs(t=-3){this.tryckV+=t}styrka(t,e=0){let i=this.ren=Pn(t/100);this.klass=e,this.storMal=this.B.storlek*(.955+.075*i)*(1+.018*e),this.ogonljus=.62+.62*i,this.u.uGlodStyrka.value=this.glodBas=(this.info.ljus??1)*(.45+1.15*i)*(1+.035*e),this.isar=(this.S.isar??1)*(.004+.012*i+.002*e)}losa(t){this.synlig_=1-Math.min(1,t*1.6)}steg(t){let e=this.B,i=this.S,s=this.b,r=e.n;this.t+=t,this.dt_=t,this.lagesTid+=t;let a=this.t,o=this.lagesTid;this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let l=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.titt.x=fi(this.titt.x,this.tittMal.x,6,t),this.titt.y=fi(this.titt.y,this.tittMal.y,6,t);let c=this.fart/this.storMal;this.g=fi(this.g,Pn(this.fart/1.3),this.fart>.1?7:5,t),this.v=c,this.vag+=c*t;let h=i.steg??.7,u=c>.05?Math.min(i.max??12,Math.max(i.min??2.2,c/h)):(i.vila??0)+(this.g>.03?3:0);this.fas+=t*u;let d=this.rot.rotation.y;if(this.forraV!==null&&t>0){let p=d-this.forraV;p=Math.atan2(Math.sin(p),Math.cos(p)),this.svang=fi(this.svang,Pn(p/t,-5,5),6,t)}this.forraV=d,this.tryckV+=(-this.tryck*190-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let m=Pn(this.tryck,-.35,.35);this.r.fill(0),this.d.fill(0),this.e.fill(0),this.k.fill(1),s.x=s.y=s.z=s.rx=s.ry=s.rz=s.lz=0,s.px=e.mitt.x,s.py=e.mitt.y,s.pz=0,s.s=1,s.rull=0,this.oka=0,this.hopp=0,this.sprang=0,this.flyger=!1,this.svav=i.svav?1:0;let g=this.g,v=this.q||(this.q=new Hl(this));if(v.tt=this.tt=(this.tt??a)+t*(1+g),v.t=a,v.g=g,v.l=1-g,v.f=this.fas,v.w=u,v.paren=null,v.tar=null,v.v=c,v.a=Math.sin(a*1.12),v.dt=t,v.sv=this.svang,v.vag=this.vag,s.rz-=Pn(this.svang*.055,-.2,.2)*g,i.gang?.(v,this),v.tar!==null){let p=Math.floor((this.fas+v.tar)/Math.PI);p!==this.trampN&&(this.trampN=p,g>.35&&(this.tramp=(this.tramp||0)+1))}this.trampar=v.tar!==null,this.lagena(v,o,t,a),this.strid?.fore(v,t),this.overgang(t),this.oka-=m*.35,this.stall(a,t,l)}overgang(t){let{r:e,d:i,b:s}=this,r=e.length,a=this.forra||(this.forra={t:9,nu:new Float32Array(2*r+13),av:new Float32Array(2*r+13),ny:new Float32Array(2*r+13)}),o=a.ny;if(o.set(e),o.set(i,r),mu.forEach((l,c)=>o[2*r+c]=s[l]),o[2*r+11]=this.oka,o[2*r+12]=this.hopp,this.byter&&(this.byter=!1,a.klar)){for(let l=0;l<o.length;l++)a.av[l]=a.nu[l]-o[l];a.t=0}if(a.klar=!0,a.t<.3){a.t+=t;let l=Pn(a.t/.3),c=(1-l)*(1-l)*(1+2*l);for(let h=0;h<o.length;h++)o[h]+=a.av[h]*c;e.set(o.subarray(0,r)),i.set(o.subarray(r,2*r)),mu.forEach((h,u)=>s[h]=o[2*r+u]),this.oka=o[2*r+11],this.hopp=o[2*r+12]}a.nu.set(o)}lagena(t,e,i,s){let{b:r,S:a,B:o}=this,l=0,c=1,h=(g,v)=>{for(let p of o.armar){let f=Math.sign(o.led[p].x)||1;this.r[p*3+2]+=f*g,this.r[p*3]-=v}},u=Math.exp(-14*i);this.luft=(this.luft||0)*u,this.huk=(this.huk||0)*u;let d=null;if(this.lage==="jubla")(!this.strid||this.hackar>0)&&(this.hackar=1.6),d=$h(this,t,e,i),l=d.eld,this.lattad=a.svav?1:0,d.klar&&(this.lage="sta");else if(this.lage==="aura"){let g=Gl,v=this.auraSek||3,p=Cn(0,g*.9,e)*(1-Cn(g,g+.09,e)),f=Cn(g,g+.2,e)*(1-Cn(g+v,g+v+1.1,e)),x=Math.exp(-(((e-g-.13)/.12)**2)),M=Math.sin(s*1.5);h(-.16*p+(.46+.05*M)*f+.14*x,-.2*p+.14*f),this.hopp+=(.34+.03*M)*f+.1*x,r.rx+=.2*p-.1*f,r.rz+=Math.sin(e*54)*.01*p,l=Math.max(.35*p,f),this.oka+=-.8*this.isar*p+(.075+.04*this.ren+.006*this.klass)*f*(1+.1*M)+.075*x,this.samman=p;let _=this.klass>8;c=1-.45*p+(_?.18:.8)*f+(_?.1:.5)*x,e>g+v+1.15&&(this.lage="sta")}else if(this.lage==="vinka"){let g=Cn(0,.45,e)*(1-Cn(1.35,2,e));l=.55*g,a.vinka?a.vinka(t,g,e):(r.rx+=.24*Math.sin(Cn(.4,1.3,e)*Math.PI),this.hopp+=.2*Math.sin(Cn(.15,.65,e)*Math.PI)+.14*Math.sin(Cn(.75,1.15,e)*Math.PI),r.rz+=.13*Math.sin(e*7)*g),e>2&&(this.lage="sta")}else if(this.lage==="sla")this.hackar=1.6,l=.35,e>(this.igen?.7:.55)&&(this.lage="sta");else if(this.lage==="skydda")this.hackar=1.6,l=.7*(1-Cn(.85,1.2,e)),e>1.2&&(this.lage="sta");else if(this.lage==="traff"){let g=Math.max(0,1-e/.45);r.rx-=.24*g,this.oka+=.09*g*g,r.rz+=Math.sin(e*40)*.05*g,e>.5&&(this.lage="sta")}if(this.hackar>0){let g=this.strid||new ha(this);g.th=Math.PI/2,g.sk=this.skalan,g.vand=1-g.w.sta,g.mal.set(1.35,.62,0),g.slagtid=.135,g.hall(d?d.pose:this.lage==="skydda"&&e<.95?"SKOLD":this.lage!=="sla"?"sta":e<.115?"HUGG":e<.33?"SLAG":this.igen?"HUGG":"sta"),g.lyfttid=e>.32?.3:e<.02&&g.pose!=="HUGG"?.12:g.lyfttid,r.z+=(g.S.stil?.62:.34)*g.w.SLAG-.1*g.w.HUGG,this.hackar-=i,this.hackar<=0&&(this.strid=null)}else d&&this.strid.hall(d.pose);if(this.strid){let g=this.strid;g.jub=d&&{vis:d.vis,L:e},g.turmal=d&&d.tur}this.eld=fi(this.eld,Math.max(l,this.eldMal||0),10,i);let m=this.lage==="jubla"||this.lage==="aura";this.puls=fi(this.puls||0,m?l:0,m?24:4,i),this.slag=a.takt?a.takt(s):1,this.u.uGlodStyrka.value=this.glodBas*c*this.slag}stall(t,e,i=0){let{B:s,S:r,b:a,r:o,d:l,e:c,k:h,M:u,G:d}=this,m=this.isar+this.oka;for(let E of s.ordning){let C=s.far[E],T=E*3,S=s.ut[E],y=s.los[E]?m*1.5:m*(s.djup[E]?1:.8),P=s.los[E]?.03:.0022+.006*this.ren*(r.isar??1);ga.set(s.hem[E].x+l[T]+S.x*y,s.hem[E].y+l[T+1]+S.y*y+P*Math.sin(t*(s.los[E]?.95:1.4)+E*1.7),s.hem[E].z+l[T+2]+S.z*y);let N=u[E];xa.set(o[T],o[T+1],o[T+2]),Ss.setFromEuler(xa),N.compose(ga,Ss,Ms.setScalar(h[E])),C>=0&&N.premultiply(u[C]),d[E].copy(N),s.los[E]?va(d[E],c[T]+Math.sin(t*.45+E)*.16,c[T+1]+Math.sin(t*.35+E*2)*.4,c[T+2]+Math.sin(t*.5+E*3)*.14):(c[T]||c[T+1]||c[T+2])&&va(d[E],c[T],c[T+1],c[T+2])}let g=this.kroppM;g.makeTranslation(a.px+a.x,a.py,a.pz+a.z),a.lz&&g.multiply(gu.makeRotationZ(a.lz)),va(g,a.rx-this.lutning,a.ry,a.rz);let v=null;a.rull&&(v=(this.kropp0||(this.kropp0=new Rt)).copy(g),va(g,a.rull,0,0)),a.s!==1&&g.scale(Ms.setScalar(a.s)),this.bakvand&&g.scale(Ms.set(1,1,-1)),g.multiply(Fi.makeTranslation(-a.px,-a.py,-a.pz)),v&&v.multiply(Fi);let p=1e3,f=g.elements;for(let E=0;E<s.n;E++)if(s.fast[E]){let C=Fi.multiplyMatrices(g,d[E]).elements,T=s.stod[E];for(let S=0;S<T.length;S+=3){let y=C[1]*T[S]+C[5]*T[S+1]+C[9]*T[S+2]+C[13];y<p&&(p=y)}}let x=-p;if(this.flyger)x=Math.max(x,this.avstamp??x),this.rest=x+p;else{let E=this.rest||0;this.rest=Math.max(E*Math.exp(-30*this.dt_),E-2.2*this.dt_),x+=this.rest,this.avstamp=x}let _=(this.vagen?.02:this.svav>.999?Math.max(0,.05-p-a.y-(this.lattad?this.hopp:0)):x*(1-this.svav)+this.svav*Math.max(0,.05-p-a.y))+a.y+this.hopp+this.sprang;if(f[13]+=_,v&&(v.elements[13]+=_),this.golv=p,this.vagen){this.vagen.gor(this.vagfas??.545);let E=this.ogon[0].position,C=this.vagen.oga;E.x=C[0],E.y=C[1]}this.lattad&&this.lage!=="jubla"&&Math.abs(this.hopp)<.001&&(this.lattad=0),this.efter?.(g,d,e);for(let E=0;E<s.n;E++)s.ligger[E]||d[E].premultiply(v&&s.los[E]?v:g);this.strid?.efter(d,g,e),this.rot.scale.setScalar(this.storMal);let I=this.info.skala;for(let E=0;E<s.n;E++){let C=d[E],T=s.led[E];if(s.ligger[E]){let S=E*3,y=s.stod[E],P=C.elements,N=1e3;for(let A=0;A<y.length;A+=3)N=Math.min(N,P[1]*y[A]+P[5]*y[A+1]+P[9]*y[A+2]);P[13]=-N+Math.max(0,l[S+1])-.012,this.strid?.mark(E,C,e)}C.multiply(Fi.makeTranslation(-T.x,-T.y,-T.z)).scale(Ms.setScalar(I))}for(let E of this.ogon){let C=E.material.uniforms;C.uBlink.value=i,C.uEld.value=this.eld,C.uStyrka.value=this.synlig_*this.ogonljus*(E.ljus??1)}}varld(t){this.rot.updateMatrix(),this.rot.matrixWorld.copy(this.rot.matrix),this.framat.set(Math.sin(this.rot.rotation.y),0,Math.cos(this.rot.rotation.y));let e=this.rot.matrixWorld,i=this.info.skala,s=this.S;this.KW.multiplyMatrices(e,this.kroppM);for(let r=0;r<this.B.n;r++)this.delM[r].matrixWorld.multiplyMatrices(e,this.G[r]);if(this.strid?.ras&&this.strid.fallna(this.delM),t)for(let r=0;r<this.B.n;r++)t[r].copy(this.delM[r].matrixWorld);for(let r of this.ogon){let a=r.position;if(r.bar<0){if(r.matrixWorld.copy(this.KW),s.mot){ga.set(a.x,a.y,a.z).applyMatrix4(this.KW);let o=this.skalan;Ss.setFromUnitVectors(nv.set(0,0,1),this.mot),r.matrixWorld.compose(ga,Ss,Ms.setScalar(o)).multiply(Fi.makeTranslation(-a.x,-a.y,-a.z))}}else r.matrixWorld.copy(this.delM[r.bar].matrixWorld).scale(Ms.setScalar(1/i));r.matrixWorld.multiply(Fi.makeTranslation(a.x+this.titt.x*.035,a.y+this.titt.y*.03,a.z)),r.userData.lut&&r.matrixWorld.multiply(Fi.makeRotationZ(-r.userData.lut))}}slut(){if(!this.borta){this.borta=!0,this.mat.dispose(),this.vagen?.slut();for(let t of this.extra)t.dispose?.();this.rot.removeFromParent(),this.slapp?.()}}},Hl=class{constructor(t){this.c=t,this.b=t.b,this.m=t.minne,this.nr=t.B.nr}finns(t){return this.nr[t]!==void 0}langd(t,e,i=1,s="V"){let r=this.c.B;return this.c.S.langd?.[t]??r.led[this.nr[t+s]].y-(e?r.led[this.nr[e+s]].y*i:0)}fri(t,e){let i=this.m;if(i.fri_===void 0){let s=this.c.B,r=9;for(let o of e?[e]:["V","H"]){let l=this.nr[t+o];l!==void 0&&(r=Math.min(r,s.under(l)))}let a=s.led[this.nr[t+"V"]??this.nr[t+"H"]].y-r;i.fri_=Math.acos(1-Pn((.3-r)/a,0,.55))}return i.fri_}jamn(t){let e=this.m;if(e.jamn_===void 0){let i=this.c.B,s=this.nr[t+"V"],r=this.nr[t+"H"];e.jamn_=s===void 0||r===void 0?0:Pn(-(i.under(s)-i.under(r))/(i.lada[s].mitt.x-i.lada[r].mitt.x||1),-.16,.16)}return e.jamn_}R(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.r;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}F(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.d;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}E(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.e;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}S(t,e){let i=this.nr[t];i!==void 0&&(this.c.k[i]*=e)}K(t,e,i,s,r=0,a=1){let o=this.nr[t];if(o===void 0)return;let l=this.c.B.lada[o].mitt,c=this.c.B.led[o],h=c.x-e,u=c.y-i,d=Math.sin(s),m=Math.cos(s),g=Math.hypot(l.x-e,l.y-i)||1,v=(l.x-e)/g*r,p=(l.y-i)/g*r,f=(h+v)*m-(u+p)*d,x=(h+v)*d+(u+p)*m;this.F(t,f-h,x-u,0),this.R(t,0,0,s*a)}Y(t,e){let i=this.nr[t];if(i===void 0)return;let s=this.c.B.led[i],r=Math.sin(e),a=Math.cos(e);this.F(t,s.x*a+s.z*r-s.x,0,s.z*a-s.x*r-s.z),this.R(t,0,e,0)}efter(t,e=.1,i=.05){let s=this.m,r=s["z"+t]=fi(s["z"+t]||0,-this.v*e,2.6,this.dt),a=0;for(let o in this.nr)if(o.startsWith(t)&&/^\d*$/.test(o.slice(t.length))){let l=.6+a*7%5*.2;this.F(o,0,i*this.g*l,r*l),a++}}mot(t,e,i=5){return this.m[t]=fi(this.m[t]??e,e,i,this.dt)}};var Dn=new Map,Xl=new Map,Es={value:0},iv={lugnt:()=>!1};function sv(n=3,t=26){let e=[...Dn.keys()].filter(i=>!Xl.get(i));for(let[i,s]of[[r=>!r.endsWith(".s"),n],[r=>r.endsWith(".s"),t]]){let r=e.filter(i);for(;r.length>s;)rv(r.shift())}}function rv(n){let t=Dn.get(n);t&&(Dn.delete(n),t.then(e=>{e.farg.dispose(),e.form.dispose(),e.mat.dispose(),e.info.delar.forEach(i=>i.geometri.dispose())}).catch(()=>{}))}function bs(n,t){if(Xl.set(n,Math.max(0,(Xl.get(n)||0)+t)),t>0){let e=Dn.get(n);e&&(Dn.delete(n),Dn.set(n,e))}else sv()}async function Ma(n,{srgb:t=!1,sida:e=0}={}){let i=await fetch(n);if(!i.ok)throw new Error(`${i.status} ${n}`);let s=await i.blob(),r={colorSpaceConversion:"none",premultiplyAlpha:"none"};e&&Object.assign(r,{resizeWidth:e,resizeHeight:e,resizeQuality:"medium"});let a=await createImageBitmap(s,r).catch(()=>createImageBitmap(s)),o=new Ce(a);return o.flipY=!1,o.colorSpace=t?Ge:dn,o.generateMipmaps=!0,o.minFilter=En,o.anisotropy=4,o.needsUpdate=!0,o.onUpdate=()=>{a.close?.(),o.onUpdate=null},o}function av(n){let t=new DataView(n);if(t.getUint32(0,!1)!==1129271887)throw new Error("Inte en Coro");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=i.horn,a=new Int16Array(n,s,r*4);s+=r*8;let o=new Int8Array(n,s,r*4);s+=r*4;let l=new Uint16Array(n,s,r*2);s+=r*4;let c=new Uint16Array(n,s,i.index);s+=i.index*2,i.vag&&(i.vag=new Uint16Array(n.slice(s,s+r*2)));let h=new hs(a,4),u=new hs(o,4),d={position:new Ys(h,3,0,!0),normal:new Ys(u,3,0,!0),uv:new Se(l,2,!0)},m=new Se(c,1),g=0,v=0;for(let p=0;p<r*4;p+=4){a[p+1]>g&&(g=a[p+1]);let f=Math.abs(a[p]);f>v&&(v=f)}i.matt={h:g/32767*i.skala,b:v/32767*i.skala};for(let p of i.delar){let f=new Te;for(let x in d)f.setAttribute(x,d[x]);f.setIndex(m),f.setDrawRange(p.fran,p.antal),f.boundingSphere=new Tn(new U(0,1.2/i.skala,0),2.2/i.skala),p.geometri=f}return i}var tx=(n,t="data/c/")=>bs(t+n,1),ex=(n,t="data/c/")=>bs(t+n,-1);function ov(n,{liten:t=!1,bas:e="data/c/"}={}){let i=e+n+(t?".s":"");if(!Dn.has(i)){let s=i,r=Promise.all([fetch(s+".bin").then(a=>{if(!a.ok)throw new Error(`${a.status} ${s}`);return a.arrayBuffer()}).then(av),Ma(s+".f.webp",{srgb:!0}),Ma(s+".n.webp"),Ma(s+".m.webp")]).then(([a,o,l,c])=>({info:a,farg:o,form:l,mat:c}));r.catch(()=>Dn.delete(i)),Dn.set(i,r)}return Dn.get(i)}var Wl=null,xu={value:null};function lv(){return Wl||(Wl=Ma("data/t/fin.webp").then(n=>(n.wrapS=n.wrapT=zs,xu.value=n,!0)).catch(()=>(Wl=null,!1))),Wl}var cv=`
  #ifdef KOD2
  float lasMetall(float b) { return clamp((0.485 - b) * 2.70, 0.0, 1.0); }
  float lasGlod(float b) { return clamp((b - 0.52) * 2.15, 0.0, 1.0); }
  #else
  float lasMetall(float b) { return clamp(b * 2.083, 0.0, 1.0) * step(b, 0.515); }
  float lasGlod(float b) { return clamp((b - 0.53) * 2.13, 0.0, 1.0); }
  #endif`;function hv({farg:n,form:t,mat:e,info:i},{glod:s="#ffffff",ljusstyrka:r=1,kant:a=1,env:o=1,nara:l=!1}={}){let c=i?.metall===!1?0:1,h=new Kr({map:n,normalMap:t,normalMapType:Il,roughnessMap:e,metalnessMap:e,metalness:c,roughness:1,envMapIntensity:o});return i?.kod===2&&(h.defines.KOD2=""),h.uniforms_={uGlod:{value:new Tt(s)},uGlodStyrka:{value:r},uKant:{value:a},uKantFarg:{value:new Tt(s)},uTid:Es,uLos:{value:0},uLosFarg:{value:new Tt(s)},uVit:{value:0},tKorn:xu,uKorn:{value:i?.korn??1},uAdel:{value:i?.adel??1},uSkala:{value:i?.skala??1},uSkimmer:{value:i?.skimmer??0},uStjarna:{value:i?.stjarna??0},uByter:{value:i?.byter??0},uHal:{value:i?.hal??0}},h.onBeforeCompile=u=>{Object.assign(u.uniforms,h.uniforms_),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>${cv}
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
        #include <opaque_fragment>`),l&&uv(u)},h.customProgramCacheKey=()=>"coro-yta-14"+(l?"n":""),h}function uv(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      float puls =`)}function dv(n){return new me({side:Ue,uniforms:{uFarg:{value:new Tt("#e9f0ff")},uTjock:{value:.011},uSynlig:{value:1},uOga:{value:new Zt(.5/n,1.6/n,.3/n,.05/n)}},vertexShader:"uniform float uTjock; varying vec3 vO; void main() { vO = position; vec4 p = modelViewMatrix * vec4(position, 1.0); vec3 n = normalMatrix * normal; p.xyz += normalize(vec3(n.xy, 0.0) + vec3(1e-5, 0.0, 0.0)) * uTjock; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uFarg; uniform float uSynlig; uniform vec4 uOga; varying vec3 vO; void main() { if (uSynlig < 0.01 || (abs(vO.x) < uOga.x && abs(vO.y - uOga.y) < uOga.z && vO.z > uOga.w)) discard; gl_FragColor = vec4(uFarg * uSynlig, 1.0); }"})}function fv([n,t,e,i]){let s=new me({transparent:!0,depthWrite:!1,blending:ds,blendSrc:fs,blendDst:ai,uniforms:{uTid:Es,uSynlig:{value:1},uR:{value:i}},vertexShader:"varying vec2 vP; uniform float uR; void main() { vP = position.xy * 3.6; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); float s = length(modelMatrix[0].xyz); vec2 q = mat2(0.966, -0.259, 0.259, 0.966) * vP * uR * s; gl_Position = projectionMatrix * vec4(c.xy + q, c.z + 0.34 * s, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig;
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
      }`}),r=new ce(new ze(2,2),s);return r.position.set(n,t,e),r.renderOrder=4,r.frustumCulled=!1,r}var pv="varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",_u=`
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
  }`;function mv(n,t){let e=new Je,i=n.ogon.map(s=>{let r=new me({vertexShader:pv,fragmentShader:_u,transparent:!0,depthWrite:!1,blending:pn,uniforms:{uFarg:{value:new Tt(s.farg||t)},uBlink:{value:0},uEld:{value:0},uStyrka:{value:1},uTid:Es,uVisir:{value:s.slag==="visir"?1:0},uHalv:{value:new St(s.b,s.h)},uArg:{value:new St(s.arg||0,s.sida||1)}}}),a=new ce(new ze(s.b*5.2,s.h*5.2),r);return a.position.set(s.x,s.y,s.z),a.rotation.z=-(s.lut||0),a.userData=s,a.renderOrder=5,e.add(a),a});return{grupp:e,alla:i}}function gv([n,t,e,i]){let s=new me({transparent:!0,depthWrite:!1,side:Oe,blending:pn,uniforms:{uTid:Es,uSynlig:{value:1}},vertexShader:"varying vec2 vP; void main() { vP = position.xy * 2.1; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig;
      float h1(vec3 p) { p = fract(p * vec3(0.1031, 0.1130, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      float br(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main() {
        float r = length(vP); vec2 u = vP / max(r, 0.001);
        float n = br(vec3(u * 3.2, uTid * 0.10)) * 0.6 + br(vec3(u * 9.0, uTid * 0.16 + 5.0)) * 0.4, fin = br(vec3(u * 26.0, uTid * 0.22 + 9.0));
        float str = pow(n, 2.6) * (0.45 + 0.9 * fin) * smoothstep(0.55, 1.02, r) * exp(-max(r - 1.0, 0.0) * (2.2 + 3.0 * (1.0 - n)));       // Strålarna.
        float linje = exp(-pow((r - 1.0) / 0.0065, 2.0)) * 0.85 + exp(-abs(r - 1.0) / 0.045) * 0.20, inne = 0.30 * exp(-r * r * 1.8);
        float s = (str * 1.9 + linje * (0.6 + 0.8 * n) + inne) * smoothstep(2.05, 1.35, r);
        gl_FragColor = vec4(mix(vec3(1.0, 0.62, 0.24), vec3(1.0, 0.95, 0.82), clamp(s * 0.9, 0.0, 1.0)) * s * uSynlig, 1.0);
      }`}),r=new ce(new ze(2,2),s);return r.scale.setScalar(2.1*i),r.position.set(n,t,e-.02),r.renderOrder=3,r}async function nx(n,t={}){let e=(t.bas||"data/c/")+n+(t.liten?".s":""),i=ov(n,t);bs(e,1);let s=await i.catch(x=>{throw bs(e,-1),x}),r=!t.liten&&await lv(),{info:a}=s,o=t.glod||a.glod,l=new Je,c=hv(s,{glod:o,kant:a.kant??1,nara:!t.liten,...t});if(r||(c.uniforms_.uKorn.value=0),a.ny){let x=new _a(n,a,c,t);return x.nyckel=e,x.slapp=()=>bs(e,-1),x}let h={},u=[],d=[],m=a.hal?dv(a.skala):null;m&&u.push(m);for(let x of a.delar){let M=new Je;M.position.set(...x.led);let _=new ce(x.geometri,c);if(_.scale.setScalar(a.skala),_.position.set(-x.led[0],-x.led[1],-x.led[2]),_.castShadow=_.receiveShadow=!!t.skugga,_.layers.enable(1),M.add(_),m){let I=new ce(x.geometri,m);I.scale.copy(_.scale),I.position.copy(_.position),M.add(I)}M.userData={hem:M.position.clone(),del:x,nat:_},h[x.namn]=M}for(let x of a.delar){let M=x.under&&h[x.under];M?(h[x.namn].position.sub(new U(...a.delar.find(_=>_.namn===x.under).led)),h[x.namn].userData.hem.copy(h[x.namn].position),M.add(h[x.namn])):l.add(h[x.namn])}let g=mv(a,o),v=a.ansikte||"huvud",p=a.delar.find(x=>x.namn===v)?.led||[0,0,0];if(g.grupp.position.set(-p[0],-p[1],-p[2]),(h[v]||l).add(g.grupp),a.korona){let x=gv(a.korona);(h.kropp?(x.position.sub(new U(...a.delar.find(M=>M.namn==="kropp").led)),h.kropp):l).add(x),u.push(x.material),d.push(x)}if(a.ring){let x=au(Es);(h.kropp?(x.position.sub(new U(...a.delar.find(M=>M.namn==="kropp").led)),h.kropp):l).add(x),u.push(x.material),d.push(x)}if(a.avgrund){let x=fv(a.avgrund);(h.kropp?(x.position.sub(new U(...a.delar.find(M=>M.namn==="kropp").led)),h.kropp):l).add(x),u.push(x.material),d.push(x)}let f=new Yl(n,a,l,h,g.alla,c,t);return Object.assign(f,{nyckel:e,extra:u,skivor:d,linje:m}),f}var vv={huvud:[0,1.05,.1],brost:[0,.1,.35],brostV:[-.62,.05,.55],brostH:[.62,.05,.55],mage:[0,-.35,.3],hoft:[0,-.95,.05],armV:[-1.05,.1,0],armH:[1.05,.1,0],underV:[-.2,-.95,.1],underH:[.2,-.95,.1]};var ya=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),In=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},xv=n=>{let t=n%1.45;return .62+.8*Math.exp(-t*6)+(t>.24?.52*Math.exp(-(t-.24)*6):0)},vu=n=>{let t=Math.floor(n/3.1),e=Math.sin(t*12.9898)*43758.5453,i=n-3.1*t-.9*(e-Math.floor(e));return i<0?.42:.42+1.5*Math.exp(-i*1.7)+.75*Math.exp(-i*15)+(i>.12?.55*Math.exp(-(i-.12)*11):0)},_v=[new Ri({color:16711680,blending:en,depthTest:!1}),new Ri({color:65280,blending:pn,depthTest:!1})],Yl=class{constructor(t,e,i,s,r,a,o){Object.assign(this,{id:t,info:e,rot:i,led:s,ogon:r,mat:a,val:o}),this.t=Math.random()*10,this.blink=1+Math.random()*3,this.blinkar=0,this.gang=0,this.fart=0,this.titt=new St,this.tittMal=new St,this.eld=0,this.mer=1,this.lage="sta",this.lagesTid=0,this.hopp=0,this.tryck=0,this.tryckV=0,this.utat=Object.entries({...vv,...e.utat}).filter(([l])=>s[l]),this.svavar=Object.values(s).filter(l=>l.userData.del.slag==="svav"||l.userData.del.slag==="snurra"),this.takt=e.hjarta?xv:e.blixt?vu:null,this.slag=1,this.styrka(o.renhet??50,o.klass??0)}get u(){return this.mat.uniforms_}get matt(){return this.info.matt}gor(t,e){this.lage=t,this.lagesTid=0,e&&(this.auraSek=e)}styrka(t,e=0){let i=this.ren=Math.max(0,Math.min(1,t/100)),{led:s,info:r}=this;this.klass=e,this.storMal=.955+.075*i,this.ogonljus=.62+.62*i,this.u.uGlodStyrka.value=this.glodBas=(r.ljus??1)*(.45+1.15*i)*(1+.035*e),this.isar=(r.isar??1)*(.002+.02*i+.0055*e);let a=1+.17*(i-.45),o=1+.3*(i-.45);for(let l of["V","H"])s["arm"+l]?.userData.nat.parent.scale.setScalar(a),s["under"+l]&&s["under"+l].userData.nat.parent.scale.setScalar(o/a);for(let l in r.vaxt||{}){let c=Math.max(0,Math.min(1,(t-r.vaxt[l]+10)/34)),h=s[l];h&&(h.scale.setScalar(Math.max(.001,c*c*(3-2*c)*(.75+.35*i))),h.visible=c>.02)}}losa(t){this.u.uLos.value=t;let e=1-Math.min(1,t*1.6);for(let i of this.extra||[])i.uniforms.uSynlig.value=e;if(this.synlig_=e,this.lage!=="falla")for(let i of this.ogon)i.material.uniforms.uStyrka.value=e*this.ogonljus}maskera(t){let e=t<0?this.mat:_v[t];for(let i in this.led)this.led[i].userData.nat.material=e}studs(t=-3){this.tryckV+=t}steg(t){let{led:e}=this;this.t+=t,this.lagesTid+=t;let i=this.t,s=this.lagesTid;this.tryckV+=(-this.tryck*190-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let r=Math.max(-.35,Math.min(.35,this.tryck)),a=this.storMal;this.rot.scale.set(a*(1-r*.55),a*(1+r),a*(1-r*.55)),this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let o=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.titt.x=ya(this.titt.x,this.tittMal.x,6,t),this.titt.y=ya(this.titt.y,this.tittMal.y,6,t);for(let A of this.ogon){let L=A.material.uniforms;L.uBlink.value=o,L.uEld.value=this.eld,A.position.x=A.userData.x+this.titt.x*.035,A.position.y=A.userData.y+this.titt.y*.03}let l=Math.min(1,this.fart/1.6),c=1-l;this.gang+=t*(3.6+this.fart*3.1);let h=Math.sin(this.gang),u=Math.sin(i*1.12),d=e.kropp,m=e.huvud,g=u*.009*c+Math.abs(h)*.05*l,v=h*.055*l,p=Math.sin(i*.52)*.02*c-h*.03*l,f=Math.sin(i*.9+1)*.02*c-this.titt.y*.16,x=Math.sin(i*.41)*.06*c+this.titt.x*.34,M=Math.min(2.35,this.info.upp??1.2),_=Math.min(2.7,this.info.fram??1.4),I=[0,0,0],E=[0,0,0],C=0,T=.1*l;I=[h*.75*l+u*.03*c,0,-.03+u*.035*c],E=[-h*.75*l+u*.03*c,0,.03-u*.035*c];let S=0,y=0,P=0,N=1;if(this.lage==="jubla"){let A=In(0,.42,s),L=In(.42,.62,s),V=1-In(1.75,2.5,s),B=L*V,Z=A*(1-L);I=[I[0]-.1*B+.16*Z,0,I[2]-(.34*B-.1*Z)],E=[E[0]-.1*B+.16*Z,0,E[2]+(.34*B-.1*Z)],P=.075*Z-.03*B,T+=.1*Z-.07*B,f+=.16*Z-.1*B,S=Math.max(.35*Z,B),y=.03*B+.045*Math.exp(-Math.pow((s-.62)/.12,2)),v+=Math.sin(s*46)*.006*Z,s>2.5&&(this.lage="sta")}else if(this.lage==="aura"){let A=Gl,L=this.auraSek||3,V=In(0,A*.9,s)*(1-In(A,A+.09,s)),B=In(A,A+.2,s)*(1-In(A+L,A+L+1.1,s)),Z=Math.exp(-(((s-A-.13)/.12)**2)),G=Math.sin(i*1.5);I=[I[0]*(1-B)+.42*V-.24*B,0,I[2]+.2*V-(.66+.05*G)*B-.16*Z],E=[E[0]*(1-B)+.42*V-.24*B,0,E[2]-.2*V+(.66+.05*G)*B+.16*Z],P=.15*V,C=(.3+.03*G)*B+.1*Z,T=T*(1-B)+.24*V-.12*B,f+=.34*V-.26*B,S=Math.max(.35*V,B),y=-.4*this.isar*V+(.115+.045*this.ren+.007*this.klass)*B*(1+.1*G)+.085*Z,v=v*(1-B)+Math.sin(s*54)*.011*V;let Y=this.klass>8||this.takt===vu;N=1-.45*V+(Y?.18:.8)*B+(Y?.1:.5)*Z,s>A+L+1.15&&(this.lage="sta")}else if(this.lage==="vinka"){let A=In(0,.45,s)*(1-In(1.35,2,s));E=[E[0]-Math.min(1.35,_)*.85*A,0,E[2]+.1*A],v-=.025*A,f+=.13*Math.sin(In(.5,1.2,s)*Math.PI),S=.55*A,s>2&&(this.lage="sta")}else if(this.lage==="sla"){let A=s<.16?-(s/.16)*.7:Math.max(0,1-Math.abs(s-.26)/.34)*1.9;E=[-Math.min(A*1.35,_),0,.35],T+=A*.16,x-=A*.22,s>.62&&(this.lage="sta")}else if(this.lage==="skydda"){let A=Math.min(1,s*9)*Math.max(0,1-Math.max(0,s-.7)*4);I=[-Math.min(1.45,_)*A,0,-.35*A],E=[-Math.min(1.45,_)*A,0,.35*A],T-=.06*A,f+=.12*A,s>1&&(this.lage="sta")}else if(this.lage==="krossa"){let A=s<.3?s/.3:Math.max(0,1-(s-.3)*6),L=s<.3?0:Math.max(0,1-Math.abs(s-.42)/.3);I=[-_*A-.6*L,0,-.35*A],E=[-_*A-.6*L,0,.35*A],C=.34*Math.sin(Math.min(1,s/.42)*Math.PI),T+=L*.24-A*.12,s>.85&&(this.lage="sta")}else if(this.lage==="traff"){let A=Math.max(0,1-s/.45);T-=.32*A,f-=.25*A,p+=Math.sin(s*40)*.09*A,s>.5&&(this.lage="sta")}else if(this.lage==="falla"){let A=Math.min(1,s*1.7);T-=1.32*A*A,g-=.1*A;for(let L of this.ogon)L.material.uniforms.uStyrka.value=Math.max(.08,1-s*1.2)*this.ogonljus}d&&(d.position.copy(d.userData.hem),d.position.y+=g+C-P,d.rotation.set(T,0,v)),m&&m.rotation.set(f*.5,x*.3,p*.4),e.armV?.rotation.set(...I),e.armH?.rotation.set(...E),this.eld=ya(this.eld,Math.max(S,this.eldMal||0),10,t),this.puls=this.lage==="jubla"||this.lage==="aura"?S:ya(this.puls||0,0,4,t),(N!==1||this.mer!==1)&&(this.mer=N,this.u.uGlodStyrka.value=this.glodBas*N);for(let[A,[L,V,B]]of this.utat){let Z=e[A],G=Z.userData.hem,Y=this.isar+y,q=(.1+.16*this.ren)*Y*Math.sin(i*1.15+L*3+V*5)+.0015*Math.sin(i*1.5+V*2);Z.position.set(G.x+L*Y+L*q,G.y+V*Y+(A==="huvud"?1:.5)*q,G.z+B*Y+B*q)}d&&(d.position.y+=(this.isar+y)*.9),e.benV&&(e.benV.rotation.x=-h*.62*l,e.benH.rotation.x=h*.62*l,e.benV.position.y=e.benV.userData.hem.y+Math.max(0,-Math.cos(this.gang))*.05*l+C,e.benH.position.y=e.benH.userData.hem.y+Math.max(0,Math.cos(this.gang))*.05*l+C),this.takt&&(this.slag=1+(this.takt(i)-1)*(iv.lugnt()?.35:1),this.u.uGlodStyrka.value=this.glodBas*N*this.slag),this.svavar.forEach((A,L)=>{let V=A.userData.hem;if(this.info.snurr&&A.userData.del.namn==="ring"){A.position.set(V.x,V.y+Math.sin(i*.8)*.012,V.z),A.rotation.z=i*this.info.snurr;return}A.userData.del.slag==="snurra"?(A.rotation.y=i*.55,A.position.set(V.x,V.y+Math.sin(i*1.1)*.03,V.z)):(A.position.set(V.x*(1+y*1.6)+Math.sin(i*.6+L*2.1)*.012,V.y+Math.sin(i*.95+L*1.7)*.035+y*.8,V.z),A.rotation.set(Math.sin(i*.45+L)*.1,Math.sin(i*.35+L*2)*.24,Math.sin(i*.5+L*3)*.08))})}slut(){if(!this.borta){this.borta=!0,this.mat.dispose();for(let t of this.extra||[])t.dispose();for(let t of this.skivor||[])t.geometry.dispose();this.ogon.forEach(t=>{t.geometry.dispose(),t.material.dispose()}),this.rot.removeFromParent(),bs(this.nyckel,-1)}}};var Su=`float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
  float br(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float br3(vec3 x) { float i = floor(x.z), f = fract(x.z); f = f * f * (3.0 - 2.0 * f); return mix(br(x.xy + i * vec2(17.3, 41.7)), br(x.xy + (i + 1.0) * vec2(17.3, 41.7)), f); }`,jl="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",bu=`varying vec2 vUv; uniform sampler2D tB; uniform vec2 uSteg;
  void main() { vec4 s = texture2D(tB, vUv) * 0.1964; for (int i = 1; i < 5; i++) { float f = float(i), v = exp(-f * f / 8.0) * 0.1964; s += (texture2D(tB, vUv + uSteg * f) + texture2D(tB, vUv - uSteg * f)) * v; } gl_FragColor = s; }`,yv={9:1,10:3,11:2},Mv=`#define PROV 8
  varying vec2 vUv; uniform sampler2D tNara, tFjarr; uniform vec3 uFarg[10]; uniform vec4 uVar[2], uKraft[2], uSlag[2]; uniform float uAsp, uTid;
  ${Su}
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
      if (slag < 2.5) { float dop = smoothstep(-0.75, 0.75, -p.x + p.y * 0.25); farg = mix(vec3(1.0, 0.22, 0.07), vec3(0.34, 0.56, 1.0), dop * dop) * (0.75 + 0.55 * dop); }          // Det som rusar mot oss blir blått, det som rusar bort rött.
    }
    n = smoothstep(0.20, 0.80, n); if (slag < 1.5 || slag > 2.5) farg = tonen(b, w.z, p, n); float lang = k.y * (slag > 1.5 && slag < 2.5 ? 0.30 + 0.62 * n : (0.16 + 1.20 * n * n) * (slag > 1.5 ? 1.25 : 1.0)), s = 0.0, vikt = 0.0;
    for (int i = 0; i < PROV; i++) { float j = (float(i) + 0.5) / float(PROV), w = 1.0 - j * (slag > 1.5 && slag < 2.5 ? 0.97 : 0.78); vec4 b = texture2D(tNara, vUv - d * lang * j * v.z / vec2(uAsp, 1.0)); s += (kanal < 0.5 ? b.r : b.g) * w; vikt += w; }
    s /= vikt; vec4 bn = texture2D(tNara, vUv), bf = texture2D(tFjarr, vUv); float nara = kanal < 0.5 ? bn.r : bn.g, fj = kanal < 0.5 ? bf.r : bf.g;
    float flamma = smoothstep(0.02, 0.78, s) * (0.24 + 1.0 * n) * (0.34 + 1.12 * f), glod = nara * nara * 0.40 + fj * 0.36;
    float karna = smoothstep(0.45, 1.05, s * (0.42 + 0.80 * n) * (0.72 + 0.5 * f));                                              // Ljusast närmast stenen.
    return (farg * (flamma * k.z + glod * k.w) + mix(farg, vec3(1.0), 0.34) * karna * k.z * 0.62) * k.x;
  }
  void main() { vec3 c = en(uVar[0], uKraft[0], uSlag[0], 0, 0.0) + en(uVar[1], uKraft[1], uSlag[1], 5, 1.0); gl_FragColor = vec4(c, 1.0); }`,Eu="varying vec2 vUv; uniform sampler2D tB; uniform float uTid; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main() { vec3 c = texture2D(tB, vUv).rgb; c *= 0.96 + 0.08 * h(gl_FragCoord.xy + fract(uTid)); if (c.r + c.g + c.b < 0.0015) discard; gl_FragColor = vec4(c, 1.0); }",Sv=(n,t)=>(.05+.95*wa(n/100)**1.6)*(.34+.08*t),ax=(n,t)=>(.05+.95*wa(n/100)**1.6)*(.52+.058*t),ox=(n,t)=>{let e=Ta[n].aura;return{farger:(t?[t]:e.farg).map(i=>new Tt(i)),styrka:e.styrka,vind:e.vind}},ws=new U,Sa=new U,yu=class{constructor(t,e=220){this.motor=t,this.bredd=e;let i={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Be,magFilter:Be},s=o=>new sn(4,4,{...i,...o});this.form=s({}),this.tmp=s({}),this.nara=s({}),this.fjarr=s({}),this.ut=s({type:t.hdr?ci:nn});let r=(o,l,c)=>new me({vertexShader:jl,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,...c});this.mSudd=r(bu,{tB:{value:null},uSteg:{value:new St}});let a=()=>[new Zt,new Zt];this.u={tNara:{value:this.nara.texture},tFjarr:{value:this.fjarr.texture},uFarg:{value:Array.from({length:10},()=>new Tt)},uVar:{value:a()},uKraft:{value:a()},uSlag:{value:a()},uAsp:{value:1},uTid:{value:0}},this.mAura=r(Mv,this.u),this.nat=new ce(new ze(2,2),r(Eu,{tB:{value:this.ut.texture},uTid:this.u.uTid},{vertexShader:jl.replace("0.0, 1.0); }","1.0, 1.0); }"),depthTest:!0,transparent:!0,blending:pn})),this.nat.frustumCulled=!1,this.nat.renderOrder=-2,this.nat.visible=!1,this.tid=0}storlek(){let{b:t,h:e}=this.motor,i=this.bredd,s=Math.max(8,Math.round(i*e/Math.max(1,t)));if(!(this.W===i&&this.H===s)){this.W=i,this.H=s;for(let r of[this.form,this.tmp,this.nara,this.fjarr,this.ut])r.setSize(i,s);this.u.uAsp.value=i/s}}sudda(t,e,i){let s=this.mSudd.uniforms,r=this.motor;s.tB.value=t.texture,s.uSteg.value.set(i/this.W,0),r.pass(this.mSudd,this.tmp),s.tB.value=this.tmp.texture,s.uSteg.value.set(0,i/this.H),r.pass(this.mSudd,e)}gor(t,e,i){let s=e.filter(l=>l?.f&&l.kraft*(1-(l.los||0))>.004);if(this.nat.visible=!!s.length,!s.length||!this.motor.b)return;this.storlek(),this.tid=(this.tid+i)%600,this.u.uTid.value=this.tid;let{r}=this.motor,a=t.layers.mask;r.setRenderTarget(this.form),r.setClearColor(0,0),r.clear(!0,!1,!1),t.layers.set(1);for(let l=0;l<2;l++){let c=s[l];if(!c){this.u.uKraft.value[l].x=0;continue}c.f.maskrot?(c.f.maskmat.uniforms.uF.value.setRGB(l?0:1,l?1:0,0),r.render(c.f.maskrot,t)):(c.f.maskera(l),r.render(c.f.rot,t),c.f.maskera(-1));let h=c.f.mattL||c.f.matt,u=h.l||0,d=h.h-u,m=h.k??u+d*.5;ws.set(h.m||0,m,0),c.f.rot.localToWorld(ws),ws.project(t),Sa.set(h.m||0,m+d,0),c.f.rot.localToWorld(Sa),Sa.project(t);let g=c.puls||0,v=c.kraft*(1-(c.los||0));this.u.uVar.value[l].set(ws.x*.5+.5,ws.y*.5+.5,Math.abs(Sa.y-ws.y)*.5,yv[c.raritet]||0);let p=c.aura,f=p?.farger||[c.farg],x=p?.vind,M=x?Math.hypot(...x):1;for(let _=0;_<5;_++)this.u.uFarg.value[l*5+_].copy(f[Math.min(_,f.length-1)]).multiplyScalar(p?.styrka??1);this.u.uSlag.value[l].set(x?x[0]/M:0,x?x[1]/M:0,f.length,x?1:0),this.u.uKraft.value[l].set((x?v/Sv(92,c.raritet):v)*(1+g*(x?.6:1.4)),(.12+.46*v)*(1+g*.8),1+g*.3,.75+g)}t.layers.mask=a,r.setClearColor(0,1);let o=this.H/480;this.sudda(this.form,this.nara,1.5*o),this.sudda(this.nara,this.fjarr,5*o),this.sudda(this.fjarr,this.fjarr,8*o),this.motor.pass(this.mAura,this.ut)}slut(){for(let t of[this.form,this.tmp,this.nara,this.fjarr,this.ut])t.dispose();this.mSudd.dispose(),this.mAura.dispose(),this.nat.geometry.dispose(),this.nat.material.dispose(),this.nat.removeFromParent()}},bv=`#define PROV 9
  varying vec2 vUv; uniform sampler2D tNara, tFjarr; uniform float uAsp, uTid, uHojd, uStark; uniform vec2 uSkift;
  ${Su}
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
  }`,Mu=class{constructor(t,e=240){this.motor=t,this.bredd=e;let i={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Be,magFilter:Be},s=a=>new sn(4,4,{...i,...a});this.form=s({}),this.tmp=s({}),this.nara=s({}),this.fjarr=s({}),this.ut=s({type:t.hdr?ci:nn}),this.scen=new Jr,this.scen.matrixWorldAutoUpdate=!1;let r=(a,o,l)=>new me({vertexShader:jl,fragmentShader:a,uniforms:o,depthTest:!1,depthWrite:!1,...l});this.mSudd=r(bu,{tB:{value:null},uSteg:{value:new St}}),this.u={tNara:{value:this.nara.texture},tFjarr:{value:this.fjarr.texture},uAsp:{value:1},uTid:{value:0},uHojd:{value:.1},uStark:{value:0},uSkift:{value:new St}},this.mFolk=r(bv,this.u),this.tid=0,this.nat=Ev(new ce(new ze(2,2),r(Eu,{tB:{value:this.ut.texture},uTid:this.u.uTid},{blending:pn})))}gor(t,e,i,s=0,r=0,a=0){let o=0;for(let m of this.scen.children)m.visible&&o++;this.nat.visible=o>0;let l=this.motor,{r:c}=l;if(!o||!l.b)return;let h=this.bredd,u=Math.max(8,Math.round(h*l.h/Math.max(1,l.b)));if(this.W!==h||this.H!==u){this.W=h,this.H=u;for(let m of[this.form,this.tmp,this.nara,this.fjarr,this.ut])m.setSize(h,u);this.u.uAsp.value=h/u}this.tid=(this.tid+i)%600,this.u.uTid.value=this.tid,this.u.uHojd.value=e,this.u.uStark.value=Math.min(1,a),this.u.uSkift.value.set(s,r),c.setRenderTarget(this.form),c.setClearColor(0,0),c.clear(!0,!1,!1),c.render(this.scen,t),c.setClearColor(0,1);let d=e*u/60;this.sudda(this.form,this.nara,.9*d),this.sudda(this.nara,this.fjarr,2.2*d),this.sudda(this.fjarr,this.fjarr,3.6*d),c.setRenderTarget(this.ut),c.clear(!0,!1,!1),l.pass(this.mFolk,this.ut)}sudda(t,e,i){let s=this.mSudd.uniforms,r=this.motor;s.tB.value=t.texture,s.uSteg.value.set(i/this.W,0),r.pass(this.mSudd,this.tmp),s.tB.value=this.tmp.texture,s.uSteg.value.set(0,i/this.H),r.pass(this.mSudd,e)}slut(){for(let t of[this.form,this.tmp,this.nara,this.fjarr,this.ut])t.dispose();this.mSudd.dispose(),this.mFolk.dispose(),this.nat.geometry.dispose(),this.nat.material.dispose(),this.nat.removeFromParent()}};function Ev(n){let t=n.material;return t.depthTest=!1,t.transparent=!1,n.renderOrder=1,n.frustumCulled=!1,n}var wv=2.6,Ts=new Map;var ba=new Map;function Tv(n){let t=Ts.get(n);!t||ba.get(n)||(Ts.delete(n),t.then(e=>e.bild.dispose()).catch(()=>{}))}function Av(n,t){if(ba.set(n,Math.max(0,(ba.get(n)||0)+t)),t>0){let e=Ts.get(n);e&&(Ts.delete(n),Ts.set(n,e))}else{let e=[...Ts.keys()].filter(i=>!ba.get(i));for(;e.length>5;)Tv(e.shift())}}var Tu=`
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
  }`,Au=(n,t="")=>`
  varying vec2 vUv; varying vec3 vObj; uniform sampler2D tBild; uniform vec3 uLosFarg, uTon; uniform float uLos, uVit, uTid, uLjus, uSyns; ${t}
  float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float b2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec4 t = texture2D(tBild, vUv); if (t.a < 0.01) discard;
    vec3 f = ${n} * uTon * uLjus;
    if (uLos > 0.0) { float b = b2(vObj.xy * 9.0) * 0.6 + b2(vObj.xy * 26.0) * 0.4 + (vObj.y - 1.0) * 0.12, g = uLos * 1.3 - 0.15; if (b < g) discard; f += uLosFarg * (1.0 - smoothstep(0.0, 0.10, b - g)) * 4.0; }
    f = mix(f, vec3(1.4), uVit);
    gl_FragColor = vec4(f * t.a, t.a) * uSyns;
  }`,fx=Au(`pow(max(t.rgb / max(t.a, 0.001), 0.0), vec3(2.2)) * ${wv.toFixed(1)}`),Rv="vec3 ljusAv(vec3 e) { vec3 y = pow(clamp(e, 0.0, 0.990), vec3(2.2)), A = 2.51 - 2.43 * y, B = 0.03 - 0.59 * y; return (sqrt(B * B + 0.56 * A * y) - B) / (1.84 * A); }";var px=new ze(1,1),mx=n=>.9+.1*n,gx=n=>{let t=n.matt,e=t.l||0,i=Math.max((t.t??t.h)-(t.c??t.h/2),(t.c??t.h/2)-Math.min(e,0));return{l:e,x:0,m:0,g:0,c:t.h/2,t:t.h,p:[i,t.b,(t.t??t.h)-(t.g||0)],...t,halv:i}},wu=class{constructor(t,e,i,s,r,a){Object.assign(this,{id:t,info:e,rot:i,nat:s,ogon:r,u_:a}),this.t=Math.random()*9,this.blink=1+Math.random()*3,this.blinkar=0,this.eld=0,this.puls=0,this.storMal=1,this.ogonljus=1,this.tryck=0,this.tryckV=0,this.titt={x:0,y:0},this.tittMal={x:0,y:0},this.lage="sta",this.L=0,this.tva=!0}get matt(){let t=this.info;return t.matt||{h:t.y+t.h/2,b:Math.abs(t.x)+t.b/2}}gor(t){this.lage=t,this.L=0}studs(t=-3){this.tryckV+=t}styrka(t,e=0){let i=this.ren=Math.max(0,Math.min(1,t/100));this.klass=e,this.storMal=.955+.075*i,this.ogonljus=.62+.62*i,this.losa(this.u_.uLos.value)}losa(t){this.u_.uLos.value=t;let e=this.synlig_=1-Math.min(1,t*1.6);this.ogon.forEach(i=>i.material.uniforms.uStyrka.value=e*this.ogonljus)}maskera(t){if(t<0){this.nat.material=this.mat_;return}this.mat_=this.nat.material,this.masker||(this.masker=[0,1].map(e=>new me({vertexShader:Tu,fragmentShader:`varying vec2 vUv; varying vec3 vObj; uniform sampler2D tBild; void main() { if (texture2D(tBild, vUv).a < 0.5) discard; gl_FragColor = vec4(${e?"0.0, 1.0":"1.0, 0.0"}, 0.0, 1.0); }`,uniforms:this.u_,side:Oe,depthTest:!1,depthWrite:!1,transparent:!0,blending:e?pn:en}))),this.nat.material=this.masker[t]}steg(t){this.t+=t,this.L+=t,this.tryckV+=(-this.tryck*210-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let e=0,i=0,s=0,r=0,a=this.L;if(this.lage==="jubla"){let c=mi(0,.42,a),h=mi(.42,.6,a),u=1-mi(1.75,2.5,a),d=h*u,m=c*(1-h),g=Math.exp(-(((a-.62)/.12)**2));s=-.045*m+.03*d+.035*g,i=.02*m+.035*d+.03*g,e=Math.sin(a*46)*.004*m,r=Math.max(.35*m,d),a>2.5&&(this.lage="sta")}if(this.lage==="vinka"){let c=mi(0,.45,a)*(1-mi(1.35,2,a));e=.045*c,s=-.02*Math.sin(mi(.5,1.2,a)*Math.PI),r=.55*c,a>2&&(this.lage="sta")}let o=Math.max(-.3,Math.min(.3,this.tryck));this.u_.uTryck.value.set(1-o*.6+i,1+o+s),this.u_.uLuta.value=e,this.puls=this.lage==="jubla"?r:Cs(this.puls,0,4,t),this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let l=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.eld=Cs(this.eld,Math.max(r,this.eldMal||0),10,t),this.titt.x=Cs(this.titt.x,this.tittMal.x,6,t),this.titt.y=Cs(this.titt.y,this.tittMal.y,6,t);for(let c of this.ogon){let h=c.material.uniforms,u=c.userData;h.uBlink.value=l,h.uEld.value=this.eld,h.uMitt.value.set(u.x+this.titt.x*.035,u.y+this.titt.y*.03)}this.rot.scale.setScalar(this.storMal)}slut(){this.borta||(this.borta=!0,this.id&&Av(this.id,-1),this.nat.geometry.dispose(),this.nat.material.dispose(),this.masker?.forEach(t=>t.dispose()),this.ogon.forEach(t=>t.material.dispose()),this.rot.removeFromParent())}},vx=Tu,xx=Au("ljusAv(t.rgb) / max(t.a, 0.001)",Rv);export{Th as a,ri as b,Ue as c,Oe as d,en as e,pn as f,ds as g,bi as h,fs as i,ai as j,ii as k,zs as l,go as m,$e as n,Be as o,En as p,nn as q,ci as r,Al as s,dn as t,Ge as u,ps as v,Dl as w,cc as x,St as y,Ce as z,Zt as A,sn as B,xe as C,U as D,Tn as E,Hs as F,Rt as G,rn as H,Le as I,Tt as J,Ri as K,Se as L,Te as M,ce as N,me as O,Wr as P,Xe as Q,Vn as R,ze as S,Yr as T,jr as U,Je as V,th as W,Jr as X,hs as Y,Ys as Z,ll as _,$r as $,ih as aa,rh as ba,oh as ca,lh as da,ch as ea,hh as fa,uh as ga,dh as ha,fh as ia,Kr as ja,ph as ka,xh as la,_h as ma,yh as na,Mh as oa,Sh as pa,Eh as qa,Vg as ra,Bv as sa,zv as ta,au as ua,ha as va,Gl as wa,Es as xa,iv as ya,Ma as za,tx as Aa,ex as Ba,ov as Ca,cv as Da,hv as Ea,_u as Fa,nx as Ga,Rv as Ha,px as Ia,mx as Ja,gx as Ka,wu as La,vx as Ma,xx as Na,Su as Oa,Sv as Pa,ax as Qa,ox as Ra,yu as Sa,Mu as Ta,Ev as Ua};
