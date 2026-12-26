import{a as oh,b as lh,d as cs,g as hs,j as Oi,o as ch}from"./del.JZP4G57L.js";import{B as ah,E as Jn,a as Zn,c as ir,d as Ni,v as rh}from"./del.FH5JTZYO.js";var id=0,hh=1,sd=2;var Au=1,rd=2,ii=3,Ei=0,De=1,oe=2,nn=0,As=1,se=2,uh=3,fh=4,Ze=5,si=100,ad=101,od=102,ld=103,cd=104,hd=200,Oe=201,ud=202,fd=203,Zo=204,cn=205,dd=206,pd=207,md=208,gd=209,vd=210,xd=211,yd=212,_d=213,Md=214,Jo=0,Qo=1,qo=2,Is=3,tl=4,el=5,nl=6,il=7,Ru=0,bd=1,Sd=2,bi=0,Ed=1,wd=2,Td=3,Ad=4,Rd=5,Cd=6,Pd=7;var Cu=300,Ds=301,Us=302,sl=303,rl=304,Ha=306,pr=1e3,Ki=1001,mr=1002,ln=1003,Id=1004;var Gr=1005;var Se=1006,mo=1007;var On=1008;var $e=1009,Pu=1010,Iu=1011,gr=1012,dc=1013,$i=1014,Bn=1015,gn=1016,pc=1017,mc=1018,Ls=1020,Du=35902,Uu=1021,Lu=1022,wn=1023,ku=1024,Fu=1025,Rs=1026,ks=1027,Er=1028,gc=1029,Nu=1030,vc=1031;var xc=1033,ga=33776,va=33777,xa=33778,ya=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,vl=37812,xl=37813,yl=37814,_l=37815,Ml=37816,bl=37817,Sl=37818,El=37819,wl=37820,Tl=37821,_a=36492,Al=36494,Rl=36495,Ou=36283,Cl=36284,Pl=36285,Il=36286;var Ma=2300,Dl=2301,go=2302,dh=2400,ph=2401,mh=2402;var Dd=3200,Ud=3201;var Bu=0,yc=1,En="",en="srgb",zs="srgb-linear",Va="linear",re="srgb";var us=7680;var gh=519,Ld=512,kd=513,Fd=514,zu=515,Nd=516,Od=517,Bd=518,zd=519,Ul=35044,Re=35048;var ba="300 es",ri=2e3,Sa=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vo=Math.PI/180,Ll=180/Math.PI;function Si(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function Hd(n,t){return(n%t+t)%t}function xo(n,t,e){return(1-e)*n+e*t}function Nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],I=s[2],E=s[5],R=s[8];return r[0]=a*v+o*x+l*I,r[3]=a*m+o*_+l*E,r[6]=a*p+o*y+l*R,r[1]=c*v+h*x+u*I,r[4]=c*m+h*_+u*E,r[7]=c*p+h*y+u*R,r[2]=f*v+d*x+g*I,r[5]=f*m+d*_+g*E,r[8]=f*p+d*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yo=new zt;function Hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vd(){let n=Ea("canvas");return n.style.display="block",n}var vh={};function ur(n){n in vh||(vh[n]=!0,console.warn(n))}function Gd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Wd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(n.r=ai(n.r),n.g=ai(n.g),n.b=ai(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===En?Va:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xh=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],_h=[.3127,.329],Mh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[zs]:{primaries:xh,whitePoint:_h,transfer:Va,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:xh,whitePoint:_h,transfer:re,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var fs,kl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Ea("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ai(e[i]/255)*255):e[i]=ai(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,wa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_o(s[a].image)):r.push(_o(s[a]))}else r=_o(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yd=0,Ne=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ki,s=Ki,r=Se,a=On,o=wn,l=$e,c=n.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Si(),this.name="",this.source=new wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Cu;Ne.DEFAULT_ANISOTROPY=1;var It=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,I=(p+1)/2,E=(h+f)/4,R=(u+v)/4,T=(g+m)/4;return _>y&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=R/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=T/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=T/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new It(0,0,t,e),this.scissorTest=!1,this.viewport=new It(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ne(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ta=class extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let I=Math.sqrt(_),E=Math.atan2(I,p*x);m=Math.sin(m*E)/I,o=Math.sin(o*E)/I}let y=o*x;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mo=new D,Sh=new Ee,oi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Xr.subVectors(this.max,sr),ds.subVectors(t.a,sr),ps.subVectors(t.b,sr),ms.subVectors(t.c,sr),gi.subVectors(ps,ds),vi.subVectors(ms,ps),Bi.subVectors(ds,ms);let e=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Bi.z,Bi.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Bi.z,0,-Bi.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Bi.y,Bi.x,0];return!bo(e,ds,ps,ms,Xr)||(e=[1,0,0,0,1,0,0,0,1],!bo(e,ds,ps,ms,Xr))?!1:(jr.crossVectors(gi,vi),e=[jr.x,jr.y,jr.z],bo(e,ds,ps,ms,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,Wr=new oi,ds=new D,ps=new D,ms=new D,gi=new D,vi=new D,Bi=new D,sr=new D,Xr=new D,jr=new D,zi=new D;function bo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zi.fromArray(n,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kd=new oi,rr=new D,So=new D,zn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(So.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(So)),this.expandByPoint(rr.copy(t.center).sub(So))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new D,Eo=new D,Yr=new D,xi=new D,wo=new D,Kr=new D,To=new D,vr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Eo.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Eo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),o=xi.dot(this.direction),l=-xi.dot(Yr),c=xi.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eo).addScaledVector(Yr,f),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){wo.subVectors(e,t),Kr.subVectors(i,t),To.crossVectors(wo,Kr);let a=this.direction.dot(To),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);let l=o*this.direction.dot(Kr.crossVectors(xi,Kr));if(l<0)return null;let c=o*this.direction.dot(wo.cross(xi));if(c<0||l+c>a)return null;let h=-o*xi.dot(To);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Zd)}lookAt(t,e,i){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),yi.crossVectors(i,rn),yi.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),yi.crossVectors(i,rn)),yi.normalize(),$r.crossVectors(rn,yi),s[0]=yi.x,s[4]=$r.x,s[8]=rn.x,s[1]=yi.y,s[5]=$r.y,s[9]=rn.y,s[2]=yi.z,s[6]=$r.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],x=i[3],_=i[7],y=i[11],I=i[15],E=s[0],R=s[4],T=s[8],b=s[12],M=s[1],P=s[5],k=s[9],A=s[13],L=s[2],H=s[6],B=s[10],K=s[14],G=s[3],j=s[7],q=s[11],et=s[15];return r[0]=a*E+o*M+l*L+c*G,r[4]=a*R+o*P+l*H+c*j,r[8]=a*T+o*k+l*B+c*q,r[12]=a*b+o*A+l*K+c*et,r[1]=h*E+u*M+f*L+d*G,r[5]=h*R+u*P+f*H+d*j,r[9]=h*T+u*k+f*B+d*q,r[13]=h*b+u*A+f*K+d*et,r[2]=g*E+v*M+m*L+p*G,r[6]=g*R+v*P+m*H+p*j,r[10]=g*T+v*k+m*B+p*q,r[14]=g*b+v*A+m*K+p*et,r[3]=x*E+_*M+y*L+I*G,r[7]=x*R+_*P+y*H+I*j,r[11]=x*T+_*k+y*B+I*q,r[15]=x*b+_*A+y*K+I*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,_=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,I=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,E=e*x+i*_+s*y+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=x*R,t[1]=(v*f*r-u*m*r-v*s*d+i*m*d+u*s*p-i*f*p)*R,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*R,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*R,t[4]=_*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*R,t[8]=y*R,t[9]=(g*u*r-h*v*r-g*i*d+e*v*d+h*i*p-e*u*p)*R,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*R,t[12]=I*R,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*m+e*u*m)*R,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=l*c,_=l*h,y=l*u,I=i.x,E=i.y,R=i.z;return s[0]=(1-(v+p))*I,s[1]=(d+y)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+_)*R,s[9]=(m-x)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),a=gs.set(s[4],s[5],s[6]).length(),o=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ri){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(o===ri)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sa)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ri){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,d=(i+s)*h,g,v;if(o===ri)g=(a+r)*u,v=-2*u;else if(o===Sa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new D,Mn=new Tt,$d=new D(0,0,0),Zd=new D(1,1,1),yi=new D,$r=new D,rn=new D,Eh=new Tt,wh=new Ee,mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,Th=new D,vs=new Ee,ti=new Tt,Zr=new D,ar=new D,Qd=new D,qd=new Ee,Ah=new D(1,0,0),Rh=new D(0,1,0),Ch=new D(0,0,1),Ph={type:"added"},t0={type:"removed"},xs={type:"childadded",child:null},Ao={type:"childremoved",child:null},Ue=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new mn,i=new Ee,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new zt}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zr.copy(t):Zr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ar,Zr,this.up):ti.lookAt(Zr,ar,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ti),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new D(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new D,ei=new D,Ro=new D,ni=new D,ys=new D,_s=new D,Ih=new D,Co=new D,Po=new D,Io=new D,Do=new It,Uo=new It,Lo=new It,ji=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bn.subVectors(s,e),ei.subVectors(i,e),Ro.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(ei),l=bn.dot(Ro),c=ei.dot(ei),h=ei.dot(Ro),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Do.setScalar(0),Uo.setScalar(0),Lo.setScalar(0),Do.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,i),Lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Do,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,i,s){return bn.subVectors(i,e),ei.subVectors(t,e),bn.cross(ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),bn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),_s.subVectors(r,i),Co.subVectors(t,i);let l=ys.dot(Co),c=_s.dot(Co);if(l<=0&&c<=0)return e.copy(i);Po.subVectors(t,s);let h=ys.dot(Po),u=_s.dot(Po);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(ys,a);Io.subVectors(t,r);let d=ys.dot(Io),g=_s.dot(Io);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(_s,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ih.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ih,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(ys,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function ko(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Jt.workingColorSpace){if(t=Hd(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ko(a,r,t+1/3),this.g=ko(a,r,t),this.b=ko(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Jt.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ge(Ve.r*255,0,255))*65536+Math.round(Ge(Ve.g*255,0,255))*256+Math.round(Ge(Ve.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=en){Jt.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Jr);let i=xo(_i.h,Jr.h,e),s=xo(_i.s,Jr.s,e),r=xo(_i.l,Jr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new lt;lt.NAMES=Vu;var e0=0,Ti=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Si(),this.name="",this.blending=As,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=cn,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zo&&(i.blendSrc=this.blendSrc),this.blendDst!==cn&&(i.blendDst=this.blendDst),this.blendEquation!==si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zi=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new D,Qr=new Mt,Lt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ul,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}};var Aa=class extends Lt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ra=class extends Lt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends Lt{constructor(t,e,i){super(new Float32Array(t),e,i)}},n0=0,pn=new Tt,Fo=new Ue,Ms=new D,an=new oi,or=new oi,Ie=new D,qt=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Ra:Aa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(an.min,or.min),an.expandByPoint(Ie),Ie.addVectors(an.max,or.max),an.expandByPoint(Ie)):(an.expandByPoint(or.min),an.expandByPoint(or.max))}an.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),Ie.add(Ms)),s=Math.max(s,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new D,l[T]=new D;let c=new D,h=new D,u=new D,f=new Mt,d=new Mt,g=new Mt,v=new D,m=new D;function p(T,b,M){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[T].add(v),o[b].add(v),o[M].add(v),l[T].add(m),l[b].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,b=x.length;T<b;++T){let M=x[T],P=M.start,k=M.count;for(let A=P,L=P+k;A<L;A+=3)p(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new D,y=new D,I=new D,E=new D;function R(T){I.fromBufferAttribute(s,T),E.copy(I);let b=o[T];_.copy(b),_.sub(I.multiplyScalar(I.dot(b))).normalize(),y.crossVectors(E,b);let P=y.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,P)}for(let T=0,b=x.length;T<b;++T){let M=x[T],P=M.start,k=M.count;for(let A=P,L=P+k;A<L;A+=3)R(t.getX(A+0)),R(t.getX(A+1)),R(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dh=new Tt,Hi=new vr,qr=new zn,Uh=new D,ta=new D,ea=new D,na=new D,No=new D,ia=new D,Lh=new D,sa=new D,St=class extends Ue{constructor(t=new qt,e=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(No.fromBufferAttribute(u,t),a?ia.addScaledVector(No,h):ia.addScaledVector(No.sub(e),h))}e.add(ia)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(qr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(qr,Uh)===null||Hi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,I=_;y<I;y+=3){let E=o.getX(y),R=o.getX(y+1),T=o.getX(y+2);s=ra(this,p,t,i,c,h,u,E,R,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=ra(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,I=_;y<I;y+=3){let E=y,R=y+1,T=y+2;s=ra(this,p,t,i,c,h,u,E,R,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=ra(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function i0(n,t,e,i,s,r,a,o){let l;if(t.side===De?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ei,o),l===null)return null;sa.copy(o),sa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:n}}function ra(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ta),n.getVertexPosition(l,ea),n.getVertexPosition(c,na);let h=i0(n,t,e,i,ta,ea,na,Lh);if(h){let u=new D;ji.getBarycoord(Lh,ta,ea,na,u),s&&(h.uv=ji.getInterpolatedAttribute(s,o,l,c,u,new Mt)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,l,c,u,new Mt)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};ji.getNormal(ta,ea,na,f.normal),h.face=f,h.barycoord=u}return h}var yr=class n extends qt{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(v,m,p,x,_,y,I,E,R,T,b){let M=y/R,P=I/T,k=y/2,A=I/2,L=E/2,H=R+1,B=T+1,K=0,G=0,j=new D;for(let q=0;q<B;q++){let et=q*P-A;for(let mt=0;mt<H;mt++){let Xt=mt*M-k;j[v]=Xt*x,j[m]=et*_,j[p]=L,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(mt/R),u.push(1-q/T),K+=1}}for(let q=0;q<T;q++)for(let et=0;et<R;et++){let mt=f+et+H*q,Xt=f+et+H*(q+1),$=f+(et+1)+H*(q+1),nt=f+(et+1)+H*q;l.push(mt,Xt,nt),l.push(Xt,$,nt),G+=6}o.addGroup(d,G,b),d+=G,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=Fs(n[e]);for(let s in i)t[s]=i[s]}return t}function s0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var r0={clone:Fs,merge:Ke},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=s0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ns=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new D,kh=new Mt,Fh=new Mt,We=class extends Ns{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Fh),e.subVectors(Fh,kh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,Ss=1,Ol=class extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(bs,Ss,t,e);s.layers=this.layers,this.add(s);let r=new We(bs,Ss,t,e);r.layers=this.layers,this.add(r);let a=new We(bs,Ss,t,e);a.layers=this.layers,this.add(a);let o=new We(bs,Ss,t,e);o.layers=this.layers,this.add(o);let l=new We(bs,Ss,t,e);l.layers=this.layers,this.add(l);let c=new We(bs,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ca=class extends Ne{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ca(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Se}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yr(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:De,blending:nn});r.uniforms.tEquirect.value=e;let a=new St(s,r),o=e.minFilter;return e.minFilter===On&&(e.minFilter=Se),new Ol(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Oo=new D,l0=new D,c0=new zt,Sn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oo.subVectors(i,e).cross(l0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Oo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||c0.getNormalMatrix(t),s=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new zn,aa=new D,_r=class{constructor(t=new Sn,e=new Sn,i=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,m-d,y-p).normalize(),i[1].setComponents(l+r,f+c,m+d,y+p).normalize(),i[2].setComponents(l+a,f+h,m+g,y+x).normalize(),i[3].setComponents(l-a,f-h,m-g,y-x).normalize(),i[4].setComponents(l-o,f-u,m-v,y-_).normalize(),e===ri)i[5].setComponents(l+o,f+u,m+v,y+_).normalize();else if(e===Sa)i[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function h0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xe=class n extends qt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,y=x+c*(p+1),I=x+1+c*(p+1),E=x+1+c*p;d.push(_,y,E),d.push(y,I,E)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:u0,alphahash_pars_fragment:f0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:v0,aomap_pars_fragment:x0,batching_pars_vertex:y0,batching_vertex:_0,begin_vertex:M0,beginnormal_vertex:b0,bsdfs:S0,iridescence_fragment:E0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:C0,color_fragment:P0,color_pars_fragment:I0,color_pars_vertex:D0,color_vertex:U0,common:L0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:F0,displacementmap_pars_vertex:N0,displacementmap_vertex:O0,emissivemap_fragment:B0,emissivemap_pars_fragment:z0,colorspace_fragment:H0,colorspace_pars_fragment:V0,envmap_fragment:G0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:ip,envmap_vertex:Y0,fog_vertex:K0,fog_pars_vertex:$0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:q0,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:fp,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:xp,map_particle_fragment:yp,map_particle_pars_fragment:_p,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:bp,morphinstance_vertex:Sp,morphcolor_vertex:Ep,morphnormal_vertex:wp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Pp,normal_pars_vertex:Ip,normal_vertex:Dp,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Np,opaque_fragment:Op,packing:Bp,premultiplied_alpha_fragment:zp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Kp,shadowmask_pars_fragment:$p,skinbase_vertex:Zp,skinning_pars_vertex:Jp,skinning_vertex:Qp,skinnormal_vertex:qp,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:fm,backgroundCube_frag:dm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:xm,distanceRGBA_frag:ym,equirect_vert:_m,equirect_frag:Mm,linedashed_vert:bm,linedashed_frag:Sm,meshbasic_vert:Em,meshbasic_frag:wm,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Dm,meshphong_frag:Um,meshphysical_vert:Lm,meshphysical_frag:km,meshtoon_vert:Fm,meshtoon_frag:Nm,points_vert:Om,points_frag:Bm,shadow_vert:zm,shadow_frag:Hm,sprite_vert:Vm,sprite_frag:Gm},at={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ke([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ke([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new lt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ke([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ke([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ke([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new lt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ke([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ke([at.points,at.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ke([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ke([at.common,at.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ke([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ke([at.sprite,at.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ke([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ke([at.lights,at.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Fn.physical={uniforms:Ke([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var oa={r:0,b:0,g:0},Gi=new mn,Wm=new Tt;function Xm(n,t,e,i,s,r,a){let o=new lt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=g(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Ha)?(h===void 0&&(h=new St(new yr(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Fs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(_.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Gi)),h.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new St(new xe(2,2),new bt({name:"BackgroundMaterial",uniforms:Fs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(oa,Gu(n)),i.buffers.color.setClear(oa.r,oa.g,oa.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function jm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(M,P,k,A,L){let H=!1,B=u(A,k,P);r!==B&&(r=B,c(r.object)),H=d(M,A,k,L),H&&g(M,A,k,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(M,P,k,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,k){let A=k.wireframe===!0,L=i[M.id];L===void 0&&(L={},i[M.id]=L);let H=L[P.id];H===void 0&&(H={},L[P.id]=H);let B=H[A];return B===void 0&&(B=f(l()),H[A]=B),B}function f(M){let P=[],k=[],A=[];for(let L=0;L<e;L++)P[L]=0,k[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:A,object:M,attributes:{},index:null}}function d(M,P,k,A){let L=r.attributes,H=P.attributes,B=0,K=k.getAttributes();for(let G in K)if(K[G].location>=0){let q=L[G],et=H[G];if(et===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),q===void 0||q.attribute!==et||et&&q.data!==et.data)return!0;B++}return r.attributesNum!==B||r.index!==A}function g(M,P,k,A){let L={},H=P.attributes,B=0,K=k.getAttributes();for(let G in K)if(K[G].location>=0){let q=H[G];q===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let et={};et.attribute=q,q&&q.data&&(et.data=q.data),L[G]=et,B++}r.attributes=L,r.attributesNum=B,r.index=A}function v(){let M=r.newAttributes;for(let P=0,k=M.length;P<k;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let k=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;k[M]=1,A[M]===0&&(n.enableVertexAttribArray(M),A[M]=1),L[M]!==P&&(n.vertexAttribDivisor(M,P),L[M]=P)}function x(){let M=r.newAttributes,P=r.enabledAttributes;for(let k=0,A=P.length;k<A;k++)P[k]!==M[k]&&(n.disableVertexAttribArray(k),P[k]=0)}function _(M,P,k,A,L,H,B){B===!0?n.vertexAttribIPointer(M,P,k,L,H):n.vertexAttribPointer(M,P,k,A,L,H)}function y(M,P,k,A){v();let L=A.attributes,H=k.getAttributes(),B=P.defaultAttributeValues;for(let K in H){let G=H[K];if(G.location>=0){let j=L[K];if(j===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let q=j.normalized,et=j.itemSize,mt=t.get(j);if(mt===void 0)continue;let Xt=mt.buffer,$=mt.type,nt=mt.bytesPerElement,dt=$===n.INT||$===n.UNSIGNED_INT||j.gpuType===dc;if(j.isInterleavedBufferAttribute){let rt=j.data,At=rt.stride,Ft=j.offset;if(rt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<G.locationSize;Wt++)p(G.location+Wt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Wt=0;Wt<G.locationSize;Wt++)m(G.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Wt=0;Wt<G.locationSize;Wt++)_(G.location+Wt,et/G.locationSize,$,q,At*nt,(Ft+et/G.locationSize*Wt)*nt,dt)}else{if(j.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,j.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let rt=0;rt<G.locationSize;rt++)_(G.location+rt,et/G.locationSize,$,q,et*nt,et/G.locationSize*rt*nt,dt)}}else if(B!==void 0){let q=B[K];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(G.location,q);break;case 3:n.vertexAttrib3fv(G.location,q);break;case 4:n.vertexAttrib4fv(G.location,q);break;default:n.vertexAttrib1fv(G.location,q)}}}}x()}function I(){T();for(let M in i){let P=i[M];for(let k in P){let A=P[k];for(let L in A)h(A[L].object),delete A[L];delete P[k]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let k in P){let A=P[k];for(let L in A)h(A[L].object),delete A[L];delete P[k]}delete i[M.id]}function R(M){for(let P in i){let k=i[P];if(k[M.id]===void 0)continue;let A=k[M.id];for(let L in A)h(A[L].object),delete A[L];delete k[M.id]}}function T(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Ym(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Km(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==wn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let T=R===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==$e&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Bn&&!T)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:I,maxSamples:E}}function $m(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Sn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,_=x*4,y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let I=0;I!==_;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Zm(n){let t=new WeakMap;function e(a,o){return o===sl?a.mapping=Ds:o===rl&&(a.mapping=Us),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===sl||o===rl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bl(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Pa=class extends Ns{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,Nh=[.125,.215,.35,.446,.526,.582],Yi=20,Bo=new Pa,Oh=new lt,zo=null,Ho=0,Vo=0,Go=!1,Xi=(1+Math.sqrt(5))/2,Es=1/Xi,Bh=[new D(-Xi,Es,0),new D(Xi,Es,0),new D(-Es,0,Xi),new D(Es,0,Xi),new D(0,Xi,-Es),new D(0,Xi,Es),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ia=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zo,Ho,Vo),this._renderer.xr.enabled=Go,t.scissorTest=!1,la(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Se,minFilter:Se,generateMipmaps:!1,type:gn,format:wn,colorSpace:zs,depthBuffer:!1},s=zh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=Qm(r,t,e)}return s}_compileMaterial(t){let e=new St(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,i,s){let o=new We(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Oh),h.toneMapping=bi,h.autoClear=!1;let d=new Zi({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new St(new yr,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Oh),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;la(s,x*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;la(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Bo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bh[(s-r-1)%Bh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],x=0;for(let R=0;R<Yi;++R){let T=R/v,b=Math.exp(-T*T/2);p.push(b),R===0?x+=b:R<m&&(x+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let y=this._sizeLods[s],I=3*y*(s>_-Ts?s-_+Ts:0),E=4*(this._cubeSize-y);la(e,I,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Bo)}};function Jm(n){let t=[],e=[],i=[],s=n,r=n-Ts+1+Nh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ts?l=Nh[a-n+Ts-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,T=E>2?0:-1,b=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];x.set(b,v*g*E),_.set(f,m*g*E);let M=[E,E,E,E,E,E];y.set(M,p*g*E)}let I=new qt;I.setAttribute("position",new Lt(x,v)),I.setAttribute("uv",new Lt(_,m)),I.setAttribute("faceIndex",new Lt(y,p)),t.push(I),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zh(n,t,e){let i=new Xe(n,t,e);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function la(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qm(n,t,e){let i=new Float32Array(Yi),s=new D(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Hh(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Vh(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function qm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===sl||l===rl,h=l===Ds||l===Us;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ia(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ia(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function tg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ur("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function eg(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){let I=x[_+0],E=x[_+1],R=x[_+2];f.push(I,E,E,R,R,I)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let I=_+0,E=_+1,R=_+2;f.push(I,E,E,R,R,I)}}else return;let m=new(Hu(f)?Ra:Aa)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ng(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ig(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function sg(n,t,e){let i=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let b=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*I*4*u),R=new Ta(E,y,I,u);R.type=Bn,R.needsUpdate=!0;let T=_*4;for(let M=0;M<u;M++){let P=m[M],k=p[M],A=x[M],L=y*I*4*M;for(let H=0;H<P.count;H++){let B=H*T;d===!0&&(s.fromBufferAttribute(P,H),E[L+B+0]=s.x,E[L+B+1]=s.y,E[L+B+2]=s.z,E[L+B+3]=0),g===!0&&(s.fromBufferAttribute(k,H),E[L+B+4]=s.x,E[L+B+5]=s.y,E[L+B+6]=s.z,E[L+B+7]=0),v===!0&&(s.fromBufferAttribute(A,H),E[L+B+8]=s.x,E[L+B+9]=s.y,E[L+B+10]=s.z,E[L+B+11]=A.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Mt(y,I)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function rg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Da=class extends Ne{constructor(t,e,i,s,r,a,o,l,c,h=Rs){if(h!==Rs&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Rs&&(i=$i),i===void 0&&h===ks&&(i=Ls),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xu=new Ne,Gh=new Da(1,1),ju=new Ta,Yu=new Nl,Ku=new Ca,Wh=[],Xh=[],jh=new Float32Array(16),Yh=new Float32Array(9),Kh=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ga(n,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ag(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function hg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,i))return;Kh.set(i),n.uniformMatrix2fv(this.addr,!1,Kh),Pe(e,i)}}function ug(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,i))return;Yh.set(i),n.uniformMatrix3fv(this.addr,!1,Yh),Pe(e,i)}}function fg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,i))return;jh.set(i),n.uniformMatrix4fv(this.addr,!1,jh),Pe(e,i)}}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function vg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function Mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gh.compareFunction=zu,r=Gh):r=Xu,e.setTexture2D(t||r,s)}function bg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yu,s)}function Sg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ku,s)}function Eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ju,s)}function wg(n){switch(n){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return xg;case 36295:return yg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Tg(n,t){n.uniform1fv(this.addr,t)}function Ag(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function Rg(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function Cg(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function Pg(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ig(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dg(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ug(n,t){n.uniform1iv(this.addr,t)}function Lg(n,t){n.uniform2iv(this.addr,t)}function kg(n,t){n.uniform3iv(this.addr,t)}function Fg(n,t){n.uniform4iv(this.addr,t)}function Ng(n,t){n.uniform1uiv(this.addr,t)}function Og(n,t){n.uniform2uiv(this.addr,t)}function Bg(n,t){n.uniform3uiv(this.addr,t)}function zg(n,t){n.uniform4uiv(this.addr,t)}function Hg(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xu,r[a])}function Vg(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function Gg(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ku,r[a])}function Wg(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ju,r[a])}function Xg(n){switch(n){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Lg;case 35668:case 35672:return kg;case 35669:case 35673:return Fg;case 5125:return Ng;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}var zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}},Hl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function $h(n,t){n.seq.push(t),n.map[t.id]=t}function jg(n,t,e){let i=n.name,s=i.length;for(Wo.lastIndex=0;;){let r=Wo.exec(i),a=Wo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$h(e,c===void 0?new zl(o,n,t):new Hl(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Vl(o),$h(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);jg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Zh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yg=37297,Kg=0;function $g(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Jh=new zt;function Zg(n){Jt._getMatrix(Jh,Jt.workingColorSpace,n);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case Va:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$g(n.getShaderSource(t),a)}else return s}function Jg(n,t){let e=Zg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qg(n,t){let e;switch(t){case Ed:e="Linear";break;case wd:e="Reinhard";break;case Td:e="Cineon";break;case Ad:e="ACESFilmic";break;case Cd:e="AgX";break;case Pd:e="Neutral";break;case Rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ca=new D;function qg(){Jt.getLuminanceCoefficients(ca);let n=ca.x.toFixed(4),t=ca.y.toFixed(4),e=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function ev(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function nv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fr(n){return n!==""}function qh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(n){return n.replace(iv,rv)}var sv=new Map;function rv(n,t){let e=Vt[t];if(e===void 0){let i=sv.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(n){return n.replace(av,ov)}function ov(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function lv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function cv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function uv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case Sd:t="ENVMAP_BLENDING_ADD";break}return t}function fv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function dv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lv(e),c=cv(e),h=hv(e),u=uv(e),f=fv(e),d=tv(e),g=ev(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(m=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==bi?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Jg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),a=Gl(a),a=qh(a,e),a=tu(a,e),o=Gl(o),o=qh(o,e),o=tu(o,e),a=eu(a),o=eu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,y=x+p+o,I=Zh(s,s.VERTEX_SHADER,_),E=Zh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,I),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(P){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),A=s.getShaderInfoLog(I).trim(),L=s.getShaderInfoLog(E).trim(),H=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,E);else{let K=Qh(s,I,"vertex"),G=Qh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+K+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(A===""||L==="")&&(B=!1);B&&(P.diagnostics={runnable:H,programLog:k,vertexShader:{log:A,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(I),s.deleteShader(E),T=new Ps(s,v),b=nv(s,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Yg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=E,this}var pv=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xl(t),e.set(t,i)),i}},Xl=class{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}};function mv(n,t,e,i,s,r,a){let o=new xr,l=new Wl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,k,A){let L=k.fog,H=A.geometry,B=b.isMeshStandardMaterial?k.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),G=K&&K.mapping===Ha?K.image.height:null,j=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=q!==void 0?q.length:0,mt=0;H.morphAttributes.position!==void 0&&(mt=1),H.morphAttributes.normal!==void 0&&(mt=2),H.morphAttributes.color!==void 0&&(mt=3);let Xt,$,nt,dt;if(j){let ie=Fn[j];Xt=ie.vertexShader,$=ie.fragmentShader}else Xt=b.vertexShader,$=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),dt=l.getFragmentShaderID(b);let rt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Ft=A.isInstancedMesh===!0,Wt=A.isBatchedMesh===!0,_e=!!b.map,$t=!!b.matcap,Te=!!K,z=!!b.aoMap,fn=!!b.lightMap,jt=!!b.bumpMap,Yt=!!b.normalMap,Ct=!!b.displacementMap,fe=!!b.emissiveMap,Rt=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,V=b.clearcoat>0,J=b.dispersion>0,tt=b.iridescence>0,Z=b.sheen>0,Et=b.transmission>0,ct=S&&!!b.anisotropyMap,pt=V&&!!b.clearcoatMap,Zt=V&&!!b.clearcoatNormalMap,it=V&&!!b.clearcoatRoughnessMap,gt=tt&&!!b.iridescenceMap,Pt=tt&&!!b.iridescenceThicknessMap,Dt=Z&&!!b.sheenColorMap,vt=Z&&!!b.sheenRoughnessMap,Kt=!!b.specularMap,Ht=!!b.specularColorMap,ce=!!b.specularIntensityMap,F=Et&&!!b.transmissionMap,ot=Et&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,ft=b.alphaTest>0,ht=!!b.alphaHash,Ot=!!b.extensions,be=bi;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(be=n.toneMapping);let ze={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:Xt,fragmentShader:$,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:dt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&A._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&A.instanceColor!==null,instancingMorph:Ft&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:zs,alphaToCoverage:!!b.alphaToCoverage,map:_e,matcap:$t,envMap:Te,envMapMode:Te&&K.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:fn,bumpMap:jt,normalMap:Yt,displacementMap:f&&Ct,emissiveMap:fe,normalMapObjectSpace:Yt&&b.normalMapType===yc,normalMapTangentSpace:Yt&&b.normalMapType===Bu,metalnessMap:Rt,roughnessMap:C,anisotropy:S,anisotropyMap:ct,clearcoat:V,clearcoatMap:pt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:gt,iridescenceThicknessMap:Pt,sheen:Z,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:Kt,specularColorMap:Ht,specularIntensityMap:ce,transmission:Et,transmissionMap:F,thicknessMap:ot,gradientMap:Y,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:ft,alphaHash:ht,combine:b.combine,mapUv:_e&&v(b.map.channel),aoMapUv:z&&v(b.aoMap.channel),lightMapUv:fn&&v(b.lightMap.channel),bumpMapUv:jt&&v(b.bumpMap.channel),normalMapUv:Yt&&v(b.normalMap.channel),displacementMapUv:Ct&&v(b.displacementMap.channel),emissiveMapUv:fe&&v(b.emissiveMap.channel),metalnessMapUv:Rt&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:ct&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(b.sheenRoughnessMap.channel),specularMapUv:Kt&&v(b.specularMap.channel),specularColorMapUv:Ht&&v(b.specularColorMap.channel),specularIntensityMapUv:ce&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:ot&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Yt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!H.attributes.uv&&(_e||Q),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:A.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:mt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:_e&&b.map.isVideoTexture===!0&&Jt.getTransfer(b.map.colorSpace)===re,decodeVideoTextureEmissive:fe&&b.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(b.emissiveMap.colorSpace)===re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===oe,flipSided:b.side===De,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(x(M,b),_(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],P;if(M){let k=Fn[M];P=r0.clone(k.uniforms)}else P=b.uniforms;return P}function I(b,M){let P;for(let k=0,A=h.length;k<A;k++){let L=h[k];if(L.cacheKey===M){P=L,++P.usedTimes;break}}return P===void 0&&(P=new dv(n,M,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:T}}function gv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function vv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function iu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function su(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||vv),i.length>1&&i.sort(f||iu),s.length>1&&s.sort(f||iu)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function xv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new su,n.set(i,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function yv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new lt};break;case"SpotLight":e={position:new D,direction:new D,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function _v(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Mv=0;function bv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sv(n){let t=new yv,e=_v(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new Tt,a=new Tt;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,I=0,E=0,R=0;c.sort(bv);for(let b=0,M=c.length;b<M;b++){let P=c[b],k=P.color,A=P.intensity,L=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*A,u+=k.g*A,f+=k.b*A;else if(P.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(P.sh.coefficients[B],A);R++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=P.shadow.matrix,x++}i.directional[d]=B,d++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(k).multiplyScalar(A),B.distance=L,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,i.spot[v]=B;let K=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,K.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=K.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=H,y++}v++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(k).multiplyScalar(A),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=B,m++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=B,g++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(A),B.groundColor.copy(P.groundColor).multiplyScalar(A),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==I||T.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=I,T.numLightProbes=R,i.version=Mv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let _=c[p];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function ru(n){let t=new Sv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ev(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ru(n),t.set(s,[o])):r>=a.length?(o=new ru(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var jl=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function Av(n,t,e){let i=new _r,s=new Mt,r=new Mt,a=new It,o=new jl({depthPacking:Ud}),l=new Yl,c={},h=e.maxTextureSize,u={[Ei]:De,[De]:Ei,[oe]:oe},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new St(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let p=this.type;this.render=function(E,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(nn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let A=p!==ii&&this.type===ii,L=p===ii&&this.type!==ii;for(let H=0,B=E.length;H<B;H++){let K=E[H],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();if(s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y)),G.map===null||A===!0||L===!0){let et=this.type!==ii?{minFilter:ln,magFilter:ln}:{};G.map!==null&&G.map.dispose(),G.map=new Xe(s.x,s.y,et),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let q=G.getViewportCount();for(let et=0;et<q;et++){let mt=G.getViewport(et);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),k.viewport(a),G.updateMatrices(K,et),i=G.getFrustum(),y(R,T,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===ii&&x(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,P)};function x(E,R){let T=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xe(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,T,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,T,d,v,null)}function _(E,R,T,b){let M=null,P=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=T.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=M.uuid,A=R.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let H=L[A];H===void 0&&(H=M.clone(),L[A]=H,R.addEventListener("dispose",I)),M=H}if(M.visible=R.visible,M.wireframe=R.wireframe,b===ii?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=n.properties.get(M);k.light=T}return M}function y(E,R,T,b,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ii)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let A=t.update(E),L=E.material;if(Array.isArray(L)){let H=A.groups;for(let B=0,K=H.length;B<K;B++){let G=H[B],j=L[G.materialIndex];if(j&&j.visible){let q=_(E,j,b,M);E.onBeforeShadow(n,E,R,T,A,q,G),n.renderBufferDirect(T,null,A,q,E,G),E.onAfterShadow(n,E,R,T,A,q,G)}}}else if(L.visible){let H=_(E,L,b,M);E.onBeforeShadow(n,E,R,T,A,H,null),n.renderBufferDirect(T,null,A,H,E,null),E.onAfterShadow(n,E,R,T,A,H,null)}}let k=E.children;for(let A=0,L=k.length;A<L;A++)y(k[A],R,T,b,M)}function I(E){E.target.removeEventListener("dispose",I);for(let T in c){let b=c[T],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Rv={[Jo]:Qo,[qo]:nl,[tl]:il,[Is]:el,[Qo]:Jo,[nl]:qo,[il]:tl,[el]:Is};function Cv(n,t){function e(){let F=!1,ot=new It,Y=null,Q=new It(0,0,0,0);return{setMask:function(ft){Y!==ft&&!F&&(n.colorMask(ft,ft,ft,ft),Y=ft)},setLocked:function(ft){F=ft},setClear:function(ft,ht,Ot,be,ze){ze===!0&&(ft*=be,ht*=be,Ot*=be),ot.set(ft,ht,Ot,be),Q.equals(ot)===!1&&(n.clearColor(ft,ht,Ot,be),Q.copy(ot))},reset:function(){F=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let F=!1,ot=!1,Y=null,Q=null,ft=null;return{setReversed:function(ht){if(ot!==ht){let Ot=t.get("EXT_clip_control");ot?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let be=ft;ft=null,this.setClear(be)}ot=ht},getReversed:function(){return ot},setTest:function(ht){ht?rt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!F&&(n.depthMask(ht),Y=ht)},setFunc:function(ht){if(ot&&(ht=Rv[ht]),Q!==ht){switch(ht){case Jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case tl:n.depthFunc(n.EQUAL);break;case el:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ht}},setLocked:function(ht){F=ht},setClear:function(ht){ft!==ht&&(ot&&(ht=1-ht),n.clearDepth(ht),ft=ht)},reset:function(){F=!1,Y=null,Q=null,ft=null,ot=!1}}}function s(){let F=!1,ot=null,Y=null,Q=null,ft=null,ht=null,Ot=null,be=null,ze=null;return{setTest:function(ie){F||(ie?rt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(ie){ot!==ie&&!F&&(n.stencilMask(ie),ot=ie)},setFunc:function(ie,xn,Kn){(Y!==ie||Q!==xn||ft!==Kn)&&(n.stencilFunc(ie,xn,Kn),Y=ie,Q=xn,ft=Kn)},setOp:function(ie,xn,Kn){(ht!==ie||Ot!==xn||be!==Kn)&&(n.stencilOp(ie,xn,Kn),ht=ie,Ot=xn,be=Kn)},setLocked:function(ie){F=ie},setClear:function(ie){ze!==ie&&(n.clearStencil(ie),ze=ie)},reset:function(){F=!1,ot=null,Y=null,Q=null,ft=null,ht=null,Ot=null,be=null,ze=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,I=null,E=null,R=new lt(0,0,0),T=0,b=!1,M=null,P=null,k=null,A=null,L=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=K>=2);let j=null,q={},et=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),Xt=new It().fromArray(et),$=new It().fromArray(mt);function nt(F,ot,Y,Q){let ft=new Uint8Array(4),ht=n.createTexture();n.bindTexture(F,ht),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<Y;Ot++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(ot+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ht}let dt={};dt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Is),jt(!1),Yt(hh),rt(n.CULL_FACE),z(nn);function rt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ft(F,ot){return u[F]!==ot?(n.bindFramebuffer(F,ot),u[F]=ot,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function Wt(F,ot){let Y=d,Q=!1;if(F){Y=f.get(ot),Y===void 0&&(Y=[],f.set(ot,Y));let ft=F.textures;if(Y.length!==ft.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Ot=ft.length;ht<Ot;ht++)Y[ht]=n.COLOR_ATTACHMENT0+ht;Y.length=ft.length,Q=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Y)}function _e(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let $t={[si]:n.FUNC_ADD,[ad]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};$t[ld]=n.MIN,$t[cd]=n.MAX;let Te={[hd]:n.ZERO,[Oe]:n.ONE,[ud]:n.SRC_COLOR,[Zo]:n.SRC_ALPHA,[vd]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[dd]:n.DST_ALPHA,[fd]:n.ONE_MINUS_SRC_COLOR,[cn]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[xd]:n.CONSTANT_COLOR,[yd]:n.ONE_MINUS_CONSTANT_COLOR,[_d]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function z(F,ot,Y,Q,ft,ht,Ot,be,ze,ie){if(F===nn){v===!0&&(At(n.BLEND),v=!1);return}if(v===!1&&(rt(n.BLEND),v=!0),F!==Ze){if(F!==m||ie!==b){if((p!==si||y!==si)&&(n.blendEquation(n.FUNC_ADD),p=si,y=si),ie)switch(F){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case se:n.blendFunc(n.ONE,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case se:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,_=null,I=null,E=null,R.set(0,0,0),T=0,m=F,b=ie}return}ft=ft||ot,ht=ht||Y,Ot=Ot||Q,(ot!==p||ft!==y)&&(n.blendEquationSeparate($t[ot],$t[ft]),p=ot,y=ft),(Y!==x||Q!==_||ht!==I||Ot!==E)&&(n.blendFuncSeparate(Te[Y],Te[Q],Te[ht],Te[Ot]),x=Y,_=Q,I=ht,E=Ot),(be.equals(R)===!1||ze!==T)&&(n.blendColor(be.r,be.g,be.b,ze),R.copy(be),T=ze),m=F,b=!1}function fn(F,ot){F.side===oe?At(n.CULL_FACE):rt(n.CULL_FACE);let Y=F.side===De;ot&&(Y=!Y),jt(Y),F.blending===As&&F.transparent===!1?z(nn):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Q=F.stencilWrite;o.setTest(Q),Q&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function Yt(F){F!==id?(rt(n.CULL_FACE),F!==P&&(F===hh?n.cullFace(n.BACK):F===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),P=F}function Ct(F){F!==k&&(B&&n.lineWidth(F),k=F)}function fe(F,ot,Y){F?(rt(n.POLYGON_OFFSET_FILL),(A!==ot||L!==Y)&&(n.polygonOffset(ot,Y),A=ot,L=Y)):At(n.POLYGON_OFFSET_FILL)}function Rt(F){F?rt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function C(F){F===void 0&&(F=n.TEXTURE0+H-1),j!==F&&(n.activeTexture(F),j=F)}function S(F,ot,Y){Y===void 0&&(j===null?Y=n.TEXTURE0+H-1:Y=j);let Q=q[Y];Q===void 0&&(Q={type:void 0,texture:void 0},q[Y]=Q),(Q.type!==F||Q.texture!==ot)&&(j!==Y&&(n.activeTexture(Y),j=Y),n.bindTexture(F,ot||dt[F]),Q.type=F,Q.texture=ot)}function V(){let F=q[j];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(F){Xt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Xt.copy(F))}function vt(F){$.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function Kt(F,ot){let Y=c.get(ot);Y===void 0&&(Y=new WeakMap,c.set(ot,Y));let Q=Y.get(F);Q===void 0&&(Q=n.getUniformBlockIndex(ot,F.name),Y.set(F,Q))}function Ht(F,ot){let Q=c.get(ot).get(F);l.get(ot)!==Q&&(n.uniformBlockBinding(ot,Q,F.__bindingPointIndex),l.set(ot,Q))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},j=null,q={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,I=null,E=null,R=new lt(0,0,0),T=0,b=!1,M=null,P=null,k=null,A=null,L=null,Xt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:Ft,drawBuffers:Wt,useProgram:_e,setBlending:z,setMaterial:fn,setFlipSided:jt,setCullFace:Yt,setLineWidth:Ct,setPolygonOffset:fe,setScissorTest:Rt,activeTexture:C,bindTexture:S,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:gt,texImage3D:Pt,updateUBOMapping:Kt,uniformBlockBinding:Ht,texStorage2D:Zt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Dt,viewport:vt,reset:ce}}function au(n,t,e,i){let s=Pv(i);switch(e){case Uu:return n*t;case ku:return n*t;case Fu:return n*t*2;case Er:return n*t/s.components*s.byteLength;case gc:return n*t/s.components*s.byteLength;case Nu:return n*t*2/s.components*s.byteLength;case vc:return n*t*2/s.components*s.byteLength;case Lu:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case ga:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(n,16)*Math.max(t,8)/4;case al:case ll:return Math.max(n,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _a:case Al:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ou:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pl:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pv(n){switch(n){case $e:case Pu:return{byteLength:1,components:1};case gr:case Iu:case gn:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case $i:case dc:case Bn:return{byteLength:4,components:1};case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Iv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):Ea("canvas")}function v(C,S,V){let J=1,tt=Rt(C);if((tt.width>V||tt.height>V)&&(J=V/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(J*tt.width),Et=Math.floor(J*tt.height);u===void 0&&(u=g(Z,Et));let ct=S?g(Z,Et):u;return ct.width=Z,ct.height=Et,ct.getContext("2d").drawImage(C,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Et+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,S,V,J,tt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=S;if(S===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),S===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),S===n.RGBA){let Et=tt?Va:Jt.getTransfer(J);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Et===re?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(C,S){let V;return C?S===null||S===$i||S===Ls?V=n.DEPTH24_STENCIL8:S===Bn?V=n.DEPTH32F_STENCIL8:S===gr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===Ls?V=n.DEPTH_COMPONENT24:S===Bn?V=n.DEPTH_COMPONENT32F:S===gr&&(V=n.DEPTH_COMPONENT16),V}function I(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==Se?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&h.delete(S)}function R(C){let S=C.target;S.removeEventListener("dispose",R),M(S)}function T(C){let S=i.get(C);if(S.__webglInit===void 0)return;let V=C.source,J=f.get(V);if(J){let tt=J[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(C),Object.keys(J).length===0&&f.delete(V)}i.remove(C)}function b(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let V=C.source,J=f.get(V);delete J[S.__cacheKey],a.memory.textures--}function M(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let tt=0;tt<S.__webglFramebuffer[J].length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[J][tt]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=C.textures;for(let J=0,tt=V.length;J<tt;J++){let Z=i.get(V[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(C)}let P=0;function k(){P=0}function A(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function L(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function H(C,S){let V=i.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,C,S);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function B(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function K(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function G(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){nt(V,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let j={[pr]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[mr]:n.MIRRORED_REPEAT},q={[ln]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[Gr]:n.NEAREST_MIPMAP_LINEAR,[Se]:n.LINEAR,[mo]:n.LINEAR_MIPMAP_NEAREST,[On]:n.LINEAR_MIPMAP_LINEAR},et={[Ld]:n.NEVER,[zd]:n.ALWAYS,[kd]:n.LESS,[zu]:n.LEQUAL,[Fd]:n.EQUAL,[Bd]:n.GEQUAL,[Nd]:n.GREATER,[Od]:n.NOTEQUAL};function mt(C,S){if(S.type===Bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Se||S.magFilter===mo||S.magFilter===Gr||S.magFilter===On||S.minFilter===Se||S.minFilter===mo||S.minFilter===Gr||S.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,j[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,j[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,j[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,q[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,q[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==Gr&&S.minFilter!==On||S.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let J=S.source,tt=f.get(J);tt===void 0&&(tt={},f.set(J,tt));let Z=L(S);if(Z!==C.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[Z].usedTimes++;let Et=tt[C.__cacheKey];Et!==void 0&&(tt[C.__cacheKey].usedTimes--,Et.usedTimes===0&&b(S)),C.__cacheKey=Z,C.__webglTexture=tt[Z].texture}return V}function $(C,S,V){let J=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=n.TEXTURE_3D);let tt=Xt(C,S),Z=S.source;e.bindTexture(J,C.__webglTexture,n.TEXTURE0+V);let Et=i.get(Z);if(Z.version!==Et.__version||tt===!0){e.activeTexture(n.TEXTURE0+V);let ct=Jt.getPrimaries(Jt.workingColorSpace),pt=S.colorSpace===En?null:Jt.getPrimaries(S.colorSpace),Zt=S.colorSpace===En||ct===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let it=v(S.image,!1,s.maxTextureSize);it=fe(S,it);let gt=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),Dt=_(S.internalFormat,gt,Pt,S.colorSpace,S.isVideoTexture);mt(J,S);let vt,Kt=S.mipmaps,Ht=S.isVideoTexture!==!0,ce=Et.__version===void 0||tt===!0,F=Z.dataReady,ot=I(S,it);if(S.isDepthTexture)Dt=y(S.format===ks,S.type),ce&&(Ht?e.texStorage2D(n.TEXTURE_2D,1,Dt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Dt,it.width,it.height,0,gt,Pt,null));else if(S.isDataTexture)if(Kt.length>0){Ht&&ce&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,Kt[0].width,Kt[0].height);for(let Y=0,Q=Kt.length;Y<Q;Y++)vt=Kt[Y],Ht?F&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,vt.width,vt.height,gt,Pt,vt.data):e.texImage2D(n.TEXTURE_2D,Y,Dt,vt.width,vt.height,0,gt,Pt,vt.data);S.generateMipmaps=!1}else Ht?(ce&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,it.width,it.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,gt,Pt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,it.width,it.height,0,gt,Pt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Dt,Kt[0].width,Kt[0].height,it.depth);for(let Y=0,Q=Kt.length;Y<Q;Y++)if(vt=Kt[Y],S.format!==wn)if(gt!==null)if(Ht){if(F)if(S.layerUpdates.size>0){let ft=au(vt.width,vt.height,S.format,S.type);for(let ht of S.layerUpdates){let Ot=vt.data.subarray(ht*ft/vt.data.BYTES_PER_ELEMENT,(ht+1)*ft/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ht,vt.width,vt.height,1,gt,Ot)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,it.depth,gt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Dt,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,it.depth,gt,Pt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Dt,vt.width,vt.height,it.depth,0,gt,Pt,vt.data)}else{Ht&&ce&&e.texStorage2D(n.TEXTURE_2D,ot,Dt,Kt[0].width,Kt[0].height);for(let Y=0,Q=Kt.length;Y<Q;Y++)vt=Kt[Y],S.format!==wn?gt!==null?Ht?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?F&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,vt.width,vt.height,gt,Pt,vt.data):e.texImage2D(n.TEXTURE_2D,Y,Dt,vt.width,vt.height,0,gt,Pt,vt.data)}else if(S.isDataArrayTexture)if(Ht){if(ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Dt,it.width,it.height,it.depth),F)if(S.layerUpdates.size>0){let Y=au(it.width,it.height,S.format,S.type);for(let Q of S.layerUpdates){let ft=it.data.subarray(Q*Y/it.data.BYTES_PER_ELEMENT,(Q+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,gt,Pt,ft)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Pt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,it.width,it.height,it.depth,0,gt,Pt,it.data);else if(S.isData3DTexture)Ht?(ce&&e.texStorage3D(n.TEXTURE_3D,ot,Dt,it.width,it.height,it.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Pt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,it.width,it.height,it.depth,0,gt,Pt,it.data);else if(S.isFramebufferTexture){if(ce)if(Ht)e.texStorage2D(n.TEXTURE_2D,ot,Dt,it.width,it.height);else{let Y=it.width,Q=it.height;for(let ft=0;ft<ot;ft++)e.texImage2D(n.TEXTURE_2D,ft,Dt,Y,Q,0,gt,Pt,null),Y>>=1,Q>>=1}}else if(Kt.length>0){if(Ht&&ce){let Y=Rt(Kt[0]);e.texStorage2D(n.TEXTURE_2D,ot,Dt,Y.width,Y.height)}for(let Y=0,Q=Kt.length;Y<Q;Y++)vt=Kt[Y],Ht?F&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,gt,Pt,vt):e.texImage2D(n.TEXTURE_2D,Y,Dt,gt,Pt,vt);S.generateMipmaps=!1}else if(Ht){if(ce){let Y=Rt(it);e.texStorage2D(n.TEXTURE_2D,ot,Dt,Y.width,Y.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Pt,it)}else e.texImage2D(n.TEXTURE_2D,0,Dt,gt,Pt,it);m(S)&&p(J),Et.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function nt(C,S,V){if(S.image.length!==6)return;let J=Xt(C,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let Z=i.get(tt);if(tt.version!==Z.__version||J===!0){e.activeTexture(n.TEXTURE0+V);let Et=Jt.getPrimaries(Jt.workingColorSpace),ct=S.colorSpace===En?null:Jt.getPrimaries(S.colorSpace),pt=S.colorSpace===En||Et===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!Zt&&!it?gt[Q]=v(S.image[Q],!0,s.maxCubemapSize):gt[Q]=it?S.image[Q].image:S.image[Q],gt[Q]=fe(S,gt[Q]);let Pt=gt[0],Dt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Kt=_(S.internalFormat,Dt,vt,S.colorSpace),Ht=S.isVideoTexture!==!0,ce=Z.__version===void 0||J===!0,F=tt.dataReady,ot=I(S,Pt);mt(n.TEXTURE_CUBE_MAP,S);let Y;if(Zt){Ht&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Kt,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){Y=gt[Q].mipmaps;for(let ft=0;ft<Y.length;ft++){let ht=Y[ft];S.format!==wn?Dt!==null?Ht?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,ht.width,ht.height,Dt,ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,Kt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,ht.width,ht.height,Dt,vt,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,Kt,ht.width,ht.height,0,Dt,vt,ht.data)}}}else{if(Y=S.mipmaps,Ht&&ce){Y.length>0&&ot++;let Q=Rt(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Ht?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Dt,vt,gt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,gt[Q].width,gt[Q].height,0,Dt,vt,gt[Q].data);for(let ft=0;ft<Y.length;ft++){let Ot=Y[ft].image[Q].image;Ht?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Ot.width,Ot.height,Dt,vt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,Kt,Ot.width,Ot.height,0,Dt,vt,Ot.data)}}else{Ht?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,vt,gt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Dt,vt,gt[Q]);for(let ft=0;ft<Y.length;ft++){let ht=Y[ft];Ht?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Dt,vt,ht.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,Kt,Dt,vt,ht.image[Q])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Z.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function dt(C,S,V,J,tt,Z){let Et=r.convert(V.format,V.colorSpace),ct=r.convert(V.type),pt=_(V.internalFormat,Et,ct,V.colorSpace),Zt=i.get(S),it=i.get(V);if(it.__renderTarget=S,!Zt.__hasExternalTextures){let gt=Math.max(1,S.width>>Z),Pt=Math.max(1,S.height>>Z);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,pt,gt,Pt,S.depth,0,Et,ct,null):e.texImage2D(tt,Z,pt,gt,Pt,0,Et,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Yt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,tt,it.__webglTexture,0,jt(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,tt,it.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(C,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let J=S.depthTexture,tt=J&&J.isDepthTexture?J.type:null,Z=y(S.stencilBuffer,tt),Et=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=jt(S);Yt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Z,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,C)}else{let J=S.textures;for(let tt=0;tt<J.length;tt++){let Z=J[tt],Et=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),pt=_(Z.internalFormat,Et,ct,Z.colorSpace),Zt=jt(S);V&&Yt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,pt,S.width,S.height):Yt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let tt=J.__webglTexture,Z=jt(S);if(S.depthTexture.format===Rs)Yt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(S.depthTexture.format===ks)Yt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(C){let S=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=J}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");At(S.__webglFramebuffer,C)}else if(V){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=n.createRenderbuffer(),rt(S.__webglDepthbuffer[J],C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),rt(S.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(C,S,V){let J=i.get(C);S!==void 0&&dt(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ft(C)}function _e(C){let S=C.texture,V=i.get(C),J=i.get(S);C.addEventListener("dispose",R);let tt=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=S.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ct]=[];for(let pt=0;pt<S.mipmaps.length;pt++)V.__webglFramebuffer[ct][pt]=n.createFramebuffer()}else V.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)V.__webglFramebuffer[ct]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Et)for(let ct=0,pt=tt.length;ct<pt;ct++){let Zt=i.get(tt[ct]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Yt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){let pt=tt[ct];V.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ct]);let Zt=r.convert(pt.format,pt.colorSpace),it=r.convert(pt.type),gt=_(pt.internalFormat,Zt,it,pt.colorSpace,C.isXRRenderTarget===!0),Pt=jt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,gt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,V.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),mt(n.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)dt(V.__webglFramebuffer[ct][pt],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else dt(V.__webglFramebuffer[ct],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ct=0,pt=tt.length;ct<pt;ct++){let Zt=tt[ct],it=i.get(Zt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),mt(n.TEXTURE_2D,Zt),dt(V.__webglFramebuffer,C,Zt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),m(Zt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),mt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)dt(V.__webglFramebuffer[pt],C,S,n.COLOR_ATTACHMENT0,ct,pt);else dt(V.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}C.depthBuffer&&Ft(C)}function $t(C){let S=C.textures;for(let V=0,J=S.length;V<J;V++){let tt=S[V];if(m(tt)){let Z=x(C),Et=i.get(tt).__webglTexture;e.bindTexture(Z,Et),p(Z),e.unbindTexture()}}}let Te=[],z=[];function fn(C){if(C.samples>0){if(Yt(C)===!1){let S=C.textures,V=C.width,J=C.height,tt=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(C),ct=S.length>1;if(ct)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[pt]);let Zt=i.get(S[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,tt,n.NEAREST),l===!0&&(Te.length=0,z.length=0,Te.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Te.push(Z),z.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[pt]);let Zt=i.get(S[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function jt(C){return Math.min(s.maxSamples,C.samples)}function Yt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ct(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function fe(C,S){let V=C.colorSpace,J=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==zs&&V!==En&&(Jt.getTransfer(V)===re?(J!==wn||tt!==$e)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=k,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Wt,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Yt}function Dv(n,t){function e(i,s=En){let r,a=Jt.getTransfer(s);if(i===$e)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.BYTE;if(i===Iu)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===gn)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===wn)return n.RGBA;if(i===ku)return n.LUMINANCE;if(i===Fu)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===Er)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===Nu)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===ga||i===va||i===xa||i===ya)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===ol||i===ll||i===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===ul)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===vl||i===xl||i===yl||i===_l||i===Ml||i===bl||i===Sl||i===El||i===wl||i===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_a||i===Al||i===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_a)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ou||i===Cl||i===Pl||i===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Kl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uv={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new on;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bt({vertexShader:Lv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new xe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new $l,m=e.getContextAttributes(),p=null,x=null,_=[],y=[],I=new Mt,E=null,R=new We;R.viewport=new It;let T=new We;T.viewport=new It;let b=[R,T],M=new Kl,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=_[$];return nt===void 0&&(nt=new dr,_[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=_[$];return nt===void 0&&(nt=new dr,_[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=_[$];return nt===void 0&&(nt=new dr,_[$]=nt),nt.getHandSpace()};function A($){let nt=y.indexOf($.inputSource);if(nt===-1)return;let dt=_[nt];dt!==void 0&&(dt.update($.inputSource,$.frame,c||a),dt.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",H);for(let $=0;$<_.length;$++){let nt=y[$];nt!==null&&(y[$]=null,_[$].disconnect(nt))}P=null,k=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",L),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Xe(d.framebufferWidth,d.framebufferHeight,{format:wn,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,dt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?ks:Rs,dt=m.stencil?Ls:$i);let At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Xe(f.textureWidth,f.textureHeight,{format:wn,type:$e,depthTexture:new Da(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H($){for(let nt=0;nt<$.removed.length;nt++){let dt=$.removed[nt],rt=y.indexOf(dt);rt>=0&&(y[rt]=null,_[rt].disconnect(dt))}for(let nt=0;nt<$.added.length;nt++){let dt=$.added[nt],rt=y.indexOf(dt);if(rt===-1){for(let Ft=0;Ft<_.length;Ft++)if(Ft>=y.length){y.push(dt),rt=Ft;break}else if(y[Ft]===null){y[Ft]=dt,rt=Ft;break}if(rt===-1)break}let At=_[rt];At&&At.connect(dt)}}let B=new D,K=new D;function G($,nt,dt){B.setFromMatrixPosition(nt.matrixWorld),K.setFromMatrixPosition(dt.matrixWorld);let rt=B.distanceTo(K),At=nt.projectionMatrix.elements,Ft=dt.projectionMatrix.elements,Wt=At[14]/(At[10]-1),_e=At[14]/(At[10]+1),$t=(At[9]+1)/At[5],Te=(At[9]-1)/At[5],z=(At[8]-1)/At[0],fn=(Ft[8]+1)/Ft[0],jt=Wt*z,Yt=Wt*fn,Ct=rt/(-z+fn),fe=Ct*-z;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(fe),$.translateZ(Ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Rt=Wt+Ct,C=_e+Ct,S=jt-fe,V=Yt+(rt-fe),J=$t*_e/C*Rt,tt=Te*_e/C*Rt;$.projectionMatrix.makePerspective(S,V,J,tt,Rt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let nt=$.near,dt=$.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),M.near=T.near=R.near=nt,M.far=T.far=R.far=dt,(P!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,k=M.far),R.layers.mask=$.layers.mask|2,T.layers.mask=$.layers.mask|4,M.layers.mask=R.layers.mask|T.layers.mask;let rt=$.parent,At=M.cameras;j(M,rt);for(let Ft=0;Ft<At.length;Ft++)j(At[Ft],rt);At.length===2?G(M,R,T):M.projectionMatrix.copy(R.projectionMatrix),q($,M,rt)};function q($,nt,dt){dt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(dt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ll*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let et=null;function mt($,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let rt=!1;dt.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Ft=0;Ft<dt.length;Ft++){let Wt=dt[Ft],_e=null;if(d!==null)_e=d.getViewport(Wt);else{let Te=u.getViewSubImage(f,Wt);_e=Te.viewport,Ft===0&&(t.setRenderTargetTextures(x,Te.colorTexture,f.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(x))}let $t=b[Ft];$t===void 0&&($t=new We,$t.layers.enable(Ft),$t.viewport=new It,b[Ft]=$t),$t.matrix.fromArray(Wt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Wt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(_e.x,_e.y,_e.width,_e.height),Ft===0&&(M.matrix.copy($t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push($t)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let Ft=u.getDepthInformation(dt[0]);Ft&&Ft.isValid&&Ft.texture&&v.init(t,Ft,s.renderState)}}for(let dt=0;dt<_.length;dt++){let rt=y[dt],At=_[dt];rt!==null&&At!==void 0&&At.update(rt,nt,c||a)}et&&et($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Xt=new Wu;Xt.setAnimationLoop(mt),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},Wi=new mn,Fv=new Tt;function Nv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===De&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===De&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,Wi.copy(y),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(Wi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ov(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let I=_.program;i.updateUBOMapping(x,I);let E=t.render.frame;r[x.id]!==E&&(f(x),r[x.id]=E)}function h(x){let _=u();x.__bindingPointIndex=_;let y=n.createBuffer(),I=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],y=x.uniforms,I=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,R=y.length;E<R;E++){let T=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,M=T.length;b<M;b++){let P=T[b];if(d(P,E,b,I)===!0){let k=P.__offset,A=Array.isArray(P.value)?P.value:[P.value],L=0;for(let H=0;H<A.length;H++){let B=A[H],K=v(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,k+L,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,_,y,I){let E=x.value,R=_+"_"+y;if(I[R]===void 0)return typeof E=="number"||typeof E=="boolean"?I[R]=E:I[R]=E.clone(),!0;{let T=I[R];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return I[R]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(x){let _=x.uniforms,y=0,I=16;for(let R=0,T=_.length;R<T;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,P=b.length;M<P;M++){let k=b[M],A=Array.isArray(k.value)?k.value:[k.value];for(let L=0,H=A.length;L<H;L++){let B=A[L],K=v(B),G=y%I,j=G%K.boundary,q=G+j;y+=j,q!==0&&I-q<K.storage&&(y+=I-q),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=K.storage}}}let E=y%I;return E>0&&(y+=I-E),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ou=class{constructor(t={}){let{canvas:e=Vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=bi,this.toneMappingExposure=1;let y=this,I=!1,E=0,R=0,T=null,b=-1,M=null,P=new It,k=new It,A=null,L=new lt(0),H=0,B=e.width,K=e.height,G=1,j=null,q=null,et=new It(0,0,B,K),mt=new It(0,0,B,K),Xt=!1,$=new _r,nt=!1,dt=!1,rt=new Tt,At=new Tt,Ft=new D,Wt=new It,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Te(){return T===null?G:1}let z=i;function fn(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),z===null){let N="webgl2";if(z=fn(N,w),z===null)throw fn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let jt,Yt,Ct,fe,Rt,C,S,V,J,tt,Z,Et,ct,pt,Zt,it,gt,Pt,Dt,vt,Kt,Ht,ce,F;function ot(){jt=new tg(z),jt.init(),Ht=new Dv(z,jt),Yt=new Km(z,jt,t,Ht),Ct=new Cv(z,jt),Yt.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),fe=new ig(z),Rt=new gv,C=new Iv(z,jt,Ct,Rt,Yt,Ht,fe),S=new Zm(y),V=new qm(y),J=new h0(z),ce=new jm(z,J),tt=new eg(z,J,fe,ce),Z=new rg(z,tt,J,fe),Dt=new sg(z,Yt,C),it=new $m(Rt),Et=new mv(y,S,V,jt,Yt,ce,it),ct=new Nv(y,Rt),pt=new xv,Zt=new Ev(jt),Pt=new Xm(y,S,V,Ct,Z,d,l),gt=new Av(y,Z,Yt),F=new Ov(z,fe,Yt,Ct),vt=new Ym(z,jt,fe),Kt=new ng(z,jt,fe),fe.programs=Et.programs,y.capabilities=Yt,y.extensions=jt,y.properties=Rt,y.renderLists=pt,y.shadowMap=gt,y.state=Ct,y.info=fe}ot();let Y=new Zl(y,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(B,K,!1))},this.getSize=function(w){return w.set(B,K)},this.setSize=function(w,N,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,K=N,e.width=Math.floor(w*G),e.height=Math.floor(N*G),W===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(B*G,K*G).floor()},this.setDrawingBufferSize=function(w,N,W){B=w,K=N,G=W,e.width=Math.floor(w*W),e.height=Math.floor(N*W),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,N,W,X){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,N,W,X),Ct.viewport(P.copy(et).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(mt)},this.setScissor=function(w,N,W,X){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,N,W,X),Ct.scissor(k.copy(mt).multiplyScalar(G).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(w){Ct.setScissorTest(Xt=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){q=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,N=!0,W=!0){let X=0;if(w){let O=!1;if(T!==null){let st=T.texture.format;O=st===xc||st===vc||st===gc}if(O){let st=T.texture.type,ut=st===$e||st===$i||st===gr||st===Ls||st===pc||st===mc,xt=Pt.getClearColor(),yt=Pt.getClearAlpha(),Ut=xt.r,Bt=xt.g,_t=xt.b;ut?(g[0]=Ut,g[1]=Bt,g[2]=_t,g[3]=yt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Ut,v[1]=Bt,v[2]=_t,v[3]=yt,z.clearBufferiv(z.COLOR,0,v))}else X|=z.COLOR_BUFFER_BIT}N&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),pt.dispose(),Zt.dispose(),Rt.dispose(),S.dispose(),V.dispose(),Z.dispose(),ce.dispose(),F.dispose(),Et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Jc),Y.removeEventListener("sessionend",Qc),Fi.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=fe.autoReset,N=gt.enabled,W=gt.autoUpdate,X=gt.needsUpdate,O=gt.type;ot(),fe.autoReset=w,gt.enabled=N,gt.autoUpdate=W,gt.needsUpdate=X,gt.type=O}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ot(w){let N=w.target;N.removeEventListener("dispose",Ot),be(N)}function be(w){ze(w),Rt.remove(w)}function ze(w){let N=Rt.get(w).programs;N!==void 0&&(N.forEach(function(W){Et.releaseProgram(W)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,W,X,O,st){N===null&&(N=_e);let ut=O.isMesh&&O.matrixWorld.determinant()<0,xt=td(w,N,W,X,O);Ct.setMaterial(X,ut);let yt=W.index,Ut=1;if(X.wireframe===!0){if(yt=tt.getWireframeAttribute(W),yt===void 0)return;Ut=2}let Bt=W.drawRange,_t=W.attributes.position,Qt=Bt.start*Ut,he=(Bt.start+Bt.count)*Ut;st!==null&&(Qt=Math.max(Qt,st.start*Ut),he=Math.min(he,(st.start+st.count)*Ut)),yt!==null?(Qt=Math.max(Qt,0),he=Math.min(he,yt.count)):_t!=null&&(Qt=Math.max(Qt,0),he=Math.min(he,_t.count));let de=he-Qt;if(de<0||de===1/0)return;ce.setup(O,X,xt,W,yt);let tn,te=vt;if(yt!==null&&(tn=J.get(yt),te=Kt,te.setIndex(tn)),O.isMesh)X.wireframe===!0?(Ct.setLineWidth(X.wireframeLinewidth*Te()),te.setMode(z.LINES)):te.setMode(z.TRIANGLES);else if(O.isLine){let wt=X.linewidth;wt===void 0&&(wt=1),Ct.setLineWidth(wt*Te()),O.isLineSegments?te.setMode(z.LINES):O.isLineLoop?te.setMode(z.LINE_LOOP):te.setMode(z.LINE_STRIP)}else O.isPoints?te.setMode(z.POINTS):O.isSprite&&te.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)te.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let wt=O._multiDrawStarts,$n=O._multiDrawCounts,ee=O._multiDrawCount,yn=yt?J.get(yt).bytesPerElement:1,ls=Rt.get(X).currentProgram.getUniforms();for(let sn=0;sn<ee;sn++)ls.setValue(z,"_gl_DrawID",sn),te.render(wt[sn]/yn,$n[sn])}else if(O.isInstancedMesh)te.renderInstances(Qt,de,O.count);else if(W.isInstancedBufferGeometry){let wt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,$n=Math.min(W.instanceCount,wt);te.renderInstances(Qt,de,$n)}else te.render(Qt,de)};function ie(w,N,W){w.transparent===!0&&w.side===oe&&w.forceSinglePass===!1?(w.side=De,w.needsUpdate=!0,Vr(w,N,W),w.side=Ei,w.needsUpdate=!0,Vr(w,N,W),w.side=oe):Vr(w,N,W)}this.compile=function(w,N,W=null){W===null&&(W=w),p=Zt.get(W),p.init(N),_.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==W&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let st=O.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){let xt=st[ut];ie(xt,W,O),X.add(xt)}else ie(st,W,O),X.add(st)}),_.pop(),p=null,X},this.compileAsync=function(w,N,W=null){let X=this.compile(w,N,W);return new Promise(O=>{function st(){if(X.forEach(function(ut){Rt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){O(w);return}setTimeout(st,10)}jt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let xn=null;function Kn(w){xn&&xn(w)}function Jc(){Fi.stop()}function Qc(){Fi.start()}let Fi=new Wu;Fi.setAnimationLoop(Kn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(w){xn=w,Y.setAnimationLoop(w),w===null?Fi.stop():Fi.start()},Y.addEventListener("sessionstart",Jc),Y.addEventListener("sessionend",Qc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,N,T),p=Zt.get(w,_.length),p.init(N),_.push(p),At.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(At),dt=this.localClippingEnabled,nt=it.init(this.clippingPlanes,dt),m=pt.get(w,x.length),m.init(),x.push(m),Y.enabled===!0&&Y.isPresenting===!0){let st=y.xr.getDepthSensingMesh();st!==null&&po(st,N,-1/0,y.sortObjects)}po(w,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,q),$t=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$t&&Pt.addToRenderList(m,w),this.info.render.frame++,nt===!0&&it.beginShadows();let W=p.state.shadowsArray;gt.render(W,w,N),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){let st=N.cameras;if(O.length>0)for(let ut=0,xt=st.length;ut<xt;ut++){let yt=st[ut];th(X,O,w,yt)}$t&&Pt.render(w);for(let ut=0,xt=st.length;ut<xt;ut++){let yt=st[ut];qc(m,w,yt,yt.viewport)}}else O.length>0&&th(X,O,w,N),$t&&Pt.render(w),qc(m,w,N);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(y,w,N),ce.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],nt===!0&&it.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function po(w,N,W,X){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){X&&Wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);let ut=Z.update(w),xt=w.material;xt.visible&&m.push(w,ut,xt,W,Wt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let ut=Z.update(w),xt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Wt.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Wt.copy(ut.boundingSphere.center)),Wt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(xt)){let yt=ut.groups;for(let Ut=0,Bt=yt.length;Ut<Bt;Ut++){let _t=yt[Ut],Qt=xt[_t.materialIndex];Qt&&Qt.visible&&m.push(w,ut,Qt,W,Wt.z,_t)}}else xt.visible&&m.push(w,ut,xt,W,Wt.z,null)}}let st=w.children;for(let ut=0,xt=st.length;ut<xt;ut++)po(st[ut],N,W,X)}function qc(w,N,W,X){let O=w.opaque,st=w.transmissive,ut=w.transparent;p.setupLightsView(W),nt===!0&&it.setGlobalState(y.clippingPlanes,W),X&&Ct.viewport(P.copy(X)),O.length>0&&Hr(O,N,W),st.length>0&&Hr(st,N,W),ut.length>0&&Hr(ut,N,W),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function th(w,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Xe(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?gn:$e,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let st=p.state.transmissionRenderTarget[X.id],ut=X.viewport||P;st.setSize(ut.z,ut.w);let xt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(L),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),$t&&Pt.render(W);let yt=y.toneMapping;y.toneMapping=bi;let Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),nt===!0&&it.setGlobalState(y.clippingPlanes,X),Hr(w,W,X),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let _t=0,Qt=N.length;_t<Qt;_t++){let he=N[_t],de=he.object,tn=he.geometry,te=he.material,wt=he.group;if(te.side===oe&&de.layers.test(X.layers)){let $n=te.side;te.side=De,te.needsUpdate=!0,eh(de,W,X,tn,te,wt),te.side=$n,te.needsUpdate=!0,Bt=!0}}Bt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}y.setRenderTarget(xt),y.setClearColor(L,H),Ut!==void 0&&(X.viewport=Ut),y.toneMapping=yt}function Hr(w,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let O=0,st=w.length;O<st;O++){let ut=w[O],xt=ut.object,yt=ut.geometry,Ut=X===null?ut.material:X,Bt=ut.group;xt.layers.test(W.layers)&&eh(xt,N,W,yt,Ut,Bt)}}function eh(w,N,W,X,O,st){w.onBeforeRender(y,N,W,X,O,st),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(y,N,W,X,w,st),O.transparent===!0&&O.side===oe&&O.forceSinglePass===!1?(O.side=De,O.needsUpdate=!0,y.renderBufferDirect(W,N,X,O,w,st),O.side=Ei,O.needsUpdate=!0,y.renderBufferDirect(W,N,X,O,w,st),O.side=oe):y.renderBufferDirect(W,N,X,O,w,st),w.onAfterRender(y,N,W,X,O,st)}function Vr(w,N,W){N.isScene!==!0&&(N=_e);let X=Rt.get(w),O=p.state.lights,st=p.state.shadowsArray,ut=O.state.version,xt=Et.getParameters(w,O.state,st,N,W),yt=Et.getProgramCacheKey(xt),Ut=X.programs;X.environment=w.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(w.isMeshStandardMaterial?V:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",Ot),Ut=new Map,X.programs=Ut);let Bt=Ut.get(yt);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===ut)return ih(w,xt),Bt}else xt.uniforms=Et.getUniforms(w),w.onBeforeCompile(xt,y),Bt=Et.acquireProgram(xt,yt),Ut.set(yt,Bt),X.uniforms=xt.uniforms;let _t=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=it.uniform),ih(w,xt),X.needsLights=nd(w),X.lightsStateVersion=ut,X.needsLights&&(_t.ambientLightColor.value=O.state.ambient,_t.lightProbe.value=O.state.probe,_t.directionalLights.value=O.state.directional,_t.directionalLightShadows.value=O.state.directionalShadow,_t.spotLights.value=O.state.spot,_t.spotLightShadows.value=O.state.spotShadow,_t.rectAreaLights.value=O.state.rectArea,_t.ltc_1.value=O.state.rectAreaLTC1,_t.ltc_2.value=O.state.rectAreaLTC2,_t.pointLights.value=O.state.point,_t.pointLightShadows.value=O.state.pointShadow,_t.hemisphereLights.value=O.state.hemi,_t.directionalShadowMap.value=O.state.directionalShadowMap,_t.directionalShadowMatrix.value=O.state.directionalShadowMatrix,_t.spotShadowMap.value=O.state.spotShadowMap,_t.spotLightMatrix.value=O.state.spotLightMatrix,_t.spotLightMap.value=O.state.spotLightMap,_t.pointShadowMap.value=O.state.pointShadowMap,_t.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function nh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Ps.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function ih(w,N){let W=Rt.get(w);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function td(w,N,W,X,O){N.isScene!==!0&&(N=_e),C.resetTextureUnits();let st=N.fog,ut=X.isMeshStandardMaterial?N.environment:null,xt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:zs,yt=(X.isMeshStandardMaterial?V:S).get(X.envMap||ut),Ut=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),_t=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,he=!!W.morphAttributes.color,de=bi;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(de=y.toneMapping);let tn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=tn!==void 0?tn.length:0,wt=Rt.get(X),$n=p.state.lights;if(nt===!0&&(dt===!0||w!==M)){let dn=w===M&&X.id===b;it.setState(X,w,dn)}let ee=!1;X.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==$n.state.version||wt.outputColorSpace!==xt||O.isBatchedMesh&&wt.batching===!1||!O.isBatchedMesh&&wt.batching===!0||O.isBatchedMesh&&wt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&wt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&wt.instancing===!1||!O.isInstancedMesh&&wt.instancing===!0||O.isSkinnedMesh&&wt.skinning===!1||!O.isSkinnedMesh&&wt.skinning===!0||O.isInstancedMesh&&wt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&wt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&wt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&wt.instancingMorph===!1&&O.morphTexture!==null||wt.envMap!==yt||X.fog===!0&&wt.fog!==st||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==it.numPlanes||wt.numIntersection!==it.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Bt||wt.morphTargets!==_t||wt.morphNormals!==Qt||wt.morphColors!==he||wt.toneMapping!==de||wt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,wt.__version=X.version);let yn=wt.currentProgram;ee===!0&&(yn=Vr(X,N,O));let ls=!1,sn=!1,er=!1,pe=yn.getUniforms(),kn=wt.uniforms;if(Ct.useProgram(yn.program)&&(ls=!0,sn=!0,er=!0),X.id!==b&&(b=X.id,sn=!0),ls||M!==w){Ct.buffers.depth.getReversed()?(rt.copy(w.projectionMatrix),Wd(rt),Xd(rt),pe.setValue(z,"projectionMatrix",rt)):pe.setValue(z,"projectionMatrix",w.projectionMatrix),pe.setValue(z,"viewMatrix",w.matrixWorldInverse);let pi=pe.map.cameraPosition;pi!==void 0&&pi.setValue(z,Ft.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,sn=!0,er=!0)}if(O.isSkinnedMesh){pe.setOptional(z,O,"bindMatrix"),pe.setOptional(z,O,"bindMatrixInverse");let dn=O.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),pe.setValue(z,"boneTexture",dn.boneTexture,C))}O.isBatchedMesh&&(pe.setOptional(z,O,"batchingTexture"),pe.setValue(z,"batchingTexture",O._matricesTexture,C),pe.setOptional(z,O,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",O._indirectTexture,C),pe.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",O._colorsTexture,C));let nr=W.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&Dt.update(O,W,yn),(sn||wt.receiveShadow!==O.receiveShadow)&&(wt.receiveShadow=O.receiveShadow,pe.setValue(z,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(kn.envMap.value=yt,kn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(kn.envMapIntensity.value=N.environmentIntensity),sn&&(pe.setValue(z,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&ed(kn,er),st&&X.fog===!0&&ct.refreshFogUniforms(kn,st),ct.refreshMaterialUniforms(kn,X,G,K,p.state.transmissionRenderTarget[w.id]),Ps.upload(z,nh(wt),kn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ps.upload(z,nh(wt),kn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(z,"center",O.center),pe.setValue(z,"modelViewMatrix",O.modelViewMatrix),pe.setValue(z,"normalMatrix",O.normalMatrix),pe.setValue(z,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let dn=X.uniformsGroups;for(let pi=0,mi=dn.length;pi<mi;pi++){let sh=dn[pi];F.update(sh,yn),F.bind(sh,yn)}}return yn}function ed(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function nd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,N,W){Rt.get(w.texture).__webglTexture=N,Rt.get(w.depthTexture).__webglTexture=W;let X=Rt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let W=Rt.get(w);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,W=0){T=w,E=N,R=W;let X=!0,O=null,st=!1,ut=!1;if(w){let yt=Rt.get(w);if(yt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(yt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(yt.__hasExternalTextures)C.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let _t=w.depthTexture;if(yt.__boundDepthTexture!==_t){if(_t!==null&&Rt.has(_t)&&(w.width!==_t.image.width||w.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ut=!0);let Bt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?O=Bt[N][W]:O=Bt[N],st=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?O=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[W]:O=Bt,P.copy(w.viewport),k.copy(w.scissor),A=w.scissorTest}else P.copy(et).multiplyScalar(G).floor(),k.copy(mt).multiplyScalar(G).floor(),A=Xt;if(Ct.bindFramebuffer(z.FRAMEBUFFER,O)&&X&&Ct.drawBuffers(w,O),Ct.viewport(P),Ct.scissor(k),Ct.setScissorTest(A),st){let yt=Rt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,W)}else if(ut){let yt=Rt.get(w.texture),Ut=N||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.__webglTexture,W||0,Ut)}b=-1},this.readRenderTargetPixels=function(w,N,W,X,O,st,ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){Ct.bindFramebuffer(z.FRAMEBUFFER,xt);try{let yt=w.texture,Ut=yt.format,Bt=yt.type;if(!Yt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-X&&W>=0&&W<=w.height-O&&z.readPixels(N,W,X,O,Ht.convert(Ut),Ht.convert(Bt),st)}finally{let yt=T!==null?Rt.get(T).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(w,N,W,X,O,st,ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){let yt=w.texture,Ut=yt.format,Bt=yt.type;if(!Yt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-X&&W>=0&&W<=w.height-O){Ct.bindFramebuffer(z.FRAMEBUFFER,xt);let _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,st.byteLength,z.STREAM_READ),z.readPixels(N,W,X,O,Ht.convert(Ut),Ht.convert(Bt),0);let Qt=T!==null?Rt.get(T).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,Qt);let he=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gd(z,he,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,st),z.deleteBuffer(_t),z.deleteSync(he),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,W=0){w.isTexture!==!0&&(ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(w.image.width*X),st=Math.floor(w.image.height*X),ut=N!==null?N.x:0,xt=N!==null?N.y:0;C.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,ut,xt,O,st),Ct.unbindTexture()},this.copyTextureToTexture=function(w,N,W=null,X=null,O=0){w.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],N=arguments[2],O=arguments[3]||0,W=null);let st,ut,xt,yt,Ut,Bt,_t,Qt,he,de=w.isCompressedTexture?w.mipmaps[O]:w.image;W!==null?(st=W.max.x-W.min.x,ut=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,yt=W.min.x,Ut=W.min.y,Bt=W.isBox3?W.min.z:0):(st=de.width,ut=de.height,xt=de.depth||1,yt=0,Ut=0,Bt=0),X!==null?(_t=X.x,Qt=X.y,he=X.z):(_t=0,Qt=0,he=0);let tn=Ht.convert(N.format),te=Ht.convert(N.type),wt;N.isData3DTexture?(C.setTexture3D(N,0),wt=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),wt=z.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),wt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let $n=z.getParameter(z.UNPACK_ROW_LENGTH),ee=z.getParameter(z.UNPACK_IMAGE_HEIGHT),yn=z.getParameter(z.UNPACK_SKIP_PIXELS),ls=z.getParameter(z.UNPACK_SKIP_ROWS),sn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,de.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,yt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ut),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Bt);let er=w.isDataArrayTexture||w.isData3DTexture,pe=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let kn=Rt.get(w),nr=Rt.get(N),dn=Rt.get(kn.__renderTarget),pi=Rt.get(nr.__renderTarget);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,dn.__webglFramebuffer),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<xt;mi++)er&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,O,Bt+mi),w.isDepthTexture?(pe&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,O,he+mi),z.blitFramebuffer(yt,Ut,st,ut,_t,Qt,st,ut,z.DEPTH_BUFFER_BIT,z.NEAREST)):pe?z.copyTexSubImage3D(wt,O,_t,Qt,he+mi,yt,Ut,st,ut):z.copyTexSubImage2D(wt,O,_t,Qt,he+mi,yt,Ut,st,ut);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else pe?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(wt,O,_t,Qt,he,st,ut,xt,tn,te,de.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(wt,O,_t,Qt,he,st,ut,xt,tn,de.data):z.texSubImage3D(wt,O,_t,Qt,he,st,ut,xt,tn,te,de):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,_t,Qt,st,ut,tn,te,de.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,_t,Qt,de.width,de.height,tn,de.data):z.texSubImage2D(z.TEXTURE_2D,O,_t,Qt,st,ut,tn,te,de);z.pixelStorei(z.UNPACK_ROW_LENGTH,$n),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ee),z.pixelStorei(z.UNPACK_SKIP_PIXELS,yn),z.pixelStorei(z.UNPACK_SKIP_ROWS,ls),z.pixelStorei(z.UNPACK_SKIP_IMAGES,sn),O===0&&N.generateMipmaps&&z.generateMipmap(wt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,N,W=null,X=null,O=0){return w.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],N=arguments[3],O=arguments[4]||0),ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,W,X,O)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){E=0,R=0,T=null,Ct.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Ai=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Os=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ul,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new D,Mr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Lt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var br=class extends Ne{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ln,h=ln,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Le=class extends Lt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new Tt,lu=new Tt,ha=[],cu=new oi,Bv=new Tt,lr=new St,cr=new zn,Ua=class extends St{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Le(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),cu.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),cr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(i),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),lu.multiplyMatrices(i,ws),lr.matrixWorld=lu,lr.raycast(t,ha);for(let a=0,o=ha.length;a<o;a++){let l=ha[a];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Le(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,Er,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Jl=class extends Ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hu=new Tt,Ql=new vr,ua=new zn,fa=new D,Ri=class extends Ue{constructor(t=new qt,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;hu.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);fa.fromBufferAttribute(u,m),uu(fa,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)fa.fromBufferAttribute(u,g),uu(fa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uu(n,t,e,i,s,r,a){let o=Ql.distanceSqToPoint(n);if(o<e){let l=new D;Ql.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fu=class extends Ne{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ql=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],a=[],o=new D,l=new Tt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Mc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var da=new D,Xo=new Mc,jo=new Mc,Yo=new Mc,du=class extends ql{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),c=da);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),jo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Yo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),jo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Xo.calc(l),jo.calc(l),Yo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ci=class n extends qt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},La=class n extends qt{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function x(){let y=new D,I=new D,E=0,R=(e-t)/i;for(let T=0;T<=r;T++){let b=[],M=T/r,P=M*(e-t)+t;for(let k=0;k<=s;k++){let A=k/s,L=A*l+o,H=Math.sin(L),B=Math.cos(L);I.x=P*H,I.y=-M*i+m,I.z=P*B,u.push(I.x,I.y,I.z),y.set(H,R,B).normalize(),f.push(y.x,y.y,y.z),d.push(A,1-M),b.push(g++)}v.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let M=v[b][T],P=v[b+1][T],k=v[b+1][T+1],A=v[b][T+1];(t>0||b!==0)&&(h.push(M,P,A),E+=3),(e>0||b!==r-1)&&(h.push(P,k,A),E+=3)}c.addGroup(p,E,0),p+=E}function _(y){let I=g,E=new Mt,R=new D,T=0,b=y===!0?t:e,M=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let k=0;k<=s;k++){let L=k/s*l+o,H=Math.cos(L),B=Math.sin(L);R.x=b*B,R.y=m*M,R.z=b*H,u.push(R.x,R.y,R.z),f.push(0,M,0),E.x=H*.5+.5,E.y=B*.5*M+.5,d.push(E.x,E.y),g++}for(let k=0;k<s;k++){let A=I+k,L=P+k;y===!0?h.push(L,L+1,A):h.push(L+1,L,A),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var tc=class n extends qt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new D,y=new D,I=new D;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],y),d(e[E+2],I),l(_,y,I,x)}function l(x,_,y,I){let E=I+1,R=[];for(let T=0;T<=E;T++){R[T]=[];let b=x.clone().lerp(y,T/E),M=_.clone().lerp(y,T/E),P=E-T;for(let k=0;k<=P;k++)k===0&&T===E?R[T][k]=b:R[T][k]=b.clone().lerp(M,k/P)}for(let T=0;T<E;T++)for(let b=0;b<2*(E-T)-1;b++){let M=Math.floor(b/2);b%2===0?(f(R[T][M+1]),f(R[T+1][M]),f(R[T][M])):(f(R[T][M+1]),f(R[T+1][M+1]),f(R[T+1][M]))}}function c(x){let _=new D;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new D;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,I=p(x)/Math.PI+.5;a.push(y,1-I)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],I=a[x+4],E=Math.max(_,y,I),R=Math.min(_,y,I);E>.9&&R<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),I<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let x=new D,_=new D,y=new D,I=new D,E=new Mt,R=new Mt,T=new Mt;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),T.set(a[M+4],a[M+5]),I.copy(x).add(_).add(y).divideScalar(3);let P=m(I);v(E,M+0,x,P),v(R,M+2,_,P),v(T,M+4,y,P)}}function v(x,_,y,I){I<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=I/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var pu=class n extends tc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ka=class n extends qt{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new D,g=new Mt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let x=p+m,_=x,y=x+i+1,I=x+i+2,E=x+1;o.push(_,y,E),o.push(y,I,E)}}this.setIndex(o),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fa=class n extends qt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let E=I/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+y,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let _=h[p][x+1],y=h[p][x],I=h[p+1][x],E=h[p+1][x+1];(p!==0||a>0)&&d.push(_,y,E),(p!==i-1||l<Math.PI)&&d.push(y,I,E)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mu=class extends bt{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Na=class extends Ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function pa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:r=t,o=2*e-i;break;case mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=t,l=2*i-e;break;case mh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+x*a[c+I]+_*a[l+I]+y*a[u+I];return r}},nc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ic=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pa(e,this.TimeBufferType),this.values=pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:pa(t.times,Array),values:pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Dl;var Ji=class extends Tn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ma;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Tn{};sc.prototype.ValueTypeName="color";var rc=class extends Tn{};rc.prototype.ValueTypeName="number";var ac=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ee.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends Tn{InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Tn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Ma;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Tn{};oc.prototype.ValueTypeName="vector";var ma={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},lc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Hv=new lc,Ba=class{constructor(t){this.manager=t!==void 0?t:Hv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},gu=class extends Sr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ko=new Tt,vu=new D,xu=new D,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ko),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yu=new Tt,hr=new D,$o=new D,cc=class extends za{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),i.position.copy(hr),$o.copy(i.position),$o.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt($o),i.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu)}},_u=class extends Sr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hc=class extends za{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mu=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hn=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bu=class extends Ba{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ma.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ma.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),ma.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});ma.add(t,l),r.manager.itemStart(t)}};var bc="\\[\\]\\.:\\/",Vv=new RegExp("["+bc+"]","g"),Sc="[^"+bc+"]",Gv="[^"+bc.replace("\\.","")+"]",Wv=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Xv=/(WCOD+)?/.source.replace("WCOD",Gv),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),Kv=new RegExp("^"+Wv+Xv+jv+Yv+"$"),$v=["material","materials","bones","map"],uc=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vv,"")}static parseTrackName(t){let e=Kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$v.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=uc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dx=new Float32Array(1);var Su=class extends Os{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Eu=new Tt,wu=class{constructor(t,e,i=0,s=1/0){this.ray=new vr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,i=[]){return fc(t,this,i,e),i.sort(Tu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)fc(t[s],this,i,e);return i.sort(Tu),i}};function Tu(n,t){return n.distance-t.distance}function fc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)fc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Zv=9.4,li=1/120,Jv=.6,Qv=5,wr=new D,$u=new Ee,px=new Tt,Xa=class{constructor(t,e=0){this.mark=e,this.over=0,this.t=0,this.klart=!1,this.s=t.map(i=>{let s=i.punkter.length/3,r=new Float32Array(s*3),a=i.mitt.clone().applyMatrix4(i.M),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9],c=0,h=0,u=0,f=0,d=0,g=0;for(let y=0;y<s;y++){wr.fromArray(i.punkter,y*3).applyMatrix4(i.M).sub(a);let{x:I,y:E,z:R}=wr;r.set([I,E,R],y*3),c+=E*E+R*R,h+=I*I+R*R,u+=I*I+E*E,f-=I*E,d-=I*R,g-=E*R,[I,E,R].forEach((T,b)=>{o[b]=Math.min(o[b],T),l[b]=Math.max(l[b],T)})}let v=l.map((y,I)=>Math.max(.02,(y-o[I])/2)).sort((y,I)=>y-I),m=Math.max(.004,v[0]*v[1]*v[2]*8),p=.52*m/s,x=4e-4*m,_=[c*p+x,f*p,d*p,f*p,h*p+x,g*p,d*p,g*p,u*p+x];return{M:new Tt().makeTranslation(-a.x,-a.y,-a.z).multiply(i.M),a:r,n:s,p:a,q:new Ee,v:i.v.clone(),w:i.w.clone(),m,im:1/m,I:t1(_),W:new Float32Array(9),r:Math.min(v[1],v[0]*1.5)*.92,R:new Float32Array(9),lugn:0,b:new Float32Array(s*3)}})}steg(t){if(!this.klart)for(this.over+=Math.min(t,.06);this.over>=li;)this.over-=li,this.ett()}fardigt(){for(let t=0;t<360&&!this.klart;t++)this.ett();this.klart=!0}ett(){let t=this.s,e=this.mark;this.t+=li;let i=[];for(let r of t){r.v.y-=Zv*li,r.v.multiplyScalar(1-.25*li),r.w.multiplyScalar(1-1.1*li),qv(r);let a=0;for(let o=0;o<r.n;o++){let l=o*3,c=r.b[l],h=r.b[l+1],u=r.b[l+2],f=r.p.y+h-e;f<.004&&(i.push({s:r,x:c,y:h,z:u,d:f,jn:0,jx:0,jz:0,e:Wa(r,c,h,u,1)}),a=1)}r.lag=a}for(let r=0;r<t.length;r++)for(let a=r+1;a<t.length;a++){let o=t[r],l=t[a],c=l.p.x-o.p.x,h=l.p.y-o.p.y,u=l.p.z-o.p.z,f=o.r+l.r,d=c*c+h*h+u*u;if(d>f*f||d<1e-8)continue;let g=Math.sqrt(d),v=c/g,m=h/g,p=u/g,x=(l.v.x-o.v.x)*v+(l.v.y-o.v.y)*m+(l.v.z-o.v.z)*p,_=Math.min(1.6,(f-g)*14);if(x>_)continue;let y=(_-x)/(o.im+l.im)*.6;o.v.addScaledVector(wr.set(v,m,p),-y*o.im),l.v.addScaledVector(wr,y*l.im)}for(let r=0;r<Qv;r++)for(let a of i){let{s:o,x:l,y:c,z:h}=a,u=Wa(o,l,c,h,1),d=((a.e<-.9?-a.e*.26:Math.min(1.2,Math.max(0,-a.d-.004)*16))-u)/Ec(o,l,c,h,0,1,0),g=a.jn;a.jn=Math.max(0,g+d),d=a.jn-g,wc(o,l,c,h,0,d,0);let v=Jv*a.jn,m=Wa(o,l,c,h,0),p=-m/Ec(o,l,c,h,1,0,0);g=a.jx,a.jx=Math.max(-v,Math.min(v,g+p)),wc(o,l,c,h,a.jx-g,0,0),m=Wa(o,l,c,h,2),p=-m/Ec(o,l,c,h,0,0,1),g=a.jz,a.jz=Math.max(-v,Math.min(v,g+p)),wc(o,l,c,h,0,0,a.jz-g)}let s=!0;for(let r of t){let a=r.v.lengthSq()+r.w.lengthSq()*.02;if(r.lugn=r.lag&&a<.02?r.lugn+li:0,r.lugn>.22){r.v.set(0,0,0),r.w.set(0,0,0);continue}s=!1,r.p.addScaledVector(r.v,li);let o=r.w.length()*li;o>1e-6&&($u.setFromAxisAngle(wr.copy(r.w).normalize(),o),r.q.premultiply($u).normalize()),r.p.y<e+.01&&(r.p.y=e+.01)}(s||this.t>7)&&(this.klart=!0)}matris(t,e){let i=this.s[t];return e.makeRotationFromQuaternion(i.q).setPosition(i.p).multiply(i.M)}};function qv(n){let t=n.q,e=t.x,i=t.y,s=t.z,r=t.w,a=n.R;a[0]=1-2*(i*i+s*s),a[1]=2*(e*i-r*s),a[2]=2*(e*s+r*i),a[3]=2*(e*i+r*s),a[4]=1-2*(e*e+s*s),a[5]=2*(i*s-r*e),a[6]=2*(e*s-r*i),a[7]=2*(i*s+r*e),a[8]=1-2*(e*e+i*i);let o=n.a,l=n.b;for(let u=0;u<o.length;u+=3){let f=o[u],d=o[u+1],g=o[u+2];l[u]=a[0]*f+a[1]*d+a[2]*g,l[u+1]=a[3]*f+a[4]*d+a[5]*g,l[u+2]=a[6]*f+a[7]*d+a[8]*g}let c=n.I,h=n.W;for(let u=0;u<3;u++)for(let f=0;f<3;f++){let d=0;for(let g=0;g<3;g++)for(let v=0;v<3;v++)d+=a[u*3+g]*c[g*3+v]*a[f*3+v];h[u*3+f]=d}}var Wa=(n,t,e,i,s)=>s===0?n.v.x+n.w.y*i-n.w.z*e:s===1?n.v.y+n.w.z*t-n.w.x*i:n.v.z+n.w.x*e-n.w.y*t;function Ec(n,t,e,i,s,r,a){let o=e*a-i*r,l=i*s-t*a,c=t*r-e*s,h=n.W,u=h[0]*o+h[1]*l+h[2]*c,f=h[3]*o+h[4]*l+h[5]*c,d=h[6]*o+h[7]*l+h[8]*c;return n.im+(f*i-d*e)*s+(d*t-u*i)*r+(u*e-f*t)*a}function wc(n,t,e,i,s,r,a){n.v.x+=s*n.im,n.v.y+=r*n.im,n.v.z+=a*n.im;let o=e*a-i*r,l=i*s-t*a,c=t*r-e*s,h=n.W;n.w.x+=h[0]*o+h[1]*l+h[2]*c,n.w.y+=h[3]*o+h[4]*l+h[5]*c,n.w.z+=h[6]*o+h[7]*l+h[8]*c}function t1(n){let[t,e,i,s,r,a,o,l,c]=n,h=r*c-a*l,u=a*o-s*c,f=s*l-r*o,d=1/(t*h+e*u+i*f);return[h*d,(i*l-e*c)*d,(e*a-i*r)*d,u*d,(t*c-i*o)*d,(i*s-t*a)*d,f*d,(e*o-t*l)*d,(t*r-e*s)*d]}var{sin:hi,cos:Tc,PI:ci,exp:gx}=Math,Zu=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Gt=n=>(n=Zu(n),n*n*(3-2*n)),le=(n,t,e)=>{let i=(e-n)/(t-n);return i>0&&i<1?4*i*(1-i):0},ja=(n,t,e,i)=>Gt((i-n)/(t-n))*(1-Gt((i-t)/(e-t))),e1={rullsten:"hopp",sot:"nave",hall:"hopp",granit:"kasta",marmor:"snurr",droppsten:"hopp",pelare:"dunder",arg:"nave",jarn:"ring",narrguld:"hopp",fossil:"piruett",lapis:"hopp",rosen:"snurr",geod:"nave",is:"snurr",amber:"hopp",sulfur:"blom",opal:"volt",guldader:"dunder",emerald:"hopp",vismut:"nave",svartglas:"snurr",vulkan:"dunder",jade:"poppa",rubin:"dunder",nedslag:"loop",fulgurit:"hopp",brilliant:"snurr",safir:"vag",uran:"atom",moonstone:"snurr",stjarnsafir:"stjarna",norrsken:"hopp",saturnit:"snurr",komet:"loop",tomrum:"hopp",gryning:"hopp",kollaps:"virvel"},n1={hopp:2.15,nave:2.15,dunder:2.45,snurr:2.25,kasta:2.2,ring:2.3,atom:2.3,blom:2.2,poppa:2.1,volt:1.9,piruett:2,loop:1.9,stjarna:2.2,vag:2.3,virvel:2.3};function Ju(n,t,e,i){let s=e1[n.id]||"hopp",r=n.b,a=!n.S.svav,o=n1[s],l={vis:s,pose:"sta",eld:0,tur:null,klar:e>o},c=e-i,h=m=>c<m&&e>=m,u=ja(0,.2,.36,e),f=1-Gt((e-o+.55)/.5),d=(m,p)=>{a&&h(m)&&(n.studs(-2.6*p),n.tramp=(n.tramp||0)+1)},g=n.id==="gryning"||n.id==="rubin",v=(m,p)=>{for(let x of n.B.armar){let _=Math.sign(n.B.led[x].x)||1;n.r[x*3+2]+=_*m,n.r[x*3]-=p}};if(n.huk=.85*u,l.eld=Math.max(.35*Gt(e/.25),Gt((e-.24)/.14))*f,s==="hopp"||s==="nave"){let m=s==="nave",p=a?1:.8,x=le(.3,.82,e),_=le(.95,1.38,e);if(n.hopp+=((m?.24:.36)*x+(m?.24:.25)*_)*p,n.luft=Math.max(x,.8*_),n.huk+=.55*ja(.8,.87,1,e)+.5*ja(1.36,1.44,1.66,e),d(.82,1),d(1.38,.8),r.rx+=.17*u-.05*Gt((e-.26)/.12)*f,v(-.03*u,-.45*u),l.eld*=.62+.38*Math.max(x,_),l.pose=e<.22&&g?"LADDA":e<.22||e>1.62?"sta":m?e<.86?"NAVA":"NAVB":e>.78&&e<.92?"JUBNER":"JUBEL",m){let y=(Gt((e-.24)/.2)*(1-Gt((e-.8)/.2))-Gt((e-.86)/.2)*f)*(n.S.slar==="H"?-1:1);r.ry+=.24*y,r.rz+=.07*y}}else if(s==="dunder"){let m=n.g>.35,p=Gt((e-.26)/.14)*(1-Gt((e-.98)/.1));n.hopp+=.13*le(.3,.62,e)+.1*le(.94,1.13,e),n.luft=.5*le(.3,.62,e),n.huk+=m?0:.8*ja(1.06,1.16,1.52,e),d(.62,.7),r.rx+=.18*u,v(0,-.4*u),r.rz+=hi(e*44)*.014*p,n.oka+=.03*p,l.pose=e<.24&&g?"LADDA":e<.24||e>1.95?"sta":e<1.02||m?"JUBEL":e<1.4?"DUNS":"KRAFT",h(1.14)&&!m&&(n.studs(-4.2),a&&(n.tramp=(n.tramp||0)+1),n.strid?.skaka(.45))}else if(s==="snurr"){let m=Gt((e-.26)/.42)*(1-Gt((e-1.3)/.55));n.hopp+=a?.16*le(.3,.8,e)+.12*le(.92,1.3,e):.36*m-.06*u,n.luft=a?le(.3,.8,e):0,a&&(d(.8,.8),d(1.3,.6)),r.rx+=.1*u,v(-.06*u,-.2*u),l.pose=e<.2||e>1.55?"sta":e<.95?"VINGE":"JUBEL",l.tur={vrid:2*ci*Gt((e-.24)/1.1),rull:0,f:0,y:0}}else if(s==="kasta"||s==="poppa"||s==="ring"||s==="blom")if(l.pose=e<.16||e>o-.45?"sta":"JUBEL",s==="kasta")n.hopp+=.1*le(.98,1.22,e),r.rx+=.1*u,d(1.08,.9),d(1.62,.6);else if(s==="poppa")n.hopp+=.36*le(.26,.76,e)+.22*le(.86,1.26,e),r.rz+=.18*hi((e-.26)*6.5)*Gt((e-.24)/.1)*(1-Gt((e-1.2)/.3)),d(.76,.8),d(1.26,.6);else if(s==="ring"){let m=Gt((e-.22)/.4)*f;n.hopp+=a?.22*le(.3,.76,e)+.15*le(.9,1.26,e):.3*m,a&&(d(.76,.8),d(1.26,.6))}else{let m=Gt((e-.24)/.4)*(1-Gt((e-1.3)/.6));n.hopp+=.3*m,l.tur={vrid:2*ci*Gt((e-.26)/1.2),rull:0,f:0,y:0}}else if(s==="volt")n.hopp+=.7*le(.28,.98,e)+.16*le(1.1,1.44,e),d(.98,1),d(1.44,.6),l.tur={vrid:0,rull:-2*ci*Gt((e-.28)/.7),f:0,y:0},r.rx+=.12*u;else if(s==="piruett")n.hopp+=.42*le(.28,.86,e)+.18*le(1.02,1.38,e),d(.86,1),d(1.38,.6),l.tur={vrid:2*ci*Gt((e-.26)/.64),rull:0,f:0,y:0},r.rx+=.16*u-.1*le(1.02,1.38,e);else if(s==="loop"){let m=Zu((e-.24)/1.06),p=2*ci*(m-.1*hi(2*ci*m)/1),x=.52;l.tur={vrid:0,rull:-p,f:x*hi(p)-.1*u,y:x*(1-Tc(p))-.05*u}}else if(s==="stjarna"){let m=Gt((e-.22)/.4)*(1-Gt((e-1.25)/.7));t.m.v+=i*15*m,n.hopp+=.42*m}else if(s==="atom"){let m=Gt((e-.18)/.4)*(1-Gt((e-1.3)/.75));t.m.w=(t.m.w||0)+i*11*m,n.hopp+=.34*m,r.rz+=.1*hi(e*5.2)*m}else if(s==="vag"){let m=t.m;(e<=.1||m.jp===void 0)&&(m.jp=m.p);let p=Math.floor(m.jp)+(m.jp-Math.floor(m.jp)>.3?1.5:.5);e>.1&&e<1.75&&(m.p=m.jp+(p-m.jp)*Gt((e-.1)/1.05));let x=Gt((e-.86)/.34)*(1-Gt((e-1.62)/.6));r.s=1+.24*x-.05*u,n.hopp+=(r.s-1)*n.B.mitt.y,l.eld*=.45+.55*x}else if(s==="virvel"){let m=Gt((e-.18)/.35)*(1-Gt((e-1.25)/.8));t.m.w=(t.m.w||0)+i*11*m,n.hopp+=.26*le(.3,.86,e)+.18*le(1,1.42,e),n.luft=le(.3,.86,e),n.oka+=.05*m,d(.86,1),d(1.42,.7)}return n.huk*=1-n.g,n.luft=(n.luft||0)*(1-n.g),l}function Qu(n,t,e,i,s,r,a){if(a.o.set(0,0,0),a.v=0,a.kring="x",n==="ring"){let o=4*ci*Gt((t-.18)/1.62),l=Gt((t-.18)/.35)*(1-Gt((t-1.42)/.45)),c=1+.24*l,h=e.x-i.x,u=e.z-i.z;a.o.set((h*Tc(o)+u*hi(o))*c-h,.2*l,(u*Tc(o)-h*hi(o))*c-u),a.v=o,a.kring="y"}else if(n==="kasta"){let o=s===1;a.o.y=o?.92*le(.24,1.08,t)+.36*le(1.14,1.62,t):.34*le(.3+.05*s,.8+.05*s,t)+.18*le(1.1+.05*s,1.46+.05*s,t),a.v=o?2*ci*Gt((t-.3)/.72):0}else if(n==="poppa"){let o=t-.2-.055*(s*5%r);a.o.y=1.05*(.72+.28*hi(s*2.3))*le(0,.8,o)+.46*le(.84,1.34,o),a.v=2*ci*Gt(o/.8)*(s%2?1:-1)}else if(n==="blom"){let o=Gt((t-.24)/.3)*(1-Gt((t-1.15)/.55)),l=e.x-i.x,c=e.y-i.y,h=Math.hypot(l,c)||1;a.o.set(l/h*.3*o,c/h*.22*o+.06*o,.1*o*hi(s*2.1))}return a}var vn=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Ya=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Ka=Math.PI,qu=Math.sin,Nt=()=>new D,ui={sta:{tid:.28},vakt:{tid:.26,a:[.75,.42,-.42,.55],b:[.75,.74,.06,-.1],lut:.05,vrid:-.04},HUGG:{tid:.15,a:[1,-.66,.4,.52],b:[.85,.8,.02,-.05],lut:-.12,vrid:-.34,ner:.05},SLAG:{slag:.105,a:[1,0,0,0],mal:1,b:[.8,-.4,-.45,-.25],lut:.24,vrid:.5,fram:.08,nave:1.2},KROSS:{tid:.18,a:[1,-.22,.94,.3],b:[1,.02,.98,-.14],lut:-.16,nave:1.1},NER:{slag:.105,a:[1,0,-.1,.17],b:[1,0,-.1,-.17],mal:2,lut:.38,nave:1.18},SKOLD:{tid:.15,a:[1,.66,.26,.2],b:[1,.7,.04,-.08],lut:-.04,ner:.04},nere:{tid:.5,a:[.4,.1,-.98,.1],b:[.4,.1,-.98,-.1],lut:.32,ner:.06},JUBEL:{tid:.19,egen:1,a:[1,.06,.84,.56],b:[1,.06,.84,.56],lut:-.1,nave:1.12},LADDA:{tid:.18,egen:1,a:[1,.12,-.55,.6],b:[1,.12,-.55,.6],lut:.06},JUBNER:{tid:.13,egen:1,a:[1,.22,.42,.78],b:[1,.22,.42,.78],lut:.04,nave:1.06},NAVA:{tid:.19,egen:1,a:[1,.1,.97,.24],b:[.85,.42,-.34,.5],lut:-.08,nave:1.14},NAVB:{tid:.19,egen:1,a:[.85,.42,-.34,.5],b:[1,.1,.97,.24],lut:-.08,nave:1.14},DUNS:{slag:.12,egen:1,a:[1,.55,-.66,.36],b:[1,.55,-.66,.36],lut:.42,nave:1.16},KRAFT:{tid:.26,egen:1,a:[.9,.22,.18,.92],b:[.9,.22,.18,.92],lut:-.06,nave:1.08},VINGE:{tid:.24,egen:1,a:[1,0,.42,.92],b:[1,0,.42,.92],lut:-.04,nave:1.06}},Tr=Object.keys(ui),Vs=(n,t)=>t.map(e=>Array.isArray(e)?e.map(i=>i+n):e+n),we=(...n)=>({V:Vs("V",n),H:Vs("H",n)}),$a=(n,t,e)=>Array.from({length:Math.abs(e-t)+1},(i,s)=>n+(t<e?t+s:t-s)),i1={rullsten:{V:Vs("V",$a("kula",0,4)),H:Vs("H",$a("kula",0,5))},sot:we("arm0","arm1","arm2","arm3","hand"),hall:{...we("over","mitt","nedre","ben"),ben:1},granit:{kast:["axelV","huvud","axelH"],ett:["axelV"],rack:1.7},marmor:we("arm"),droppsten:{...we("axel","over","hand"),ben:1},pelare:we("axel","over","nedre","hand"),arg:we("axel","over","nedre"),jarn:{kast:["bage1V","bage0V","bage1H","bage0H"],ett:["bage1V","bage0V"],rack:1.6,platt:1},narrguld:we("arm0","arm1","arm2","arm3","hand"),fossil:{stil:"klubba",fot:"fot",rack:1.62},lapis:{...we("axel","over","nedre","hand"),ben:1},rosen:{...we("arm","nedre"),langt:1.9},geod:{V:["axelV","overV",["nedreV","naveV","karnaV","naveVb"]],H:["axelH","overH",["nedreH","naveH"]]},is:we("axel","over","nedre","hand"),amber:we("leda","over","ledb","nedre","ledc","dropp"),sulfur:{kast:["k1","k3","k5","k0","k2","k4"],ett:["k1","k3","k5","k4"],rack:1.62},opal:{stil:"rulla",rack:1.02},guldader:we("axel","over","nedre","hand"),emerald:we("axel","over","nedre","hand"),vismut:we("steg0","steg1","steg2","steg3","steg4","hand"),svartglas:{...we("axel","over","nedre"),sker:1},vulkan:{...we("axel","over","nedre","hand"),slar:"H"},jade:{kast:["kula6","kula4","kula7","kula5","kula1","kula0","kula2","kula3"],ett:["kula6","kula4","kula7","kula5"],rack:1.7},rubin:we("axel","over","nedre","hand"),nedslag:{stil:"dyk",nos:"huvud",rack:1.25,still:1},fulgurit:we("axel","over","under","hand"),brilliant:we("lank0","lank1","lank2","lank3","lank4","hand"),safir:{stil:"vag",rack:1.22,vrid:-.5,hel:["bal","huvud","fot","skum"]},uran:{kast:["sten3","sten1","sten5","sten0","sten4","sten2"],ett:["sten3","sten1","sten5"],rack:1.66},moonstone:we("mane0","mane1","mane2","mane3","mane4"),stjarnsafir:{stil:"snurra",rack:1.12},norrsken:{V:["armV0","armV1","armV2"],H:["armH0","armH1","armH2"],sker:1,langt:1.35},saturnit:we("mane0","mane1","mane2","mane3","mane4","mane5"),komet:{stil:"dyk",nos:"huvud",rack:1.05},tomrum:{V:["berg5","berg4","berg3","berg2","berg1","berg0"],H:["berg7","berg8","berg11","berg12","berg13","berg14"],ben:1,bort:["hal"]},gryning:we("axel","over","nedre","hand0","hand1"),kollaps:{V:Vs("V",[...$a("spiral",0,5),"hand","spets"]),H:Vs("H",[...$a("spiral",0,5),"hand","spets"]),ben:1}},s1=Nt(),r1=Nt(),qi=Nt(),Hn=Nt(),a1=Nt(),o1=Nt(),l1=Nt(),ke=Nt(),me=Nt(),Ar=Nt(),Pi=Nt(),tf=Nt(),ts=new Ee,ef=new Ee,c1=new Ee,An=new Tt,Rn=new Tt,h1=Nt().set(-1,0,0),u1=Nt().set(0,1,0),_x=Nt(),Mx=new Ee;function Ac(n,t,e,i){let s=Math.acos(vn(n.dot(t),-1,1)),r=Math.sin(s);return r<.001?i.copy(s>1.5&&e<.5?n:t):i.set(0,0,0).addScaledVector(n,Math.sin((1-e)*s)/r).addScaledVector(t,Math.sin(e*s)/r)}function nf(n,t){if(!t)return null;let e=t.map(h=>(Array.isArray(h)?h:[h]).map(u=>n.nr[u]).filter(u=>u!==void 0)).filter(h=>h.length),i=e.length;if(!i)return null;let s=e.map(h=>n.lada[h[0]].mitt),r=e.map((h,u)=>{let f=Nt();return i>1?f.copy(s[Math.min(i-1,u+1)]).sub(s[Math.max(0,u-1)]):f.copy(s[0]).sub(n.led[h[0]]),f.length()<.08&&f.set(Math.sign(s[u].x)||1,-.6,0),f.normalize()}),a=[],o=[];e.forEach((h,u)=>{let f=1e9,d=-1e9;for(let g of h){let v=n.stod[g];for(let m=0;m<v.length;m+=3){let p=(v[m]+n.led[g].x-s[u].x)*r[u].x+(v[m+1]+n.led[g].y-s[u].y)*r[u].y+(v[m+2]+n.led[g].z-s[u].z)*r[u].z;f=Math.min(f,p),d=Math.max(d,p)}}a.push((d-f)/2),o.push((d+f)/2)});let l=e.map((h,u)=>u?Math.max(-.6*Math.min(a[u],a[u-1]),s[u].distanceTo(s[u-1])-a[u]-a[u-1]):0),c=a.reduce((h,u,f)=>h+2*u+l[f],0);return{g:e,n:i,t:r,h:a,o,glapp:l,L:c,c:e.map(Nt),r:e.map(Nt),vikt:l.map((h,u)=>u||i===1?1:.55)}}var Za=class{constructor(t){let e=t.B,i=e.n,s=this.S=i1[t.id]||{};this.c=t,this.n=i,t.strid=this;let r=s.slar==="H"?["H","V"]:["V","H"];this.A=nf(e,s[r[0]]),this.B=nf(e,s[r[1]]),this.pose="sta",this.w=Object.fromEntries(Tr.map(a=>[a,a==="sta"?1:0])),this.w0={...this.w},this.pt=0,this.nr=1,this.e=1,this.th=.65,this.sk=1,this.mal=Nt().set(1,1.1,.1),this.lut=0,this.f=Nt(),this.kh=Nt(),this.v=Nt(),this.flyg=Nt(),this.snurr=0,this.snurrV=0,this.t=0,this.ras=null,this.rasT=0,this.D=new Float32Array(i*3),this.V=new Float32Array(i*3),this.R=new Float32Array(i*3),this.O=new Float32Array(i*3),this.lugn=!0,this.kast=(s.kast||[]).map((a,o)=>({i:e.nr[a],j:o,ett:(s.ett||s.kast).indexOf(a),o:Nt(),o0:Nt(),v:0,ax:Nt().set(Math.sin(o*2.1),Math.cos(o*1.3),Math.sin(o*3.7+1)).normalize()})).filter(a=>a.i!==void 0),this.hel=new Set((s.hel||[]).map(a=>e.nr[a])),this.karna=new D(e.mitt.x,t.S.karna??e.mitt.y,0),this.nos=s.nos?e.nr[s.nos]:-1,this.fot=s.fot?e.lada[e.nr[s.fot]].mitt.clone().setY(0):null,this.vatten=0}hall(t){if(t!==this.pose){this.pose=t,this.pt=0,this.nr++,this.e=0,Object.assign(this.w0,this.w);for(let e of this.kast)e.o0.copy(e.o)}}hit(t,e,i,s=0){let r=s?1:1/this.sk;return Nt().copy(this.f).multiplyScalar(t*r).addScaledVector(this.kh,i*r).setY(e*r)}fronten(t,e){let i=this.c,s=i.B,r=i.info.skala,a=new Set(this.S.ben?[]:[...this.A?.g.flat()||[],...this.B?.g.flat()||[]]),o=0;for(let l=0;l<this.n;l++){if(a.has(l)||s.los[l]||s.ligger[l])continue;let c=i.delM[l].matrixWorld.elements,h=s.stod[l],u=s.led[l];for(let f=0;f<h.length;f+=3){let d=(h[f]+u.x)/r,g=(h[f+1]+u.y)/r,v=(h[f+2]+u.z)/r,m=c[1]*d+c[5]*g+c[9]*v+c[13];m<.35||m>1.75||(o=Math.max(o,(c[0]*d+c[4]*g+c[8]*v+c[12]-t)*e))}}return o}get stangd(){return this.w.HUGG+this.w.SLAG+this.w.KROSS+this.w.NER+this.w.SKOLD>.4}stot(t,e,i=1){let{c:s,V:r,O:a}=this,o=s.B;this.lugn=!1;for(let l=0;l<this.n;l++){this.mitten(l,ke),me.copy(ke).sub(t);let c=me.length(),h=i*(.35+1.15*Math.exp(-c*c/.9))*(o.los[l]?1.3:1)*(.75+.5*Math.random())*(this.hel.has(l)?.12:1);me.multiplyScalar(1/Math.max(c,.25));let u=l*3;r[u]+=(e.x*2.7+me.x*3.2+(Math.random()-.5)*1.6)*h,r[u+1]+=(e.y*2.7+me.y*3+.9+(Math.random()-.5)*1.4)*h,r[u+2]+=(e.z*2.7+me.z*3.2+(Math.random()-.5)*1.8)*h;for(let f=0;f<3;f++)a[u+f]+=(Math.random()-.5)*15*h}}skaka(t=1){let{V:e,O:i}=this;this.lugn=!1;for(let s=0;s<this.n;s++){this.mitten(s,ke);let r=t*(this.hel.has(s)?.1:1)*(.4+.5*ke.y),a=s*3;e[a]+=(Math.random()-.5)*1.2*r+ke.x*.8*r,e[a+1]+=(1.3+Math.random()*1)*r,e[a+2]+=(Math.random()-.5)*1.2*r;for(let o=0;o<3;o++)i[a+o]+=(Math.random()-.5)*5*r}}mitten(t,e){let i=this.c.B,s=i.lada[t].mitt,r=i.led[t];return this.G&&!this.c.B.ligger[t]?e.copy(this.senast[t]):e.copy(s)}fore(t,e){this.ras&&this.ras.steg(e),this.t+=e;let{w:i,S:s,c:r}=this,a=ui[this.pose];this.pt+=e;let o=vn(this.pt/(a.slag?this.slagtid||a.slag:this.lyfttid&&this.pose==="HUGG"?this.lyfttid:a.tid)),l=this.e=a.slag?Math.pow(o,1.6):o*o*(3-2*o);for(let c of Tr)i[c]=this.w0[c]*(1-l)+(c===this.pose?l:0);if(s.stil==="vag"&&this.ras){let c=t.m,h=Math.floor(c.p);this.lagd??(this.lagd=h+(c.p-h>.82?1.8:.8)),c.p=Ya(c.p,this.lagd,6,e),r.vagfas=c.p}else if(s.stil==="vag"&&this.jub)this.vatten=null,r.vagfas=t.m.p;else if(s.stil==="vag"){let c=t.m,h=Math.floor(c.p),u=c.p-h,f=i.HUGG>.5?.46:i.SLAG>.3?.665:i.KROSS>.5?.5:i.NER>.3?.7:null;this.vatten=f,f!==null?c.p=u>f+.12?c.p+e*1.6:Ya(c.p,h+f,this.pose==="SLAG"||this.pose==="NER"?26:9,e):u>.56&&(c.p+=e*.85),r.vagfas=c.p}this.nos>=0&&r.id==="komet"&&t.R("is0",0,0,-1.15*(i.SLAG+i.NER)-.55*(i.HUGG+i.KROSS)),s.stil==="snurra"&&(t.m.v+=e*(i.HUGG*-5+i.SLAG*30+i.KROSS*9+i.NER*34))}efter(t,e,i){this.dt=i;let{c:s,S:r,w:a,n:o,f:l,kh:c,karna:h}=this,u=s.B;this.G=t,this.senast||(this.senast=Array.from({length:o},Nt)),l.set(Math.cos(this.th),0,Math.sin(this.th)),c.set(-Math.sin(this.th),0,Math.cos(this.th));let f=0,d=0,g=0,v=0;for(let j of Tr){let q=ui[j],et=a[j];f+=et*(q.lut||0),d+=et*(q.vrid||0),g+=et*(q.ner||0),v+=et*(q.fram||0)}let m=this.T||(this.T=Nt());m.copy(l).multiplyScalar(this.mal.x).addScaledVector(c,this.mal.z),m.y+=this.mal.y,m.multiplyScalar(1/this.sk);let p=a.SLAG+a.NER,x=An.identity(),_=!s.S.svav,y=tf.copy(this.fot||h);!this.fot&&_&&r.stil!=="rulla"&&(y.y=0);let I=0;this.flygmal||(this.flygmal=Nt());let E=this.flygmal.set(0,0,0);if(r.stil==="klubba")f=-.34*a.HUGG+1.02*a.SLAG-.42*a.KROSS+1.1*a.NER-.1*a.SKOLD+.05*a.vakt+.45*a.nere,d*=.35;else if(r.stil==="rulla"){let j=this.pose==="HUGG"?-9:this.pose==="SLAG"?30:this.pose==="KROSS"?13:this.pose==="NER"?20:null;if(j!==null)this.snurrV=Ya(this.snurrV,j,9,i);else{this.snurrV=Ya(this.snurrV,0,9,i);let q=Math.round(this.snurr/(2*Ka))*2*Ka;this.snurr+=(q-this.snurr)*(1-Math.exp(-6*i))}this.snurr+=this.snurrV*i,I=this.snurr,f=0,d=0,E.addScaledVector(l,-.12*a.HUGG+.1*p)}else r.stil==="snurra"?(f*=.5,d=-.3*(a.HUGG+a.KROSS)-.15*p,E.addScaledVector(l,-.3*a.HUGG+.12*p),E.y+=.15*a.HUGG-.3*a.SLAG+.35*a.KROSS-.45*a.NER):r.stil==="dyk"?(f=s.id==="komet"?.25*a.HUGG+1.05*a.SLAG+.1*a.KROSS+1.25*a.NER:.3*(1-a.sta-a.nere)-.25*a.HUGG-.05*a.SLAG-.4*a.KROSS-.35*a.NER,d*=.2,E.addScaledVector(l,-.45*a.HUGG-.2*a.KROSS),E.y+=.45*a.HUGG+.6*a.KROSS,p>.02&&(this.nosen||(this.nosen=Nt()),E.addScaledVector(ke.copy(m).sub(this.nosen).clampLength(0,1.5),p))):r.stil==="vag"?(f=-.1*a.HUGG+.06*a.SLAG-.12*a.KROSS+.05*a.NER,d=0,E.addScaledVector(l,-.12*a.HUGG+.22*p)):this.kast.length&&(f*=.8,d*=.5);this.flyg.lerp(E,1-Math.exp(-(ui[this.pose].slag?95:14)*i));let R=f+this.lut+(r.stil==="dyk"||r.stil==="klubba",0);x.makeTranslation(y.x+l.x*v+this.flyg.x,y.y+this.flyg.y-g,y.z+l.z*v+this.flyg.z),R&&x.multiply(Rn.makeRotationAxis(ke.copy(c).negate(),R));let T=d+(r.vrid||0)*(this.vand??1)*(s.sned??1);T&&x.multiply(Rn.makeRotationY(T)),I&&x.multiply(Rn.makeRotationAxis(ke.copy(c).negate(),I)),x.multiply(Rn.makeTranslation(-y.x,-y.y,-y.z)),e.premultiply(x);for(let j=0;j<o;j++)u.ligger[j]||t[j].premultiply(x);if(this.nos>=0){let j=u.lada[this.nos].mitt,q=u.led[this.nos];this.nosen||(this.nosen=Nt()),this.nosen.set(j.x-q.x,j.y-q.y,j.z-q.z).applyMatrix4(t[this.nos]).sub(this.flyg)}let b=this.arm(this.A,t,"a",m,i),M=this.arm(this.B,t,"b",m,i),P=1e3,k=1e3,A=1e3,L=this.A?.alla,H=this.B?.alla;for(let j=0;j<o;j++)if(u.fast[j]){let q=t[j].elements,et=u.stod[j],mt=1e3;for(let Xt=0;Xt<et.length;Xt+=3)mt=Math.min(mt,q[1]*et[Xt]+q[5]*et[Xt+1]+q[9]*et[Xt+2]+q[13]);L?.has(j)?k=Math.min(k,mt):H?.has(j)?A=Math.min(A,mt):P=Math.min(P,mt)}let B=(j,q)=>{let et=vn(q/.5),mt=et*et*(3-2*et);return j>P?1e3:j+(P>900?1e3:P-j)*mt};r.stil!=="snurra"?P=Math.min(P,B(k,b),B(A,M)):P=Math.min(P,k,A),r.stil==="vag"&&(P=.02),r.stil==="snurra"&&(this.varv||(this.varv=Math.max(...u.stod.flatMap((j,q)=>{let et=[];if(u.fast[q])for(let mt=0;mt<j.length;mt+=3)et.push(Math.hypot(j[mt]+u.led[q].x-h.x,j[mt+1]+u.led[q].y-h.y));return et}))),P=ke.copy(h).applyMatrix4(e).y-this.varv*.97);let K=-P+(s.hopp||0)+(s.sprang||0)+((s.flyger||s.rest>.001)&&s.rest||0)+(s.b.y||0),G=P>900?0:_&&!r.stil?r.ben?Math.max(0,K):K:Math.max(0,.02-P);if(G){e.elements[13]+=G;for(let j=0;j<o;j++)u.ligger[j]||(t[j].elements[13]+=G)}b>.001?this.stracka(this.A,t,b,this.ta,p):this.A&&(this.A.nyss=!0),M>.001?this.stracka(this.B,t,M,this.tb,a.NER):this.B&&(this.B.nyss=!0);for(let j of this.kast)u.ligger[j.i]||this.kasta(j,t[j.i],u.lada[j.i].mitt,u.led[j.i],m,i,t);this.lugn||this.fjadra(i);for(let j=0;j<o;j++)u.ligger[j]||this.lagg(j,t[j]);this.vand_(t,e,i);for(let j=0;j<o;j++){let q=u.lada[j].mitt,et=u.led[j];this.senast[j].set(q.x-et.x,q.y-et.y,q.z-et.z).applyMatrix4(t[j])}}vand_(t,e,i){let s=this.turmal,r=this.tur;if(s)r=this.tur||(this.tur={vrid:0,rull:0,f:0,y:0}),Object.assign(r,s);else if(r){let f=1-Math.exp(-9*i);for(let d of["vrid","rull"])r[d]+=(Math.round(r[d]/(2*Ka))*2*Ka-r[d])*f;if(r.f-=r.f*f,r.y-=r.y*f,Math.abs(qu(r.vrid))+Math.abs(qu(r.rull))+Math.abs(r.f)+Math.abs(r.y)<.001){this.tur=null;return}}if(!r)return;let{f:a,kh:o}=this,l=(this.turk||(this.turk=Nt())).copy(this.karna).applyMatrix4(e),c=this.c.B,h=An.makeTranslation(l.x+a.x*r.f,l.y+r.y,l.z+a.z*r.f);r.vrid&&h.multiply(Rn.makeRotationY(r.vrid));let u=(this.turL||(this.turL=new Tt)).copy(h).multiply(Rn.makeTranslation(-l.x,-l.y,-l.z));r.rull&&h.multiply(Rn.makeRotationAxis(ke.copy(o).negate(),r.rull)),h.multiply(Rn.makeTranslation(-l.x,-l.y,-l.z)),e.premultiply(h);for(let f=0;f<this.n;f++)c.ligger[f]||t[f].premultiply(c.los[f]?u:h)}mark(t,e,i){let s=this.c.B;for(let o of this.kast)o.i===t&&this.kasta(o,e,s.lada[t].mitt,s.led[t],this.T,i,null);this.lagg(t,e);let r=s.lada[t].mitt,a=s.led[t];this.senast[t].set(r.x-a.x,r.y-a.y,r.z-a.z).applyMatrix4(e)}arm(t,e,i,s,r){var M;if(!t)return 0;t.alla||(t.alla=new Set(t.g.flat()));let{w:a,S:o,f:l,kh:c}=this,h=t.g[0][0],u=(this[M="t"+i]||(this[M]=Nt())).set(0,0,0),f=this.c.B;for(let P=0;P<t.n;P++){let k=t.g[P][0],A=f.lada[k].mitt,L=f.led[k];t.c[P].set(A.x-L.x,A.y-L.y,A.z-L.z).applyMatrix4(e[k]),t.r[P].copy(t.t[P]).transformDirection(e[k])}let d=this.ax||(this.ax=Nt()),g=t.n-1;d.copy(t.c[0]).addScaledVector(t.r[0],t.o[0]-t.h[0]);let v=0,m=r1.copy(t.c[g]).addScaledVector(t.r[g],t.o[g]+t.h[g]).sub(d),p=s1.copy(m),x=Math.min(t.L,1.15/this.sk);for(let P of Tr){let k=ui[P],A=k[i];if(!(!A||o.ben&&(P==="vakt"||P==="nere"||P==="SKOLD"||i==="b"&&(P==="HUGG"||P==="SLAG")))&&(o.sker&&P==="HUGG"&&i==="a"&&(A=[1,-.42,.95,.4]),o.sker&&P==="vakt"&&(A=i==="a"?[.55,-.2,.1,.75]:[.55,.55,.45,-.1]),v+=a[P]*A[0],P===this.pose))if(k.egen){let L=t.sida??(t.sida=Math.sign(f.lada[t.g[g][0]].mitt.x)||1),H=Math.min(t.L,1.7/this.sk);p.set(L*A[3]*H,A[2]*H,A[1]*H)}else k.mal===2||k.mal===1&&i==="a"?p.copy(s).addScaledVector(c,A[3]).sub(d).setY(s.y+A[2]-d.y):p.set(0,A[2]*x,0).addScaledVector(l,A[1]*x).addScaledVector(c,A[3]*x)}t.nr!==this.nr&&(t.nr=this.nr,(t.D0||(t.D0=Nt())).copy(t.W>.05?t.D:m)),t.D||(t.D=Nt()),t.W=v;let _=this.e,y=t.D0.length()||.001,I=p.length()||.001,E=Hn.copy(t.D0).multiplyScalar(1/y),R=a1.copy(p).multiplyScalar(1/I),T=(1-E.dot(R))/2;this.pose==="SLAG"&&i==="b"?qi.copy(c).multiplyScalar(-.35).setY(-.94):ui[this.pose].egen?qi.set((t.sida||1)*.55,.35,.6).normalize():qi.copy(l).multiplyScalar(.75).addScaledVector(c,i==="a"?.35:-.35).setY(.62);let b=qi.multiplyScalar(1.6*T).add(E).add(R).normalize();return Ac(Ac(E,b,_,o1),Ac(b,R,_,l1),_,t.D).multiplyScalar(y+(I-y)*_),u.copy(d).add(t.D),Math.min(1,v)}stracka(t,e,i,s,r){let a=Nt().copy(t.c[0]).addScaledVector(t.r[0],t.o[0]-t.h[0]),o=Nt().copy(s),l=Ar.copy(o).sub(a),c=t.L,h=l.length(),u=c*(this.S.langt??(t.n===1?2.4:1.9));h>u&&(o.copy(a).addScaledVector(l,u/h),h=u),h=Math.max(h,.05);let f=Math.max(0,h-c),d=Math.sqrt(Math.max(0,c*c-h*h)/5),g=Nt().copy(a).add(o).multiplyScalar(.5);ui[this.pose].egen?me.set((t.sida||1)*.3,-.55,.75):(me.copy(this.kh).multiplyScalar(.75).addScaledVector(this.f,-.35),me.y-=.55*(1-r)),me.addScaledVector(l,-me.dot(l)/(h*h));let v=me.length();if(v<.5&&(Hn.copy(this.f).multiplyScalar(.3).addScaledVector(this.kh,.2).setY(-1),Hn.addScaledVector(l,-Hn.dot(l)/(h*h)),me.addScaledVector(Hn,(.5-v)*2.4)),me.normalize(),t.nyss||!t.eb)(t.eb||(t.eb=Nt())).copy(me);else{let T=t.eb.addScaledVector(l,-t.eb.dot(l)/(h*h));T.length()<.05&&T.copy(me),T.normalize();let b=T.dot(me);if(b<.999){let M=Math.acos(vn(b,-1,1)),P=M*(1-Math.exp(-11*(this.dt||.016)));Hn.copy(me).addScaledVector(T,-b),Hn.length()<.05&&Hn.crossVectors(l,T),T.multiplyScalar(Math.cos(P)).addScaledVector(Hn.normalize(),Math.sin(P)).normalize()}}g.addScaledVector(t.eb,2*d);let m=14,p=this.tab||(this.tab=new Float32Array(m+1)),x=0,_=T=>(1-T)*(1-T),y=(T,b)=>b.copy(a).multiplyScalar(_(T)).addScaledVector(g,2*T*(1-T)).addScaledVector(o,T*T);y(0,ke);for(let T=1;T<=m;T++)y(T/m,me),x+=ke.distanceTo(me),p[T]=x,ke.copy(me);let I=0,E=t.vikt.reduce((T,b)=>T+b,0),R=c+f;for(let T=0;T<t.n;T++){I+=t.glapp[T]+f*t.vikt[T]/E+t.h[T];let b=vn(I/R)*x;I+=t.h[T];let M=1;for(;M<m&&p[M]<b;)M++;let P=(M-1+vn((b-p[M-1])/Math.max(1e-5,p[M]-p[M-1])))/m;y(P,ke),Pi.copy(g).sub(a).multiplyScalar(1-P).addScaledVector(me.copy(o).sub(g),P).normalize(),ke.addScaledVector(Pi,-t.o[T]);let k=(t.Q||(t.Q=t.g.map(()=>new Ee)))[T];this.S.sker||i<.03||t.nyss?(qi.copy(t.r[T]).add(Pi).addScaledVector(this.kh,.6).normalize(),this.S.sker?k.setFromUnitVectors(t.r[T],Pi):k.setFromUnitVectors(t.r[T],qi).premultiply(c1.setFromUnitVectors(qi,Pi)),k.w<0&&k.set(-k.x,-k.y,-k.z,-k.w)):k.premultiply(ts.setFromUnitVectors(Hn.copy(t.r[T]).applyQuaternion(k),Pi));let A=Math.acos(vn(k.w,-1,1)),L=Math.sin(A),H=L<1e-4?0:Math.sin(i*A)/L;ef.set(k.x*H,k.y*H,k.z*H,L<1e-4?1:Math.cos(i*A));let B=t.c[T],K=1+(T===t.n-1?this.nave()*i:0);An.compose(me.copy(B).lerp(ke,i),ef,Ar.setScalar(K)).multiply(Rn.makeTranslation(-B.x,-B.y,-B.z));for(let G of t.g[T])e[G].premultiply(An)}t.nyss=!1}nave(){let t=0;for(let e of Tr)t+=this.w[e]*((ui[e].nave||1)-1);return t}kasta(t,e,i,s,r,a,o){let{w:l,f:c,kh:h,karna:u,pose:f}=this,d=ke.set(i.x-s.x,i.y-s.y,i.z-s.z).applyMatrix4(e),g=me.set(0,0,0),v=this.kast.length,m=t.j/v*6.283+this.t*2.2,p=t.ett>=0,x=this.S.ett?.length||v,_=.3;if(f==="HUGG"&&p){let k=(t.ett-(x-1)/2)*.34;g.copy(u).addScaledVector(c,-.7-.08*t.ett).addScaledVector(h,.55+.1*Math.cos(t.j*2)).setY(u.y+.45+k).sub(d),_=.16}else if(f==="SLAG"&&p)g.copy(r).addScaledVector(h,Math.sin(t.ett*2.4)*.13).addScaledVector(c,-.1-.1*t.ett),g.y+=Math.cos(t.ett*2.4)*.13,g.sub(d);else if(f==="KROSS")g.set(u.x+Math.cos(m)*.55,u.y+1.25+.1*Math.sin(m*2),Math.sin(m)*.55).sub(d),_=.22;else if(f==="NER")g.copy(r).addScaledVector(h,Math.sin(t.j*2.4)*.3).addScaledVector(c,Math.cos(t.j*2.4)*.24-.05),g.y+=.05*(t.j%3)-.15,g.sub(d);else if(f==="SKOLD"){let k=(t.j+.5)/v*6.283;g.copy(u).addScaledVector(c,.72).addScaledVector(h,Math.cos(k)*.42).setY(u.y+Math.sin(k)*.55).sub(d),_=.17}let y=t.o.x,I=t.o.y,E=t.o.z,R=ui[f],T=f==="JUBEL"&&this.jub;if(T)Qu(T.vis,T.L,d,u,t.j,v,t),t.nu=t.kring==="y"?u1:h1;else if(R.slag&&(p||f==="NER")){let k=vn((this.pt-.01*Math.max(0,t.ett))/(this.slagtid||R.slag));t.o.lerpVectors(t.o0,g,k*(.35+.65*k))}else{let k=vn((this.pt-.008*t.j)/_);t.o.lerpVectors(t.o0,g,k*k*(3-2*k))}if(T||(t.v+=Math.hypot(t.o.x-y,t.o.y-I,t.o.z-E)*(t.nu?0:5.5)),f==="vakt"||f==="sta"){let k=Math.round(t.v/6.2832)*6.2832;t.v+=(k-t.v)*(1-Math.exp(-5*a)),t.o.lengthSq()<1e-6&&Math.abs(t.v-k)<.01&&(t.v=0,t.nu=null)}else T||(t.nu=null);if(t.o.lengthSq()<1e-7&&!t.v)return;let b=Nt().copy(d);ts.setFromAxisAngle(t.nu||t.ax,this.S.platt&&!t.nu?0:t.v),this.S.platt&&!t.nu&&ts.setFromAxisAngle(h,-t.v);let M=this.c.B.lada[t.i].r*this.sk,P=1+(vn(.17/Math.max(M,.02),1,2.1)-1)*vn(t.o.length()/.4);An.compose(Pi.copy(b).add(t.o),ts,Ar.setScalar(P)).multiply(Rn.makeTranslation(-b.x,-b.y,-b.z)),e.premultiply(An)}fjadra(t){let{D:e,V:i,R:s,O:r}=this,a=12.5,o=.52,l=0;for(let c=Math.min(t,.05);c>0;c-=.008){let h=Math.min(c,.008);for(let u=0;u<e.length;u++)i[u]+=(-a*a*e[u]-2*o*a*i[u])*h,e[u]+=i[u]*h,r[u]+=(-a*a*.8*s[u]-2*o*a*r[u])*h,s[u]+=r[u]*h}for(let c=0;c<e.length;c++)l+=e[c]*e[c]+i[c]*i[c]*.004;l<1e-6&&(e.fill(0),i.fill(0),s.fill(0),r.fill(0),this.lugn=!0)}lagg(t,e){if(this.lugn)return;let{D:i,R:s}=this,r=t*3,a=this.c.B.lada[t].mitt,o=this.c.B.led[t],l=ke.set(a.x-o.x,a.y-o.y,a.z-o.z).applyMatrix4(e),c=Math.hypot(s[r],s[r+1],s[r+2]);ts.identity(),c>1e-4&&ts.setFromAxisAngle(me.set(s[r]/c,s[r+1]/c,s[r+2]/c),c),An.compose(Pi.set(l.x+i[r],Math.max(l.y+i[r+1],.06),l.z+i[r+2]),ts,Ar.setScalar(1)).multiply(Rn.makeTranslation(-l.x,-l.y,-l.z)),e.premultiply(An)}rasa(t,e=1,i=0,s=1.1){let r=this.c,a=r.B,o=r.info.skala,l=tf.set(i,s,0),c=this.vilka=[];for(let h=0;h<this.n;h++)!(this.S.bort||[]).includes(r.info.delar[h].namn)&&!this.hel.has(h)&&c.push(h);this.ras=new Xa(c.map(h=>{let u=a.led[h],f=a.stod[h],d=new Float32Array(f.length);for(let I=0;I<f.length;I+=3)d[I]=(f[I]+u.x)/o,d[I+1]=(f[I+1]+u.y)/o,d[I+2]=(f[I+2]+u.z)/o;let g=r.delM[h].matrixWorld.clone(),v=a.lada[h].mitt.clone().multiplyScalar(1/o),m=v.clone().applyMatrix4(g).sub(l),p=Math.max(.2,m.length()),x=Math.exp(-p*p/1.1),_=()=>Math.random()-.5,y=1/(.75+1.5*a.lada[h].r*this.sk);return m.multiplyScalar(1/p),{M:g,punkter:d,mitt:v,v:new D(t*(.25+1.45*x)*e+m.x*.6+_()*.9,.7+1.7*x*e+m.y*.8+Math.random()*1,m.z*.8+_()*1.3).multiplyScalar(y),w:new D(_()*9,_()*7,-t*(1.5+5*x)+_()*6).multiplyScalar(y)}})),this.start=r.delM.map(h=>h.matrixWorld.clone())}fallna(t){let e=this.c,i=e.B;if(this.hel.size){let s=vn(this.ras.t/.6),r=1-.62*s*s*(3-2*s);for(let a of this.hel)t[a].matrixWorld.premultiply(An.makeScale(1,r,1))}this.vilka.forEach((s,r)=>this.ras.matris(r,t[s].matrixWorld));for(let s of this.S.bort||[]){let r=i.nr[s];if(r===void 0)continue;let a=i.lada[r].mitt,o=e.info.skala,l=Math.max(1e-4,1-this.ras.t*3.2);t[r].matrixWorld.copy(this.start[r]).multiply(An.makeTranslation(a.x/o,a.y/o,a.z/o)).scale(Ar.setScalar(l)).multiply(An.makeTranslation(-a.x/o,-a.y/o,-a.z/o))}}};function rf(n){let t=n.fram*Math.PI/180,e=n.sida*Math.PI/180,i=new D(Math.sin(e),Math.cos(e)*Math.cos(t),Math.sin(t)).normalize().applyAxisAngle(new D(0,1,0),(n.vrid||0)*Math.PI/180),s=new D(1,0,0).addScaledVector(i,-i.x).normalize();return{...n,b:e,N:i,T:s,F:new D().crossVectors(s,i)}}var Cc=rf({mitt:[0,1.64,0],fram:17,sida:-19,vrid:5,r0:1.225,r1:1.803,ruta:1.92,skala:.66,sten:["RM","vec3(0.700)"]}),f1=rf({mitt:[0,1,0],fram:15,sida:8,r0:1.12,r1:1.8,ruta:1.92,sten:["vec3(0.0, 1.25, 0.0)","vec3(0.98, 1.0, 0.72)"]}),Ws=n=>`vec3(${n.x.toFixed(6)}, ${n.y.toFixed(6)}, ${n.z.toFixed(6)})`,af=n=>`
  const vec3 RM = vec3(${n.mitt.map(t=>t.toFixed(4)).join(", ")}), RN = ${Ws(n.N)}, RT = ${Ws(n.T)}, RF = ${Ws(n.F)};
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
  }`,Sx=af(Cc),Ja=new D,Gs=new D,d1=new D,p1=new Ee,m1=new D(0,1,0),sf=new Ee,g1=new Tt,Rr=new D,Rc=new D,v1=new D,x1=19*Math.PI/180;function of(n,t,e){let i=this.userData.fast||this,s=i.userData.c,r=i.userData.plan,a=s?s.rot.matrixWorld:i.parent.matrixWorld;s?s.plats("huvud",...r.mitt,Ja):Ja.copy(i.position).applyMatrix4(a),Gs.setFromMatrixPosition(e.matrixWorld).sub(Ja);let o=x1-Math.atan2(Gs.y,Math.hypot(Gs.x,Gs.z));Rr.set(Math.sin(r.b),Math.cos(r.b)*Math.cos(o),Math.sin(o)).normalize(),Rc.set(1,0,0).addScaledVector(Rr,-Rr.x).normalize(),sf.setFromRotationMatrix(g1.makeBasis(Rc,Rr,v1.crossVectors(Rc,Rr))),this.matrixWorld.compose(Ja,p1.setFromAxisAngle(m1,Math.atan2(Gs.x,Gs.z)).multiply(sf),d1.setScalar(a.getMaxScaleOnAxis()*this.material.uniforms.uStor.value))}var lf=(n,t)=>(t.userData.ring&&(n.userData.fast=t,n.onBeforeRender=of),n);function Qa(n,t="#ff5fd8",e=f1,i=null){let s=new bt({transparent:!0,depthWrite:!1,side:oe,blending:Ze,blendSrc:Oe,blendDst:cn,uniforms:{uTid:n,uSynlig:{value:1},uLjus:{value:1},uAura:{value:new lt(t)},uStor:{value:e.skala||1},uSol:{value:new D(-.52,.7,.49).normalize()}},vertexShader:`varying vec2 vC; varying vec3 vT, vF, vN, vP, vLf; uniform vec3 uSol; const vec3 T = ${Ws(e.T)}, F = ${Ws(e.F)}, N = ${Ws(e.N)};
      void main() { vC = position.xy; vec3 p = vec3(position.x, 0.0, position.y); mat3 m = mat3(modelViewMatrix); m /= length(m[0]); vT = m[0]; vN = m[1]; vF = m[2]; vP = (modelViewMatrix * vec4(p, 1.0)).xyz; vLf = T * dot(vT, uSol) + N * dot(vN, uSol) + F * dot(vF, uSol); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`varying vec2 vC; varying vec3 vT, vF, vN, vP, vLf; uniform float uTid, uSynlig, uLjus, uStor; uniform vec3 uAura, uSol;
      #define STOR uStor
      ${af(e)}
      void main() { vec2 w = vP.xy / -vP.z; mat2 J = mat2(vT.xy + w * vT.z, vF.xy + w * vF.z); vec2 dx = J * dFdx(vC), dy = J * dFdy(vC); float px = max(sqrt(abs(dx.x * dy.y - dx.y * dy.x)), 0.0005); vec4 r = ringen(vC, J, vN.xy + w * vN.z, px, uTid, uSol, vLf, uAura * uAura * 0.55); if (r.a < 0.004) discard; gl_FragColor = vec4(r.rgb * uLjus, r.a) * uSynlig; }`}),r=new St(new xe(2*e.ruta,2*e.ruta),s);return r.position.set(...e.mitt),r.userData.ring=1,r.userData.plan=e,r.userData.c=i,r.onBeforeRender=of,r.renderOrder=3,r.frustumCulled=!1,r}var{sin:U,cos:kt,PI:ne,abs:Pr,floor:In}=Math,Vn=n=>n>0?n:0,Me=[["V",0,-1],["H",ne,1]],Ir=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),ye=n=>(n=Ir(n),n*n*(3-2*n)),es=(n,t)=>{let e=U(n*127.1+t*311.7)*43758.5453;return e-In(e)};function Cr(n,t,e=n.w){let i=t*e/Math.max(n.v,.25),s=Ir(i,.5,ne/2),r=1-2*s/ne,a=r*ne/Math.max(e,1),o=Math.min(.065,1.2*a*a);return{s,k:i>ne/2?ne/2/i:1,H:o,D:r>.01?Math.min(.05,o*8*s/(ne*ne*r)):0,p:r,R:t}}function Xs(n,t){let e=(n-ne)/(2*ne);if(e=(e-Math.round(e))*2*ne,Pr(e)<=t)return{l:-e/t,up:0,st:kt(ne*e/(2*t))};let i=2*(ne-t),s=((e>0?e:e+2*ne)-t)/i,r=Math.min(1.8,i/t);return{l:-1+s*s*(6-4*s)-r*s*(1+s*(2*s-3)),up:U(ne*s),st:0}}var Ii=.55;function qa(n,t,e=n.f){n.G=t,n.tar=t.s;let i=Pr(e-ne*Math.round(e/ne));if(i>t.s&&t.p>.01){let s=1-(i-t.s)/(ne/2-t.s);n.c.flyger=!0,n.c.sprang=Math.max(n.c.sprang,t.H*(1-s*s)*n.g)}}var to=(n,t,e,i,s)=>n.D*t.st+Vn(e*(kt(i)-kt(s)))*Math.min(1,n.p*3);function Qe(n,t,e,i,s,r=0,a=0,o=n.f,l=n.w){let c=n.langd(t,i,Ii),h=Cr(n,c*U(s),l),u=n.g,f=s*h.k;l===n.w&&!n.paren&&(n.paren=h,qa(n,h,o),n.b.rz+=n.jamn(i||e||t)*u);for(let[v,m]of Me){let p=Xs(o+m,h.s),x=f*p.l*u,_=p.up*u;n.R(t+v,-x-r*.45*_),e&&n.R(e+v,r*_),i&&n.R(i+v,Ii*x-r*.55*_),n.F(t+v,0,(a+h.D)*_+to(h,p,c,x,f*u)*u,0)}let d=n.c.huk||0,g=n.c.luft||0;if(d||g)for(let[v]of Me){let m=g*(v==="V"?1:.6);n.R(t+v,-(e?.46:.16)*d-.34*m),e&&n.R(e+v,.92*d+.8*m),i&&n.R(i+v,(e?-.46:.16)*d-.1*m)}return h}function ns(n,t,e,i,s,r=.3){let a=e?n.fri(e):0;for(let[o,l,c]of Me){let h=n.f+l;n.R(t+o,s*U(h)*n.g+.022*n.a*n.l,0,c*(.03*n.g+.018*n.a*n.l)),e&&n.R(e+o,-(a+r*(.35+.65*Vn(-kt(h-.55))))*n.g-.02*n.a*n.l),i&&n.R(i+o,-r*.35*n.g)}}function Cn(n,t=.08,e=.05,i=.06){let s=n.b;s.rx+=t*n.g,s.rz-=e*kt(n.f)*n.g,s.x+=e*.5*kt(n.f)*n.g,s.ry+=i*U(n.f)*n.g}function y1(n,t,e,i=.05,s=1.6,r=0,a=0){t.forEach((o,l)=>{let c=l/Math.max(1,t.length-1);n.R(o,e*n.g*(.7+.6*c)/t.length+i*(.35+.65*n.g)*U(n.tt*s-l*.75+r),0,a*(.2+.8*n.g)/t.length+i*.5*U(n.t*s*.7-l*.6+r*1.7))})}function Pn(n,t=.05,e=.035,i=.2){let s=n.b;s.y+=t+e*U(n.t*1.25)+.05*n.g,s.rx+=i*n.g+.012*U(n.t*.9),s.rz+=.018*U(n.t*.7)}function cf(n,t,e){let i=n.m;if(i.v??(i.v=0),i.o??(i.o=0),e)i.o+=(t-i.o)*(1-Math.exp(-18*n.dt));else for(let s=n.dt;s>1e-5;s-=.008){let r=Math.min(s,.008),a=Math.atan2(U(i.v),kt(i.v));i.o+=(-34*a-7.5*i.o)*r,i.v+=i.o*r}e&&(i.v+=i.o*n.dt)}function hf(n,t,e){let i=n.m,s=2*ne,r=i[t]??0,a=i[t+"o"]??0,o=n.v>.25&&!n.c.strid,l=Math.ceil((r-.002)/s)*s,c=o?e:Math.min(Math.max(e*.7,1.6),(l-r)*3.2);return a+=(c-a)*(1-Math.exp(-(o?4:9)*n.dt)),r+=Math.max(0,a)*n.dt,!o&&l-r<.002&&(r=0,a=0),i[t]=r,i[t+"o"]=a,r}function uf(n,t){if(n.vand??(n.vand=1),t!==void 0){let e=U(t);e>.22?n.vand=1:e<-.22&&(n.vand=-1)}return n.vand}var _1=[0,0,0,.1,.28,.26,.34,.26,0],ue=(n,t="huvud",e=1)=>{let i=n.c;n.R(t,.02*U(n.t*.9+1)*n.l*e-i.titt.y*.12*e,(.06*U(n.t*.41)*n.l+i.titt.x*.3)*e,.016*U(n.t*.52)*n.l*e)},je=(n,t,e)=>(i,s,r)=>{i.R(n,-.35*s,0,.3*s),i.R(t,-.75*s,0,.1*s),e&&i.R(e,-.45*s+.22*U(r*9)*s),i.b.rz-=.03*s},ff={rullsten:{steg:.46,max:7.5,gang(n,t){let{f:e,g:i,l:s,t:r}=n;n.tar=.05,t.hopp+=.2*Pr(U(e))*i,n.R("bal",.12*kt(2*e)*i),["sten1","mage","sten2","brost","hals","huvud"].forEach((a,o)=>{n.R(a,(.02+.06*U(2*e-.55*o-1.2))*i+.012*U(r*1.1-o*.5)*s,0,.022*U(e-o*.4)*i+.014*U(r*.8-o*.6)*s),n.F(a,0,.028*Vn(U(2*e-.4*o))*i,0)});for(let[a,o,l]of Me)for(let c=0;c<6;c++)n.R("kula"+c+a,(.1+.1*U(2*e-c*.7))*i+.02*U(r*1.2-c*.6+o)*s,0,l*(.035*i*(1+U(2*e-c*.5))+.012*U(r*.9-c*.5+o)));ue(n)},vinka(n,t,e){for(let i=0;i<5;i++)n.R("kula"+i+"H",-.34*t,0,(.1+.05*U(e*8-i*.6))*t)}},sot:{ligger:["kol"],steg:.36,max:10,gang(n){Qe(n,"lar",null,"fot",.66,0,.09),ns(n,"arm0","arm2","hand",.42,.5),Cn(n,.13,.075,.12),n.R("huvud",.05*U(2*n.f+.7)*n.g,0,.05*kt(n.f)*n.g),ue(n);for(let t=0;t<7;t++){let e="kol"+t,i=.6+.5*es(t,1);n.F(e,.05*U(n.f*.5+t*2)*n.g,.05*Vn(U(n.f*2*i+t*1.9))*n.g,n.mot("k"+t,-n.v*.09*i,3)),n.E(e,.22*U(n.vag*3*i+t)*n.g,.25*U(n.vag*1.7+t*2)*n.g,.18*U(n.vag*2.3+t*3)*n.g)}},vinka:je("arm0H","arm1H","arm3H")},hall:{steg:.52,max:8,gang(n){let t=n.langd("over","ben",Ii),e=Cr(n,t*U(.36)),i=.36*e.k;qa(n,e);for(let[s,r]of Me){let a=Xs(n.f+r,e.s),o=i*a.l*n.g,l=a.up*n.g;n.R("over"+s,-o-.1*l),n.R("mitt"+s,.07*l),n.R("nedre"+s,.09*l),n.R("ben"+s,Ii*o-.06*l),n.F("over"+s,0,(.07+e.D)*l+to(e,a,t,o,i*n.g)*n.g,0),n.R("tak"+(s==="V"?0:2),0,0,(s==="V"?1:-1)*.05*l)}Cn(n,.03,.05,.07),n.R("huvud",.17*U(2*n.f+.6)*n.g+.12*n.g+.035*U(n.t*.9)*n.l,0,.09*U(n.f+.4)*n.g+.03*U(n.t*.7)*n.l),ue(n),["lod0","lod1","lod2"].forEach((s,r)=>n.R(s,.12*U(2*n.f-r*.7)*n.g+.14*n.g+.05*U(n.t*1.3-r)*n.l))}},granit:{storlek:.82,steg:.4,max:8,gang(n){let t=Cr(n,.42);qa(n,t);for(let[e,i,s]of Me){let r=n.f+i,a=Xs(r,t.s),o=a.up*n.g;n.F("ben"+e,0,.17*o+t.D*a.st*n.g,.42*t.k*a.l*n.g),n.R("ben"+e,-.05*o+.05*a.l*n.g,0,-s*.07*o),n.R("axel"+e,.045*U(r+.8)*n.g,0,.008*U(n.t*.9+i)*n.l)}n.b.rx+=.05*n.g,n.F("huvud",.05*kt(n.f)*n.g,.06*Pr(U(n.f))*n.g+.016*n.a*n.l,.05*U(n.f)*n.g),n.R("huvud",.1*U(2*n.f)*n.g+.05*n.g,.14*U(n.f)*n.g,.13*kt(n.f)*n.g),ue(n)}},marmor:{steg:.8,gang(n){n.m.s=(n.m.s||0)+n.dt*(.1+n.v*2.2),n.E("mage",0,-n.m.s,0),n.b.rx+=.17*n.g,n.b.rz+=.02*U(n.m.s)*n.g,n.R("bal",0,.1*U(n.t*.6)*n.l,0),ue(n);for(let[t,e,i]of Me)n.R("arm"+t,.42*n.g+.06*U(n.f+e)*n.g+.02*n.a*n.l,0,i*(.16*n.g+.02*U(n.t*1.1+e)))},vinka(n,t,e){n.R("armH",-.9*t,0,(.45+.12*U(e*9))*t)}},droppsten:{ligger:["fot"],steg:.56,max:8,gang(n){Qe(n,"axel","over",null,.32,.34,.08);for(let[t,e,i]of Me)n.R("axel"+t,0,0,i*.015*U(n.t+e)*n.l);Cn(n,.05,.06,.1),ue(n,"huvud",.4),n.F("fot",0,.06*Pr(U(n.f))*n.g,n.mot("z",-n.v*.07,4)),n.E("fot",.05*U(n.f*2)*n.g,.1*U(n.f)*n.g,.04*U(n.f)*n.g)}},pelare:{steg:.36,max:9.5,gang(n){Qe(n,"ben",null,"fot",.52,0,.06),ns(n,"over","nedre","hand",.42,.42),Cn(n,.08,.05,.08);for(let t=0;t<11;t++)n.F("pelare"+t,0,.022*U(n.t*1.15+t*1.3)*n.l+.075*U(2*n.f+t*.9)*n.g,0);ue(n,"huvud",.25)},vinka:je("axelH","overH","nedreH")},arg:{fri:["sate"],langd:{lar:1.3},steg:.52,max:8.5,gang(n){let t=n.v>.12||n.c.strid,e=ye(n.mot("upp",t?1.05:-.02,t?7:3.2));for(let i of["V","H"])n.R("lar"+i,1.22*e),n.R("ben"+i,-1.22*e),n.R("over"+i,.05*e),n.R("nedre"+i,.62*e);Qe(n,"lar","ben",null,.4,.62),ns(n,"over","nedre",null,.42,.35),Cn(n,.08,.045,.09),ue(n),n.F("sate",0,.92*e+.05*U(n.t*1.5)*e,-.66*e-n.v*.02),n.E("sate",-.35*e,.3*U(n.t*.6)*e,.1*U(n.t*.9)*e)},vinka:je("axelH","overH","nedreH")},jarn:{svav:1,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.7+4.4*n.g);let t=n.m.w,e=hf(n,"v",2.9),{g:i}=n;Pn(n,.02,.03,.26),n.b.y+=.05*i*U(t),n.b.rz+=.06*i*U(e),n.b.rx+=.05*i*kt(e),ue(n);for(let[s,,r]of Me)n.Y("bage0"+s,e-.1*i),n.Y("bage1"+s,e-.42*i),n.R("bage0"+s,0,0,r*(.04+.05*U(t)+.1*i*(1+U(t)))),n.R("bage1"+s,0,0,r*(.02+.05*U(t-.7)+.09*i*(1+U(t-.7))))}},narrguld:{steg:.34,max:10,gang(n){Qe(n,"lar",null,"fot",.62,0,.06),ns(n,"arm0","arm2","hand",.4,.5),Cn(n,.1,.06,.1),ue(n);let{t}=n;n.R("huvudV",.05*U(t*.8+1),.2*U(t*.55)+.1,.05*U(t*.7)),n.R("huvudH",.05*U(t*.7+3),.2*U(t*.47+2)-.1,.05*U(t*.6+1)),["liten0","liten1","liten2","stenV","stenH"].forEach((e,i)=>{n.F(e,.03*U(t*.8+i*2),.045*U(t*1.1+i*1.7)+.02,.03*kt(t*.7+i)),n.E(e,t*.4*(i%2?1:-1),t*.55,.3*U(t*.6+i))})},vinka:je("arm0H","arm1H","arm3H")},fossil:{gang(n){let t=ye(n.mot("hjul",n.v>.12?1.04:-.03,5.5)),e=n.b,i=n.m;for(let o=7;o<11;o++)n.R("led"+o,0,0,-.42*t);n.R("fot",0,0,-.55*t);let s=n.c.hall,r=n.mot("sida",n.mot("vandning",uf(i,s),13),13),a=s===void 0?-.36:.34+.52*Math.abs(kt(s));cf(n,n.v/.86*r,t>.5),e.px=-.02,e.py=1.8,e.ry-=ne/2*t*r,e.rz-=i.v,e.rx=0,e.lz-=a*t*r;for(let o=0;o<11;o++)n.R("led"+o,0,.012*U(n.t*1.1-o*.6)*(1-t),.01*U(n.t*.9-o*.5)*(1-t));n.R("huvud",0,0,0)}},lapis:{kant:[.22,.18],ligger:["bit"],steg:.58,max:8,gang(n){Qe(n,"axel","nedre","hand",.36,.42,.07),Cn(n,.06,.07,.16),n.R("svans",.42*n.g+.1*U(2*n.f+1)*n.g+.03*U(n.t*.9),.08*U(n.f)*n.g,.05*U(n.t*.7)),ue(n),n.efter("bit",.05,0)},vinka:je("axelH","overH","nedreH")},rosen:{svav:1,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(1.2+4.9*e),s=U(i),r=U(i-.9),a=.05*U(t*.9)*n.l+(.12+.15*(1-kt(i-.5))/2*1.6)*e;Pn(n,.03,.045*n.l,.24),n.b.y+=(.1-.15*U(i-.55))*e,n.b.rx+=.07*U(i+.6)*e,ue(n),n.R("k1",.05*e,0,-a),n.R("k2",.05*e,0,a),n.R("k3",-a*.9,0,0);for(let[o,l,c]of Me)n.R("arm"+o,.16*e+.04*U(t*1.2+l)*n.l,c*.22*kt(i)*e,c*(.03+(.62+.62*s)*e+.03*U(t+l)*n.l)),n.R("nedre"+o,.1*e+.07*U(t*1.3+l+1)*n.l,c*.16*kt(i-.9)*e,c*(.1+.55*r)*e);["l0","l1"].forEach((o,l)=>{n.F(o,0,.05*U(t*1.1+l*2)-.05*e*U(i-1.4-l*.5),-.12*e),n.E(o,0,t*.7,0)})},vinka(n,t,e){n.R("armH",-1*t,0,.35*t),n.R("nedreH",-.4*t+.25*U(e*9)*t)}},geod:{kant:[0,.06],steg:.27,max:10.5,gang(n){Qe(n,"ben",null,null,.75,0,.09),ns(n,"over","nedre",null,.4,.35),n.b.rx+=.05*n.g,n.b.rz-=.085*kt(n.f)*n.g,n.b.ry+=.24*U(n.f)*n.g,n.R("axelV",.12*U(n.f)*n.g),n.R("axelH",-.12*U(n.f)*n.g);let t=.1+.1*U(n.t*.8);n.R("naveVb",0,0,-t*.6),n.R("naveV",0,0,t*.25)},vinka:je("axelH","overH","nedreH")},is:{kant:[.14,.28],svav:1,losa:["flak"],gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(.9+3.5*e);Pn(n,.03,.04,.2),ue(n),n.b.rz+=.13*U(i+.3)*e,n.b.ry+=.2*kt(i)*e,n.b.x+=.07*U(i)*e,n.b.y+=.045*kt(2*i)*e,n.R("huvud",0,-.14*kt(i)*e,-.07*U(i+.3)*e),n.R("mage",.12*e+.03*U(t*1.1),0,-.09*U(i-.5)*e),n.R("spets",.25*e+.06*U(t*1.1-.8),0,-.12*U(i-1)*e);for(let[s,r,a]of Me){let o=i+r,l=kt(o),c=Vn(-U(o));n.R("axel"+s,(.18-.74*l)*e+.02*U(t*1.3+r)*n.l,0,a*(.16+.42*c)*e),n.R("over"+s,(.1-.26*kt(o-.5))*e,0,a*.14*c*e),n.R("nedre"+s,(-.12-.3*Vn(-U(o-.4)))*e+.02*U(t*1.3+r-1)*n.l),n.R("hand"+s,(-.05+.26*U(o-.8))*e)}n.efter("flak",.12,.06)},vinka:je("axelH","overH","nedreH")},amber:{svav:1,gang(n){let{t,g:e}=n,i=n.m.u=((n.m.u??.8)+n.dt*(.05+.66*e))%1,s=ye(i/.3)*(1-ye((i-.34)/.36)),r=ye((i-.3)/.18)*(1-ye((i-.52)/.26)),a=ye((i-.32)/.14)*(1-ye((i-.56)/.4)),o=.022+.022*U(t*.85)+(.03+.1*a)*e;Pn(n,.02,.04*n.l,.16),n.b.rx+=(.2*a-.04*s)*e,n.b.y+=(.13*a-.05*s)*e,n.b.z+=(.16*a-.06)*e,ue(n),[[-1,.2],[-1,-.3],[1,.2],[1,-.3],[0,-.3,1],[-.6,-.7,-.5]].forEach(([l,c,h=0],u)=>{let f=1+.4*U(t*1.2+u*1.1);n.F("skal"+u,l*o*f,c*o*f,h*o*f)}),n.R("droppe",.1*e+.02*U(t));for(let[l,c,h]of Me){let u=(.85*(1-s)-1.05*s)*e,f=h*(.1+1*r)*e;n.R("leda"+l,u*.62,0,f*.7),n.R("over"+l,u*.24+.02*U(t*1.4+c),0,f*.22),n.R("ledb"+l,-.16*s*e,0,f*.08),n.R("nedre"+l,(.14-.44*ye((i-.04)/.2)*(1-ye((i-.28)/.2)))*e+.03*U(t*1.4+c-.8),0,-h*.16*r*e),n.R("ledc"+l,.05*e),n.R("dropp"+l,.12*e*(1-s))}["dropp0","dropp1"].forEach((l,c)=>n.F(l,0,.04*U(t*1.4-c)-.05*a*e,-(.1+.1*a)*e*(c+1)))},vinka:je("ledaH","overH","nedreH")},sulfur:{svav:1,gang(n,t){let{t:e,g:i}=n,s=n.m.u=((n.m.u??.5)+n.dt*(.05+1.02*i))%1,r=ye(s/.16)*(1-ye((s-.22)/.74)),a=.045*U(e*.8)*n.l+(.26-.44*r)*i+.16*t.puls;Pn(n,.04,.05*n.l,.2),n.b.rx+=.16*r*i,n.b.y+=.17*ye(s/.3)*(1-ye((s-.34)/.62))*i,n.b.z+=.16*r*i,n.b.rz+=.05*U(e*1.7)*i,n.R("k0",.1*r*i,0,-a),n.R("k1",.1*r*i,0,a),n.R("k2",.16*r*i,0,-a*1.5-.03*U(e*1.3)),n.R("k3",.16*r*i,0,a*1.5+.03*U(e*1.2)),n.R("k4",-a*1.2,0,-a*.6),n.R("k5",-a*1.2,0,a*.6),n.b.ry+=.1*U(e*.5)*n.l}},opal:{kant:[.08,.08],losa:["bit"],gang(n){let t=n.m,e=n.b,i=ye(n.mot("ihop",n.v>.12||n.c.strid?.stangd?1.05:-.03,n.v>.12||n.c.strid?.stangd?11:3.6));n.F("over",.1*i,-.3*i,0),n.F("under",-.06*i,.26*i,0),n.R("over",0,0,.02*n.a*n.l-.05*i),n.F("over",0,.018*n.a*n.l,0),n.R("under",0,0,.05*i);let s=n.c.hall,r=n.mot("dr",s!==void 0&&n.v>.12?.78:0,5),a=Math.atan2(-.8,.6*kt(s||0));t.mal=t.mal===void 0?a:t.mal+Math.atan2(U(a-t.mal),kt(a-t.mal))*(1-Math.exp(-6*n.dt)),cf(n,n.v/.98*i,n.v>.12),e.py=1.17,e.rull=t.v+r*U(t.mal-t.v),e.rz*=.4,n.efter("bit",.16,.1)}},guldader:{steg:.66,max:8,gang(n){Qe(n,"axel","nedre","hand",.42,.45,.05),Qe(n,"lar",null,"fot",.62,0,.1,n.f+ne),Cn(n,.16,.055,.12),n.R("huvud",-.16*n.g+.05*U(2*n.f)*n.g),ue(n),n.F("rygg",0,.012*n.a,0)},vinka:je("axelH","overH","nedreH")},emerald:{kant:[0,.18],losa:["flis"],steg:.38,max:9.5,gang(n){let t=n.t/2.8,e=(In(t)+ye((t-In(t))*4))*ne/3+n.vag*.9;for(let i=0;i<6;i++)n.K("kil"+i,0,1.56,-e,.012+.03*U(M1((t-In(t))*4)*ne)+.03*n.g);Qe(n,"lar",null,"ben",.6,0,.05),ns(n,"over","nedre","hand",.42,.42),Cn(n,.08,.045,.07),n.efter("flis",.12,.05)},vinka:je("axelH","overH","nedreH")},vismut:{kant:[0,.1],steg:.36,max:9.5,gang(n){let t=s=>{let r=U(s)*2,a=Math.round(r);return(a+Ir((r-a)*1.2,-.5,.5)*.4)/2},e=n.g;for(let[s,r,a]of Me){let o=n.mot("w"+s,t(n.f+r),18);n.F("steg0"+s,0,.05*e,0);for(let l=0;l<5;l++)n.R("steg"+l+s,(.13*o-.072*l)*e+.006*U(n.t*1.2-l+r)*n.l,0,a*.008*U(n.t-l*.6))}Qe(n,"lar","vad","fot",.6,.22,.08);let i=n.mot("w",t(n.f),26);n.b.rx+=.07*e,n.b.rz-=.05*n.mot("c",t(n.f+ne/2),26)*e,[0,1,2].forEach(s=>n.R("bal"+s,0,(s%2?-1:1)*(.14*i*e+.03*U(n.t*.7)*n.l),0)),["topp0","topp1"].forEach((s,r)=>{n.F(s,0,.03+.03*U(n.t*1.2+r*2),0),n.E(s,0,(In(n.t/1.6+r*.5)+ye((n.t/1.6+r*.5)%1*4))*ne/2,0)}),ue(n,"huvud",.4)},vinka:je("steg0H","steg1H","steg3H")},svartglas:{kant:[.18,.18],storlek:.98,svav:1,losa:["flisa"],steg:.9,gang(n){Pn(n,0,.025,.24),ue(n);for(let[t,e,i]of Me){let s=n.f+e;n.R("axel"+t,.1*n.g,0,i*.02*U(n.t*.9+e)),n.R("over"+t,(.34+.3*U(s))*n.g+.02*n.a*n.l,0,i*(.03*U(n.t*.8+e)+.06*n.g)),n.R("nedre"+t,(.22+.34*U(s-.6))*n.g+.02*U(n.t*1.1+e),i*.25*n.g,i*.14*n.g)}n.efter("flisa",.14,.05)},vinka:je("axelH","overH","nedreH")},vulkan:{steg:.62,max:8,gang(n){let{f:t,g:e}=n,i=n.langd("axel","hand",Ii,"H"),s=Cr(n,i*U(.44)),r=Xs(t,s.s),a=.44*s.k*r.l*e,o=r.up*e,l=U(t)*e;qa(n,s),n.R("axelH",-a-.14*o,0,.04*o),n.F("axelH",0,(.09+s.D)*o+to(s,r,i,a,.44*s.k*e)*e,0),n.R("nedreH",.32*o),n.R("handH",Ii*a-.2*o);let c=n.langd("ben","fot",Ii),h=Cr(n,c*U(.62));for(let[u,f]of Me){let d=Xs(t+ne+(f?.26:-.26),h.s),g=.62*h.k*d.l*e,v=d.up*e;n.R("ben"+u,-g-.19*v),n.R("benu"+u,.42*v),n.R("fot"+u,Ii*g-.23*v),n.F("ben"+u,0,((u==="V"?.21:.15)+h.D)*v+to(h,d,c,g,.62*h.k*e)*e,0)}n.R("overV",.4*l+.02*n.a),n.R("nedreV",-(.35+n.fri("nedre","V"))*e),n.b.rx+=(.12+.05*U(t))*e,n.b.ry+=.16*l,n.b.rz-=.07*kt(t)*e,ue(n),n.F("bal",0,.01*n.a,0)},vinka:je("axelV","overV","nedreV")},jade:{svav:1,ligger:["kula"],gang(n){let{g:t}=n,e=n.m.V=((n.m.V??0)+n.dt*n.v/2.9)%1,i=[.02,.27,.52,.77,.13,.64,.38,.89],s=[-.26,.24,-.08,.1,-.62,-.8,.6,.82],r=0;for(let o=0;o<8;o++){let l="kula"+o,c=[.16,.18,.14,.16,.12,.07,.09,.06][o],h=(e+i[o])%1,u=n.c.B,f=u.nr[l],d=u.lada[f].mitt,g=Math.sign(s[o]||1),v=Ir((h-.66)/.34),m=h<.66,p=m?.86-1.9*h/.66:-1.04+1.9*ye(v),x=m?0:4*v*(1-v),_=s[o]+(m?0:g*(.95-Math.abs(s[o]))*U(ne*v));o<4&&m&&(r+=Math.exp(-(((p+.05)/.22)**2))*(o%2?1:-1)),n.F(l,(_-d.x)*t,(.55+.15*(o%3))*x*t,(p-d.z)*t),n.E(l,n.vag/c+(m?0:2*ne*ye(v)),0,0)}let a=n.mot("gupp",r*t,14);n.b.rx+=.12*t,n.b.rz+=.02*U(n.t*.8)+.12*a,n.b.ry+=.1*a,n.b.y+=(.03+.035*Math.abs(a))*t}},rubin:{storlek:.86,steg:.36,max:10,gang(n){Qe(n,"lar","smal","fot",.56,.42,.05),Cn(n,.06,.075,.12);let t=.05*U(2*n.f+.8)*n.g;n.R("huvud",t,0,.05*kt(n.f+.5)*n.g),n.F("huvud",0,.018*n.a*n.l+.03*U(2*n.f+.8)*n.g,0);for(let[e,i,s]of Me)n.R("over"+e,.05*U(2*n.f)*n.g,0,s*.012*n.a),n.R("nedre"+e,t*.6,0,-s*.012*n.a);ue(n,"huvud",.3)},takt:n=>{let t=n%1.45;return .62+.8*Math.exp(-t*6)+(t>.24?.52*Math.exp(-(t-.24)*6):0)}},nedslag:{kant:[.2,.16],storlek:.81,svav:1,losa:["smul"],gang(n){let{t,g:e,b:i}=n,s=n.c.strid?.w,r=Math.max(e,s?1-s.sta-s.nere:0),a=Math.max(e,.5*r);i.px=.35,i.py=1.1,i.rz+=.5*e,i.ry-=.42+1.12*e,i.lz-=(.86+.42*U(t*2))*e,i.y+=.1+.05*U(t*1.3)+(.16+.07*U(t*4))*e,i.x+=(.1*U(t*2+1.2)-.1)*e,n.E("huvud",0,0,0),["armH0","armH1","armH2","armV0","armV1","armV2","lemH0","lemH1","lemV0","lemV1"].forEach((o,l)=>{let c=l<6?l%3:(l-6)%2,h=o[3]==="V"?-1:1,u=t*6.4-c*1+(l<6?0:1.6)+(h>0?0:2.2);n.R(o,.05*U(t*3.1+l*1.3)*(.4+e),.05*U(t*2.7+l*2.1)*(.4+e),.04*U(t*2.3+l*.9)*(.4+e)+(c?.13:.06)*U(u)*a+(l>5?h*.1:c?0:h>0?.86:-.56)*r)});for(let o=0;o<11;o++){let l=.14*e*(.5+es(o,3))+.04*U(t*2+o);n.F("smul"+o,-.673*l,.74*l,0)}}},fulgurit:{storlek:.76,oga:"huvud",langd:{ben:.96},steg:.4,max:12,min:4,gang(n){let t=In(n.t*11),e=1-(n.t*11-t),i=es(In(n.t*1.7),9)>.62?1:.25,s=(.012+.03*n.g)*(.4+i);["balV","balH","huvud","huvudu","huvudv","overV","overH","underV","underH","handV","handH"].forEach((r,a)=>n.F(r,(es(t+a*7,1)-.5)*s*e*2,(es(t+a*7,2)-.5)*s*e*2,(es(t+a*7,3)-.5)*s*e)),Qe(n,"ben",null,"fot",.62,0,.09);for(let[r,a]of Me)n.R("mag"+r,-.16*n.G.k*Xs(n.f+a,n.G.s).l*n.g);ns(n,"over","under","hand",.5,.75),n.b.rx+=.2*n.g,n.b.rz-=.05*kt(n.f)*n.g,n.b.x+=(es(t,5)-.5)*.05*n.g,ue(n,"huvud",.6)},takt:n=>{let t=In(n/3.1),e=U(t*12.9898)*43758.5453,i=n-3.1*t-.9*(e-In(e));return i<0?.42:.42+1.5*Math.exp(-i*1.7)+.75*Math.exp(-i*15)+(i>.12?.55*Math.exp(-(i-.12)*11):0)},vinka:je("axelH","overH","underH")},brilliant:{svav:1,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??0)+n.dt*(.8+3*e);n.m.s=(n.m.s||0)+n.dt*(.35+1.5*n.v),n.E("bal",0,n.m.s,0),Pn(n,.05,.035,.14),n.b.rx+=.12*U(i)*e,n.b.rz+=.13*kt(i)*e,n.b.x+=.06*U(i)*e,n.R("huvud",-.08*U(i)*e,0,-.09*kt(i)*e),ue(n);for(let[s,r,a]of Me)["lank0","lank1","lank2","lank3","lank4","hand"].forEach((o,l)=>n.R(o+s,(l?.05:.12)*e+(.012+.085*e)*U(i*1-l*.62+r)+.01*U(t*1.3-l*.6+r)*n.l,0,a*((l?.07:.2)*e+.055*e*U(i-l*.62+r+1.4)))),[0,1,2].forEach(o=>{n.F("dropp"+o+s,0,.022*U(t*1.3+o*1.2+r),0),n.E("dropp"+o+s,0,t*.8,0)});["under0","under1"].forEach((s,r)=>{n.F(s,0,.02*U(t*1.2-r),-.05*e),n.E(s,0,-n.m.s*1.3,0)})},vinka:je("lank0H","lank2H","lank4H")},safir:{kant:[.22,.14],storlek:.78,svav:1,oga:null,mot:1,gang(n,t){let e=n.m,i=n.g;e.p??(e.p=.545),e.t=(e.t||0)+n.dt;let s=In(e.p),r=s+(e.p-s>.6?1.5:.5)+.035*U(n.t*.9);if(n.c.strid)e.p-s<.5&&(e.p+=n.dt*.55);else if(n.v>.08)e.p+=n.dt*(.1+.185*n.v);else{let u=r-e.p;e.p+=Math.max(-.05*n.dt,Math.min(u*2.2*n.dt,.42*n.dt))}t.vagfas=e.p,n.b.px=0;let a=t.hall,o=ye(n.mot("v",n.v>.1?1.03:-.03,4));if(a===void 0)n.b.ry-=1.22*o;else{let u=10+22*Math.abs(U(a)),f=n.mot("sida",n.mot("vandning",t.kanSpeglas?uf(e,a):1,u),u);t.bakvand=f<0,t.sned=f*kt(a),n.b.ry+=t.sned*(1.41-.61*o)-ne/2}let l=e.p-In(e.p),c=ye((l-.38)/.12)*(1-ye((l-.66)/.14)),h=l<.5?ye(l/.42):1-ye((l-.6)/.14);n.S("skumny",.02+.98*h);for(let u=0;u<3;u++){n.S("stank"+u,.02+.98*c);let f=Vn(l-.545);n.F("stank"+u,.9*f+.02*U(n.t*1.3+u),(.6-.2*u)*f-9*f*f+.02*U(n.t*1.1+u*2),0)}}},uran:{kant:[.22,.1],svav:1,gang(n){n.m.w=(n.m.w||0)+n.dt*(.75+.55*n.v),Pn(n,.02,.04,.16),n.R("huvud",0,.05*U(n.t*.6),0),[[90,62],[90,236],[30,150],[30,338],[150,28],[150,205]].forEach(([t,e],i)=>{let s=ne/180,r=t*s,a=21*s,o=n.m.w*[1,1,.86,.86,1.14,1.14][i],l=u=>{let f=kt(u)*1.25,d=U(u)*1.25;return[f*kt(r)-d*U(r)*U(a),f*U(r)+d*kt(r)*U(a),d*kt(a)]},c=l(e*s+o),h=l(e*s);n.F("sten"+i,c[0]-h[0],c[1]-h[1],c[2]-h[2]),n.E("sten"+i,o*.6,o*.9,0)})}},moonstone:{kant:[.18,.38],storlek:.89,famn:4.3,svav:1,gang(n){let t=n.f*.5,e=.055*U(n.t*.9)*n.l+.4*U(t)*n.g;Pn(n,0,.03,.12),n.b.x+=.2*U(t)*n.g,n.b.y+=.1*(1-kt(2*t))/2*n.g,n.b.ry+=.16*kt(t)*n.g,n.R("bal",0,0,e),n.R("huvud",0,0,-e*.9),n.F("huvud",.16*e,.012*n.a,0),ue(n,"huvud",.5);for(let[i,s,r]of Me)for(let a=0;a<5;a++){let o=U(t-.55-a*.3);n.K("mane"+a+i,0,1.12,r*.035*U(n.t*.8-a*.7+s)+(.34*o+r*.1)*n.g+.5*.055*U(n.t*.9)*n.l),n.F("mane"+a+i,0,0,-.03*n.v*(.5+.2*a)*n.g)}}},stjarnsafir:{svav:1,storlek:.84,gang(n){n.m.v=(n.m.v||0)+n.dt*(.14+.75*n.v),Pn(n,.05,.04,.16),ue(n,"huvud",.3),["T","H","U","N","W","V"].forEach((t,e)=>{n.K("arm"+t+"0",0,1.82,-n.m.v,.012*U(n.t*1.3+e*1.05)),n.F("arm"+t+"1",0,.02*U(n.t*1.6+e),0)})}},norrsken:{kant:[0,.18],svav:1,storlek:.92,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.6+3.6*n.g);let{g:t}=n,e=n.m.w,i=.1+.24*t;n.b.y+=.1+.03*U(n.t)+(.1-.11*U(e-.5))*t,n.b.rx+=.1+.18*t,n.b.rz+=.02*U(n.t*.7)+.07*U(e*.5)*t,n.b.ry+=.15*kt(e*.5)*t,ue(n,"huvud",.6);for(let[s,,r]of Me)for(let a=0;a<3;a++)n.R("arm"+s+a,0,-(.06+.3*t)*U(e*.5-r*(.7+.85*a))-r*.1*t,r*i*(1+.1*a)*U(e-.7*a))}},saturnit:{kant:[.14,.32],storlek:.84,famn:4.35,svav:1,gang(n){let{t,g:e}=n,i=hf(n,"v",2.3);Pn(n,.03,.04,.1),n.b.rx+=.07*U(i)*e,n.b.rz+=.08*kt(i)*e,ue(n,"huvud",.7);for(let[s,r,a]of Me){n.Y("mane0"+s,i);for(let o=0;o<6;o++)n.R("mane"+o+s,.045*.35*U(t*1.2-o*.75+r)*n.l,o?-.2*e:0,a*(.1*e+.022*U(t*.84-o*.6+r*1.7)))}y1(n,["svans0","svans1","svans2","svans3"],1.3,.12,1.4)},vinka:je("mane0H","mane1H","mane3H")},komet:{svav:1,storlek:.94,gang(n){let{t,g:e}=n,i=n.m.w=(n.m.w??t)+n.dt*(1.5+3.4*e),s=U(i*.8);n.b.px=.06,n.b.py=2.3,n.b.y+=.04*U(t*1.2)-(.55-.09*U(i*.5))*e,n.b.x+=.15*s*e,n.b.ry+=.17*kt(i*.8)*e,n.b.rx+=.1*e,n.b.rz+=.03*U(t*.8)-.16*s*e,ue(n);let r=n.mot("sv",n.sv*e,5);n.F("is0",-.12*e,.4*e,-.44*e);let a=n.c.hall===void 0?0:.62*Vn(-kt(n.c.hall));n.R("is0",(2.02-a)*e+.05*U(t*1.7),0,-.06*e);for(let o=1;o<9;o++)n.R("is"+o,(.05+.07*e)*U(i-o*.65),.05*U(t*1.3-o*.6),.04*U(t*1.2-o*.5)+(_1[o]+(.07+.012*o)*U(i*.8-.7-o*.55))*e+.05*r);for(let o=9;o<13;o++)n.F("is"+o,.03*U(t*1.4+o),.03*U(t*1.7+o*2),0),n.E("is"+o,t*.6,t*.4,0)}},tomrum:{storlek:.8,svav:1,karna:1.45,gang(n){n.m.w=(n.m.w||0)+n.dt*(1.1+1*n.v);let t=n.m.w,{g:e}=n;n.b.y+=.05+.03*U(n.t*.8)+.04*U(t*.5)*e,n.b.rx+=.12*e,n.b.rz+=.014*U(n.t*.6)+.055*U(t*.5)*e,n.b.ry+=.09*kt(t*.5)*e;for(let i=0;i<20;i++){let s=n.c.B.lada[n.nr["berg"+i]].mitt,r=s.x,a=s.y-1.45,o=Math.hypot(r,a)||1,l=i<15?Vn(U(t-i*.42))**2:0,c=(.022+.02*e)*(1+U(t-i*.62))+.2*l*e;n.F("berg"+i,r/o*c,a/o*c,.03*U(t*.7-i*.9)+(.1*l-.03*o)*e),n.E("berg"+i,.05*U(t*.5+i*1.3)+.1*l*e,.06*U(t*.4+i*2.1),.05*U(t*.6+i)-.3*l*e*Math.sign(r||1))}}},gryning:{storlek:.8,famn:4.35,oga:null,mot:1,karna:1.8,losa:["spill"],steg:.48,max:8.5,gang(n,t){Qe(n,"lar","ben",null,.54,.55,.02),Cn(n,.07,.05,.05);let e=.012+.012*n.a+.05*t.puls+.17*(t.luft||0);for(let[i,s,r]of Me){let a=.05*U(n.f+s)*n.g;n.F("huvud"+i,r*e*.9,.012*U(n.t*1.1+.6),a*.4),n.F("brost"+i,r*e*1.25,.008*n.a,a),n.F("hoft"+i,r*e*.7,0,a),n.R("axel"+i,.05*U(n.f+s)*n.g,0,r*.02*U(n.t*.9+s)),n.R("over"+i,.08*U(n.f+s+.4)*n.g+.02*n.a,0,r*.03*U(n.t*.8+s)),n.R("nedre"+i,.08*U(n.f+s+.8)*n.g,0,r*(.04*U(n.t*.8+s-.6)+.08*n.g)),n.R("hand0"+i,0,0,r*.04*U(n.t*.9+s-1))}n.efter("spill",.12,.05)}},kollaps:{kant:[.2,.32],storlek:.9,oga:null,mot:1,karna:1.52,fri:["spetsV","spetsH","handV","handH",...[0,1,2,3,4,5].flatMap(n=>["spiral"+n+"V","spiral"+n+"H"])],steg:.42,max:10,gang(n){n.m.w=(n.m.w||0)+n.dt*(.22+.85*n.v);let t=n.m.w;Qe(n,"lar",null,"ben",.62,0,.06),n.b.y+=0,n.b.rx+=.08*n.g,n.b.rz-=.04*kt(n.f)*n.g;let e=[...[0,1,2,3,4,5].map(i=>"spiral"+i),"hand"];for(let[i,,s]of Me)e.forEach((r,a)=>{let o=n.c.B.lada[n.nr[r+i]].mitt,l=Math.atan2(o.y-1.52,o.x)-t,c=Vn(-U(l));n.K(r+i,0,1.52,-t,-.36*c*c*(a/6)+.012*U(n.t*1.4-a*.7))})}}};function M1(n){return Ir(n)}var Fe={P0:.545,C:[[-.26,-.2825,-.3073,-.3337,-.3607,-.3863,-.4082,-.4239,-.4346,-.4429,-.4497,-.4544,-.4562,-.4559,-.4547,-.4509,-.4375,-.4056,-.3577,-.2981,-.2297,-.1522,-.0649,.0315,.1355,.2455,.36,.4772,.5951,.7116,.824,.9299,1.0262,1.1095,1.178,1.2314,1.2708,1.2948,1.3013,1.2881,1.2532],[0,.0337,.0736,.1214,.1787,.2463,.3241,.4109,.5033,.5978,.6948,.7964,.9051,1.0156,1.1287,1.2641,1.4134,1.5507,1.6763,1.7934,1.9012,1.9988,2.0854,2.1596,2.2203,2.2671,2.2992,2.3158,2.3163,2.3004,2.2677,2.219,2.1547,2.0756,1.9851,1.887,1.7846,1.6794,1.5733,1.4698,1.3726]],TH:[2.165,2.1484,2.1047,2.0458,1.9755,1.8902,1.7979,1.7104,1.6685,1.6492,1.6308,1.6025,1.5749,1.5647,1.5535,1.5252,1.4198,1.268,1.1504,1.0518,.9547,.842,.7199,.5916,.4653,.3383,.2074,.0735,-.0646,-.209,-.3562,-.5075,-.6741,-.8431,-1.0012,-1.1398,-1.2712,-1.4249,-1.5997,-1.8014,-2.0221],FART:[1.511,1.7436,2.0261,2.3537,2.7126,3.0706,3.3911,3.6472,3.7675,3.8337,3.9578,4.2066,4.441,4.3647,4.8478,5.9063,5.886,5.4626,5.3205,5.1889,5.0363,4.9518,4.8934,4.8422,4.8024,4.7698,4.7468,4.7293,4.7137,4.6962,4.6787,4.6548,4.6178,4.577,4.5071,4.436,4.3525,4.2908,4.2193,4.149,4.1452],tal:{Ln:[.62,.6253,.634,.6457,.6599,.6763,.6943,.7137,.7338,.7545,.7751,.7953,.815,.834,.8523,.8698,.8863,.9019,.9164,.9298,.9419,.9527,.9621,.9701,.9768,.9824,.9869,.9905,.9934,.9956,.9974,.9988,1,1.001,1.0018,1.002,1.0015,.9999,.9972,.9931,.9873,.9797,.97,.9583,.9448,.9294,.9124,.8938,.8736,.8521,.8294,.806,.7823,.7587,.7358,.714,.6937,.6753,.6591,.6452,.634,.6256,.6203,.6184],Lu:[.34,.3286,.3225,.3214,.3247,.3321,.3431,.3573,.3742,.3935,.4147,.4373,.4613,.4864,.5126,.5397,.5677,.5964,.6258,.6557,.686,.7166,.7474,.7783,.8088,.8387,.8676,.8951,.9209,.9446,.966,.9845,1,1.0121,1.0212,1.0275,1.0315,1.0336,1.0341,1.0334,1.0319,1.0299,1.0277,1.0244,1.0191,1.0107,.9985,.9813,.9583,.9284,.8917,.8495,.8032,.7541,.7037,.6534,.6046,.5583,.515,.4751,.4389,.4069,.3795,.3571],K:[.7,.6709,.6477,.6298,.6167,.6075,.6018,.5987,.5978,.5983,.5996,.6012,.6028,.6047,.6071,.6101,.614,.6187,.6247,.6319,.6406,.6509,.6631,.6771,.6929,.7102,.7288,.7487,.7696,.7914,.8138,.8367,.86,.8834,.9068,.9298,.9524,.9743,.9953,1.0152,1.0337,1.0506,1.0659,1.0793,1.091,1.1007,1.1086,1.1145,1.1185,1.1205,1.1201,1.1168,1.1097,1.0982,1.0816,1.0591,1.0299,.9944,.9539,.9101,.8647,.8194,.7757,.7354],l:[14,12.7536,11.9193,11.4298,11.2179,11.2166,11.3585,11.5766,11.8036,11.9724,12.0157,11.8734,11.543,11.0515,10.4258,9.6931,8.8802,8.0143,7.1224,6.2314,5.3685,4.5606,3.8347,3.2108,2.6951,2.292,2.0061,1.8417,1.8033,1.8955,2.1227,2.4894,3,3.6594,4.474,5.4505,6.5957,7.9163,9.419,11.1107,12.9979,15.0876,17.3703,19.7801,22.2383,24.6663,26.9854,29.1169,30.9822,32.5032,33.6287,34.346,34.6459,34.5188,33.9553,32.9459,31.4818,29.5986,27.4029,25.0078,22.5264,20.0718,17.7572,15.6955],Wn:[1.12,1.1123,1.1042,1.0956,1.0866,1.0771,1.0672,1.0568,1.046,1.0346,1.0229,1.0107,.9982,.9856,.973,.9607,.9489,.9378,.9276,.9183,.9104,.9039,.899,.8958,.8943,.8942,.8953,.8976,.9008,.9048,.9094,.9146,.92,.9256,.9314,.9375,.9438,.9504,.9573,.9646,.9722,.9803,.9889,.998,1.0075,1.0177,1.0285,1.0399,1.0519,1.0647,1.078,1.0913,1.1042,1.1162,1.1268,1.1354,1.1417,1.1454,1.1467,1.1459,1.1432,1.1391,1.1336,1.1272],Wu:[1.55,1.5985,1.6417,1.6794,1.711,1.7363,1.7549,1.7663,1.7703,1.7664,1.7542,1.7335,1.705,1.6698,1.629,1.5838,1.5353,1.4847,1.4331,1.3817,1.3316,1.2839,1.2398,1.2,1.1644,1.1326,1.1046,1.08,1.0585,1.0401,1.0243,1.011,1,.9909,.9836,.9778,.9732,.9696,.9667,.9643,.9621,.9599,.9575,.9552,.9533,.9522,.9522,.9536,.9569,.9622,.9701,.9814,.9968,1.0169,1.0425,1.0744,1.1132,1.1589,1.2101,1.2653,1.3231,1.3819,1.4403,1.4969],x:[-.12,-.1301,-.1376,-.1429,-.1462,-.1478,-.148,-.1471,-.1454,-.1431,-.1406,-.1381,-.1357,-.1333,-.1308,-.1281,-.1252,-.1219,-.1183,-.1142,-.1096,-.1044,-.0985,-.0919,-.0847,-.0771,-.069,-.0608,-.0524,-.044,-.0357,-.0277,-.02,-.0128,-.0059,7e-4,.0072,.0135,.0199,.0264,.0332,.0403,.0477,.0552,.0623,.0687,.0741,.0779,.0799,.0796,.077,.072,.0647,.0553,.0437,.0303,.0149,-.0021,-.0202,-.0388,-.0574,-.0753,-.0921,-.1072]},oga:[[.2197,.1921,-.1293,-.1405,-.1539,-.1554,-.1464,.1492,.1578,.1682,.1796,.1887,.1771,.1642,.1508,.1369,.1574,.1779,.1988,.2208,.2446,.2709,.3004,.3335,.3695,.4076,.4472,.4872,.5268,.5651,.5954,.62,.6438,.6666,.6888,.7111,.7339,.7575,.7821,.8078,.8346,.8623,.8902,.9159,.9369,.951,.957,.9535,.9398,.9155,.8809,.8381,.7888,.7345,.676,.6142,.5494,.496,.4669,.4283,.3802,.335,.2917,.2648],[.9041,.9539,.8948,.9166,.9523,.9817,1.0247,1.1569,1.1809,1.213,1.2392,1.2654,1.2994,1.3402,1.3856,1.4334,1.4746,1.5145,1.5524,1.5872,1.618,1.6437,1.6631,1.6754,1.6803,1.6777,1.6677,1.6506,1.6266,1.5961,1.5715,1.5516,1.5276,1.4999,1.4685,1.4333,1.3942,1.351,1.3034,1.2511,1.1939,1.1312,1.0632,.9912,.9175,.8445,.7746,.7105,.6544,.6088,.5748,.5524,.5412,.5404,.5493,.5668,.5921,.6155,.6262,.6498,.6855,.723,.7706,.8401]]};var un=Fe.FART.length,is=13,eo=.95,js=Fe.tal.K.length,Lr=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},b1=n=>-.1*Lr(.25,-.65,n)+.02*Lr(.2,.6,n),S1=n=>1-.2*Lr(.1,-.75,n),Ur=(n,t)=>{let e=(t-Math.floor(t))*js,i=Math.floor(e),s=e-i,r=n[(i+js-1)%js],a=n[i%js],o=n[(i+1)%js],l=n[(i+2)%js];return a+.5*s*(o-r+s*(2*r-5*a+4*o-l+s*(3*(a-o)+l-r)))},Pc=[],Dr=[];for(let n=0;n<un;n++){let t=n/(un-1);Pc.push(Lr(0,.3,t)),Dr.push(Lr(.14,.62,t))}function pf(n,t){for(let e=0;e<is;e++){let i=-eo+2*eo*e/(is-1),s=n+b1(i),r=S1(i),a={};for(let d in Fe.tal)a[d]=Ur(Fe.tal[d],s);let o=Fe.C[0][0]+a.x,l=Fe.C[1][0],c=0,h=0,u=a.l*Math.PI/180,f=r**.6;for(let d=0;d<un;d++){let g=Fe.TH[0]+(Fe.TH[d]-Fe.TH[0])*(1+(a.K-1)*Pc[d])-u*Pc[d],v=Fe.FART[d]*r*(a.Ln*(1-Dr[d])+a.Lu*Dr[d]),m=Math.cos(g)*v,p=Math.sin(g)*v;d&&(o+=(m+c)/2/(un-1),l+=(p+h)/2/(un-1)),c=m,h=p;let x=(e*un+d)*5,_=g-Fe.TH[d];t[x]=o,t[x+1]=l,t[x+2]=Math.cos(_),t[x+3]=Math.sin(_),t[x+4]=(a.Wn*(1-Dr[d])+a.Wu*Dr[d])*f}}return t}var df=new Float32Array(5);function mf(n,t,e){let i=Math.min(is-2,t|0),s=Math.min(un-2,e|0),r=t-i,a=e-s,o=(i*un+s)*5,l=o+un*5,c=(1-r)*(1-a),h=(1-r)*a,u=r*(1-a),f=r*a;for(let d=0;d<5;d++)df[d]=n[o+d]*c+n[o+5+d]*h+n[l+d]*u+n[l+5+d]*f;return df}function E1(n){if(n.vila)return n.vila;let t=n.delar[0].geometri,e=t.attributes.position,i=t.attributes.normal,s=e.count,r=n.skala,a=pf(Fe.P0,new Float32Array(is*un*5)),o=1+.14*(1-Ur(Fe.tal.Lu,Fe.P0)),l=[],c=new Float32Array(s*7),h=[];for(let u=0;u<s;u++){let f=n.vag[u];if(f===65535)continue;let d=e.getZ(u)*r/o,g=Math.max(0,Math.min(is-1.001,(d+eo)/(2*eo)*(is-1))),v=Math.min(un-1.001,f/65e3*(un-1)),m=mf(a,g,v),p=e.getX(u)*r-m[0],x=e.getY(u)*r-m[1],_=m[2],y=m[3],I=m[4],E=i.getX(u),R=i.getY(u),T=l.length*7;c[T]=g,c[T+1]=v,c[T+2]=(p*_+x*y)/I,c[T+3]=(x*_-p*y)/I,c[T+4]=d,c[T+5]=E*_+R*y,c[T+6]=R*_-E*y,l.push(u),f>60500&&h.push(u)}return n.vila={V:Uint32Array.from(l),D:c.slice(0,l.length*7),kam:h}}var no=class{constructor(t){this.info=t;let e=t.delar[0].geometri,i=e.attributes.position,s=e.attributes.normal,r=i.count;this.v=E1(t),this.T=new Float32Array(is*un*5),this.p=null,this.P=new Float32Array(r*3),this.N=new Int8Array(r*4);for(let a=0;a<r;a++)this.P[a*3]=i.getX(a),this.P[a*3+1]=i.getY(a),this.P[a*3+2]=i.getZ(a),this.N[a*4]=Math.round(s.getX(a)*127),this.N[a*4+1]=Math.round(s.getY(a)*127),this.N[a*4+2]=Math.round(s.getZ(a)*127);this.egna=[],this.pa=new Lt(this.P,3).setUsage(Re),this.na=new Lt(this.N,4,!0).setUsage(Re),this.oga=[0,0]}gor(t){if(this.oga[0]=Ur(Fe.oga[0],t-.004),this.oga[1]=Ur(Fe.oga[1],t-.004),this.p!==null&&Math.abs(this.p-t)<1e-4)return;this.p=t;let e=pf(t,this.T),{V:i,D:s}=this.v,r=1/this.info.skala,a=(1+.14*(1-Ur(Fe.tal.Lu,t)))*r,o=this.P,l=this.N;for(let c=0,h=0;c<i.length;c++,h+=7){let u=i[c],f=mf(e,s[h],s[h+1]),d=s[h+2]*f[4],g=s[h+3]*f[4],v=f[2],m=f[3],p=u*3;o[p]=(f[0]+d*v-g*m)*r,o[p+1]=Math.max(-.04,f[1]+d*m+g*v)*r,o[p+2]=s[h+4]*a,l[u*4]=(s[h+5]*v-s[h+6]*m)*127,l[u*4+1]=(s[h+5]*m+s[h+6]*v)*127}this.pa.needsUpdate=this.na.needsUpdate=!0}kam(t){let e=this.v.kam,i=e[Math.floor(Math.random()*e.length)]*3,s=this.info.skala;return t.set(this.P[i]*s,this.P[i+1]*s,this.P[i+2]*s)}form(t){let e=new qt;for(let i in t.attributes)e.setAttribute(i,t.attributes[i]);return e.setIndex(t.index),e.setAttribute("position",this.pa),e.setAttribute("normal",this.na),this.egna.push(e),e}slut(){for(let t of this.egna){for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);t.setIndex(null),t.dispose()}this.egna=[]}};var Wn=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Di=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Gn=(n,t,e)=>{let i=Wn((e-n)/(t-n));return i*i*(3-2*i)},fi=.95,gf=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],...[1,-1].flatMap(n=>[1,-1].flatMap(t=>[1,-1].map(e=>[n*.577,t*.577,e*.577]))),[.7,-.7,0],[-.7,-.7,0],[0,-.7,.7],[0,-.7,-.7]];function w1(n){if(n.skelett)return n.skelett;let t=n.delar.length,e={};n.delar.forEach((A,L)=>e[A.namn]=L);let i=n.delar[0].geometri,s=i.index.array,r=i.attributes.position,a=n.skala,o=(A,L)=>r.getComponent(A,L)*a,l=n.delar.map(A=>A.under?e[A.under]:-1),c=n.delar.map(A=>new D(...A.led)),h=c.map((A,L)=>l[L]<0?A.clone():A.clone().sub(c[l[L]])),u=[],f=n.delar.map((A,L)=>{let H=gf.map(()=>[-1e9,0]),B=[9,9,9],K=[-9,-9,-9],G=new Set;for(let et=A.fran;et<A.fran+A.antal;et++){let mt=s[et];if(G.has(mt))continue;G.add(mt);let Xt=o(mt,0),$=o(mt,1),nt=o(mt,2);[Xt,$,nt].forEach((dt,rt)=>{dt<B[rt]&&(B[rt]=dt),dt>K[rt]&&(K[rt]=dt)}),gf.forEach((dt,rt)=>{let At=Xt*dt[0]+$*dt[1]+nt*dt[2];At>H[rt][0]&&(H[rt]=[At,mt])})}u.push({lo:B,hi:K,mitt:new D(...B.map((et,mt)=>(et+K[mt])/2)),r:Math.hypot(K[0]-B[0],K[1]-B[1],K[2]-B[2])/2});let j=[...new Set(H.map(et=>et[1]))],q=new Float32Array(j.length*3);return j.forEach((et,mt)=>{q[mt*3]=o(et,0)-c[L].x,q[mt*3+1]=o(et,1)-c[L].y,q[mt*3+2]=o(et,2)-c[L].z}),q}),d=[],g=A=>{d.includes(A)||(l[A]>=0&&g(l[A]),d.push(A))};for(let A=0;A<t;A++)g(A);let v=l.map((A,L)=>{let H=0,B=L;for(;l[B]>=0;)B=l[B],H++;return H}),m=new Uint8Array(r.count);n.delar.forEach((A,L)=>{for(let H=A.fran;H<A.fran+A.antal;H++)m[s[H]]=L});let p=ff[n.id]||{},x=n.delar.map(A=>(p.losa||[]).some(L=>A.namn.startsWith(L))),_=n.delar.map(A=>(p.ligger||[]).some(L=>A.namn.startsWith(L)&&/^\d*$/.test(A.namn.slice(L.length)))),y=l.map((A,L)=>!x[L]&&!_[L]&&!(p.fri||[]).includes(n.delar[L].namn)),I=[9,9,9],E=[-9,-9,-9];u.forEach((A,L)=>{if(!x[L])for(let H=0;H<3;H++)I[H]=Math.min(I[H],A.lo[H]),E[H]=Math.max(E[H],A.hi[H])});let R=new D((I[0]+E[0])/2,(I[1]+E[1])/2,0),T=l.map((A,L)=>{let H=A<0?u[L].mitt.clone().sub(R):h[L].clone().add(u[L].mitt).sub(c[L]);return H.lengthSq()>1e-5?H.normalize():new D(0,1,0)}),b=n.delar.map((A,L)=>L).filter(A=>l[A]>=0&&!x[A]&&Math.abs(c[A].x)>.35&&(l[l[A]]===void 0||Math.abs(c[l[A]].x)<.35||v[A]===1)&&u[A].mitt.y>R.y*.75),M=E[1],P=Math.max(E[0],-I[0]),k=A=>{let L=u[A].lo[1];for(let H=0;H<t;H++){let B=l[H];for(;B>=0&&B!==A;)B=l[B];B===A&&(L=Math.min(L,u[H].lo[1]))}return L};return n.skelett={n:t,nr:e,far:l,led:c,hem:h,lada:u,under:k,stod:f,ordning:d,djup:v,los:x,ligger:_,delAv:m,N:i.attributes.normal,P:r,sk:a,fast:y,ut:T,mitt:R,armar:b,S:p,h:M,b:P,storlek:p.storlek??Wn(Math.min(2.34/M,2.5/(2*P)),.7,1.02)}}var Ks=new Ee,ro=new mn,io=new D,T1=new D,ss=new Tt,xf=new Tt,Ux=new D(1,1,1),Ys=new D,vf=["x","y","z","rx","ry","rz","lz","px","py","pz","s"],so=(n,t,e,i)=>(ro.set(t,e,i),Ks.setFromEuler(ro),n.multiply(xf.makeRotationFromQuaternion(Ks))),ao=class{constructor(t,e,i,s={}){let r=this.B=w1(e),a=r.n;Object.assign(this,{id:t,info:e,mat:i,val:s,ny:!0,S:r.S,art:t}),this.rot=new on,this.led={},this.extra=[],this.skivor=[],this.linje=null,this.r=new Float32Array(a*3),this.d=new Float32Array(a*3),this.e=new Float32Array(a*3),this.k=new Float32Array(a).fill(1),this.M=Array.from({length:a},()=>new Tt),this.G=Array.from({length:a},()=>new Tt),this.kroppM=new Tt,this.delM=e.delar.map(()=>({matrixWorld:new Tt})),e.delar.forEach((l,c)=>this.led[l.namn]={userData:{nat:this.delM[c],del:l}}),this.b={x:0,y:0,z:0,rx:0,ry:0,rz:0,px:r.mitt.x,py:r.mitt.y,pz:0,s:1},this.t=Math.random()*40,this.blink=1+Math.random()*3,this.blinkar=0,this.fas=Math.random()*6.28,this.vag=0,this.g=0,this.fart=0,this.lutning=0,this.svang=0,this.forraV=null,this.titt=new Mt,this.tittMal=new Mt,this.eld=0,this.eldMal=0,this.lage="sta",this.lagesTid=0,this.tryck=this.tryckV=0,this.slag=1,this.puls=0,this.mer=1,this.oka=0,this.minne={},this.golv=0,this.synlig_=1,this.framat=new D(0,0,1);let o=r.S.oga===null?-1:r.nr[r.S.oga??e.ansikte]??0;this.KW=new Tt,this.mot=new D(0,.79,.61),this.ogon=e.ogon.map(l=>({userData:l,bar:r.nr[l.del]??o,position:new D(l.x,l.y,l.z),matrixWorld:new Tt,material:{uniforms:{uFarg:{value:new lt(l.farg||s.glod||e.glod)},uBlink:{value:0},uEld:{value:0},uStyrka:{value:1},uVisir:{value:0},uHalv:{value:new Mt(l.b,l.h)},uArg:{value:new Mt(l.arg||0,l.sida||1)}}}})),e.vag&&(this.vagen=new no(e)),this.styrka(s.renhet??50,s.klass??0)}get u(){return this.mat.uniforms_}get matt(){return{h:this.B.h*this.B.storlek,b:this.B.b*this.B.storlek}}get topp(){return this.B.h*this.storMal}get mattL(){return{h:this.B.h,b:this.B.b,k:this.S.karna}}get skalan(){return this.rot.matrixWorld.elements[5]||this.storMal}plats(t,e,i,s,r){let a=t===null?void 0:this.B.nr[t];return a===void 0?r.set(e,i,s).applyMatrix4(this.KW):r.set(e,i,s).multiplyScalar(1/this.info.skala).applyMatrix4(this.delM[a].matrixWorld)}mitten(t,e){let i=this.B.nr[t],s=this.B.lada[i??0].mitt;return this.plats(t,s.x,s.y,s.z,e)}glimt(t,e){let{delAv:i}=this.B,s=this.vagen?.pa||this.B.P,r=this.vagen?.na||this.B.N;for(let a=0;a<6;a++){let o=Math.floor(Math.random()*s.count),l=this.delM[i[o]].matrixWorld;if(e.set(r.getX(o),r.getY(o),r.getZ(o)).transformDirection(l),!(e.dot(this.mot)<.35))return t.set(s.getX(o),s.getY(o),s.getZ(o)).applyMatrix4(l).addScaledVector(e,.03*this.skalan),!0}return!1}gor(t,e){t!=="sla"&&(this.byter=!0),this.lage=t,this.lagesTid=0,e&&(this.auraSek=e)}studs(t=-3){this.tryckV+=t}styrka(t,e=0){let i=this.ren=Wn(t/100);this.klass=e,this.storMal=this.B.storlek*(.955+.075*i)*(1+.018*e),this.ogonljus=.62+.62*i,this.u.uGlodStyrka.value=this.glodBas=(this.info.ljus??1)*(.45+1.15*i)*(1+.035*e),this.isar=(this.S.isar??1)*(.004+.012*i+.002*e)}losa(t){this.synlig_=1-Math.min(1,t*1.6)}steg(t){let e=this.B,i=this.S,s=this.b,r=e.n;this.t+=t,this.dt_=t,this.lagesTid+=t;let a=this.t,o=this.lagesTid;this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let l=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.titt.x=Di(this.titt.x,this.tittMal.x,6,t),this.titt.y=Di(this.titt.y,this.tittMal.y,6,t);let c=this.fart/this.storMal;this.g=Di(this.g,Wn(this.fart/1.3),this.fart>.1?7:5,t),this.v=c,this.vag+=c*t;let h=i.steg??.7,u=c>.05?Math.min(i.max??12,Math.max(i.min??2.2,c/h)):(i.vila??0)+(this.g>.03?3:0);this.fas+=t*u;let f=this.rot.rotation.y;if(this.forraV!==null&&t>0){let m=f-this.forraV;m=Math.atan2(Math.sin(m),Math.cos(m)),this.svang=Di(this.svang,Wn(m/t,-5,5),6,t)}this.forraV=f,this.tryckV+=(-this.tryck*190-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let d=Wn(this.tryck,-.35,.35);this.r.fill(0),this.d.fill(0),this.e.fill(0),this.k.fill(1),s.x=s.y=s.z=s.rx=s.ry=s.rz=s.lz=0,s.px=e.mitt.x,s.py=e.mitt.y,s.pz=0,s.s=1,s.rull=0,this.oka=0,this.hopp=0,this.sprang=0,this.flyger=!1,this.svav=i.svav?1:0;let g=this.g,v=this.q||(this.q=new Ic(this));if(v.tt=this.tt=(this.tt??a)+t*(1+g),v.t=a,v.g=g,v.l=1-g,v.f=this.fas,v.w=u,v.paren=null,v.tar=null,v.v=c,v.a=Math.sin(a*1.12),v.dt=t,v.sv=this.svang,v.vag=this.vag,s.rz-=Wn(this.svang*.055,-.2,.2)*g,i.gang?.(v,this),v.tar!==null){let m=Math.floor((this.fas+v.tar)/Math.PI);m!==this.trampN&&(this.trampN=m,g>.35&&(this.tramp=(this.tramp||0)+1))}this.trampar=v.tar!==null,this.lagena(v,o,t,a),this.strid?.fore(v,t),this.overgang(t),this.oka-=d*.35,this.stall(a,t,l)}overgang(t){let{r:e,d:i,b:s}=this,r=e.length,a=this.forra||(this.forra={t:9,nu:new Float32Array(2*r+13),av:new Float32Array(2*r+13),ny:new Float32Array(2*r+13)}),o=a.ny;if(o.set(e),o.set(i,r),vf.forEach((l,c)=>o[2*r+c]=s[l]),o[2*r+11]=this.oka,o[2*r+12]=this.hopp,this.byter&&(this.byter=!1,a.klar)){for(let l=0;l<o.length;l++)a.av[l]=a.nu[l]-o[l];a.t=0}if(a.klar=!0,a.t<.3){a.t+=t;let l=Wn(a.t/.3),c=(1-l)*(1-l)*(1+2*l);for(let h=0;h<o.length;h++)o[h]+=a.av[h]*c;e.set(o.subarray(0,r)),i.set(o.subarray(r,2*r)),vf.forEach((h,u)=>s[h]=o[2*r+u]),this.oka=o[2*r+11],this.hopp=o[2*r+12]}a.nu.set(o)}lagena(t,e,i,s){let{b:r,S:a,B:o}=this,l=0,c=1,h=(g,v)=>{for(let m of o.armar){let p=Math.sign(o.led[m].x)||1;this.r[m*3+2]+=p*g,this.r[m*3]-=v}},u=Math.exp(-14*i);this.luft=(this.luft||0)*u,this.huk=(this.huk||0)*u;let f=null;if(this.lage==="jubla")(!this.strid||this.hackar>0)&&(this.hackar=1.6),f=Ju(this,t,e,i),l=f.eld,this.lattad=a.svav?1:0,f.klar&&(this.lage="sta");else if(this.lage==="aura"){let g=fi,v=this.auraSek||3,m=Gn(0,g*.9,e)*(1-Gn(g,g+.09,e)),p=Gn(g,g+.2,e)*(1-Gn(g+v,g+v+1.1,e)),x=Math.exp(-(((e-g-.13)/.12)**2)),_=Math.sin(s*1.5);h(-.16*m+(.46+.05*_)*p+.14*x,-.2*m+.14*p),this.hopp+=(.34+.03*_)*p+.1*x,r.rx+=.2*m-.1*p,r.rz+=Math.sin(e*54)*.01*m,l=Math.max(.35*m,p),this.oka+=-.8*this.isar*m+(.075+.04*this.ren+.006*this.klass)*p*(1+.1*_)+.075*x,this.samman=m;let y=this.klass>8;c=1-.45*m+(y?.18:.8)*p+(y?.1:.5)*x,e>g+v+1.15&&(this.lage="sta")}else if(this.lage==="vinka"){let g=Gn(0,.45,e)*(1-Gn(1.35,2,e));l=.55*g,a.vinka?a.vinka(t,g,e):(r.rx+=.24*Math.sin(Gn(.4,1.3,e)*Math.PI),this.hopp+=.2*Math.sin(Gn(.15,.65,e)*Math.PI)+.14*Math.sin(Gn(.75,1.15,e)*Math.PI),r.rz+=.13*Math.sin(e*7)*g),e>2&&(this.lage="sta")}else if(this.lage==="sla")this.hackar=1.6,l=.35,e>(this.igen?.7:.55)&&(this.lage="sta");else if(this.lage==="skydda")this.hackar=1.6,l=.7*(1-Gn(.85,1.2,e)),e>1.2&&(this.lage="sta");else if(this.lage==="traff"){let g=Math.max(0,1-e/.45);r.rx-=.24*g,this.oka+=.09*g*g,r.rz+=Math.sin(e*40)*.05*g,e>.5&&(this.lage="sta")}if(this.hackar>0){let g=this.strid||new Za(this);g.th=Math.PI/2,g.sk=this.skalan,g.vand=1-g.w.sta,g.mal.set(1.35,.62,0),g.slagtid=.135,g.hall(f?f.pose:this.lage==="skydda"&&e<.95?"SKOLD":this.lage!=="sla"?"sta":e<.115?"HUGG":e<.33?"SLAG":this.igen?"HUGG":"sta"),g.lyfttid=e>.32?.3:e<.02&&g.pose!=="HUGG"?.12:g.lyfttid,r.z+=(g.S.stil?.62:.34)*g.w.SLAG-.1*g.w.HUGG,this.hackar-=i,this.hackar<=0&&(this.strid=null)}else f&&this.strid.hall(f.pose);if(this.strid){let g=this.strid;g.jub=f&&{vis:f.vis,L:e},g.turmal=f&&f.tur}this.eld=Di(this.eld,Math.max(l,this.eldMal||0),10,i);let d=this.lage==="jubla"||this.lage==="aura";this.puls=Di(this.puls||0,d?l:0,d?24:4,i),this.slag=a.takt?a.takt(s):1,this.u.uGlodStyrka.value=this.glodBas*c*this.slag}stall(t,e,i=0){let{B:s,S:r,b:a,r:o,d:l,e:c,k:h,M:u,G:f}=this,d=this.isar+this.oka;for(let E of s.ordning){let R=s.far[E],T=E*3,b=s.ut[E],M=s.los[E]?d*1.5:d*(s.djup[E]?1:.8),P=s.los[E]?.03:.0022+.006*this.ren*(r.isar??1);io.set(s.hem[E].x+l[T]+b.x*M,s.hem[E].y+l[T+1]+b.y*M+P*Math.sin(t*(s.los[E]?.95:1.4)+E*1.7),s.hem[E].z+l[T+2]+b.z*M);let k=u[E];ro.set(o[T],o[T+1],o[T+2]),Ks.setFromEuler(ro),k.compose(io,Ks,Ys.setScalar(h[E])),R>=0&&k.premultiply(u[R]),f[E].copy(k),s.los[E]?so(f[E],c[T]+Math.sin(t*.45+E)*.16,c[T+1]+Math.sin(t*.35+E*2)*.4,c[T+2]+Math.sin(t*.5+E*3)*.14):(c[T]||c[T+1]||c[T+2])&&so(f[E],c[T],c[T+1],c[T+2])}let g=this.kroppM;g.makeTranslation(a.px+a.x,a.py,a.pz+a.z),a.lz&&g.multiply(xf.makeRotationZ(a.lz)),so(g,a.rx-this.lutning,a.ry,a.rz);let v=null;a.rull&&(v=(this.kropp0||(this.kropp0=new Tt)).copy(g),so(g,a.rull,0,0)),a.s!==1&&g.scale(Ys.setScalar(a.s)),this.bakvand&&g.scale(Ys.set(1,1,-1)),g.multiply(ss.makeTranslation(-a.px,-a.py,-a.pz)),v&&v.multiply(ss);let m=1e3,p=g.elements;for(let E=0;E<s.n;E++)if(s.fast[E]){let R=ss.multiplyMatrices(g,f[E]).elements,T=s.stod[E];for(let b=0;b<T.length;b+=3){let M=R[1]*T[b]+R[5]*T[b+1]+R[9]*T[b+2]+R[13];M<m&&(m=M)}}let x=-m;if(this.flyger)x=Math.max(x,this.avstamp??x),this.rest=x+m;else{let E=this.rest||0;this.rest=Math.max(E*Math.exp(-30*this.dt_),E-2.2*this.dt_),x+=this.rest,this.avstamp=x}let y=(this.vagen?.02:this.svav>.999?Math.max(0,.05-m-a.y-(this.lattad?this.hopp:0)):x*(1-this.svav)+this.svav*Math.max(0,.05-m-a.y))+a.y+this.hopp+this.sprang;if(p[13]+=y,v&&(v.elements[13]+=y),this.golv=m,this.vagen){this.vagen.gor(this.vagfas??.545);let E=this.ogon[0].position,R=this.vagen.oga;E.x=R[0],E.y=R[1]}this.lattad&&this.lage!=="jubla"&&Math.abs(this.hopp)<.001&&(this.lattad=0),this.efter?.(g,f,e);for(let E=0;E<s.n;E++)s.ligger[E]||f[E].premultiply(v&&s.los[E]?v:g);this.strid?.efter(f,g,e),this.rot.scale.setScalar(this.storMal);let I=this.info.skala;for(let E=0;E<s.n;E++){let R=f[E],T=s.led[E];if(s.ligger[E]){let b=E*3,M=s.stod[E],P=R.elements,k=1e3;for(let A=0;A<M.length;A+=3)k=Math.min(k,P[1]*M[A]+P[5]*M[A+1]+P[9]*M[A+2]);P[13]=-k+Math.max(0,l[b+1])-.012,this.strid?.mark(E,R,e)}R.multiply(ss.makeTranslation(-T.x,-T.y,-T.z)).scale(Ys.setScalar(I))}for(let E of this.ogon){let R=E.material.uniforms;R.uBlink.value=i,R.uEld.value=this.eld,R.uStyrka.value=this.synlig_*this.ogonljus*(E.ljus??1)}}varld(t){this.rot.updateMatrix(),this.rot.matrixWorld.copy(this.rot.matrix),this.framat.set(Math.sin(this.rot.rotation.y),0,Math.cos(this.rot.rotation.y));let e=this.rot.matrixWorld,i=this.info.skala,s=this.S;this.KW.multiplyMatrices(e,this.kroppM);for(let r=0;r<this.B.n;r++)this.delM[r].matrixWorld.multiplyMatrices(e,this.G[r]);if(this.strid?.ras&&this.strid.fallna(this.delM),t)for(let r=0;r<this.B.n;r++)t[r].copy(this.delM[r].matrixWorld);for(let r of this.ogon){let a=r.position;if(r.bar<0){if(r.matrixWorld.copy(this.KW),s.mot){io.set(a.x,a.y,a.z).applyMatrix4(this.KW);let o=this.skalan;Ks.setFromUnitVectors(T1.set(0,0,1),this.mot),r.matrixWorld.compose(io,Ks,Ys.setScalar(o)).multiply(ss.makeTranslation(-a.x,-a.y,-a.z))}}else r.matrixWorld.copy(this.delM[r.bar].matrixWorld).scale(Ys.setScalar(1/i));r.matrixWorld.multiply(ss.makeTranslation(a.x+this.titt.x*.035,a.y+this.titt.y*.03,a.z)),r.userData.lut&&r.matrixWorld.multiply(ss.makeRotationZ(-r.userData.lut))}}slut(){if(!this.borta){this.borta=!0,this.mat.dispose(),this.vagen?.slut();for(let t of this.extra)t.dispose?.();this.rot.removeFromParent(),this.slapp?.()}}},Ic=class{constructor(t){this.c=t,this.b=t.b,this.m=t.minne,this.nr=t.B.nr}finns(t){return this.nr[t]!==void 0}langd(t,e,i=1,s="V"){let r=this.c.B;return this.c.S.langd?.[t]??r.led[this.nr[t+s]].y-(e?r.led[this.nr[e+s]].y*i:0)}fri(t,e){let i=this.m;if(i.fri_===void 0){let s=this.c.B,r=9;for(let o of e?[e]:["V","H"]){let l=this.nr[t+o];l!==void 0&&(r=Math.min(r,s.under(l)))}let a=s.led[this.nr[t+"V"]??this.nr[t+"H"]].y-r;i.fri_=Math.acos(1-Wn((.3-r)/a,0,.55))}return i.fri_}jamn(t){let e=this.m;if(e.jamn_===void 0){let i=this.c.B,s=this.nr[t+"V"],r=this.nr[t+"H"];e.jamn_=s===void 0||r===void 0?0:Wn(-(i.under(s)-i.under(r))/(i.lada[s].mitt.x-i.lada[r].mitt.x||1),-.16,.16)}return e.jamn_}R(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.r;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}F(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.d;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}E(t,e,i=0,s=0){let r=this.nr[t];if(r===void 0)return;let a=this.c.e;a[r*3]+=e,a[r*3+1]+=i,a[r*3+2]+=s}S(t,e){let i=this.nr[t];i!==void 0&&(this.c.k[i]*=e)}K(t,e,i,s,r=0,a=1){let o=this.nr[t];if(o===void 0)return;let l=this.c.B.lada[o].mitt,c=this.c.B.led[o],h=c.x-e,u=c.y-i,f=Math.sin(s),d=Math.cos(s),g=Math.hypot(l.x-e,l.y-i)||1,v=(l.x-e)/g*r,m=(l.y-i)/g*r,p=(h+v)*d-(u+m)*f,x=(h+v)*f+(u+m)*d;this.F(t,p-h,x-u,0),this.R(t,0,0,s*a)}Y(t,e){let i=this.nr[t];if(i===void 0)return;let s=this.c.B.led[i],r=Math.sin(e),a=Math.cos(e);this.F(t,s.x*a+s.z*r-s.x,0,s.z*a-s.x*r-s.z),this.R(t,0,e,0)}efter(t,e=.1,i=.05){let s=this.m,r=s["z"+t]=Di(s["z"+t]||0,-this.v*e,2.6,this.dt),a=0;for(let o in this.nr)if(o.startsWith(t)&&/^\d*$/.test(o.slice(t.length))){let l=.6+a*7%5*.2;this.F(o,0,i*this.g*l,r*l),a++}}mot(t,e,i=5){return this.m[t]=Di(this.m[t]??e,e,i,this.dt)}};var jn=new Map,Uc=new Map,qe={value:0},A1={lugnt:()=>!1};function R1(n=3,t=26){let e=[...jn.keys()].filter(i=>!Uc.get(i));for(let[i,s]of[[r=>!r.endsWith(".s"),n],[r=>r.endsWith(".s"),t]]){let r=e.filter(i);for(;r.length>s;)C1(r.shift())}}function C1(n){let t=jn.get(n);t&&(jn.delete(n),t.then(e=>{e.farg.dispose(),e.form.dispose(),e.mat.dispose(),e.info.delar.forEach(i=>i.geometri.dispose())}).catch(()=>{}))}function $s(n,t){if(Uc.set(n,Math.max(0,(Uc.get(n)||0)+t)),t>0){let e=jn.get(n);e&&(jn.delete(n),jn.set(n,e))}else R1()}async function Ui(n,{srgb:t=!1,sida:e=0}={}){let i=await fetch(n);if(!i.ok)throw new Error(`${i.status} ${n}`);let s=await i.blob(),r={colorSpaceConversion:"none",premultiplyAlpha:"none"};e&&Object.assign(r,{resizeWidth:e,resizeHeight:e,resizeQuality:"medium"});let a=await createImageBitmap(s,r).catch(()=>createImageBitmap(s)),o=new Ne(a);return o.flipY=!1,o.colorSpace=t?en:En,o.generateMipmaps=!0,o.minFilter=On,o.anisotropy=4,o.needsUpdate=!0,o.onUpdate=()=>{a.close?.(),o.onUpdate=null},o}function P1(n){let t=new DataView(n);if(t.getUint32(0,!1)!==1129271887)throw new Error("Inte en Coro");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=i.horn,a=new Int16Array(n,s,r*4);s+=r*8;let o=new Int8Array(n,s,r*4);s+=r*4;let l=new Uint16Array(n,s,r*2);s+=r*4;let c=new Uint16Array(n,s,i.index);s+=i.index*2,i.vag&&(i.vag=new Uint16Array(n.slice(s,s+r*2)));let h=new Os(a,4),u=new Os(o,4),f={position:new Mr(h,3,0,!0),normal:new Mr(u,3,0,!0),uv:new Lt(l,2,!0)},d=new Lt(c,1),g=0,v=0;for(let m=0;m<r*4;m+=4){a[m+1]>g&&(g=a[m+1]);let p=Math.abs(a[m]);p>v&&(v=p)}i.matt={h:g/32767*i.skala,b:v/32767*i.skala};for(let m of i.delar){let p=new qt;for(let x in f)p.setAttribute(x,f[x]);p.setIndex(d),p.setDrawRange(m.fran,m.antal),p.boundingSphere=new zn(new D(0,1.2/i.skala,0),2.2/i.skala),m.geometri=p}return i}var Nx=(n,t="data/c/")=>$s(t+n,1),Ox=(n,t="data/c/")=>$s(t+n,-1);function I1(n,{liten:t=!1,bas:e="data/c/"}={}){let i=e+n+(t?".s":"");if(!jn.has(i)){let s=i,r=Promise.all([fetch(s+".bin").then(a=>{if(!a.ok)throw new Error(`${a.status} ${s}`);return a.arrayBuffer()}).then(P1),Ui(s+".f.webp",{srgb:!0}),Ui(s+".n.webp"),Ui(s+".m.webp")]).then(([a,o,l,c])=>({info:a,farg:o,form:l,mat:c}));r.catch(()=>jn.delete(i)),jn.set(i,r)}return jn.get(i)}var Dc=null,_f={value:null};function D1(){return Dc||(Dc=Ui("data/t/fin.webp").then(n=>(n.wrapS=n.wrapT=pr,_f.value=n,!0)).catch(()=>(Dc=null,!1))),Dc}var kc=`
  #ifdef KOD2
  float lasMetall(float b) { return clamp((0.485 - b) * 2.70, 0.0, 1.0); }
  float lasGlod(float b) { return clamp((b - 0.52) * 2.15, 0.0, 1.0); }
  #else
  float lasMetall(float b) { return clamp(b * 2.083, 0.0, 1.0) * step(b, 0.515); }
  float lasGlod(float b) { return clamp((b - 0.53) * 2.13, 0.0, 1.0); }
  #endif`;function U1({farg:n,form:t,mat:e,info:i},{glod:s="#ffffff",ljusstyrka:r=1,kant:a=1,env:o=1,nara:l=!1}={}){let c=i?.metall===!1?0:1,h=new Na({map:n,normalMap:t,normalMapType:yc,roughnessMap:e,metalnessMap:e,metalness:c,roughness:1,envMapIntensity:o});return i?.kod===2&&(h.defines.KOD2=""),h.uniforms_={uGlod:{value:new lt(s)},uGlodStyrka:{value:r},uKant:{value:a},uKantFarg:{value:new lt(s)},uTid:qe,uLos:{value:0},uLosFarg:{value:new lt(s)},uVit:{value:0},tKorn:_f,uKorn:{value:i?.korn??1},uAdel:{value:i?.adel??1},uSkala:{value:i?.skala??1},uSkimmer:{value:i?.skimmer??0},uStjarna:{value:i?.stjarna??0},uByter:{value:i?.byter??0},uHal:{value:i?.hal??0}},h.onBeforeCompile=u=>{Object.assign(u.uniforms,h.uniforms_),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObj;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>${kc}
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
        #include <opaque_fragment>`),l&&L1(u)},h.customProgramCacheKey=()=>"coro-yta-14"+(l?"n":""),h}function L1(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      float puls =`)}function k1(n){return new bt({side:De,uniforms:{uFarg:{value:new lt("#e9f0ff")},uTjock:{value:.011},uSynlig:{value:1},uOga:{value:new It(.5/n,1.6/n,.3/n,.05/n)}},vertexShader:"uniform float uTjock; varying vec3 vO; void main() { vO = position; vec4 p = modelViewMatrix * vec4(position, 1.0); vec3 n = normalMatrix * normal; p.xyz += normalize(vec3(n.xy, 0.0) + vec3(1e-5, 0.0, 0.0)) * uTjock; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uFarg; uniform float uSynlig; uniform vec4 uOga; varying vec3 vO; void main() { if (uSynlig < 0.01 || (abs(vO.x) < uOga.x && abs(vO.y - uOga.y) < uOga.z && vO.z > uOga.w)) discard; gl_FragColor = vec4(uFarg * uSynlig, 1.0); }"})}function F1([n,t,e,i]){let s=new bt({transparent:!0,depthWrite:!1,blending:Ze,blendSrc:Oe,blendDst:cn,uniforms:{uTid:qe,uSynlig:{value:1},uR:{value:i}},vertexShader:"varying vec2 vP; uniform float uR; void main() { vP = position.xy * 3.6; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); float s = length(modelMatrix[0].xyz); vec2 q = mat2(0.966, -0.259, 0.259, 0.966) * vP * uR * s; gl_Position = projectionMatrix * vec4(c.xy + q, c.z + 0.34 * s, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig;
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
      }`}),r=new St(new xe(2,2),s);return r.position.set(n,t,e),r.renderOrder=4,r.frustumCulled=!1,r}var N1="varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",lo=`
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
  }`;function O1(n,t){let e=new on,i=n.ogon.map(s=>{let r=new bt({vertexShader:N1,fragmentShader:lo,transparent:!0,depthWrite:!1,blending:se,uniforms:{uFarg:{value:new lt(s.farg||t)},uBlink:{value:0},uEld:{value:0},uStyrka:{value:1},uTid:qe,uVisir:{value:s.slag==="visir"?1:0},uHalv:{value:new Mt(s.b,s.h)},uArg:{value:new Mt(s.arg||0,s.sida||1)}}}),a=new St(new xe(s.b*5.2,s.h*5.2),r);return a.position.set(s.x,s.y,s.z),a.rotation.z=-(s.lut||0),a.userData=s,a.renderOrder=5,e.add(a),a});return{grupp:e,alla:i}}function B1([n,t,e,i]){let s=new bt({transparent:!0,depthWrite:!1,side:oe,blending:se,uniforms:{uTid:qe,uSynlig:{value:1}},vertexShader:"varying vec2 vP; void main() { vP = position.xy * 2.1; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig;
      float h1(vec3 p) { p = fract(p * vec3(0.1031, 0.1130, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      float br(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main() {
        float r = length(vP); vec2 u = vP / max(r, 0.001);
        float n = br(vec3(u * 3.2, uTid * 0.10)) * 0.6 + br(vec3(u * 9.0, uTid * 0.16 + 5.0)) * 0.4, fin = br(vec3(u * 26.0, uTid * 0.22 + 9.0));
        float str = pow(n, 2.6) * (0.45 + 0.9 * fin) * smoothstep(0.55, 1.02, r) * exp(-max(r - 1.0, 0.0) * (2.2 + 3.0 * (1.0 - n)));       // Strålarna.
        float linje = exp(-pow((r - 1.0) / 0.0065, 2.0)) * 0.85 + exp(-abs(r - 1.0) / 0.045) * 0.20, inne = 0.30 * exp(-r * r * 1.8);
        float s = (str * 1.9 + linje * (0.6 + 0.8 * n) + inne) * smoothstep(2.05, 1.35, r);
        gl_FragColor = vec4(mix(vec3(1.0, 0.62, 0.24), vec3(1.0, 0.95, 0.82), clamp(s * 0.9, 0.0, 1.0)) * s * uSynlig, 1.0);
      }`}),r=new St(new xe(2,2),s);return r.scale.setScalar(2.1*i),r.position.set(n,t,e-.02),r.renderOrder=3,r}async function Fc(n,t={}){let e=(t.bas||"data/c/")+n+(t.liten?".s":""),i=I1(n,t);$s(e,1);let s=await i.catch(x=>{throw $s(e,-1),x}),r=!t.liten&&await D1(),{info:a}=s,o=t.glod||a.glod,l=new on,c=U1(s,{glod:o,kant:a.kant??1,nara:!t.liten,...t});if(r||(c.uniforms_.uKorn.value=0),a.ny){let x=new ao(n,a,c,t);return x.nyckel=e,x.slapp=()=>$s(e,-1),x}let h={},u=[],f=[],d=a.hal?k1(a.skala):null;d&&u.push(d);for(let x of a.delar){let _=new on;_.position.set(...x.led);let y=new St(x.geometri,c);if(y.scale.setScalar(a.skala),y.position.set(-x.led[0],-x.led[1],-x.led[2]),y.castShadow=y.receiveShadow=!!t.skugga,y.layers.enable(1),_.add(y),d){let I=new St(x.geometri,d);I.scale.copy(y.scale),I.position.copy(y.position),_.add(I)}_.userData={hem:_.position.clone(),del:x,nat:y},h[x.namn]=_}for(let x of a.delar){let _=x.under&&h[x.under];_?(h[x.namn].position.sub(new D(...a.delar.find(y=>y.namn===x.under).led)),h[x.namn].userData.hem.copy(h[x.namn].position),_.add(h[x.namn])):l.add(h[x.namn])}let g=O1(a,o),v=a.ansikte||"huvud",m=a.delar.find(x=>x.namn===v)?.led||[0,0,0];if(g.grupp.position.set(-m[0],-m[1],-m[2]),(h[v]||l).add(g.grupp),a.korona){let x=B1(a.korona);(h.kropp?(x.position.sub(new D(...a.delar.find(_=>_.namn==="kropp").led)),h.kropp):l).add(x),u.push(x.material),f.push(x)}if(a.ring){let x=Qa(qe);(h.kropp?(x.position.sub(new D(...a.delar.find(_=>_.namn==="kropp").led)),h.kropp):l).add(x),u.push(x.material),f.push(x)}if(a.avgrund){let x=F1(a.avgrund);(h.kropp?(x.position.sub(new D(...a.delar.find(_=>_.namn==="kropp").led)),h.kropp):l).add(x),u.push(x.material),f.push(x)}let p=new Lc(n,a,l,h,g.alla,c,t);return Object.assign(p,{nyckel:e,extra:u,skivor:f,linje:d}),p}var z1={huvud:[0,1.05,.1],brost:[0,.1,.35],brostV:[-.62,.05,.55],brostH:[.62,.05,.55],mage:[0,-.35,.3],hoft:[0,-.95,.05],armV:[-1.05,.1,0],armH:[1.05,.1,0],underV:[-.2,-.95,.1],underH:[.2,-.95,.1]};var oo=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Xn=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},H1=n=>{let t=n%1.45;return .62+.8*Math.exp(-t*6)+(t>.24?.52*Math.exp(-(t-.24)*6):0)},yf=n=>{let t=Math.floor(n/3.1),e=Math.sin(t*12.9898)*43758.5453,i=n-3.1*t-.9*(e-Math.floor(e));return i<0?.42:.42+1.5*Math.exp(-i*1.7)+.75*Math.exp(-i*15)+(i>.12?.55*Math.exp(-(i-.12)*11):0)},V1=[new Zi({color:16711680,blending:nn,depthTest:!1}),new Zi({color:65280,blending:se,depthTest:!1})],Lc=class{constructor(t,e,i,s,r,a,o){Object.assign(this,{id:t,info:e,rot:i,led:s,ogon:r,mat:a,val:o}),this.t=Math.random()*10,this.blink=1+Math.random()*3,this.blinkar=0,this.gang=0,this.fart=0,this.titt=new Mt,this.tittMal=new Mt,this.eld=0,this.mer=1,this.lage="sta",this.lagesTid=0,this.hopp=0,this.tryck=0,this.tryckV=0,this.utat=Object.entries({...z1,...e.utat}).filter(([l])=>s[l]),this.svavar=Object.values(s).filter(l=>l.userData.del.slag==="svav"||l.userData.del.slag==="snurra"),this.takt=e.hjarta?H1:e.blixt?yf:null,this.slag=1,this.styrka(o.renhet??50,o.klass??0)}get u(){return this.mat.uniforms_}get matt(){return this.info.matt}gor(t,e){this.lage=t,this.lagesTid=0,e&&(this.auraSek=e)}styrka(t,e=0){let i=this.ren=Math.max(0,Math.min(1,t/100)),{led:s,info:r}=this;this.klass=e,this.storMal=.955+.075*i,this.ogonljus=.62+.62*i,this.u.uGlodStyrka.value=this.glodBas=(r.ljus??1)*(.45+1.15*i)*(1+.035*e),this.isar=(r.isar??1)*(.002+.02*i+.0055*e);let a=1+.17*(i-.45),o=1+.3*(i-.45);for(let l of["V","H"])s["arm"+l]?.userData.nat.parent.scale.setScalar(a),s["under"+l]&&s["under"+l].userData.nat.parent.scale.setScalar(o/a);for(let l in r.vaxt||{}){let c=Math.max(0,Math.min(1,(t-r.vaxt[l]+10)/34)),h=s[l];h&&(h.scale.setScalar(Math.max(.001,c*c*(3-2*c)*(.75+.35*i))),h.visible=c>.02)}}losa(t){this.u.uLos.value=t;let e=1-Math.min(1,t*1.6);for(let i of this.extra||[])i.uniforms.uSynlig.value=e;if(this.synlig_=e,this.lage!=="falla")for(let i of this.ogon)i.material.uniforms.uStyrka.value=e*this.ogonljus}maskera(t){let e=t<0?this.mat:V1[t];for(let i in this.led)this.led[i].userData.nat.material=e}studs(t=-3){this.tryckV+=t}steg(t){let{led:e}=this;this.t+=t,this.lagesTid+=t;let i=this.t,s=this.lagesTid;this.tryckV+=(-this.tryck*190-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let r=Math.max(-.35,Math.min(.35,this.tryck)),a=this.storMal;this.rot.scale.set(a*(1-r*.55),a*(1+r),a*(1-r*.55)),this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let o=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.titt.x=oo(this.titt.x,this.tittMal.x,6,t),this.titt.y=oo(this.titt.y,this.tittMal.y,6,t);for(let A of this.ogon){let L=A.material.uniforms;L.uBlink.value=o,L.uEld.value=this.eld,A.position.x=A.userData.x+this.titt.x*.035,A.position.y=A.userData.y+this.titt.y*.03}let l=Math.min(1,this.fart/1.6),c=1-l;this.gang+=t*(3.6+this.fart*3.1);let h=Math.sin(this.gang),u=Math.sin(i*1.12),f=e.kropp,d=e.huvud,g=u*.009*c+Math.abs(h)*.05*l,v=h*.055*l,m=Math.sin(i*.52)*.02*c-h*.03*l,p=Math.sin(i*.9+1)*.02*c-this.titt.y*.16,x=Math.sin(i*.41)*.06*c+this.titt.x*.34,_=Math.min(2.35,this.info.upp??1.2),y=Math.min(2.7,this.info.fram??1.4),I=[0,0,0],E=[0,0,0],R=0,T=.1*l;I=[h*.75*l+u*.03*c,0,-.03+u*.035*c],E=[-h*.75*l+u*.03*c,0,.03-u*.035*c];let b=0,M=0,P=0,k=1;if(this.lage==="jubla"){let A=Xn(0,.42,s),L=Xn(.42,.62,s),H=1-Xn(1.75,2.5,s),B=L*H,K=A*(1-L);I=[I[0]-.1*B+.16*K,0,I[2]-(.34*B-.1*K)],E=[E[0]-.1*B+.16*K,0,E[2]+(.34*B-.1*K)],P=.075*K-.03*B,T+=.1*K-.07*B,p+=.16*K-.1*B,b=Math.max(.35*K,B),M=.03*B+.045*Math.exp(-Math.pow((s-.62)/.12,2)),v+=Math.sin(s*46)*.006*K,s>2.5&&(this.lage="sta")}else if(this.lage==="aura"){let A=fi,L=this.auraSek||3,H=Xn(0,A*.9,s)*(1-Xn(A,A+.09,s)),B=Xn(A,A+.2,s)*(1-Xn(A+L,A+L+1.1,s)),K=Math.exp(-(((s-A-.13)/.12)**2)),G=Math.sin(i*1.5);I=[I[0]*(1-B)+.42*H-.24*B,0,I[2]+.2*H-(.66+.05*G)*B-.16*K],E=[E[0]*(1-B)+.42*H-.24*B,0,E[2]-.2*H+(.66+.05*G)*B+.16*K],P=.15*H,R=(.3+.03*G)*B+.1*K,T=T*(1-B)+.24*H-.12*B,p+=.34*H-.26*B,b=Math.max(.35*H,B),M=-.4*this.isar*H+(.115+.045*this.ren+.007*this.klass)*B*(1+.1*G)+.085*K,v=v*(1-B)+Math.sin(s*54)*.011*H;let j=this.klass>8||this.takt===yf;k=1-.45*H+(j?.18:.8)*B+(j?.1:.5)*K,s>A+L+1.15&&(this.lage="sta")}else if(this.lage==="vinka"){let A=Xn(0,.45,s)*(1-Xn(1.35,2,s));E=[E[0]-Math.min(1.35,y)*.85*A,0,E[2]+.1*A],v-=.025*A,p+=.13*Math.sin(Xn(.5,1.2,s)*Math.PI),b=.55*A,s>2&&(this.lage="sta")}else if(this.lage==="sla"){let A=s<.16?-(s/.16)*.7:Math.max(0,1-Math.abs(s-.26)/.34)*1.9;E=[-Math.min(A*1.35,y),0,.35],T+=A*.16,x-=A*.22,s>.62&&(this.lage="sta")}else if(this.lage==="skydda"){let A=Math.min(1,s*9)*Math.max(0,1-Math.max(0,s-.7)*4);I=[-Math.min(1.45,y)*A,0,-.35*A],E=[-Math.min(1.45,y)*A,0,.35*A],T-=.06*A,p+=.12*A,s>1&&(this.lage="sta")}else if(this.lage==="krossa"){let A=s<.3?s/.3:Math.max(0,1-(s-.3)*6),L=s<.3?0:Math.max(0,1-Math.abs(s-.42)/.3);I=[-y*A-.6*L,0,-.35*A],E=[-y*A-.6*L,0,.35*A],R=.34*Math.sin(Math.min(1,s/.42)*Math.PI),T+=L*.24-A*.12,s>.85&&(this.lage="sta")}else if(this.lage==="traff"){let A=Math.max(0,1-s/.45);T-=.32*A,p-=.25*A,m+=Math.sin(s*40)*.09*A,s>.5&&(this.lage="sta")}else if(this.lage==="falla"){let A=Math.min(1,s*1.7);T-=1.32*A*A,g-=.1*A;for(let L of this.ogon)L.material.uniforms.uStyrka.value=Math.max(.08,1-s*1.2)*this.ogonljus}f&&(f.position.copy(f.userData.hem),f.position.y+=g+R-P,f.rotation.set(T,0,v)),d&&d.rotation.set(p*.5,x*.3,m*.4),e.armV?.rotation.set(...I),e.armH?.rotation.set(...E),this.eld=oo(this.eld,Math.max(b,this.eldMal||0),10,t),this.puls=this.lage==="jubla"||this.lage==="aura"?b:oo(this.puls||0,0,4,t),(k!==1||this.mer!==1)&&(this.mer=k,this.u.uGlodStyrka.value=this.glodBas*k);for(let[A,[L,H,B]]of this.utat){let K=e[A],G=K.userData.hem,j=this.isar+M,q=(.1+.16*this.ren)*j*Math.sin(i*1.15+L*3+H*5)+.0015*Math.sin(i*1.5+H*2);K.position.set(G.x+L*j+L*q,G.y+H*j+(A==="huvud"?1:.5)*q,G.z+B*j+B*q)}f&&(f.position.y+=(this.isar+M)*.9),e.benV&&(e.benV.rotation.x=-h*.62*l,e.benH.rotation.x=h*.62*l,e.benV.position.y=e.benV.userData.hem.y+Math.max(0,-Math.cos(this.gang))*.05*l+R,e.benH.position.y=e.benH.userData.hem.y+Math.max(0,Math.cos(this.gang))*.05*l+R),this.takt&&(this.slag=1+(this.takt(i)-1)*(A1.lugnt()?.35:1),this.u.uGlodStyrka.value=this.glodBas*k*this.slag),this.svavar.forEach((A,L)=>{let H=A.userData.hem;if(this.info.snurr&&A.userData.del.namn==="ring"){A.position.set(H.x,H.y+Math.sin(i*.8)*.012,H.z),A.rotation.z=i*this.info.snurr;return}A.userData.del.slag==="snurra"?(A.rotation.y=i*.55,A.position.set(H.x,H.y+Math.sin(i*1.1)*.03,H.z)):(A.position.set(H.x*(1+M*1.6)+Math.sin(i*.6+L*2.1)*.012,H.y+Math.sin(i*.95+L*1.7)*.035+M*.8,H.z),A.rotation.set(Math.sin(i*.45+L)*.1,Math.sin(i*.35+L*2)*.24,Math.sin(i*.5+L*3)*.08))})}slut(){if(!this.borta){this.borta=!0,this.mat.dispose();for(let t of this.extra||[])t.dispose();for(let t of this.skivor||[])t.geometry.dispose();this.ogon.forEach(t=>{t.geometry.dispose(),t.material.dispose()}),this.rot.removeFromParent(),$s(this.nyckel,-1)}}};var kr=`float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
  float br(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float br3(vec3 x) { float i = floor(x.z), f = fract(x.z); f = f * f * (3.0 - 2.0 * f); return mix(br(x.xy + i * vec2(17.3, 41.7)), br(x.xy + (i + 1.0) * vec2(17.3, 41.7)), f); }`,Nc="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Sf=`varying vec2 vUv; uniform sampler2D tB; uniform vec2 uSteg;
  void main() { vec4 s = texture2D(tB, vUv) * 0.1964; for (int i = 1; i < 5; i++) { float f = float(i), v = exp(-f * f / 8.0) * 0.1964; s += (texture2D(tB, vUv + uSteg * f) + texture2D(tB, vUv - uSteg * f)) * v; } gl_FragColor = s; }`,G1={9:1,10:3,11:2},W1=`#define PROV 8
  varying vec2 vUv; uniform sampler2D tNara, tFjarr; uniform vec3 uFarg[10]; uniform vec4 uVar[2], uKraft[2], uSlag[2]; uniform float uAsp, uTid;
  ${kr}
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
  void main() { vec3 c = en(uVar[0], uKraft[0], uSlag[0], 0, 0.0) + en(uVar[1], uKraft[1], uSlag[1], 5, 1.0); gl_FragColor = vec4(c, 1.0); }`,Ef="varying vec2 vUv; uniform sampler2D tB; uniform float uTid; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main() { vec3 c = texture2D(tB, vUv).rgb; c *= 0.96 + 0.08 * h(gl_FragCoord.xy + fract(uTid)); if (c.r + c.g + c.b < 0.0015) discard; gl_FragColor = vec4(c, 1.0); }",X1=(n,t)=>(.05+.95*Zn(n/100)**1.6)*(.34+.08*t),wf=(n,t)=>(.05+.95*Zn(n/100)**1.6)*(.52+.058*t),Tf=(n,t)=>{let e=Jn[n].aura;return{farger:(t?[t]:e.farg).map(i=>new lt(i)),styrka:e.styrka,vind:e.vind}},Zs=new D,co=new D,Mf=class{constructor(t,e=220){this.motor=t,this.bredd=e;let i={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Se,magFilter:Se},s=o=>new Xe(4,4,{...i,...o});this.form=s({}),this.tmp=s({}),this.nara=s({}),this.fjarr=s({}),this.ut=s({type:t.hdr?gn:$e});let r=(o,l,c)=>new bt({vertexShader:Nc,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,...c});this.mSudd=r(Sf,{tB:{value:null},uSteg:{value:new Mt}});let a=()=>[new It,new It];this.u={tNara:{value:this.nara.texture},tFjarr:{value:this.fjarr.texture},uFarg:{value:Array.from({length:10},()=>new lt)},uVar:{value:a()},uKraft:{value:a()},uSlag:{value:a()},uAsp:{value:1},uTid:{value:0}},this.mAura=r(W1,this.u),this.nat=new St(new xe(2,2),r(Ef,{tB:{value:this.ut.texture},uTid:this.u.uTid},{vertexShader:Nc.replace("0.0, 1.0); }","1.0, 1.0); }"),depthTest:!0,transparent:!0,blending:se})),this.nat.frustumCulled=!1,this.nat.renderOrder=-2,this.nat.visible=!1,this.tid=0}storlek(){let{b:t,h:e}=this.motor,i=this.bredd,s=Math.max(8,Math.round(i*e/Math.max(1,t)));if(!(this.W===i&&this.H===s)){this.W=i,this.H=s;for(let r of[this.form,this.tmp,this.nara,this.fjarr,this.ut])r.setSize(i,s);this.u.uAsp.value=i/s}}sudda(t,e,i){let s=this.mSudd.uniforms,r=this.motor;s.tB.value=t.texture,s.uSteg.value.set(i/this.W,0),r.pass(this.mSudd,this.tmp),s.tB.value=this.tmp.texture,s.uSteg.value.set(0,i/this.H),r.pass(this.mSudd,e)}gor(t,e,i){let s=e.filter(l=>l?.f&&l.kraft*(1-(l.los||0))>.004);if(this.nat.visible=!!s.length,!s.length||!this.motor.b)return;this.storlek(),this.tid=(this.tid+i)%600,this.u.uTid.value=this.tid;let{r}=this.motor,a=t.layers.mask;r.setRenderTarget(this.form),r.setClearColor(0,0),r.clear(!0,!1,!1),t.layers.set(1);for(let l=0;l<2;l++){let c=s[l];if(!c){this.u.uKraft.value[l].x=0;continue}c.f.maskrot?(c.f.maskmat.uniforms.uF.value.setRGB(l?0:1,l?1:0,0),r.render(c.f.maskrot,t)):(c.f.maskera(l),r.render(c.f.rot,t),c.f.maskera(-1));let h=c.f.mattL||c.f.matt,u=h.l||0,f=h.h-u,d=h.k??u+f*.5;Zs.set(h.m||0,d,0),c.f.rot.localToWorld(Zs),Zs.project(t),co.set(h.m||0,d+f,0),c.f.rot.localToWorld(co),co.project(t);let g=c.puls||0,v=c.kraft*(1-(c.los||0));this.u.uVar.value[l].set(Zs.x*.5+.5,Zs.y*.5+.5,Math.abs(co.y-Zs.y)*.5,G1[c.raritet]||0);let m=c.aura,p=m?.farger||[c.farg],x=m?.vind,_=x?Math.hypot(...x):1;for(let y=0;y<5;y++)this.u.uFarg.value[l*5+y].copy(p[Math.min(y,p.length-1)]).multiplyScalar(m?.styrka??1);this.u.uSlag.value[l].set(x?x[0]/_:0,x?x[1]/_:0,p.length,x?1:0),this.u.uKraft.value[l].set((x?v/X1(92,c.raritet):v)*(1+g*(x?.6:1.4)),(.12+.46*v)*(1+g*.8),1+g*.3,.75+g)}t.layers.mask=a,r.setClearColor(0,1);let o=this.H/480;this.sudda(this.form,this.nara,1.5*o),this.sudda(this.nara,this.fjarr,5*o),this.sudda(this.fjarr,this.fjarr,8*o),this.motor.pass(this.mAura,this.ut)}slut(){for(let t of[this.form,this.tmp,this.nara,this.fjarr,this.ut])t.dispose();this.mSudd.dispose(),this.mAura.dispose(),this.nat.geometry.dispose(),this.nat.material.dispose(),this.nat.removeFromParent()}},j1=`#define PROV 9
  varying vec2 vUv; uniform sampler2D tNara, tFjarr; uniform float uAsp, uTid, uHojd, uStark; uniform vec2 uSkift;
  ${kr}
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
  }`,bf=class{constructor(t,e=240){this.motor=t,this.bredd=e;let i={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Se,magFilter:Se},s=a=>new Xe(4,4,{...i,...a});this.form=s({}),this.tmp=s({}),this.nara=s({}),this.fjarr=s({}),this.ut=s({type:t.hdr?gn:$e}),this.scen=new Ai,this.scen.matrixWorldAutoUpdate=!1;let r=(a,o,l)=>new bt({vertexShader:Nc,fragmentShader:a,uniforms:o,depthTest:!1,depthWrite:!1,...l});this.mSudd=r(Sf,{tB:{value:null},uSteg:{value:new Mt}}),this.u={tNara:{value:this.nara.texture},tFjarr:{value:this.fjarr.texture},uAsp:{value:1},uTid:{value:0},uHojd:{value:.1},uStark:{value:0},uSkift:{value:new Mt}},this.mFolk=r(j1,this.u),this.tid=0,this.nat=Y1(new St(new xe(2,2),r(Ef,{tB:{value:this.ut.texture},uTid:this.u.uTid},{blending:se})))}gor(t,e,i,s=0,r=0,a=0){let o=0;for(let d of this.scen.children)d.visible&&o++;this.nat.visible=o>0;let l=this.motor,{r:c}=l;if(!o||!l.b)return;let h=this.bredd,u=Math.max(8,Math.round(h*l.h/Math.max(1,l.b)));if(this.W!==h||this.H!==u){this.W=h,this.H=u;for(let d of[this.form,this.tmp,this.nara,this.fjarr,this.ut])d.setSize(h,u);this.u.uAsp.value=h/u}this.tid=(this.tid+i)%600,this.u.uTid.value=this.tid,this.u.uHojd.value=e,this.u.uStark.value=Math.min(1,a),this.u.uSkift.value.set(s,r),c.setRenderTarget(this.form),c.setClearColor(0,0),c.clear(!0,!1,!1),c.render(this.scen,t),c.setClearColor(0,1);let f=e*u/60;this.sudda(this.form,this.nara,.9*f),this.sudda(this.nara,this.fjarr,2.2*f),this.sudda(this.fjarr,this.fjarr,3.6*f),c.setRenderTarget(this.ut),c.clear(!0,!1,!1),l.pass(this.mFolk,this.ut)}sudda(t,e,i){let s=this.mSudd.uniforms,r=this.motor;s.tB.value=t.texture,s.uSteg.value.set(i/this.W,0),r.pass(this.mSudd,this.tmp),s.tB.value=this.tmp.texture,s.uSteg.value.set(0,i/this.H),r.pass(this.mSudd,e)}slut(){for(let t of[this.form,this.tmp,this.nara,this.fjarr,this.ut])t.dispose();this.mSudd.dispose(),this.mFolk.dispose(),this.nat.geometry.dispose(),this.nat.material.dispose(),this.nat.removeFromParent()}};function Y1(n){let t=n.material;return t.depthTest=!1,t.transparent=!1,n.renderOrder=1,n.frustumCulled=!1,n}var K1=rh.map((n,t)=>({farg:n.ljus,rgb:new lt(t===10?"#ffc983":n.ljus),r:[4.8,5.9,7.4,9.6,12.2,14.8,17,19.2,21.6,25,32,28][t],styrka:[1.45,1.25,1.55,1.85,1.75,1.85,1.45,1.45,1.8,1.25,3.3,2.5][t],typ:{9:1,10:3,11:4}[t]||0}));function Rf(n,t=50){let e=Zn(n|0,0,11),i=K1[e],s=Zn(t/100);return{n:e,rgb:i.rgb,typ:i.typ,R:i.r*(.64+.46*s),styrka:i.styrka*(.26+.88*s**1.2)}}function Cf(n,t=50){let e=Zn(n|0,0,11),i=Zn(t/100);return{n:e,k:i,R:[7.5,9,11,13.5,16,18.5,21,23,25.5,28,40,34][e]*(.6+.44*i),styrka:[.95,1.1,1.3,1.55,1.75,1.95,1.75,1.75,2,1.5,3,2.6][e]*(.42+.72*i**1.2),sek:2.4+.3*e+1.3*i,zoom:[.05,.09,.14,.21,.28,.34,.38,.42,.46,.5,.62,.56][e]*(.55+.45*i),ringar:[1,1,1,2,2,3,2,2,3,1,3,3][e],takt:e===5?.86:.42,slag:[0,0,0,6,1,0,7,2,3,4,1,5][e]}}var Oc=72,Bc=10,$1=2.4,Fr=`
  float lampa(float d, float R, float typ) {
    float t = clamp(d / R, 0.0, 1.0), a = 1.0 - t * t;
    a = a * a / (1.35 + d * d * (3.1 / (R + 5.0)));
    if (typ > 0.5 && typ < 1.5) a *= smoothstep(0.7, 3.6, d) * 1.5 + 0.05;
    if (typ > 3.5 && typ < 4.5) a *= smoothstep(0.5, 2.6, d) * 1.45 + 0.04;
    if (typ > 4.5) { a = 1.0 - t * t; a = a * sqrt(a) / (1.0 + d * d * 0.17 / (R + 2.0)) * (0.52 + 0.48 * smoothstep(0.5, 6.0, d)); }
    if (typ > 5.5) { float u = (R - d) / 2.6; a = smoothstep(0.0, 0.10, u) * exp(-max(u, 0.0) * 2.4); }
    return a;
  }`,Li=`
  uniform sampler2D tLjus, tRikt; uniform vec3 uRuta; uniform float uBland;
  vec2 ljusUv(vec2 p) { return (p - uRuta.xy) / uRuta.z; }
  // Där många ljus i olika färg blandas blir summan grå. Då lyfts färgen fram igen, så att var och en syns. En ensam lampa rörs inte.
  vec3 rent(vec3 c) { float M = max(c.r, max(c.g, c.b)), s = (M - min(c.r, min(c.g, c.b))) / max(M, 1e-4); return max(mix(vec3(dot(c, vec3(0.30, 0.50, 0.20))), c, 1.0 + uBland * (1.0 - s)), 0.0); }
  vec3 ljusVid(vec2 p) { return rent(texture2D(tLjus, ljusUv(p)).rgb); }`,Af=class{constructor(t,{sida:e=256,yta:i=42,hdr:s=!0}={}){this.r=t,this.sida=e,this.yta=i,this.mal=new Xe(e,e,{count:2,type:s?gn:$e,minFilter:Se,magFilter:Se,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.uniform={tLjus:{value:this.mal.textures[0]},tRikt:{value:this.mal.textures[1]},uRuta:{value:new D(0,0,i)},uBland:{value:0}};let r=this.g=new hn;r.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.a=new Le(new Float32Array(Oc*4),4).setUsage(Re),this.b=new Le(new Float32Array(Oc*4),4).setUsage(Re),r.setAttribute("iA",this.a),r.setAttribute("iB",this.b),this.hind=Array.from({length:Bc},()=>new It(0,0,0,0)),this.mat=new bt({glslVersion:ba,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ze,blendSrc:Oe,blendDst:Oe,blendEquation:si,side:oe,uniforms:{uRuta:this.uniform.uRuta,tFalt:{value:null},uHind:{value:this.hind},uAntal:{value:0},uTid:{value:0}},vertexShader:`in vec4 iA, iB; uniform vec3 uRuta; out vec2 vP; flat out vec4 vA, vB;
        void main() { vP = iA.xy + position.xy * iA.z; vA = iA; vB = iB; gl_Position = vec4((vP - uRuta.xy) / uRuta.z * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in vec2 vP; flat in vec4 vA, vB; uniform sampler2D tFalt; uniform vec4 uHind[${Bc}]; uniform int uAntal; uniform float uTid;
        layout(location = 0) out vec4 ljus; layout(location = 1) out vec4 rikt;
        ${Fr}
        float falt(vec2 p) { return texture(tFalt, (p + ${240 .toFixed(1)}) / ${480 .toFixed(1)} * ${(640/641).toFixed(8)} + ${(.5/641).toFixed(8)}).r * 16.0 - 4.0; }
        void main() {
          vec2 q = vP - vA.xy; float d = length(q); if (d >= vA.z) discard;
          float typ = floor(vA.w + 0.001), stopp = typ > 4.5 ? 0.12 : max(0.12, (vA.w - typ) * 16.0), a = lampa(d, vA.z, typ), s = 1.0;
          vec2 mot = d > 0.001 ? -q / d : vec2(0.0);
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
        }`}),this.nat=new St(r,this.mat),this.nat.frustumCulled=!1,this.scen=new Ai,this.scen.add(this.nat),this.kam=new Ns,this.n=0,this.nh=0,this.summa=this.storst=this.en=0,this.oga=1,this.fx=this.fz=0}falt(t){let e=new Uint8Array(t.length);for(let s=0;s<e.length;s++){let r=(t[s]+4)/16*255;e[s]=r<0?0:r>255?255:r}let i=new br(e,641,641,Er,$e);return i.minFilter=i.magFilter=Se,i.unpackAlignment=1,i.needsUpdate=!0,this.mat.uniforms.tFalt.value?.dispose(),this.mat.uniforms.tFalt.value=i,i}borja(t,e,i=0,s=t,r=e){let a=this.summa,o=Math.max($1,this.storst),l=a>o?(o+(a-o)*.12)/a:1;this.oga+=(l-this.oga)*(1-Math.exp(-(l<this.oga?9:2.5)*i));let c=this.uniform.uBland;c.value+=(Zn((a/Math.max(this.storst,.3)-1.15)/1.5)*1.1-c.value)*(1-Math.exp(-3*i)),this.summa=this.storst=this.en=0,this.lx=this.lz=NaN,this.fx=s,this.fz=r;let h=this.yta/this.sida;this.uniform.uRuta.value.set(Math.floor((t-this.yta/2)/h)*h,Math.floor((e-this.yta/2)/h)*h,this.yta),this.n=this.nh=0,this.mork=null}lagg(t,e,i,s,r,a,o=.55,l=0){let c=this.uniform.uRuta.value,h=this.mork;if(h){let p=Math.hypot(t-h.x,e-h.z)/h.R,x=1-h.k*(p<.55?1:p>1.15?0:(1.15-p)/.6);s*=x,r*=x,a*=x}if(this.n>=Oc||i<.05||s+r+a<.002||t+i<c.x||e+i<c.y||t-i>c.x+c.z||e-i>c.y+c.z)return;let u=this.n++*4,f=this.a.array,d=this.b.array,g=this.oga,v=(t-this.fx)**2+(e-this.fz)**2,m=1-v/(i*i);if(m>0&&l<5.9){let p=Math.max(s,r,a)*(l>4.5?m*Math.sqrt(m)/(1+v*.17/(i+2)):m*m/(1.35+v*3.1/(i+5)));(t!==this.lx||e!==this.lz)&&(this.lx=t,this.lz=e,this.en=0),this.en+=p,this.summa+=p,this.en>this.storst&&(this.storst=this.en)}f[u]=t,f[u+1]=e,f[u+2]=i,f[u+3]=l,d[u]=s*g,d[u+1]=r*g,d[u+2]=a*g,d[u+3]=o}figur(t,e,i=.4,s=.85){this.nh<Bc&&this.hind[this.nh++].set(t,e,i,s)}rita(t){let e=this.r,i=this.mat.uniforms;i.uTid.value=t,i.uAntal.value=this.nh,this.g.instanceCount=this.n,this.a.clearUpdateRanges(),this.b.clearUpdateRanges(),this.a.addUpdateRange(0,this.n*4),this.b.addUpdateRange(0,this.n*4),this.a.needsUpdate=this.b.needsUpdate=!0,e.setRenderTarget(this.mal),e.setClearColor(0,0),e.clear(!0,!1,!1),this.n&&e.render(this.scen,this.kam),e.setClearColor(0,1),e.setRenderTarget(null)}slut(){this.mal.dispose(),this.g.dispose(),this.mat.uniforms.tFalt.value?.dispose(),this.mat.dispose()}};var Z1=(n,t,e)=>n<t?t:n>e?e:n,Nr=(n,t,e)=>{let i=Z1((e-n)/(t-n),0,1);return i*i*(3-2*i)},zc=1.5,ho=class{constructor(t,e){Object.assign(this,Cf(t,e)),this.t=0,this.samla=0,this.ut=0,this.slappt=!1,this.steg(0)}steg(t){let e=this.t+=t,i=this.efter=e-fi,s=this.sek;return this.samla=Nr(0,fi*.92,e)*(1-Nr(fi,fi+.07,e)),this.ut=Nr(0,.14,i)*(1-Nr(s,s+zc,i)),this.nar=this.R*(1-Math.exp(-2.4*Math.max(0,i)))*(1-.22*Nr(s,s+zc,i)),i<s+zc}ring(t){let e=this.efter-t*this.takt;if(e<=0)return null;let i=Math.exp(-(1.5+5/this.R)*e)*(t?.72:1);return i<.012?null:{F:.4+this.R*1.32*(1-Math.exp(-1.55*e)),k:i}}},Hc=300,Pf=class{constructor(t,e){let i=new qt,s=new Float32Array(Hc*4);for(let r=0;r<s.length;r++)s[r]=Math.random();i.setAttribute("position",new Lt(new Float32Array(Hc*3),3)),i.setAttribute("aS",new Lt(s,4)),this.u={uTid:t,uPx:e,uMitt:{value:new D},uFarg:{value:new lt},uFarg2:{value:new lt},uD:{value:new It},uSlag:{value:0}},this.mat=new bt({transparent:!0,depthWrite:!1,blending:se,uniforms:this.u,vertexShader:`attribute vec4 aS; varying vec3 vF; varying float vM; uniform vec3 uMitt, uFarg, uFarg2; uniform vec4 uD; uniform float uTid, uPx, uSlag;
        void main() {
          float a = aS.x * 6.28318, s, stor = 0.030 + 0.060 * aS.y * aS.y; vec3 p;
          if (uD.x < 0.0) { // In mot bröstet.
            float k = clamp((uD.x + ${fi.toFixed(2)} - aS.y * 0.36) / 0.56, 0.0, 1.0), r = mix(1.5 + 3.2 * aS.z, 0.10, k * k); a += k * k * 2.6;
            p = vec3(sin(a) * r, mix(0.06 + 1.7 * aS.w * aS.w, 0.80, k * k), cos(a) * r); s = smoothstep(0.0, 0.2, k) * (1.0 - smoothstep(0.90, 1.0, k)); stor *= 0.8;
          } else {
            float t = uD.x, u = 1.0 - exp(-t * (1.1 + 1.9 * aS.y)), r = u * uD.w * 0.66 * sqrt(aS.z) + 0.25;
            if (uSlag > 4.5 && uSlag < 5.5) { a += (1.0 - exp(-t * 0.9)) * 9.0 / (1.0 + r * 0.5) + t * 1.4 / (1.0 + r * 0.6); r *= mix(0.12, 1.0, uD.z); }        // Hålet drar dem runt, och till slut in.
            p = vec3(sin(a) * r, 0.80 * (1.0 - u) + u * (0.12 + 3.3 * aS.w) + t * 0.20 * aS.y + 0.10 * sin(uTid * (0.6 + aS.y) + aS.w * 30.0), cos(a) * r);
            s = smoothstep(0.0, 0.10, t) * uD.z * (0.42 + 0.58 * sin(uTid * (1.6 + 4.4 * aS.y) + aS.w * 44.0)) + 0.9 * exp(-t * 5.0); if (uSlag > 1.5 && uSlag < 2.5) { stor *= 1.0 + 1.1 * step(0.86, aS.x); s *= 1.35; }
          }
          vec4 v = viewMatrix * vec4(uMitt + p, 1.0); gl_Position = projectionMatrix * v; float px = stor * uPx / -v.z; gl_PointSize = clamp(px, 1.4, 14.0); vM = min(1.0, px / 1.4);
          vF = mix(uFarg, uFarg2, step(0.62, aS.w)) * max(s, 0.0) * 2.6; if (s < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:"varying vec3 vF; varying float vM; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, a = max(1.0 - d * d, 0.0); gl_FragColor = vec4(vF * a * a * vM + vF * smoothstep(0.35, 0.0, d) * 0.8 * vM, 1.0); }"}),this.nat=new Ri(i,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=8,this.nat.visible=!1,this.s={uTid:t,uFarg:this.u.uFarg,uFarg2:this.u.uFarg2,uK:{value:0},uB:{value:1},uMitt:this.u.uMitt,uSlag:this.u.uSlag},this.stralar=new St(new xe(2,2),new bt({depthWrite:!1,depthTest:!1,blending:se,uniforms:this.s,vertexShader:"varying vec2 vU; uniform vec3 uMitt; uniform float uB; void main() { vU = position.xy; vec4 p = viewMatrix * vec4(uMitt + vec3(0.0, 0.95, 0.0), 1.0); p.xy += position.xy * uB; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 vU; uniform vec3 uFarg, uFarg2; uniform float uTid, uK, uSlag;
        void main() { float r = length(vU), v = atan(vU.y, vU.x); if (r > 1.0) discard;
          float a = pow(0.5 + 0.5 * sin(v * 7.0 + uTid * 0.42 + 1.7 * sin(v * 3.0 - uTid * 0.31)), 3.0), b = pow(0.5 + 0.5 * sin(v * 19.0 - uTid * 0.60 + 2.1 * sin(v * 5.0 + uTid * 0.23)), 4.0), ut = 1.0 - r;
          float s = (a * 0.62 + b * 0.55 * (0.35 + a)) * ut * ut * smoothstep(0.03, 0.22, r) + 0.42 * exp(-r * r * 17.0); float vit = 0.30; if (uSlag > 3.5 && uSlag < 5.5) { s = (uSlag < 4.5 ? 0.20 : 0.10) * exp(-r * r * 9.0); vit = 0.0; }   // Tomheten och hålet strålar inte: de slukar.
          gl_FragColor = vec4((mix(uFarg, uFarg2, b * 0.6) * s + vec3(vit) * exp(-r * r * 30.0)) * uK, 1.0); }`})),this.stralar.frustumCulled=!1,this.stralar.renderOrder=1,this.stralar.visible=!1}visa(t){let e=t?.utl;if(this.nat.visible=!!e&&t.synlig>.1,this.stralar.visible=!!e&&e.ut>.004&&e.n>1&&t.synlig>.1,!e)return;this.u.uMitt.value.set(t.x,t.y,t.z),this.u.uD.value.set(e.efter,e.samla,e.ut,e.R),this.u.uSlag.value=e.slag;let i=Math.max(t.farg.r,t.farg.g,t.farg.b,.001);this.u.uFarg.value.copy(t.farg).multiplyScalar(1/i),this.u.uFarg2.value.set(...e.slag===3?[.3,1,.55]:e.slag===5?[.45,.62,1]:[1,1,1]),this.nat.geometry.setDrawRange(0,Math.min(Hc,50+22*e.n)),this.s.uK.value=e.ut*(.16+.035*e.n+.16*e.k)*(1+1.6*Math.exp(-Math.max(0,e.efter)*3.2)),this.s.uB.value=2+.3*e.n+.6*e.k}slut(){for(let t of[this.nat,this.stralar])t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}};var Dn=`
  float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float br(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fb(vec2 p) { return br(p) * 0.55 + br(p * 2.1 + 7.7) * 0.28 + br(p * 4.3 + 3.1) * 0.17; }`,If=class{constructor(t,e,i=620){let s=new qt,r=new Float32Array(i*3),a=new Float32Array(i*2);for(let o=0;o<i;o++)r[o*3]=Math.random()*36,r[o*3+1]=Math.random()*6,r[o*3+2]=Math.random()*42,a[o*2]=Math.random(),a[o*2+1]=Math.random()*100;s.setAttribute("position",new Lt(r,3)),s.setAttribute("aS",new Lt(a,2)),this.u={...t.uniform,uTid:e,uMitt:{value:new D},uPx:{value:2},uStil:{value:new D},uHal:{value:new Mt(Oi.find(o=>o.slag==="hal").x,Oi.find(o=>o.slag==="hal").z)},uStyrka:{value:1}},this.mat=new bt({transparent:!0,depthWrite:!1,blending:se,uniforms:this.u,vertexShader:`attribute vec2 aS; varying vec3 vF; varying float vM; uniform vec3 uMitt, uStil; uniform float uTid, uPx, uStyrka; uniform vec2 uHal; ${Li}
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
        }`,fragmentShader:"varying vec3 vF; varying float vM; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = max(1.0 - d * d, 0.0); gl_FragColor = vec4(vF * a * a * vM, 1.0); }"}),this.nat=new Ri(s,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=7}slut(){this.nat.geometry.dispose(),this.mat.dispose()}},Vc=class{constructor(t,e=2){this.y=t,this.del=e,this.m=new Tt,this.kam=new We,this.kam.matrixAutoUpdate=!1,this.mal=new Xe(4,4,{type:gn,depthBuffer:!0,minFilter:Se,magFilter:Se}),this.v=[0,1,2,3].map(()=>new D),this.plan=new Sn,this.k4=new It,this.q4=new It}rita(t,e,i,s){let r=Math.max(2,Math.round(t.bild.width/this.del)),a=Math.max(2,Math.round(t.bild.height/this.del)),o=this.kam,l=this.y,c=i.matrixWorld.elements,[h,u,f,d]=this.v;(this.mal.width!==r||this.mal.height!==a)&&this.mal.setSize(r,a),o.projectionMatrix.copy(i.projectionMatrix),o.position.set(c[12],2*l-c[13],c[14]),h.set(-c[8],c[9],-c[10]),u.set(c[4],-c[5],c[6]),o.matrixWorldAutoUpdate=!1,o.matrixWorld.lookAt(o.position,f.copy(o.position).add(h),u).setPosition(o.position),o.matrixWorldInverse.copy(o.matrixWorld).invert(),this.m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let g=this.plan.set(d.set(0,1,0),-(l-.02)).applyMatrix4(o.matrixWorldInverse),v=this.k4.set(g.normal.x,g.normal.y,g.normal.z,g.constant),m=o.projectionMatrix.elements,p=this.q4;p.set((Math.sign(v.x)+m[8])/m[0],(Math.sign(v.y)+m[9])/m[5],-1,(1+m[10])/m[14]),v.multiplyScalar(2/v.dot(p)),m[2]=v.x,m[6]=v.y,m[10]=v.z+1,m[14]=v.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();let x=t.r;for(let _ of s)_.userData.sag=_.visible,_.visible=!1;x.setRenderTarget(this.mal),x.clear(!0,!0,!1),x.render(e,o),x.setRenderTarget(null);for(let _ of s)_.visible=_.userData.sag}slut(){this.mal.dispose()}},Df=class{constructor(t,e){let i=Oi.find(s=>s.slag==="sjo");this.p=i,this.y=-.055,this.sp=new Vc(this.y),this.ringar=Array.from({length:12},()=>new It(0,0,99,0)),this.nr=0,this.u={...t.uniform,uTid:e,tSpegel:{value:this.sp.mal.texture},uM:{value:this.sp.m},uKam:{value:new D},uRing:{value:this.ringar},uFinns:{value:0}},this.mat=new bt({uniforms:this.u,vertexShader:"varying vec3 vV; varying vec4 vS; uniform mat4 uM; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; vS = uM * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vV; varying vec4 vS; uniform sampler2D tSpegel; uniform vec3 uKam; uniform vec4 uRing[12]; uniform float uTid, uFinns; ${Li} ${Dn}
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
        }`}),this.nat=new St(new Ci(i.r+9,48).rotateX(-Math.PI/2),this.mat),this.nat.position.set(i.x,this.y,i.z),this.nat.updateMatrixWorld(),this.nat.visible=!1}avst(t,e){let i=t-this.p.x,s=e-this.p.z;return Math.sqrt(i*i+s*s)-this.p.r}ring(t,e,i=1){this.ringar[this.nr++%12].set(t,e,0,i)}steg(t){for(let e of this.ringar)e.z+=t}spegla(t,e,i,s){this.nat.visible=!1,this.sp.rita(t,e,i,s),this.nat.visible=!0,this.u.uFinns.value=1}slut(){this.sp.slut(),this.nat.geometry.dispose(),this.mat.dispose()}},Gc="varying vec2 vP; varying vec3 vV; void main() { vP = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function Qx(n){let t=Oi.find(i=>i.slag==="magma"),e=new St(new Ci(7.6,48),new bt({uniforms:{uTid:n},vertexShader:Gc,fragmentShader:`varying vec2 vP; varying vec3 vV; uniform float uTid; ${Dn}
    vec2 h22(vec2 p) { return vec2(h2(p), h2(p + 17.3)); }
    vec3 flak(vec2 x) { vec2 n = floor(x), f = fract(x); float a = 9.0, b = 9.0; vec2 id = vec2(0.0); for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(float(i), float(j)), o = 0.5 + 0.42 * sin(uTid * 0.11 + 6.2831 * h22(n + g)); float d = length(g + o - f); if (d < a) { b = a; a = d; id = n + g; } else if (d < b) b = d; } return vec3(a, b - a, h2(id)); }
    void main() { float r = length(vP), a = atan(vP.y, vP.x) + 0.035 * uTid * smoothstep(8.0, 0.0, r); vec2 p = vec2(cos(a), sin(a)) * r; float t = uTid * 0.05;
      vec2 w = vec2(fb(p * 0.5 + t), fb(p * 0.5 + 5.2 - t)) - 0.5; vec3 f = flak(p * 0.62 + w * 1.3); float korn = fb(p * 3.2 + w * 2.0), het = fb(p * 0.34 + vec2(t * 1.6, -t));
      float spr = f.y + (korn - 0.5) * 0.10, s = smoothstep(0.22 + 0.16 * het, 0.0, spr);
      float yta = smoothstep(0.60, 0.80, korn + (het - 0.5) * 0.7);
      vec3 c = vec3(0.020, 0.012, 0.012) * (0.5 + korn) + vec3(0.40, 0.045, 0.004) * (0.10 + 0.9 * f.z * het) * 0.5;
      c = mix(c, vec3(1.9, 0.34, 0.03), s * 0.92); c += vec3(2.6, 1.15, 0.22) * pow(s, 5.0) * (0.35 + het); c += vec3(1.3, 0.22, 0.02) * yta * 0.55;
      float kant = smoothstep(5.6, 7.2, r + (korn - 0.5) * 0.9); c += vec3(2.4, 0.66, 0.07) * kant * 0.75; c *= 0.90 + 0.10 * sin(uTid * 0.7 + r); gl_FragColor = vec4(c, 1.0); }`}));return e.rotation.x=-Math.PI/2,e.position.set(t.x,-.4,t.z),e.updateMatrixWorld(),e}function qx(n){let t=Oi.find(i=>i.slag==="hal"),e=new St(new ka(.1,14.5,72,1),new bt({uniforms:{uTid:n},transparent:!0,depthWrite:!1,depthTest:!1,blending:Ze,blendSrc:Oe,blendDst:cn,vertexShader:Gc,fragmentShader:`varying vec2 vP; varying vec3 vV; uniform float uTid; ${Dn}
    void main() { float r = length(vP), a = atan(vP.y, vP.x); float sp = a + 5.2 * log(max(r, 0.3)) + uTid * 0.22;
      // Strimmor av ljus som dras in i en spiral, tunnare ju längre ut.
      vec2 e = vec2(cos(sp), sin(sp)); float n = fb(e * 2.6 + r * 0.05), m2 = fb(e * 7.0 + vec2(uTid * 0.05, r * 0.25)); float str = pow(max(n * 1.15 + m2 * 0.35 - 0.52, 0.0) * 2.2, 2.0);
      float ut = smoothstep(14.2, 8.6, r) * smoothstep(7.9, 8.5, r); float ljus = str * ut * 0.42;
      float ring = exp(-pow((r - 8.15) / 0.055, 2.0)) * 1.9 + exp(-abs(r - 8.15) / 0.42) * 0.42; ring *= 0.55 + 0.75 * fb(vec2(cos(a), sin(a)) * 1.6 + uTid * 0.12);
      float inne = smoothstep(8.25, 7.9, r); gl_FragColor = vec4(vec3(0.82, 0.90, 1.0) * (ljus * (1.0 - inne) + ring), inne); }`}));return e.rotation.x=-Math.PI/2,e.position.set(t.x,-.12,t.z),e.updateMatrixWorld(),e.renderOrder=4,e}function ty(n){let t=new xe(2,1,1,12);t.translate(0,.5,0);let e=new St(t,new bt({uniforms:{uTid:n},transparent:!0,depthWrite:!1,depthTest:!1,side:oe,blending:se,vertexShader:"varying vec2 vU; void main() { vU = vec2(position.x, position.y); vec3 h = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); float b = mix(7.6, 3.4, position.y); vec3 w = vec3(0.0, position.y * 17.0 - 0.5, 0.0) + h * position.x * b; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }",fragmentShader:`varying vec2 vU; uniform float uTid; ${Dn}
      void main() { float x = vU.x, g = exp(-x * x * 5.0) * (1.0 - x * x); float s = 0.72 + 0.75 * (br(vec2(x * 3.4 + uTid * 0.07, 2.0)) - 0.5) + 0.42 * (br(vec2(x * 8.5 - uTid * 0.05, 7.0)) - 0.5);
        float k = g * s * smoothstep(0.0, 0.16, vU.y) * smoothstep(1.0, 0.2, vU.y); gl_FragColor = vec4(vec3(0.42, 0.62, 1.0) * k * 0.115, 1.0); }`}));return e.frustumCulled=!1,e.renderOrder=8,e}function ey(n,t){let e=new St(new Ci(8.2,64),new bt({uniforms:{...n.uniform,uTid:t,uTand:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:Ze,blendSrc:Oe,blendDst:cn,vertexShader:Gc,fragmentShader:`varying vec2 vP; varying vec3 vV; uniform float uTid, uTand; ${Li} ${Dn}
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
        vec3 gl = vec3(0.42, 0.66, 1.0) * (inne * 1.1 + exp(-max(d, 0.0) * 16.0) * 0.12) * uTand * (0.30 + 0.90 * varv * varv) * slit; gl_FragColor = vec4(c + gl, inne * 0.88 * slit); }`}));return e.rotation.x=-Math.PI/2,e.position.set(0,.045,0),e.updateMatrixWorld(),e.renderOrder=1,e}var Uf=class{constructor(t=160){this.max=t,this.i=0,this.b=Array.from({length:t},()=>({l:0}));let e=this.g=new hn;e.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),this.p=new Le(new Float32Array(t*4),4).setUsage(Re),this.f=new Le(new Float32Array(t*4),4).setUsage(Re),e.setAttribute("iP",this.p),e.setAttribute("iF",this.f),this.mat=new bt({transparent:!0,depthWrite:!1,blending:se,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec3 vF; void main() { vU = position.xy; vF = iF.rgb; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); float c = cos(iF.a), s = sin(iF.a); p.xy += mat2(c, s, -s, c) * (position.xy * vec2(0.45, 1.0)) * iP.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec3 vF; void main() { float d = abs(vU.x) + abs(vU.y); float a = smoothstep(1.0, 0.55, d); gl_FragColor = vec4(vF * a, 1.0); }"}),this.nat=new St(e,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=9,this.nat.visible=!1}skur(t,e,i,s,r,a=4,o=.09,l=.8){for(let c=0;c<r;c++){let h=this.b[this.i++%this.max],u=Math.random()*6.283,f=Math.random(),d=a*(.35+Math.random()*.85);h.x=t,h.y=e,h.z=i,h.vx=Math.cos(u)*d*(1-f*.5),h.vz=Math.sin(u)*d*(1-f*.5),h.vy=d*(.5+f),h.l=h.l0=l*(.5+Math.random()*.8),h.s=o*(.4+Math.random()),h.f=s,h.r=u,h.w=(Math.random()-.5)*14}}steg(t){let e=0,i=this.p.array,s=this.f.array;for(let r of this.b){if(r.l<=0)continue;r.l-=t,r.vy-=11*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y<.06&&(r.y=.06,r.vy*=-.38,r.vx*=.6,r.vz*=.6),r.r+=r.w*t;let a=Math.max(0,r.l/r.l0),o=e++*4;i[o]=r.x,i[o+1]=r.y,i[o+2]=r.z,i[o+3]=r.s*(.5+.5*a);let l=3.4*a;s[o]=r.f[0]*l,s[o+1]=r.f[1]*l,s[o+2]=r.f[2]*l,s[o+3]=r.r}this.nat.visible=e>0,this.g.instanceCount=e,e&&(this.p.needsUpdate=this.f.needsUpdate=!0)}slut(){this.g.dispose(),this.mat.dispose()}};var Lf=class{constructor(){let t=Oi.find(e=>e.slag==="sjo");this.p=t,this.alla=Array.from({length:42},(e,i)=>{let s=ch(i*7+3),r=3+Math.sqrt(hs(i,9,401))*28;return{x:t.x+s[0]*r,z:t.z+s[1]*r,a:1.5+hs(i,9,402)*3.5,f:hs(i,9,403)*100,v:.06+hs(i,9,404)*.07,s:.7+hs(i,9,405)*.6,k:i%5===0?[1,.66,.3]:i%3===0?[.4,.95,.85]:[.45,.68,1]}})}rita(t,e,i,s,r){if(!(Math.abs(s-this.p.x)>60||Math.abs(r-this.p.z)>66))for(let a of this.alla){let o=t*a.v+a.f,l=a.x+Math.sin(o)*a.a,c=a.z+Math.sin(o*1.37+1)*a.a,h=1.25+Math.sin(o*3.1)*.35,u=a.s*(.78+.22*Math.sin(t*1.9+a.f)),f=a.k;Math.abs(l-s)<17&&Math.abs(c-r)<24&&e.lagg(l,c,5,f[0]*.8*u,f[1]*.8*u,f[2]*.8*u,.4,2),i.lagg(l,h,c,1.5,f[0]*.16*u,f[1]*.16*u,f[2]*.16*u),i.lagg(l,h,c,.55,f[0]*.45*u,f[1]*.45*u,f[2]*.45*u),i.lagg(l,h,c,.19,(.5+f[0])*2.4*u,(.5+f[1])*2.4*u,(.5+f[2])*2.4*u)}}};var kf=11.5,Or=`
  uniform vec4 uLA, uLB; uniform vec3 uFA, uFB, uBP, uBF;
  float fall(vec3 d, float R) { float q = dot(d, d), a = 1.0 - clamp(q / (R * R), 0.0, 1.0); return a * a / (1.0 + q * 0.30); }
  vec3 ljusI(vec3 p) { return uFA * fall(uLA.xyz - p, uLA.w) + uFB * fall(uLB.xyz - p, uLB.w) + uBF * fall(uBP - p, 13.0); }`,sy=()=>({uLA:{value:new It(-1.2,1.05,0,8)},uFA:{value:new lt(0,0,0)},uLB:{value:new It(1.2,1.05,0,8)},uFB:{value:new lt(0,0,0)},uBP:{value:new D(0,1,0)},uBF:{value:new lt(0,0,0)}});function ry(n,t,e,i){let s={...n,uTid:t,tN:{value:e.golvN},tC:{value:e.golvC},tSpegel:{value:i.mal.texture},uM:{value:i.m},uTand:{value:0},uTandF:{value:new lt(.42,.62,1)},uSvep:{value:0},uKA:{value:new D(-1.2,0,1)},uKB:{value:new D(1.2,0,1)},uVag:{value:[0,1,2].map(()=>new It(0,0,0,0))},uVagF:{value:[0,1,2].map(()=>new lt(1,1,1))},uSpr:{value:new It(0,0,1,0)},uSprF:{value:new lt(1,1,1)},uTopp:{value:0}},r=new St(new Ci(20,72).rotateX(-Math.PI/2),new bt({uniforms:s,vertexShader:"varying vec3 vV; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vV; uniform sampler2D tN, tC, tSpegel; uniform mat4 uM; uniform float uTid, uTand, uSvep, uTopp; uniform vec3 uTandF, uSprF, uKA, uKB; uniform vec4 uVag[3], uSpr; uniform vec3 uVagF[3];
      ${Or} ${Dn}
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
      }`}));return r.updateMatrixWorld(),r.matrixAutoUpdate=!1,r}function ay(n,t,e){let i=new St(new La(kf,kf,26,72,1,!0).translate(0,13,0),new bt({side:De,uniforms:{...n,uTid:t,uTopp:e},vertexShader:"varying vec3 vV; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vV; uniform float uTid, uTopp; ${Or} ${Dn}
      void main() { vec2 p = vec2(atan(vV.x, -vV.z) * 11.5, vV.y); float n = fb(p * vec2(0.15, 0.24) + uTid * vec2(0.014, -0.006) + br(p * 0.3 + uTid * 0.02)), m = fb(p * 0.40 + 4.0 - uTid * vec2(0.020, 0.004)); float d = 0.10 + 2.1 * n * m; d *= 0.6 + 0.9 * smoothstep(0.30, 0.62, n);
        vec2 q = (p - vec2(uLA.x * 1.75, 1.0)) * vec2(1.0, 0.80), w = (p - vec2(uLB.x * 1.75, 1.0)) * vec2(1.0, 0.80), z = p - uBP.xy;
        vec3 c = uFA * exp(-dot(q, q) / (2.0 + uLA.w * uLA.w * 0.085)) + uFB * exp(-dot(w, w) / (2.0 + uLB.w * uLB.w * 0.085)) + uBF * 0.55 * exp(-dot(z, z) / 16.0);
        c *= d * 0.115; float str = exp(-p.x * p.x * 0.11) * (0.55 + 0.45 * br(vec2(p.x * 1.3 + uTid * 0.05, 3.0))); c += vec3(0.40, 0.58, 1.0) * uTopp * str * smoothstep(-1.0, 10.0, p.y) * (0.5 + n) * 0.10;
        c *= smoothstep(0.0, 3.2, p.y) * smoothstep(26.0, 14.0, p.y); c /= 1.0 + 0.75 * max(c.r, max(c.g, c.b)); // annars dränker en sällsynt Coro hela bakgrunden
        gl_FragColor = vec4(c, 1.0); }`}));return i.frustumCulled=!1,i.updateMatrixWorld(),i.matrixAutoUpdate=!1,i.renderOrder=-5,i}function oy(n,t,e){let i=e.info.delar[0].geometri,s=new qt;for(let c of["position","normal","uv"])s.setAttribute(c,i.attributes[c]);s.setIndex(i.index);let r=[];for(let c=2;c<11;c++){let h=-Math.PI/2+.2+(c-6)*.4+(c===6?0:Math.sin(c*12.9)*.07),u=6.4+Math.sin(c*7.7)*.55;r.push([Math.cos(h)*u,Math.sin(h)*u,.95+.34*Math.abs(Math.sin(c*4.3+.6))+(c===6?.34:0),Math.sin(c*5.1)*.05,Math.sin(c*3.3)*.06])}let a=new bt({uniforms:{...n,uTid:t,map:{value:e.mat.map},nor:{value:e.mat.normalMap},orm:{value:e.mat.roughnessMap},uSkala:{value:e.info.skala},uMark:{value:.1},uMarkF:{value:new lt(.42,.62,1)}},vertexShader:"varying vec2 vUv; varying vec3 vV; varying mat3 vR; uniform float uSkala; void main() { vUv = uv; mat3 m = mat3(instanceMatrix); vec3 s = vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])); vR = mat3(m[0] / s.x, m[1] / s.y, m[2] / s.z); vec4 w = instanceMatrix * vec4(position * uSkala, 1.0); vV = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec2 vUv; varying vec3 vV; varying mat3 vR; uniform sampler2D map, nor, orm; uniform float uTid, uMark; uniform vec3 uMarkF; ${Or}
      vec3 en(vec3 pos, float R, vec3 F, vec3 N, vec3 v, vec3 a, float gl) { vec3 d = pos + vec3(0.0, 0.5, 0.0) - vV; float q = dot(d, d), w = 1.0 - clamp(q / (R * R * 1.5), 0.0, 1.0); vec3 l = normalize(d), h = normalize(l + v); return F * w * w / (1.0 + q * 0.10) * (a * max(dot(N, l) * 0.9 + 0.1, 0.0) + pow(max(dot(N, h), 0.0), 18.0) * gl * 0.35); }
      void main() { vec3 a = texture2D(map, vUv).rgb, o = texture2D(orm, vUv).rgb, N = normalize(vR * (texture2D(nor, vUv).xyz * 2.0 - 1.0)), v = normalize(cameraPosition - vV); float glod = clamp((o.b - 0.53) * 2.13, 0.0, 1.0);
        vec3 c = (en(uLA.xyz, uLA.w, uFA, N, v, a, 1.0 - o.g) + en(uLB.xyz, uLB.w, uFB, N, v, a, 1.0 - o.g) + en(uBP, 15.0, uBF, N, v, a, 1.0 - o.g)) * o.r;
        c += uMarkF * glod * uMark * (0.85 + 0.15 * sin(uTid * 1.3 + vV.x)); c *= smoothstep(-0.1, 0.5, vV.y) * 0.6 + 0.4; gl_FragColor = vec4(c, 1.0); }`}),o=new Ua(s,a,r.length),l=new Ue;return r.forEach(([c,h,u,f,d],g)=>{l.position.set(c,-.08,h),l.rotation.set(f,Math.atan2(-c,-h)*.9,d),l.scale.set(.92+(u-1)*.5,u,.92+(u-1)*.5),l.updateMatrix(),o.setMatrixAt(g,l.matrix)}),o.frustumCulled=!1,o.matrixAutoUpdate=!1,o}var J1=()=>{let n=new hn;return n.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n},uo=class{constructor(t,e,i,s){this.max=t,this.i=0;let r=this.g=J1(),a=o=>{let l=new Le(new Float32Array(t*4),4).setUsage(Re);return r.setAttribute(o,l),l};this.a=[a("iA"),a("iB"),a("iC")];for(let o=0;o<t;o++)this.a[0].array[o*4+3]=-99;r.instanceCount=t,this.nat=new St(r,new bt({transparent:!0,depthWrite:!1,blending:se,uniforms:s,vertexShader:e,fragmentShader:i})),this.nat.frustumCulled=!1,this.sist=-99}en(t,e,i,s,r,a,o,l,c,h,u,f){let d=this.i++%this.max*4,g=this.a[0].array,v=this.a[1].array,m=this.a[2].array;g[d]=e,g[d+1]=i,g[d+2]=s,g[d+3]=t,v[d]=r,v[d+1]=a,v[d+2]=o,v[d+3]=l,m[d]=c,m[d+1]=h,m[d+2]=u,m[d+3]=f,this.nya=!0,this.sist=Math.max(this.sist,t+l)}steg(t){if(this.nat.visible=t<this.sist,this.nya){this.nya=!1;for(let e of this.a)e.needsUpdate=!0}}slut(){this.g.dispose(),this.nat.material.dispose()}},Ff=class extends uo{constructor(t){super(360,`attribute vec4 iA, iB, iC; uniform float uNu; varying vec2 vU; varying vec3 vF; varying float vK;
      void main() { float t = uNu - iA.w; vU = position.xy; if (t < 0.0 || t > iB.w) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float k = 1.7, e = exp(-k * t), s = t / iB.w; vec3 p = iA.xyz + iB.xyz * (1.0 - e) / k, h = iB.xyz * e; p.y -= 4.6 * t * t; h.y -= 9.2 * t; if (p.y < 0.025) { p.y = 0.025 + (0.025 - p.y) * 0.20 * e; h.y = -h.y * 0.25; }
        vec4 c = viewMatrix * vec4(p, 1.0); vec2 r = (viewMatrix * vec4(h, 0.0)).xy; float l = length(r); r = l > 0.01 ? r / l : vec2(0.0, 1.0); float bredd = iC.w * (1.0 - s * 0.7), lang = bredd + min(l * 0.030, 0.42) * (1.0 - s);
        c.xy += r * position.y * lang + vec2(-r.y, r.x) * position.x * bredd; gl_Position = projectionMatrix * c; vK = 1.0 - s; vF = iC.rgb; }`,"varying vec2 vU; varying vec3 vF; varying float vK; void main() { float a = max(1.0 - abs(vU.x), 0.0) * max(1.0 - vU.y * vU.y, 0.0); a *= a; gl_FragColor = vec4(mix(vF, vec3(max(vF.r, max(vF.g, vF.b))), a * vK * 0.8) * a * (0.25 + 3.6 * vK * vK), 1.0); }",{uNu:t}),this.nat.renderOrder=9}skur(t,e,i,s,r,a,o,l=0,c=.5,h=0,u=.8,f=.022,d=.7){for(let g=0;g<a;g++){let v=Math.random()*6.283,m=Math.random()*2-1,p=Math.sqrt(1-m*m),x=o*(.25+Math.random()**1.6*1.15);this.en(t,e,i,s,(l+Math.cos(v)*p*u)*x,(c+m*u)*x,(h+Math.sin(v)*p*u)*x,d*(.45+Math.random()*.9),r.r,r.g,r.b,f*(.6+Math.random()*.9))}}},Nf=class extends uo{constructor(t,e){super(48,`attribute vec4 iA, iB, iC; uniform float uNu; varying vec2 vU; varying vec3 vF; varying vec3 vK; ${Or}
      void main() { float t = uNu - iA.w; vU = position.xy; if (t < 0.0 || t > iB.w) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float s = t / iB.w, e = (1.0 - exp(-3.0 * t)) / 3.0; vec3 p = iA.xyz + iB.xyz * e; p.y += t * 0.10; float r = iC.w * (0.45 + 1.5 * sqrt(s)); p.y = max(p.y, r * 0.34);
        vec4 c = viewMatrix * vec4(p, 1.0); c.xy += position.xy * vec2(1.0, 0.72) * r; gl_Position = projectionMatrix * c; vec3 lj = ljusI(p + vec3(0.0, 0.2, 0.0)); vF = (lj / (1.0 + 0.55 * max(lj.r, max(lj.g, lj.b))) * 0.62 + iC.rgb) * smoothstep(0.0, 0.08, s) * (1.0 - s) * (1.0 - s); vK = vec3(iA.x * 7.0 + iA.w * 3.0, s, r); }`,`varying vec2 vU; varying vec3 vF; varying vec3 vK; ${Dn} void main() { float d = length(vU); if (d > 1.0) discard; float n = fb(vU * (1.3 + vK.z * 0.5) + vK.x + vec2(0.0, -vK.y * 0.8)); float a = smoothstep(1.0, 0.15, d + (n - 0.5) * 1.1) * smoothstep(0.22 + vK.y * 0.30, 0.75, n + 0.12); gl_FragColor = vec4(vF * a * 0.42, 1.0); }`,{...t,uNu:e}),this.nat.renderOrder=7}puff(t,e,i,s,r,a=.7,o=.15,l=0){for(let c=0;c<s;c++){let h=(c+Math.random())/s*6.283,u=r*(.5+Math.random()*.8);this.en(t,e+Math.cos(h)*.2,o,i+Math.sin(h)*.2,Math.cos(h)*u+l,Math.random()*.5,Math.sin(h)*u*.7,.9+Math.random()*.9,0,0,0,a*(.7+Math.random()*.7))}}};function ly(n,t,e,i,s=260){let r=new qt,a=new Float32Array(s*3),o=new Float32Array(s*2);for(let c=0;c<s;c++)a[c*3]=Math.random()*11,a[c*3+1]=Math.random()*7,a[c*3+2]=Math.random()*12,o[c*2]=Math.random(),o[c*2+1]=Math.random()*100;r.setAttribute("position",new Lt(a,3)),r.setAttribute("aS",new Lt(o,2));let l=new Ri(r,new bt({transparent:!0,depthWrite:!1,blending:se,uniforms:{...n,uTid:t,uPx:e,uTopp:i},vertexShader:`attribute vec2 aS; varying vec3 vF; uniform float uTid, uPx, uTopp; ${Or} void main() { vec3 b = vec3(11.0, 7.0, 12.0), p = position + vec3(sin(uTid * 0.17 + aS.y) * 0.5 + uTid * 0.05, uTid * (0.04 + 0.07 * aS.x), cos(uTid * 0.13 + aS.y * 1.7) * 0.5); p = mod(p, b) - vec3(5.5, 0.0, 7.0);
      vec3 l = ljusI(p) + vec3(0.4, 0.58, 1.0) * uTopp * exp(-p.x * p.x * 0.3) * 0.25; vF = l * (0.55 + 0.45 * sin(uTid * (0.7 + aS.x * 1.7) + aS.y)) * smoothstep(0.0, 0.4, p.y) * smoothstep(7.0, 4.0, p.y); vec4 v = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; float s = (0.007 + 0.016 * aS.x * aS.x) * uPx / -v.z; gl_PointSize = clamp(s * 2.0, 1.0, 9.0); vF *= min(1.0, s); }`,fragmentShader:"varying vec3 vF; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, a = max(1.0 - d * d, 0.0); gl_FragColor = vec4(vF * a * a * 1.2, 1.0); }"}));return l.frustumCulled=!1,l.renderOrder=8,l}function Of(n,t){let e=new St(new Fa(1.22,44,30,Math.PI-1.02,2.04,.5,1.72),new bt({transparent:!0,depthWrite:!1,side:oe,blending:se,uniforms:{uTid:t,uFarg:{value:n},uPa:{value:0},uKross:{value:0},uRing:{value:9}},vertexShader:"varying vec3 vN, vS; varying vec2 vU; uniform float uKross; void main() { vec3 p = position; vU = vec2(atan(p.z, p.x), asin(clamp(p.y / 1.22, -1.0, 1.0))) * 1.22; p *= 1.0 + uKross * 0.55; vec4 w = modelMatrix * vec4(p, 1.0); vN = normalize(mat3(modelMatrix) * normal); vS = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; varying vec3 vN, vS; varying vec2 vU; uniform vec3 uFarg; uniform float uTid, uPa, uKross, uRing; ${Dn}
      vec4 sex(vec2 p) { const vec2 s = vec2(1.0, 1.7320508); vec4 c = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5; vec4 h = vec4(p - c.xy * s, p - (c.zw + 0.5) * s); vec4 q = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? vec4(h.xy, c.xy) : vec4(h.zw, c.zw + 9.4); vec2 a = abs(q.xy); return vec4(0.5 - max(a.x, dot(a, normalize(s))), q.zw, 0.0); }
      void main() { if (uPa < 0.01) discard; vec2 p = vU; float d = length(p);
        vec4 h = sex(p * 4.3); float sl = h2(h.yz), kant = smoothstep(0.075, 0.0, h.x), fr = pow(1.0 - abs(dot(normalize(vN), vS)), 2.0);
        float syns = smoothstep(uPa * 1.75, uPa * 1.75 - 0.35, d), ytter = smoothstep(1.32, 0.75, d), rand = exp(-pow((d - uPa * 1.60) / 0.05, 2.0)) * (1.0 - uPa);
        float bryt = step(uKross * 1.35, sl + 0.02 + d * 0.15), vag = exp(-pow((d - uRing) / 0.16, 2.0));
        float f = (kant * 0.55 + 0.045 + fr * 0.55 + 0.10 * step(0.86, fract(sl * 7.0 + uTid * 0.35))) * syns * ytter + rand * 1.4 + vag * (0.5 + kant * 1.5) * ytter; f *= bryt * (1.0 - uKross) + kant * uKross * (1.0 - uKross) * 3.0 * step(sl, 0.8);
        gl_FragColor = vec4(mix(uFarg, vec3(max(uFarg.r, max(uFarg.g, uFarg.b))), 0.25 + 0.4 * vag) * f, 1.0); }`}));return e.renderOrder=8,e.visible=!1,e}function cy(){let n=new St(new xe(2,2),new bt({transparent:!0,depthWrite:!1,depthTest:!1,side:oe,blending:se,uniforms:{uFarg:{value:new lt(1,1,1)},uS:{value:0}},vertexShader:"varying vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vU; uniform vec3 uFarg; uniform float uS; void main() { float r = length(vU), a = atan(vU.y, vU.x) / 3.14159; float huvud = mix(0.55, -0.62, smoothstep(0.0, 0.50, uS)), bak = mix(0.55, -0.62, smoothstep(0.22, 1.0, uS)); float s = clamp((a - huvud) / max(bak - huvud, 0.02), 0.0, 1.0), pa = step(huvud, a) * step(a, bak);
      float b = 0.17 * sin(clamp((a + 0.64) / 1.20, 0.0, 1.0) * 3.14159) * (1.0 - 0.55 * uS), d = abs(r - 0.80 + b * 0.55) / max(b, 0.002), k = max(1.0 - d, 0.0) * (1.0 - s * 0.75) * pa; float karna = smoothstep(0.45, 1.0, k); gl_FragColor = vec4((uFarg * k * 1.5 + vec3(1.0) * karna * 2.4) * (1.0 - uS * uS), 1.0); }`}));return n.renderOrder=10,n.visible=!1,n}function hy(){let n=new St(new xe(2,2),new bt({transparent:!0,depthWrite:!1,depthTest:!1,blending:se,uniforms:{uFarg:{value:new lt(1,1,1)},uS:{value:0},uFas:{value:0}},vertexShader:"varying vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec2 vU; uniform vec3 uFarg; uniform float uS, uFas; ${Dn}
      void main() { float r = length(vU), e = 1.0 - uS, ut = 1.0 - e * e * e, ray = 0.0; if (r > 1.0) discard;
        for (int i = 0; i < 9; i++) { float f = float(i), s1 = h2(vec2(f, uFas)), L = (i < 3 ? 0.95 : 0.22 + 0.40 * s1) * (0.40 + 0.60 * ut), th = f * 0.698 + s1 * 0.7 + uFas; vec2 d = vec2(cos(th), sin(th)); float l = dot(vU, d), b = (i < 3 ? 0.016 : 0.011) * (1.0 - l / L) * (0.3 + 0.7 * e); if (l > 0.0 && l < L) { float q = dot(vU, vec2(-d.y, d.x)) / b; ray += exp(-q * q) * smoothstep(uS * 0.8, uS * 0.8 + 0.25, l / L + 0.14); } }
        float karna = exp(-r * r * mix(110.0, 480.0, ut)) * e * e, sken = exp(-r * 9.0) * e * e, ring = exp(-pow((r - 0.10 - 0.62 * ut) / (0.006 + 0.016 * e), 2.0)) * e * e * e;
        gl_FragColor = vec4(mix(uFarg, vec3(1.0), 0.6) * ray * 2.4 * e + vec3(2.6) * karna + uFarg * (sken * 0.55 + ring * 1.3), 1.0); }`}));return n.renderOrder=11,n.visible=!1,n}var Q1=2.6,Js=new Map;var fo=new Map;function q1(n){let t=Js.get(n);!t||fo.get(n)||(Js.delete(n),t.then(e=>e.bild.dispose()).catch(()=>{}))}function tx(n,t){if(fo.set(n,Math.max(0,(fo.get(n)||0)+t)),t>0){let e=Js.get(n);e&&(Js.delete(n),Js.set(n,e))}else{let e=[...Js.keys()].filter(i=>!fo.get(i));for(;e.length>5;)q1(e.shift())}}var zf=`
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
  }`,Hf=(n,t="")=>`
  varying vec2 vUv; varying vec3 vObj; uniform sampler2D tBild; uniform vec3 uLosFarg, uTon; uniform float uLos, uVit, uTid, uLjus, uSyns; ${t}
  float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float b2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    vec4 t = texture2D(tBild, vUv); if (t.a < 0.01) discard;
    vec3 f = ${n} * uTon * uLjus;
    if (uLos > 0.0) { float b = b2(vObj.xy * 9.0) * 0.6 + b2(vObj.xy * 26.0) * 0.4 + (vObj.y - 1.0) * 0.12, g = uLos * 1.3 - 0.15; if (b < g) discard; f += uLosFarg * (1.0 - smoothstep(0.0, 0.10, b - g)) * 4.0; }
    f = mix(f, vec3(1.4), uVit);
    gl_FragColor = vec4(f * t.a, t.a) * uSyns;
  }`,gy=Hf(`pow(max(t.rgb / max(t.a, 0.001), 0.0), vec3(2.2)) * ${Q1.toFixed(1)}`),Wc="vec3 ljusAv(vec3 e) { vec3 y = pow(clamp(e, 0.0, 0.990), vec3(2.2)), A = 2.51 - 2.43 * y, B = 0.03 - 0.59 * y; return (sqrt(B * B + 0.56 * A * y) - B) / (1.84 * A); }";var vy=new xe(1,1),xy=n=>.9+.1*n,yy=n=>{let t=n.matt,e=t.l||0,i=Math.max((t.t??t.h)-(t.c??t.h/2),(t.c??t.h/2)-Math.min(e,0));return{l:e,x:0,m:0,g:0,c:t.h/2,t:t.h,p:[i,t.b,(t.t??t.h)-(t.g||0)],...t,halv:i}},Bf=class{constructor(t,e,i,s,r,a){Object.assign(this,{id:t,info:e,rot:i,nat:s,ogon:r,u_:a}),this.t=Math.random()*9,this.blink=1+Math.random()*3,this.blinkar=0,this.eld=0,this.puls=0,this.storMal=1,this.ogonljus=1,this.tryck=0,this.tryckV=0,this.titt={x:0,y:0},this.tittMal={x:0,y:0},this.lage="sta",this.L=0,this.tva=!0}get matt(){let t=this.info;return t.matt||{h:t.y+t.h/2,b:Math.abs(t.x)+t.b/2}}gor(t){this.lage=t,this.L=0}studs(t=-3){this.tryckV+=t}styrka(t,e=0){let i=this.ren=Math.max(0,Math.min(1,t/100));this.klass=e,this.storMal=.955+.075*i,this.ogonljus=.62+.62*i,this.losa(this.u_.uLos.value)}losa(t){this.u_.uLos.value=t;let e=this.synlig_=1-Math.min(1,t*1.6);this.ogon.forEach(i=>i.material.uniforms.uStyrka.value=e*this.ogonljus)}maskera(t){if(t<0){this.nat.material=this.mat_;return}this.mat_=this.nat.material,this.masker||(this.masker=[0,1].map(e=>new bt({vertexShader:zf,fragmentShader:`varying vec2 vUv; varying vec3 vObj; uniform sampler2D tBild; void main() { if (texture2D(tBild, vUv).a < 0.5) discard; gl_FragColor = vec4(${e?"0.0, 1.0":"1.0, 0.0"}, 0.0, 1.0); }`,uniforms:this.u_,side:oe,depthTest:!1,depthWrite:!1,transparent:!0,blending:e?se:nn}))),this.nat.material=this.masker[t]}steg(t){this.t+=t,this.L+=t,this.tryckV+=(-this.tryck*210-this.tryckV*13)*t,this.tryck+=this.tryckV*t;let e=0,i=0,s=0,r=0,a=this.L;if(this.lage==="jubla"){let c=Ni(0,.42,a),h=Ni(.42,.6,a),u=1-Ni(1.75,2.5,a),f=h*u,d=c*(1-h),g=Math.exp(-(((a-.62)/.12)**2));s=-.045*d+.03*f+.035*g,i=.02*d+.035*f+.03*g,e=Math.sin(a*46)*.004*d,r=Math.max(.35*d,f),a>2.5&&(this.lage="sta")}if(this.lage==="vinka"){let c=Ni(0,.45,a)*(1-Ni(1.35,2,a));e=.045*c,s=-.02*Math.sin(Ni(.5,1.2,a)*Math.PI),r=.55*c,a>2&&(this.lage="sta")}let o=Math.max(-.3,Math.min(.3,this.tryck));this.u_.uTryck.value.set(1-o*.6+i,1+o+s),this.u_.uLuta.value=e,this.puls=this.lage==="jubla"?r:ir(this.puls,0,4,t),this.blink-=t,this.blink<0&&(this.blinkar=.16,this.blink=Math.random()<.18?.24:1.8+Math.random()*3.6),this.blinkar=Math.max(0,this.blinkar-t);let l=this.blinkar>0?Math.sin(this.blinkar/.16*Math.PI):0;this.eld=ir(this.eld,Math.max(r,this.eldMal||0),10,t),this.titt.x=ir(this.titt.x,this.tittMal.x,6,t),this.titt.y=ir(this.titt.y,this.tittMal.y,6,t);for(let c of this.ogon){let h=c.material.uniforms,u=c.userData;h.uBlink.value=l,h.uEld.value=this.eld,h.uMitt.value.set(u.x+this.titt.x*.035,u.y+this.titt.y*.03)}this.rot.scale.setScalar(this.storMal)}slut(){this.borta||(this.borta=!0,this.id&&tx(this.id,-1),this.nat.geometry.dispose(),this.nat.material.dispose(),this.masker?.forEach(t=>t.dispose()),this.ogon.forEach(t=>t.material.dispose()),this.rot.removeFromParent())}},_y=zf,My=Hf("ljusAv(t.rgb) / max(t.a, 0.001)",Wc);var Xc=[.78,.181],Vf={amber:.4,arg:.92,brilliant:.15,droppsten:1,emerald:0,fossil:.41,fulgurit:.05,geod:1,granit:.96,gryning:.88,guldader:.61,hall:.89,is:.7,jade:1,jarn:.96,kollaps:1,komet:.66,lapis:.9,marmor:.8,moonstone:1,narrguld:.7,nedslag:0,norrsken:1,opal:.64,pelare:.67,rosen:.63,rubin:.82,rullsten:.83,safir:.21,saturnit:1,sot:.84,stjarnsafir:.64,sulfur:.01,svartglas:.62,tomrum:0,uran:.68,vismut:.27,vulkan:0};var ex=`float studio(float y) { return max(1.0 + y * (${Xc[0].toFixed(3)} + ${Xc[1].toFixed(3)} * y), 0.25); }
      vec3 omLjus(vec3 foto, vec3 farg, float y0, float y, float s) { vec3 f = foto * clamp((1.0 + s * (studio(y) - 1.0)) / (1.0 + s * (studio(y0) - 1.0)), 0.40, 2.8); return mix(f, max(f, farg * studio(y) * 0.5), smoothstep(0.3, 1.1, abs(y - y0))); }`,nx=n=>Vf[n]??.6,ix=new Set(["emerald","brilliant","rubin","safir","stjarnsafir","is","amber","rosen","opal","geod","jade","gryning","komet"]),sx=.45+1.15*.5,Qs=new Map;function Gf(n,t){return Qs.has(n)||Qs.set(n,(async()=>{let e=await Promise.allSettled([Ui(`${t}${n}.s.p.webp`),Ui(`${t}${n}.s.q.webp`),n==="tomrum"?Ui(t.replace(/e\/$/,"n/")+"rymd.webp"):null]),i=()=>e.forEach(s=>s.value?.dispose?.());if(e.some(s=>s.status==="rejected"))throw i(),e.find(s=>s.reason).reason;return e[2].value&&(e[2].value.wrapS=e[2].value.wrapT=mr),{foto:e[0].value,andel:e[1].value,rymd:e[2].value,slut:i}})().catch(e=>{throw Qs.delete(n),e})),Qs.get(n)}function Wf(){for(let n of Qs.values())n.then(t=>t.slut()).catch(()=>{});Qs.clear()}function Xf(n,t,e,i,s){let{info:r,mat:a}=n,o=a.uniforms_;return new bt({defines:{...r.kod===2&&{KOD2:""},...t.rymd&&{HAL:r.delar.findIndex(l=>l.namn==="hal").toFixed(1)},...ix.has(r.id)&&{KLAR:""},EGENFARG:"0.5"},uniforms:{...e.uniform,...s,uDel:{value:i},tFoto:{value:t.foto},tAndel:{value:t.andel},tRymd:{value:t.rymd||null},tNorm:{value:a.normalMap},tMat:{value:a.roughnessMap},tFarg:{value:a.map},uTid:qe,uSkala:{value:r.skala},uGlodStyrka:o.uGlodStyrka,uGlodRef:{value:(r.ljus??1)*sx*(1+.035*n.klass)},uKantFarg:o.uKantFarg,uMet:{value:r.metall===!1?0:1},uStudio:{value:.4},uInre:{value:2.4},uFram:{value:n.framat},uMatt:{value:nx(r.id)}},vertexShader:`attribute float aDel; uniform mat4 uDel[${rs}]; varying vec2 vU; varying vec3 vV, vO, vN; varying mat3 vR; varying float vDel;
      void main() { vDel = aDel; mat4 dm = uDel[int(aDel + 0.5)]; vR = mat3(normalize(dm[0].xyz), normalize(dm[1].xyz), normalize(dm[2].xyz)); vec4 w = dm * vec4(position, 1.0); vV = w.xyz; vU = uv; vO = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec2 vU; varying vec3 vV, vO, vN; varying mat3 vR; varying float vDel; uniform sampler2D tFoto, tAndel, tNorm, tMat, tFarg, tRymd;
      uniform float uTid, uSkala, uGlodStyrka, uGlodRef, uMet, uStudio, uInre, uSynlig, uGrund, uUt; uniform vec4 uEgen; uniform vec3 uEgenFarg, uEgenAura, uKantFarg, uFram; uniform float uMatt; ${ex} ${Li} ${Fr} ${kc}
      ${Wc}
      void main() {
        vec3 foto = ljusAv(texture2D(tFoto, vU).rgb); float glod = texture2D(tAndel, vU).r;
        vec3 orm = texture2D(tMat, vU).rgb, farg = texture2D(tFarg, vU).rgb, N0 = normalize(texture2D(tNorm, vU).xyz * 2.0 - 1.0), N = normalize(vR * N0);
        vec3 vd = normalize(cameraPosition - vV); float metall = uMet * lasMetall(orm.b), skugga = orm.r;
        vec3 sten = omLjus(foto, farg, N0.y, N.y, uMatt);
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
        vec3 rl = normalize(vec3(D.x / lu, 0.35, D.y / lu)); float blank = (1.0 - orm.g) * (1.0 - orm.g), w = max(dot(N, rl) * 0.8 + 0.2, 0.0);
        ut += andra * skugga * 1.1 * (fg * (1.0 - 0.6 * metall) * w + mix(vec3(0.05), fg, metall) * pow(max(dot(N, normalize(rl + vd)), 0.0), mix(6.0, 90.0, blank)) * mix(0.25, 1.8, blank));
        // Ett svagt ljus snett uppifrån som står still i Grottan: det glider över stenen när gubben går, och får guld och slipade ytor att glimma.
        { vec3 K = vec3(-0.389, 0.800, 0.457); float nk = max(dot(N, K), 0.0), hk = pow(max(dot(N, normalize(K + vd)), 0.0), mix(12.0, 110.0, blank)) * smoothstep(0.0, 0.15, nk);
          ut += uGrund * skugga * vec3(1.0, 0.95, 0.90) * (fg * (1.0 - 0.7 * metall) * nk * 0.20 + mix(vec3(0.05), fg * 1.5, metall) * hk * mix(0.25, 2.2, max(blank, metall * 0.7))); }
        // Golvet kastar tillbaka mitt eget ljus underifrån, och kanten syns mot mörkret i min egen färg.
        ut += fg * mitt * (0.10 + 0.34 * max(-N.y, 0.0)) * skugga;
        float tk = 1.0 - clamp(dot(N, vd), 0.0, 1.0); ut += uKantFarg * pow(tk, 3.0) * 0.30 * (0.35 + 0.65 * skugga);
        gl_FragColor = vec4(ut * uSynlig, 1.0);
      }`})}var Yn=()=>new D,$c=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Ln=(n,t)=>n+(t-n)*Math.random(),qs=(n,t=3)=>(n.frustumCulled=!1,n.matrixAutoUpdate=n.matrixWorldAutoUpdate=!1,n.renderOrder=t,n),zr={transparent:!0,depthWrite:!1,side:oe,blending:se},Kf={transparent:!0,depthWrite:!1,side:oe,blending:Ze,blendSrc:Oe,blendDst:cn},as=class{constructor(t,{mitt:e,halv:i,fram:s=0,kod:r,tacker:a=!1,mer:o={},ordning:l=3}){this.c=t,this.mitt=e,this.u={uTid:qe,uSynlig:{value:1},uMitt:{value:Yn()},uStor:{value:1},uHalv:{value:new Mt(...i)},uFram:{value:s},uH:{value:1},uPuls:{value:0},uA:{value:0},...o},this.nat=qs(new St(new xe(2,2),new bt({...a?Kf:zr,uniforms:this.u,vertexShader:"uniform vec3 uMitt; uniform float uStor, uFram, uH; uniform vec2 uHalv; varying vec2 vP; void main() { vP = position.xy * uHalv; vec3 h = uH * vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), m = uMitt + normalize(cameraPosition - uMitt) * uFram * uStor; gl_Position = projectionMatrix * viewMatrix * vec4(m + (h * vP.x + u * vP.y) * uStor, 1.0); }",fragmentShader:`varying vec2 vP; uniform float uTid, uSynlig, uPuls, uA; ${kr}
${r}`})),l)}folj(t,e){let i=this.c,s=this.u;i.plats(this.mitt[0],this.mitt[1],this.mitt[2],this.mitt[3]||0,s.uMitt.value),s.uStor.value=i.skalan,s.uH.value=i.spegel?-1:1,s.uSynlig.value=e,s.uPuls.value=i.puls||0,this.mer?.(t,s,i)}},di=22,ki=class{constructor(t,{antal:e,punkter:i,bredd:s=[.3,.3],upp:r=!1,kod:a,mer:o={},ordning:l=3,tacker:c=!1}){this.c=t,this.punkter=i,this.P=Array.from({length:e},Yn);let h=new qt,u=new Float32Array(di*6),f=[];for(let d=0;d<di;d++)u.set([d,r?0:-1,0,d,1,0],d*6),d<di-1&&f.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2);h.setAttribute("position",new Lt(u,3)),h.setIndex(f),this.u={uTid:qe,uSynlig:{value:1},uStor:{value:1},uP:{value:Array.from({length:di},Yn)},uBredd:{value:new Mt(...s)},uPuls:{value:0},uFart:{value:0},...o},this.nat=qs(new St(h,new bt({...c?Kf:zr,uniforms:this.u,vertexShader:`uniform vec3 uP[${di}]; uniform vec2 uBredd; uniform float uStor; varying vec2 vU; void main() { int i = int(position.x + 0.5); vec3 p = uP[i], a = uP[max(i - 1, 0)], b = uP[min(i + 1, ${di-1})]; float s = position.x / ${di-1}.0; vU = vec2(s, position.y); vec3 sida = ${r?"vec3(0.0, 1.0, 0.0)":"normalize(cross(b - a + vec3(1e-4, 0.0, 0.0), cameraPosition - p))"}; gl_Position = projectionMatrix * viewMatrix * vec4(p + sida * position.y * mix(uBredd.x, uBredd.y, s) * uStor, 1.0); }`,fragmentShader:`varying vec2 vU; uniform float uTid, uSynlig, uPuls, uFart; ${kr}
${a}`})),l)}folj(t,e){let i=this.c,s=this.P,r=this.u.uP.value,a=s.length;this.punkter(s,t,i),this.u.uStor.value=i.skalan,this.u.uSynlig.value=e,this.u.uPuls.value=i.puls||0,this.u.uFart.value=i.g||0;for(let o=0;o<di;o++){let l=o/(di-1)*(a-1),c=Math.min(a-2,Math.floor(l)),h=l-c,u=s[Math.max(0,c-1)],f=s[c],d=s[c+1],g=s[Math.min(a-1,c+2)],v=r[o];for(let m of["x","y","z"])v[m]=.5*(2*f[m]+(d[m]-u[m])*h+(2*u[m]-5*f[m]+4*d[m]-g[m])*h*h+(3*f[m]-u[m]-3*d[m]+g[m])*h*h*h)}this.mer?.(t,this.u,i)}},Be=class{constructor(t,e){this.c=t,this.o=e;let i=this.n=e.antal,s=new hn;s.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),s.instanceCount=i,this.p=new Le(new Float32Array(i*4),4).setUsage(Re),this.f=new Le(new Float32Array(i*4),4).setUsage(Re),s.setAttribute("iP",this.p),s.setAttribute("iF",this.f),this.d=Array.from({length:i},()=>({liv:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,t:1,r:.01,s:Math.random()*40,f:null})),this.farger=e.farg.map(r=>new lt(r)),this.nasta=0,this.v=Yn(),this.w=Yn(),this.nat=qs(new St(s,new bt({...zr,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec4 vF; void main() { vU = position.xy; vF = iF; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); p.xy += position.xy * iP.w; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec4 vF; void main() { float r = length(vU), a = vF.a > 0.5 ? (exp(-abs(vU.x) * 16.0) * exp(-abs(vU.y) * 3.4) + exp(-abs(vU.y) * 16.0) * exp(-abs(vU.x) * 3.4)) * smoothstep(1.0, 0.5, r) + exp(-r * r * 40.0) * 0.8 : exp(-r * r * 5.0) * smoothstep(1.0, 0.6, r); gl_FragColor = vec4(vF.rgb * a, 1.0); }"})),5)}folj(t,e){let{c:i,o:s,v:r,w:a}=this,o=i.skalan,l=this.p.array,c=this.f.array,h=s.slag;this.nasta-=t*(1+(s.gang??.6)*(i.g||0))*(1+3*(i.puls||0))*(s.nar?s.nar(i):1);let u=3;for(;this.nasta<=0&&u-- >0;){this.nasta+=s.var*Ln(.4,1.6);let f=this.d.find(v=>v.liv<=0);if(!f)break;let d=s.ur[Math.floor(Math.random()*s.ur.length)],g=s.sprid??.05;if(h==="glimt"){if(!i.glimt(r,a))continue;f.x=r.x,f.y=r.y,f.z=r.z,f.vx=f.vy=f.vz=0,f.del=null}else{s.fran?s.fran(i,r):i.plats(d[0],d[1]+Ln(-g,g),d[2]+Ln(-g,g),d[3]+Ln(-g,g),r),f.x=r.x,f.y=r.y,f.z=r.z;let v=s.fart??.3,m=Math.random()*6.28;f.vx=Math.cos(m)*v*Ln(.2,1)*o,f.vz=Math.sin(m)*v*Ln(.2,1)*o,f.vy=(s.upp??.5)*Ln(.6,1.4)*o,s.bak&&(f.vx+=s.bak[0]*i.framat.z*o,f.vz+=-s.bak[0]*i.framat.x*o,f.vy+=s.bak[1]*o)}f.liv=1,f.t=(s.liv??1.6)*Ln(.7,1.3),f.r=(s.stor??.018)*Ln(.6,1.4)*o,f.f=this.farger[Math.floor(Math.random()*this.farger.length)]}this.d.forEach((f,d)=>{let g=d*4;if(f.liv<=0){l[g+3]=0;return}f.liv-=t/f.t;let v=s.tyngd??0;f.vy-=v*t*o,h==="glod"&&(f.vx+=Math.sin(i.t*2.3+f.s)*.5*t*o,f.vz+=Math.cos(i.t*1.9+f.s)*.4*t*o),f.x+=f.vx*t,f.y+=f.vy*t,f.z+=f.vz*t;let m=i.rot.position.y+.02;v&&f.y<m&&(f.y=m,s.studs?(f.vy*=-s.studs,f.vx*=.7,f.vz*=.7):(f.vy=0,f.vx=f.vz=0,f.liv=Math.min(f.liv,.25)));let p=$c(f.liv),x=h==="glimt"?Math.sin(p*Math.PI)**2:Math.min(1,(1-p)*8)*p**.7*(h==="glod"?.75+.25*Math.sin(i.t*13+f.s):1),_=(s.ljus??1.5)*x*e;l[g]=f.x,l[g+1]=f.y,l[g+2]=f.z,l[g+3]=f.r*(h==="glimt"?.5+.5*x:1),c[g]=f.f.r*_,c[g+1]=f.f.g*_,c[g+2]=f.f.b*_,c[g+3]=h==="glimt"?1:0}),this.p.needsUpdate=this.f.needsUpdate=!0}},Yc=class{constructor(t){this.c=t;let e=96,i=[],s=[];for(let a=0;a<3;a++)for(let o=0;o<=e;o++){let l=a*(e+1)*2+o*2;i.push(o/e*6.283185,a,-1,o/e*6.283185,a,1),o<e&&s.push(l,l+1,l+2,l+1,l+3,l+2)}let r=new qt;r.setAttribute("position",new Lt(new Float32Array(i),3)),r.setIndex(s),this.u={uKW:{value:new Tt},uSten:{value:new Float32Array(6)},uSynlig:{value:1},uPuls:{value:0},uStor:{value:1}},this.nat=qs(new St(r,new bt({...zr,uniforms:this.u,vertexShader:`uniform mat4 uKW; uniform float uStor; varying float vV, vS; flat varying int vK;
        vec3 plats(float x, float v) { const float ST = 0.35837, CT = 0.93358; float c = cos(x) * 1.25, s = sin(x) * 1.25; return (uKW * vec4(c * cos(v) - s * sin(v) * ST, 1.64 + c * sin(v) + s * cos(v) * ST, s * CT, 1.0)).xyz; }
        void main() { vV = position.x; vS = position.z; vK = int(position.y + 0.5); float v = vK == 0 ? 1.570796 : vK == 1 ? 0.523599 : 2.617994; vec3 p = plats(position.x, v), q = plats(position.x + 0.03, v), sida = normalize(cross(q - p, cameraPosition - p)); gl_Position = projectionMatrix * viewMatrix * vec4(p + sida * position.z * max(0.050 * uStor, distance(cameraPosition, p) * 0.0034), 1.0); }`,fragmentShader:`varying float vV, vS; flat varying int vK; uniform float uSten[6], uSynlig, uPuls;
        void main() { float d = abs(vS), linje = exp(-d * d * 26.0), sken = exp(-d * d * 4.5) * smoothstep(1.0, 0.7, d), b1 = mod(uSten[vK * 2] - vV, 6.283185), b2 = mod(uSten[vK * 2 + 1] - vV, 6.283185), k = exp(-b1 * 1.5) + exp(-b2 * 1.5);
          vec3 g = vec3(0.50, 1.0, 0.10); gl_FragColor = vec4(((g * 0.55 + (g * 1.5 + vec3(0.7)) * k * k) * linje + g * sken * (0.06 + 0.42 * k * k)) * uSynlig * (1.0 + uPuls), 1.0); }`})),3)}folj(t,e){let i=this.u,s=this.c;i.uKW.value.copy(s.KW),i.uStor.value=s.skalan,i.uSynlig.value=e,i.uPuls.value=s.puls||0,[62,236,150,338,28,205].forEach((r,a)=>i.uSten.value[a]=r*Math.PI/180+(s.minne.w||0)*[1,1,.86,.86,1.14,1.14][a])}},Kc=class{constructor(t,e){this.c=t,this.vagar=e;let i=this.K=15,s=e.length,r=this.g=new qt,a=[];this.p=new Lt(new Float32Array(s*i*6),3).setUsage(Re),this.q=new Lt(new Float32Array(s*i*6),3).setUsage(Re),this.s=new Lt(new Float32Array(s*i*4),2).setUsage(Re);for(let o=0;o<s;o++)for(let l=0;l<i-1;l++){let c=(o*i+l)*2;a.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",this.p),r.setAttribute("aT",this.q),r.setAttribute("aS",this.s),r.setIndex(a),this.bytt=e.map(()=>0),this.krok=e.map(()=>new Float32Array(i*3)),this.a=Yn(),this.b=Yn(),this.P=Array.from({length:i},Yn),this.u={uSynlig:{value:1},uStor:{value:1}},this.nat=qs(new St(r,new bt({...zr,uniforms:this.u,vertexShader:"attribute vec3 aT; attribute vec2 aS; uniform float uStor; varying vec2 vS; void main() { vS = aS; vec3 n = normalize(cross(aT, cameraPosition - position)); gl_Position = projectionMatrix * viewMatrix * vec4(position + n * aS.x * max(0.085 * uStor, distance(cameraPosition, position) * 0.005), 1.0); }",fragmentShader:"varying vec2 vS; uniform float uSynlig; void main() { float d = vS.x * vS.x; gl_FragColor = vec4((vec3(1.0) * exp(-d * 60.0) * 2.6 + vec3(0.30, 0.42, 1.0) * (exp(-d * 9.0) * 0.9 + exp(-d * 3.0) * 0.22) * smoothstep(1.0, 0.7, d)) * vS.y * uSynlig, 1.0); }"})),5)}folj(t,e){let{c:i,K:s,a:r,b:a}=this,o=this.P,l=this.p.array,c=this.q.array,h=this.s.array;this.u.uSynlig.value=e,this.u.uStor.value=i.skalan;let u=!1;this.vagar.forEach((f,d)=>{let g=f.kraft(i);this.bytt[d]-=t;let v=this.krok[d];if(this.bytt[d]<=0){this.bytt[d]=Ln(.03,.09);for(let p=0;p<s*3;p++)v[p]=0;for(let p=(s-1)/2,x=1;p>=1;p=Math.floor(p/2),x*=.55)for(let _=0;_<s;_++)for(let y=0;y<3;y++)_%Math.max(1,Math.round(p))===0&&(v[_*3+y]+=Ln(-1,1)*x*.13)}f.fran(i,r),f.till(i,a);let m=r.distanceTo(a);for(let p=0;p<s;p++){let x=p/(s-1),_=Math.sin(x*Math.PI)**.5*m;o[p].set(r.x+(a.x-r.x)*x+v[p*3]*_,r.y+(a.y-r.y)*x+v[p*3+1]*_*.5,r.z+(a.z-r.z)*x+v[p*3+2]*_)}for(let p=0;p<s;p++){let x=o[p],_=o[Math.max(0,p-1)],y=o[Math.min(s-1,p+1)];for(let I=0;I<2;I++){let E=((d*s+p)*2+I)*3;l[E]=x.x,l[E+1]=x.y,l[E+2]=x.z,c[E]=y.x-_.x,c[E+1]=y.y-_.y,c[E+2]=y.z-_.z;let R=((d*s+p)*2+I)*2;h[R]=I?1:-1,h[R+1]=g}}g>.01&&(u=!0)}),this.nat.visible=u&&e>.01,this.p.needsUpdate=this.q.needsUpdate=this.s.needsUpdate=!0}},jf=(n,t)=>`void main() { float s = vU.x, q = vU.y, t = uTid, n = br(vec2(q * 2.6 + 5.0, s * 3.2 - t * 1.5)) * 0.6 + br(vec2(q * 7.0 + 11.0, s * 5.4 - t * 2.5)) * 0.4, f = br(vec2(q * 22.0 + 30.0, s * 4.6 - t * 3.1)) * 0.6 + br(vec2(q * 44.0, s * 8.0 - t * 4.6)) * 0.4, kant = smoothstep(1.0, 0.18, abs(q + (n - 0.5) * 0.5 * s)) * smoothstep(0.0, 0.05, s); ${t} gl_FragColor = vec4(${n} * uSynlig * (1.0 + 0.7 * uPuls), 1.0); }`,Br=(...n)=>{let t=n.map(e=>Array.isArray(e)?e:[e]);return(e,i,s)=>t.forEach((r,a)=>{r.length>1?s.plats(r[0],r[1],r[2],r[3],e[a]):s.mitten(r[0],e[a])})},Yf=(n,t,e,i,s)=>{let r=[Yn(),0],a=Yn();return new ki(n,{antal:5,bredd:[.028,.06],ordning:3,punkter(o,l){n.plats(t,e,i,s,a),r[1]||(r[0].copy(a),r[1]=1);let c=1-Math.exp(-5.5*l),h=n.rot.position.y+.02;r[0].x+=(a.x-r[0].x)*c,r[0].z+=(a.z-r[0].z)*c;for(let u=0;u<5;u++){let f=u/4,d=f**.6;o[u].set(a.x+(r[0].x-a.x)*d,a.y+(h-a.y)*f,a.z+(r[0].z-a.z)*d)}},kod:"void main() { float s = vU.x, q = vU.y, l = sqrt(s + 0.02), k = br(vec2(q * 5.0 + 3.0, l * 30.0 - uTid * 8.0)) * 0.5 + br(vec2(q * 9.0 + 9.0, l * 60.0 - uTid * 16.0)) * 0.5; float a = smoothstep(0.36, 0.72, k + 0.22 * (1.0 - abs(q))) * smoothstep(1.0, 0.5, abs(q)); gl_FragColor = vec4(vec3(1.0, 0.68, 0.36) * a * 0.85 * uSynlig, 1.0); }"})},Un=(n,t,e={})=>new Be(n,{slag:"glimt",antal:5,farg:t,ur:[[null,0,0,0]],var:.38,liv:.42,stor:.17,ljus:1.7,gang:.8,...e}),jc=(n,t)=>{let e=Math.floor(n.t*2.7+t*3.1),i=Math.sin(e*91.7+t*17.3)*43758.5453,s=i-Math.floor(i);return s>.55?(.35+.65*s)*(.6+.4*Math.sin(n.t*57+t)):0},rx=n=>{let t=n.folj.bind(n);return n.folj=(e,i)=>{t(e,i);let s=n.P,r=s[0],a=s[s.length-1],o=a.x-r.x,l=a.z-r.z,c=n.c.mot;n.u.uKant.value=$c(.14+1.6*Math.abs(o*c.z-l*c.x)/(Math.hypot(o,l)||1),.14,1)},n},ax={sot:n=>[new Be(n,{slag:"glod",antal:10,farg:["#ff5a1c","#ff8a2a","#ff3a10"],ur:[["mage",0,1.2,.2],["bal",0,1.5,.25],["fotV",-.45,.25,.2],["fotH",.45,.25,.2]],sprid:.16,var:.24,liv:1.7,upp:.55,fart:.12,stor:.02,ljus:2.2})],hall:n=>[Yf(n,"tak0",-.4,1.98,.1),Yf(n,"tak2",.38,1.96,.1)],droppsten:n=>[new Be(n,{slag:"dropp",antal:3,farg:["#bffff0"],ur:[["huvud",0,1.2,.14]],sprid:.01,var:1.5,liv:1.1,upp:0,fart:0,tyngd:2.4,stor:.03,ljus:1.6,gang:0})],narrguld:n=>[Un(n,["#fff0b0","#ffe07a"])],lapis:n=>[Un(n,["#ffd98a","#8fb0ff"],{var:.6,stor:.12})],rosen:n=>[new Be(n,{slag:"glod",antal:8,farg:["#ff8fb6","#ffc2d8"],ur:[["bal",0,1.2,.1],["k3",0,.8,.1]],sprid:.35,var:.42,liv:2.4,upp:.22,fart:.06,stor:.02,ljus:1.3})],geod:n=>[Un(n,["#e2c6ff","#b983ff"],{var:.34,stor:.15})],is:n=>[new Be(n,{slag:"snö",antal:14,farg:["#cfeeff","#8fd2ff"],ur:[["bal",0,1.2,0],["huvud",0,2.1,0],["handV",-.9,.7,0],["handH",.9,.7,0]],sprid:.28,var:.2,liv:2.2,upp:-.18,fart:.1,stor:.016,ljus:1.2})],amber:n=>[new Be(n,{slag:"dropp",antal:4,farg:["#ffb14a","#ff8a1e"],ur:[["dropp1",0,.3,.05],["droppV",-.9,.25,.1],["droppH",.9,.25,.1]],sprid:.01,var:1.1,liv:1,upp:0,fart:0,tyngd:1.6,stor:.034,ljus:1.5,gang:0})],sulfur:n=>[new as(n,{mitt:[null,0,.72,0],halv:[1.05,.85],ordning:3,tacker:!0,kod:"void main() { float t = uTid, y = (vP.y + 0.72) / 1.35, x = vP.x * (1.0 + 0.5 * y) + 0.26 * (br(vec2(vP.x * 2.6, y * 2.4 - t * 1.5)) - 0.5) * y; float n = br(vec2(x * 3.6 + 9.0, y * 2.0 - t * 1.35)) * 0.6 + br(vec2(x * 8.5, y * 3.8 - t * 2.4)) * 0.4, f = br(vec2(x * 19.0, y * 4.4 - t * 3.0)); float i = smoothstep(1.0, 0.25, abs(x)) * smoothstep(-0.02, 0.14, y) * pow(max(1.0 - y, 0.0), 1.2) * smoothstep(0.30, 0.86, n + 0.34 * (1.0 - y)) * (0.55 + 0.75 * f); gl_FragColor = vec4((mix(vec3(0.05, 0.11, 1.0), vec3(0.30, 0.16, 1.0), y) * i * 1.9 + vec3(0.35, 0.50, 1.0) * i * i * 0.55) * (1.0 + 0.5 * uPuls), clamp(i * 1.15, 0.0, 0.92)) * uSynlig; }"})],opal:n=>[Un(n,["#58ffd2","#5aa0ff","#ff6fd0","#ffe25a","#8dff5a"],{var:.22,stor:.14})],guldader:n=>[Un(n,["#fff2b8","#ffdf70"],{var:.22,antal:7,stor:.2,ljus:2})],emerald:n=>[Un(n,["#b8ffc8","#5dff8a"],{var:.42})],vismut:n=>[Un(n,["#ff8ae8","#7ae0ff","#ffe27a","#9aff9a"],{var:.26})],svartglas:n=>[Un(n,["#d6b8ff","#ffffff"],{var:.45,stor:.18})],vulkan:n=>[new Be(n,{slag:"glod",antal:22,farg:["#ff7a1c","#ffb03a","#ff4a10"],ur:[["huvud",-.52,2.55,.05],["huvud",-.52,2.55,.05],["handH",1,.5,.3],["nedreH",.9,.9,.25]],sprid:.05,var:.085,liv:1.25,upp:1.05,fart:.42,tyngd:1,studs:.3,stor:.021,ljus:2.6})],rubin:n=>[Un(n,["#ffd0d6","#ff5a6a"],{var:.5})],nedslag:n=>{let t=jf("c * i","float i = kant * (0.10 + 1.15 * n) * (0.25 + 1.15 * f) * pow(max(1.0 - s, 0.0), 0.75) * 2.1; vec3 c = mix(mix(vec3(1.0, 0.80, 0.42), vec3(1.0, 0.42, 0.05), smoothstep(0.0, 0.30, s)), vec3(0.62, 0.07, 0.01), smoothstep(0.35, 1.0, s));");return[new ki(n,{antal:4,bredd:[.5,.95],ordning:1.5,punkter:Br(["huvud",.7,.62,-.1],"huvud","mage",["mage",-1.55,3.05,-.1]),kod:t}),new ki(n,{antal:4,bredd:[.26,.34],punkter:Br("bal","armH0","armH1",["armH2",.02,3.6,-.05]),kod:t}),new ki(n,{antal:4,bredd:[.26,.34],punkter:Br("bal","armV0","armV1",["armV2",-2.2,2.05,0]),kod:t}),new Be(n,{slag:"glod",antal:24,farg:["#ffb347","#ff7a1c","#ffe0a0"],ur:[["huvud",.46,.85,.2],["mage",-.47,1.82,0],["bal",0,1.2,0]],sprid:.3,var:.07,liv:.8,upp:.9,fart:.35,bak:[-1.4,.9],stor:.02,ljus:2.6})]},fulgurit:n=>[new Kc(n,[{fran:(t,e)=>{t.plats("huvud",0,2.55,0,e),e.y+=3.4*t.skalan,e.x+=.5*t.skalan},till:(t,e)=>t.plats("huvud",0,2.45,.05,e),kraft:t=>$c((t.slag-1.15)*1.5,0,1.6)},{fran:(t,e)=>t.mitten("handV",e),till:(t,e)=>{t.mitten("handV",e),e.x-=.35*t.skalan*Math.sin(t.t*3),e.y=t.rot.position.y+.03,e.z+=.25*t.skalan},kraft:t=>.8*jc(t,0)},{fran:(t,e)=>t.mitten("handH",e),till:(t,e)=>{t.mitten("handH",e),e.x+=.35*t.skalan*Math.cos(t.t*2.6),e.y=t.rot.position.y+.03,e.z+=.2*t.skalan},kraft:t=>.8*jc(t,1)},{fran:(t,e)=>t.mitten("overV",e),till:(t,e)=>t.mitten("overH",e),kraft:t=>.65*jc(t,2)}])],brilliant:n=>{let t=new as(n,{mitt:["bal",0,1.35,0],halv:[2.3,1.9],fram:.45,kod:`vec3 regn(float x) { return clamp(vec3(1.0 - abs(x - 0.02) * 3.6, 1.0 - abs(x - 0.42) * 3.4, 1.0 - abs(x - 0.82) * 3.2) + vec3(0.55 * smoothstep(0.80, 1.0, x), 0.0, 0.0), 0.0, 1.0); }
      void main() { vec2 a = vec2(-1.75, 1.70), b = vec2(-0.28, 0.48), d = normalize(b - a), p = vP - b; float l = dot(p, d), q = abs(p.x * d.y - p.y * d.x), st = step(l, 0.0) * smoothstep(-1.9, -0.6, l) * (exp(-q * q * 5200.0) * 1.1 + exp(-q * 34.0) * 0.12); vec2 e = vP - vec2(0.40, 0.18); float r = length(e), v = (atan(e.y, e.x) + 0.36) / 0.30 + 0.5; vec3 c = regn(1.0 - v) * smoothstep(0.0, 0.10, v) * smoothstep(1.0, 0.90, v) * smoothstep(0.02, 0.30, r) * exp(-r * 1.05) * smoothstep(1.85, 1.0, r) * (0.75 + 0.35 * br(vec2(v * 26.0, r * 2.0 - uTid * 0.4))); gl_FragColor = vec4((vec3(0.92, 0.97, 1.0) * st + c * 1.25) * uA * uSynlig, 1.0); }`});return t.mer=(e,i,s)=>{let r=(s.minne.s||0)*.8;i.uA.value=.3+.7*Math.max(0,Math.sin(r))**2+.5*(s.puls||0)},[t,Un(n,["#ffffff","#cfe6ff","#ffd0f0","#d0ffe6"],{var:.2,antal:7,stor:.22,ljus:2.2})]},uran:n=>[new Yc(n),new Be(n,{slag:"glod",antal:8,farg:["#b6ff2e","#e6ff8a"],ur:[["huvud",0,1.64,0]],sprid:.6,var:.35,liv:1.8,upp:.3,fart:.15,stor:.018,ljus:1.6})],moonstone:n=>[new Be(n,{slag:"glod",antal:10,farg:["#cfe4ff","#8fb8ff"],ur:[["bal",0,.9,0],["huvud",0,2,0],["mane3V",-1.38,1.06,.1],["mane3H",1.38,.8,.1]],sprid:.35,var:.32,liv:2.6,upp:.16,fart:.05,stor:.017,ljus:1.4})],stjarnsafir:n=>{let t=new as(n,{mitt:["huvud",0,1.82,0],halv:[.72,.72],fram:.52,ordning:4,kod:"void main() { float r = length(vP), s = 0.0; for (int i = 0; i < 3; i++) { float v = float(i) * 1.0471976 + uA; vec2 d = vec2(cos(v), sin(v)); float q = abs(dot(vP, vec2(-d.y, d.x))), l = abs(dot(vP, d)); s += exp(-q * 90.0) * exp(-l * 2.9) * 1.1 + exp(-q * 24.0) * exp(-l * 4.6) * 0.32; } float f = smoothstep(0.70, 0.30, r); gl_FragColor = vec4((vec3(0.55, 0.68, 1.0) * s + vec3(0.7, 0.8, 1.0) * exp(-r * r * 90.0) * 0.35) * f * uSynlig * (0.80 + 0.20 * sin(uTid * 1.6) + 0.8 * uPuls), 1.0); }"});return t.mer=(e,i,s)=>i.uA.value=.5236+.12*Math.sin(s.t*.5)+s.titt.x*.3,[t,Un(n,["#c8d6ff","#7f9bff"],{var:.5})]},norrsken:n=>[rx(new ki(n,{antal:7,upp:!0,bredd:[1.75,1.75],ordning:3,mer:{uKant:{value:1}},punkter:Br("armV2","armV1","armV0",["huvud",0,1.3,.1],"armH0","armH1","armH2"),kod:"uniform float uKant; void main() { float s = vU.x, h = vU.y, t = uTid, v = br(vec2(s * 6.0 + t * 0.22, t * 0.13)), st = br(vec2(s * 34.0 + v * 4.0, t * 0.40)), fin = br(vec2(s * 96.0 + v * 6.0, t * 0.9)), hojd = 0.38 + 0.62 * br(vec2(s * 10.0 - t * 0.24, 3.0)) * smoothstep(-0.1, 0.35, s) * smoothstep(1.1, 0.65, s), y = h / hojd; float i = smoothstep(0.0, 0.05, h) * pow(max(1.0 - y, 0.0), 1.5) * (0.16 + 1.5 * st * st) * (0.65 + 0.6 * fin) * smoothstep(0.0, 0.07, s) * smoothstep(1.0, 0.93, s); gl_FragColor = vec4(mix(mix(vec3(0.06, 1.0, 0.72), vec3(0.16, 0.72, 1.0), smoothstep(0.10, 0.45, y)), vec3(0.58, 0.18, 1.0), smoothstep(0.35, 0.85, y)) * i * 1.55 * uKant * uSynlig * (1.0 + uPuls), 1.0); }"}))],saturnit:n=>{let t=Qa(qe,"#ff9a7a",Cc,n);return qs(t,3),[{nat:t,folj(e,i){t.material.uniforms.uSynlig.value=i}}]},komet:n=>[new ki(n,{antal:7,bredd:[.4,.3],ordning:3,punkter:Br(["huvud",.1,2.3,.04],["is0",.29,1.66,.04],["is2",.32,1.28,.04],["is4",.25,.98,.04],["is6",.05,.73,.04],["is7",-.32,.56,.04],["is12",-1.05,.48,.04]),kod:jf("c * i","float i = kant * (0.14 + 1.05 * n) * (0.35 + 1.05 * f) * pow(max(1.0 - s, 0.0), 0.55) * 1.55 + kant * exp(-s * 7.0) * 0.35; vec3 c = mix(vec3(0.62, 0.90, 1.0), vec3(0.10, 0.34, 1.0), smoothstep(0.05, 0.85, s));")}),new Be(n,{slag:"snö",antal:26,farg:["#e4f6ff","#9fd8ff","#6fb4ff"],ur:[["is4",.35,1.07,0],["is7",-.09,.64,.05],["is10",-.58,.52,.1],["is12",-.74,.52,0]],sprid:.1,var:.055,liv:1.1,upp:-.05,fart:.16,stor:.017,ljus:2})],safir:n=>[new Be(n,{slag:"dropp",antal:20,farg:["#9fc4ff","#5a8cff","#dfeaff"],ur:[["skum",0,0,0]],fran:(t,e)=>t.vagen.kam(e).applyMatrix4(t.KW),var:.11,liv:1.1,upp:.5,fart:.35,tyngd:2,stor:.024,ljus:1.6})],tomrum:n=>[new Be(n,{slag:"glod",antal:18,farg:["#b78cff","#e6d8ff","#7a4bff"],ur:[["berg2",-.9,1.2,.2],["berg6",.1,2.9,.1],["berg12",1,1.1,.2],["berg15",0,.5,.2]],sprid:.3,var:.12,liv:2,upp:.12,fart:.2,stor:.016,ljus:1.6})],gryning:n=>[new as(n,{mitt:[null,0,1.82,.02],halv:[1.15,1.55],ordning:3,kod:"void main() { float x = abs(vP.x), y = vP.y, k = 0.94 + 0.06 * sin(uTid * 7.0); gl_FragColor = vec4((vec3(1.0, 0.97, 0.88) * exp(-x * 60.0) * smoothstep(1.30, 0.55, abs(y)) * 2.0 + vec3(1.0, 0.80, 0.42) * (exp(-x * 11.0) * exp(-y * y * 1.7) * 0.70 + exp(-(x * x * 5.0 + y * y * 2.6)) * 0.26)) * k * uSynlig * (1.0 + 0.9 * uPuls), 1.0); }"}),new Be(n,{slag:"glod",antal:20,farg:["#ffe9b0","#ffc45a","#ffffff"],ur:[["hand1V",-1.45,3.05,.09],["hand1H",1.45,3.09,.09],[null,0,1.8,.1]],sprid:.06,var:.075,liv:1,upp:.8,fart:.5,stor:.019,ljus:2.6})],kollaps:n=>[new as(n,{mitt:[null,0,1.52,.02],halv:[1.3,1.05],tacker:!0,ordning:3,kod:`void main() { const float C = 0.9925, S = 0.1219; vec2 p = vec2(vP.x * C + vP.y * S, vP.y * C - vP.x * S); float t = uTid, r = length(p), a = atan(p.y, p.x), upp = smoothstep(-0.25, 0.35, p.y / max(r, 1e-3));
      vec2 q = vec2(p.x, p.y / 0.205); float R = length(q), v = atan(q.y, q.x) / 6.283185 + 0.5; // skivan, sedd snett
      float w = t * 0.10 / max(R, 0.3), kr = br(vec2(R * 46.0, 3.0)) * 0.5 + br(vec2(R * 17.0, 9.0)) * 0.5, st = br3(vec3(cos((v + w) * 6.283185) * 5.0 + 9.0, sin((v + w) * 6.283185) * 5.0 + 9.0, R * 9.0)), skiva = smoothstep(0.40, 0.52, R) * pow(max(1.0 - (R - 0.45) / 0.72, 0.0), 1.5) * (0.35 + 0.95 * kr) * (0.55 + 0.75 * st) * smoothstep(1.17, 1.0, R);
      skiva *= p.y > 0.0 ? smoothstep(0.37, 0.40, r) : 1.0;                                                                                     // bakom hålet syns den inte
      float bk = r - 0.375, kr2 = br(vec2(r * 70.0, 5.0)), bage = smoothstep(0.0, 0.018, bk) * (exp(-bk * mix(24.0, 9.5, upp)) * (0.50 + 0.65 * kr2) * mix(0.75, 1.0, upp)) * smoothstep(0.42, 0.20, bk), ring = exp(-bk * bk * 9000.0) * 1.3;  // ljuset bakom hålet böjs runt det
      float i = max(skiva * 1.45, bage * 1.25) + ring, d = 1.0 - 0.50 * clamp(p.x, -1.0, 1.0); vec3 c = mix(vec3(0.95, 0.36, 0.13), vec3(1.0, 0.86, 0.70), clamp(i * 0.75, 0.0, 1.0)) * i * d * (1.0 + 0.6 * uPuls);
      float kant = smoothstep(1.30, 1.0, abs(vP.x)) * smoothstep(1.05, 0.8, abs(vP.y)), svart = smoothstep(0.385, 0.360, r); float tack = max(svart, clamp(i * 0.55, 0.0, 0.9)) * kant; gl_FragColor = vec4(c * kant, tack) * uSynlig; }`}),new Be(n,{slag:"glod",antal:18,farg:["#ffb08a","#ffd8c0","#ff7a4a"],ur:[["handV",-1.07,.66,.2],["handH",1.07,2.38,.2],["spiral4V",-1.05,1.43,.2],["spiral4H",1.06,1.61,.2]],sprid:.14,var:.1,liv:.9,upp:.05,fart:.35,stor:.016,ljus:2.2})]};function $f(n){let t=ax[n.id];if(!t)return null;let e=t(n);return{alla:e,folj(i,s){for(let r of e)r.nat.visible=s>.01,s>.01&&r.folj(i,s)},syns(i){if(!i)for(let s of e)s.nat.visible=!1},slut(){for(let i of e)i.nat.removeFromParent(),i.nat.geometry.dispose(),i.nat.material.dispose()}}}var Zf=.94,rs=24,os=new Map,Gy=new Tt,tr=new Map;function ox(n,t){let e=n+(t.liten?".s":"");return tr.has(e)||tr.set(e,Fc(n,t).catch(i=>{throw tr.delete(e),i})),tr.get(e)}function Wy(){Wf();for(let n of tr.values())n.then(t=>t.slut()).catch(()=>{});tr.clear();for(let n of os.values())n.dispose();os.clear()}function Xy(n){os.get(n)?.dispose(),os.delete(n)}function lx(n,t){if(os.has(t))return os.get(t);let e=n.delar[0].geometri,i=e.index.array,s=new Uint8Array(e.attributes.position.count);n.delar.forEach((a,o)=>{for(let l=a.fran;l<a.fran+a.antal;l++)s[i[l]]=o});let r=new qt;for(let a of["position","normal","uv"])r.setAttribute(a,e.attributes[a]);return r.setAttribute("aDel",new Lt(s,1)),r.setIndex(e.index),os.set(t,r),r}function cx(n,t,e=""){n.uniforms.uDel={value:t},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aDel; uniform mat4 uDel[${rs}]; varying mat3 vDelR; varying vec3 vVarld;`).replace("#include <beginnormal_vertex>","mat4 dm = uDel[int(aDel + 0.5)]; mat3 dr = mat3(normalize(dm[0].xyz), normalize(dm[1].xyz), normalize(dm[2].xyz)); vDelR = dr; vec3 objectNormal = dr * normal;").replace("#include <begin_vertex>","vec3 transformed = (dm * vec4(position, 1.0)).xyz; vVarld = transformed;").replace("inverse(modelViewMatrix)","inverse(modelViewMatrix * dm)"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying mat3 vDelR; varying vec3 vVarld;
#define TILL_VY(v) (normalMatrix * (vDelR * (v)))
${e}`).replace("#include <normal_fragment_maps>","vec3 nVarld = normalize(vDelR * (texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0)); normal = normalize(normalMatrix * nVarld);").replace("normal = normalize(TILL_VY(nObj));","vec3 nVarld = normalize(vDelR * nObj); normal = normalize(normalMatrix * nVarld);")}function hx(n,t,e,i,s){let r=n.onBeforeCompile;n.onBeforeCompile=(a,o)=>{r.call(n,a,o),Object.assign(a.uniforms,t.uniform,i),cx(a,e,`${Li} ${Fr} uniform vec4 uEgen; uniform vec3 uEgenFarg, uEgenAura; uniform float uSynlig, uGrund, uUt;`),a.fragmentShader=a.fragmentShader.replace("float puls =",`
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
        float puls =`)},n.customProgramCacheKey=()=>"coro-grotta-5"+(s?"n":""),n.needsUpdate=!0}var ux=(n,t=[new lt(1,1,1)])=>new bt({depthTest:!1,depthWrite:!1,blending:nn,uniforms:{uDel:{value:n},uK:{value:0},uF:{value:Array.from({length:5},(e,i)=>{let s=t[Math.min(i,t.length-1)];return s.clone().multiplyScalar(1/Math.max(s.r,s.g,s.b,.001))})},uN:{value:t.length}},vertexShader:`attribute float aDel; varying vec3 vO; uniform mat4 uDel[${rs}]; void main() { vO = position; gl_Position = projectionMatrix * viewMatrix * uDel[int(aDel + 0.5)] * vec4(position, 1.0); }`,fragmentShader:"varying vec3 vO; uniform float uK, uN; uniform vec3 uF[5]; void main() { float q = clamp(0.5 + vO.x * 0.62 + 0.08 * sin(vO.y * 9.0), 0.0, 0.9999) * (uN - 1.0); int i = int(q); gl_FragColor = vec4(mix(uF[i], uF[i < 4 ? i + 1 : 4], q - float(i)) * uK, 1.0); }"}),fx=n=>new bt({depthTest:!1,depthWrite:!1,blending:Ze,blendSrc:Oe,blendDst:Oe,uniforms:{uDel:{value:n},uF:{value:new lt(1,0,0)}},vertexShader:`attribute float aDel; uniform mat4 uDel[${rs}]; void main() { gl_Position = projectionMatrix * viewMatrix * uDel[int(aDel + 0.5)] * vec4(position, 1.0); }`,fragmentShader:"uniform vec3 uF; void main() { gl_FragColor = vec4(uF, 1.0); }"}),Zc=class{constructor(t,e,i,s=null,r=void 0){this.c=e,this.matriser=Array.from({length:rs},()=>new Tt),this.delar=e.info.delar.map(c=>e.led[c.namn].userData.nat),this.aura=s;let a=lx(e.info,i),o=e.vagen?e.vagen.form(a):a,l=(c,h=t)=>(c.frustumCulled=!1,c.matrixAutoUpdate=c.matrixWorldAutoUpdate=!1,h.add(c),c);if(this.nat=l(new St(o,e.mat)),this.nat.renderOrder=2,this.alla=[this.nat],e.linje){let c=this.linje=e.linje.clone();c.uniforms.uDel={value:this.matriser},c.vertexShader=c.vertexShader.replace("void main()",`attribute float aDel; uniform mat4 uDel[${rs}]; void main()`).replace("modelViewMatrix * vec4","viewMatrix * uDel[int(aDel + 0.5)] * vec4").replace("normalMatrix * normal","mat3(viewMatrix) * mat3(uDel[int(aDel + 0.5)]) * normal");let h=l(new St(o,c));h.renderOrder=2,this.alla.push(h)}if(this.skivor=(e.skivor||[]).map(c=>{let h=lf(l(new St(c.geometry,c.material)),c),u=c.material.uniforms;return h.renderOrder=c.renderOrder,this.alla.push(h),u.uStor&&(u.uStor.value=s?.86:.78,u.uLjus.value=s?.8:.62),[c,h]}),s&&(this.mask=l(new St(o,ux(this.matriser,r)),s),this.alla.push(this.mask)),e.ny){let c=new St(o,fx(this.matriser)),h=new Ai;c.frustumCulled=!1,c.layers.enable(1),c.matrixAutoUpdate=c.matrixWorldAutoUpdate=h.matrixWorldAutoUpdate=!1,h.add(c),e.maskrot=h,e.maskmat=c.material,this.vanda=[this.nat,this.mask,c].filter(Boolean),this.egna=$f(e),this.egna?.alla.forEach(u=>t.add(u.nat))}}folj(t=1,e=.016,i=1){if(this.c.varld)this.c.varld(this.matriser);else{this.c.rot.updateMatrixWorld(!0);for(let s=0;s<this.delar.length;s++)this.matriser[s].copy(this.delar[s].matrixWorld)}for(let[s,r]of this.skivor)r.matrixWorld.copy(s.matrixWorld),r.material.uniforms.uSynlig.value=t;if(this.linje&&(this.linje.uniforms.uSynlig.value=t),this.syns(t>.01),this.c.bakvand!==void 0)for(let s of this.vanda)s.matrixWorld.elements[10]=this.c.bakvand?-1:1;this.egna&&(i>.01||t<=.01?this.egna.folj(e,t*i):this.egna.syns(!1))}syns(t){for(let e of this.alla)e.visible=t;t||this.egna?.syns(!1)}lys(t){this.mask&&(this.mask.material.uniforms.uK.value=Math.min(1,t/1.6),this.mask.visible=t>.01)}slut(){for(let t of this.alla)t.removeFromParent();this.linje?.dispose(),this.mask?.material.dispose(),this.c.maskmat?.dispose(),this.egna?.slut()}},Jf=class{constructor(t=96){let e=this.g=new hn;e.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=(s,r)=>{let a=new Le(new Float32Array(t*r),r).setUsage(Re);return e.setAttribute(s,a),a};this.m=[i("iM0",4),i("iM1",4),i("iM2",4)],this.f=i("iFarg",4),this.d=i("iData",4),this.g2=i("iArg",2),this.max=t,this.n=0,this.mat=new bt({transparent:!0,depthWrite:!1,side:oe,blending:se,uniforms:{uTid:qe},vertexShader:`attribute vec4 iM0, iM1, iM2, iFarg, iData; attribute vec2 iArg; varying vec2 vUv, vArg; varying vec4 vF, vD;
        void main() { vUv = position.xy; vF = iFarg; vD = iData; vArg = iArg; vec4 p = vec4(position.xy * iData.xy * 2.6, 0.0, 1.0);
          vec3 w = vec3(dot(iM0, p), dot(iM1, p), dot(iM2, p)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:lo.replace(/uniform vec3 uFarg;[^\n]*\n/,`varying vec4 vF, vD; varying vec2 vArg; uniform float uTid;
        #define uFarg vF.rgb
        #define uStyrka vF.a
        #define uHalv vD.xy
        #define uBlink vD.z
        #define uEld min(mod(vD.w, 2.0), 1.0)
        #define uVisir step(1.99, vD.w)
        #define uArg vArg
`)}),this.nat=new St(e,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=6}borja(){this.n=0}lagg(t,e){if(this.n>=this.max)return;let i=this.n++*4,s=t.matrixWorld.elements,r=t.material.uniforms,a=this.m[0].array,o=this.m[1].array,l=this.m[2].array,c=this.f.array,h=this.d.array;a[i]=s[0],a[i+1]=s[4],a[i+2]=s[8],a[i+3]=s[12],o[i]=s[1],o[i+1]=s[5],o[i+2]=s[9],o[i+3]=s[13],l[i]=s[2],l[i+1]=s[6],l[i+2]=s[10],l[i+3]=s[14];let u=r.uFarg.value;c[i]=u.r,c[i+1]=u.g,c[i+2]=u.b,c[i+3]=r.uStyrka.value*e,h[i]=r.uHalv.value.x,h[i+1]=r.uHalv.value.y,h[i+2]=r.uBlink.value,h[i+3]=(r.uVisir.value>.5?2:0)+Math.min(.98,r.uEld.value);let f=this.g2.array,d=r.uArg.value;f[i/2]=d.x,f[i/2+1]=d.y}fritt(t,e,i,s,r,a,o,l,c,h,u,f,d=0,g=1){if(this.n>=this.max)return;let v=this.n++*4,m=Math.cos(s),p=Math.sin(s),x=this.m[0].array,_=this.m[1].array,y=this.m[2].array,I=this.f.array,E=this.d.array;x[v]=m,x[v+1]=0,x[v+2]=p,x[v+3]=t,_[v]=0,_[v+1]=1,_[v+2]=0,_[v+3]=e,y[v]=-p,y[v+1]=0,y[v+2]=m,y[v+3]=i,I[v]=o,I[v+1]=l,I[v+2]=c,I[v+3]=h,E[v]=r,E[v+1]=a,E[v+2]=u,E[v+3]=Math.min(.98,f);let R=this.g2.array;R[v/2]=d,R[v/2+1]=g}klar(){this.g.instanceCount=this.n;for(let t of[...this.m,this.f,this.d,this.g2])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}slut(){this.g.dispose(),this.mat.dispose()}},Qf=class{constructor(t=160){let e=this.g=new hn;e.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=(s,r)=>{let a=new Le(new Float32Array(t*r),r).setUsage(Re);return e.setAttribute(s,a),a};this.p=i("iP",4),this.f=i("iF",4),this.max=t,this.n=0,this.mat=new bt({transparent:!0,depthWrite:!1,depthTest:!0,blending:se,vertexShader:"attribute vec4 iP, iF; varying vec2 vU; varying vec4 vF; void main() { vU = position.xy; vF = iF; vec4 p = viewMatrix * vec4(iP.xyz, 1.0); p.xy += position.xy * iP.w; if (cameraPosition.y > 0.0) p.z += iP.w * 0.55; gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec2 vU; varying vec4 vF; void main() { float d = length(vU); float a = max(1.0 - d, 0.0); a = a * a * (0.35 + 0.65 * a); if (vF.a > 1.5) { a = smoothstep(1.0, 0.92, d) * smoothstep(0.80, 0.92, d); } gl_FragColor = vec4(vF.rgb * a, 1.0); }"}),this.nat=new St(e,this.mat),this.nat.frustumCulled=!1,this.nat.renderOrder=5}borja(){this.n=0}lagg(t,e,i,s,r,a,o,l=1){if(this.n>=this.max)return;let c=this.n++*4,h=this.p.array,u=this.f.array;h[c]=t,h[c+1]=e,h[c+2]=i,h[c+3]=s,u[c]=r,u[c+1]=a,u[c+2]=o,u[c+3]=l}klar(){this.g.instanceCount=this.n;for(let t of[this.p,this.f])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}slut(){this.g.dispose(),this.mat.dispose()}},qf=class{constructor(t,e,i,s=null){this.scen=t,this.ljus=e,this.aura=s,this.x=i.x||0,this.z=i.z||0,this.y=0,this.v=i.v||0,this.fart=0,this.mx=this.x,this.mz=this.z,this.mv=this.v,this.vx=this.vz=0,this.synlig=0,this.vill=1,this.steg_=0,this.djup=0,this.byt(i)}byt(t){let e=Rf(t.raritet,t.renhet??50);this.id=t.id,this.namn=t.namn,this.raritet=e.n,this.renhet=t.renhet??50,this.niva=t.niva??1,this.bot=!!t.bot,this.R=e.R,this.styrka=e.styrka*(Jn[t.art]?.aura.styrka??1)**.5,this.farg=Jn[t.art]?new lt(Jn[t.art].ton):e.rgb,this.auran=Jn[t.art]?Tf(t.art):null,this.typ=e.typ,this.kraft=wf(this.renhet,e.n),this.art!==t.art?(this.art=t.art,this.slapp3d()):this.coro?.styrka(this.renhet,this.raritet)}ladda(t,e=!0){if(this.laddar||this.coro)return;this.laddar=!0;let i=this.art,s=i;t=ah(i,t);let r=e?this.fotot(s,t):null;ox(s,{liten:e,bas:t}).then(()=>Fc(s,{liten:e,bas:t,renhet:this.renhet,klass:this.raritet})).then(async a=>(await Promise.race([r,new Promise(o=>setTimeout(o,1500))]),a)).then(a=>{if(this.laddar=!1,this.borta||i!==this.art){a.slut();return}if(a.styrka(this.renhet,this.raritet),this.egen={uEgen:{value:new It},uEgenFarg:{value:new lt},uEgenAura:{value:new lt(0,0,0)},uSynlig:{value:1},uGrund:{value:1},uUt:{value:0}},this.kropp=new Zc(this.scen,a,s,this.aura,this.auran?.farger),this.nat=this.kropp.nat,hx(a.mat,this.ljus,this.kropp.matriser,this.egen,!e),!a.ny)for(let o of a.ogon)o.position.z+=.2;r&&this.kla(a,r,t),this.coro=a,this.fram=0,this.emote_&&(a.gor(this.emote_),this.emote_=null)}).catch(a=>{this.laddar=!1,this.trasig=(this.trasig||0)+1,this.trasig<3&&!this.borta?setTimeout(()=>this.ladda(t,e),3e3):console.warn("gestalt: "+a.message)})}fotot(t,e){return Gf(t,e).catch(i=>(console.warn("Grottans foto",t,i.message),null))}kla(t,e,i,s=0){e.then(r=>{this.coro===t&&(r?(this.nat.material=this.yta=Xf(t,r,this.ljus,this.kropp.matriser,this.egen),t.kanSpeglas=!0,r.nat&&(this.nat.geometry=r.nat)):s<5&&setTimeout(()=>{this.coro===t&&this.kla(t,this.fotot(this.art,i),i,s+1)},4e3*2**s))})}slapp3d(){this.coro&&(this.yta?.dispose(),this.yta=null,this.kropp.slut(),this.coro.slut(),this.coro=this.kropp=this.nat=null)}emote(t){if(t==="aura"){this.utlos();return}this.utl||(t==="skydda"&&Jn[this.art]&&this.skoldUpp(),this.coro?this.coro.gor(t):this.emote_=t)}skoldUpp(){this.skold||(this.skold=Of(this.farg.clone(),qe),this.scen.add(this.skold)),this.skoldT=0}skoldning(t){let e=this.skold,i=this.skoldT+=t,s=e.material.uniforms;if(i>1.3){e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),this.skold=null;return}let r=Math.min(1,i/.24),a=Math.max(0,Math.min(1,(i-.92)/.36));e.visible=this.synlig>.3,e.position.set(this.x,this.y+1,this.z),e.rotation.y=this.v-Math.PI/2,e.scale.setScalar(1.12),s.uFarg.value.copy(this.farg),s.uPa.value=1-(1-r)**3,s.uKross.value=a,s.uRing.value=(i-.2)*3.4}utlos(){this.utl||(this.utl=new ho(this.raritet,this.renhet),this.coro?.gor("aura",this.utl.sek))}get dampad(){return this.utl?1-.72*this.utl.samla:1}rora(t,e){this.skold&&this.skoldning(t);let i=this.coro;if(!i)return;if(this.fram=Math.min(1,this.fram+t*2.5),i.ny){i.fart=this.fart/Zf;let c=Math.cos(this.v+(i.strid?.tur?.vrid||0));i.lutning=.24*(i.vagen?c:Math.max(0,c)),i.hall=this.v}else i.fart=this.fart*.52;i.steg(t),!i.ny&&i.led.kropp&&i.lage!=="falla"&&(i.led.kropp.rotation.x-=.26*Math.max(0,Math.cos(this.v))),i.rot.position.set(this.x,this.y,this.z),i.rot.rotation.y=this.v,i.rot.scale.multiplyScalar(Zf);let s=this.egen,r=this.synlig*this.fram,a=this.renhet/100;this.kropp.folj(r,t),s.uEgen.value.set(this.x,this.z,this.R,this.typ),s.uEgenFarg.value.copy(this.farg).multiplyScalar(this.styrka*this.synlig*this.dampad*i.slag),s.uEgenAura.value.copy(this.farg).multiplyScalar((this.utl?.ut||0)*(this.utl?.styrka||0)*(this.raritet>8?.14:.38)*this.synlig),s.uSynlig.value=r,s.uGrund.value=.62+.4*a;let o=this.utl,l=o?Math.max(this.kraft*(1-.8*o.samla),o.ut*(.62+.055*o.n+.45*o.k)):this.kraft;this.kropp.lys(l*r*(this.auran?.styrka??1)*(1+.9*(i.puls||0)));for(let c of i.ogon)e.lagg(c,r*(1.25+(o?.9*o.ut:0)))}slut(){this.borta=!0,this.skold&&(this.skoldT=9,this.skoldning(0)),this.slapp3d()}};export{Au as a,Ei as b,De as c,oe as d,nn as e,se as f,Ze as g,si as h,Oe as i,cn as j,bi as k,pr as l,mr as m,ln as n,Se as o,On as p,$e as q,gn as r,Er as s,En as t,en as u,zs as v,Re as w,ba as x,Mt as y,Ne as z,It as A,Xe as B,Ee as C,D,zn as E,vr as F,Tt as G,mn as H,lt as I,Zi as J,Lt as K,qt as L,St as M,bt as N,We as O,xe as P,Pa as Q,Ia as R,on as S,ou as T,Ai as U,Os as V,Mr as W,br as X,Le as Y,Ua as Z,fu as _,du as $,Ci as aa,pu as ba,mu as ca,Na as da,gu as ea,_u as fa,Mu as ga,hn as ha,bu as ia,Su as ja,wu as ka,Cc as la,Sx as ma,no as na,Za as oa,qe as pa,A1 as qa,Ui as ra,P1 as sa,Nx as ta,Ox as ua,I1 as va,kc as wa,U1 as xa,lo as ya,Fc as za,Wc as Aa,vy as Ba,xy as Ca,yy as Da,Bf as Ea,_y as Fa,My as Ga,kr as Ha,X1 as Ia,wf as Ja,Tf as Ka,Mf as La,bf as Ma,Y1 as Na,K1 as Oa,Rf as Pa,Li as Qa,Af as Ra,Pf as Sa,If as Ta,Vc as Ua,Df as Va,Qx as Wa,qx as Xa,ty as Ya,ey as Za,Uf as _a,Lf as $a,Or as ab,sy as bb,ry as cb,ay as db,oy as eb,Ff as fb,Nf as gb,ly as hb,Of as ib,cy as jb,hy as kb,Zf as lb,rs as mb,ox as nb,Wy as ob,Xy as pb,cx as qb,Zc as rb,Jf as sb,Qf as tb,qf as ub,ex as vb,nx as wb,ix as xb,sx as yb};
