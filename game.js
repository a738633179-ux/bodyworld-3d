"use strict";
/*
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
console.warn('Scripts "build/three.js" and "build/three.min.js" are deprecated with r150+, and will be removed with r160. Please use ES Modules or alternatives: https://threejs.org/docs/index.html#manual/en/introduction/Installation'),
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).THREE={})}(this,(function(t){"use strict";const e="160",n=1,i=2,r=3,s=0,a=1,o=100,l=204,c=205,h=0,u=1,d=2,p=0,m=1,f=2,g=3,_=4,v=5,x=6,y="attached",M="detached",S=300,b=301,T=302,E=303,w=304,A=306,R=1e3,C=1001,L=1002,P=1003,I=1004,U=1005,D=1006,N=1007,O=1008,F=1009,B=1012,z=1013,G=1014,H=1015,V=1016,k=1017,W=1018,X=1020,j=1023,q=1026,Y=1027,Z=1029,J=1031,K=1033,$=33776,Q=33777,tt=33778,et=33779,nt=35840,it=35841,rt=35842,st=35843,at=36196,ot=37492,lt=37496,ct=37808,ht=37809,ut=37810,dt=37811,pt=37812,mt=37813,ft=37814,gt=37815,_t=37816,vt=37817,xt=37818,yt=37819,Mt=37820,St=37821,bt=36492,Tt=36494,Et=36495,wt=36284,At=36285,Rt=36286,Ct=2300,Lt=2301,Pt=2302,It=2400,Ut=2401,Dt=2402,Nt=2500,Ot=2501,Ft=3e3,Bt=3001,zt="",Gt="srgb",Ht="srgb-linear",Vt="display-p3",kt="display-p3-linear",Wt="linear",Xt="srgb",jt="rec709",qt="p3",Yt=7680,Zt=35044,Jt="300 es",Kt=1035,$t=2e3,Qt=2001;class te{addEventListener(t,e){void 0===this._listeners&&(this._listeners={});const n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)}hasEventListener(t,e){if(void 0===this._listeners)return!1;const n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)}removeEventListener(t,e){if(void 0===this._listeners)return;const n=this._listeners[t];if(void 0!==n){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}}dispatchEvent(t){if(void 0===this._listeners)return;const e=this._listeners[t.type];if(void 0!==e){t.target=this;const n=e.slice(0);for(let e=0,i=n.length;e<i;e++)n[e].call(this,t);t.target=null}}}const ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ne=1234567;const ie=Math.PI/180,re=180/Math.PI;function se(){const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ee[255&t]+ee[t>>8&255]+ee[t>>16&255]+ee[t>>24&255]+"-"+ee[255&e]+ee[e>>8&255]+"-"+ee[e>>16&15|64]+ee[e>>24&255]+"-"+ee[63&n|128]+ee[n>>8&255]+"-"+ee[n>>16&255]+ee[n>>24&255]+ee[255&i]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function oe(t,e){return(t%e+e)%e}function le(t,e,n){return(1-n)*t+n*e}function ce(t){return 0==(t&t-1)&&0!==t}function he(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ue(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function de(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:ie,RAD2DEG:re,generateUUID:se,clamp:ae,euclideanModulo:oe,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:le,damp:function(t,e,n,i){return le(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(oe(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){void 0!==t&&(ne=t);let e=ne+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*ie},radToDeg:function(t){return t*re},isPowerOfTwo:ce,ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:he,setQuaternionFromProperEuler:function(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:de,denormalize:ue};class me{constructor(t=0,e=0){me.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,i,r,s,a,o,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l)}set(t,e,n,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],f=i[3],g=i[6],_=i[1],v=i[4],x=i[7],y=i[2],M=i[5],S=i[8];return r[0]=s*m+a*_+o*y,r[3]=s*f+a*v+o*M,r[6]=s*g+a*x+o*S,r[1]=l*m+c*_+h*y,r[4]=l*f+c*v+h*M,r[7]=l*g+c*x+h*S,r[2]=u*m+d*_+p*y,r[5]=u*f+d*v+p*M,r[8]=u*g+d*x+p*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,u=a*o-c*r,d=l*r-s*o,p=e*h+n*u+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=h*m,t[1]=(i*l-c*n)*m,t[2]=(a*n-i*s)*m,t[3]=u*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*o-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ge.makeScale(t,e)),this}rotate(t){return this.premultiply(ge.makeRotation(-t)),this}translate(t,e){return this.premultiply(ge.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<9;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return(new this.constructor).fromArray(this.elements)}}const ge=new fe;function _e(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}const ve={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:Uint8ClampedArray,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};function xe(t,e){return new ve[t](e)}function ye(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Me(){const t=ye("canvas");return t.style.display="block",t}const Se={};function be(t){t in Se||(Se[t]=!0,console.warn(t))}const Te=(new fe).set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ee=(new fe).set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),we={[Ht]:{transfer:Wt,primaries:jt,toReference:t=>t,fromReference:t=>t},[Gt]:{transfer:Xt,primaries:jt,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[kt]:{transfer:Wt,primaries:qt,toReference:t=>t.applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te)},[Vt]:{transfer:Xt,primaries:qt,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te).convertLinearToSRGB()}},Ae=new Set([Ht,kt]),Re={enabled:!0,_workingColorSpace:Ht,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Ae.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(!1===this.enabled||e===n||!e||!n)return t;const i=we[e].toReference;return(0,we[n].fromReference)(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return we[t].primaries},getTransfer:function(t){return t===zt?Wt:we[t].transfer}};function Ce(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function Le(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}let Pe;class Ie{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if("undefined"==typeof HTMLCanvasElement)return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{void 0===Pe&&(Pe=ye("canvas")),Pe.width=t.width,Pe.height=t.height;const n=Pe.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const e=ye("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let t=0;t<r.length;t++)r[t]=255*Ce(r[t]/255);return n.putImageData(i,0,0),e}if(t.data){const e=t.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(255*Ce(e[t]/255)):e[t]=Ce(e[t]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ue=0;class De{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ue++}),this.uuid=se(),this.data=t,this.version=0}set needsUpdate(t){!0===t&&this.version++}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.images[this.uuid])return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(null!==i){let t;if(Array.isArray(i)){t=[];for(let e=0,n=i.length;e<n;e++)i[e].isDataTexture?t.push(Ne(i[e].image)):t.push(Ne(i[e]))}else t=Ne(i);n.url=t}return e||(t.images[this.uuid]=n),n}}function Ne(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap?Ie.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Oe=0;class Fe extends te{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=Fe.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oe++}),this.uuid=se(),this.name="",this.source=new De(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,"string"==typeof c?this.colorSpace=c:(be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Bt?Gt:zt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return(new this.constructor).copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.textures[this.uuid])return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==S)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case R:t.x=t.x-Math.floor(t.x);break;case C:t.x=t.x<0?0:1;break;case L:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case R:t.y=t.y-Math.floor(t.y);break;case C:t.y=t.y<0?0:1;break;case L:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){!0===t&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?Bt:Ft}set encoding(t){be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bt?Gt:zt}}Fe.DEFAULT_IMAGE=null,Fe.DEFAULT_MAPPING=S,Fe.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,i=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],f=o[6],g=o[10];if(Math.abs(c-u)<s&&Math.abs(h-m)<s&&Math.abs(p-f)<s){if(Math.abs(c+u)<a&&Math.abs(h+m)<a&&Math.abs(p+f)<a&&Math.abs(l+d+g-3)<a)return this.set(1,0,0,0),this;e=Math.PI;const t=(l+1)/2,o=(d+1)/2,_=(g+1)/2,v=(c+u)/4,x=(h+m)/4,y=(p+f)/4;return t>o&&t>_?t<s?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(t),i=v/n,r=x/n):o>_?o<s?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(o),n=v/i,r=y/i):_<s?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=x/r,i=y/r),this.set(n,i,r,e),this}let _=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(f-p)/_,this.y=(h-m)/_,this.z=(u-c)/_,this.w=Math.acos((l+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ze extends te{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const i={width:t,height:e,depth:1};void 0!==n.encoding&&(be("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Bt?Gt:zt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:D,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){this.width===t&&this.height===e&&this.depth===n||(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return(new this.constructor).copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new De(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ge extends ze{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class He extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ve extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ke{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3];const u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(0===a)return t[e+0]=o,t[e+1]=l,t[e+2]=c,void(t[e+3]=h);if(1===a)return t[e+0]=u,t[e+1]=d,t[e+2]=p,void(t[e+3]=m);if(h!==m||o!==u||l!==d||c!==p){let t=1-a;const e=o*u+l*d+c*p+h*m,n=e>=0?1:-1,i=1-e*e;if(i>Number.EPSILON){const r=Math.sqrt(i),s=Math.atan2(r,e*n);t=Math.sin(t*s)/r,a=Math.sin(a*s)/r}const r=a*n;if(o=o*t+u*r,l=l*t+d*r,c=c*t+p*r,h=h*t+m*r,t===1-a){const t=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=t,l*=t,c*=t,h*=t}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,s){const a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return!0===e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){const t=.5/Math.sqrt(u+1);this._w=.25/t,this._x=(c-o)*t,this._y=(r-l)*t,this._z=(s-i)*t}else if(n>a&&n>h){const t=2*Math.sqrt(1+n-a-h);this._w=(c-o)/t,this._x=.25*t,this._y=(i+s)/t,this._z=(r+l)/t}else if(a>h){const t=2*Math.sqrt(1+a-n-h);this._w=(r-l)/t,this._x=(i+s)/t,this._y=.25*t,this._z=(o+c)/t}else{const t=2*Math.sqrt(1+h-n-a);this._w=(s-i)/t,this._x=(r+l)/t,this._y=(o+c)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(0===n)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(0===e)return this;if(1===e)return this.copy(t);const n=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const t=1-e;return this._w=t*s+e*this._w,this._x=t*n+e*this._x,this._y=t*i+e*this._y,this._z=t*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class We{constructor(t=0,e=0,n=0){We.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return void 0===n&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(je.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(je.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=2*(s*i-a*n),c=2*(a*e-r*i),h=2*(r*n-s*e);return this.x=e+o*l+s*h-a*c,this.y=n+o*c+a*l-r*h,this.z=i+o*h+r*c-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(0===e)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xe.copy(this).projectOnVector(t),this.sub(Xe)}reflect(t){return this.sub(Xe.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=2*(Math.random()-.5),e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xe=new We,je=new ke;class qe{constructor(t=new We(1/0,1/0,1/0),e=new We(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(void 0!==n){const i=n.getAttribute("position");if(!0===e&&void 0!==i&&!0!==t.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)!0===t.isMesh?t.getVertexPosition(e,Ze):Ze.fromBufferAttribute(i,e),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else void 0!==t.boundingBox?(null===t.boundingBox&&t.computeBoundingBox(),Je.copy(t.boundingBox)):(null===n.boundingBox&&n.computeBoundingBox(),Je.copy(n.boundingBox)),Je.applyMatrix4(t.matrixWorld),this.union(Je)}const i=t.children;for(let t=0,n=i.length;t<n;t++)this.expandByObject(i[t],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rn),sn.subVectors(this.max,rn),Ke.subVectors(t.a,rn),$e.subVectors(t.b,rn),Qe.subVectors(t.c,rn),tn.subVectors($e,Ke),en.subVectors(Qe,$e),nn.subVectors(Ke,Qe);let e=[0,-tn.z,tn.y,0,-en.z,en.y,0,-nn.z,nn.y,tn.z,0,-tn.x,en.z,0,-en.x,nn.z,0,-nn.x,-tn.y,tn.x,0,-en.y,en.x,0,-nn.y,nn.x,0];return!!ln(e,Ke,$e,Qe,sn)&&(e=[1,0,0,0,1,0,0,0,1],!!ln(e,Ke,$e,Qe,sn)&&(an.crossVectors(tn,en),e=[an.x,an.y,an.z],ln(e,Ke,$e,Qe,sn)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Ze).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ye)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ye=[new We,new We,new We,new We,new We,new We,new We,new We],Ze=new We,Je=new qe,Ke=new We,$e=new We,Qe=new We,tn=new We,en=new We,nn=new We,rn=new We,sn=new We,an=new We,on=new We;function ln(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){on.fromArray(t,s);const a=r.x*Math.abs(on.x)+r.y*Math.abs(on.y)+r.z*Math.abs(on.z),o=e.dot(on),l=n.dot(on),c=i.dot(on);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const cn=new qe,hn=new We,un=new We;class dn{constructor(t=new We,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;void 0!==e?n.copy(e):cn.setFromPoints(t).getCenter(n);let i=0;for(let e=0,r=t.length;e<r;e++)i=Math.max(i,n.distanceToSquared(t[e]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hn.subVectors(t,this.center);const e=hn.lengthSq();if(e>this.radius*this.radius){const t=Math.sqrt(e),n=.5*(t-this.radius);this.center.addScaledVector(hn,n/t),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(!0===this.center.equals(t.center)?this.radius=Math.max(this.radius,t.radius):(un.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hn.copy(t.center).add(un)),this.expandByPoint(hn.copy(t.center).sub(un))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return(new this.constructor).copy(this)}}const pn=new We,mn=new We,fn=new We,gn=new We,_n=new We,vn=new We,xn=new We;class yn{constructor(t=new We,e=new We(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mn.copy(t).add(e).multiplyScalar(.5),fn.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(mn);const r=.5*t.distanceTo(e),s=-this.direction.dot(fn),a=gn.dot(this.direction),o=-gn.dot(fn),l=gn.lengthSq(),c=Math.abs(1-s*s);let h,u,d,p;if(c>0)if(h=s*o-a,u=s*a-o,p=r*c,h>=0)if(u>=-p)if(u<=p){const t=1/c;h*=t,u*=t,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(mn).addScaledVector(fn,u),d}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=n-s,o=n+s;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return null===n?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);if(0===e)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,s=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,s=(t.min.y-u.y)*c),n>s||r>i?null:((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),h>=0?(a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return null!==this.intersectBox(t,pn)}intersectTriangle(t,e,n,i,r){_n.subVectors(e,t),vn.subVectors(n,t),xn.crossVectors(_n,vn);let s,a=this.direction.dot(xn);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}gn.subVectors(this.origin,t);const o=s*this.direction.dot(vn.crossVectors(gn,vn));if(o<0)return null;const l=s*this.direction.dot(_n.cross(gn));if(l<0)return null;if(o+l>a)return null;const c=-s*gn.dot(xn);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return(new this.constructor).copy(this)}}class Mn{constructor(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){Mn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f)}set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return(new Mn).fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Sn.setFromMatrixColumn(t,0).length(),r=1/Sn.setFromMatrixColumn(t,1).length(),s=1/Sn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if("XYZ"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=n+i*l,e[5]=t-r*l,e[9]=-a*o,e[2]=r-t*l,e[6]=i+n*l,e[10]=s*o}else if("YXZ"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t+r*a,e[4]=i*a-n,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=n*a-i,e[6]=r+t*a,e[10]=s*o}else if("ZXY"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t-r*a,e[4]=-s*h,e[8]=i+n*a,e[1]=n+i*a,e[5]=s*c,e[9]=r-t*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if("ZYX"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=i*l-n,e[8]=t*l+r,e[1]=o*h,e[5]=r*l+t,e[9]=n*l-i,e[2]=-l,e[6]=a*o,e[10]=s*o}else if("YZX"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=r-t*h,e[8]=i*h+n,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=n*h+i,e[10]=t-r*h}else if("XZY"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=t*h+r,e[5]=s*c,e[9]=n*h-i,e[2]=i*h-n,e[6]=a*c,e[10]=r*h+t}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tn,t,En)}lookAt(t,e,n){const i=this.elements;return Rn.subVectors(t,e),0===Rn.lengthSq()&&(Rn.z=1),Rn.normalize(),wn.crossVectors(n,Rn),0===wn.lengthSq()&&(1===Math.abs(n.z)?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),wn.crossVectors(n,Rn)),wn.normalize(),An.crossVectors(Rn,wn),i[0]=wn.x,i[4]=An.x,i[8]=Rn.x,i[1]=wn.y,i[5]=An.y,i[9]=Rn.y,i[2]=wn.z,i[6]=An.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],f=n[10],g=n[14],_=n[3],v=n[7],x=n[11],y=n[15],M=i[0],S=i[4],b=i[8],T=i[12],E=i[1],w=i[5],A=i[9],R=i[13],C=i[2],L=i[6],P=i[10],I=i[14],U=i[3],D=i[7],N=i[11],O=i[15];return r[0]=s*M+a*E+o*C+l*U,r[4]=s*S+a*w+o*L+l*D,r[8]=s*b+a*A+o*P+l*N,r[12]=s*T+a*R+o*I+l*O,r[1]=c*M+h*E+u*C+d*U,r[5]=c*S+h*w+u*L+d*D,r[9]=c*b+h*A+u*P+d*N,r[13]=c*T+h*R+u*I+d*O,r[2]=p*M+m*E+f*C+g*U,r[6]=p*S+m*w+f*L+g*D,r[10]=p*b+m*A+f*P+g*N,r[14]=p*T+m*R+f*I+g*O,r[3]=_*M+v*E+x*C+y*U,r[7]=_*S+v*w+x*L+y*D,r[11]=_*b+v*A+x*P+y*N,r[15]=_*T+v*R+x*I+y*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14];return t[3]*(+r*o*h-i*l*h-r*a*u+n*l*u+i*a*d-n*o*d)+t[7]*(+e*o*d-e*l*u+r*s*u-i*s*d+i*l*c-r*o*c)+t[11]*(+e*l*h-e*a*d-r*s*h+n*s*d+r*a*c-n*l*c)+t[15]*(-i*a*c-e*o*h+e*a*u+i*s*h-n*s*u+n*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],_=h*f*l-m*u*l+m*o*d-a*f*d-h*o*g+a*u*g,v=p*u*l-c*f*l-p*o*d+s*f*d+c*o*g-s*u*g,x=c*m*l-p*h*l+p*a*d-s*m*d-c*a*g+s*h*g,y=p*h*o-c*m*o-p*a*u+s*m*u+c*a*f-s*h*f,M=e*_+n*v+i*x+r*y;if(0===M)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=_*S,t[1]=(m*u*r-h*f*r-m*i*d+n*f*d+h*i*g-n*u*g)*S,t[2]=(a*f*r-m*o*r+m*i*l-n*f*l-a*i*g+n*o*g)*S,t[3]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*d-n*o*d)*S,t[4]=v*S,t[5]=(c*f*r-p*u*r+p*i*d-e*f*d-c*i*g+e*u*g)*S,t[6]=(p*o*r-s*f*r-p*i*l+e*f*l+s*i*g-e*o*g)*S,t[7]=(s*u*r-c*o*r+c*i*l-e*u*l-s*i*d+e*o*d)*S,t[8]=x*S,t[9]=(p*h*r-c*m*r-p*n*d+e*m*d+c*n*g-e*h*g)*S,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*g+e*a*g)*S,t[11]=(c*a*r-s*h*r-c*n*l+e*h*l+s*n*d-e*a*d)*S,t[12]=y*S,t[13]=(c*m*i-p*h*i+p*n*u-e*m*u-c*n*f+e*h*f)*S,t[14]=(p*a*i-s*m*i-p*n*o+e*m*o+s*n*f-e*a*f)*S,t[15]=(s*h*i-c*a*i+c*n*o-e*h*o-s*n*u+e*a*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,h=a+a,u=r*l,d=r*c,p=r*h,m=s*c,f=s*h,g=a*h,_=o*l,v=o*c,x=o*h,y=n.x,M=n.y,S=n.z;return i[0]=(1-(m+g))*y,i[1]=(d+x)*y,i[2]=(p-v)*y,i[3]=0,i[4]=(d-x)*M,i[5]=(1-(u+g))*M,i[6]=(f+_)*M,i[7]=0,i[8]=(p+v)*S,i[9]=(f-_)*S,i[10]=(1-(u+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Sn.set(i[0],i[1],i[2]).length();const s=Sn.set(i[4],i[5],i[6]).length(),a=Sn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const o=1/r,l=1/s,c=1/a;return bn.elements[0]*=o,bn.elements[1]*=o,bn.elements[2]*=o,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=c,bn.elements[9]*=c,bn.elements[10]*=c,e.setFromRotationMatrix(bn),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s,a=2e3){const o=this.elements,l=2*r/(e-t),c=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let d,p;if(a===$t)d=-(s+r)/(s-r),p=-2*s*r/(s-r);else{if(a!==Qt)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-s/(s-r),p=-s*r/(s-r)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=2e3){const o=this.elements,l=1/(e-t),c=1/(n-i),h=1/(s-r),u=(e+t)*l,d=(n+i)*c;let p,m;if(a===$t)p=(s+r)*h,m=-2*h;else{if(a!==Qt)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);p=r*h,m=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=m,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<16;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Sn=new We,bn=new Mn,Tn=new We(0,0,0),En=new We(1,1,1),wn=new We,An=new We,Rn=new We,Cn=new Mn,Ln=new ke;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,!0===n&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cn,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ln.setFromEuler(this),this.setFromQuaternion(Ln,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class In{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return 0!=(this.mask&t.mask)}isEnabled(t){return 0!=(this.mask&(1<<t|0))}}let Un=0;const Dn=new We,Nn=new ke,On=new Mn,Fn=new We,Bn=new We,zn=new We,Gn=new ke,Hn=new We(1,0,0),Vn=new We(0,1,0),kn=new We(0,0,1),Wn={type:"added"},Xn={type:"removed"};class jn extends te{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=se(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();const t=new We,e=new Pn,n=new ke,i=new We(1,1,1);e._onChange((function(){n.setFromEuler(e,!1)})),n._onChange((function(){e.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mn},normalMatrix:{value:new fe}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new In,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(Hn,t)}rotateY(t){return this.rotateOnAxis(Vn,t)}rotateZ(t){return this.rotateOnAxis(kn,t)}translateOnAxis(t,e){return Dn.copy(t).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hn,t)}translateY(t){return this.translateOnAxis(Vn,t)}translateZ(t){return this.translateOnAxis(kn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fn.copy(t):Fn.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Bn,Fn,this.up):On.lookAt(Fn,Bn,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Nn.setFromRotationMatrix(On),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(null!==t.parent&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Wn)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}const e=this.children.indexOf(t);return-1!==e&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xn)),this}removeFromParent(){const t=this.parent;return null!==t&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,t,zn),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,Gn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(!1===this.visible)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const i=e[n];!0!==i.matrixWorldAutoUpdate&&!0!==t||i.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(!0===t&&null!==n&&!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===e){const t=this.children;for(let e=0,n=t.length;e<n;e++){const n=t[e];!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=void 0===t||"string"==typeof t,n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};function r(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((t=>({boxInitialized:t.boxInitialized,boxMin:t.box.min.toArray(),boxMax:t.box.max.toArray(),sphereInitialized:t.sphereInitialized,sphereRadius:t.sphere.radius,sphereCenter:t.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),null!==this.boundingSphere&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),null!==this.boundingBox&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const e=this.geometry.parameters;if(void 0!==e&&void 0!==e.shapes){const n=e.shapes;if(Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const i=n[e];r(t.shapes,i)}else r(t.shapes,n)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){const e=[];for(let n=0,i=this.material.length;n<i;n++)e.push(r(t.materials,this.material[n]));i.material=e}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let e=0;e<this.children.length;e++)i.children.push(this.children[e].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let e=0;e<this.animations.length;e++){const n=this.animations[e];i.animations.push(r(t.animations,n))}}if(e){const e=s(t.geometries),i=s(t.materials),r=s(t.textures),a=s(t.images),o=s(t.shapes),l=s(t.skeletons),c=s(t.animations),h=s(t.nodes);e.length>0&&(n.geometries=e),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),c.length>0&&(n.animations=c),h.length>0&&(n.nodes=h)}return n.object=i,n;function s(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}}clone(t){return(new this.constructor).copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(let e=0;e<t.children.length;e++){const n=t.children[e];this.add(n.clone())}return this}}jn.DEFAULT_UP=new We(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new We,Yn=new We,Zn=new We,Jn=new We,Kn=new We,$n=new We,Qn=new We,ti=new We,ei=new We,ni=new We;let ii=!1;class ri{constructor(t=new We,e=new We,n=new We){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qn.subVectors(i,e),Yn.subVectors(n,e),Zn.subVectors(t,e);const s=qn.dot(qn),a=qn.dot(Yn),o=qn.dot(Zn),l=Yn.dot(Yn),c=Yn.dot(Zn),h=s*l-a*a;if(0===h)return r.set(0,0,0),null;const u=1/h,d=(l*o-a*c)*u,p=(s*c-a*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return null!==this.getBarycoord(t,e,n,i,Jn)&&(Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1)}static getUV(t,e,n,i,r,s,a,o){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),this.getInterpolation(t,e,n,i,r,s,a,o)}static getInterpolation(t,e,n,i,r,s,a,o){return null===this.getBarycoord(t,e,n,i,Jn)?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Jn.x),o.addScaledVector(s,Jn.y),o.addScaledVector(a,Jn.z),o)}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),Yn.subVectors(t,e),qn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),.5*qn.cross(Yn).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let s,a;Kn.subVectors(i,n),$n.subVectors(r,n),ti.subVectors(t,n);const o=Kn.dot(ti),l=$n.dot(ti);if(o<=0&&l<=0)return e.copy(n);ei.subVectors(t,i);const c=Kn.dot(ei),h=$n.dot(ei);if(c>=0&&h<=c)return e.copy(i);const u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(n).addScaledVector(Kn,s);ni.subVectors(t,r);const d=Kn.dot(ni),p=$n.dot(ni);if(p>=0&&d<=p)return e.copy(r);const m=d*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector($n,a);const f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return Qn.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Qn,a);const g=1/(f+m+u);return s=m*g,a=u*g,e.copy(n).addScaledVector(Kn,s).addScaledVector($n,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const si={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function li(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}class ci{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(void 0===e&&void 0===n){const e=t;e&&e.isColor?this.copy(e):"number"==typeof e?this.setHex(e):"string"==typeof e&&this.setStyle(e)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=oe(t,1),e=ae(e,0,1),n=ae(n,0,1),0===e)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=li(r,i,t+1/3),this.g=li(r,i,t),this.b=li(r,i,t-1/3)}return Re.toWorkingColorSpace(this,i),this}setStyle(t,e=Gt){function n(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=i[1],r=n.length;if(3===r)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(6===r)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gt){const n=si[t.toLowerCase()];return void 0!==n?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ce(t.r),this.g=Ce(t.g),this.b=Ce(t.b),this}copyLinearToSRGB(t){return this.r=Le(t.r),this.g=Le(t.g),this.b=Le(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gt){return Re.fromWorkingColorSpace(hi.copy(this),t),65536*Math.round(ae(255*hi.r,0,255))+256*Math.round(ae(255*hi.g,0,255))+Math.round(ae(255*hi.b,0,255))}getHexString(t=Gt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(hi.copy(this),e);const n=hi.r,i=hi.g,r=hi.b,s=Math.max(n,i,r),a=Math.min(n,i,r);let o,l;const c=(a+s)/2;if(a===s)o=0,l=0;else{const t=s-a;switch(l=c<=.5?t/(s+a):t/(2-s-a),s){case n:o=(i-r)/t+(i<r?6:0);break;case i:o=(r-n)/t+2;break;case r:o=(n-i)/t+4}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Gt){Re.fromWorkingColorSpace(hi.copy(this),t);const e=hi.r,n=hi.g,i=hi.b;return t!==Gt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(oi);const n=le(ai.h,oi.h,e),i=le(ai.s,oi.s,e),r=le(ai.l,oi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hi=new ci;ci.NAMES=si;let ui=0;class di extends te{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=se(),this.name="",this.type="Material",this.blending=1,this.side=s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=l,this.blendDst=c,this.blendEquation=o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yt,this.stencilZFail=Yt,this.stencilZPass=Yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(void 0!==t)for(const e in t){const n=t[e];if(void 0===n){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];void 0!==i?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){const e=void 0===t||"string"==typeof t;e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}if(n.uuid=this.uuid,n.type=this.type,""!==this.name&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),void 0!==this.roughness&&(n.roughness=this.roughness),void 0!==this.metalness&&(n.metalness=this.metalness),void 0!==this.sheen&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),void 0!==this.sheenRoughness&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),void 0!==this.specularIntensity&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),void 0!==this.shininess&&(n.shininess=this.shininess),void 0!==this.clearcoat&&(n.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),void 0!==this.iridescence&&(n.iridescence=this.iridescence),void 0!==this.iridescenceIOR&&(n.iridescenceIOR=this.iridescenceIOR),void 0!==this.iridescenceThicknessRange&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),void 0!==this.anisotropy&&(n.anisotropy=this.anisotropy),void 0!==this.anisotropyRotation&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,void 0!==this.combine&&(n.combine=this.combine)),void 0!==this.envMapIntensity&&(n.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(n.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.transmission&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),void 0!==this.thickness&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),void 0!==this.attenuationDistance&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),void 0!==this.attenuationColor&&(n.attenuationColor=this.attenuationColor.getHex()),void 0!==this.size&&(n.size=this.size),null!==this.shadowSide&&(n.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(n.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(n.blending=this.blending),this.side!==s&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==l&&(n.blendSrc=this.blendSrc),this.blendDst!==c&&(n.blendDst=this.blendDst),this.blendEquation!==o&&(n.blendEquation=this.blendEquation),null!==this.blendSrcAlpha&&(n.blendSrcAlpha=this.blendSrcAlpha),null!==this.blendDstAlpha&&(n.blendDstAlpha=this.blendDstAlpha),null!==this.blendEquationAlpha&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),0!==this.blendAlpha&&(n.blendAlpha=this.blendAlpha),3!==this.depthFunc&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),255!==this.stencilWriteMask&&(n.stencilWriteMask=this.stencilWriteMask),519!==this.stencilFunc&&(n.stencilFunc=this.stencilFunc),0!==this.stencilRef&&(n.stencilRef=this.stencilRef),255!==this.stencilFuncMask&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yt&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),void 0!==this.rotation&&0!==this.rotation&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),0!==this.polygonOffsetFactor&&(n.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(n.polygonOffsetUnits=this.polygonOffsetUnits),void 0!==this.linewidth&&1!==this.linewidth&&(n.linewidth=this.linewidth),void 0!==this.dashSize&&(n.dashSize=this.dashSize),void 0!==this.gapSize&&(n.gapSize=this.gapSize),void 0!==this.scale&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(n.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){const e=i(t.textures),r=i(t.images);e.length>0&&(n.textures=e),r.length>0&&(n.images=r)}return n}clone(){return(new this.constructor).copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(null!==e){const t=e.length;n=new Array(t);for(let i=0;i!==t;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){!0===t&&this.version++}}class pi extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mi=fi();function fi(){const t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let t=0;t<256;++t){const e=t-127;e<-27?(i[t]=0,i[256|t]=32768,r[t]=24,r[256|t]=24):e<-14?(i[t]=1024>>-e-14,i[256|t]=1024>>-e-14|32768,r[t]=-e-1,r[256|t]=-e-1):e<=15?(i[t]=e+15<<10,i[256|t]=e+15<<10|32768,r[t]=13,r[256|t]=13):e<128?(i[t]=31744,i[256|t]=64512,r[t]=24,r[256|t]=24):(i[t]=31744,i[256|t]=64512,r[t]=13,r[256|t]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let t=1;t<1024;++t){let e=t<<13,n=0;for(;0==(8388608&e);)e<<=1,n-=8388608;e&=-8388609,n+=947912704,s[t]=e|n}for(let t=1024;t<2048;++t)s[t]=939524096+(t-1024<<13);for(let t=1;t<31;++t)a[t]=t<<23;a[31]=1199570944,a[32]=2147483648;for(let t=33;t<63;++t)a[t]=2147483648+(t-32<<23);a[63]=3347054592;for(let t=1;t<64;++t)32!==t&&(o[t]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function gi(t){Math.abs(t)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),t=ae(t,-65504,65504),mi.floatView[0]=t;const e=mi.uint32View[0],n=e>>23&511;return mi.baseTable[n]+((8388607&e)>>mi.shiftTable[n])}function _i(t){const e=t>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[e]+(1023&t)]+mi.exponentTable[e],mi.floatView[0]}const vi={toHalfFloat:gi,fromHalfFloat:_i},xi=new We,yi=new me;class Mi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=n,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=H,this.version=0}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(2===this.itemSize)for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix3(t),this.setXY(e,yi.x,yi.y);else if(3===this.itemSize)for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ue(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return""!==this.name&&(t.name=this.name),this.usage!==Zt&&(t.usage=this.usage),t}}class Si extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bi extends Mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ti extends Mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ei=0;const wi=new Mn,Ai=new jn,Ri=new We,Ci=new qe,Li=new qe,Pi=new We;class Ii extends te{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=se(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_e(t)?bi:Si)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return void 0!==this.attributes[t]}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;void 0!==e&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(void 0!==n){const e=(new fe).getNormalMatrix(t);n.applyNormalMatrix(e),n.needsUpdate=!0}const i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(t),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,n){return wi.makeTranslation(t,e,n),this.applyMatrix4(wi),this}scale(t,e,n){return wi.makeScale(t,e,n),this.applyMatrix4(wi),this}lookAt(t){return Ai.lookAt(t),Ai.updateMatrix(),this.applyMatrix4(Ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n];e.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new Ti(e,3)),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new We(-1/0,-1/0,-1/0),new We(1/0,1/0,1/0));if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pi),Pi.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pi)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new We,1/0);if(t){const n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Li.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(Ci.min,Li.min),Ci.expandByPoint(Pi),Pi.addVectors(Ci.max,Li.max),Ci.expandByPoint(Pi)):(Ci.expandByPoint(Li.min),Ci.expandByPoint(Li.max))}Ci.getCenter(n);let i=0;for(let e=0,r=t.count;e<r;e++)Pi.fromBufferAttribute(t,e),i=Math.max(i,n.distanceToSquared(Pi));if(e)for(let r=0,s=e.length;r<s;r++){const s=e[r],a=this.morphTargetsRelative;for(let e=0,r=s.count;e<r;e++)Pi.fromBufferAttribute(s,e),a&&(Ri.fromBufferAttribute(t,e),Pi.add(Ri)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(null===t||void 0===e.position||void 0===e.normal||void 0===e.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const n=t.array,i=e.position.array,r=e.normal.array,s=e.uv.array,a=i.length/3;!1===this.hasAttribute("tangent")&&this.setAttribute("tangent",new Mi(new Float32Array(4*a),4));const o=this.getAttribute("tangent").array,l=[],c=[];for(let t=0;t<a;t++)l[t]=new We,c[t]=new We;const h=new We,u=new We,d=new We,p=new me,m=new me,f=new me,g=new We,_=new We;function v(t,e,n){h.fromArray(i,3*t),u.fromArray(i,3*e),d.fromArray(i,3*n),p.fromArray(s,2*t),m.fromArray(s,2*e),f.fromArray(s,2*n),u.sub(h),d.sub(h),m.sub(p),f.sub(p);const r=1/(m.x*f.y-f.x*m.y);isFinite(r)&&(g.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(r),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(r),l[t].add(g),l[e].add(g),l[n].add(g),c[t].add(_),c[e].add(_),c[n].add(_))}let x=this.groups;0===x.length&&(x=[{start:0,count:n.length}]);for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)v(n[t+0],n[t+1],n[t+2])}const y=new We,M=new We,S=new We,b=new We;function T(t){S.fromArray(r,3*t),b.copy(S);const e=l[t];y.copy(e),y.sub(S.multiplyScalar(S.dot(e))).normalize(),M.crossVectors(b,e);const n=M.dot(c[t])<0?-1:1;o[4*t]=y.x,o[4*t+1]=y.y,o[4*t+2]=y.z,o[4*t+3]=n}for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)T(n[t+0]),T(n[t+1]),T(n[t+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(void 0!==e){let n=this.getAttribute("normal");if(void 0===n)n=new Mi(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let t=0,e=n.count;t<e;t++)n.setXYZ(t,0,0,0);const i=new We,r=new We,s=new We,a=new We,o=new We,l=new We,c=new We,h=new We;if(t)for(let u=0,d=t.count;u<d;u+=3){const d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let t=0,a=e.count;t<a;t+=3)i.fromBufferAttribute(e,t+0),r.fromBufferAttribute(e,t+1),s.fromBufferAttribute(e,t+2),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),n.setXYZ(t+0,c.x,c.y,c.z),n.setXYZ(t+1,c.x,c.y,c.z),n.setXYZ(t+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(t,e){const n=t.array,i=t.itemSize,r=t.normalized,s=new n.constructor(e.length*i);let a=0,o=0;for(let r=0,l=e.length;r<l;r++){a=t.isInterleavedBufferAttribute?e[r]*t.data.stride+t.offset:e[r]*i;for(let t=0;t<i;t++)s[o++]=n[a++]}return new Mi(s,i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ii,n=this.index.array,i=this.attributes;for(const r in i){const s=t(i[r],n);e.setAttribute(r,s)}const r=this.morphAttributes;for(const i in r){const s=[],a=r[i];for(let e=0,i=a.length;e<i;e++){const i=t(a[e],n);s.push(i)}e.morphAttributes[i]=s}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let t=0,n=s.length;t<n;t++){const n=s[t];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){const e=this.parameters;for(const n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};const e=this.index;null!==e&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const e in n){const i=n[e];t.data.attributes[e]=i.toJSON(t.data)}const i={};let r=!1;for(const e in this.morphAttributes){const n=this.morphAttributes[e],s=[];for(let e=0,i=n.length;e<i;e++){const i=n[e];s.push(i.toJSON(t.data))}s.length>0&&(i[e]=s,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return null!==a&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return(new this.constructor).copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;null!==n&&this.setIndex(n.clone(e));const i=t.attributes;for(const t in i){const n=i[t];this.setAttribute(t,n.clone(e))}const r=t.morphAttributes;for(const t in r){const n=[],i=r[t];for(let t=0,r=i.length;t<r;t++)n.push(i[t].clone(e));this.morphAttributes[t]=n}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let t=0,e=s.length;t<e;t++){const e=s[t];this.addGroup(e.start,e.count,e.materialIndex)}const a=t.boundingBox;null!==a&&(this.boundingBox=a.clone());const o=t.boundingSphere;return null!==o&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ui=new Mn,Di=new yn,Ni=new dn,Oi=new We,Fi=new We,Bi=new We,zi=new We,Gi=new We,Hi=new We,Vi=new me,ki=new me,Wi=new me,Xi=new We,ji=new We,qi=new We,Yi=new We,Zi=new We;class Ji extends jn{constructor(t=new Ii,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Hi.set(0,0,0);for(let n=0,i=r.length;n<i;n++){const i=a[n],o=r[n];0!==i&&(Gi.fromBufferAttribute(o,t),s?Hi.addScaledVector(Gi,i):Hi.addScaledVector(Gi.sub(e),i))}e.add(Hi)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(void 0!==i){if(null===n.boundingSphere&&n.computeBoundingSphere(),Ni.copy(n.boundingSphere),Ni.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!1===Ni.containsPoint(Di.origin)){if(null===Di.intersectSphere(Ni,Oi))return;if(Di.origin.distanceToSquared(Oi)>(t.far-t.near)**2)return}Ui.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Ui),null!==n.boundingBox&&!1===Di.intersectsBox(n.boundingBox)||this._computeIntersections(t,e,Di)}}_computeIntersections(t,e,n){let i;const r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(null!==a)if(Array.isArray(s))for(let r=0,o=u.length;r<o;r++){const o=u[r],p=s[o.materialIndex];for(let r=Math.max(o.start,d.start),s=Math.min(a.count,Math.min(o.start+o.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=o.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),o=Math.min(a.count,d.start+d.count);r<o;r+=3){i=Ki(this,s,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}else if(void 0!==o)if(Array.isArray(s))for(let r=0,a=u.length;r<a;r++){const a=u[r],p=s[a.materialIndex];for(let r=Math.max(a.start,d.start),s=Math.min(o.count,Math.min(a.start+a.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=a.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),a=Math.min(o.count,d.start+d.count);r<a;r+=3){i=Ki(this,s,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}}}function Ki(t,e,n,i,r,o,l,c,h,u){t.getVertexPosition(c,Fi),t.getVertexPosition(h,Bi),t.getVertexPosition(u,zi);const d=function(t,e,n,i,r,o,l,c){let h;if(h=e.side===a?i.intersectTriangle(l,o,r,!0,c):i.intersectTriangle(r,o,l,e.side===s,c),null===h)return null;Zi.copy(c),Zi.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Zi);return u<n.near||u>n.far?null:{distance:u,point:Zi.clone(),object:t}}(t,e,n,i,Fi,Bi,zi,Yi);if(d){r&&(Vi.fromBufferAttribute(r,c),ki.fromBufferAttribute(r,h),Wi.fromBufferAttribute(r,u),d.uv=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me)),o&&(Vi.fromBufferAttribute(o,c),ki.fromBufferAttribute(o,h),Wi.fromBufferAttribute(o,u),d.uv1=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me),d.uv2=d.uv1),l&&(Xi.fromBufferAttribute(l,c),ji.fromBufferAttribute(l,h),qi.fromBufferAttribute(l,u),d.normal=ri.getInterpolation(Yi,Fi,Bi,zi,Xi,ji,qi,new We),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const t={a:c,b:h,c:u,normal:new We,materialIndex:0};ri.getNormal(Fi,Bi,zi,t.normal),d.face=t}return d}class $i extends Ii{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],h=[];let u=0,d=0;function p(t,e,n,i,r,s,p,m,f,g,_){const v=s/f,x=p/g,y=s/2,M=p/2,S=m/2,b=f+1,T=g+1;let E=0,w=0;const A=new We;for(let s=0;s<T;s++){const a=s*x-M;for(let o=0;o<b;o++){const u=o*v-y;A[t]=u*i,A[e]=a*r,A[n]=S,l.push(A.x,A.y,A.z),A[t]=0,A[e]=0,A[n]=m>0?1:-1,c.push(A.x,A.y,A.z),h.push(o/f),h.push(1-s/g),E+=1}}for(let t=0;t<g;t++)for(let e=0;e<f;e++){const n=u+e+b*t,i=u+e+b*(t+1),r=u+(e+1)+b*(t+1),s=u+(e+1)+b*t;o.push(n,i,s),o.push(i,r,s),w+=6}a.addGroup(d,w,_),d+=w,u+=E}p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Ti(l,3)),this.setAttribute("normal",new Ti(c,3)),this.setAttribute("uv",new Ti(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function tr(t){const e={};for(let n=0;n<t.length;n++){const i=Qi(t[n]);for(const t in i)e[t]=i[t]}return e}function er(t){return null===t.getRenderTarget()?t.outputColorSpace:Re.workingColorSpace}const nr={clone:Qi,merge:tr};class ir extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==t&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=function(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const i=this.uniforms[n].value;i&&i.isTexture?e.uniforms[n]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[n]={type:"m4",value:i.toArray()}:e.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const t in this.extensions)!0===this.extensions[t]&&(n[t]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rr extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=$t}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return(new this.constructor).copy(this)}}class sr extends rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=2*re*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(.5*ie*this.fov);return.5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*re*Math.atan(Math.tan(.5*ie*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(.5*ie*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const s=this.view;if(null!==this.view&&this.view.enabled){const t=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/t,e-=s.offsetY*n/a,i*=s.width/t,n*=s.height/a}const a=this.filmOffset;0!==a&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90;class or extends jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sr(ar,1,t,e);i.layers=this.layers,this.add(i);const r=new sr(ar,1,t,e);r.layers=this.layers,this.add(r);const s=new sr(ar,1,t,e);s.layers=this.layers,this.add(s);const a=new sr(ar,1,t,e);a.layers=this.layers,this.add(a);const o=new sr(ar,1,t,e);o.layers=this.layers,this.add(o);const l=new sr(ar,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,s,a,o]=e;for(const t of e)this.remove(t);if(t===$t)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(t!==Qt)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(const t of e)this.add(t),t.updateMatrixWorld()}update(t,e){null===this.parent&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,s),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,o),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class lr extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){super(t=void 0!==t?t:[],e=void 0!==e?e:b,n,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cr extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];void 0!==e.encoding&&(be("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Bt?Gt:zt),this.texture=new lr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=void 0!==e.generateMipmaps&&e.generateMipmaps,this.texture.minFilter=void 0!==e.minFilter?e.minFilter:D}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:"\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t",fragmentShader:"\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t"},i=new $i(5,5,5),r=new ir({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:a,blending:0});r.uniforms.tEquirect.value=e;const s=new Ji(i,r),o=e.minFilter;e.minFilter===O&&(e.minFilter=D);return new or(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(r)}}const hr=new We,ur=new We,dr=new fe;class pr{constructor(t=new We(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=hr.subVectors(n,e).cross(ur.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hr),i=this.normal.dot(n);if(0===i)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dr.getNormalMatrix(t),i=this.coplanarPoint(hr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return(new this.constructor).copy(this)}}const mr=new dn,fr=new We;class gr{constructor(t=new pr,e=new pr,n=new pr,i=new pr,r=new pr,s=new pr){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,r=i[0],s=i[1],a=i[2],o=i[3],l=i[4],c=i[5],h=i[6],u=i[7],d=i[8],p=i[9],m=i[10],f=i[11],g=i[12],_=i[13],v=i[14],x=i[15];if(n[0].setComponents(o-r,u-l,f-d,x-g).normalize(),n[1].setComponents(o+r,u+l,f+d,x+g).normalize(),n[2].setComponents(o+s,u+c,f+p,x+_).normalize(),n[3].setComponents(o-s,u-c,f-p,x-_).normalize(),n[4].setComponents(o-a,u-h,f-m,x-v).normalize(),e===$t)n[5].setComponents(o+a,u+h,f+m,x+v).normalize();else{if(e!==Qt)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(a,h,m,v).normalize()}return this}intersectsObject(t){if(void 0!==t.boundingSphere)null===t.boundingSphere&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;null===e.boundingSphere&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let t=0;t<6;t++){if(e[t].distanceToPoint(n)<i)return!1}return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return(new this.constructor).copy(this)}}function _r(){let t=null,e=!1,n=null,i=null;function r(e,s){n(e,s),i=t.requestAnimationFrame(r)}return{start:function(){!0!==e&&null!==n&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(t){n=t},setContext:function(e){t=e}}}function vr(t,e){const n=e.isWebGL2,i=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),i.get(t)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);const n=i.get(e);n&&(t.deleteBuffer(n.buffer),i.delete(e))},update:function(e,r){if(e.isGLBufferAttribute){const t=i.get(e);return void((!t||t.version<e.version)&&i.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}e.isInterleavedBufferAttribute&&(e=e.data);const s=i.get(e);if(void 0===s)i.set(e,function(e,i){const r=e.array,s=e.usage,a=r.byteLength,o=t.createBuffer();let l;if(t.bindBuffer(i,o),t.bufferData(i,r,s),e.onUploadCallback(),r instanceof Float32Array)l=t.FLOAT;else if(r instanceof Uint16Array)if(e.isFloat16BufferAttribute){if(!n)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");l=t.HALF_FLOAT}else l=t.UNSIGNED_SHORT;else if(r instanceof Int16Array)l=t.SHORT;else if(r instanceof Uint32Array)l=t.UNSIGNED_INT;else if(r instanceof Int32Array)l=t.INT;else if(r instanceof Int8Array)l=t.BYTE;else if(r instanceof Uint8Array)l=t.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+r);l=t.UNSIGNED_BYTE}return{buffer:o,type:l,bytesPerElement:r.BYTES_PER_ELEMENT,version:e.version,size:a}}(e,r));else if(s.version<e.version){if(s.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");!function(e,i,r){const s=i.array,a=i._updateRange,o=i.updateRanges;if(t.bindBuffer(r,e),-1===a.count&&0===o.length&&t.bufferSubData(r,0,s),0!==o.length){for(let e=0,i=o.length;e<i;e++){const i=o[e];n?t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s,i.start,i.count):t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s.subarray(i.start,i.start+i.count))}i.clearUpdateRanges()}-1!==a.count&&(n?t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s,a.offset,a.count):t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s.subarray(a.offset,a.offset+a.count)),a.count=-1),i.onUploadCallback()}(s.buffer,e,r),s.version=e.version}}}}class xr extends Ii{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],m=[],f=[];for(let t=0;t<c;t++){const e=t*u-s;for(let n=0;n<l;n++){const i=n*h-r;p.push(i,-e,0),m.push(0,0,1),f.push(n/a),f.push(1-t/o)}}for(let t=0;t<o;t++)for(let e=0;e<a;e++){const n=e+l*t,i=e+l*(t+1),r=e+1+l*(t+1),s=e+1+l*t;d.push(n,i,s),d.push(i,r,s)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.width,t.height,t.widthSegments,t.heightSegments)}}const yr={alphahash_fragment:"#ifdef USE_ALPHAHASH\n\tif ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",alphahash_pars_fragment:"#ifdef USE_ALPHAHASH\n\tconst float ALPHA_HASH_SCALE = 0.05;\n\tfloat hash2D( vec2 value ) {\n\t\treturn fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n\t}\n\tfloat hash3D( vec3 value ) {\n\t\treturn hash2D( vec2( hash2D( value.xy ), value.z ) );\n\t}\n\tfloat getAlphaHashThreshold( vec3 position ) {\n\t\tfloat maxDeriv = max(\n\t\t\tlength( dFdx( position.xyz ) ),\n\t\t\tlength( dFdy( position.xyz ) )\n\t\t);\n\t\tfloat pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n\t\tvec2 pixScales = vec2(\n\t\t\texp2( floor( log2( pixScale ) ) ),\n\t\t\texp2( ceil( log2( pixScale ) ) )\n\t\t);\n\t\tvec2 alpha = vec2(\n\t\t\thash3D( floor( pixScales.x * position.xyz ) ),\n\t\t\thash3D( floor( pixScales.y * position.xyz ) )\n\t\t);\n\t\tfloat lerpFactor = fract( log2( pixScale ) );\n\t\tfloat x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n\t\tfloat a = min( lerpFactor, 1.0 - lerpFactor );\n\t\tvec3 cases = vec3(\n\t\t\tx * x / ( 2.0 * a * ( 1.0 - a ) ),\n\t\t\t( x - 0.5 * a ) / ( 1.0 - a ),\n\t\t\t1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n\t\t);\n\t\tfloat threshold = ( x < ( 1.0 - a ) )\n\t\t\t? ( ( x < a ) ? cases.x : cases.y )\n\t\t\t: cases.z;\n\t\treturn clamp( threshold , 1.0e-6, 1.0 );\n\t}\n#endif",alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef USE_ALPHATEST\n\tif ( diffuseColor.a < alphaTest ) discard;\n#endif",alphatest_pars_fragment:"#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_CLEARCOAT ) \n\t\tclearcoatSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_SHEEN ) \n\t\tsheenSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",batching_pars_vertex:"#ifdef USE_BATCHING\n\tattribute float batchId;\n\tuniform highp sampler2D batchingTexture;\n\tmat4 getBatchingMatrix( const in float i ) {\n\t\tint size = textureSize( batchingTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",batching_vertex:"#ifdef USE_BATCHING\n\tmat4 batchingMatrix = getBatchingMatrix( batchId );\n#endif",begin_vertex:"vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n\tvPosition = vec3( position );\n#endif",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated",iridescence_fragment:"#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\treturn vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n\t\tvec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",color_fragment:"#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif",color_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif",common:"#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n\tvarying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat luminance( const in vec3 rgb ) {\n\tconst vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );\n\treturn dot( weights, rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n\tmat3 bm = mat3( batchingMatrix );\n\ttransformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n\ttransformedNormal = bm * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = bm * transformedTangent;\n\t#endif\n#endif\n#ifdef USE_INSTANCING\n\tmat3 im = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n\ttransformedNormal = im * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = im * transformedTangent;\n\t#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\ttransformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:"\nconst mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(\n\tvec3( 0.8224621, 0.177538, 0.0 ),\n\tvec3( 0.0331941, 0.9668058, 0.0 ),\n\tvec3( 0.0170827, 0.0723974, 0.9105199 )\n);\nconst mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.2249401, - 0.2249404, 0.0 ),\n\tvec3( - 0.0420569, 1.0420571, 0.0 ),\n\tvec3( - 0.0196376, - 0.0786361, 1.0982735 )\n);\nvec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );\n}\nvec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );\n}\nvec4 LinearTransferOETF( in vec4 value ) {\n\treturn value;\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn sRGBTransferOETF( value );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}",lightmap_fragment:"#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\treflectedLight.indirectDiffuse += lightMapIrradiance;\n#endif",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_fragment:"LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",lights_lambert_pars_fragment:"varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert",lights_pars_begin:"uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n\tuniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\t#if defined ( LEGACY_LIGHTS )\n\t\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\t\treturn pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t\t}\n\t\treturn 1.0;\n\t#else\n\t\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\t\tif ( cutoffDistance > 0.0 ) {\n\t\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t\t}\n\t\treturn distanceFalloff;\n\t#endif\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif",lights_toon_fragment:"ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",lights_toon_pars_fragment:"varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tif( material.anisotropy == 0.0 ) {\n\t\tanisotropyV = vec2( 1.0, 0.0 );\n\t} else {\n\t\tanisotropyV /= material.anisotropy;\n\t\tmaterial.anisotropy = saturate( material.anisotropy );\n\t}\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometryNormal;\n\t\tvec3 viewDir = geometryViewDir;\n\t\tvec3 position = geometryPosition;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n\tgeometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometryViewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometryPosition, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometryPosition, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\t#if defined( USE_LIGHT_PROBES )\n\t\tirradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n\t#endif\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometryNormal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );\n\t\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",map_particle_pars_fragment:"#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphcolor_vertex:"#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\t\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\t\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\t\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n\t#endif\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t\tuniform sampler2DArray morphTargetsTexture;\n\t\tuniform ivec2 morphTargetsTextureSize;\n\t\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t\t}\n\t#else\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\tuniform float morphTargetInfluences[ 8 ];\n\t\t#else\n\t\t\tuniform float morphTargetInfluences[ 4 ];\n\t\t#endif\n\t#endif\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\t\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\t\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\t\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t\t#endif\n\t#endif\n#endif",normal_fragment_begin:"float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal,\n\t\t#if defined( USE_NORMALMAP )\n\t\t\tvNormalMapUv\n\t\t#elif defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tvClearcoatNormalMapUv\n\t\t#else\n\t\t\tvUv\n\t\t#endif\n\t\t);\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 nonPerturbedNormal = normal;",normal_fragment_maps:"#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",normal_pars_fragment:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_pars_vertex:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_vertex:"#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = nonPerturbedNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",clearcoat_pars_fragment:"#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif",iridescence_pars_fragment:"#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif",opaque_fragment:"#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec2 packDepthToRG( in highp float v ) {\n\treturn packDepthToRGBA( v ).yx;\n}\nfloat unpackRGToDepth( const in highp vec2 v ) {\n\treturn unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n\tmvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",shadowmap_pars_vertex:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tint size = textureSize( boneTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.6605, - 0.1246, - 0.0182 ),\n\tvec3( - 0.5876, 1.1329, - 0.1006 ),\n\tvec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n\tvec3( 0.6274, 0.0691, 0.0164 ),\n\tvec3( 0.3293, 0.9195, 0.0880 ),\n\tvec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n\tvec3 x2 = x * x;\n\tvec3 x4 = x2 * x2;\n\treturn + 15.5 * x4 * x2\n\t\t- 40.14 * x4 * x\n\t\t+ 31.96 * x4\n\t\t- 6.868 * x2 * x\n\t\t+ 0.4298 * x2\n\t\t+ 0.1191 * x\n\t\t- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n\tconst mat3 AgXInsetMatrix = mat3(\n\t\tvec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n\t\tvec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n\t\tvec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n\t);\n\tconst mat3 AgXOutsetMatrix = mat3(\n\t\tvec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n\t\tvec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n\t\tvec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n\t);\n\tconst float AgxMinEv = - 12.47393;\tconst float AgxMaxEv = 4.026069;\n\tcolor = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n\tcolor *= toneMappingExposure;\n\tcolor = AgXInsetMatrix * color;\n\tcolor = max( color, 1e-10 );\tcolor = log2( color );\n\tcolor = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n\tcolor = clamp( color, 0.0, 1.0 );\n\tcolor = agxDefaultContrastApprox( color );\n\tcolor = AgXOutsetMatrix * color;\n\tcolor = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n\tcolor = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n\treturn color;\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",transmission_fragment:"#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",transmission_pars_fragment:"#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\trefractionCoords += 1.0;\n\t\trefractionCoords /= 2.0;\n\t\tvec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\tvec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif",uv_pars_fragment:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_pars_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_BATCHING\n\t\tworldPosition = batchingMatrix * worldPosition;\n\t#endif\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",background_frag:"uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\ttexColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",backgroundCube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",backgroundCube_frag:"#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",cube_frag:"uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",depth_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",meshbasic_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshnormal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",meshnormal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n\t#endif\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshtoon_vert:"#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshtoon_frag:"#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",shadow_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}"},Mr={common:{diffuse:{value:new ci(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ci(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ci(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ci(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Sr={basic:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.fog]),vertexShader:yr.meshbasic_vert,fragmentShader:yr.meshbasic_frag},lambert:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshlambert_vert,fragmentShader:yr.meshlambert_frag},phong:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},specular:{value:new ci(1118481)},shininess:{value:30}}]),vertexShader:yr.meshphong_vert,fragmentShader:yr.meshphong_frag},standard:{uniforms:tr([Mr.common,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.roughnessmap,Mr.metalnessmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag},toon:{uniforms:tr([Mr.common,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.gradientmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshtoon_vert,fragmentShader:yr.meshtoon_frag},matcap:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,{matcap:{value:null}}]),vertexShader:yr.meshmatcap_vert,fragmentShader:yr.meshmatcap_frag},points:{uniforms:tr([Mr.points,Mr.fog]),vertexShader:yr.points_vert,fragmentShader:yr.points_frag},dashed:{uniforms:tr([Mr.common,Mr.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yr.linedashed_vert,fragmentShader:yr.linedashed_frag},depth:{uniforms:tr([Mr.common,Mr.displacementmap]),vertexShader:yr.depth_vert,fragmentShader:yr.depth_frag},normal:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,{opacity:{value:1}}]),vertexShader:yr.meshnormal_vert,fragmentShader:yr.meshnormal_frag},sprite:{uniforms:tr([Mr.sprite,Mr.fog]),vertexShader:yr.sprite_vert,fragmentShader:yr.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yr.background_vert,fragmentShader:yr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:yr.backgroundCube_vert,fragmentShader:yr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yr.cube_vert,fragmentShader:yr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yr.equirect_vert,fragmentShader:yr.equirect_frag},distanceRGBA:{uniforms:tr([Mr.common,Mr.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yr.distanceRGBA_vert,fragmentShader:yr.distanceRGBA_frag},shadow:{uniforms:tr([Mr.lights,Mr.fog,{color:{value:new ci(0)},opacity:{value:1}}]),vertexShader:yr.shadow_vert,fragmentShader:yr.shadow_frag}};Sr.physical={uniforms:tr([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ci(0)},specularColor:{value:new ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag};const br={r:0,b:0,g:0};function Tr(t,e,n,i,r,o,l){const c=new ci(0);let h,u,d=!0===o?0:1,p=null,m=0,f=null;function g(e,n){e.getRGB(br,er(t)),i.buffers.color.setClear(br.r,br.g,br.b,n,l)}return{getClearColor:function(){return c},setClearColor:function(t,e=1){c.set(t),d=e,g(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(t){d=t,g(c,d)},render:function(o,_){let v=!1,x=!0===_.isScene?_.background:null;if(x&&x.isTexture){x=(_.backgroundBlurriness>0?n:e).get(x)}null===x?g(c,d):x&&x.isColor&&(g(x,1),v=!0);const y=t.xr.getEnvironmentBlendMode();"additive"===y?i.buffers.color.setClear(0,0,0,1,l):"alpha-blend"===y&&i.buffers.color.setClear(0,0,0,0,l),(t.autoClear||v)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),x&&(x.isCubeTexture||x.mapping===A)?(void 0===u&&(u=new Ji(new $i(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:Qi(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:a,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&!1===x.isRenderTargetTexture?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,p===x&&m===x.version&&f===t.toneMapping||(u.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),u.layers.enableAll(),o.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(void 0===h&&(h=new Ji(new xr(2,2),new ir({name:"BackgroundMaterial",uniforms:Qi(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:s,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,!0===x.matrixAutoUpdate&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),p===x&&m===x.version&&f===t.toneMapping||(h.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),h.layers.enableAll(),o.unshift(h,h.geometry,h.material,0,0,null))}}}function Er(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||null!==s,o={},l=p(null);let c=l,h=!1;function u(e){return i.isWebGL2?t.bindVertexArray(e):s.bindVertexArrayOES(e)}function d(e){return i.isWebGL2?t.deleteVertexArray(e):s.deleteVertexArrayOES(e)}function p(t){const e=[],n=[],i=[];for(let t=0;t<r;t++)e[t]=0,n[t]=0,i[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:e,enabledAttributes:n,attributeDivisors:i,object:t,attributes:{},index:null}}function m(){const t=c.newAttributes;for(let e=0,n=t.length;e<n;e++)t[e]=0}function f(t){g(t,0)}function g(n,r){const s=c.newAttributes,a=c.enabledAttributes,o=c.attributeDivisors;if(s[n]=1,0===a[n]&&(t.enableVertexAttribArray(n),a[n]=1),o[n]!==r){(i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](n,r),o[n]=r}}function _(){const e=c.newAttributes,n=c.enabledAttributes;for(let i=0,r=n.length;i<r;i++)n[i]!==e[i]&&(t.disableVertexAttribArray(i),n[i]=0)}function v(e,n,i,r,s,a,o){!0===o?t.vertexAttribIPointer(e,n,i,s,a):t.vertexAttribPointer(e,n,i,r,s,a)}function x(){y(),h=!0,c!==l&&(c=l,u(c.object))}function y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(r,l,d,x,y){let M=!1;if(a){const e=function(e,n,r){const a=!0===r.wireframe;let l=o[e.id];void 0===l&&(l={},o[e.id]=l);let c=l[n.id];void 0===c&&(c={},l[n.id]=c);let h=c[a];void 0===h&&(h=p(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),c[a]=h);return h}(x,d,l);c!==e&&(c=e,u(c.object)),M=function(t,e,n,i){const r=c.attributes,s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){const n=r[e];let i=s[e];if(void 0===i&&("instanceMatrix"===e&&t.instanceMatrix&&(i=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(i=t.instanceColor)),void 0===n)return!0;if(n.attribute!==i)return!0;if(i&&n.data!==i.data)return!0;a++}}return c.attributesNum!==a||c.index!==i}(r,x,d,y),M&&function(t,e,n,i){const r={},s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){let n=s[e];void 0===n&&("instanceMatrix"===e&&t.instanceMatrix&&(n=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(n=t.instanceColor));const i={};i.attribute=n,n&&n.data&&(i.data=n.data),r[e]=i,a++}}c.attributes=r,c.attributesNum=a,c.index=i}(r,x,d,y)}else{const t=!0===l.wireframe;c.geometry===x.id&&c.program===d.id&&c.wireframe===t||(c.geometry=x.id,c.program=d.id,c.wireframe=t,M=!0)}null!==y&&n.update(y,t.ELEMENT_ARRAY_BUFFER),(M||h)&&(h=!1,function(r,s,a,o){if(!1===i.isWebGL2&&(r.isInstancedMesh||o.isInstancedBufferGeometry)&&null===e.get("ANGLE_instanced_arrays"))return;m();const l=o.attributes,c=a.getAttributes(),h=s.defaultAttributeValues;for(const e in c){const s=c[e];if(s.location>=0){let a=l[e];if(void 0===a&&("instanceMatrix"===e&&r.instanceMatrix&&(a=r.instanceMatrix),"instanceColor"===e&&r.instanceColor&&(a=r.instanceColor)),void 0!==a){const e=a.normalized,l=a.itemSize,c=n.get(a);if(void 0===c)continue;const h=c.buffer,u=c.type,d=c.bytesPerElement,p=!0===i.isWebGL2&&(u===t.INT||u===t.UNSIGNED_INT||a.gpuType===z);if(a.isInterleavedBufferAttribute){const n=a.data,i=n.stride,c=a.offset;if(n.isInstancedInterleavedBuffer){for(let t=0;t<s.locationSize;t++)g(s.location+t,n.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,i*d,(c+l/s.locationSize*t)*d,p)}else{if(a.isInstancedBufferAttribute){for(let t=0;t<s.locationSize;t++)g(s.location+t,a.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=a.meshPerAttribute*a.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,l*d,l/s.locationSize*t*d,p)}}else if(void 0!==h){const n=h[e];if(void 0!==n)switch(n.length){case 2:t.vertexAttrib2fv(s.location,n);break;case 3:t.vertexAttrib3fv(s.location,n);break;case 4:t.vertexAttrib4fv(s.location,n);break;default:t.vertexAttrib1fv(s.location,n)}}}}_()}(r,l,d,x),null!==y&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(y).buffer))},reset:x,resetDefaultState:y,dispose:function(){x();for(const t in o){const e=o[t];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t]}},releaseStatesOfGeometry:function(t){if(void 0===o[t.id])return;const e=o[t.id];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t.id]},releaseStatesOfProgram:function(t){for(const e in o){const n=o[e];if(void 0===n[t.id])continue;const i=n[t.id];for(const t in i)d(i[t].object),delete i[t];delete n[t.id]}},initAttributes:m,enableAttribute:f,disableUnusedAttributes:_}}function wr(t,e,n,i){const r=i.isWebGL2;let s;this.setMode=function(t){s=t},this.render=function(e,i){t.drawArrays(s,e,i),n.update(i,s,1)},this.renderInstances=function(i,a,o){if(0===o)return;let l,c;if(r)l=t,c="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",null===l)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[c](s,i,a,o),n.update(a,s,o)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const a=e.get("WEBGL_multi_draw");if(null===a)for(let e=0;e<r;e++)this.render(t[e],i[e]);else{a.multiDrawArraysWEBGL(s,t,0,i,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Ar(t,e,n){let i;function r(e){if("highp"===e){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const s="undefined"!=typeof WebGL2RenderingContext&&"WebGL2RenderingContext"===t.constructor.name;let a=void 0!==n.precision?n.precision:"highp";const o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);const l=s||e.has("WEBGL_draw_buffers"),c=!0===n.logarithmicDepthBuffer,h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(void 0!==i)return i;if(!0===e.has("EXT_texture_filter_anisotropic")){const n=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:f,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:v&&x,maxSamples:s?t.getParameter(t.MAX_SAMPLES):0}}function Rr(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new pr,o=new fe,l={value:null,needsUpdate:!1};function c(t,n,i,r){const s=null!==t?t.length:0;let c=null;if(0!==s){if(c=l.value,!0!==r||null===c){const e=i+4*s,r=n.matrixWorldInverse;o.getNormalMatrix(r),(null===c||c.length<e)&&(c=new Float32Array(e));for(let e=0,n=i;e!==s;++e,n+=4)a.copy(t[e]).applyMatrix4(r,o),a.normal.toArray(c,n),c[n+3]=a.constant}l.value=c,l.needsUpdate=!0}return e.numPlanes=s,e.numIntersection=0,c}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,e){const n=0!==t.length||e||0!==i||r;return r=e,i=t.length,n},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(t,e){n=c(t,e,0)},this.setState=function(a,o,h){const u=a.clippingPlanes,d=a.clipIntersection,p=a.clipShadows,m=t.get(a);if(!r||null===u||0===u.length||s&&!p)s?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0);e.numPlanes=i,e.numIntersection=0}();else{const t=s?0:i,e=4*t;let r=m.clippingState||null;l.value=r,r=c(u,o,e,h);for(let t=0;t!==e;++t)r[t]=n[t];m.clippingState=r,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=t}}}function Cr(t){let e=new WeakMap;function n(t,e){return e===E?t.mapping=b:e===w&&(t.mapping=T),t}function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping;if(s===E||s===w){if(e.has(r)){return n(e.get(r).texture,r.mapping)}{const s=r.image;if(s&&s.height>0){const a=new cr(s.height/2);return a.fromEquirectangularTexture(t,r),e.set(r,a),r.addEventListener("dispose",i),n(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}class Lr extends rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,s){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,s=n+t,a=i+e,o=i-e;if(null!==this.view&&this.view.enabled){const t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=t*this.view.offsetX,s=r+t*this.view.width,a-=e*this.view.offsetY,o=a-e*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}const Pr=[.125,.215,.35,.446,.526,.582],Ir=20,Ur=new Lr,Dr=new ci;let Nr=null,Or=0,Fr=0;const Br=(1+Math.sqrt(5))/2,zr=1/Br,Gr=[new We(1,1,1),new We(-1,1,1),new We(1,1,-1),new We(-1,1,-1),new We(0,Br,zr),new We(0,Br,-zr),new We(zr,0,Br),new We(-zr,0,Br),new We(Br,zr,0),new We(-Br,zr,0)];class Hr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){null===this._cubemapMaterial&&(this._cubemapMaterial=Xr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){null===this._equirectMaterial&&(this._equirectMaterial=Wr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),null!==this._cubemapMaterial&&this._cubemapMaterial.dispose(),null!==this._equirectMaterial&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){null!==this._blurMaterial&&this._blurMaterial.dispose(),null!==this._pingPongRenderTarget&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Or,Fr),t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===b||t.mapping===T?this._setSize(0===t.image.length?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:D,minFilter:D,generateMipmaps:!1,type:V,format:j,colorSpace:Ht,depthBuffer:!1},i=Vr(t,e,n);if(null===this._pingPongRenderTarget||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){null!==this._pingPongRenderTarget&&this._dispose(),this._pingPongRenderTarget=Vr(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(t){const e=[],n=[],i=[];let r=t;const s=t-4+1+Pr.length;for(let a=0;a<s;a++){const s=Math.pow(2,r);n.push(s);let o=1/s;a>t-4?o=Pr[a-t+4-1]:0===a&&(o=0),i.push(o);const l=1/(s-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,p=6,m=3,f=2,g=1,_=new Float32Array(m*p*d),v=new Float32Array(f*p*d),x=new Float32Array(g*p*d);for(let t=0;t<d;t++){const e=t%3*2/3-1,n=t>2?0:-1,i=[e,n,0,e+2/3,n,0,e+2/3,n+1,0,e,n,0,e+2/3,n+1,0,e,n+1,0];_.set(i,m*p*t),v.set(u,f*p*t);const r=[t,t,t,t,t,t];x.set(r,g*p*t)}const y=new Ii;y.setAttribute("position",new Mi(_,m)),y.setAttribute("uv",new Mi(v,f)),y.setAttribute("faceIndex",new Mi(x,g)),e.push(y),r>4&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}(i)),this._blurMaterial=function(t,e,n){const i=new Float32Array(Ir),r=new We(0,1,0),s=new ir({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1});return s}(i,t,e)}return i}_compileMaterial(t){const e=new Ji(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,i){const r=new sr(90,1,e,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Dr),l.toneMapping=p,l.autoClear=!1;const u=new pi({name:"PMREM.Background",side:a,depthWrite:!1,depthTest:!1}),d=new Ji(new $i,u);let m=!1;const f=t.background;f?f.isColor&&(u.color.copy(f),t.background=null,m=!0):(u.color.copy(Dr),m=!0);for(let e=0;e<6;e++){const n=e%3;0===n?(r.up.set(0,s[e],0),r.lookAt(o[e],0,0)):1===n?(r.up.set(0,0,s[e]),r.lookAt(0,o[e],0)):(r.up.set(0,s[e],0),r.lookAt(0,0,o[e]));const a=this._cubeSize;kr(i,n*a,e>2?a:0,a,a),l.setRenderTarget(i),m&&l.render(d,r),l.render(t,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===b||t.mapping===T;i?(null===this._cubemapMaterial&&(this._cubemapMaterial=Xr()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===t.isRenderTargetTexture?-1:1):null===this._equirectMaterial&&(this._equirectMaterial=Wr());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ji(this._lodPlanes[0],r);r.uniforms.envMap.value=t;const a=this._cubeSize;kr(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(s,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let e=1;e<this._lodPlanes.length;e++){const n=Math.sqrt(this._sigmas[e]*this._sigmas[e]-this._sigmas[e-1]*this._sigmas[e-1]),i=Gr[(e-1)%Gr.length];this._blur(t,e-1,e,n,i)}e.autoClear=n}_blur(t,e,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,i,"latitudinal",r),this._halfBlur(s,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,s,a){const o=this._renderer,l=this._blurMaterial;"latitudinal"!==s&&"longitudinal"!==s&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new Ji(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,p=r/d,m=isFinite(r)?1+Math.floor(3*p):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);const f=[];let g=0;for(let t=0;t<Ir;++t){const e=t/p,n=Math.exp(-e*e/2);f.push(n),0===t?g+=n:t<m&&(g+=2*n)}for(let t=0;t<f.length;t++)f[t]=f[t]/g;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value="latitudinal"===s,a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=d,h.mipInt.value=_-n;const v=this._sizeLods[i];kr(e,3*v*(i>_-4?i-_+4:0),4*(this._cubeSize-v),3*v,2*v),o.setRenderTarget(e),o.render(c,Ur)}}function Vr(t,e,n){const i=new Ge(t,e,n);return i.texture.mapping=A,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Wr(){return new ir({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function Xr(){return new ir({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function jr(){return"\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t"}function qr(t){let e=new WeakMap,n=null;function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping,a=s===E||s===w,o=s===b||s===T;if(a||o){if(r.isRenderTargetTexture&&!0===r.needsPMREMUpdate){r.needsPMREMUpdate=!1;let i=e.get(r);return null===n&&(n=new Hr(t)),i=a?n.fromEquirectangular(r,i):n.fromCubemap(r,i),e.set(r,i),i.texture}if(e.has(r))return e.get(r).texture;{const s=r.image;if(a&&s&&s.height>0||o&&s&&function(t){let e=0;const n=6;for(let i=0;i<n;i++)void 0!==t[i]&&e++;return e===n}(s)){null===n&&(n=new Hr(t));const s=a?n.fromEquirectangular(r):n.fromCubemap(r);return e.set(r,s),r.addEventListener("dispose",i),s.texture}return null}}}return r},dispose:function(){e=new WeakMap,null!==n&&(n.dispose(),n=null)}}}function Yr(t){const e={};function n(n){if(void 0!==e[n])return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(t){return null!==n(t)},init:function(t){t.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(t){const e=n(t);return null===e&&console.warn("THREE.WebGLRenderer: "+t+" extension not supported."),e}}}function Zr(t,e,n,i){const r={},s=new WeakMap;function a(t){const o=t.target;null!==o.index&&e.remove(o.index);for(const t in o.attributes)e.remove(o.attributes[t]);for(const t in o.morphAttributes){const n=o.morphAttributes[t];for(let t=0,i=n.length;t<i;t++)e.remove(n[t])}o.removeEventListener("dispose",a),delete r[o.id];const l=s.get(o);l&&(e.remove(l),s.delete(o)),i.releaseStatesOfGeometry(o),!0===o.isInstancedBufferGeometry&&delete o._maxInstanceCount,n.memory.geometries--}function o(t){const n=[],i=t.index,r=t.attributes.position;let a=0;if(null!==i){const t=i.array;a=i.version;for(let e=0,i=t.length;e<i;e+=3){const i=t[e+0],r=t[e+1],s=t[e+2];n.push(i,r,r,s,s,i)}}else{if(void 0===r)return;{const t=r.array;a=r.version;for(let e=0,i=t.length/3-1;e<i;e+=3){const t=e+0,i=e+1,r=e+2;n.push(t,i,i,r,r,t)}}}const o=new(_e(n)?bi:Si)(n,1);o.version=a;const l=s.get(t);l&&e.remove(l),s.set(t,o)}return{get:function(t,e){return!0===r[e.id]||(e.addEventListener("dispose",a),r[e.id]=!0,n.memory.geometries++),e},update:function(n){const i=n.attributes;for(const n in i)e.update(i[n],t.ARRAY_BUFFER);const r=n.morphAttributes;for(const n in r){const i=r[n];for(let n=0,r=i.length;n<r;n++)e.update(i[n],t.ARRAY_BUFFER)}},getWireframeAttribute:function(t){const e=s.get(t);if(e){const n=t.index;null!==n&&e.version<n.version&&o(t)}else o(t);return s.get(t)}}}function Jr(t,e,n,i){const r=i.isWebGL2;let s,a,o;this.setMode=function(t){s=t},this.setIndex=function(t){a=t.type,o=t.bytesPerElement},this.render=function(e,i){t.drawElements(s,i,a,e*o),n.update(i,s,1)},this.renderInstances=function(i,l,c){if(0===c)return;let h,u;if(r)h=t,u="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",null===h)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](s,l,a,i*o,c),n.update(l,s,c)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const l=e.get("WEBGL_multi_draw");if(null===l)for(let e=0;e<r;e++)this.render(t[e]/o,i[e]);else{l.multiDrawElementsWEBGL(s,i,0,a,t,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Kr(t){const e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function $r(t,e){return t[0]-e[0]}function Qr(t,e){return Math.abs(e[1])-Math.abs(t[1])}function ts(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,a=new Be,o=[];for(let t=0;t<8;t++)o[t]=[t,0];return{update:function(l,c,h){const u=l.morphTargetInfluences;if(!0===e.isWebGL2){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=void 0!==d?d.length:0;let m=s.get(c);if(void 0===m||m.count!==p){void 0!==m&&m.texture.dispose();const _=void 0!==c.morphAttributes.position,v=void 0!==c.morphAttributes.normal,x=void 0!==c.morphAttributes.color,y=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],S=c.morphAttributes.color||[];let b=0;!0===_&&(b=1),!0===v&&(b=2),!0===x&&(b=3);let T=c.attributes.position.count*b,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*E*4*p),A=new He(w,T,E,p);A.type=H,A.needsUpdate=!0;const R=4*b;for(let L=0;L<p;L++){const P=y[L],I=M[L],U=S[L],D=T*E*4*L;for(let N=0;N<P.count;N++){const O=N*R;!0===_&&(a.fromBufferAttribute(P,N),w[D+O+0]=a.x,w[D+O+1]=a.y,w[D+O+2]=a.z,w[D+O+3]=0),!0===v&&(a.fromBufferAttribute(I,N),w[D+O+4]=a.x,w[D+O+5]=a.y,w[D+O+6]=a.z,w[D+O+7]=0),!0===x&&(a.fromBufferAttribute(U,N),w[D+O+8]=a.x,w[D+O+9]=a.y,w[D+O+10]=a.z,w[D+O+11]=4===U.itemSize?a.w:1)}}function C(){A.dispose(),s.delete(c),c.removeEventListener("dispose",C)}m={count:p,texture:A,size:new me(T,E)},s.set(c,m),c.addEventListener("dispose",C)}let f=0;for(let F=0;F<u.length;F++)f+=u[F];const g=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(t,"morphTargetBaseInfluence",g),h.getUniforms().setValue(t,"morphTargetInfluences",u),h.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const B=void 0===u?0:u.length;let z=i[c.id];if(void 0===z||z.length!==B){z=[];for(let X=0;X<B;X++)z[X]=[X,0];i[c.id]=z}for(let j=0;j<B;j++){const q=z[j];q[0]=j,q[1]=u[j]}z.sort(Qr);for(let Y=0;Y<8;Y++)Y<B&&z[Y][1]?(o[Y][0]=z[Y][0],o[Y][1]=z[Y][1]):(o[Y][0]=Number.MAX_SAFE_INTEGER,o[Y][1]=0);o.sort($r);const G=c.morphAttributes.position,V=c.morphAttributes.normal;let k=0;for(let Z=0;Z<8;Z++){const J=o[Z],K=J[0],$=J[1];K!==Number.MAX_SAFE_INTEGER&&$?(G&&c.getAttribute("morphTarget"+Z)!==G[K]&&c.setAttribute("morphTarget"+Z,G[K]),V&&c.getAttribute("morphNormal"+Z)!==V[K]&&c.setAttribute("morphNormal"+Z,V[K]),r[Z]=$,k+=$):(G&&!0===c.hasAttribute("morphTarget"+Z)&&c.deleteAttribute("morphTarget"+Z),V&&!0===c.hasAttribute("morphNormal"+Z)&&c.deleteAttribute("morphNormal"+Z),r[Z]=0)}const W=c.morphTargetsRelative?1:1-k;h.getUniforms().setValue(t,"morphTargetBaseInfluence",W),h.getUniforms().setValue(t,"morphTargetInfluences",r)}}}}function es(t,e,n,i){let r=new WeakMap;function s(t){const e=t.target;e.removeEventListener("dispose",s),n.remove(e.instanceMatrix),null!==e.instanceColor&&n.remove(e.instanceColor)}return{update:function(a){const o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(!1===a.hasEventListener("dispose",s)&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),null!==a.instanceColor&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){const t=a.skeleton;r.get(t)!==o&&(t.update(),r.set(t,o))}return c},dispose:function(){r=new WeakMap}}}class ns extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){if((c=void 0!==c?c:q)!==q&&c!==Y)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&c===q&&(n=G),void 0===n&&c===Y&&(n=X),super(null,i,r,s,a,o,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=void 0!==a?a:P,this.minFilter=void 0!==o?o:P,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return null!==this.compareFunction&&(e.compareFunction=this.compareFunction),e}}const is=new Fe,rs=new ns(1,1);rs.compareFunction=515;const ss=new He,as=new Ve,os=new lr,ls=[],cs=[],hs=new Float32Array(16),us=new Float32Array(9),ds=new Float32Array(4);function ps(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=ls[r];if(void 0===s&&(s=new Float32Array(r),ls[r]=s),0!==e){i.toArray(s,0);for(let i=1,r=0;i!==e;++i)r+=n,t[i].toArray(s,r)}return s}function ms(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fs(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function gs(t,e){let n=cs[e];void 0===n&&(n=new Int32Array(e),cs[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function _s(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function vs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2fv(this.addr,e),fs(n,e)}}function xs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ms(n,e))return;t.uniform3fv(this.addr,e),fs(n,e)}}function ys(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4fv(this.addr,e),fs(n,e)}}function Ms(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;ds.set(i),t.uniformMatrix2fv(this.addr,!1,ds),fs(n,i)}}function Ss(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;us.set(i),t.uniformMatrix3fv(this.addr,!1,us),fs(n,i)}}function bs(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;hs.set(i),t.uniformMatrix4fv(this.addr,!1,hs),fs(n,i)}}function Ts(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Es(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2iv(this.addr,e),fs(n,e)}}function ws(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3iv(this.addr,e),fs(n,e)}}function As(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4iv(this.addr,e),fs(n,e)}}function Rs(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Cs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2uiv(this.addr,e),fs(n,e)}}function Ls(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3uiv(this.addr,e),fs(n,e)}}function Ps(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4uiv(this.addr,e),fs(n,e)}}function Is(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?rs:is;n.setTexture2D(e||s,r)}function Us(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||as,r)}function Ds(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||os,r)}function Ns(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ss,r)}function Os(t,e){t.uniform1fv(this.addr,e)}function Fs(t,e){const n=ps(e,this.size,2);t.uniform2fv(this.addr,n)}function Bs(t,e){const n=ps(e,this.size,3);t.uniform3fv(this.addr,n)}function zs(t,e){const n=ps(e,this.size,4);t.uniform4fv(this.addr,n)}function Gs(t,e){const n=ps(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Hs(t,e){const n=ps(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Vs(t,e){const n=ps(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ks(t,e){t.uniform1iv(this.addr,e)}function Ws(t,e){t.uniform2iv(this.addr,e)}function Xs(t,e){t.uniform3iv(this.addr,e)}function js(t,e){t.uniform4iv(this.addr,e)}function qs(t,e){t.uniform1uiv(this.addr,e)}function Ys(t,e){t.uniform2uiv(this.addr,e)}function Zs(t,e){t.uniform3uiv(this.addr,e)}function Js(t,e){t.uniform4uiv(this.addr,e)}function Ks(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2D(e[t]||is,s[t])}function $s(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture3D(e[t]||as,s[t])}function Qs(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTextureCube(e[t]||os,s[t])}function ta(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2DArray(e[t]||ss,s[t])}class ea{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(t){switch(t){case 5126:return _s;case 35664:return vs;case 35665:return xs;case 35666:return ys;case 35674:return Ms;case 35675:return Ss;case 35676:return bs;case 5124:case 35670:return Ts;case 35667:case 35671:return Es;case 35668:case 35672:return ws;case 35669:case 35673:return As;case 5125:return Rs;case 36294:return Cs;case 36295:return Ls;case 36296:return Ps;case 35678:case 36198:case 36298:case 36306:case 35682:return Is;case 35679:case 36299:case 36307:return Us;case 35680:case 36300:case 36308:case 36293:return Ds;case 36289:case 36303:case 36311:case 36292:return Ns}}(e.type)}}class na{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(t){switch(t){case 5126:return Os;case 35664:return Fs;case 35665:return Bs;case 35666:return zs;case 35674:return Gs;case 35675:return Hs;case 35676:return Vs;case 5124:case 35670:return ks;case 35667:case 35671:return Ws;case 35668:case 35672:return Xs;case 35669:case 35673:return js;case 5125:return qs;case 36294:return Ys;case 36295:return Zs;case 36296:return Js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ks;case 35679:case 36299:case 36307:return $s;case 35680:case 36300:case 36308:case 36293:return Qs;case 36289:case 36303:case 36311:case 36292:return ta}}(e.type)}}class ia{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const s=i[r];s.setValue(t,e[s.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function sa(t,e){t.seq.push(e),t.map[e.id]=e}function aa(t,e,n){const i=t.name,r=i.length;for(ra.lastIndex=0;;){const s=ra.exec(i),a=ra.lastIndex;let o=s[1];const l="]"===s[2],c=s[3];if(l&&(o|=0),void 0===c||"["===c&&a+2===r){sa(n,void 0===c?new ea(o,t,e):new na(o,t,e));break}{let t=n.map[o];void 0===t&&(t=new ia(o),sa(n,t)),n=t}}}class oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const n=t.getActiveUniform(e,i);aa(n,t.getUniformLocation(e,n.name),this)}}setValue(t,e,n,i){const r=this.map[e];void 0!==r&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];void 0!==i&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,s=e.length;r!==s;++r){const s=e[r],a=n[s.id];!1!==a.needsUpdate&&s.setValue(t,a.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function la(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const ca=37297;let ha=0;function ua(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&""===r)return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const i=parseInt(s[1]);return n.toUpperCase()+"\n\n"+r+"\n\n"+function(t,e){const n=t.split("\n"),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let t=r;t<s;t++){const r=t+1;i.push(`${r===e?">":" "} ${r}: ${n[t]}`)}return i.join("\n")}(t.getShaderSource(e),i)}return r}function da(t,e){const n=function(t){const e=Re.getPrimaries(Re.workingColorSpace),n=Re.getPrimaries(t);let i;switch(e===n?i="":e===qt&&n===jt?i="LinearDisplayP3ToLinearSRGB":e===jt&&n===qt&&(i="LinearSRGBToLinearDisplayP3"),t){case Ht:case kt:return[i,"LinearTransferOETF"];case Gt:case Vt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function pa(t,e){let n;switch(e){case m:n="Linear";break;case f:n="Reinhard";break;case g:n="OptimizedCineon";break;case _:n="ACESFilmic";break;case x:n="AgX";break;case v:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function ma(t){return""!==t}function fa(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ga(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _a=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(t){return t.replace(_a,ya)}const xa=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ya(t,e){let n=yr[e];if(void 0===n){const t=xa.get(e);if(void 0===t)throw new Error("Can not resolve #include <"+e+">");n=yr[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t)}return va(n)}const Ma=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sa(t){return t.replace(Ma,ba)}function ba(t,e,n,i){let r="";for(let t=parseInt(e);t<parseInt(n);t++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return r}function Ta(t){let e="precision "+t.precision+" float;\nprecision "+t.precision+" int;";return"highp"===t.precision?e+="\n#define HIGH_PRECISION":"mediump"===t.precision?e+="\n#define MEDIUM_PRECISION":"lowp"===t.precision&&(e+="\n#define LOW_PRECISION"),e}function Ea(t,e,s,a){const o=t.getContext(),l=s.defines;let c=s.vertexShader,m=s.fragmentShader;const f=function(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===n?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===i?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===r&&(e="SHADOWMAP_TYPE_VSM"),e}(s),g=function(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case b:case T:e="ENVMAP_TYPE_CUBE";break;case A:e="ENVMAP_TYPE_CUBE_UV"}return e}(s),_=function(t){let e="ENVMAP_MODE_REFLECTION";t.envMap&&t.envMapMode===T&&(e="ENVMAP_MODE_REFRACTION");return e}(s),v=function(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case h:e="ENVMAP_BLENDING_MULTIPLY";break;case u:e="ENVMAP_BLENDING_MIX";break;case d:e="ENVMAP_BLENDING_ADD"}return e}(s),x=function(t){const e=t.envMapCubeUVHeight;if(null===e)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}(s),y=s.isWebGL2?"":function(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||"physical"===t.shaderID?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ma).join("\n")}(s),M=function(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ma).join("\n")}(s),S=function(t){const e=[];for(const n in t){const i=t[n];!1!==i&&e.push("#define "+n+" "+i)}return e.join("\n")}(l),E=o.createProgram();let w,R,C=s.glslVersion?"#version "+s.glslVersion+"\n":"";s.isRawShaderMaterial?(w=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),w.length>0&&(w+="\n"),R=[y,"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),R.length>0&&(R+="\n")):(w=[Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+_:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&!1===s.flatShading?"#define USE_MORPHNORMALS":"",s.morphColors&&s.isWebGL2?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(ma).join("\n"),R=[y,Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+g:"",s.envMap?"#define "+_:"",s.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==p?"#define TONE_MAPPING":"",s.toneMapping!==p?yr.tonemapping_pars_fragment:"",s.toneMapping!==p?pa("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",yr.colorspace_pars_fragment,da("linearToOutputTexel",s.outputColorSpace),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"","\n"].filter(ma).join("\n")),c=va(c),c=fa(c,s),c=ga(c,s),m=va(m),m=fa(m,s),m=ga(m,s),c=Sa(c),m=Sa(m),s.isWebGL2&&!0!==s.isRawShaderMaterial&&(C="#version 300 es\n",w=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+w,R=["precision mediump sampler2DArray;","#define varying in",s.glslVersion===Jt?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion===Jt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+R);const L=C+w+c,P=C+R+m,I=la(o,o.VERTEX_SHADER,L),U=la(o,o.FRAGMENT_SHADER,P);function D(e){if(t.debug.checkShaderErrors){const n=o.getProgramInfoLog(E).trim(),i=o.getShaderInfoLog(I).trim(),r=o.getShaderInfoLog(U).trim();let s=!0,a=!0;if(!1===o.getProgramParameter(E,o.LINK_STATUS))if(s=!1,"function"==typeof t.debug.onShaderError)t.debug.onShaderError(o,E,I,U);else{const t=ua(o,I,"vertex"),e=ua(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+"\n\nProgram Info Log: "+n+"\n"+t+"\n"+e)}else""!==n?console.warn("THREE.WebGLProgram: Program Info Log:",n):""!==i&&""!==r||(a=!1);a&&(e.diagnostics={runnable:s,programLog:n,vertexShader:{log:i,prefix:w},fragmentShader:{log:r,prefix:R}})}o.deleteShader(I),o.deleteShader(U),N=new oa(o,E),O=function(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const i=t.getActiveAttrib(e,r),s=i.name;let a=1;i.type===t.FLOAT_MAT2&&(a=2),i.type===t.FLOAT_MAT3&&(a=3),i.type===t.FLOAT_MAT4&&(a=4),n[s]={type:i.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}(o,E)}let N,O;o.attachShader(E,I),o.attachShader(E,U),void 0!==s.index0AttributeName?o.bindAttribLocation(E,0,s.index0AttributeName):!0===s.morphTargets&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E),this.getUniforms=function(){return void 0===N&&D(this),N},this.getAttributes=function(){return void 0===O&&D(this),O};let F=!1===s.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===F&&(F=o.getProgramParameter(E,ca)),F},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=ha++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=U,this}let wa=0;class Aa{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return!1===s.has(i)&&(s.add(i),i.usedTimes++),!1===s.has(r)&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const t of e)t.usedTimes--,0===t.usedTimes&&this.shaderCache.delete(t.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return void 0===n&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return void 0===n&&(n=new Ra(t),e.set(t,n)),n}}class Ra{constructor(t){this.id=wa++,this.code=t,this.usedTimes=0}}function Ca(t,e,n,i,r,s,o){const l=new In,c=new Aa,h=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(t){return 0===t?"uv":`uv${t}`}return{getParameters:function(s,l,h,v,x){const y=v.fog,M=x.geometry,S=s.isMeshStandardMaterial?v.environment:null,b=(s.isMeshStandardMaterial?n:e).get(s.envMap||S),T=b&&b.mapping===A?b.image.height:null,E=g[s.type];null!==s.precision&&(f=r.getMaxPrecision(s.precision),f!==s.precision&&console.warn("THREE.WebGLProgram.getParameters:",s.precision,"not supported, using",f,"instead."));const w=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,R=void 0!==w?w.length:0;let C,L,P,I,U=0;if(void 0!==M.morphAttributes.position&&(U=1),void 0!==M.morphAttributes.normal&&(U=2),void 0!==M.morphAttributes.color&&(U=3),E){const t=Sr[E];C=t.vertexShader,L=t.fragmentShader}else C=s.vertexShader,L=s.fragmentShader,c.update(s),P=c.getVertexShaderID(s),I=c.getFragmentShaderID(s);const D=t.getRenderTarget(),N=!0===x.isInstancedMesh,O=!0===x.isBatchedMesh,F=!!s.map,B=!!s.matcap,z=!!b,G=!!s.aoMap,H=!!s.lightMap,V=!!s.bumpMap,k=!!s.normalMap,W=!!s.displacementMap,X=!!s.emissiveMap,j=!!s.metalnessMap,q=!!s.roughnessMap,Y=s.anisotropy>0,Z=s.clearcoat>0,J=s.iridescence>0,K=s.sheen>0,$=s.transmission>0,Q=Y&&!!s.anisotropyMap,tt=Z&&!!s.clearcoatMap,et=Z&&!!s.clearcoatNormalMap,nt=Z&&!!s.clearcoatRoughnessMap,it=J&&!!s.iridescenceMap,rt=J&&!!s.iridescenceThicknessMap,st=K&&!!s.sheenColorMap,at=K&&!!s.sheenRoughnessMap,ot=!!s.specularMap,lt=!!s.specularColorMap,ct=!!s.specularIntensityMap,ht=$&&!!s.transmissionMap,ut=$&&!!s.thicknessMap,dt=!!s.gradientMap,pt=!!s.alphaMap,mt=s.alphaTest>0,ft=!!s.alphaHash,gt=!!s.extensions,_t=!!M.attributes.uv1,vt=!!M.attributes.uv2,xt=!!M.attributes.uv3;let yt=p;return s.toneMapped&&(null!==D&&!0!==D.isXRRenderTarget||(yt=t.toneMapping)),{isWebGL2:u,shaderID:E,shaderType:s.type,shaderName:s.name,vertexShader:C,fragmentShader:L,defines:s.defines,customVertexShaderID:P,customFragmentShaderID:I,isRawShaderMaterial:!0===s.isRawShaderMaterial,glslVersion:s.glslVersion,precision:f,batching:O,instancing:N,instancingColor:N&&null!==x.instanceColor,supportsVertexTextures:m,outputColorSpace:null===D?t.outputColorSpace:!0===D.isXRRenderTarget?D.texture.colorSpace:Ht,map:F,matcap:B,envMap:z,envMapMode:z&&b.mapping,envMapCubeUVHeight:T,aoMap:G,lightMap:H,bumpMap:V,normalMap:k,displacementMap:m&&W,emissiveMap:X,normalMapObjectSpace:k&&1===s.normalMapType,normalMapTangentSpace:k&&0===s.normalMapType,metalnessMap:j,roughnessMap:q,anisotropy:Y,anisotropyMap:Q,clearcoat:Z,clearcoatMap:tt,clearcoatNormalMap:et,clearcoatRoughnessMap:nt,iridescence:J,iridescenceMap:it,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:st,sheenRoughnessMap:at,specularMap:ot,specularColorMap:lt,specularIntensityMap:ct,transmission:$,transmissionMap:ht,thicknessMap:ut,gradientMap:dt,opaque:!1===s.transparent&&1===s.blending,alphaMap:pt,alphaTest:mt,alphaHash:ft,combine:s.combine,mapUv:F&&_(s.map.channel),aoMapUv:G&&_(s.aoMap.channel),lightMapUv:H&&_(s.lightMap.channel),bumpMapUv:V&&_(s.bumpMap.channel),normalMapUv:k&&_(s.normalMap.channel),displacementMapUv:W&&_(s.displacementMap.channel),emissiveMapUv:X&&_(s.emissiveMap.channel),metalnessMapUv:j&&_(s.metalnessMap.channel),roughnessMapUv:q&&_(s.roughnessMap.channel),anisotropyMapUv:Q&&_(s.anisotropyMap.channel),clearcoatMapUv:tt&&_(s.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(s.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(s.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(s.iridescenceThicknessMap.channel),sheenColorMapUv:st&&_(s.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(s.sheenRoughnessMap.channel),specularMapUv:ot&&_(s.specularMap.channel),specularColorMapUv:lt&&_(s.specularColorMap.channel),specularIntensityMapUv:ct&&_(s.specularIntensityMap.channel),transmissionMapUv:ht&&_(s.transmissionMap.channel),thicknessMapUv:ut&&_(s.thicknessMap.channel),alphaMapUv:pt&&_(s.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(k||Y),vertexColors:s.vertexColors,vertexAlphas:!0===s.vertexColors&&!!M.attributes.color&&4===M.attributes.color.itemSize,vertexUv1s:_t,vertexUv2s:vt,vertexUv3s:xt,pointsUvs:!0===x.isPoints&&!!M.attributes.uv&&(F||pt),fog:!!y,useFog:!0===s.fog,fogExp2:y&&y.isFogExp2,flatShading:!0===s.flatShading,sizeAttenuation:!0===s.sizeAttenuation,logarithmicDepthBuffer:d,skinning:!0===x.isSkinnedMesh,morphTargets:void 0!==M.morphAttributes.position,morphNormals:void 0!==M.morphAttributes.normal,morphColors:void 0!==M.morphAttributes.color,morphTargetsCount:R,morphTextureStride:U,numDirLights:l.directional.length,numPointLights:l.point.length,numSpotLights:l.spot.length,numSpotLightMaps:l.spotLightMap.length,numRectAreaLights:l.rectArea.length,numHemiLights:l.hemi.length,numDirLightShadows:l.directionalShadowMap.length,numPointLightShadows:l.pointShadowMap.length,numSpotLightShadows:l.spotShadowMap.length,numSpotLightShadowsWithMaps:l.numSpotLightShadowsWithMaps,numLightProbes:l.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:s.dithering,shadowMapEnabled:t.shadowMap.enabled&&h.length>0,shadowMapType:t.shadowMap.type,toneMapping:yt,useLegacyLights:t._useLegacyLights,decodeVideoTexture:F&&!0===s.map.isVideoTexture&&Re.getTransfer(s.map.colorSpace)===Xt,premultipliedAlpha:s.premultipliedAlpha,doubleSided:2===s.side,flipSided:s.side===a,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionDerivatives:gt&&!0===s.extensions.derivatives,extensionFragDepth:gt&&!0===s.extensions.fragDepth,extensionDrawBuffers:gt&&!0===s.extensions.drawBuffers,extensionShaderTextureLOD:gt&&!0===s.extensions.shaderTextureLOD,extensionClipCullDistance:gt&&s.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()}},getProgramCacheKey:function(e){const n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),void 0!==e.defines)for(const t in e.defines)n.push(t),n.push(e.defines[t]);return!1===e.isRawShaderMaterial&&(!function(t,e){t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapCubeUVHeight),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.morphAttributeCount),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbes),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking)}(n,e),function(t,e){l.disableAll(),e.isWebGL2&&l.enable(0);e.supportsVertexTextures&&l.enable(1);e.instancing&&l.enable(2);e.instancingColor&&l.enable(3);e.matcap&&l.enable(4);e.envMap&&l.enable(5);e.normalMapObjectSpace&&l.enable(6);e.normalMapTangentSpace&&l.enable(7);e.clearcoat&&l.enable(8);e.iridescence&&l.enable(9);e.alphaTest&&l.enable(10);e.vertexColors&&l.enable(11);e.vertexAlphas&&l.enable(12);e.vertexUv1s&&l.enable(13);e.vertexUv2s&&l.enable(14);e.vertexUv3s&&l.enable(15);e.vertexTangents&&l.enable(16);e.anisotropy&&l.enable(17);e.alphaHash&&l.enable(18);e.batching&&l.enable(19);t.push(l.mask),l.disableAll(),e.fog&&l.enable(0);e.useFog&&l.enable(1);e.flatShading&&l.enable(2);e.logarithmicDepthBuffer&&l.enable(3);e.skinning&&l.enable(4);e.morphTargets&&l.enable(5);e.morphNormals&&l.enable(6);e.morphColors&&l.enable(7);e.premultipliedAlpha&&l.enable(8);e.shadowMapEnabled&&l.enable(9);e.useLegacyLights&&l.enable(10);e.doubleSided&&l.enable(11);e.flipSided&&l.enable(12);e.useDepthPacking&&l.enable(13);e.dithering&&l.enable(14);e.transmission&&l.enable(15);e.sheen&&l.enable(16);e.opaque&&l.enable(17);e.pointsUvs&&l.enable(18);e.decodeVideoTexture&&l.enable(19);t.push(l.mask)}(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()},getUniforms:function(t){const e=g[t.type];let n;if(e){const t=Sr[e];n=nr.clone(t.uniforms)}else n=t.uniforms;return n},acquireProgram:function(e,n){let i;for(let t=0,e=h.length;t<e;t++){const e=h[t];if(e.cacheKey===n){i=e,++i.usedTimes;break}}return void 0===i&&(i=new Ea(t,n,e,s),h.push(i)),i},releaseProgram:function(t){if(0==--t.usedTimes){const e=h.indexOf(t);h[e]=h[h.length-1],h.pop(),t.destroy()}},releaseShaderCache:function(t){c.remove(t)},programs:h,dispose:function(){c.dispose()}}}function La(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function Pa(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ia(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ua(){const t=[];let e=0;const n=[],i=[],r=[];function s(n,i,r,s,a,o){let l=t[e];return void 0===l?(l={id:n.id,object:n,geometry:i,material:r,groupOrder:s,renderOrder:n.renderOrder,z:a,group:o},t[e]=l):(l.id=n.id,l.object=n,l.geometry=i,l.material=r,l.groupOrder=s,l.renderOrder=n.renderOrder,l.z=a,l.group=o),e++,l}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.push(h):!0===a.transparent?r.push(h):n.push(h)},unshift:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.unshift(h):!0===a.transparent?r.unshift(h):n.unshift(h)},finish:function(){for(let n=e,i=t.length;n<i;n++){const e=t[n];if(null===e.id)break;e.id=null,e.object=null,e.geometry=null,e.material=null,e.group=null}},sort:function(t,e){n.length>1&&n.sort(t||Pa),i.length>1&&i.sort(e||Ia),r.length>1&&r.sort(e||Ia)}}}function Da(){let t=new WeakMap;return{get:function(e,n){const i=t.get(e);let r;return void 0===i?(r=new Ua,t.set(e,[r])):n>=i.length?(r=new Ua,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function Na(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new We,color:new ci};break;case"SpotLight":n={position:new We,direction:new We,color:new ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new We,color:new ci,distance:0,decay:0};break;case"HemisphereLight":n={direction:new We,skyColor:new ci,groundColor:new ci};break;case"RectAreaLight":n={color:new ci,position:new We,halfWidth:new We,halfHeight:new We}}return t[e.id]=n,n}}}let Oa=0;function Fa(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ba(t,e){const n=new Na,i=function(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let t=0;t<9;t++)r.probe.push(new We);const s=new We,a=new Mn,o=new Mn;return{setup:function(s,a){let o=0,l=0,c=0;for(let t=0;t<9;t++)r.probe[t].set(0,0,0);let h=0,u=0,d=0,p=0,m=0,f=0,g=0,_=0,v=0,x=0,y=0;s.sort(Fa);const M=!0===a?Math.PI:1;for(let t=0,e=s.length;t<e;t++){const e=s[t],a=e.color,S=e.intensity,b=e.distance,T=e.shadow&&e.shadow.map?e.shadow.map.texture:null;if(e.isAmbientLight)o+=a.r*S*M,l+=a.g*S*M,c+=a.b*S*M;else if(e.isLightProbe){for(let t=0;t<9;t++)r.probe[t].addScaledVector(e.sh.coefficients[t],S);y++}else if(e.isDirectionalLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.directionalShadow[h]=n,r.directionalShadowMap[h]=T,r.directionalShadowMatrix[h]=e.shadow.matrix,f++}r.directional[h]=t,h++}else if(e.isSpotLight){const t=n.get(e);t.position.setFromMatrixPosition(e.matrixWorld),t.color.copy(a).multiplyScalar(S*M),t.distance=b,t.coneCos=Math.cos(e.angle),t.penumbraCos=Math.cos(e.angle*(1-e.penumbra)),t.decay=e.decay,r.spot[d]=t;const s=e.shadow;if(e.map&&(r.spotLightMap[v]=e.map,v++,s.updateMatrices(e),e.castShadow&&x++),r.spotLightMatrix[d]=s.matrix,e.castShadow){const t=i.get(e);t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize=s.mapSize,r.spotShadow[d]=t,r.spotShadowMap[d]=T,_++}d++}else if(e.isRectAreaLight){const t=n.get(e);t.color.copy(a).multiplyScalar(S),t.halfWidth.set(.5*e.width,0,0),t.halfHeight.set(0,.5*e.height,0),r.rectArea[p]=t,p++}else if(e.isPointLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),t.distance=e.distance,t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,r.pointShadow[u]=n,r.pointShadowMap[u]=T,r.pointShadowMatrix[u]=e.shadow.matrix,g++}r.point[u]=t,u++}else if(e.isHemisphereLight){const t=n.get(e);t.skyColor.copy(e.color).multiplyScalar(S*M),t.groundColor.copy(e.groundColor).multiplyScalar(S*M),r.hemi[m]=t,m++}}p>0&&(e.isWebGL2?!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):!0===t.has("OES_texture_half_float_linear")?(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=o,r.ambient[1]=l,r.ambient[2]=c;const S=r.hash;S.directionalLength===h&&S.pointLength===u&&S.spotLength===d&&S.rectAreaLength===p&&S.hemiLength===m&&S.numDirectionalShadows===f&&S.numPointShadows===g&&S.numSpotShadows===_&&S.numSpotMaps===v&&S.numLightProbes===y||(r.directional.length=h,r.spot.length=d,r.rectArea.length=p,r.point.length=u,r.hemi.length=m,r.directionalShadow.length=f,r.directionalShadowMap.length=f,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=f,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=_+v-x,r.spotLightMap.length=v,r.numSpotLightShadowsWithMaps=x,r.numLightProbes=y,S.directionalLength=h,S.pointLength=u,S.spotLength=d,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=f,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=y,r.version=Oa++)},setupView:function(t,e){let n=0,i=0,l=0,c=0,h=0;const u=e.matrixWorldInverse;for(let e=0,d=t.length;e<d;e++){const d=t[e];if(d.isDirectionalLight){const t=r.directional[n];t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),n++}else if(d.isSpotLight){const t=r.spot[l];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),l++}else if(d.isRectAreaLight){const t=r.rectArea[c];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),o.identity(),a.copy(d.matrixWorld),a.premultiply(u),o.extractRotation(a),t.halfWidth.set(.5*d.width,0,0),t.halfHeight.set(0,.5*d.height,0),t.halfWidth.applyMatrix4(o),t.halfHeight.applyMatrix4(o),c++}else if(d.isPointLight){const t=r.point[i];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),i++}else if(d.isHemisphereLight){const t=r.hemi[h];t.direction.setFromMatrixPosition(d.matrixWorld),t.direction.transformDirection(u),h++}}},state:r}}function za(t,e){const n=new Ba(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(t){n.setup(i,t)},setupLightsView:function(t){n.setupView(i,t)},pushLight:function(t){i.push(t)},pushShadow:function(t){r.push(t)}}}function Ga(t,e){let n=new WeakMap;return{get:function(i,r=0){const s=n.get(i);let a;return void 0===s?(a=new za(t,e),n.set(i,[a])):r>=s.length?(a=new za(t,e),s.push(a)):a=s[r],a},dispose:function(){n=new WeakMap}}}class Ha extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Va extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ka(t,e,i){let o=new gr;const l=new me,c=new me,h=new Be,u=new Ha({depthPacking:3201}),d=new Va,p={},m=i.maxTextureSize,f={[s]:a,[a]:s,2:2},g=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"}),_=g.clone();_.defines.HORIZONTAL_PASS=1;const v=new Ii;v.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ji(v,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n;let M=this.type;function S(n,i){const r=e.update(x);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),null===n.mapPass&&(n.mapPass=new Ge(l.x,l.y)),g.uniforms.shadow_pass.value=n.map.texture,g.uniforms.resolution.value=n.mapSize,g.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(i,null,r,g,x,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(i,null,r,_,x,null)}function b(e,n,i,s){let a=null;const o=!0===i.isPointLight?e.customDistanceMaterial:e.customDepthMaterial;if(void 0!==o)a=o;else if(a=!0===i.isPointLight?d:u,t.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&0!==n.clippingPlanes.length||n.displacementMap&&0!==n.displacementScale||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){const t=a.uuid,e=n.uuid;let i=p[t];void 0===i&&(i={},p[t]=i);let r=i[e];void 0===r&&(r=a.clone(),i[e]=r,n.addEventListener("dispose",E)),a=r}if(a.visible=n.visible,a.wireframe=n.wireframe,a.side=s===r?null!==n.shadowSide?n.shadowSide:n.side:null!==n.shadowSide?n.shadowSide:f[n.side],a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===i.isPointLight&&!0===a.isMeshDistanceMaterial){t.properties.get(a).light=i}return a}function T(n,i,s,a,l){if(!1===n.visible)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&l===r)&&(!n.frustumCulled||o.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,n.matrixWorld);const r=e.update(n),o=n.material;if(Array.isArray(o)){const e=r.groups;for(let c=0,h=e.length;c<h;c++){const h=e[c],u=o[h.materialIndex];if(u&&u.visible){const e=b(n,u,a,l);n.onBeforeShadow(t,n,i,s,r,e,h),t.renderBufferDirect(s,null,r,e,n,h),n.onAfterShadow(t,n,i,s,r,e,h)}}}else if(o.visible){const e=b(n,o,a,l);n.onBeforeShadow(t,n,i,s,r,e,null),t.renderBufferDirect(s,null,r,e,n,null),n.onAfterShadow(t,n,i,s,r,e,null)}}const c=n.children;for(let t=0,e=c.length;t<e;t++)T(c[t],i,s,a,l)}function E(t){t.target.removeEventListener("dispose",E);for(const e in p){const n=p[e],i=t.target.uuid;if(i in n){n[i].dispose(),delete n[i]}}}this.render=function(e,n,i){if(!1===y.enabled)return;if(!1===y.autoUpdate&&!1===y.needsUpdate)return;if(0===e.length)return;const s=t.getRenderTarget(),a=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);const p=M!==r&&this.type===r,f=M===r&&this.type!==r;for(let s=0,a=e.length;s<a;s++){const a=e[s],u=a.shadow;if(void 0===u){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(!1===u.autoUpdate&&!1===u.needsUpdate)continue;l.copy(u.mapSize);const g=u.getFrameExtents();if(l.multiply(g),c.copy(u.mapSize),(l.x>m||l.y>m)&&(l.x>m&&(c.x=Math.floor(m/g.x),l.x=c.x*g.x,u.mapSize.x=c.x),l.y>m&&(c.y=Math.floor(m/g.y),l.y=c.y*g.y,u.mapSize.y=c.y)),null===u.map||!0===p||!0===f){const t=this.type!==r?{minFilter:P,magFilter:P}:{};null!==u.map&&u.map.dispose(),u.map=new Ge(l.x,l.y,t),u.map.texture.name=a.name+".shadowMap",u.camera.updateProjectionMatrix()}t.setRenderTarget(u.map),t.clear();const _=u.getViewportCount();for(let t=0;t<_;t++){const e=u.getViewport(t);h.set(c.x*e.x,c.y*e.y,c.x*e.z,c.y*e.w),d.viewport(h),u.updateMatrices(a,t),o=u.getFrustum(),T(n,i,u.camera,a,this.type)}!0!==u.isPointLightShadow&&this.type===r&&S(u,i),u.needsUpdate=!1}M=this.type,y.needsUpdate=!1,t.setRenderTarget(s,a,u)}}function Wa(t,e,n){const i=n.isWebGL2;const r=new function(){let e=!1;const n=new Be;let i=null;const r=new Be(0,0,0,0);return{setMask:function(n){i===n||e||(t.colorMask(n,n,n,n),i=n)},setLocked:function(t){e=t},setClear:function(e,i,s,a,o){!0===o&&(e*=a,i*=a,s*=a),n.set(e,i,s,a),!1===r.equals(n)&&(t.clearColor(e,i,s,a),r.copy(n))},reset:function(){e=!1,i=null,r.set(-1,0,0,0)}}},s=new function(){let e=!1,n=null,i=null,r=null;return{setTest:function(e){e?j(t.DEPTH_TEST):q(t.DEPTH_TEST)},setMask:function(i){n===i||e||(t.depthMask(i),n=i)},setFunc:function(e){if(i!==e){switch(e){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:default:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL)}i=e}},setLocked:function(t){e=t},setClear:function(e){r!==e&&(t.clearDepth(e),r=e)},reset:function(){e=!1,n=null,i=null,r=null}}},h=new function(){let e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null;return{setTest:function(n){e||(n?j(t.STENCIL_TEST):q(t.STENCIL_TEST))},setMask:function(i){n===i||e||(t.stencilMask(i),n=i)},setFunc:function(e,n,a){i===e&&r===n&&s===a||(t.stencilFunc(e,n,a),i=e,r=n,s=a)},setOp:function(e,n,i){a===e&&o===n&&l===i||(t.stencilOp(e,n,i),a=e,o=n,l=i)},setLocked:function(t){e=t},setClear:function(e){c!==e&&(t.clearStencil(e),c=e)},reset:function(){e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null}}},u=new WeakMap,d=new WeakMap;let p={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null;const D=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,O=0;const F=t.getParameter(t.VERSION);-1!==F.indexOf("WebGL")?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=O>=1):-1!==F.indexOf("OpenGL ES")&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=O>=2);let B=null,z={};const G=t.getParameter(t.SCISSOR_BOX),H=t.getParameter(t.VIEWPORT),V=(new Be).fromArray(G),k=(new Be).fromArray(H);function W(e,n,r,s){const a=new Uint8Array(4),o=t.createTexture();t.bindTexture(e,o),t.texParameteri(e,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(e,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let o=0;o<r;o++)!i||e!==t.TEXTURE_3D&&e!==t.TEXTURE_2D_ARRAY?t.texImage2D(n+o,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,a):t.texImage3D(n,0,t.RGBA,1,1,s,0,t.RGBA,t.UNSIGNED_BYTE,a);return o}const X={};function j(e){!0!==p[e]&&(t.enable(e),p[e]=!0)}function q(e){!1!==p[e]&&(t.disable(e),p[e]=!1)}X[t.TEXTURE_2D]=W(t.TEXTURE_2D,t.TEXTURE_2D,1),X[t.TEXTURE_CUBE_MAP]=W(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(X[t.TEXTURE_2D_ARRAY]=W(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),X[t.TEXTURE_3D]=W(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),h.setClear(0),j(t.DEPTH_TEST),s.setFunc(3),K(!1),$(1),j(t.CULL_FACE),J(0);const Y={[o]:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};if(i)Y[103]=t.MIN,Y[104]=t.MAX;else{const t=e.get("EXT_blend_minmax");null!==t&&(Y[103]=t.MIN_EXT,Y[104]=t.MAX_EXT)}const Z={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,[l]:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,[c]:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function J(e,n,i,r,s,a,l,c,h,u){if(0!==e){if(!1===v&&(j(t.BLEND),v=!0),5===e)s=s||n,a=a||i,l=l||r,n===y&&s===b||(t.blendEquationSeparate(Y[n],Y[s]),y=n,b=s),i===M&&r===S&&a===T&&l===E||(t.blendFuncSeparate(Z[i],Z[r],Z[a],Z[l]),M=i,S=r,T=a,E=l),!1!==c.equals(w)&&h===A||(t.blendColor(c.r,c.g,c.b,h),w.copy(c),A=h),x=e,R=!1;else if(e!==x||u!==R){if(y===o&&b===o||(t.blendEquation(t.FUNC_ADD),y=o,b=o),u)switch(e){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}M=null,S=null,T=null,E=null,w.set(0,0,0),A=0,x=e,R=u}}else!0===v&&(q(t.BLEND),v=!1)}function K(e){C!==e&&(e?t.frontFace(t.CW):t.frontFace(t.CCW),C=e)}function $(e){0!==e?(j(t.CULL_FACE),e!==L&&(1===e?t.cullFace(t.BACK):2===e?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):q(t.CULL_FACE),L=e}function Q(e,n,i){e?(j(t.POLYGON_OFFSET_FILL),I===n&&U===i||(t.polygonOffset(n,i),I=n,U=i)):q(t.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:h},enable:j,disable:q,bindFramebuffer:function(e,n){return m[e]!==n&&(t.bindFramebuffer(e,n),m[e]=n,i&&(e===t.DRAW_FRAMEBUFFER&&(m[t.FRAMEBUFFER]=n),e===t.FRAMEBUFFER&&(m[t.DRAW_FRAMEBUFFER]=n)),!0)},drawBuffers:function(i,r){let s=g,a=!1;if(i)if(s=f.get(r),void 0===s&&(s=[],f.set(r,s)),i.isWebGLMultipleRenderTargets){const e=i.texture;if(s.length!==e.length||s[0]!==t.COLOR_ATTACHMENT0){for(let n=0,i=e.length;n<i;n++)s[n]=t.COLOR_ATTACHMENT0+n;s.length=e.length,a=!0}}else s[0]!==t.COLOR_ATTACHMENT0&&(s[0]=t.COLOR_ATTACHMENT0,a=!0);else s[0]!==t.BACK&&(s[0]=t.BACK,a=!0);a&&(n.isWebGL2?t.drawBuffers(s):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(s))},useProgram:function(e){return _!==e&&(t.useProgram(e),_=e,!0)},setBlending:J,setMaterial:function(e,n){2===e.side?q(t.CULL_FACE):j(t.CULL_FACE);let i=e.side===a;n&&(i=!i),K(i),1===e.blending&&!1===e.transparent?J(0):J(e.blending,e.blendEquation,e.blendSrc,e.blendDst,e.blendEquationAlpha,e.blendSrcAlpha,e.blendDstAlpha,e.blendColor,e.blendAlpha,e.premultipliedAlpha),s.setFunc(e.depthFunc),s.setTest(e.depthTest),s.setMask(e.depthWrite),r.setMask(e.colorWrite);const o=e.stencilWrite;h.setTest(o),o&&(h.setMask(e.stencilWriteMask),h.setFunc(e.stencilFunc,e.stencilRef,e.stencilFuncMask),h.setOp(e.stencilFail,e.stencilZFail,e.stencilZPass)),Q(e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits),!0===e.alphaToCoverage?j(t.SAMPLE_ALPHA_TO_COVERAGE):q(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:$,setLineWidth:function(e){e!==P&&(N&&t.lineWidth(e),P=e)},setPolygonOffset:Q,setScissorTest:function(e){e?j(t.SCISSOR_TEST):q(t.SCISSOR_TEST)},activeTexture:function(e){void 0===e&&(e=t.TEXTURE0+D-1),B!==e&&(t.activeTexture(e),B=e)},bindTexture:function(e,n,i){void 0===i&&(i=null===B?t.TEXTURE0+D-1:B);let r=z[i];void 0===r&&(r={type:void 0,texture:void 0},z[i]=r),r.type===e&&r.texture===n||(B!==i&&(t.activeTexture(i),B=i),t.bindTexture(e,n||X[e]),r.type=e,r.texture=n)},unbindTexture:function(){const e=z[B];void 0!==e&&void 0!==e.type&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexImage3D:function(){try{t.compressedTexImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},updateUBOMapping:function(e,n){let i=d.get(n);void 0===i&&(i=new WeakMap,d.set(n,i));let r=i.get(e);void 0===r&&(r=t.getUniformBlockIndex(n,e.name),i.set(e,r))},uniformBlockBinding:function(e,n){const i=d.get(n).get(e);u.get(n)!==i&&(t.uniformBlockBinding(n,i,e.__bindingPointIndex),u.set(n,i))},texStorage2D:function(){try{t.texStorage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texStorage3D:function(){try{t.texStorage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage2D:function(){try{t.texSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage3D:function(){try{t.texSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===V.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),V.copy(e))},viewport:function(e){!1===k.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),k.copy(e))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),!0===i&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},B=null,z={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null,V.set(0,0,t.canvas.width,t.canvas.height),k.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),h.reset()}}}function Xa(t,e,n,i,r,s,a){const o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c="undefined"!=typeof navigator&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(t){}function m(t,e){return p?new OffscreenCanvas(t,e):ye("canvas")}function f(t,e,n,i){let r=1;if((t.width>i||t.height>i)&&(r=i/Math.max(t.width,t.height)),r<1||!0===e){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const i=e?he:Math.floor,s=i(r*t.width),a=i(r*t.height);void 0===u&&(u=m(s,a));const o=n?m(s,a):u;o.width=s,o.height=a;return o.getContext("2d").drawImage(t,0,0,s,a),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+s+"x"+a+")."),o}return"data"in t&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+")."),t}return t}function g(t){return ce(t.width)&&ce(t.height)}function _(t,e){return t.generateMipmaps&&e&&t.minFilter!==P&&t.minFilter!==D}function v(e){t.generateMipmap(e)}function x(n,i,r,s,a=!1){if(!1===o)return i;if(null!==n){if(void 0!==t[n])return t[n];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+n+"'")}let l=i;if(i===t.RED&&(r===t.FLOAT&&(l=t.R32F),r===t.HALF_FLOAT&&(l=t.R16F),r===t.UNSIGNED_BYTE&&(l=t.R8)),i===t.RED_INTEGER&&(r===t.UNSIGNED_BYTE&&(l=t.R8UI),r===t.UNSIGNED_SHORT&&(l=t.R16UI),r===t.UNSIGNED_INT&&(l=t.R32UI),r===t.BYTE&&(l=t.R8I),r===t.SHORT&&(l=t.R16I),r===t.INT&&(l=t.R32I)),i===t.RG&&(r===t.FLOAT&&(l=t.RG32F),r===t.HALF_FLOAT&&(l=t.RG16F),r===t.UNSIGNED_BYTE&&(l=t.RG8)),i===t.RGBA){const e=a?Wt:Re.getTransfer(s);r===t.FLOAT&&(l=t.RGBA32F),r===t.HALF_FLOAT&&(l=t.RGBA16F),r===t.UNSIGNED_BYTE&&(l=e===Xt?t.SRGB8_ALPHA8:t.RGBA8),r===t.UNSIGNED_SHORT_4_4_4_4&&(l=t.RGBA4),r===t.UNSIGNED_SHORT_5_5_5_1&&(l=t.RGB5_A1)}return l!==t.R16F&&l!==t.R32F&&l!==t.RG16F&&l!==t.RG32F&&l!==t.RGBA16F&&l!==t.RGBA32F||e.get("EXT_color_buffer_float"),l}function y(t,e,n){return!0===_(t,n)||t.isFramebufferTexture&&t.minFilter!==P&&t.minFilter!==D?Math.log2(Math.max(e.width,e.height))+1:void 0!==t.mipmaps&&t.mipmaps.length>0?t.mipmaps.length:t.isCompressedTexture&&Array.isArray(t.image)?e.mipmaps.length:1}function M(e){return e===P||e===I||e===U?t.NEAREST:t.LINEAR}function S(t){const e=t.target;e.removeEventListener("dispose",S),function(t){const e=i.get(t);if(void 0===e.__webglInit)return;const n=t.source,r=d.get(n);if(r){const i=r[e.__cacheKey];i.usedTimes--,0===i.usedTimes&&T(t),0===Object.keys(r).length&&d.delete(n)}i.remove(t)}(e),e.isVideoTexture&&h.delete(e)}function b(e){const n=e.target;n.removeEventListener("dispose",b),function(e){const n=e.texture,r=i.get(e),s=i.get(n);void 0!==s.__webglTexture&&(t.deleteTexture(s.__webglTexture),a.memory.textures--);e.depthTexture&&e.depthTexture.dispose();if(e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(r.__webglFramebuffer[e]))for(let n=0;n<r.__webglFramebuffer[e].length;n++)t.deleteFramebuffer(r.__webglFramebuffer[e][n]);else t.deleteFramebuffer(r.__webglFramebuffer[e]);r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer[e])}else{if(Array.isArray(r.__webglFramebuffer))for(let e=0;e<r.__webglFramebuffer.length;e++)t.deleteFramebuffer(r.__webglFramebuffer[e]);else t.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&t.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let e=0;e<r.__webglColorRenderbuffer.length;e++)r.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(r.__webglColorRenderbuffer[e]);r.__webglDepthRenderbuffer&&t.deleteRenderbuffer(r.__webglDepthRenderbuffer)}if(e.isWebGLMultipleRenderTargets)for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);r.__webglTexture&&(t.deleteTexture(r.__webglTexture),a.memory.textures--),i.remove(n[e])}i.remove(n),i.remove(e)}(n)}function T(e){const n=i.get(e);t.deleteTexture(n.__webglTexture);const r=e.source;delete d.get(r)[n.__cacheKey],a.memory.textures--}let E=0;function w(e,r){const s=i.get(e);if(e.isVideoTexture&&function(t){const e=a.render.frame;h.get(t)!==e&&(h.set(t,e),t.update())}(e),!1===e.isRenderTargetTexture&&e.version>0&&s.__version!==e.version){const t=e.image;if(null===t)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(!1!==t.complete)return void J(s,e,r);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(t.TEXTURE_2D,s.__webglTexture,t.TEXTURE0+r)}const A={[R]:t.REPEAT,[C]:t.CLAMP_TO_EDGE,[L]:t.MIRRORED_REPEAT},z={[P]:t.NEAREST,[I]:t.NEAREST_MIPMAP_NEAREST,[U]:t.NEAREST_MIPMAP_LINEAR,[D]:t.LINEAR,[N]:t.LINEAR_MIPMAP_NEAREST,[O]:t.LINEAR_MIPMAP_LINEAR},k={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function W(n,s,a){if(a?(t.texParameteri(n,t.TEXTURE_WRAP_S,A[s.wrapS]),t.texParameteri(n,t.TEXTURE_WRAP_T,A[s.wrapT]),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,A[s.wrapR]),t.texParameteri(n,t.TEXTURE_MAG_FILTER,z[s.magFilter]),t.texParameteri(n,t.TEXTURE_MIN_FILTER,z[s.minFilter])):(t.texParameteri(n,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(n,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),s.wrapS===C&&s.wrapT===C||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(n,t.TEXTURE_MAG_FILTER,M(s.magFilter)),t.texParameteri(n,t.TEXTURE_MIN_FILTER,M(s.minFilter)),s.minFilter!==P&&s.minFilter!==D&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),s.compareFunction&&(t.texParameteri(n,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(n,t.TEXTURE_COMPARE_FUNC,k[s.compareFunction])),!0===e.has("EXT_texture_filter_anisotropic")){const a=e.get("EXT_texture_filter_anisotropic");if(s.magFilter===P)return;if(s.minFilter!==U&&s.minFilter!==O)return;if(s.type===H&&!1===e.has("OES_texture_float_linear"))return;if(!1===o&&s.type===V&&!1===e.has("OES_texture_half_float_linear"))return;(s.anisotropy>1||i.get(s).__currentAnisotropy)&&(t.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy)}}function Z(e,n){let i=!1;void 0===e.__webglInit&&(e.__webglInit=!0,n.addEventListener("dispose",S));const r=n.source;let s=d.get(r);void 0===s&&(s={},d.set(r,s));const o=function(t){const e=[];return e.push(t.wrapS),e.push(t.wrapT),e.push(t.wrapR||0),e.push(t.magFilter),e.push(t.minFilter),e.push(t.anisotropy),e.push(t.internalFormat),e.push(t.format),e.push(t.type),e.push(t.generateMipmaps),e.push(t.premultiplyAlpha),e.push(t.flipY),e.push(t.unpackAlignment),e.push(t.colorSpace),e.join()}(n);if(o!==e.__cacheKey){void 0===s[o]&&(s[o]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,i=!0),s[o].usedTimes++;const r=s[e.__cacheKey];void 0!==r&&(s[e.__cacheKey].usedTimes--,0===r.usedTimes&&T(n)),e.__cacheKey=o,e.__webglTexture=s[o].texture}return i}function J(e,a,l){let c=t.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=t.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=t.TEXTURE_3D);const h=Z(e,a),u=a.source;n.bindTexture(c,e.__webglTexture,t.TEXTURE0+l);const d=i.get(u);if(u.version!==d.__version||!0===h){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),p=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);const m=function(t){return!o&&(t.wrapS!==C||t.wrapT!==C||t.minFilter!==P&&t.minFilter!==D)}(a)&&!1===g(a.image);let M=f(a.image,m,!1,r.maxTextureSize);M=nt(a,M);const S=g(M)||o,b=s.convert(a.format,a.colorSpace);let T,E=s.convert(a.type),w=x(a.internalFormat,b,E,a.colorSpace,a.isVideoTexture);W(c,a,S);const A=a.mipmaps,R=o&&!0!==a.isVideoTexture&&w!==at,L=void 0===d.__version||!0===h,I=y(a,M,S);if(a.isDepthTexture)w=t.DEPTH_COMPONENT,o?w=a.type===H?t.DEPTH_COMPONENT32F:a.type===G?t.DEPTH_COMPONENT24:a.type===X?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT16:a.type===H&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),a.format===q&&w===t.DEPTH_COMPONENT&&a.type!==B&&a.type!==G&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),a.type=G,E=s.convert(a.type)),a.format===Y&&w===t.DEPTH_COMPONENT&&(w=t.DEPTH_STENCIL,a.type!==X&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),a.type=X,E=s.convert(a.type))),L&&(R?n.texStorage2D(t.TEXTURE_2D,1,w,M.width,M.height):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,null));else if(a.isDataTexture)if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,b,E,M.data)):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,M.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){R&&L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,A[0].width,A[0].height,M.depth);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,T.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,T.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,E,T.data):n.texImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,b,E,T.data)}else{R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,T.data):n.compressedTexImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data)}else if(a.isDataArrayTexture)R?(L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isData3DTexture)R?(L&&n.texStorage3D(t.TEXTURE_3D,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_3D,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isFramebufferTexture){if(L)if(R)n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height);else{let e=M.width,i=M.height;for(let r=0;r<I;r++)n.texImage2D(t.TEXTURE_2D,r,w,e,i,0,b,E,null),e>>=1,i>>=1}}else if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,b,E,T):n.texImage2D(t.TEXTURE_2D,e,w,b,E,T);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,b,E,M)):n.texImage2D(t.TEXTURE_2D,0,w,b,E,M);_(a,S)&&v(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}function K(e,r,a,o,c,h){const u=s.convert(a.format,a.colorSpace),d=s.convert(a.type),p=x(a.internalFormat,u,d,a.colorSpace);if(!i.get(r).__hasExternalTextures){const e=Math.max(1,r.width>>h),i=Math.max(1,r.height>>h);c===t.TEXTURE_3D||c===t.TEXTURE_2D_ARRAY?n.texImage3D(c,h,p,e,i,r.depth,0,u,d,null):n.texImage2D(c,h,p,e,i,0,u,d,null)}n.bindFramebuffer(t.FRAMEBUFFER,e),et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,0,tt(r)):(c===t.TEXTURE_2D||c>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,h),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $(e,n,i){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer&&!n.stencilBuffer){let r=!0===o?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(i||et(n)){const e=n.depthTexture;e&&e.isDepthTexture&&(e.type===H?r=t.DEPTH_COMPONENT32F:e.type===G&&(r=t.DEPTH_COMPONENT24));const i=tt(n);et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,i,r,n.width,n.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,i,r,n.width,n.height)}else t.renderbufferStorage(t.RENDERBUFFER,r,n.width,n.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e)}else if(n.depthBuffer&&n.stencilBuffer){const r=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,e)}else{const e=!0===n.isWebGLMultipleRenderTargets?n.texture:[n.texture];for(let r=0;r<e.length;r++){const a=e[r],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),h=x(a.internalFormat,o,c,a.colorSpace),u=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,u,h,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,u,h,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,h,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Q(e){const r=i.get(e),s=!0===e.isWebGLCubeRenderTarget;if(e.depthTexture&&!r.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");!function(e,r){if(r&&r.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,e),!r.depthTexture||!r.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(r.depthTexture).__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),w(r.depthTexture,0);const s=i.get(r.depthTexture).__webglTexture,a=tt(r);if(r.depthTexture.format===q)et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0);else{if(r.depthTexture.format!==Y)throw new Error("Unknown depthTexture format");et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0)}}(r.__webglFramebuffer,e)}else if(s){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]=t.createRenderbuffer(),$(r.__webglDepthbuffer[i],e,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer=t.createRenderbuffer(),$(r.__webglDepthbuffer,e,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function tt(t){return Math.min(r.maxSamples,t.samples)}function et(t){const n=i.get(t);return o&&t.samples>0&&!0===e.has("WEBGL_multisampled_render_to_texture")&&!1!==n.__useRenderToTexture}function nt(t,n){const i=t.colorSpace,r=t.format,s=t.type;return!0===t.isCompressedTexture||!0===t.isVideoTexture||t.format===Kt||i!==Ht&&i!==zt&&(Re.getTransfer(i)===Xt?!1===o?!0===e.has("EXT_sRGB")&&r===j?(t.format=Kt,t.minFilter=D,t.generateMipmaps=!1):n=Ie.sRGBToLinear(n):r===j&&s===F||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",i)),n}this.allocateTextureUnit=function(){const t=E;return t>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+r.maxTextures),E+=1,t},this.resetTextureUnits=function(){E=0},this.setTexture2D=w,this.setTexture2DArray=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_2D_ARRAY,s.__webglTexture,t.TEXTURE0+r)},this.setTexture3D=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_3D,s.__webglTexture,t.TEXTURE0+r)},this.setTextureCube=function(e,a){const l=i.get(e);e.version>0&&l.__version!==e.version?function(e,a,l){if(6!==a.image.length)return;const c=Z(e,a),h=a.source;n.bindTexture(t.TEXTURE_CUBE_MAP,e.__webglTexture,t.TEXTURE0+l);const u=i.get(h);if(h.version!==u.__version||!0===c){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),d=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);const p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,M=[];for(let t=0;t<6;t++)M[t]=p||m?m?a.image[t].image:a.image[t]:f(a.image[t],!1,!0,r.maxCubemapSize),M[t]=nt(a,M[t]);const S=M[0],b=g(S)||o,T=s.convert(a.format,a.colorSpace),E=s.convert(a.type),w=x(a.internalFormat,T,E,a.colorSpace),A=o&&!0!==a.isVideoTexture,R=void 0===u.__version||!0===c;let C,L=y(a,S,b);if(W(t.TEXTURE_CUBE_MAP,a,b),p){A&&R&&n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,S.width,S.height);for(let e=0;e<6;e++){C=M[e].mipmaps;for(let i=0;i<C.length;i++){const r=C[i];a.format!==j?null!==T?A?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,r.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,r.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,T,E,r.data)}}}else{C=a.mipmaps,A&&R&&(C.length>0&&L++,n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,M[0].width,M[0].height));for(let e=0;e<6;e++)if(m){A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,M[e].width,M[e].height,T,E,M[e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,M[e].width,M[e].height,0,T,E,M[e].data);for(let i=0;i<C.length;i++){const r=C[i].image[e].image;A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,r.width,r.height,0,T,E,r.data)}}else{A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,T,E,M[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,T,E,M[e]);for(let i=0;i<C.length;i++){const r=C[i];A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,T,E,r.image[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,T,E,r.image[e])}}}_(a,b)&&v(t.TEXTURE_CUBE_MAP),u.__version=h.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}(l,e,a):n.bindTexture(t.TEXTURE_CUBE_MAP,l.__webglTexture,t.TEXTURE0+a)},this.rebindTextures=function(e,n,r){const s=i.get(e);void 0!==n&&K(s.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),void 0!==r&&Q(e)},this.setupRenderTarget=function(e){const l=e.texture,c=i.get(e),h=i.get(l);e.addEventListener("dispose",b),!0!==e.isWebGLMultipleRenderTargets&&(void 0===h.__webglTexture&&(h.__webglTexture=t.createTexture()),h.__version=l.version,a.memory.textures++);const u=!0===e.isWebGLCubeRenderTarget,d=!0===e.isWebGLMultipleRenderTargets,p=g(e)||o;if(u){c.__webglFramebuffer=[];for(let e=0;e<6;e++)if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer[e]=[];for(let n=0;n<l.mipmaps.length;n++)c.__webglFramebuffer[e][n]=t.createFramebuffer()}else c.__webglFramebuffer[e]=t.createFramebuffer()}else{if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer=[];for(let e=0;e<l.mipmaps.length;e++)c.__webglFramebuffer[e]=t.createFramebuffer()}else c.__webglFramebuffer=t.createFramebuffer();if(d)if(r.drawBuffers){const n=e.texture;for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);void 0===r.__webglTexture&&(r.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&e.samples>0&&!1===et(e)){const i=d?l:[l];c.__webglMultisampledFramebuffer=t.createFramebuffer(),c.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let n=0;n<i.length;n++){const r=i[n];c.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,c.__webglColorRenderbuffer[n]);const a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),l=x(r.internalFormat,a,o,r.colorSpace,!0===e.isXRRenderTarget),h=tt(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,h,l,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,c.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(c.__webglDepthRenderbuffer=t.createRenderbuffer(),$(c.__webglDepthRenderbuffer,e,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(u){n.bindTexture(t.TEXTURE_CUBE_MAP,h.__webglTexture),W(t.TEXTURE_CUBE_MAP,l,p);for(let n=0;n<6;n++)if(o&&l.mipmaps&&l.mipmaps.length>0)for(let i=0;i<l.mipmaps.length;i++)K(c.__webglFramebuffer[n][i],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(l,p)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){const r=e.texture;for(let s=0,a=r.length;s<a;s++){const a=r[s],o=i.get(a);n.bindTexture(t.TEXTURE_2D,o.__webglTexture),W(t.TEXTURE_2D,a,p),K(c.__webglFramebuffer,e,a,t.COLOR_ATTACHMENT0+s,t.TEXTURE_2D,0),_(a,p)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let i=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o?i=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(i,h.__webglTexture),W(i,l,p),o&&l.mipmaps&&l.mipmaps.length>0)for(let n=0;n<l.mipmaps.length;n++)K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,i,n);else K(c.__webglFramebuffer,e,l,t.COLOR_ATTACHMENT0,i,0);_(l,p)&&v(i),n.unbindTexture()}e.depthBuffer&&Q(e)},this.updateRenderTargetMipmap=function(e){const r=g(e)||o,s=!0===e.isWebGLMultipleRenderTargets?e.texture:[e.texture];for(let a=0,o=s.length;a<o;a++){const o=s[a];if(_(o,r)){const r=e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,s=i.get(o).__webglTexture;n.bindTexture(r,s),v(r),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(o&&e.samples>0&&!1===et(e)){const r=e.isWebGLMultipleRenderTargets?e.texture:[e.texture],s=e.width,a=e.height;let o=t.COLOR_BUFFER_BIT;const l=[],h=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,u=i.get(e),d=!0===e.isWebGLMultipleRenderTargets;if(d)for(let e=0;e<r.length;e++)n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<r.length;n++){l.push(t.COLOR_ATTACHMENT0+n),e.depthBuffer&&l.push(h);const p=void 0!==u.__ignoreDepthValues&&u.__ignoreDepthValues;if(!1===p&&(e.depthBuffer&&(o|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&(o|=t.STENCIL_BUFFER_BIT)),d&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,u.__webglColorRenderbuffer[n]),!0===p&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[h]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[h])),d){const e=i.get(r[n]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,s,a,0,0,s,a,o,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,l)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<r.length;e++){n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,u.__webglColorRenderbuffer[e]);const s=i.get(r[e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,s,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=K,this.useMultisampledRTT=et}function ja(t,e,n){const i=n.isWebGL2;return{convert:function(n,r=""){let s;const a=Re.getTransfer(r);if(n===F)return t.UNSIGNED_BYTE;if(n===k)return t.UNSIGNED_SHORT_4_4_4_4;if(n===W)return t.UNSIGNED_SHORT_5_5_5_1;if(1010===n)return t.BYTE;if(1011===n)return t.SHORT;if(n===B)return t.UNSIGNED_SHORT;if(n===z)return t.INT;if(n===G)return t.UNSIGNED_INT;if(n===H)return t.FLOAT;if(n===V)return i?t.HALF_FLOAT:(s=e.get("OES_texture_half_float"),null!==s?s.HALF_FLOAT_OES:null);if(1021===n)return t.ALPHA;if(n===j)return t.RGBA;if(1024===n)return t.LUMINANCE;if(1025===n)return t.LUMINANCE_ALPHA;if(n===q)return t.DEPTH_COMPONENT;if(n===Y)return t.DEPTH_STENCIL;if(n===Kt)return s=e.get("EXT_sRGB"),null!==s?s.SRGB_ALPHA_EXT:null;if(1028===n)return t.RED;if(n===Z)return t.RED_INTEGER;if(1030===n)return t.RG;if(n===J)return t.RG_INTEGER;if(n===K)return t.RGBA_INTEGER;if(n===$||n===Q||n===tt||n===et)if(a===Xt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),null===s)return null;if(n===$)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),null===s)return null;if(n===$)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===nt||n===it||n===rt||n===st){if(s=e.get("WEBGL_compressed_texture_pvrtc"),null===s)return null;if(n===nt)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===it)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rt)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===st)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===at)return s=e.get("WEBGL_compressed_texture_etc1"),null!==s?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===ot||n===lt){if(s=e.get("WEBGL_compressed_texture_etc"),null===s)return null;if(n===ot)return a===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(n===ct||n===ht||n===ut||n===dt||n===pt||n===mt||n===ft||n===gt||n===_t||n===vt||n===xt||n===yt||n===Mt||n===St){if(s=e.get("WEBGL_compressed_texture_astc"),null===s)return null;if(n===ct)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ht)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ut)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ft)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_t)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===St)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===bt||n===Tt||n===Et){if(s=e.get("EXT_texture_compression_bptc"),null===s)return null;if(n===bt)return a===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tt)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Et)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(36283===n||n===wt||n===At||n===Rt){if(s=e.get("EXT_texture_compression_rgtc"),null===s)return null;if(n===bt)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wt)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===At)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rt)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===X?i?t.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),null!==s?s.UNSIGNED_INT_24_8_WEBGL:null):void 0!==t[n]?t[n]:null}}}class qa extends sr{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ya extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Za={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new We,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new We),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new We,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new We),this._grip}dispatchEvent(t){return null!==this._targetRay&&this._targetRay.dispatchEvent(t),null!==this._grip&&this._grip.dispatchEvent(t),null!==this._hand&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&"visible-blurred"!==e.session.visibilityState){if(l&&t.hand){s=!0;for(const i of t.hand.values()){const t=e.getJointPose(i,n),r=this._getHandJoint(l,i);null!==t&&(r.matrix.fromArray(t.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,r.jointRadius=t.radius),r.visible=null!==t}const i=l.joints["index-finger-tip"],r=l.joints["thumb-tip"],a=i.position.distanceTo(r.position),o=.02,c=.005;l.inputState.pinching&&a>o+c?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&a<=o-c&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else null!==o&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),null!==r&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));null!==a&&(i=e.getPose(t.targetRaySpace,n),null===i&&null!==r&&(i=r),null!==i&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Za)))}return null!==a&&(a.visible=null!==i),null!==o&&(o.visible=null!==r),null!==l&&(l.visible=null!==s),this}_getHandJoint(t,e){if(void 0===t.joints[e.jointName]){const n=new Ya;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ka extends te{constructor(t,e){super();const n=this;let i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null;const m=e.getContextAttributes();let f=null,g=null;const _=[],v=[],x=new me;let y=null;const M=new sr;M.layers.enable(1),M.viewport=new Be;const S=new sr;S.layers.enable(2),S.viewport=new Be;const b=[M,S],T=new qa;T.layers.enable(1),T.layers.enable(2);let E=null,w=null;function A(t){const e=v.indexOf(t.inputSource);if(-1===e)return;const n=_[e];void 0!==n&&(n.update(t.inputSource,t.frame,l||s),n.dispatchEvent({type:t.type,data:t.inputSource}))}function R(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",C);for(let t=0;t<_.length;t++){const e=v[t];null!==e&&(v[t]=null,_[t].disconnect(e))}E=null,w=null,t.setRenderTarget(f),d=null,u=null,h=null,i=null,g=null,D.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function C(t){for(let e=0;e<t.removed.length;e++){const n=t.removed[e],i=v.indexOf(n);i>=0&&(v[i]=null,_[i].disconnect(n))}for(let e=0;e<t.added.length;e++){const n=t.added[e];let i=v.indexOf(n);if(-1===i){for(let t=0;t<_.length;t++){if(t>=v.length){v.push(n),i=t;break}if(null===v[t]){v[t]=n,i=t;break}}if(-1===i)break}const r=_[i];r&&r.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getTargetRaySpace()},this.getControllerGrip=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getGripSpace()},this.getHand=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getHandSpace()},this.setFramebufferScaleFactor=function(t){r=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){a=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(t){l=t},this.getBaseLayer=function(){return null!==u?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(c){if(i=c,null!==i){if(f=t.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",R),i.addEventListener("inputsourceschange",C),!0!==m.xrCompatible&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),void 0===i.renderState.layers||!1===t.capabilities.isWebGL2){const n={antialias:void 0!==i.renderState.layers||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,n),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Ge(d.framebufferWidth,d.framebufferHeight,{format:j,type:F,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,s=null,a=null;m.depth&&(a=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,n=m.stencil?Y:q,s=m.stencil?X:G);const o={colorFormat:e.RGBA8,depthFormat:a,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(o),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),g=new Ge(u.textureWidth,u.textureHeight,{format:j,type:F,depthTexture:new ns(u.textureWidth,u.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});t.properties.get(g).__ignoreDepthValues=u.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),D.setContext(i),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(null!==i)return i.environmentBlendMode};const L=new We,P=new We;function I(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(null===i)return;T.near=S.near=M.near=t.near,T.far=S.far=M.far=t.far,E===T.near&&w===T.far||(i.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,w=T.far);const e=t.parent,n=T.cameras;I(T,e);for(let t=0;t<n.length;t++)I(n[t],e);2===n.length?function(t,e,n){L.setFromMatrixPosition(e.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);const i=L.distanceTo(P),r=e.projectionMatrix.elements,s=n.projectionMatrix.elements,a=r[14]/(r[10]-1),o=r[14]/(r[10]+1),l=(r[9]+1)/r[5],c=(r[9]-1)/r[5],h=(r[8]-1)/r[0],u=(s[8]+1)/s[0],d=a*h,p=a*u,m=i/(-h+u),f=m*-h;e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(f),t.translateZ(m),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert();const g=a+m,_=o+m,v=d-f,x=p+(i-f),y=l*o/_*g,M=c*o/_*g;t.projectionMatrix.makePerspective(v,x,y,M,g,_),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}(T,M,S):T.projectionMatrix.copy(M.projectionMatrix),function(t,e,n){null===n?t.matrix.copy(e.matrixWorld):(t.matrix.copy(n.matrixWorld),t.matrix.invert(),t.matrix.multiply(e.matrixWorld));t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(e.projectionMatrix),t.projectionMatrixInverse.copy(e.projectionMatrixInverse),t.isPerspectiveCamera&&(t.fov=2*re*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1)}(t,T,e)},this.getCamera=function(){return T},this.getFoveation=function(){if(null!==u||null!==d)return o},this.setFoveation=function(t){o=t,null!==u&&(u.fixedFoveation=t),null!==d&&void 0!==d.fixedFoveation&&(d.fixedFoveation=t)};let U=null;const D=new _r;D.setAnimationLoop((function(e,i){if(c=i.getViewerPose(l||s),p=i,null!==c){const e=c.views;null!==d&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let n=!1;e.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let i=0;i<e.length;i++){const r=e[i];let s=null;if(null!==d)s=d.getViewport(r);else{const e=h.getViewSubImage(u,r);s=e.viewport,0===i&&(t.setRenderTargetTextures(g,e.colorTexture,u.ignoreDepthValues?void 0:e.depthStencilTexture),t.setRenderTarget(g))}let a=b[i];void 0===a&&(a=new sr,a.layers.enable(i),a.viewport=new Be,b[i]=a),a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(r.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(s.x,s.y,s.width,s.height),0===i&&(T.matrix.copy(a.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),!0===n&&T.cameras.push(a)}}for(let t=0;t<_.length;t++){const e=v[t],n=_[t];null!==e&&void 0!==n&&n.update(e,i,l||s)}U&&U(e,i),i.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:i}),p=null})),this.setAnimationLoop=function(t){U=t},this.dispose=function(){}}}function $a(t,e){function n(t,e){!0===t.matrixAutoUpdate&&t.updateMatrix(),e.value.copy(t.matrix)}function i(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,n(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,n(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,n(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===a&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,n(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===a&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,n(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,n(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);const s=e.get(r).envMap;if(s&&(i.envMap.value=s,i.flipEnvMap.value=s.isCubeTexture&&!1===s.isRenderTargetTexture?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;const e=!0===t._useLegacyLights?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*e,n(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(e,n){n.color.getRGB(e.fogColor.value,er(t)),n.isFog?(e.fogNear.value=n.near,e.fogFar.value=n.far):n.isFogExp2&&(e.fogDensity.value=n.density)},refreshMaterialUniforms:function(t,r,s,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(t,r):r.isMeshToonMaterial?(i(t,r),function(t,e){e.gradientMap&&(t.gradientMap.value=e.gradientMap)}(t,r)):r.isMeshPhongMaterial?(i(t,r),function(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4)}(t,r)):r.isMeshStandardMaterial?(i(t,r),function(t,i){t.metalness.value=i.metalness,i.metalnessMap&&(t.metalnessMap.value=i.metalnessMap,n(i.metalnessMap,t.metalnessMapTransform));t.roughness.value=i.roughness,i.roughnessMap&&(t.roughnessMap.value=i.roughnessMap,n(i.roughnessMap,t.roughnessMapTransform));const r=e.get(i).envMap;r&&(t.envMapIntensity.value=i.envMapIntensity)}(t,r),r.isMeshPhysicalMaterial&&function(t,e,i){t.ior.value=e.ior,e.sheen>0&&(t.sheenColor.value.copy(e.sheenColor).multiplyScalar(e.sheen),t.sheenRoughness.value=e.sheenRoughness,e.sheenColorMap&&(t.sheenColorMap.value=e.sheenColorMap,n(e.sheenColorMap,t.sheenColorMapTransform)),e.sheenRoughnessMap&&(t.sheenRoughnessMap.value=e.sheenRoughnessMap,n(e.sheenRoughnessMap,t.sheenRoughnessMapTransform)));e.clearcoat>0&&(t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.clearcoatMap&&(t.clearcoatMap.value=e.clearcoatMap,n(e.clearcoatMap,t.clearcoatMapTransform)),e.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=e.clearcoatRoughnessMap,n(e.clearcoatRoughnessMap,t.clearcoatRoughnessMapTransform)),e.clearcoatNormalMap&&(t.clearcoatNormalMap.value=e.clearcoatNormalMap,n(e.clearcoatNormalMap,t.clearcoatNormalMapTransform),t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),e.side===a&&t.clearcoatNormalScale.value.negate()));e.iridescence>0&&(t.iridescence.value=e.iridescence,t.iridescenceIOR.value=e.iridescenceIOR,t.iridescenceThicknessMinimum.value=e.iridescenceThicknessRange[0],t.iridescenceThicknessMaximum.value=e.iridescenceThicknessRange[1],e.iridescenceMap&&(t.iridescenceMap.value=e.iridescenceMap,n(e.iridescenceMap,t.iridescenceMapTransform)),e.iridescenceThicknessMap&&(t.iridescenceThicknessMap.value=e.iridescenceThicknessMap,n(e.iridescenceThicknessMap,t.iridescenceThicknessMapTransform)));e.transmission>0&&(t.transmission.value=e.transmission,t.transmissionSamplerMap.value=i.texture,t.transmissionSamplerSize.value.set(i.width,i.height),e.transmissionMap&&(t.transmissionMap.value=e.transmissionMap,n(e.transmissionMap,t.transmissionMapTransform)),t.thickness.value=e.thickness,e.thicknessMap&&(t.thicknessMap.value=e.thicknessMap,n(e.thicknessMap,t.thicknessMapTransform)),t.attenuationDistance.value=e.attenuationDistance,t.attenuationColor.value.copy(e.attenuationColor));e.anisotropy>0&&(t.anisotropyVector.value.set(e.anisotropy*Math.cos(e.anisotropyRotation),e.anisotropy*Math.sin(e.anisotropyRotation)),e.anisotropyMap&&(t.anisotropyMap.value=e.anisotropyMap,n(e.anisotropyMap,t.anisotropyMapTransform)));t.specularIntensity.value=e.specularIntensity,t.specularColor.value.copy(e.specularColor),e.specularColorMap&&(t.specularColorMap.value=e.specularColorMap,n(e.specularColorMap,t.specularColorMapTransform));e.specularIntensityMap&&(t.specularIntensityMap.value=e.specularIntensityMap,n(e.specularIntensityMap,t.specularIntensityMapTransform))}(t,r,l)):r.isMeshMatcapMaterial?(i(t,r),function(t,e){e.matcap&&(t.matcap.value=e.matcap)}(t,r)):r.isMeshDepthMaterial?i(t,r):r.isMeshDistanceMaterial?(i(t,r),function(t,n){const i=e.get(n).light;t.referencePosition.value.setFromMatrixPosition(i.matrixWorld),t.nearDistance.value=i.shadow.camera.near,t.farDistance.value=i.shadow.camera.far}(t,r)):r.isMeshNormalMaterial?i(t,r):r.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform))}(t,r),r.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(t,r)):r.isPointsMaterial?function(t,e,i,r){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*i,t.scale.value=.5*r,e.map&&(t.map.value=e.map,n(e.map,t.uvTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r,s,o):r.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r):r.isShadowMaterial?(t.color.value.copy(r.color),t.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Qa(t,e,n,i){let r={},s={},a=[];const o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(t,e,n,i){const r=t.value,s=e+"_"+n;if(void 0===i[s])return i[s]="number"==typeof r||"boolean"==typeof r?r:r.clone(),!0;{const t=i[s];if("number"==typeof r||"boolean"==typeof r){if(t!==r)return i[s]=r,!0}else if(!1===t.equals(r))return t.copy(r),!0}return!1}function c(t){const e={boundary:0,storage:0};return"number"==typeof t||"boolean"==typeof t?(e.boundary=4,e.storage=4):t.isVector2?(e.boundary=8,e.storage=8):t.isVector3||t.isColor?(e.boundary=16,e.storage=12):t.isVector4?(e.boundary=16,e.storage=16):t.isMatrix3?(e.boundary=48,e.storage=48):t.isMatrix4?(e.boundary=64,e.storage=64):t.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",t),e}function h(e){const n=e.target;n.removeEventListener("dispose",h);const i=a.indexOf(n.__bindingPointIndex);a.splice(i,1),t.deleteBuffer(r[n.id]),delete r[n.id],delete s[n.id]}return{bind:function(t,e){const n=e.program;i.uniformBlockBinding(t,n)},update:function(n,u){let d=r[n.id];void 0===d&&(!function(t){const e=t.uniforms;let n=0;const i=16;for(let t=0,r=e.length;t<r;t++){const r=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0,e=r.length;t<e;t++){const e=r[t],s=Array.isArray(e.value)?e.value:[e.value];for(let t=0,r=s.length;t<r;t++){const r=c(s[t]),a=n%i;0!==a&&i-a<r.boundary&&(n+=i-a),e.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),e.__offset=n,n+=r.storage}}}const r=n%i;r>0&&(n+=i-r);t.__size=n,t.__cache={}}(n),d=function(e){const n=function(){for(let t=0;t<o;t++)if(-1===a.indexOf(t))return a.push(t),t;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();e.__bindingPointIndex=n;const i=t.createBuffer(),r=e.__size,s=e.usage;return t.bindBuffer(t.UNIFORM_BUFFER,i),t.bufferData(t.UNIFORM_BUFFER,r,s),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,n,i),i}(n),r[n.id]=d,n.addEventListener("dispose",h));const p=u.program;i.updateUBOMapping(n,p);const m=e.render.frame;s[n.id]!==m&&(!function(e){const n=r[e.id],i=e.uniforms,s=e.__cache;t.bindBuffer(t.UNIFORM_BUFFER,n);for(let e=0,n=i.length;e<n;e++){const n=Array.isArray(i[e])?i[e]:[i[e]];for(let i=0,r=n.length;i<r;i++){const r=n[i];if(!0===l(r,e,i,s)){const e=r.__offset,n=Array.isArray(r.value)?r.value:[r.value];let i=0;for(let s=0;s<n.length;s++){const a=n[s],o=c(a);"number"==typeof a||"boolean"==typeof a?(r.__data[0]=a,t.bufferSubData(t.UNIFORM_BUFFER,e+i,r.__data)):a.isMatrix3?(r.__data[0]=a.elements[0],r.__data[1]=a.elements[1],r.__data[2]=a.elements[2],r.__data[3]=0,r.__data[4]=a.elements[3],r.__data[5]=a.elements[4],r.__data[6]=a.elements[5],r.__data[7]=0,r.__data[8]=a.elements[6],r.__data[9]=a.elements[7],r.__data[10]=a.elements[8],r.__data[11]=0):(a.toArray(r.__data,i),i+=o.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,e,r.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}(n),s[n.id]=m)},dispose:function(){for(const e in r)t.deleteBuffer(r[e]);a=[],r={},s={}}}}class to{constructor(t={}){const{canvas:n=Me(),context:i=null,depth:r=!0,stencil:o=!0,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1}=t;let f;this.isWebGLRenderer=!0,f=null!==i?i.getContextAttributes().alpha:l;const g=new Uint32Array(4),_=new Int32Array(4);let v=null,x=null;const y=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=p,this.toneMappingExposure=1;const S=this;let b=!1,T=0,E=0,w=null,A=-1,R=null;const C=new Be,L=new Be;let P=null;const I=new ci(0);let U=0,D=n.width,N=n.height,z=1,q=null,Y=null;const $=new Be(0,0,D,N),Q=new Be(0,0,D,N);let tt=!1;const et=new gr;let nt=!1,it=!1,rt=null;const st=new Mn,at=new me,ot=new We,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ct(){return null===w?z:1}let ht,ut,dt,pt,mt,ft,gt,_t,vt,xt,yt,Mt,St,bt,Tt,Et,wt,At,Rt,Ct,Lt,Pt,It,Ut,Dt=i;function Nt(t,e){for(let i=0;i<t.length;i++){const r=t[i],s=n.getContext(r,e);if(null!==s)return s}return null}try{const t={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${e}`),n.addEventListener("webglcontextlost",Bt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",Vt,!1),null===Dt){const e=["webgl2","webgl","experimental-webgl"];if(!0===S.isWebGL1Renderer&&e.shift(),Dt=Nt(e,t),null===Dt)throw Nt(e)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}"undefined"!=typeof WebGLRenderingContext&&Dt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),void 0===Dt.getShaderPrecisionFormat&&(Dt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}function Ot(){ht=new Yr(Dt),ut=new Ar(Dt,ht,t),ht.init(ut),Pt=new ja(Dt,ht,ut),dt=new Wa(Dt,ht,ut),pt=new Kr(Dt),mt=new La,ft=new Xa(Dt,ht,dt,mt,ut,Pt,pt),gt=new Cr(S),_t=new qr(S),vt=new vr(Dt,ut),It=new Er(Dt,ht,vt,ut),xt=new Zr(Dt,vt,pt,It),yt=new es(Dt,xt,vt,pt),Rt=new ts(Dt,ut,ft),Et=new Rr(mt),Mt=new Ca(S,gt,_t,ht,ut,It,Et),St=new $a(S,mt),bt=new Da,Tt=new Ga(ht,ut),At=new Tr(S,gt,_t,dt,yt,f,h),wt=new ka(S,yt,ut),Ut=new Qa(Dt,pt,ut,dt),Ct=new wr(Dt,ht,pt,ut),Lt=new Jr(Dt,ht,pt,ut),pt.programs=Mt.programs,S.capabilities=ut,S.extensions=ht,S.properties=mt,S.renderLists=bt,S.shadowMap=wt,S.state=dt,S.info=pt}Ot();const Ft=new Ka(S,Dt);function Bt(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const t=pt.autoReset,e=wt.enabled,n=wt.autoUpdate,i=wt.needsUpdate,r=wt.type;Ot(),pt.autoReset=t,wt.enabled=e,wt.autoUpdate=n,wt.needsUpdate=i,wt.type=r}function Vt(t){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",t.statusMessage)}function kt(t){const e=t.target;e.removeEventListener("dispose",kt),function(t){(function(t){const e=mt.get(t).programs;void 0!==e&&(e.forEach((function(t){Mt.releaseProgram(t)})),t.isShaderMaterial&&Mt.releaseShaderCache(t))})(t),mt.remove(t)}(e)}function Wt(t,e,n){!0===t.transparent&&2===t.side&&!1===t.forceSinglePass?(t.side=a,t.needsUpdate=!0,Qt(t,e,n),t.side=s,t.needsUpdate=!0,Qt(t,e,n),t.side=2):Qt(t,e,n)}this.xr=Ft,this.getContext=function(){return Dt},this.getContextAttributes=function(){return Dt.getContextAttributes()},this.forceContextLoss=function(){const t=ht.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){const t=ht.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(t){void 0!==t&&(z=t,this.setSize(D,N,!1))},this.getSize=function(t){return t.set(D,N)},this.setSize=function(t,e,i=!0){Ft.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(D=t,N=e,n.width=Math.floor(t*z),n.height=Math.floor(e*z),!0===i&&(n.style.width=t+"px",n.style.height=e+"px"),this.setViewport(0,0,t,e))},this.getDrawingBufferSize=function(t){return t.set(D*z,N*z).floor()},this.setDrawingBufferSize=function(t,e,i){D=t,N=e,z=i,n.width=Math.floor(t*i),n.height=Math.floor(e*i),this.setViewport(0,0,t,e)},this.getCurrentViewport=function(t){return t.copy(C)},this.getViewport=function(t){return t.copy($)},this.setViewport=function(t,e,n,i){t.isVector4?$.set(t.x,t.y,t.z,t.w):$.set(t,e,n,i),dt.viewport(C.copy($).multiplyScalar(z).floor())},this.getScissor=function(t){return t.copy(Q)},this.setScissor=function(t,e,n,i){t.isVector4?Q.set(t.x,t.y,t.z,t.w):Q.set(t,e,n,i),dt.scissor(L.copy(Q).multiplyScalar(z).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(t){dt.setScissorTest(tt=t)},this.setOpaqueSort=function(t){q=t},this.setTransparentSort=function(t){Y=t},this.getClearColor=function(t){return t.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(t=!0,e=!0,n=!0){let i=0;if(t){let t=!1;if(null!==w){const e=w.texture.format;t=e===K||e===J||e===Z}if(t){const t=w.texture.type,e=t===F||t===G||t===B||t===X||t===k||t===W,n=At.getClearColor(),i=At.getClearAlpha(),r=n.r,s=n.g,a=n.b;e?(g[0]=r,g[1]=s,g[2]=a,g[3]=i,Dt.clearBufferuiv(Dt.COLOR,0,g)):(_[0]=r,_[1]=s,_[2]=a,_[3]=i,Dt.clearBufferiv(Dt.COLOR,0,_))}else i|=Dt.COLOR_BUFFER_BIT}e&&(i|=Dt.DEPTH_BUFFER_BIT),n&&(i|=Dt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Dt.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Bt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",Vt,!1),bt.dispose(),Tt.dispose(),mt.dispose(),gt.dispose(),_t.dispose(),yt.dispose(),It.dispose(),Ut.dispose(),Mt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",jt),Ft.removeEventListener("sessionend",qt),rt&&(rt.dispose(),rt=null),Yt.stop()},this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=lt);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=function(t,e,n,i,r){!0!==e.isScene&&(e=lt);ft.resetTextureUnits();const s=e.fog,a=i.isMeshStandardMaterial?e.environment:null,o=null===w?S.outputColorSpace:!0===w.isXRRenderTarget?w.texture.colorSpace:Ht,l=(i.isMeshStandardMaterial?_t:gt).get(i.envMap||a),c=!0===i.vertexColors&&!!n.attributes.color&&4===n.attributes.color.itemSize,h=!!n.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),u=!!n.morphAttributes.position,d=!!n.morphAttributes.normal,m=!!n.morphAttributes.color;let f=p;i.toneMapped&&(null!==w&&!0!==w.isXRRenderTarget||(f=S.toneMapping));const g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=void 0!==g?g.length:0,v=mt.get(i),y=x.state.lights;if(!0===nt&&(!0===it||t!==R)){const e=t===R&&i.id===A;Et.setState(i,t,e)}let M=!1;i.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||v.outputColorSpace!==o||r.isBatchedMesh&&!1===v.batching?M=!0:r.isBatchedMesh||!0!==v.batching?r.isInstancedMesh&&!1===v.instancing?M=!0:r.isInstancedMesh||!0!==v.instancing?r.isSkinnedMesh&&!1===v.skinning?M=!0:r.isSkinnedMesh||!0!==v.skinning?r.isInstancedMesh&&!0===v.instancingColor&&null===r.instanceColor||r.isInstancedMesh&&!1===v.instancingColor&&null!==r.instanceColor||v.envMap!==l||!0===i.fog&&v.fog!==s?M=!0:void 0===v.numClippingPlanes||v.numClippingPlanes===Et.numPlanes&&v.numIntersection===Et.numIntersection?(v.vertexAlphas!==c||v.vertexTangents!==h||v.morphTargets!==u||v.morphNormals!==d||v.morphColors!==m||v.toneMapping!==f||!0===ut.isWebGL2&&v.morphTargetsCount!==_)&&(M=!0):M=!0:M=!0:M=!0:M=!0:(M=!0,v.__version=i.version);let b=v.currentProgram;!0===M&&(b=Qt(i,e,r));let T=!1,E=!1,C=!1;const L=b.getUniforms(),P=v.uniforms;dt.useProgram(b.program)&&(T=!0,E=!0,C=!0);i.id!==A&&(A=i.id,E=!0);if(T||R!==t){L.setValue(Dt,"projectionMatrix",t.projectionMatrix),L.setValue(Dt,"viewMatrix",t.matrixWorldInverse);const e=L.map.cameraPosition;void 0!==e&&e.setValue(Dt,ot.setFromMatrixPosition(t.matrixWorld)),ut.logarithmicDepthBuffer&&L.setValue(Dt,"logDepthBufFC",2/(Math.log(t.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&L.setValue(Dt,"isOrthographic",!0===t.isOrthographicCamera),R!==t&&(R=t,E=!0,C=!0)}if(r.isSkinnedMesh){L.setOptional(Dt,r,"bindMatrix"),L.setOptional(Dt,r,"bindMatrixInverse");const t=r.skeleton;t&&(ut.floatVertexTextures?(null===t.boneTexture&&t.computeBoneTexture(),L.setValue(Dt,"boneTexture",t.boneTexture,ft)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}r.isBatchedMesh&&(L.setOptional(Dt,r,"batchingTexture"),L.setValue(Dt,"batchingTexture",r._matricesTexture,ft));const I=n.morphAttributes;(void 0!==I.position||void 0!==I.normal||void 0!==I.color&&!0===ut.isWebGL2)&&Rt.update(r,n,b);(E||v.receiveShadow!==r.receiveShadow)&&(v.receiveShadow=r.receiveShadow,L.setValue(Dt,"receiveShadow",r.receiveShadow));i.isMeshGouraudMaterial&&null!==i.envMap&&(P.envMap.value=l,P.flipEnvMap.value=l.isCubeTexture&&!1===l.isRenderTargetTexture?-1:1);E&&(L.setValue(Dt,"toneMappingExposure",S.toneMappingExposure),v.needsLights&&(D=C,(U=P).ambientLightColor.needsUpdate=D,U.lightProbe.needsUpdate=D,U.directionalLights.needsUpdate=D,U.directionalLightShadows.needsUpdate=D,U.pointLights.needsUpdate=D,U.pointLightShadows.needsUpdate=D,U.spotLights.needsUpdate=D,U.spotLightShadows.needsUpdate=D,U.rectAreaLights.needsUpdate=D,U.hemisphereLights.needsUpdate=D),s&&!0===i.fog&&St.refreshFogUniforms(P,s),St.refreshMaterialUniforms(P,i,z,N,rt),oa.upload(Dt,te(v),P,ft));var U,D;i.isShaderMaterial&&!0===i.uniformsNeedUpdate&&(oa.upload(Dt,te(v),P,ft),i.uniformsNeedUpdate=!1);i.isSpriteMaterial&&L.setValue(Dt,"center",r.center);if(L.setValue(Dt,"modelViewMatrix",r.modelViewMatrix),L.setValue(Dt,"normalMatrix",r.normalMatrix),L.setValue(Dt,"modelMatrix",r.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){const t=i.uniformsGroups;for(let e=0,n=t.length;e<n;e++)if(ut.isWebGL2){const n=t[e];Ut.update(n,b),Ut.bind(n,b)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return b}(t,e,n,i,r);dt.setMaterial(i,a);let l=n.index,c=1;if(!0===i.wireframe){if(l=xt.getWireframeAttribute(n),void 0===l)return;c=2}const h=n.drawRange,u=n.attributes.position;let d=h.start*c,m=(h.start+h.count)*c;null!==s&&(d=Math.max(d,s.start*c),m=Math.min(m,(s.start+s.count)*c)),null!==l?(d=Math.max(d,0),m=Math.min(m,l.count)):null!=u&&(d=Math.max(d,0),m=Math.min(m,u.count));const f=m-d;if(f<0||f===1/0)return;let g;It.setup(r,i,o,n,l);let _=Ct;if(null!==l&&(g=vt.get(l),_=Lt,_.setIndex(g)),r.isMesh)!0===i.wireframe?(dt.setLineWidth(i.wireframeLinewidth*ct()),_.setMode(Dt.LINES)):_.setMode(Dt.TRIANGLES);else if(r.isLine){let t=i.linewidth;void 0===t&&(t=1),dt.setLineWidth(t*ct()),r.isLineSegments?_.setMode(Dt.LINES):r.isLineLoop?_.setMode(Dt.LINE_LOOP):_.setMode(Dt.LINE_STRIP)}else r.isPoints?_.setMode(Dt.POINTS):r.isSprite&&_.setMode(Dt.TRIANGLES);if(r.isBatchedMesh)_.renderMultiDraw(r._multiDrawStarts,r._multiDrawCounts,r._multiDrawCount);else if(r.isInstancedMesh)_.renderInstances(d,f,r.count);else if(n.isInstancedBufferGeometry){const t=void 0!==n._maxInstanceCount?n._maxInstanceCount:1/0,e=Math.min(n.instanceCount,t);_.renderInstances(d,f,e)}else _.render(d,f)},this.compile=function(t,e,n=null){null===n&&(n=t),x=Tt.get(n),x.init(),M.push(x),n.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),t!==n&&t.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),x.setupLights(S._useLegacyLights);const i=new Set;return t.traverse((function(t){const e=t.material;if(e)if(Array.isArray(e))for(let r=0;r<e.length;r++){const s=e[r];Wt(s,n,t),i.add(s)}else Wt(e,n,t),i.add(e)})),M.pop(),x=null,i},this.compileAsync=function(t,e,n=null){const i=this.compile(t,e,n);return new Promise((e=>{function n(){i.forEach((function(t){mt.get(t).currentProgram.isReady()&&i.delete(t)})),0!==i.size?setTimeout(n,10):e(t)}null!==ht.get("KHR_parallel_shader_compile")?n():setTimeout(n,10)}))};let Xt=null;function jt(){Yt.stop()}function qt(){Yt.start()}const Yt=new _r;function Zt(t,e,n,i){if(!1===t.visible)return;if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)x.pushLight(t),t.castShadow&&x.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||et.intersectsSprite(t)){i&&ot.setFromMatrixPosition(t.matrixWorld).applyMatrix4(st);const e=yt.update(t),r=t.material;r.visible&&v.push(t,e,r,n,ot.z,null)}}else if((t.isMesh||t.isLine||t.isPoints)&&(!t.frustumCulled||et.intersectsObject(t))){const e=yt.update(t),r=t.material;if(i&&(void 0!==t.boundingSphere?(null===t.boundingSphere&&t.computeBoundingSphere(),ot.copy(t.boundingSphere.center)):(null===e.boundingSphere&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(t.matrixWorld).applyMatrix4(st)),Array.isArray(r)){const i=e.groups;for(let s=0,a=i.length;s<a;s++){const a=i[s],o=r[a.materialIndex];o&&o.visible&&v.push(t,e,o,n,ot.z,a)}}else r.visible&&v.push(t,e,r,n,ot.z,null)}const r=t.children;for(let t=0,s=r.length;t<s;t++)Zt(r[t],e,n,i)}function Jt(t,e,n,i){const r=t.opaque,s=t.transmissive,o=t.transparent;x.setupLightsView(n),!0===nt&&Et.setGlobalState(S.clippingPlanes,n),s.length>0&&function(t,e,n,i){const r=!0===n.isScene?n.overrideMaterial:null;if(null!==r)return;const s=ut.isWebGL2;null===rt&&(rt=new Ge(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")?V:F,minFilter:O,samples:s?4:0}));S.getDrawingBufferSize(at),s?rt.setSize(at.x,at.y):rt.setSize(he(at.x),he(at.y));const o=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(I),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5);S.clear();const l=S.toneMapping;S.toneMapping=p,Kt(t,n,i),ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt);let c=!1;for(let t=0,r=e.length;t<r;t++){const r=e[t],s=r.object,o=r.geometry,l=r.material,h=r.group;if(2===l.side&&s.layers.test(i.layers)){const t=l.side;l.side=a,l.needsUpdate=!0,$t(s,n,i,o,l,h),l.side=t,l.needsUpdate=!0,c=!0}}!0===c&&(ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt));S.setRenderTarget(o),S.setClearColor(I,U),S.toneMapping=l}(r,s,e,n),i&&dt.viewport(C.copy(i)),r.length>0&&Kt(r,e,n),s.length>0&&Kt(s,e,n),o.length>0&&Kt(o,e,n),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Kt(t,e,n){const i=!0===e.isScene?e.overrideMaterial:null;for(let r=0,s=t.length;r<s;r++){const s=t[r],a=s.object,o=s.geometry,l=null===i?s.material:i,c=s.group;a.layers.test(n.layers)&&$t(a,e,n,o,l,c)}}function $t(t,e,n,i,r,o){t.onBeforeRender(S,e,n,i,r,o),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),r.onBeforeRender(S,e,n,i,t,o),!0===r.transparent&&2===r.side&&!1===r.forceSinglePass?(r.side=a,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=s,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=2):S.renderBufferDirect(n,e,i,r,t,o),t.onAfterRender(S,e,n,i,r,o)}function Qt(t,e,n){!0!==e.isScene&&(e=lt);const i=mt.get(t),r=x.state.lights,s=x.state.shadowsArray,a=r.state.version,o=Mt.getParameters(t,r.state,s,e,n),l=Mt.getProgramCacheKey(o);let c=i.programs;i.environment=t.isMeshStandardMaterial?e.environment:null,i.fog=e.fog,i.envMap=(t.isMeshStandardMaterial?_t:gt).get(t.envMap||i.environment),void 0===c&&(t.addEventListener("dispose",kt),c=new Map,i.programs=c);let h=c.get(l);if(void 0!==h){if(i.currentProgram===h&&i.lightsStateVersion===a)return ee(t,o),h}else o.uniforms=Mt.getUniforms(t),t.onBuild(n,o,S),t.onBeforeCompile(o,S),h=Mt.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;return(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(u.clippingPlanes=Et.uniform),ee(t,o),i.needsLights=function(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&!0===t.lights}(t),i.lightsStateVersion=a,i.needsLights&&(u.ambientLightColor.value=r.state.ambient,u.lightProbe.value=r.state.probe,u.directionalLights.value=r.state.directional,u.directionalLightShadows.value=r.state.directionalShadow,u.spotLights.value=r.state.spot,u.spotLightShadows.value=r.state.spotShadow,u.rectAreaLights.value=r.state.rectArea,u.ltc_1.value=r.state.rectAreaLTC1,u.ltc_2.value=r.state.rectAreaLTC2,u.pointLights.value=r.state.point,u.pointLightShadows.value=r.state.pointShadow,u.hemisphereLights.value=r.state.hemi,u.directionalShadowMap.value=r.state.directionalShadowMap,u.directionalShadowMatrix.value=r.state.directionalShadowMatrix,u.spotShadowMap.value=r.state.spotShadowMap,u.spotLightMatrix.value=r.state.spotLightMatrix,u.spotLightMap.value=r.state.spotLightMap,u.pointShadowMap.value=r.state.pointShadowMap,u.pointShadowMatrix.value=r.state.pointShadowMatrix),i.currentProgram=h,i.uniformsList=null,h}function te(t){if(null===t.uniformsList){const e=t.currentProgram.getUniforms();t.uniformsList=oa.seqWithValue(e.seq,t.uniforms)}return t.uniformsList}function ee(t,e){const n=mt.get(t);n.outputColorSpace=e.outputColorSpace,n.batching=e.batching,n.instancing=e.instancing,n.instancingColor=e.instancingColor,n.skinning=e.skinning,n.morphTargets=e.morphTargets,n.morphNormals=e.morphNormals,n.morphColors=e.morphColors,n.morphTargetsCount=e.morphTargetsCount,n.numClippingPlanes=e.numClippingPlanes,n.numIntersection=e.numClipIntersection,n.vertexAlphas=e.vertexAlphas,n.vertexTangents=e.vertexTangents,n.toneMapping=e.toneMapping}Yt.setAnimationLoop((function(t){Xt&&Xt(t)})),"undefined"!=typeof self&&Yt.setContext(self),this.setAnimationLoop=function(t){Xt=t,Ft.setAnimationLoop(t),null===t?Yt.stop():Yt.start()},Ft.addEventListener("sessionstart",jt),Ft.addEventListener("sessionend",qt),this.render=function(t,e){if(void 0!==e&&!0!==e.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===b)return;!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),null===e.parent&&!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),!0===Ft.enabled&&!0===Ft.isPresenting&&(!0===Ft.cameraAutoUpdate&&Ft.updateCamera(e),e=Ft.getCamera()),!0===t.isScene&&t.onBeforeRender(S,t,e,w),x=Tt.get(t,M.length),x.init(),M.push(x),st.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),et.setFromProjectionMatrix(st),it=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,it),v=bt.get(t,y.length),v.init(),y.push(v),Zt(t,e,0,S.sortObjects),v.finish(),!0===S.sortObjects&&v.sort(q,Y),this.info.render.frame++,!0===nt&&Et.beginShadows();const n=x.state.shadowsArray;if(wt.render(n,t,e),!0===nt&&Et.endShadows(),!0===this.info.autoReset&&this.info.reset(),At.render(v,t),x.setupLights(S._useLegacyLights),e.isArrayCamera){const n=e.cameras;for(let e=0,i=n.length;e<i;e++){const i=n[e];Jt(v,t,i,i.viewport)}}else Jt(v,t,e);null!==w&&(ft.updateMultisampleRenderTarget(w),ft.updateRenderTargetMipmap(w)),!0===t.isScene&&t.onAfterRender(S,t,e),It.resetDefaultState(),A=-1,R=null,M.pop(),x=M.length>0?M[M.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(t,e,n){mt.get(t.texture).__webglTexture=e,mt.get(t.depthTexture).__webglTexture=n;const i=mt.get(t);i.__hasExternalTextures=!0,i.__hasExternalTextures&&(i.__autoAllocateDepthBuffer=void 0===n,i.__autoAllocateDepthBuffer||!0===ht.has("WEBGL_multisampled_render_to_texture")&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),i.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(t,e){const n=mt.get(t);n.__webglFramebuffer=e,n.__useDefaultFramebuffer=void 0===e},this.setRenderTarget=function(t,e=0,n=0){w=t,T=e,E=n;let i=!0,r=null,s=!1,a=!1;if(t){const o=mt.get(t);void 0!==o.__useDefaultFramebuffer?(dt.bindFramebuffer(Dt.FRAMEBUFFER,null),i=!1):void 0===o.__webglFramebuffer?ft.setupRenderTarget(t):o.__hasExternalTextures&&ft.rebindTextures(t,mt.get(t.texture).__webglTexture,mt.get(t.depthTexture).__webglTexture);const l=t.texture;(l.isData3DTexture||l.isDataArrayTexture||l.isCompressedArrayTexture)&&(a=!0);const c=mt.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(r=Array.isArray(c[e])?c[e][n]:c[e],s=!0):r=ut.isWebGL2&&t.samples>0&&!1===ft.useMultisampledRTT(t)?mt.get(t).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,C.copy(t.viewport),L.copy(t.scissor),P=t.scissorTest}else C.copy($).multiplyScalar(z).floor(),L.copy(Q).multiplyScalar(z).floor(),P=tt;if(dt.bindFramebuffer(Dt.FRAMEBUFFER,r)&&ut.drawBuffers&&i&&dt.drawBuffers(t,r),dt.viewport(C),dt.scissor(L),dt.setScissorTest(P),s){const i=mt.get(t.texture);Dt.framebufferTexture2D(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,Dt.TEXTURE_CUBE_MAP_POSITIVE_X+e,i.__webglTexture,n)}else if(a){const i=mt.get(t.texture),r=e||0;Dt.framebufferTextureLayer(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,i.__webglTexture,n||0,r)}A=-1},this.readRenderTargetPixels=function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=mt.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){dt.bindFramebuffer(Dt.FRAMEBUFFER,o);try{const a=t.texture,o=a.format,l=a.type;if(o!==j&&Pt.convert(o)!==Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");const c=l===V&&(ht.has("EXT_color_buffer_half_float")||ut.isWebGL2&&ht.has("EXT_color_buffer_float"));if(!(l===F||Pt.convert(l)===Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_TYPE)||l===H&&(ut.isWebGL2||ht.has("OES_texture_float")||ht.has("WEBGL_color_buffer_float"))||c))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r&&Dt.readPixels(e,n,i,r,Pt.convert(o),Pt.convert(l),s)}finally{const t=null!==w?mt.get(w).__webglFramebuffer:null;dt.bindFramebuffer(Dt.FRAMEBUFFER,t)}}},this.copyFramebufferToTexture=function(t,e,n=0){const i=Math.pow(2,-n),r=Math.floor(e.image.width*i),s=Math.floor(e.image.height*i);ft.setTexture2D(e,0),Dt.copyTexSubImage2D(Dt.TEXTURE_2D,n,0,0,t.x,t.y,r,s),dt.unbindTexture()},this.copyTextureToTexture=function(t,e,n,i=0){const r=e.image.width,s=e.image.height,a=Pt.convert(n.format),o=Pt.convert(n.type);ft.setTexture2D(n,0),Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,n.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,n.unpackAlignment),e.isDataTexture?Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,r,s,a,o,e.image.data):e.isCompressedTexture?Dt.compressedTexSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,e.mipmaps[0].width,e.mipmaps[0].height,a,e.mipmaps[0].data):Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,a,o,e.image),0===i&&n.generateMipmaps&&Dt.generateMipmap(Dt.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(t,e,n,i,r=0){if(S.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");const s=t.max.x-t.min.x+1,a=t.max.y-t.min.y+1,o=t.max.z-t.min.z+1,l=Pt.convert(i.format),c=Pt.convert(i.type);let h;if(i.isData3DTexture)ft.setTexture3D(i,0),h=Dt.TEXTURE_3D;else{if(!i.isDataArrayTexture&&!i.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ft.setTexture2DArray(i,0),h=Dt.TEXTURE_2D_ARRAY}Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,i.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,i.unpackAlignment);const u=Dt.getParameter(Dt.UNPACK_ROW_LENGTH),d=Dt.getParameter(Dt.UNPACK_IMAGE_HEIGHT),p=Dt.getParameter(Dt.UNPACK_SKIP_PIXELS),m=Dt.getParameter(Dt.UNPACK_SKIP_ROWS),f=Dt.getParameter(Dt.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[r]:n.image;Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,g.width),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,g.height),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,t.min.x),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,t.min.y),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,t.min.z),n.isDataTexture||n.isData3DTexture?Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g.data):n.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Dt.compressedTexSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,g.data)):Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g),Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,u),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,d),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,p),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,m),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,f),0===r&&i.generateMipmaps&&Dt.generateMipmap(h),dt.unbindTexture()},this.initTexture=function(t){t.isCubeTexture?ft.setTextureCube(t,0):t.isData3DTexture?ft.setTexture3D(t,0):t.isDataArrayTexture||t.isCompressedArrayTexture?ft.setTexture2DArray(t,0):ft.setTexture2D(t,0),dt.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,dt.reset(),It.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Vt?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===kt?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?Bt:Ft}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bt?Gt:Ht}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class eo extends to{}eo.prototype.isWebGL1Renderer=!0;class no{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ci(t),this.density=e}clone(){return new no(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class io{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ci(t),this.near=e,this.far=n}clone(){return new io(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ro extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return null!==this.fog&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),1!==this.backgroundIntensity&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class so{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=se()}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ao=new We;class oo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix4(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyNormalMatrix(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.transformDirection(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ue(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ue(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ue(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ue(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return new Mi(new this.array.constructor(t),this.itemSize,this.normalized)}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lo extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let co;const ho=new We,uo=new We,po=new We,mo=new me,fo=new me,go=new Mn,_o=new We,vo=new We,xo=new We,yo=new me,Mo=new me,So=new me;class bo extends jn{constructor(t=new lo){if(super(),this.isSprite=!0,this.type="Sprite",void 0===co){co=new Ii;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new so(t,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new oo(e,3,0,!1)),co.setAttribute("uv",new oo(e,2,3,!1))}this.geometry=co,this.material=t,this.center=new me(.5,.5)}raycast(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),go.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&uo.multiplyScalar(-po.z);const n=this.material.rotation;let i,r;0!==n&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;To(_o.set(-.5,-.5,0),po,s,uo,i,r),To(vo.set(.5,-.5,0),po,s,uo,i,r),To(xo.set(.5,.5,0),po,s,uo,i,r),yo.set(0,0),Mo.set(1,0),So.set(1,1);let a=t.ray.intersectTriangle(_o,vo,xo,!1,ho);if(null===a&&(To(vo.set(-.5,.5,0),po,s,uo,i,r),Mo.set(0,1),a=t.ray.intersectTriangle(_o,xo,vo,!1,ho),null===a))return;const o=t.ray.origin.distanceTo(ho);o<t.near||o>t.far||e.push({distance:o,point:ho.clone(),uv:ri.getInterpolation(ho,_o,vo,xo,yo,Mo,So,new me),face:null,object:this})}copy(t,e){return super.copy(t,e),void 0!==t.center&&this.center.copy(t.center),this.material=t.material,this}}function To(t,e,n,i,r,s){mo.subVectors(t,n).addScalar(.5).multiply(i),void 0!==r?(fo.x=s*mo.x-r*mo.y,fo.y=r*mo.x+s*mo.y):fo.copy(mo),t.copy(e),t.x+=fo.x,t.y+=fo.y,t.applyMatrix4(go)}const Eo=new We,wo=new We;class Ao extends jn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let t=0,n=e.length;t<n;t++){const n=e[t];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let i=e[n].distance;if(e[n].object.visible&&(i-=i*e[n].hysteresis),t<i)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Eo.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(Eo);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Eo.setFromMatrixPosition(t.matrixWorld),wo.setFromMatrixPosition(this.matrixWorld);const n=Eo.distanceTo(wo)/t.zoom;let i,r;for(e[0].object.visible=!0,i=1,r=e.length;i<r;i++){let t=e[i].distance;if(e[i].object.visible&&(t-=t*e[i].hysteresis),!(n>=t))break;e[i-1].object.visible=!1,e[i].object.visible=!0}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);!1===this.autoUpdate&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let t=0,i=n.length;t<i;t++){const i=n[t];e.object.levels.push({object:i.object.uuid,distance:i.distance,hysteresis:i.hysteresis})}return e}}const Ro=new We,Co=new Be,Lo=new Be,Po=new We,Io=new Mn,Uo=new We,Do=new dn,No=new Mn,Oo=new yn;class Fo extends Ji{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=y,this.bindMatrix=new Mn,this.bindMatrixInverse=new Mn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;null===this.boundingBox&&(this.boundingBox=new qe),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){const t=this.geometry;null===this.boundingSphere&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingSphere.expandByPoint(Uo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;void 0!==n&&(null===this.boundingSphere&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),!1!==t.ray.intersectsSphere(Do)&&(No.copy(i).invert(),Oo.copy(t.ray).applyMatrix4(No),null!==this.boundingBox&&!1===Oo.intersectsBox(this.boundingBox)||this._computeIntersections(t,e,Oo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===y?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Co.fromBufferAttribute(i.attributes.skinIndex,t),Lo.fromBufferAttribute(i.attributes.skinWeight,t),Ro.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let t=0;t<4;t++){const i=Lo.getComponent(t);if(0!==i){const r=Co.getComponent(t);Io.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Po.copy(Ro).applyMatrix4(Io),i)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Bo extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zo extends Fe{constructor(t=null,e=1,n=1,i,r,s,a,o,l=1003,c=1003,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Go=new Mn,Ho=new Mn;class Vo{constructor(t=[],e=[]){this.uuid=se(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),0===e.length)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,e=this.bones.length;t<e;t++)this.boneInverses.push(new Mn)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const e=new Mn;this.bones[t]&&e.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&e.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let i=0,r=t.length;i<r;i++){const r=t[i]?t[i].matrixWorld:Ho;Go.multiplyMatrices(r,e[i]),Go.toArray(n,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new Vo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(4*this.bones.length);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new zo(e,t,t,j,H);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const i=t.bones[n];let r=e[i];void 0===r&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new Bo),this.bones.push(r),this.boneInverses.push((new Mn).fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const r=e[i];t.bones.push(r.uuid);const s=n[i];t.boneInverses.push(s.toArray())}return t}}class ko extends Mi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wo=new Mn,Xo=new Mn,jo=[],qo=new qe,Yo=new Mn,Zo=new Ji,Jo=new dn;class Ko extends Ji{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<n;t++)this.setMatrixAt(t,Yo)}computeBoundingBox(){const t=this.geometry,e=this.count;null===this.boundingBox&&(this.boundingBox=new qe),null===t.boundingBox&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),qo.copy(t.boundingBox).applyMatrix4(Wo),this.boundingBox.union(qo)}computeBoundingSphere(){const t=this.geometry,e=this.count;null===this.boundingSphere&&(this.boundingSphere=new dn),null===t.boundingSphere&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Jo.copy(t.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),null!==t.instanceColor&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,void 0!==Zo.material&&(null===this.boundingSphere&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),!1!==t.ray.intersectsSphere(Jo)))for(let r=0;r<i;r++){this.getMatrixAt(r,Wo),Xo.multiplyMatrices(n,Wo),Zo.matrixWorld=Xo,Zo.raycast(t,jo);for(let t=0,n=jo.length;t<n;t++){const n=jo[t];n.instanceId=r,n.object=this,e.push(n)}jo.length=0}}setColorAt(t,e){null===this.instanceColor&&(this.instanceColor=new ko(new Float32Array(3*this.instanceMatrix.count),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}function $o(t,e){return t.z-e.z}function Qo(t,e){return e.z-t.z}class tl{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e){const n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});const r=n[this.index];i.push(r),this.index++,r.start=t.start,r.count=t.count,r.z=e}reset(){this.list.length=0,this.index=0}}const el="batchId",nl=new Mn,il=new Mn,rl=new Mn,sl=new Mn,al=new gr,ol=new qe,ll=new dn,cl=new We,hl=new tl,ul=new Ji,dl=[];function pl(t,e,n=0){const i=e.itemSize;if(t.isInterleavedBufferAttribute||t.array.constructor!==e.array.constructor){const r=t.count;for(let s=0;s<r;s++)for(let r=0;r<i;r++)e.setComponent(s+n,r,t.getComponent(s,r))}else e.array.set(t.array,n*i);e.needsUpdate=!0}class ml extends Ji{get maxGeometryCount(){return this._maxGeometryCount}constructor(t,e,n=2*e,i){super(new Ii,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let t=Math.sqrt(4*this._maxGeometryCount);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new zo(e,t,t,j,H);this._matricesTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,r=this._maxIndexCount;if(!1===this._geometryInitialized){for(const i in t.attributes){const r=t.getAttribute(i),{array:s,itemSize:a,normalized:o}=r,l=new s.constructor(n*a),c=new r.constructor(l,a,o);c.setUsage(r.usage),e.setAttribute(i,c)}if(null!==t.getIndex()){const t=n>65536?new Uint32Array(r):new Uint16Array(r);e.setIndex(new Mi(t,1))}const s=i>65536?new Uint32Array(n):new Uint16Array(n);e.setAttribute(el,new Mi(s,1)),this._geometryInitialized=!0}}_validateGeometry(t){if(t.getAttribute(el))throw new Error(`BatchedMesh: Geometry cannot use attribute "${el}"`);const e=this.geometry;if(Boolean(t.getIndex())!==Boolean(e.getIndex()))throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(n===el)continue;if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this._geometryCount,e=this.boundingBox,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingBoxAt(i,ol).applyMatrix4(nl),e.union(ol))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this._geometryCount,e=this.boundingSphere,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingSphereAt(i,ll).applyMatrix4(nl),e.union(ll))}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let r=null;const s=this._reservedRanges,a=this._drawRanges,o=this._bounds;0!==this._geometryCount&&(r=s[s.length-1]),i.vertexCount=-1===e?t.getAttribute("position").count:e,i.vertexStart=null===r?0:r.vertexStart+r.vertexCount;const l=t.getIndex(),c=null!==l;if(c&&(i.indexCount=-1===n?l.count:n,i.indexStart=null===r?0:r.indexStart+r.indexCount),-1!==i.indexStart&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const h=this._visibility,u=this._active,d=this._matricesTexture,p=this._matricesTexture.image.data;h.push(!0),u.push(!0);const m=this._geometryCount;this._geometryCount++,rl.toArray(p,16*m),d.needsUpdate=!0,s.push(i),a.push({start:c?i.indexStart:i.vertexStart,count:-1}),o.push({boxInitialized:!1,box:new qe,sphereInitialized:!1,sphere:new dn});const f=this.geometry.getAttribute(el);for(let t=0;t<i.vertexCount;t++)f.setX(i.vertexStart+t,m);return f.needsUpdate=!0,this.setGeometryAt(m,t),m}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=null!==n.getIndex(),r=n.getIndex(),s=e.getIndex(),a=this._reservedRanges[t];if(i&&s.count>a.indexCount||e.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const o=a.vertexStart,l=a.vertexCount;for(const t in n.attributes){if(t===el)continue;const i=e.getAttribute(t),r=n.getAttribute(t);pl(i,r,o);const s=i.itemSize;for(let t=i.count,e=l;t<e;t++){const e=o+t;for(let t=0;t<s;t++)r.setComponent(e,t,0)}r.needsUpdate=!0}if(i){const t=a.indexStart;for(let e=0;e<s.count;e++)r.setX(t+e,o+s.getX(e));for(let e=s.count,n=a.indexCount;e<n;e++)r.setX(t+e,o);r.needsUpdate=!0}const c=this._bounds[t];null!==e.boundingBox?(c.box.copy(e.boundingBox),c.boxInitialized=!0):c.boxInitialized=!1,null!==e.boundingSphere?(c.sphere.copy(e.boundingSphere),c.sphereInitialized=!0):c.sphereInitialized=!1;const h=this._drawRanges[t],u=e.getAttribute("position");return h.count=i?s.count:u.count,this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._active;return t>=e.length||!1===e[t]||(e[t]=!1,this._visibilityChanged=!0),this}getBoundingBoxAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.box,r=this.geometry;if(!1===n.boxInitialized){i.makeEmpty();const e=r.index,s=r.attributes.position,a=this._drawRanges[t];for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),i.expandByPoint(cl.fromBufferAttribute(s,n))}n.boxInitialized=!0}return e.copy(i),e}getBoundingSphereAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.sphere,r=this.geometry;if(!1===n.sphereInitialized){i.makeEmpty(),this.getBoundingBoxAt(t,ol),ol.getCenter(i.center);const e=r.index,s=r.attributes.position,a=this._drawRanges[t];let o=0;for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),cl.fromBufferAttribute(s,n),o=Math.max(o,i.center.distanceToSquared(cl))}i.radius=Math.sqrt(o),n.sphereInitialized=!0}return e.copy(i),e}setMatrixAt(t,e){const n=this._active,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]||(e.toArray(r,16*t),i.needsUpdate=!0),this}getMatrixAt(t,e){const n=this._active,i=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]?null:e.fromArray(i,16*t)}setVisibleAt(t,e){const n=this._visibility,i=this._active;return t>=this._geometryCount||!1===i[t]||n[t]===e||(n[t]=e,this._visibilityChanged=!0),this}getVisibleAt(t){const e=this._visibility,n=this._active;return!(t>=this._geometryCount||!1===n[t])&&e[t]}raycast(t,e){const n=this._visibility,i=this._active,r=this._drawRanges,s=this._geometryCount,a=this.matrixWorld,o=this.geometry;ul.material=this.material,ul.geometry.index=o.index,ul.geometry.attributes=o.attributes,null===ul.geometry.boundingBox&&(ul.geometry.boundingBox=new qe),null===ul.geometry.boundingSphere&&(ul.geometry.boundingSphere=new dn);for(let o=0;o<s;o++){if(!n[o]||!i[o])continue;const s=r[o];ul.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(o,ul.matrixWorld).premultiply(a),this.getBoundingBoxAt(o,ul.geometry.boundingBox),this.getBoundingSphereAt(o,ul.geometry.boundingSphere),ul.raycast(t,dl);for(let t=0,n=dl.length;t<n;t++){const n=dl[t];n.object=this,n.batchId=o,e.push(n)}dl.length=0}ul.material=null,ul.geometry.index=null,ul.geometry.attributes={},ul.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=null!==t.boundingBox?t.boundingBox.clone():null,this.boundingSphere=null!==t.boundingSphere?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map((t=>({...t}))),this._reservedRanges=t._reservedRanges.map((t=>({...t}))),this._visibility=t._visibility.slice(),this._active=t._active.slice(),this._bounds=t._bounds.map((t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()}))),this._maxGeometryCount=t._maxGeometryCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const s=i.getIndex(),a=null===s?1:s.array.BYTES_PER_ELEMENT,o=this._visibility,l=this._multiDrawStarts,c=this._multiDrawCounts,h=this._drawRanges,u=this.perObjectFrustumCulled;u&&(sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),al.setFromProjectionMatrix(sl,t.isWebGPURenderer?Qt:$t));let d=0;if(this.sortObjects){il.copy(this.matrixWorld).invert(),cl.setFromMatrixPosition(n.matrixWorld).applyMatrix4(il);for(let t=0,e=o.length;t<e;t++)if(o[t]){this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl);let e=!1;if(u&&(e=!al.intersectsSphere(ll)),!e){const e=cl.distanceTo(ll.center);hl.push(h[t],e)}}const t=hl.list,e=this.customSort;null===e?t.sort(r.transparent?Qo:$o):e.call(this,t,n);for(let e=0,n=t.length;e<n;e++){const n=t[e];l[d]=n.start*a,c[d]=n.count,d++}hl.reset()}else for(let t=0,e=o.length;t<e;t++)if(o[t]){let e=!1;if(u&&(this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl),e=!al.intersectsSphere(ll)),!e){const e=h[t];l[d]=e.start*a,c[d]=e.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,s){this.onBeforeRender(t,null,i,r,s)}}class fl extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ci(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gl=new We,_l=new We,vl=new Mn,xl=new yn,yl=new dn;class Ml extends jn{constructor(t=new Ii,e=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[0];for(let t=1,i=e.count;t<i;t++)gl.fromBufferAttribute(e,t-1),_l.fromBufferAttribute(e,t),n[t]=n[t-1],n[t]+=gl.distanceTo(_l);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,!1===t.ray.intersectsSphere(yl))return;vl.copy(i).invert(),xl.copy(t.ray).applyMatrix4(vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=new We,c=new We,h=new We,u=new We,d=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(null!==p){for(let n=Math.max(0,s.start),i=Math.min(p.count,s.start+s.count)-1;n<i;n+=d){const i=p.getX(n),r=p.getX(n+1);l.fromBufferAttribute(m,i),c.fromBufferAttribute(m,r);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const s=t.ray.origin.distanceTo(u);s<t.near||s>t.far||e.push({distance:s,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}else{for(let n=Math.max(0,s.start),i=Math.min(m.count,s.start+s.count)-1;n<i;n+=d){l.fromBufferAttribute(m,n),c.fromBufferAttribute(m,n+1);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const i=t.ray.origin.distanceTo(u);i<t.near||i>t.far||e.push({distance:i,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}const Sl=new We,bl=new We;class Tl extends Ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[];for(let t=0,i=e.count;t<i;t+=2)Sl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,t+1),n[t]=0===t?0:n[t-1],n[t+1]=n[t]+Sl.distanceTo(bl);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class El extends Ml{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class wl extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Al=new Mn,Rl=new yn,Cl=new dn,Ll=new We;class Pl extends jn{constructor(t=new Ii,e=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,!1===t.ray.intersectsSphere(Cl))return;Al.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(Al);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,c=n.attributes.position;if(null!==l){for(let n=Math.max(0,s.start),r=Math.min(l.count,s.start+s.count);n<r;n++){const r=l.getX(n);Ll.fromBufferAttribute(c,r),Il(Ll,r,o,i,t,e,this)}}else{for(let n=Math.max(0,s.start),r=Math.min(c.count,s.start+s.count);n<r;n++)Ll.fromBufferAttribute(c,n),Il(Ll,n,o,i,t,e,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}function Il(t,e,n,i,r,s,a){const o=Rl.distanceSqToPoint(t);if(o<n){const n=new We;Rl.closestPointToPoint(t,n),n.applyMatrix4(i);const l=r.ray.origin.distanceTo(n);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:n,index:e,face:null,object:a})}}class Ul extends Fe{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Dl{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let s;s=e||t*n[r-1];let a,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(r-1);const c=n[i];return(i+(s-c)/(n[i+1]-c))/(r-1)}getTangent(t,e){const n=1e-4;let i=t-n,r=t+n;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new me:new We);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new We,i=[],r=[],s=[],a=new We,o=new Mn;for(let e=0;e<=t;e++){const n=e/t;i[e]=this.getTangentAt(n,new We)}r[0]=new We,s[0]=new We;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let e=1;e<=t;e++){if(r[e]=r[e-1].clone(),s[e]=s[e-1].clone(),a.crossVectors(i[e-1],i[e]),a.length()>Number.EPSILON){a.normalize();const t=Math.acos(ae(i[e-1].dot(i[e]),-1,1));r[e].applyMatrix4(o.makeRotationAxis(a,t))}s[e].crossVectors(i[e],r[e])}if(!0===e){let e=Math.acos(ae(r[0].dot(r[t]),-1,1));e/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(e=-e);for(let n=1;n<=t;n++)r[n].applyMatrix4(o.makeRotationAxis(i[n],e*n)),s[n].crossVectors(i[n],r[n])}return{tangents:i,normals:r,binormals:s}}clone(){return(new this.constructor).copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Nl extends Dl{constructor(t=0,e=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e){const n=e||new me,i=2*Math.PI;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),!0!==this.aClockwise||s||(r===i?r=-i:r-=i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(0!==this.aRotation){const t=Math.cos(this.aRotation),e=Math.sin(this.aRotation),n=o-this.aX,i=l-this.aY;o=n*t-i*e+this.aX,l=n*e+i*t+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ol extends Nl{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let t=0,e=0,n=0,i=0;function r(r,s,a,o){t=r,e=a,n=-3*r+3*s-2*a-o,i=2*r-2*s+a+o}return{initCatmullRom:function(t,e,n,i,s){r(e,n,s*(n-t),s*(i-e))},initNonuniformCatmullRom:function(t,e,n,i,s,a,o){let l=(e-t)/s-(n-t)/(s+a)+(n-e)/a,c=(n-e)/a-(i-e)/(a+o)+(i-n)/o;l*=a,c*=a,r(e,n,l,c)},calc:function(r){const s=r*r;return t+e*r+n*s+i*(s*r)}}}const Bl=new We,zl=new Fl,Gl=new Fl,Hl=new Fl;class Vl extends Dl{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new We){const n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:0===c&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=i[(l-1)%r]:(Bl.subVectors(i[0],i[1]).add(i[0]),a=Bl);const h=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(Bl.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=Bl),"centripetal"===this.curveType||"chordal"===this.curveType){const t="chordal"===this.curveType?.5:.25;let e=Math.pow(a.distanceToSquared(h),t),n=Math.pow(h.distanceToSquared(u),t),i=Math.pow(u.distanceToSquared(o),t);n<1e-4&&(n=1),e<1e-4&&(e=n),i<1e-4&&(i=n),zl.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,e,n,i),Gl.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,e,n,i),Hl.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,e,n,i)}else"catmullrom"===this.curveType&&(zl.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),Gl.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),Hl.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return n.set(zl.calc(c),Gl.calc(c),Hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new We).fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(t,e,n,i,r){const s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function Wl(t,e,n,i){return function(t,e){const n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,i)}function Xl(t,e,n,i,r){return function(t,e){const n=1-t;return n*n*n*e}(t,e)+function(t,e){const n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,i)+function(t,e){return t*t*t*e}(t,r)}class jl extends Dl{constructor(t=new me,e=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ql extends Dl{constructor(t=new We,e=new We,n=new We,i=new We){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y),Xl(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yl extends Dl{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends Dl{constructor(t=new We,e=new We){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new We){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new We){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends Dl{constructor(t=new me,e=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends Dl{constructor(t=new We,e=new We,n=new We){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y),Wl(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends Dl{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){const n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[0===s?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(kl(a,o.x,l.x,c.x,h.x),kl(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new me).fromArray(n))}return this}}var Ql=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Vl,CubicBezierCurve:jl,CubicBezierCurve3:ql,EllipseCurve:Nl,LineCurve:Yl,LineCurve3:Zl,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Kl,SplineCurve:$l});class tc extends Dl{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=!0===t.isVector2?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const t=i[r]-n,s=this.curves[r],a=s.getLength(),o=0===a?0:1-t/a;return s.getPointAt(o,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s.isEllipseCurve?2*t:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let t=0;t<o.length;t++){const i=o[t];n&&n.equals(i)||(e.push(i),n=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push((new Ql[n.type]).fromJSON(n))}return this}}class ec extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new me,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yl(this.currentPoint.clone(),new me(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Jl(this.currentPoint.clone(),new me(t,e),new me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){const a=new jl(this.currentPoint.clone(),new me(t,e),new me(n,i),new me(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $l(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,r,s,a,o),this}absellipse(t,e,n,i,r,s,a,o){const l=new Nl(t,e,n,i,r,s,a,o);if(this.curves.length>0){const t=l.getPoint(0);t.equals(this.currentPoint)||this.lineTo(t.x,t.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nc extends Ii{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,2*Math.PI);const r=[],s=[],a=[],o=[],l=[],c=1/e,h=new We,u=new me,d=new We,p=new We,m=new We;let f=0,g=0;for(let e=0;e<=t.length-1;e++)switch(e){case 0:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,m.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:o.push(m.x,m.y,m.z);break;default:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),o.push(d.x,d.y,d.z),m.copy(p)}for(let r=0;r<=e;r++){const d=n+r*c*i,p=Math.sin(d),m=Math.cos(d);for(let n=0;n<=t.length-1;n++){h.x=t[n].x*p,h.y=t[n].y,h.z=t[n].x*m,s.push(h.x,h.y,h.z),u.x=r/e,u.y=n/(t.length-1),a.push(u.x,u.y);const i=o[3*n+0]*p,c=o[3*n+1],d=o[3*n+0]*m;l.push(i,c,d)}}for(let n=0;n<e;n++)for(let e=0;e<t.length-1;e++){const i=e+n*t.length,s=i,a=i+t.length,o=i+t.length+1,l=i+1;r.push(s,a,l),r.push(o,l,a)}this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("uv",new Ti(a,2)),this.setAttribute("normal",new Ti(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.points,t.segments,t.phiStart,t.phiLength)}}class ic extends nc{constructor(t=1,e=1,n=4,i=8){const r=new ec;r.absarc(0,-e/2,t,1.5*Math.PI,0),r.absarc(0,e/2,t,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ic(t.radius,t.length,t.capSegments,t.radialSegments)}}class rc extends Ii{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],s=[],a=[],o=[],l=new We,c=new me;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let r=0,h=3;r<=e;r++,h+=3){const u=n+r/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,o.push(c.x,c.y)}for(let t=1;t<=e;t++)r.push(t,t+1,0);this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("normal",new Ti(a,3)),this.setAttribute("uv",new Ti(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sc extends Ii{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[];let p=0;const m=[],f=n/2;let g=0;function _(n){const r=p,s=new me,m=new We;let _=0;const v=!0===n?t:e,x=!0===n?1:-1;for(let t=1;t<=i;t++)h.push(0,f*x,0),u.push(0,x,0),d.push(.5,.5),p++;const y=p;for(let t=0;t<=i;t++){const e=t/i*o+a,n=Math.cos(e),r=Math.sin(e);m.x=v*r,m.y=f*x,m.z=v*n,h.push(m.x,m.y,m.z),u.push(0,x,0),s.x=.5*n+.5,s.y=.5*r*x+.5,d.push(s.x,s.y),p++}for(let t=0;t<i;t++){const e=r+t,i=y+t;!0===n?c.push(i,i+1,e):c.push(i+1,i,e),_+=3}l.addGroup(g,_,!0===n?1:2),g+=_}!function(){const s=new We,_=new We;let v=0;const x=(e-t)/n;for(let l=0;l<=r;l++){const c=[],g=l/r,v=g*(e-t)+t;for(let t=0;t<=i;t++){const e=t/i,r=e*o+a,l=Math.sin(r),m=Math.cos(r);_.x=v*l,_.y=-g*n+f,_.z=v*m,h.push(_.x,_.y,_.z),s.set(l,x,m).normalize(),u.push(s.x,s.y,s.z),d.push(e,1-g),c.push(p++)}m.push(c)}for(let t=0;t<i;t++)for(let e=0;e<r;e++){const n=m[e][t],i=m[e+1][t],r=m[e+1][t+1],s=m[e][t+1];c.push(n,i,s),c.push(i,r,s),v+=6}l.addGroup(g,v,0),g+=v}(),!1===s&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ac extends sc{constructor(t=1,e=1,n=32,i=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new ac(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oc extends Ii{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],s=[];function a(t,e,n,i){const r=i+1,s=[];for(let i=0;i<=r;i++){s[i]=[];const a=t.clone().lerp(n,i/r),o=e.clone().lerp(n,i/r),l=r-i;for(let t=0;t<=l;t++)s[i][t]=0===t&&i===r?a:a.clone().lerp(o,t/l)}for(let t=0;t<r;t++)for(let e=0;e<2*(r-t)-1;e++){const n=Math.floor(e/2);e%2==0?(o(s[t][n+1]),o(s[t+1][n]),o(s[t][n])):(o(s[t][n+1]),o(s[t+1][n+1]),o(s[t+1][n]))}}function o(t){r.push(t.x,t.y,t.z)}function l(e,n){const i=3*e;n.x=t[i+0],n.y=t[i+1],n.z=t[i+2]}function c(t,e,n,i){i<0&&1===t.x&&(s[e]=t.x-1),0===n.x&&0===n.z&&(s[e]=i/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}!function(t){const n=new We,i=new We,r=new We;for(let s=0;s<e.length;s+=3)l(e[s+0],n),l(e[s+1],i),l(e[s+2],r),a(n,i,r,t)}(i),function(t){const e=new We;for(let n=0;n<r.length;n+=3)e.x=r[n+0],e.y=r[n+1],e.z=r[n+2],e.normalize().multiplyScalar(t),r[n+0]=e.x,r[n+1]=e.y,r[n+2]=e.z}(n),function(){const t=new We;for(let n=0;n<r.length;n+=3){t.x=r[n+0],t.y=r[n+1],t.z=r[n+2];const i=h(t)/2/Math.PI+.5,a=(e=t,Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))/Math.PI+.5);s.push(i,1-a)}var e;(function(){const t=new We,e=new We,n=new We,i=new We,a=new me,o=new me,l=new me;for(let u=0,d=0;u<r.length;u+=9,d+=6){t.set(r[u+0],r[u+1],r[u+2]),e.set(r[u+3],r[u+4],r[u+5]),n.set(r[u+6],r[u+7],r[u+8]),a.set(s[d+0],s[d+1]),o.set(s[d+2],s[d+3]),l.set(s[d+4],s[d+5]),i.copy(t).add(e).add(n).divideScalar(3);const p=h(i);c(a,d+0,t,p),c(o,d+2,e,p),c(l,d+4,n,p)}})(),function(){for(let t=0;t<s.length;t+=6){const e=s[t+0],n=s[t+2],i=s[t+4],r=Math.max(e,n,i),a=Math.min(e,n,i);r>.9&&a<.1&&(e<.2&&(s[t+0]+=1),n<.2&&(s[t+2]+=1),i<.2&&(s[t+4]+=1))}}()}(),this.setAttribute("position",new Ti(r,3)),this.setAttribute("normal",new Ti(r.slice(),3)),this.setAttribute("uv",new Ti(s,2)),0===i?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.vertices,t.indices,t.radius,t.details)}}class lc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lc(t.radius,t.detail)}}const cc=new We,hc=new We,uc=new We,dc=new ri;class pc extends Ii{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},null!==t){const n=4,i=Math.pow(10,n),r=Math.cos(ie*e),s=t.getIndex(),a=t.getAttribute("position"),o=s?s.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u={},d=[];for(let t=0;t<o;t+=3){s?(l[0]=s.getX(t),l[1]=s.getX(t+1),l[2]=s.getX(t+2)):(l[0]=t,l[1]=t+1,l[2]=t+2);const{a:e,b:n,c:o}=dc;if(e.fromBufferAttribute(a,l[0]),n.fromBufferAttribute(a,l[1]),o.fromBufferAttribute(a,l[2]),dc.getNormal(uc),h[0]=`${Math.round(e.x*i)},${Math.round(e.y*i)},${Math.round(e.z*i)}`,h[1]=`${Math.round(n.x*i)},${Math.round(n.y*i)},${Math.round(n.z*i)}`,h[2]=`${Math.round(o.x*i)},${Math.round(o.y*i)},${Math.round(o.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let t=0;t<3;t++){const e=(t+1)%3,n=h[t],i=h[e],s=dc[c[t]],a=dc[c[e]],o=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(uc.dot(u[p].normal)<=r&&(d.push(s.x,s.y,s.z),d.push(a.x,a.y,a.z)),u[p]=null):o in u||(u[o]={index0:l[t],index1:l[e],normal:uc.clone()})}}for(const t in u)if(u[t]){const{index0:e,index1:n}=u[t];cc.fromBufferAttribute(a,e),hc.fromBufferAttribute(a,n),d.push(cc.x,cc.y,cc.z),d.push(hc.x,hc.y,hc.z)}this.setAttribute("position",new Ti(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class mc extends ec{constructor(t){super(t),this.uuid=se(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push((new ec).fromJSON(n))}return this}}const fc=function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=gc(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=function(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=gc(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Ac(c));for(r.sort(bc),s=0;s<r.length;s++)n=Tc(r[s],n);return n}(t,e,s,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let e=n;e<r;e+=n)u=t[e],d=t[e+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=0!==p?32767/p:0}return vc(s,a,n,o,l,p,0),a};function gc(t,e,n,i,r){let s,a;if(r===function(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}(t,e,n,i)>0)for(s=e;s<n;s+=i)a=Fc(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=Fc(s,t[s],t[s+1],a);return a&&Pc(a,a.next)&&(Bc(a),a=a.next),a}function _c(t,e){if(!t)return t;e||(e=t);let n,i=t;do{if(n=!1,i.steiner||!Pc(i,i.next)&&0!==Lc(i.prev,i,i.next))i=i.next;else{if(Bc(i),i=e=i.prev,i===i.next)break;n=!0}}while(n||i!==e);return e}function vc(t,e,n,i,r,s,a){if(!t)return;!a&&s&&function(t,e,n,i){let r=t;do{0===r.z&&(r.z=wc(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,function(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,i);e++);for(l=c;o>0||l>0&&i;)0!==o&&(0===l||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1)}(r)}(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?yc(t,i,r,s):xc(t))e.push(o.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),Bc(t),t=l.next,c=l.next;else if((t=l)===c){a?1===a?vc(t=Mc(_c(t),e,n),e,n,i,r,s,2):2===a&&Sc(t,e,n,i,r,s):vc(_c(t),e,n,i,r,s,1);break}}function xc(t){const e=t.prev,n=t,i=t.next;if(Lc(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Rc(r,o,s,l,a,c,m.x,m.y)&&Lc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yc(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Lc(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,_=wc(p,m,e,n,i),v=wc(f,g,e,n,i);let x=t.prevZ,y=t.nextZ;for(;x&&x.z>=_&&y&&y.z<=v;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mc(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!Pc(r,s)&&Ic(r,i,i.next,s)&&Nc(r,s)&&Nc(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Bc(i),Bc(i.next),i=t=s),i=i.next}while(i!==t);return _c(i)}function Sc(t,e,n,i,r,s){let a=t;do{let t=a.next.next;for(;t!==a.prev;){if(a.i!==t.i&&Cc(a,t)){let o=Oc(a,t);return a=_c(a,a.next),o=_c(o,o.next),vc(a,e,n,i,r,s,0),void vc(o,e,n,i,r,s,0)}t=t.next}a=a.next}while(a!==t)}function bc(t,e){return t.x-e.x}function Tc(t,e){const n=function(t,e){let n,i=e,r=-1/0;const s=t.x,a=t.y;do{if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){const t=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(t<=s&&t>r&&(r=t,n=i.x<i.next.x?i:i.next,t===s))return n}i=i.next}while(i!==e);if(!n)return null;const o=n,l=n.x,c=n.y;let h,u=1/0;i=n;do{s>=i.x&&i.x>=l&&s!==i.x&&Rc(a<c?s:r,a,l,c,a<c?r:s,a,i.x,i.y)&&(h=Math.abs(a-i.y)/(s-i.x),Nc(i,t)&&(h<u||h===u&&(i.x>n.x||i.x===n.x&&Ec(n,i)))&&(n=i,u=h)),i=i.next}while(i!==o);return n}(t,e);if(!n)return e;const i=Oc(n,t);return _c(i,i.next),_c(n,n.next)}function Ec(t,e){return Lc(t.prev,t,e.prev)<0&&Lc(e.next,t,t.next)<0}function wc(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Ac(t){let e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function Rc(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Cc(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Ic(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&(Nc(t,e)&&Nc(e,t)&&function(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next}while(n!==t);return i}(t,e)&&(Lc(t.prev,t,e.prev)||Lc(t,e.prev,e))||Pc(t,e)&&Lc(t.prev,t,t.next)>0&&Lc(e.prev,e,e.next)>0)}function Lc(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Pc(t,e){return t.x===e.x&&t.y===e.y}function Ic(t,e,n,i){const r=Dc(Lc(t,e,n)),s=Dc(Lc(t,e,i)),a=Dc(Lc(n,i,t)),o=Dc(Lc(n,i,e));return r!==s&&a!==o||(!(0!==r||!Uc(t,n,e))||(!(0!==s||!Uc(t,i,e))||(!(0!==a||!Uc(n,t,i))||!(0!==o||!Uc(n,e,i)))))}function Uc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Dc(t){return t>0?1:t<0?-1:0}function Nc(t,e){return Lc(t.prev,t,t.next)<0?Lc(t,e,t.next)>=0&&Lc(t,t.prev,e)>=0:Lc(t,e,t.prev)<0||Lc(t,t.next,e)<0}function Oc(t,e){const n=new zc(t.i,t.x,t.y),i=new zc(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Fc(t,e,n,i){const r=new zc(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function zc(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Gc{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return.5*n}static isClockWise(t){return Gc.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Hc(t),Vc(n,t);let s=t.length;e.forEach(Hc);for(let t=0;t<e.length;t++)i.push(s),s+=e[t].length,Vc(n,e[t]);const a=fc(n,i);for(let t=0;t<a.length;t+=3)r.push(a.slice(t,t+3));return r}}function Hc(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Vc(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class kc extends Ii{constructor(t=new mc([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let e=0,n=t.length;e<n;e++){s(t[e])}function s(t){const s=[],a=void 0!==e.curveSegments?e.curveSegments:12,o=void 0!==e.steps?e.steps:1,l=void 0!==e.depth?e.depth:1;let c=void 0===e.bevelEnabled||e.bevelEnabled,h=void 0!==e.bevelThickness?e.bevelThickness:.2,u=void 0!==e.bevelSize?e.bevelSize:h-.1,d=void 0!==e.bevelOffset?e.bevelOffset:0,p=void 0!==e.bevelSegments?e.bevelSegments:3;const m=e.extrudePath,f=void 0!==e.UVGenerator?e.UVGenerator:Wc;let g,_,v,x,y,M=!1;m&&(g=m.getSpacedPoints(o),M=!0,c=!1,_=m.computeFrenetFrames(o,!1),v=new We,x=new We,y=new We),c||(p=0,h=0,u=0,d=0);const S=t.extractPoints(a);let b=S.shape;const T=S.holes;if(!Gc.isClockWise(b)){b=b.reverse();for(let t=0,e=T.length;t<e;t++){const e=T[t];Gc.isClockWise(e)&&(T[t]=e.reverse())}}const E=Gc.triangulateShape(b,T),w=b;for(let t=0,e=T.length;t<e;t++){const e=T[t];b=b.concat(e)}function A(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),t.clone().addScaledVector(e,n)}const R=b.length,C=E.length;function L(t,e,n){let i,r,s;const a=t.x-e.x,o=t.y-e.y,l=n.x-t.x,c=n.y-t.y,h=a*a+o*o,u=a*c-o*l;if(Math.abs(u)>Number.EPSILON){const u=Math.sqrt(h),d=Math.sqrt(l*l+c*c),p=e.x-o/u,m=e.y+a/u,f=((n.x-c/d-p)*c-(n.y+l/d-m)*l)/(a*c-o*l);i=p+a*f-t.x,r=m+o*f-t.y;const g=i*i+r*r;if(g<=2)return new me(i,r);s=Math.sqrt(g/2)}else{let t=!1;a>Number.EPSILON?l>Number.EPSILON&&(t=!0):a<-Number.EPSILON?l<-Number.EPSILON&&(t=!0):Math.sign(o)===Math.sign(c)&&(t=!0),t?(i=-o,r=a,s=Math.sqrt(h)):(i=a,r=o,s=Math.sqrt(h/2))}return new me(i/s,r/s)}const P=[];for(let t=0,e=w.length,n=e-1,i=t+1;t<e;t++,n++,i++)n===e&&(n=0),i===e&&(i=0),P[t]=L(w[t],w[n],w[i]);const I=[];let U,D=P.concat();for(let t=0,e=T.length;t<e;t++){const e=T[t];U=[];for(let t=0,n=e.length,i=n-1,r=t+1;t<n;t++,i++,r++)i===n&&(i=0),r===n&&(r=0),U[t]=L(e[t],e[i],e[r]);I.push(U),D=D.concat(U)}for(let t=0;t<p;t++){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,-n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);F(r.x,r.y,-n)}}}const N=u+d;for(let t=0;t<R;t++){const e=c?A(b[t],D[t],N):b[t];M?(x.copy(_.normals[0]).multiplyScalar(e.x),v.copy(_.binormals[0]).multiplyScalar(e.y),y.copy(g[0]).add(x).add(v),F(y.x,y.y,y.z)):F(e.x,e.y,0)}for(let t=1;t<=o;t++)for(let e=0;e<R;e++){const n=c?A(b[e],D[e],N):b[e];M?(x.copy(_.normals[t]).multiplyScalar(n.x),v.copy(_.binormals[t]).multiplyScalar(n.y),y.copy(g[t]).add(x).add(v),F(y.x,y.y,y.z)):F(n.x,n.y,l/o*t)}for(let t=p-1;t>=0;t--){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,l+n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);M?F(r.x,r.y+g[o-1].y,g[o-1].x+n):F(r.x,r.y,l+n)}}}function O(t,e){let n=t.length;for(;--n>=0;){const i=n;let r=n-1;r<0&&(r=t.length-1);for(let t=0,n=o+2*p;t<n;t++){const n=R*t,s=R*(t+1);z(e+i+n,e+r+n,e+r+s,e+i+s)}}}function F(t,e,n){s.push(t),s.push(e),s.push(n)}function B(t,e,r){G(t),G(e),G(r);const s=i.length/3,a=f.generateTopUV(n,i,s-3,s-2,s-1);H(a[0]),H(a[1]),H(a[2])}function z(t,e,r,s){G(t),G(e),G(s),G(e),G(r),G(s);const a=i.length/3,o=f.generateSideWallUV(n,i,a-6,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[3]),H(o[1]),H(o[2]),H(o[3])}function G(t){i.push(s[3*t+0]),i.push(s[3*t+1]),i.push(s[3*t+2])}function H(t){r.push(t.x),r.push(t.y)}!function(){const t=i.length/3;if(c){let t=0,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[2]+e,n[1]+e,n[0]+e)}t=o+2*p,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[0]+e,n[1]+e,n[2]+e)}}else{for(let t=0;t<C;t++){const e=E[t];B(e[2],e[1],e[0])}for(let t=0;t<C;t++){const e=E[t];B(e[0]+R*o,e[1]+R*o,e[2]+R*o)}}n.addGroup(t,i.length/3-t,0)}(),function(){const t=i.length/3;let e=0;O(w,e),e+=w.length;for(let t=0,n=T.length;t<n;t++){const n=T[t];O(n,e),e+=n.length}n.addGroup(t,i.length/3-t,1)}()}this.setAttribute("position",new Ti(i,3)),this.setAttribute("uv",new Ti(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e,n){if(n.shapes=[],Array.isArray(t))for(let e=0,i=t.length;e<i;e++){const i=t[e];n.shapes.push(i.uuid)}else n.shapes.push(t.uuid);n.options=Object.assign({},e),void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON());return n}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}const i=t.options.extrudePath;return void 0!==i&&(t.options.extrudePath=(new Ql[i.type]).fromJSON(i)),new kc(n,t.options)}}const Wc={generateTopUV:function(t,e,n,i,r){const s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new me(s,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],f=e[3*s],g=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-m),new me(f,1-_)]:[new me(o,1-l),new me(h,1-u),new me(p,1-m),new me(g,1-_)]}};class Xc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}class jc extends oc{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jc(t.radius,t.detail)}}class qc extends Ii{constructor(t=.5,e=1,n=32,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);const a=[],o=[],l=[],c=[];let h=t;const u=(e-t)/(i=Math.max(1,i)),d=new We,p=new me;for(let t=0;t<=i;t++){for(let t=0;t<=n;t++){const i=r+t/n*s;d.x=h*Math.cos(i),d.y=h*Math.sin(i),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let t=0;t<i;t++){const e=t*(n+1);for(let t=0;t<n;t++){const i=t+e,r=i,s=i+n+1,o=i+n+2,l=i+1;a.push(r,s,l),a.push(s,o,l)}}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yc extends Ii{constructor(t=new mc([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],s=[];let a=0,o=0;if(!1===Array.isArray(t))l(t);else for(let e=0;e<t.length;e++)l(t[e]),this.addGroup(a,o,e),a+=o,o=0;function l(t){const a=i.length/3,l=t.extractPoints(e);let c=l.shape;const h=l.holes;!1===Gc.isClockWise(c)&&(c=c.reverse());for(let t=0,e=h.length;t<e;t++){const e=h[t];!0===Gc.isClockWise(e)&&(h[t]=e.reverse())}const u=Gc.triangulateShape(c,h);for(let t=0,e=h.length;t<e;t++){const e=h[t];c=c.concat(e)}for(let t=0,e=c.length;t<e;t++){const e=c[t];i.push(e.x,e.y,0),r.push(0,0,1),s.push(e.x,e.y)}for(let t=0,e=u.length;t<e;t++){const e=u[t],i=e[0]+a,r=e[1]+a,s=e[2]+a;n.push(i,r,s),o+=3}}this.setIndex(n),this.setAttribute("position",new Ti(i,3)),this.setAttribute("normal",new Ti(r,3)),this.setAttribute("uv",new Ti(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}(this.parameters.shapes,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}return new Yc(n,t.curveSegments)}}class Zc extends Ii{constructor(t=1,e=32,n=16,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(s+a,Math.PI);let l=0;const c=[],h=new We,u=new We,d=[],p=[],m=[],f=[];for(let d=0;d<=n;d++){const g=[],_=d/n;let v=0;0===d&&0===s?v=.5/e:d===n&&o===Math.PI&&(v=-.5/e);for(let n=0;n<=e;n++){const o=n/e;h.x=-t*Math.cos(i+o*r)*Math.sin(s+_*a),h.y=t*Math.cos(s+_*a),h.z=t*Math.sin(i+o*r)*Math.sin(s+_*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(o+v,1-_),g.push(l++)}c.push(g)}for(let t=0;t<n;t++)for(let i=0;i<e;i++){const e=c[t][i+1],r=c[t][i],a=c[t+1][i],l=c[t+1][i+1];(0!==t||s>0)&&d.push(e,r,l),(t!==n-1||o<Math.PI)&&d.push(r,a,l)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jc extends oc{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jc(t.radius,t.detail)}}class Kc extends Ii{constructor(t=1,e=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new We,h=new We,u=new We;for(let s=0;s<=n;s++)for(let d=0;d<=i;d++){const p=d/i*r,m=s/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(p),h.y=(t+e*Math.cos(m))*Math.sin(p),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(d/i),l.push(s/n)}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*t+e-1,r=(i+1)*(t-1)+e-1,a=(i+1)*(t-1)+e,o=(i+1)*t+e;s.push(n,r,o),s.push(r,a,o)}this.setIndex(s),this.setAttribute("position",new Ti(a,3)),this.setAttribute("normal",new Ti(o,3)),this.setAttribute("uv",new Ti(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $c extends Ii{constructor(t=1,e=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new We,u=new We,d=new We,p=new We,m=new We,f=new We,g=new We;for(let a=0;a<=n;++a){const v=a/n*r*Math.PI*2;_(v,r,s,t,d),_(v+.01,r,s,t,p),f.subVectors(p,d),g.addVectors(p,d),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let t=0;t<=i;++t){const r=t/i*Math.PI*2,s=-e*Math.cos(r),p=e*Math.sin(r);h.x=d.x+(s*g.x+p*m.x),h.y=d.y+(s*g.y+p*m.y),h.z=d.z+(s*g.z+p*m.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(a/n),c.push(t/i)}}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,o=(i+1)*(t-1)+e;a.push(n,r,o),a.push(r,s,o)}function _(t,e,n,i,r){const s=Math.cos(t),a=Math.sin(t),o=n/e*t,l=Math.cos(o);r.x=i*(2+l)*.5*s,r.y=i*(2+l)*a*.5,r.z=i*Math.sin(o)*.5}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Qc extends Ii{constructor(t=new Kl(new We(-1,-1,0),new We(-1,1,0),new We(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new We,o=new We,l=new me;let c=new We;const h=[],u=[],d=[],p=[];function m(r){c=t.getPointAt(r/e,c);const l=s.normals[r],d=s.binormals[r];for(let t=0;t<=i;t++){const e=t/i*Math.PI*2,r=Math.sin(e),s=-Math.cos(e);o.x=s*l.x+r*d.x,o.y=s*l.y+r*d.y,o.z=s*l.z+r*d.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}!function(){for(let t=0;t<e;t++)m(t);m(!1===r?e:0),function(){for(let t=0;t<=e;t++)for(let n=0;n<=i;n++)l.x=t/e,l.y=n/i,d.push(l.x,l.y)}(),function(){for(let t=1;t<=e;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,a=(i+1)*(t-1)+e;p.push(n,r,a),p.push(r,s,a)}}()}(),this.setIndex(p),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qc((new Ql[t.path.type]).fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class th extends Ii{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},null!==t){const e=[],n=new Set,i=new We,r=new We;if(null!==t.index){const s=t.attributes.position,a=t.index;let o=t.groups;0===o.length&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let t=0,l=o.length;t<l;++t){const l=o[t],c=l.start;for(let t=c,o=c+l.count;t<o;t+=3)for(let o=0;o<3;o++){const l=a.getX(t+o),c=a.getX(t+(o+1)%3);i.fromBufferAttribute(s,l),r.fromBufferAttribute(s,c),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const s=t.attributes.position;for(let t=0,a=s.count/3;t<a;t++)for(let a=0;a<3;a++){const o=3*t+a,l=3*t+(a+1)%3;i.fromBufferAttribute(s,o),r.fromBufferAttribute(s,l),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ti(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function eh(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return!0!==n.has(i)&&!0!==n.has(r)&&(n.add(i),n.add(r),!0)}var nh=Object.freeze({__proto__:null,BoxGeometry:$i,CapsuleGeometry:ic,CircleGeometry:rc,ConeGeometry:ac,CylinderGeometry:sc,DodecahedronGeometry:lc,EdgesGeometry:pc,ExtrudeGeometry:kc,IcosahedronGeometry:Xc,LatheGeometry:nc,OctahedronGeometry:jc,PlaneGeometry:xr,PolyhedronGeometry:oc,RingGeometry:qc,ShapeGeometry:Yc,SphereGeometry:Zc,TetrahedronGeometry:Jc,TorusGeometry:Kc,TorusKnotGeometry:$c,TubeGeometry:Qc,WireframeGeometry:th});class ih extends di{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ci(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class rh extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sh extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ci(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ah extends sh{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ci(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ci(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ci(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class oh extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ci(16777215),this.specular=new ci(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lh extends di{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ci(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class ch extends di{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class hh extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uh extends di{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ci(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dh extends fl{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function ph(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)}function mh(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function fh(t){const e=t.length,n=new Array(e);for(let t=0;t!==e;++t)n[t]=t;return n.sort((function(e,n){return t[e]-t[n]})),n}function gh(t,e,n){const i=t.length,r=new t.constructor(i);for(let s=0,a=0;a!==i;++s){const i=n[s]*e;for(let n=0;n!==e;++n)r[a++]=t[i+n]}return r}function _h(t,e,n,i){let r=1,s=t[0];for(;void 0!==s&&void 0===s[i];)s=t[r++];if(void 0===s)return;let a=s[i];if(void 0!==a)if(Array.isArray(a))do{a=s[i],void 0!==a&&(e.push(s.time),n.push.apply(n,a)),s=t[r++]}while(void 0!==s);else if(void 0!==a.toArray)do{a=s[i],void 0!==a&&(e.push(s.time),a.toArray(n,n.length)),s=t[r++]}while(void 0!==s);else do{a=s[i],void 0!==a&&(e.push(s.time),n.push(a)),s=t[r++]}while(void 0!==s)}const vh={convertArray:ph,isTypedArray:mh,getKeyframeOrder:fh,sortedArray:gh,flattenJSON:_h,subclip:function(t,e,n,i,r=30){const s=t.clone();s.name=e;const a=[];for(let t=0;t<s.tracks.length;++t){const e=s.tracks[t],o=e.getValueSize(),l=[],c=[];for(let t=0;t<e.times.length;++t){const s=e.times[t]*r;if(!(s<n||s>=i)){l.push(e.times[t]);for(let n=0;n<o;++n)c.push(e.values[t*o+n])}}0!==l.length&&(e.times=ph(l,e.times.constructor),e.values=ph(c,e.values.constructor),a.push(e))}s.tracks=a;let o=1/0;for(let t=0;t<s.tracks.length;++t)o>s.tracks[t].times[0]&&(o=s.tracks[t].times[0]);for(let t=0;t<s.tracks.length;++t)s.tracks[t].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(t,e=0,n=t,i=30){i<=0&&(i=30);const r=n.tracks.length,s=e/i;for(let e=0;e<r;++e){const i=n.tracks[e],r=i.ValueTypeName;if("bool"===r||"string"===r)continue;const a=t.tracks.find((function(t){return t.name===i.name&&t.ValueTypeName===r}));if(void 0===a)continue;let o=0;const l=i.getValueSize();i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=l/3);let c=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);const u=i.times.length-1;let d;if(s<=i.times[0]){const t=o,e=l-o;d=i.values.slice(t,e)}else if(s>=i.times[u]){const t=u*l+o,e=t+l-o;d=i.values.slice(t,e)}else{const t=i.createInterpolant(),e=o,n=l-o;t.evaluate(s),d=t.resultBuffer.slice(e,n)}if("quaternion"===r){(new ke).fromArray(d).normalize().conjugate().toArray(d)}const p=a.times.length;for(let t=0;t<p;++t){const e=t*h+c;if("quaternion"===r)ke.multiplyQuaternionsFlat(a.values,e,d,0,a.values,e);else{const t=h-2*c;for(let n=0;n<t;++n)a.values[e+n]-=d[n]}}}return t.blendMode=Ot,t}};class xh{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let s;n:{i:if(!(t<i)){for(let s=n+2;;){if(void 0===i){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=e[++n],t<i)break e}s=e.length;break n}if(t>=r)break t;{const a=e[1];t<a&&(n=2,r=a);for(let s=n-2;;){if(void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=r,r=e[--n-1],t>=r)break e}s=n,n=0}}for(;n<s;){const i=n+s>>>1;t<e[i]?s=i:n=i+1}if(i=e[n],r=e[n-1],void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(void 0===i)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let t=0;t!==i;++t)e[t]=n[r+t];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yh extends xh{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:It,endingEnd:It}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,s=t+1,a=i[r],o=i[s];if(void 0===a)switch(this.getSettings_().endingStart){case Ut:r=t,a=2*e-n;break;case Dt:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(void 0===o)switch(this.getSettings_().endingEnd){case Ut:s=t,o=2*n-e;break;case Dt:s=1,o=n+i[1]-i[0];break;default:s=t-1,o=e}const l=.5*(n-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,_=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,v=(-1-d)*f+(1.5+d)*m+.5*p,x=d*f-d*m;for(let t=0;t!==a;++t)r[t]=g*s[c+t]+_*s[l+t]+v*s[o+t]+x*s[h+t];return r}}class Mh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let t=0;t!==a;++t)r[t]=s[l+t]*h+s[o+t]*c;return r}}class Sh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class bh{constructor(t,e,n,i){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ph(e,this.TimeBufferType),this.values=ph(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ph(t.times,Array),values:ph(t.values,Array)};const e=t.getInterpolation();e!==t.DefaultInterpolation&&(n.interpolation=e)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ct:e=this.InterpolantFactoryMethodDiscrete;break;case Lt:e=this.InterpolantFactoryMethodLinear;break;case Pt:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){const e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(e);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ct;case this.InterpolantFactoryMethodLinear:return Lt;case this.InterpolantFactoryMethodSmooth:return Pt}}getValueSize(){return this.values.length/this.times.length}shift(t){if(0!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(1!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;-1!==s&&n[s]>e;)--s;if(++s,0!==r||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const t=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*t,s*t)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;0===r&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let e=0;e!==r;e++){const i=n[e];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,e,i),t=!1;break}if(null!==s&&s>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,e,i,s),t=!1;break}s=i}if(void 0!==i&&mh(i))for(let e=0,n=i.length;e!==n;++e){const n=i[e];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,e,n),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pt,r=t.length-1;let s=1;for(let a=1;a<r;++a){let r=!1;const o=t[a];if(o!==t[a+1]&&(1!==a||o!==t[0]))if(i)r=!0;else{const t=a*n,i=t-n,s=t+n;for(let a=0;a!==n;++a){const n=e[t+a];if(n!==e[i+a]||n!==e[s+a]){r=!0;break}}}if(r){if(a!==s){t[s]=t[a];const i=a*n,r=s*n;for(let t=0;t!==n;++t)e[r+t]=e[i+t]}++s}}if(r>0){t[s]=t[r];for(let t=r*n,i=s*n,a=0;a!==n;++a)e[i+a]=e[t+a];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}bh.prototype.TimeBufferType=Float32Array,bh.prototype.ValueBufferType=Float32Array,bh.prototype.DefaultInterpolation=Lt;class Th extends bh{}Th.prototype.ValueTypeName="bool",Th.prototype.ValueBufferType=Array,Th.prototype.DefaultInterpolation=Ct,Th.prototype.InterpolantFactoryMethodLinear=void 0,Th.prototype.InterpolantFactoryMethodSmooth=void 0;class Eh extends bh{}Eh.prototype.ValueTypeName="color";class wh extends bh{}wh.prototype.ValueTypeName="number";class Ah extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e);let l=t*a;for(let t=l+a;l!==t;l+=4)ke.slerpFlat(r,0,s,l-a,s,l,o);return r}}class Rh extends bh{InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}}Rh.prototype.ValueTypeName="quaternion",Rh.prototype.DefaultInterpolation=Lt,Rh.prototype.InterpolantFactoryMethodSmooth=void 0;class Ch extends bh{}Ch.prototype.ValueTypeName="string",Ch.prototype.ValueBufferType=Array,Ch.prototype.DefaultInterpolation=Ct,Ch.prototype.InterpolantFactoryMethodLinear=void 0,Ch.prototype.InterpolantFactoryMethodSmooth=void 0;class Lh extends bh{}Lh.prototype.ValueTypeName="vector";class Ph{constructor(t,e=-1,n,i=2500){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=se(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let t=0,r=n.length;t!==r;++t)e.push(Ih(n[t]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let t=0,i=n.length;t!==i;++t)e.push(bh.toJSON(n[t]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,s=[];for(let t=0;t<r;t++){let a=[],o=[];a.push((t+r-1)%r,t,(t+1)%r),o.push(0,1,0);const l=fh(a);a=gh(a,1,l),o=gh(o,1,l),i||0!==a[0]||(a.push(r),o.push(o[0])),s.push(new wh(".morphTargetInfluences["+e[t].name+"]",a,o).scale(1/n))}return new this(t,-1,s)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const e=t;n=e.geometry&&e.geometry.animations||e.animations}for(let t=0;t<n.length;t++)if(n[t].name===e)return n[t];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let e=0,n=t.length;e<n;e++){const n=t[e],s=n.name.match(r);if(s&&s.length>1){const t=s[1];let e=i[t];e||(i[t]=e=[]),e.push(n)}}const s=[];for(const t in i)s.push(this.CreateFromMorphTargetSequence(t,i[t],e,n));return s}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(t,e,n,i,r){if(0!==n.length){const s=[],a=[];_h(n,s,a,i),0!==s.length&&r.push(new t(e,s,a))}},i=[],r=t.name||"default",s=t.fps||30,a=t.blendMode;let o=t.length||-1;const l=t.hierarchy||[];for(let t=0;t<l.length;t++){const r=l[t].keys;if(r&&0!==r.length)if(r[0].morphTargets){const t={};let e;for(e=0;e<r.length;e++)if(r[e].morphTargets)for(let n=0;n<r[e].morphTargets.length;n++)t[r[e].morphTargets[n]]=-1;for(const n in t){const t=[],s=[];for(let i=0;i!==r[e].morphTargets.length;++i){const i=r[e];t.push(i.time),s.push(i.morphTarget===n?1:0)}i.push(new wh(".morphTargetInfluence["+n+"]",t,s))}o=t.length*s}else{const s=".bones["+e[t].name+"]";n(Lh,s+".position",r,"pos",i),n(Rh,s+".quaternion",r,"rot",i),n(Lh,s+".scale",r,"scl",i)}}if(0===i.length)return null;return new this(r,o,i,a)}resetDuration(){let t=0;for(let e=0,n=this.tracks.length;e!==n;++e){const n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ih(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wh;case"vector":case"vector2":case"vector3":case"vector4":return Lh;case"color":return Eh;case"quaternion":return Rh;case"bool":case"boolean":return Th;case"string":return Ch}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type);if(void 0===t.times){const e=[],n=[];_h(t.keys,e,n,"value"),t.times=e,t.values=n}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}const Uh={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Dh{constructor(t,e,n){const i=this;let r,s=!1,a=0,o=0;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===s&&void 0!==i.onStart&&i.onStart(t,a,o),s=!0},this.itemEnd=function(t){a++,void 0!==i.onProgress&&i.onProgress(t,a,o),a===o&&(s=!1,void 0!==i.onLoad&&i.onLoad())},this.itemError=function(t){void 0!==i.onError&&i.onError(t)},this.resolveURL=function(t){return r?r(t):t},this.setURLModifier=function(t){return r=t,this},this.addHandler=function(t,e){return l.push(t,e),this},this.removeHandler=function(t){const e=l.indexOf(t);return-1!==e&&l.splice(e,2),this},this.getHandler=function(t){for(let e=0,n=l.length;e<n;e+=2){const n=l[e],i=l[e+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null}}}const Nh=new Dh;class Oh{constructor(t){this.manager=void 0!==t?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise((function(i,r){n.load(t,i,e,r)}))}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fh={};class Bh extends Error{constructor(t,e){super(t),this.response=e}}class zh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Uh.get(t);if(void 0!==r)return this.manager.itemStart(t),setTimeout((()=>{e&&e(r),this.manager.itemEnd(t)}),0),r;if(void 0!==Fh[t])return void Fh[t].push({onLoad:e,onProgress:n,onError:i});Fh[t]=[],Fh[t].push({onLoad:e,onProgress:n,onError:i});const s=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(s).then((e=>{if(200===e.status||0===e.status){if(0===e.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),"undefined"==typeof ReadableStream||void 0===e.body||void 0===e.body.getReader)return e;const n=Fh[t],i=e.body.getReader(),r=e.headers.get("Content-Length")||e.headers.get("X-File-Size"),s=r?parseInt(r):0,a=0!==s;let o=0;const l=new ReadableStream({start(t){!function e(){i.read().then((({done:i,value:r})=>{if(i)t.close();else{o+=r.byteLength;const i=new ProgressEvent("progress",{lengthComputable:a,loaded:o,total:s});for(let t=0,e=n.length;t<e;t++){const e=n[t];e.onProgress&&e.onProgress(i)}t.enqueue(r),e()}}))}()}});return new Response(l)}throw new Bh(`fetch for "${e.url}" responded with ${e.status}: ${e.statusText}`,e)})).then((t=>{switch(o){case"arraybuffer":return t.arrayBuffer();case"blob":return t.blob();case"document":return t.text().then((t=>(new DOMParser).parseFromString(t,a)));case"json":return t.json();default:if(void 0===a)return t.text();{const e=/charset="?([^;"\s]*)"?/i.exec(a),n=e&&e[1]?e[1].toLowerCase():void 0,i=new TextDecoder(n);return t.arrayBuffer().then((t=>i.decode(t)))}}})).then((e=>{Uh.add(t,e);const n=Fh[t];delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onLoad&&i.onLoad(e)}})).catch((e=>{const n=Fh[t];if(void 0===n)throw this.manager.itemError(t),e;delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}this.manager.itemError(t)})).finally((()=>{this.manager.itemEnd(t)})),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Gh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a=ye("img");function o(){c(),Uh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(e){c(),i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),"data:"!==t.slice(0,5)&&void 0!==this.crossOrigin&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Hh extends jn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ci(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),e}}class Vh extends Hh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ci(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kh=new Mn,Wh=new We,Xh=new We;class jh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return(new this.constructor).copy(this)}toJSON(){const t={};return 0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qh extends jh{constructor(){super(new sr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=2*re*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;n===e.fov&&i===e.aspect&&r===e.far||(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Yh extends Hh{constructor(t,e,n=0,i=Math.PI/3,r=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zh=new Mn,Jh=new We,Kh=new We;class $h extends jh{constructor(){super(new sr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new We(1,0,0),new We(-1,0,0),new We(0,0,1),new We(0,0,-1),new We(0,1,0),new We(0,-1,0)],this._cubeUps=[new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,0,1),new We(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jh.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jh),Kh.copy(n.position),Kh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kh),n.updateMatrixWorld(),i.makeTranslation(-Jh.x,-Jh.y,-Jh.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}}class Qh extends Hh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $h}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tu extends jh{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends Hh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nu extends Hh{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class iu extends Hh{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class ru{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new We)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],n*i*1.092548),e.addScaledVector(s[5],i*r*1.092548),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],n*r*1.092548),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],1.023328*i),e.addScaledVector(s[2],1.023328*r),e.addScaledVector(s[3],1.023328*n),e.addScaledVector(s[4],.858086*n*i),e.addScaledVector(s[5],.858086*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],.858086*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return(new this.constructor).copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+3*i);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+3*i);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}class su extends Hh{constructor(t=new ru,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class au extends Oh{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=this.textures;function n(t){return void 0===e[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),e[t]}const i=au.createMaterialFromType(t.type);if(void 0!==t.uuid&&(i.uuid=t.uuid),void 0!==t.name&&(i.name=t.name),void 0!==t.color&&void 0!==i.color&&i.color.setHex(t.color),void 0!==t.roughness&&(i.roughness=t.roughness),void 0!==t.metalness&&(i.metalness=t.metalness),void 0!==t.sheen&&(i.sheen=t.sheen),void 0!==t.sheenColor&&(i.sheenColor=(new ci).setHex(t.sheenColor)),void 0!==t.sheenRoughness&&(i.sheenRoughness=t.sheenRoughness),void 0!==t.emissive&&void 0!==i.emissive&&i.emissive.setHex(t.emissive),void 0!==t.specular&&void 0!==i.specular&&i.specular.setHex(t.specular),void 0!==t.specularIntensity&&(i.specularIntensity=t.specularIntensity),void 0!==t.specularColor&&void 0!==i.specularColor&&i.specularColor.setHex(t.specularColor),void 0!==t.shininess&&(i.shininess=t.shininess),void 0!==t.clearcoat&&(i.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(i.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.iridescence&&(i.iridescence=t.iridescence),void 0!==t.iridescenceIOR&&(i.iridescenceIOR=t.iridescenceIOR),void 0!==t.iridescenceThicknessRange&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),void 0!==t.transmission&&(i.transmission=t.transmission),void 0!==t.thickness&&(i.thickness=t.thickness),void 0!==t.attenuationDistance&&(i.attenuationDistance=t.attenuationDistance),void 0!==t.attenuationColor&&void 0!==i.attenuationColor&&i.attenuationColor.setHex(t.attenuationColor),void 0!==t.anisotropy&&(i.anisotropy=t.anisotropy),void 0!==t.anisotropyRotation&&(i.anisotropyRotation=t.anisotropyRotation),void 0!==t.fog&&(i.fog=t.fog),void 0!==t.flatShading&&(i.flatShading=t.flatShading),void 0!==t.blending&&(i.blending=t.blending),void 0!==t.combine&&(i.combine=t.combine),void 0!==t.side&&(i.side=t.side),void 0!==t.shadowSide&&(i.shadowSide=t.shadowSide),void 0!==t.opacity&&(i.opacity=t.opacity),void 0!==t.transparent&&(i.transparent=t.transparent),void 0!==t.alphaTest&&(i.alphaTest=t.alphaTest),void 0!==t.alphaHash&&(i.alphaHash=t.alphaHash),void 0!==t.depthFunc&&(i.depthFunc=t.depthFunc),void 0!==t.depthTest&&(i.depthTest=t.depthTest),void 0!==t.depthWrite&&(i.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(i.colorWrite=t.colorWrite),void 0!==t.blendSrc&&(i.blendSrc=t.blendSrc),void 0!==t.blendDst&&(i.blendDst=t.blendDst),void 0!==t.blendEquation&&(i.blendEquation=t.blendEquation),void 0!==t.blendSrcAlpha&&(i.blendSrcAlpha=t.blendSrcAlpha),void 0!==t.blendDstAlpha&&(i.blendDstAlpha=t.blendDstAlpha),void 0!==t.blendEquationAlpha&&(i.blendEquationAlpha=t.blendEquationAlpha),void 0!==t.blendColor&&void 0!==i.blendColor&&i.blendColor.setHex(t.blendColor),void 0!==t.blendAlpha&&(i.blendAlpha=t.blendAlpha),void 0!==t.stencilWriteMask&&(i.stencilWriteMask=t.stencilWriteMask),void 0!==t.stencilFunc&&(i.stencilFunc=t.stencilFunc),void 0!==t.stencilRef&&(i.stencilRef=t.stencilRef),void 0!==t.stencilFuncMask&&(i.stencilFuncMask=t.stencilFuncMask),void 0!==t.stencilFail&&(i.stencilFail=t.stencilFail),void 0!==t.stencilZFail&&(i.stencilZFail=t.stencilZFail),void 0!==t.stencilZPass&&(i.stencilZPass=t.stencilZPass),void 0!==t.stencilWrite&&(i.stencilWrite=t.stencilWrite),void 0!==t.wireframe&&(i.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(i.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(i.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(i.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(i.rotation=t.rotation),void 0!==t.linewidth&&(i.linewidth=t.linewidth),void 0!==t.dashSize&&(i.dashSize=t.dashSize),void 0!==t.gapSize&&(i.gapSize=t.gapSize),void 0!==t.scale&&(i.scale=t.scale),void 0!==t.polygonOffset&&(i.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(i.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(i.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.dithering&&(i.dithering=t.dithering),void 0!==t.alphaToCoverage&&(i.alphaToCoverage=t.alphaToCoverage),void 0!==t.premultipliedAlpha&&(i.premultipliedAlpha=t.premultipliedAlpha),void 0!==t.forceSinglePass&&(i.forceSinglePass=t.forceSinglePass),void 0!==t.visible&&(i.visible=t.visible),void 0!==t.toneMapped&&(i.toneMapped=t.toneMapped),void 0!==t.userData&&(i.userData=t.userData),void 0!==t.vertexColors&&("number"==typeof t.vertexColors?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),void 0!==t.uniforms)for(const e in t.uniforms){const r=t.uniforms[e];switch(i.uniforms[e]={},r.type){case"t":i.uniforms[e].value=n(r.value);break;case"c":i.uniforms[e].value=(new ci).setHex(r.value);break;case"v2":i.uniforms[e].value=(new me).fromArray(r.value);break;case"v3":i.uniforms[e].value=(new We).fromArray(r.value);break;case"v4":i.uniforms[e].value=(new Be).fromArray(r.value);break;case"m3":i.uniforms[e].value=(new fe).fromArray(r.value);break;case"m4":i.uniforms[e].value=(new Mn).fromArray(r.value);break;default:i.uniforms[e].value=r.value}}if(void 0!==t.defines&&(i.defines=t.defines),void 0!==t.vertexShader&&(i.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(i.fragmentShader=t.fragmentShader),void 0!==t.glslVersion&&(i.glslVersion=t.glslVersion),void 0!==t.extensions)for(const e in t.extensions)i.extensions[e]=t.extensions[e];if(void 0!==t.lights&&(i.lights=t.lights),void 0!==t.clipping&&(i.clipping=t.clipping),void 0!==t.size&&(i.size=t.size),void 0!==t.sizeAttenuation&&(i.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(i.map=n(t.map)),void 0!==t.matcap&&(i.matcap=n(t.matcap)),void 0!==t.alphaMap&&(i.alphaMap=n(t.alphaMap)),void 0!==t.bumpMap&&(i.bumpMap=n(t.bumpMap)),void 0!==t.bumpScale&&(i.bumpScale=t.bumpScale),void 0!==t.normalMap&&(i.normalMap=n(t.normalMap)),void 0!==t.normalMapType&&(i.normalMapType=t.normalMapType),void 0!==t.normalScale){let e=t.normalScale;!1===Array.isArray(e)&&(e=[e,e]),i.normalScale=(new me).fromArray(e)}return void 0!==t.displacementMap&&(i.displacementMap=n(t.displacementMap)),void 0!==t.displacementScale&&(i.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(i.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(i.roughnessMap=n(t.roughnessMap)),void 0!==t.metalnessMap&&(i.metalnessMap=n(t.metalnessMap)),void 0!==t.emissiveMap&&(i.emissiveMap=n(t.emissiveMap)),void 0!==t.emissiveIntensity&&(i.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(i.specularMap=n(t.specularMap)),void 0!==t.specularIntensityMap&&(i.specularIntensityMap=n(t.specularIntensityMap)),void 0!==t.specularColorMap&&(i.specularColorMap=n(t.specularColorMap)),void 0!==t.envMap&&(i.envMap=n(t.envMap)),void 0!==t.envMapIntensity&&(i.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(i.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(i.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(i.lightMap=n(t.lightMap)),void 0!==t.lightMapIntensity&&(i.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(i.aoMap=n(t.aoMap)),void 0!==t.aoMapIntensity&&(i.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(i.gradientMap=n(t.gradientMap)),void 0!==t.clearcoatMap&&(i.clearcoatMap=n(t.clearcoatMap)),void 0!==t.clearcoatRoughnessMap&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),void 0!==t.clearcoatNormalMap&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(i.clearcoatNormalScale=(new me).fromArray(t.clearcoatNormalScale)),void 0!==t.iridescenceMap&&(i.iridescenceMap=n(t.iridescenceMap)),void 0!==t.iridescenceThicknessMap&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),void 0!==t.transmissionMap&&(i.transmissionMap=n(t.transmissionMap)),void 0!==t.thicknessMap&&(i.thicknessMap=n(t.thicknessMap)),void 0!==t.anisotropyMap&&(i.anisotropyMap=n(t.anisotropyMap)),void 0!==t.sheenColorMap&&(i.sheenColorMap=n(t.sheenColorMap)),void 0!==t.sheenRoughnessMap&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){return new{ShadowMaterial:ih,SpriteMaterial:lo,RawShaderMaterial:rh,ShaderMaterial:ir,PointsMaterial:wl,MeshPhysicalMaterial:ah,MeshStandardMaterial:sh,MeshPhongMaterial:oh,MeshToonMaterial:lh,MeshNormalMaterial:ch,MeshLambertMaterial:hh,MeshDepthMaterial:Ha,MeshDistanceMaterial:Va,MeshBasicMaterial:pi,MeshMatcapMaterial:uh,LineDashedMaterial:dh,LineBasicMaterial:fl,Material:di}[t]}}class ou{static decodeText(t){if("undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return-1===e?"./":t.slice(0,e+1)}static resolveURL(t,e){return"string"!=typeof t||""===t?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class lu extends Ii{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cu extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e={},n={};function i(t,i){if(void 0!==e[i])return e[i];const r=t.interleavedBuffers[i],s=function(t,e){if(void 0!==n[e])return n[e];const i=t.arrayBuffers,r=i[e],s=new Uint32Array(r).buffer;return n[e]=s,s}(t,r.buffer),a=xe(r.type,s),o=new so(a,r.stride);return o.uuid=r.uuid,e[i]=o,o}const r=t.isInstancedBufferGeometry?new lu:new Ii,s=t.data.index;if(void 0!==s){const t=xe(s.type,s.array);r.setIndex(new Mi(t,1))}const a=t.data.attributes;for(const e in a){const n=a[e];let s;if(n.isInterleavedBufferAttribute){const e=i(t.data,n.data);s=new oo(e,n.itemSize,n.offset,n.normalized)}else{const t=xe(n.type,n.array);s=new(n.isInstancedBufferAttribute?ko:Mi)(t,n.itemSize,n.normalized)}void 0!==n.name&&(s.name=n.name),void 0!==n.usage&&s.setUsage(n.usage),r.setAttribute(e,s)}const o=t.data.morphAttributes;if(o)for(const e in o){const n=o[e],s=[];for(let e=0,r=n.length;e<r;e++){const r=n[e];let a;if(r.isInterleavedBufferAttribute){const e=i(t.data,r.data);a=new oo(e,r.itemSize,r.offset,r.normalized)}else{const t=xe(r.type,r.array);a=new Mi(t,r.itemSize,r.normalized)}void 0!==r.name&&(a.name=r.name),s.push(a)}r.morphAttributes[e]=s}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const l=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==l)for(let t=0,e=l.length;t!==e;++t){const e=l[t];r.addGroup(e.start,e.count,e.materialIndex)}const c=t.data.boundingSphere;if(void 0!==c){const t=new We;void 0!==c.center&&t.fromArray(c.center),r.boundingSphere=new dn(t,c.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}const hu={UVMapping:S,CubeReflectionMapping:b,CubeRefractionMapping:T,EquirectangularReflectionMapping:E,EquirectangularRefractionMapping:w,CubeUVReflectionMapping:A},uu={RepeatWrapping:R,ClampToEdgeWrapping:C,MirroredRepeatWrapping:L},du={NearestFilter:P,NearestMipmapNearestFilter:I,NearestMipmapLinearFilter:U,LinearFilter:D,LinearMipmapNearestFilter:N,LinearMipmapLinearFilter:O};let pu;class mu{static getContext(){return void 0===pu&&(pu=new(window.AudioContext||window.webkitAudioContext)),pu}static setContext(t){pu=t}}const fu=new Mn,gu=new Mn,_u=new Mn;class vu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=xu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function xu(){return("undefined"==typeof performance?Date:performance).now()}const yu=new We,Mu=new ke,Su=new We,bu=new We;class Tu extends jn{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(!0===this.isPlaying)return void console.warn("THREE.Audio: Audio is already playing.");if(!1===this.hasPlaybackControl)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,!0===this.loop&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(!1!==this.hasPlaybackControl)return this._progress=0,null!==this.source&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(!1!==this._connected){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),!0===this._connected?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,void 0!==this.source.detune)return!0===this.isPlaying&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const Eu=new We,wu=new ke,Au=new We,Ru=new We;class Cu{constructor(t,e,n){let i,r,s;switch(this.binding=t,this.valueSize=n,e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let s=this.cumulativeWeight;if(0===s){for(let t=0;t!==i;++t)n[r+t]=n[t];s=e}else{s+=e;const t=e/s;this._mixBufferRegion(n,r,0,t,i)}this.cumulativeWeight=s}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;0===this.cumulativeWeightAdditive&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const t=e*this._origIndex;this._mixBufferRegion(n,i,t,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let t=e,r=e+e;t!==r;++t)if(n[t]!==n[t+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let t=n,r=i;t!==r;++t)e[t]=e[i+t%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let i=0;i!==r;++i)t[e+i]=t[n+i]}_slerp(t,e,n,i){ke.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const s=this._workIndex*r;ke.multiplyQuaternionsFlat(t,s,t,e,t,n),ke.slerpFlat(t,e,t,e,t,s,i)}_lerp(t,e,n,i,r){const s=1-i;for(let a=0;a!==r;++a){const r=e+a;t[r]=t[r]*s+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let s=0;s!==r;++s){const r=e+s;t[r]=t[r]+t[n+s]*i}}}const Lu="\\[\\]\\.:\\/",Pu=new RegExp("["+Lu+"]","g"),Iu="[^"+Lu+"]",Uu="[^"+Lu.replace("\\.","")+"]",Du=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Iu)+/(WCOD+)?/.source.replace("WCOD",Uu)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu)+"$"),Nu=["material","materials","bones","map"];class Ou{constructor(t,e,n){this.path=e,this.parsedPath=n||Ou.parseTrackName(e),this.node=Ou.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ou.Composite(t,e,n):new Ou(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pu,"")}static parseTrackName(t){const e=Du.exec(t);if(null===e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){const t=n.nodeName.substring(i+1);-1!==Nu.indexOf(t)&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=t)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(void 0===e||""===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){const n=function(t){for(let i=0;i<t.length;i++){const r=t[i];if(r.name===e||r.uuid===e)return r;const s=n(r.children);if(s)return s}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ou.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let i=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let e=0;e<t.length;e++)if(t[e].name===i){i=e;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==i){if(void 0===t[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[i]}}const s=t[i];if(void 0===s){const n=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?a=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(void 0!==r){if("morphTargetInfluences"===i){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==t.morphTargetDictionary[r]&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else void 0!==s.fromArray&&void 0!==s.toArray?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ou.Composite=class{constructor(t,e,n){const i=n||Ou.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];void 0!==i&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ou.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ou.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ou.prototype.GetterByBindingType=[Ou.prototype._getValue_direct,Ou.prototype._getValue_array,Ou.prototype._getValue_arrayElement,Ou.prototype._getValue_toArray],Ou.prototype.SetterByBindingTypeAndVersioning=[[Ou.prototype._setValue_direct,Ou.prototype._setValue_direct_setNeedsUpdate,Ou.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_array,Ou.prototype._setValue_array_setNeedsUpdate,Ou.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_arrayElement,Ou.prototype._setValue_arrayElement_setNeedsUpdate,Ou.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_fromArray,Ou.prototype._setValue_fromArray_setNeedsUpdate,Ou.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fu{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,s=r.length,a=new Array(s),o={endingStart:It,endingEnd:It};for(let t=0;t!==s;++t){const e=r[t].createInterpolant(null);a[t]=e,e.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const n=this._clip.duration,i=t._clip.duration,r=i/n,s=n/i;t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,s=this.timeScale;let a=this._timeScaleInterpolant;null===a&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,o[1]=r+n,l[0]=t/s,l[1]=e/s,this}stopWarping(){const t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled)return void this._updateWeight(t);const r=this._startTime;if(null!==r){const i=(t-r)*n;i<0||0===n?e=0:(this._startTime=null,e=n*i)}e*=this._updateTimeScale(t);const s=this._updateTime(e),a=this._updateWeight(t);if(a>0){const t=this._interpolants,e=this._propertyBindings;if(this.blendMode===Ot)for(let n=0,i=t.length;n!==i;++n)t[n].evaluate(s),e[n].accumulateAdditive(a);else for(let n=0,r=t.length;n!==r;++n)t[n].evaluate(s),e[n].accumulate(i,a)}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(null!==n){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),0===i&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(null!==n){e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const s=2202===n;if(0===t)return-1===r?i:s&&1==(1&r)?e-i:i;if(2200===n){-1===r&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else{if(!(i<0)){this.time=i;break t}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===r&&(t>=0?(r=0,this._setEndings(!0,0===this.repetitions,s)):this._setEndings(0===this.repetitions,!0,s)),i>=e||i<0){const n=Math.floor(i/e);i-=e*n,r+=Math.abs(n);const a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===a){const e=t<0;this._setEndings(e,!e,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:n})}}else this.time=i;if(s&&1==(1&r))return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ut,i.endingEnd=Ut):(i.endingStart=t?this.zeroSlopeAtStart?Ut:It:Dt,i.endingEnd=e?this.zeroSlopeAtEnd?Ut:It:Dt)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let s=this._weightInterpolant;null===s&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,o=s.sampleValues;return a[0]=r,o[0]=e,a[1]=r+t,o[1]=n,this}}const Bu=new Float32Array(1);class zu{constructor(t){this.value=t}clone(){return new zu(void 0===this.value.clone?this.value:this.value.clone())}}let Gu=0;function Hu(t,e){return t.distance-e.distance}function Vu(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),!0===i){const i=t.children;for(let t=0,r=i.length;t<r;t++)Vu(i[t],e,n,!0)}}const ku=new me;const Wu=new We,Xu=new We;const ju=new We;const qu=new We,Yu=new Mn,Zu=new Mn;function Ju(t){const e=[];!0===t.isBone&&e.push(t);for(let n=0;n<t.children.length;n++)e.push.apply(e,Ju(t.children[n]));return e}const Ku=new We,$u=new ci,Qu=new ci;const td=new We,ed=new We,nd=new We;const id=new We,rd=new rr;function sd(t,e,n,i,r,s,a){id.set(r,s,a).unproject(i);const o=e[t];if(void 0!==o){const t=n.getAttribute("position");for(let e=0,n=o.length;e<n;e++)t.setXYZ(o[e],id.x,id.y,id.z)}}const ad=new qe;const od=new We;let ld,cd;"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e}})),"undefined"!=typeof window&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e),t.ACESFilmicToneMapping=_,t.AddEquation=o,t.AddOperation=d,t.AdditiveAnimationBlendMode=Ot,t.AdditiveBlending=2,t.AgXToneMapping=x,t.AlphaFormat=1021,t.AlwaysCompare=519,t.AlwaysDepth=1,t.AlwaysStencilFunc=519,t.AmbientLight=nu,t.AnimationAction=Fu,t.AnimationClip=Ph,t.AnimationLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=Ph.parse(t[n]);e.push(i)}return e}},t.AnimationMixer=class extends te{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,s=t._propertyBindings,a=t._interpolants,o=n.uuid,l=this._bindingsByRootAndName;let c=l[o];void 0===c&&(c={},l[o]=c);for(let t=0;t!==r;++t){const r=i[t],l=r.name;let h=c[l];if(void 0!==h)++h.referenceCount,s[t]=h;else{if(h=s[t],void 0!==h){null===h._cacheIndex&&(++h.referenceCount,this._addInactiveBinding(h,o,l));continue}const i=e&&e._propertyBindings[t].binding.parsedPath;h=new Cu(Ou.create(n,l,i),r.ValueTypeName,r.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,o,l),s[t]=h}a[t].resultBuffer=h.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){const e=(t._localRoot||this._root).uuid,n=t._clip.uuid,i=this._actionsByClip[n];this._bindAction(t,i&&i.knownActions[0]),this._addInactiveAction(t,n,e)}const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==n.useCount++&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.useCount&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return null!==e&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let s=r[e];if(void 0===s)s={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=s;else{const e=s.knownActions;t._byClipCacheIndex=e.length,e.push(t)}t._cacheIndex=i.length,i.push(t),s.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,s=this._actionsByClip,a=s[r],o=a.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;delete a.actionByRoot[(t._localRoot||this._root).uuid],0===o.length&&delete s[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.referenceCount&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let s=i[e];void 0===s&&(s={},i[e]=s),s[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,a=s[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete a[r],0===Object.keys(a).length&&delete s[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return void 0===n&&(n=new Mh(new Float32Array(2),new Float32Array(2),1,Bu),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let s="string"==typeof t?Ph.findByName(i,t):t;const a=null!==s?s.uuid:t,o=this._actionsByClip[a];let l=null;if(void 0===n&&(n=null!==s?s.blendMode:Nt),void 0!==o){const t=o.actionByRoot[r];if(void 0!==t&&t.blendMode===n)return t;l=o.knownActions[0],null===s&&(s=l._clip)}if(null===s)return null;const c=new Fu(this,s,e,n);return this._bindAction(c,l),this._addInactiveAction(c,a,r),c}existingAction(t,e){const n=e||this._root,i=n.uuid,r="string"==typeof t?Ph.findByName(n,t):t,s=r?r.uuid:t,a=this._actionsByClip[s];return void 0!==a&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),s=this._accuIndex^=1;for(let a=0;a!==n;++a){e[a]._update(i,t,r,s)}const a=this._bindings,o=this._nActiveBindings;for(let t=0;t!==o;++t)a[t].apply(s);return this}setTime(t){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(void 0!==r){const t=r.knownActions;for(let n=0,i=t.length;n!==i;++n){const i=t[n];this._deactivateAction(i);const r=i._cacheIndex,s=e[e.length-1];i._cacheIndex=null,i._byClipCacheIndex=null,s._cacheIndex=r,e[r]=s,e.pop(),this._removeInactiveBindingsForAction(i)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const t in n){const i=n[t].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}const i=this._bindingsByRootAndName[e];if(void 0!==i)for(const t in i){const e=i[t];e.restoreOriginalState(),this._removeInactiveBinding(e)}}uncacheAction(t,e){const n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}},t.AnimationObjectGroup=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=se(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let e=0,n=arguments.length;e!==n;++e)t[arguments[e].uuid]=e;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length;let a,o=t.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){const h=arguments[c],u=h.uuid;let d=e[u];if(void 0===d){d=o++,e[u]=d,t.push(h);for(let t=0,e=s;t!==e;++t)r[t].push(new Ou(h,n[t],i[t]))}else if(d<l){a=t[d];const o=--l,c=t[o];e[c.uuid]=d,t[d]=c,e[u]=o,t[o]=h;for(let t=0,e=s;t!==e;++t){const e=r[t],s=e[o];let a=e[d];e[d]=s,void 0===a&&(a=new Ou(h,n[t],i[t])),e[o]=a}}else t[d]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const a=arguments[s],o=a.uuid,l=e[o];if(void 0!==l&&l>=r){const s=r++,c=t[s];e[c.uuid]=l,t[l]=c,e[o]=s,t[s]=a;for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[s],r=e[l];e[l]=i,e[s]=r}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,s=t.length;for(let a=0,o=arguments.length;a!==o;++a){const o=arguments[a].uuid,l=e[o];if(void 0!==l)if(delete e[o],l<r){const a=--r,o=t[a],c=--s,h=t[c];e[o.uuid]=l,t[l]=o,e[h.uuid]=a,t[a]=h,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[a],r=e[c];e[l]=i,e[a]=r,e.pop()}}else{const r=--s,a=t[r];r>0&&(e[a.uuid]=l),t[l]=a,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t];e[l]=e[r],e.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(void 0!==i)return r[i];const s=this._paths,a=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);i=r.length,n[t]=i,s.push(t),a.push(e),r.push(h);for(let n=c,i=o.length;n!==i;++n){const i=o[n];h[n]=new Ou(i,t,e)}return h}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){const i=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length-1,o=s[a];e[t[a]]=n,s[n]=o,s.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},t.AnimationUtils=vh,t.ArcCurve=Ol,t.ArrayCamera=qa,t.ArrowHelper=class extends jn{constructor(t=new We(0,0,1),e=new We(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",void 0===ld&&(ld=new Ii,ld.setAttribute("position",new Ti([0,0,0,0,1,0],3)),cd=new sc(0,.5,1,5,1),cd.translate(0,-.5,0)),this.position.copy(e),this.line=new Ml(ld,new fl({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ji(cd,new pi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,s)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{od.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(od,e)}}setLength(t,e=.2*t,n=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},t.AttachedBindMode=y,t.Audio=Tu,t.AudioAnalyser=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},t.AudioContext=mu,t.AudioListener=class extends jn{constructor(){super(),this.type="AudioListener",this.context=mu.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new vu}getInput(){return this.gain}removeFilter(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(yu,Mu,Su),bu.set(0,0,-1).applyQuaternion(Mu),e.positionX){const t=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(yu.x,t),e.positionY.linearRampToValueAtTime(yu.y,t),e.positionZ.linearRampToValueAtTime(yu.z,t),e.forwardX.linearRampToValueAtTime(bu.x,t),e.forwardY.linearRampToValueAtTime(bu.y,t),e.forwardZ.linearRampToValueAtTime(bu.z,t),e.upX.linearRampToValueAtTime(n.x,t),e.upY.linearRampToValueAtTime(n.y,t),e.upZ.linearRampToValueAtTime(n.z,t)}else e.setPosition(yu.x,yu.y,yu.z),e.setOrientation(bu.x,bu.y,bu.z,n.x,n.y,n.z)}},t.AudioLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);function a(e){i?i(e):console.error(e),r.manager.itemError(t)}s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(t){try{const n=t.slice(0);mu.getContext().decodeAudioData(n,(function(t){e(t)})).catch(a)}catch(t){a(t)}}),n,i)}},t.AxesHelper=class extends Tl{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new Ii;n.setAttribute("position",new Ti(e,3)),n.setAttribute("color",new Ti([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));super(n,new fl({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(t,e,n){const i=new ci,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BackSide=a,t.BasicDepthPacking=3200,t.BasicShadowMap=0,t.BatchedMesh=ml,t.Bone=Bo,t.BooleanKeyframeTrack=Th,t.Box2=class{constructor(t=new me(1/0,1/0),e=new me(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ku.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ku).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},t.Box3=qe,t.Box3Helper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Ii;i.setIndex(new Mi(n,1)),i.setAttribute("position",new Ti([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new fl({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BoxGeometry=$i,t.BoxHelper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ii;r.setIndex(new Mi(n,1)),r.setAttribute("position",new Mi(i,3)),super(r,new fl({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&ad.setFromObject(this.object),ad.isEmpty())return;const e=ad.min,n=ad.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BufferAttribute=Mi,t.BufferGeometry=Ii,t.BufferGeometryLoader=cu,t.ByteType=1010,t.Cache=Uh,t.Camera=rr,t.CameraHelper=class extends Tl{constructor(t){const e=new Ii,n=new fl({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={};function a(t,e){o(t),o(e)}function o(t){i.push(0,0,0),r.push(0,0,0),void 0===s[t]&&(s[t]=[]),s[t].push(i.length/3-1)}a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4"),e.setAttribute("position",new Ti(i,3)),e.setAttribute("color",new Ti(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update();const l=new ci(16755200),c=new ci(16711680),h=new ci(43775),u=new ci(16777215),d=new ci(3355443);this.setColors(l,c,h,u,d)}setColors(t,e,n,i,r){const s=this.geometry.getAttribute("color");s.setXYZ(0,t.r,t.g,t.b),s.setXYZ(1,t.r,t.g,t.b),s.setXYZ(2,t.r,t.g,t.b),s.setXYZ(3,t.r,t.g,t.b),s.setXYZ(4,t.r,t.g,t.b),s.setXYZ(5,t.r,t.g,t.b),s.setXYZ(6,t.r,t.g,t.b),s.setXYZ(7,t.r,t.g,t.b),s.setXYZ(8,t.r,t.g,t.b),s.setXYZ(9,t.r,t.g,t.b),s.setXYZ(10,t.r,t.g,t.b),s.setXYZ(11,t.r,t.g,t.b),s.setXYZ(12,t.r,t.g,t.b),s.setXYZ(13,t.r,t.g,t.b),s.setXYZ(14,t.r,t.g,t.b),s.setXYZ(15,t.r,t.g,t.b),s.setXYZ(16,t.r,t.g,t.b),s.setXYZ(17,t.r,t.g,t.b),s.setXYZ(18,t.r,t.g,t.b),s.setXYZ(19,t.r,t.g,t.b),s.setXYZ(20,t.r,t.g,t.b),s.setXYZ(21,t.r,t.g,t.b),s.setXYZ(22,t.r,t.g,t.b),s.setXYZ(23,t.r,t.g,t.b),s.setXYZ(24,e.r,e.g,e.b),s.setXYZ(25,e.r,e.g,e.b),s.setXYZ(26,e.r,e.g,e.b),s.setXYZ(27,e.r,e.g,e.b),s.setXYZ(28,e.r,e.g,e.b),s.setXYZ(29,e.r,e.g,e.b),s.setXYZ(30,e.r,e.g,e.b),s.setXYZ(31,e.r,e.g,e.b),s.setXYZ(32,n.r,n.g,n.b),s.setXYZ(33,n.r,n.g,n.b),s.setXYZ(34,n.r,n.g,n.b),s.setXYZ(35,n.r,n.g,n.b),s.setXYZ(36,n.r,n.g,n.b),s.setXYZ(37,n.r,n.g,n.b),s.setXYZ(38,i.r,i.g,i.b),s.setXYZ(39,i.r,i.g,i.b),s.setXYZ(40,r.r,r.g,r.b),s.setXYZ(41,r.r,r.g,r.b),s.setXYZ(42,r.r,r.g,r.b),s.setXYZ(43,r.r,r.g,r.b),s.setXYZ(44,r.r,r.g,r.b),s.setXYZ(45,r.r,r.g,r.b),s.setXYZ(46,r.r,r.g,r.b),s.setXYZ(47,r.r,r.g,r.b),s.setXYZ(48,r.r,r.g,r.b),s.setXYZ(49,r.r,r.g,r.b),s.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap;rd.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),sd("c",e,t,rd,0,0,-1),sd("t",e,t,rd,0,0,1),sd("n1",e,t,rd,-1,-1,-1),sd("n2",e,t,rd,1,-1,-1),sd("n3",e,t,rd,-1,1,-1),sd("n4",e,t,rd,1,1,-1),sd("f1",e,t,rd,-1,-1,1),sd("f2",e,t,rd,1,-1,1),sd("f3",e,t,rd,-1,1,1),sd("f4",e,t,rd,1,1,1),sd("u1",e,t,rd,.7,1.1,-1),sd("u2",e,t,rd,-.7,1.1,-1),sd("u3",e,t,rd,0,2,-1),sd("cf1",e,t,rd,-1,0,1),sd("cf2",e,t,rd,1,0,1),sd("cf3",e,t,rd,0,-1,1),sd("cf4",e,t,rd,0,1,1),sd("cn1",e,t,rd,-1,0,-1),sd("cn2",e,t,rd,1,0,-1),sd("cn3",e,t,rd,0,-1,-1),sd("cn4",e,t,rd,0,1,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},t.CanvasTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},t.CapsuleGeometry=ic,t.CatmullRomCurve3=Vl,t.CineonToneMapping=g,t.CircleGeometry=rc,t.ClampToEdgeWrapping=C,t.Clock=vu,t.Color=ci,t.ColorKeyframeTrack=Eh,t.ColorManagement=Re,t.CompressedArrayTexture=class extends Ul{constructor(t,e,n,i,r,s){super(t,e,n,r,s),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=C}},t.CompressedCubeTexture=class extends Ul{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,b),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},t.CompressedTexture=Ul,t.CompressedTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=[],a=new Ul,o=new zh(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials);let l=0;function c(c){o.load(t[c],(function(t){const n=r.parse(t,!0);s[c]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},l+=1,6===l&&(1===n.mipmapCount&&(a.minFilter=D),a.image=s,a.format=n.format,a.needsUpdate=!0,e&&e(a))}),n,i)}if(Array.isArray(t))for(let e=0,n=t.length;e<n;++e)c(e);else o.load(t,(function(t){const n=r.parse(t,!0);if(n.isCubemap){const t=n.mipmaps.length/n.mipmapCount;for(let e=0;e<t;e++){s[e]={mipmaps:[]};for(let t=0;t<n.mipmapCount;t++)s[e].mipmaps.push(n.mipmaps[e*n.mipmapCount+t]),s[e].format=n.format,s[e].width=n.width,s[e].height=n.height}a.image=s}else a.image.width=n.width,a.image.height=n.height,a.mipmaps=n.mipmaps;1===n.mipmapCount&&(a.minFilter=D),a.format=n.format,a.needsUpdate=!0,e&&e(a)}),n,i);return a}},t.ConeGeometry=ac,t.ConstantAlphaFactor=213,t.ConstantColorFactor=211,t.CubeCamera=or,t.CubeReflectionMapping=b,t.CubeRefractionMapping=T,t.CubeTexture=lr,t.CubeTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new lr;r.colorSpace=Gt;const s=new Gh(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function o(n){s.load(t[n],(function(t){r.images[n]=t,a++,6===a&&(r.needsUpdate=!0,e&&e(r))}),void 0,i)}for(let e=0;e<t.length;++e)o(e);return r}},t.CubeUVReflectionMapping=A,t.CubicBezierCurve=jl,t.CubicBezierCurve3=ql,t.CubicInterpolant=yh,t.CullFaceBack=1,t.CullFaceFront=2,t.CullFaceFrontBack=3,t.CullFaceNone=0,t.Curve=Dl,t.CurvePath=tc,t.CustomBlending=5,t.CustomToneMapping=v,t.CylinderGeometry=sc,t.Cylindrical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return(new this.constructor).copy(this)}},t.Data3DTexture=Ve,t.DataArrayTexture=He,t.DataTexture=zo,t.DataTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zo,a=new zh(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,(function(t){let n;try{n=r.parse(t)}catch(t){if(void 0===i)return void console.error(t);i(t)}void 0!==n.image?s.image=n.image:void 0!==n.data&&(s.image.width=n.width,s.image.height=n.height,s.image.data=n.data),s.wrapS=void 0!==n.wrapS?n.wrapS:C,s.wrapT=void 0!==n.wrapT?n.wrapT:C,s.magFilter=void 0!==n.magFilter?n.magFilter:D,s.minFilter=void 0!==n.minFilter?n.minFilter:D,s.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.colorSpace?s.colorSpace=n.colorSpace:void 0!==n.encoding&&(s.encoding=n.encoding),void 0!==n.flipY&&(s.flipY=n.flipY),void 0!==n.format&&(s.format=n.format),void 0!==n.type&&(s.type=n.type),void 0!==n.mipmaps&&(s.mipmaps=n.mipmaps,s.minFilter=O),1===n.mipmapCount&&(s.minFilter=D),void 0!==n.generateMipmaps&&(s.generateMipmaps=n.generateMipmaps),s.needsUpdate=!0,e&&e(s,n)}),n,i),s}},t.DataUtils=vi,t.DecrementStencilOp=7683,t.DecrementWrapStencilOp=34056,t.DefaultLoadingManager=Nh,t.DepthFormat=q,t.DepthStencilFormat=Y,t.DepthTexture=ns,t.DetachedBindMode=M,t.DirectionalLight=eu,t.DirectionalLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",void 0===e&&(e=1);let i=new Ii;i.setAttribute("position",new Ti([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new fl({fog:!1,toneMapped:!1});this.lightPlane=new Ml(i,r),this.add(this.lightPlane),i=new Ii,i.setAttribute("position",new Ti([0,0,0,0,0,1],3)),this.targetLine=new Ml(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),td.setFromMatrixPosition(this.light.matrixWorld),ed.setFromMatrixPosition(this.light.target.matrixWorld),nd.subVectors(ed,td),this.lightPlane.lookAt(ed),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ed),this.targetLine.scale.z=nd.length()}},t.DiscreteInterpolant=Sh,t.DisplayP3ColorSpace=Vt,t.DodecahedronGeometry=lc,t.DoubleSide=2,t.DstAlphaFactor=206,t.DstColorFactor=208,t.DynamicCopyUsage=35050,t.DynamicDrawUsage=35048,t.DynamicReadUsage=35049,t.EdgesGeometry=pc,t.EllipseCurve=Nl,t.EqualCompare=514,t.EqualDepth=4,t.EqualStencilFunc=514,t.EquirectangularReflectionMapping=E,t.EquirectangularRefractionMapping=w,t.Euler=Pn,t.EventDispatcher=te,t.ExtrudeGeometry=kc,t.FileLoader=zh,t.Float16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=_i(this.array[t*this.itemSize]);return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=gi(e),this}getY(t){let e=_i(this.array[t*this.itemSize+1]);return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=gi(e),this}getZ(t){let e=_i(this.array[t*this.itemSize+2]);return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=gi(e),this}getW(t){let e=_i(this.array[t*this.itemSize+3]);return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=gi(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this.array[t+3]=gi(r),this}},t.Float32BufferAttribute=Ti,t.Float64BufferAttribute=class extends Mi{constructor(t,e,n){super(new Float64Array(t),e,n)}},t.FloatType=H,t.Fog=io,t.FogExp2=no,t.FramebufferTexture=class extends Fe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=P,this.minFilter=P,this.generateMipmaps=!1,this.needsUpdate=!0}},t.FrontSide=s,t.Frustum=gr,t.GLBufferAttribute=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){!0===t&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},t.GLSL1="100",t.GLSL3=Jt,t.GreaterCompare=516,t.GreaterDepth=6,t.GreaterEqualCompare=518,t.GreaterEqualDepth=5,t.GreaterEqualStencilFunc=518,t.GreaterStencilFunc=516,t.GridHelper=class extends Tl{constructor(t=10,e=10,n=4473924,i=8947848){n=new ci(n),i=new ci(i);const r=e/2,s=t/e,a=t/2,o=[],l=[];for(let t=0,c=0,h=-a;t<=e;t++,h+=s){o.push(-a,0,h,a,0,h),o.push(h,0,-a,h,0,a);const e=t===r?n:i;e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3}const c=new Ii;c.setAttribute("position",new Ti(o,3)),c.setAttribute("color",new Ti(l,3));super(c,new fl({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.Group=Ya,t.HalfFloatType=V,t.HemisphereLight=Vh,t.HemisphereLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new jc(e);i.rotateY(.5*Math.PI),this.material=new pi({wireframe:!0,fog:!1,toneMapped:!1}),void 0===this.color&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new Mi(s,3)),this.add(new Ji(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");$u.copy(this.light.color),Qu.copy(this.light.groundColor);for(let t=0,n=e.count;t<n;t++){const i=t<n/2?$u:Qu;e.setXYZ(t,i.r,i.g,i.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Ku.setFromMatrixPosition(this.light.matrixWorld).negate())}},t.IcosahedronGeometry=Xc,t.ImageBitmapLoader=class extends Oh{constructor(t){super(t),this.isImageBitmapLoader=!0,"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),s.then?void s.then((n=>{e&&e(n),r.manager.itemEnd(t)})).catch((t=>{i&&i(t)})):(setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s);const a={};a.credentials="anonymous"===this.crossOrigin?"same-origin":"include",a.headers=this.requestHeader;const o=fetch(t,a).then((function(t){return t.blob()})).then((function(t){return createImageBitmap(t,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(n){return Uh.add(t,n),e&&e(n),r.manager.itemEnd(t),n})).catch((function(e){i&&i(e),Uh.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)}));Uh.add(t,o),r.manager.itemStart(t)}},t.ImageLoader=Gh,t.ImageUtils=Ie,t.IncrementStencilOp=7682,t.IncrementWrapStencilOp=34055,t.InstancedBufferAttribute=ko,t.InstancedBufferGeometry=lu,t.InstancedInterleavedBuffer=class extends so{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},t.InstancedMesh=Ko,t.Int16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int16Array(t),e,n)}},t.Int32BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int32Array(t),e,n)}},t.Int8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int8Array(t),e,n)}},t.IntType=z,t.InterleavedBuffer=so,t.InterleavedBufferAttribute=oo,t.Interpolant=xh,t.InterpolateDiscrete=Ct,t.InterpolateLinear=Lt,t.InterpolateSmooth=Pt,t.InvertStencilOp=5386,t.KeepStencilOp=Yt,t.KeyframeTrack=bh,t.LOD=Ao,t.LatheGeometry=nc,t.Layers=In,t.LessCompare=513,t.LessDepth=2,t.LessEqualCompare=515,t.LessEqualDepth=3,t.LessEqualStencilFunc=515,t.LessStencilFunc=513,t.Light=Hh,t.LightProbe=su,t.Line=Ml,t.Line3=class{constructor(t=new We,e=new We){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Wu.subVectors(t,this.start),Xu.subVectors(this.end,this.start);const n=Xu.dot(Xu);let i=Xu.dot(Wu)/n;return e&&(i=ae(i,0,1)),i}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return(new this.constructor).copy(this)}},t.LineBasicMaterial=fl,t.LineCurve=Yl,t.LineCurve3=Zl,t.LineDashedMaterial=dh,t.LineLoop=El,t.LineSegments=Tl,t.LinearDisplayP3ColorSpace=kt,t.LinearEncoding=Ft,t.LinearFilter=D,t.LinearInterpolant=Mh,t.LinearMipMapLinearFilter=1008,t.LinearMipMapNearestFilter=1007,t.LinearMipmapLinearFilter=O,t.LinearMipmapNearestFilter=N,t.LinearSRGBColorSpace=Ht,t.LinearToneMapping=m,t.LinearTransfer=Wt,t.Loader=Oh,t.LoaderUtils=ou,t.LoadingManager=Dh,t.LoopOnce=2200,t.LoopPingPong=2202,t.LoopRepeat=2201,t.LuminanceAlphaFormat=1025,t.LuminanceFormat=1024,t.MOUSE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t.Material=di,t.MaterialLoader=au,t.MathUtils=pe,t.Matrix3=fe,t.Matrix4=Mn,t.MaxEquation=104,t.Mesh=Ji,t.MeshBasicMaterial=pi,t.MeshDepthMaterial=Ha,t.MeshDistanceMaterial=Va,t.MeshLambertMaterial=hh,t.MeshMatcapMaterial=uh,t.MeshNormalMaterial=ch,t.MeshPhongMaterial=oh,t.MeshPhysicalMaterial=ah,t.MeshStandardMaterial=sh,t.MeshToonMaterial=lh,t.MinEquation=103,t.MirroredRepeatWrapping=L,t.MixOperation=u,t.MultiplyBlending=4,t.MultiplyOperation=h,t.NearestFilter=P,t.NearestMipMapLinearFilter=1005,t.NearestMipMapNearestFilter=1004,t.NearestMipmapLinearFilter=U,t.NearestMipmapNearestFilter=I,t.NeverCompare=512,t.NeverDepth=0,t.NeverStencilFunc=512,t.NoBlending=0,t.NoColorSpace=zt,t.NoToneMapping=p,t.NormalAnimationBlendMode=Nt,t.NormalBlending=1,t.NotEqualCompare=517,t.NotEqualDepth=7,t.NotEqualStencilFunc=517,t.NumberKeyframeTrack=wh,t.Object3D=jn,t.ObjectLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const a=new zh(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,(function(n){let s=null;try{s=JSON.parse(n)}catch(e){return void 0!==i&&i(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}const a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())return void 0!==i&&i(new Error("THREE.ObjectLoader: Can't load "+t)),void console.error("THREE.ObjectLoader: Can't load "+t);r.parse(s,e)}),n,i)}async loadAsync(t,e){const n=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;const i=new zh(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);const r=await i.loadAsync(t,e),s=JSON.parse(r),a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())throw new Error("THREE.ObjectLoader: Can't load "+t);return await this.parseAsync(s)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),s=this.parseImages(t.images,(function(){void 0!==e&&e(l)})),a=this.parseTextures(t.textures,s),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,o,a,n),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),void 0!==e){let t=!1;for(const e in s)if(s[e].data instanceof HTMLImageElement){t=!0;break}!1===t&&e(l)}return l}async parseAsync(t){const e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),s=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,s),o=this.parseObject(t.object,i,a,s,e),l=this.parseSkeletons(t.skeletons,o);return this.bindSkeletons(o,l),o}parseShapes(t){const e={};if(void 0!==t)for(let n=0,i=t.length;n<i;n++){const i=(new mc).fromJSON(t[n]);e[i.uuid]=i}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse((function(t){t.isBone&&(i[t.uuid]=t)})),void 0!==t)for(let e=0,r=t.length;e<r;e++){const r=(new Vo).fromJSON(t[e],i);n[r.uuid]=r}return n}parseGeometries(t,e){const n={};if(void 0!==t){const i=new cu;for(let r=0,s=t.length;r<s;r++){let s;const a=t[r];switch(a.type){case"BufferGeometry":case"InstancedBufferGeometry":s=i.parse(a);break;default:a.type in nh?s=nh[a.type].fromJSON(a,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${a.type}"`)}s.uuid=a.uuid,void 0!==a.name&&(s.name=a.name),void 0!==a.userData&&(s.userData=a.userData),n[a.uuid]=s}}return n}parseMaterials(t,e){const n={},i={};if(void 0!==t){const r=new au;r.setTextures(e);for(let e=0,s=t.length;e<s;e++){const s=t[e];void 0===n[s.uuid]&&(n[s.uuid]=r.parse(s)),i[s.uuid]=n[s.uuid]}}return i}parseAnimations(t){const e={};if(void 0!==t)for(let n=0;n<t.length;n++){const i=t[n],r=Ph.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function s(t){if("string"==typeof t){const e=t;return function(t){return n.manager.itemStart(t),r.load(t,(function(){n.manager.itemEnd(t)}),void 0,(function(){n.manager.itemError(t),n.manager.itemEnd(t)}))}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){const n=new Dh(e);r=new Gh(n),r.setCrossOrigin(this.crossOrigin);for(let e=0,n=t.length;e<n;e++){const n=t[e],r=n.url;if(Array.isArray(r)){const t=[];for(let e=0,n=r.length;e<n;e++){const n=s(r[e]);null!==n&&(n instanceof HTMLImageElement?t.push(n):t.push(new zo(n.data,n.width,n.height)))}i[n.uuid]=new De(t)}else{const t=s(n.url);i[n.uuid]=new De(t)}}}return i}async parseImagesAsync(t){const e=this,n={};let i;async function r(t){if("string"==typeof t){const n=t,r=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(n)?n:e.resourcePath+n;return await i.loadAsync(r)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){i=new Gh(this.manager),i.setCrossOrigin(this.crossOrigin);for(let e=0,i=t.length;e<i;e++){const i=t[e],s=i.url;if(Array.isArray(s)){const t=[];for(let e=0,n=s.length;e<n;e++){const n=s[e],i=await r(n);null!==i&&(i instanceof HTMLImageElement?t.push(i):t.push(new zo(i.data,i.width,i.height)))}n[i.uuid]=new De(t)}else{const t=await r(i.url);n[i.uuid]=new De(t)}}}return n}parseTextures(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}const i={};if(void 0!==t)for(let r=0,s=t.length;r<s;r++){const s=t[r];void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image);const a=e[s.image],o=a.data;let l;Array.isArray(o)?(l=new lr,6===o.length&&(l.needsUpdate=!0)):(l=o&&o.data?new zo:new Fe,o&&(l.needsUpdate=!0)),l.source=a,l.uuid=s.uuid,void 0!==s.name&&(l.name=s.name),void 0!==s.mapping&&(l.mapping=n(s.mapping,hu)),void 0!==s.channel&&(l.channel=s.channel),void 0!==s.offset&&l.offset.fromArray(s.offset),void 0!==s.repeat&&l.repeat.fromArray(s.repeat),void 0!==s.center&&l.center.fromArray(s.center),void 0!==s.rotation&&(l.rotation=s.rotation),void 0!==s.wrap&&(l.wrapS=n(s.wrap[0],uu),l.wrapT=n(s.wrap[1],uu)),void 0!==s.format&&(l.format=s.format),void 0!==s.internalFormat&&(l.internalFormat=s.internalFormat),void 0!==s.type&&(l.type=s.type),void 0!==s.colorSpace&&(l.colorSpace=s.colorSpace),void 0!==s.encoding&&(l.encoding=s.encoding),void 0!==s.minFilter&&(l.minFilter=n(s.minFilter,du)),void 0!==s.magFilter&&(l.magFilter=n(s.magFilter,du)),void 0!==s.anisotropy&&(l.anisotropy=s.anisotropy),void 0!==s.flipY&&(l.flipY=s.flipY),void 0!==s.generateMipmaps&&(l.generateMipmaps=s.generateMipmaps),void 0!==s.premultiplyAlpha&&(l.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(l.unpackAlignment=s.unpackAlignment),void 0!==s.compareFunction&&(l.compareFunction=s.compareFunction),void 0!==s.userData&&(l.userData=s.userData),i[s.uuid]=l}return i}parseObject(t,e,n,i,r){let s,a,o;function l(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function c(t){if(void 0!==t){if(Array.isArray(t)){const e=[];for(let i=0,r=t.length;i<r;i++){const r=t[i];void 0===n[r]&&console.warn("THREE.ObjectLoader: Undefined material",r),e.push(n[r])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}function h(t){return void 0===i[t]&&console.warn("THREE.ObjectLoader: Undefined texture",t),i[t]}switch(t.type){case"Scene":s=new ro,void 0!==t.background&&(Number.isInteger(t.background)?s.background=new ci(t.background):s.background=h(t.background)),void 0!==t.environment&&(s.environment=h(t.environment)),void 0!==t.fog&&("Fog"===t.fog.type?s.fog=new io(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(s.fog=new no(t.fog.color,t.fog.density)),""!==t.fog.name&&(s.fog.name=t.fog.name)),void 0!==t.backgroundBlurriness&&(s.backgroundBlurriness=t.backgroundBlurriness),void 0!==t.backgroundIntensity&&(s.backgroundIntensity=t.backgroundIntensity);break;case"PerspectiveCamera":s=new sr(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(s.focus=t.focus),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.filmGauge&&(s.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(s.filmOffset=t.filmOffset),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"OrthographicCamera":s=new Lr(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"AmbientLight":s=new nu(t.color,t.intensity);break;case"DirectionalLight":s=new eu(t.color,t.intensity);break;case"PointLight":s=new Qh(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":s=new iu(t.color,t.intensity,t.width,t.height);break;case"SpotLight":s=new Yh(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":s=new Vh(t.color,t.groundColor,t.intensity);break;case"LightProbe":s=(new su).fromJSON(t);break;case"SkinnedMesh":a=l(t.geometry),o=c(t.material),s=new Fo(a,o),void 0!==t.bindMode&&(s.bindMode=t.bindMode),void 0!==t.bindMatrix&&s.bindMatrix.fromArray(t.bindMatrix),void 0!==t.skeleton&&(s.skeleton=t.skeleton);break;case"Mesh":a=l(t.geometry),o=c(t.material),s=new Ji(a,o);break;case"InstancedMesh":a=l(t.geometry),o=c(t.material);const e=t.count,n=t.instanceMatrix,i=t.instanceColor;s=new Ko(a,o,e),s.instanceMatrix=new ko(new Float32Array(n.array),16),void 0!==i&&(s.instanceColor=new ko(new Float32Array(i.array),i.itemSize));break;case"BatchedMesh":a=l(t.geometry),o=c(t.material),s=new ml(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,o),s.geometry=a,s.perObjectFrustumCulled=t.perObjectFrustumCulled,s.sortObjects=t.sortObjects,s._drawRanges=t.drawRanges,s._reservedRanges=t.reservedRanges,s._visibility=t.visibility,s._active=t.active,s._bounds=t.bounds.map((t=>{const e=new qe;e.min.fromArray(t.boxMin),e.max.fromArray(t.boxMax);const n=new dn;return n.radius=t.sphereRadius,n.center.fromArray(t.sphereCenter),{boxInitialized:t.boxInitialized,box:e,sphereInitialized:t.sphereInitialized,sphere:n}})),s._maxGeometryCount=t.maxGeometryCount,s._maxVertexCount=t.maxVertexCount,s._maxIndexCount=t.maxIndexCount,s._geometryInitialized=t.geometryInitialized,s._geometryCount=t.geometryCount,s._matricesTexture=h(t.matricesTexture.uuid);break;case"LOD":s=new Ao;break;case"Line":s=new Ml(l(t.geometry),c(t.material));break;case"LineLoop":s=new El(l(t.geometry),c(t.material));break;case"LineSegments":s=new Tl(l(t.geometry),c(t.material));break;case"PointCloud":case"Points":s=new Pl(l(t.geometry),c(t.material));break;case"Sprite":s=new bo(c(t.material));break;case"Group":s=new Ya;break;case"Bone":s=new Bo;break;default:s=new jn}if(s.uuid=t.uuid,void 0!==t.name&&(s.name=t.name),void 0!==t.matrix?(s.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(s.matrixAutoUpdate=t.matrixAutoUpdate),s.matrixAutoUpdate&&s.matrix.decompose(s.position,s.quaternion,s.scale)):(void 0!==t.position&&s.position.fromArray(t.position),void 0!==t.rotation&&s.rotation.fromArray(t.rotation),void 0!==t.quaternion&&s.quaternion.fromArray(t.quaternion),void 0!==t.scale&&s.scale.fromArray(t.scale)),void 0!==t.up&&s.up.fromArray(t.up),void 0!==t.castShadow&&(s.castShadow=t.castShadow),void 0!==t.receiveShadow&&(s.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.bias&&(s.shadow.bias=t.shadow.bias),void 0!==t.shadow.normalBias&&(s.shadow.normalBias=t.shadow.normalBias),void 0!==t.shadow.radius&&(s.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&s.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(s.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(s.visible=t.visible),void 0!==t.frustumCulled&&(s.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(s.renderOrder=t.renderOrder),void 0!==t.userData&&(s.userData=t.userData),void 0!==t.layers&&(s.layers.mask=t.layers),void 0!==t.children){const a=t.children;for(let t=0;t<a.length;t++)s.add(this.parseObject(a[t],e,n,i,r))}if(void 0!==t.animations){const e=t.animations;for(let t=0;t<e.length;t++){const n=e[t];s.animations.push(r[n])}}if("LOD"===t.type){void 0!==t.autoUpdate&&(s.autoUpdate=t.autoUpdate);const e=t.levels;for(let t=0;t<e.length;t++){const n=e[t],i=s.getObjectByProperty("uuid",n.object);void 0!==i&&s.addLevel(i,n.distance,n.hysteresis)}}return s}bindSkeletons(t,e){0!==Object.keys(e).length&&t.traverse((function(t){if(!0===t.isSkinnedMesh&&void 0!==t.skeleton){const n=e[t.skeleton];void 0===n?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",t.skeleton):t.bind(n,t.bindMatrix)}}))}},t.ObjectSpaceNormalMap=1,t.OctahedronGeometry=jc,t.OneFactor=201,t.OneMinusConstantAlphaFactor=214,t.OneMinusConstantColorFactor=212,t.OneMinusDstAlphaFactor=207,t.OneMinusDstColorFactor=209,t.OneMinusSrcAlphaFactor=c,t.OneMinusSrcColorFactor=203,t.OrthographicCamera=Lr,t.P3Primaries=qt,t.PCFShadowMap=n,t.PCFSoftShadowMap=i,t.PMREMGenerator=Hr,t.Path=ec,t.PerspectiveCamera=sr,t.Plane=pr,t.PlaneGeometry=xr,t.PlaneHelper=class extends Ml{constructor(t,e=1,n=16776960){const i=n,r=new Ii;r.setAttribute("position",new Ti([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),r.computeBoundingSphere(),super(r,new fl({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const s=new Ii;s.setAttribute("position",new Ti([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),s.computeBoundingSphere(),this.add(new Ji(s,new pi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},t.PointLight=Qh,t.PointLightHelper=class extends Ji{constructor(t,e,n){super(new Zc(e,4,2),new pi({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},t.Points=Pl,t.PointsMaterial=wl,t.PolarGridHelper=class extends Tl{constructor(t=10,e=16,n=8,i=64,r=4473924,s=8947848){r=new ci(r),s=new ci(s);const a=[],o=[];if(e>1)for(let n=0;n<e;n++){const i=n/e*(2*Math.PI),l=Math.sin(i)*t,c=Math.cos(i)*t;a.push(0,0,0),a.push(l,0,c);const h=1&n?r:s;o.push(h.r,h.g,h.b),o.push(h.r,h.g,h.b)}for(let e=0;e<n;e++){const l=1&e?r:s,c=t-t/n*e;for(let t=0;t<i;t++){let e=t/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c;a.push(n,0,r),o.push(l.r,l.g,l.b),e=(t+1)/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c,a.push(n,0,r),o.push(l.r,l.g,l.b)}}const l=new Ii;l.setAttribute("position",new Ti(a,3)),l.setAttribute("color",new Ti(o,3));super(l,new fl({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.PolyhedronGeometry=oc,t.PositionalAudio=class extends Tu{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),!0===this.hasPlaybackControl&&!1===this.isPlaying)return;this.matrixWorld.decompose(Eu,wu,Au),Ru.set(0,0,1).applyQuaternion(wu);const e=this.panner;if(e.positionX){const t=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Eu.x,t),e.positionY.linearRampToValueAtTime(Eu.y,t),e.positionZ.linearRampToValueAtTime(Eu.z,t),e.orientationX.linearRampToValueAtTime(Ru.x,t),e.orientationY.linearRampToValueAtTime(Ru.y,t),e.orientationZ.linearRampToValueAtTime(Ru.z,t)}else e.setPosition(Eu.x,Eu.y,Eu.z),e.setOrientation(Ru.x,Ru.y,Ru.z)}},t.PropertyBinding=Ou,t.PropertyMixer=Cu,t.QuadraticBezierCurve=Jl,t.QuadraticBezierCurve3=Kl,t.Quaternion=ke,t.QuaternionKeyframeTrack=Rh,t.QuaternionLinearInterpolant=Ah,t.RED_GREEN_RGTC2_Format=At,t.RED_RGTC1_Format=36283,t.REVISION=e,t.RGBADepthPacking=3201,t.RGBAFormat=j,t.RGBAIntegerFormat=K,t.RGBA_ASTC_10x10_Format=yt,t.RGBA_ASTC_10x5_Format=_t,t.RGBA_ASTC_10x6_Format=vt,t.RGBA_ASTC_10x8_Format=xt,t.RGBA_ASTC_12x10_Format=Mt,t.RGBA_ASTC_12x12_Format=St,t.RGBA_ASTC_4x4_Format=ct,t.RGBA_ASTC_5x4_Format=ht,t.RGBA_ASTC_5x5_Format=ut,t.RGBA_ASTC_6x5_Format=dt,t.RGBA_ASTC_6x6_Format=pt,t.RGBA_ASTC_8x5_Format=mt,t.RGBA_ASTC_8x6_Format=ft,t.RGBA_ASTC_8x8_Format=gt,t.RGBA_BPTC_Format=bt,t.RGBA_ETC2_EAC_Format=lt,t.RGBA_PVRTC_2BPPV1_Format=st,t.RGBA_PVRTC_4BPPV1_Format=rt,t.RGBA_S3TC_DXT1_Format=Q,t.RGBA_S3TC_DXT3_Format=tt,t.RGBA_S3TC_DXT5_Format=et,t.RGB_BPTC_SIGNED_Format=Tt,t.RGB_BPTC_UNSIGNED_Format=Et,t.RGB_ETC1_Format=at,t.RGB_ETC2_Format=ot,t.RGB_PVRTC_2BPPV1_Format=it,t.RGB_PVRTC_4BPPV1_Format=nt,t.RGB_S3TC_DXT1_Format=$,t.RGFormat=1030,t.RGIntegerFormat=J,t.RawShaderMaterial=rh,t.Ray=yn,t.Raycaster=class{constructor(t,e,n=0,i=1/0){this.ray=new yn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new In,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort(Hu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Vu(t[i],this,n,e);return n.sort(Hu),n}},t.Rec709Primaries=jt,t.RectAreaLight=iu,t.RedFormat=1028,t.RedIntegerFormat=Z,t.ReinhardToneMapping=f,t.RenderTarget=ze,t.RepeatWrapping=R,t.ReplaceStencilOp=7681,t.ReverseSubtractEquation=102,t.RingGeometry=qc,t.SIGNED_RED_GREEN_RGTC2_Format=Rt,t.SIGNED_RED_RGTC1_Format=wt,t.SRGBColorSpace=Gt,t.SRGBTransfer=Xt,t.Scene=ro,t.ShaderChunk=yr,t.ShaderLib=Sr,t.ShaderMaterial=ir,t.ShadowMaterial=ih,t.Shape=mc,t.ShapeGeometry=Yc,t.ShapePath=class{constructor(){this.type="ShapePath",this.color=new ci,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new ec,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(t,e){const n=e.length;let i=!1;for(let r=n-1,s=0;s<n;r=s++){let n=e[r],a=e[s],o=a.x-n.x,l=a.y-n.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(n=e[s],o=-o,a=e[r],l=-l),t.y<n.y||t.y>a.y)continue;if(t.y===n.y){if(t.x===n.x)return!0}else{const e=l*(t.x-n.x)-o*(t.y-n.y);if(0===e)return!0;if(e<0)continue;i=!i}}else{if(t.y!==n.y)continue;if(a.x<=t.x&&t.x<=n.x||n.x<=t.x&&t.x<=a.x)return!0}}return i}const n=Gc.isClockWise,i=this.subPaths;if(0===i.length)return[];let r,s,a;const o=[];if(1===i.length)return s=i[0],a=new mc,a.curves=s.curves,o.push(a),o;let l=!n(i[0].getPoints());l=t?!l:l;const c=[],h=[];let u,d,p=[],m=0;h[m]=void 0,p[m]=[];for(let e=0,a=i.length;e<a;e++)s=i[e],u=s.getPoints(),r=n(u),r=t?!r:r,r?(!l&&h[m]&&m++,h[m]={s:new mc,p:u},h[m].s.curves=s.curves,l&&m++,p[m]=[]):p[m].push({h:s,p:u[0]});if(!h[0])return function(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n],r=new mc;r.curves=i.curves,e.push(r)}return e}(i);if(h.length>1){let t=!1,n=0;for(let t=0,e=h.length;t<e;t++)c[t]=[];for(let i=0,r=h.length;i<r;i++){const r=p[i];for(let s=0;s<r.length;s++){const a=r[s];let o=!0;for(let r=0;r<h.length;r++)e(a.p,h[r].p)&&(i!==r&&n++,o?(o=!1,c[r].push(a)):t=!0);o&&c[i].push(a)}}n>0&&!1===t&&(p=c)}for(let t=0,e=h.length;t<e;t++){a=h[t].s,o.push(a),d=p[t];for(let t=0,e=d.length;t<e;t++)a.holes.push(d[t].h)}return o}},t.ShapeUtils=Gc,t.ShortType=1011,t.Skeleton=Vo,t.SkeletonHelper=class extends Tl{constructor(t){const e=Ju(t),n=new Ii,i=[],r=[],s=new ci(0,0,1),a=new ci(0,1,0);for(let t=0;t<e.length;t++){const n=e[t];n.parent&&n.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Ti(i,3)),n.setAttribute("color",new Ti(r,3));super(n,new fl({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");Zu.copy(this.root.matrixWorld).invert();for(let t=0,n=0;t<e.length;t++){const r=e[t];r.parent&&r.parent.isBone&&(Yu.multiplyMatrices(Zu,r.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n,qu.x,qu.y,qu.z),Yu.multiplyMatrices(Zu,r.parent.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n+1,qu.x,qu.y,qu.z),n+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}},t.SkinnedMesh=Fo,t.Source=De,t.Sphere=dn,t.SphereGeometry=Zc,t.Spherical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){const t=1e-6;return this.phi=Math.max(t,Math.min(Math.PI-t,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return(new this.constructor).copy(this)}},t.SphericalHarmonics3=ru,t.SplineCurve=$l,t.SpotLight=Yh,t.SpotLightHelper=class extends jn{constructor(t,e){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const n=new Ii,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let t=0,e=1,n=32;t<n;t++,e++){const r=t/n*Math.PI*2,s=e/n*Math.PI*2;i.push(Math.cos(r),Math.sin(r),1,Math.cos(s),Math.sin(s),1)}n.setAttribute("position",new Ti(i,3));const r=new fl({fog:!1,toneMapped:!1});this.cone=new Tl(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),ju.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ju),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},t.Sprite=bo,t.SpriteMaterial=lo,t.SrcAlphaFactor=l,t.SrcAlphaSaturateFactor=210,t.SrcColorFactor=202,t.StaticCopyUsage=35046,t.StaticDrawUsage=Zt,t.StaticReadUsage=35045,t.StereoCamera=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new sr,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new sr,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,_u.copy(t.projectionMatrix);const n=e.eyeSep/2,i=n*e.near/e.focus,r=e.near*Math.tan(ie*e.fov*.5)/e.zoom;let s,a;gu.elements[12]=-n,fu.elements[12]=n,s=-r*e.aspect+i,a=r*e.aspect+i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraL.projectionMatrix.copy(_u),s=-r*e.aspect-i,a=r*e.aspect-i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraR.projectionMatrix.copy(_u)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(gu),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(fu)}},t.StreamCopyUsage=35042,t.StreamDrawUsage=35040,t.StreamReadUsage=35041,t.StringKeyframeTrack=Ch,t.SubtractEquation=101,t.SubtractiveBlending=3,t.TOUCH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},t.TangentSpaceNormalMap=0,t.TetrahedronGeometry=Jc,t.Texture=Fe,t.TextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new Fe,s=new Gh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,(function(t){r.image=t,r.needsUpdate=!0,void 0!==e&&e(r)}),n,i),r}},t.TorusGeometry=Kc,t.TorusKnotGeometry=$c,t.Triangle=ri,t.TriangleFanDrawMode=2,t.TriangleStripDrawMode=1,t.TrianglesDrawMode=0,t.TubeGeometry=Qc,t.TwoPassDoubleSide=2,t.UVMapping=S,t.Uint16BufferAttribute=Si,t.Uint32BufferAttribute=bi,t.Uint8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8Array(t),e,n)}},t.Uint8ClampedBufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},t.Uniform=zu,t.UniformsGroup=class extends te{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.usage=Zt,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return-1!==e&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let t=0,n=e.length;t<n;t++){const n=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0;t<n.length;t++)this.uniforms.push(n[t].clone())}return this}clone(){return(new this.constructor).copy(this)}},t.UniformsLib=Mr,t.UniformsUtils=nr,t.UnsignedByteType=F,t.UnsignedInt248Type=X,t.UnsignedIntType=G,t.UnsignedShort4444Type=k,t.UnsignedShort5551Type=W,t.UnsignedShortType=B,t.VSMShadowMap=r,t.Vector2=me,t.Vector3=We,t.Vector4=Be,t.VectorKeyframeTrack=Lh,t.VideoTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isVideoTexture=!0,this.minFilter=void 0!==s?s:D,this.magFilter=void 0!==r?r:D,this.generateMipmaps=!1;const c=this;"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback((function e(){c.needsUpdate=!0,t.requestVideoFrameCallback(e)}))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;!1==="requestVideoFrameCallback"in t&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},t.WebGL1Renderer=eo,t.WebGL3DRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ve(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLArrayRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new He(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLCoordinateSystem=$t,t.WebGLCubeRenderTarget=cr,t.WebGLMultipleRenderTargets=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLMultipleRenderTargets=!0;const r=this.texture;this.texture=[];for(let t=0;t<n;t++)this.texture[t]=r.clone(),this.texture[t].isRenderTargetTexture=!0}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=t,this.texture[i].image.height=e,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}copy(t){this.dispose(),this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.texture.length=0;for(let e=0,n=t.texture.length;e<n;e++)this.texture[e]=t.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}},t.WebGLRenderTarget=Ge,t.WebGLRenderer=to,t.WebGLUtils=ja,t.WebGPUCoordinateSystem=Qt,t.WireframeGeometry=th,t.WrapAroundEnding=Dt,t.ZeroCurvatureEnding=It,t.ZeroFactor=200,t.ZeroSlopeEnding=Ut,t.ZeroStencilOp=0,t._SRGBAFormat=Kt,t.createCanvasElement=Me,t.sRGBEncoding=Bt}));

;
const T = THREE
const v = (x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const clamp = T.MathUtils.clamp
let seed=33889
function rand(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296 }
const rooms=[
 ['heart','心脏','循环系统',0,0,0,0xfa4658,0x390d24,'心脏收缩时，血液被推向肺和全身。舒张时，心腔重新充盈。','绕到心脏背面，找一找贴着心肌分叉的冠状血管。'],
 ['alveoli','肺泡','呼吸系统',-142,98,-64,0xff7392,0x251737,'肺泡像一串串小气囊，周围布满毛细血管。氧气进入血液，二氧化碳沿相反方向进入肺泡。','飞近气囊之间的空隙，观察包绕肺泡的血管。'],
 ['neuron','神经元','神经系统',0,298,-30,0x466cfa,0x090e32,'神经元借助树突接收输入。动作电位沿轴突传播，信号可以通过突触传给下一个细胞。','沿着发光的突起飞行，跟随脉冲寻找分支。'],
 ['muscle','骨骼肌','运动系统',186,62,27,0xff6244,0x3a0c1d,'骨骼肌由许多肌纤维组成。肌纤维中的肌节缩短，肌肉就能产生拉力。','顺着肌纤维飞，观察反复出现的明暗横纹。'],
 ['liver','肝小叶','消化系统',-153,-101,43,0xe89534,0x2e0c24,'经典肝小叶常被画成六边形。血液从周边经过肝血窦，流向小叶的中央静脉。','移到小叶上方，寻找向中心汇聚的血窦。'],
 ['kidney','肾小球','泌尿系统',123,-128,-78,0x13bdbe,0x031e2b,'肾小球是一团盘曲的毛细血管。水和小分子可以进入肾小囊，血细胞和大多数蛋白质则留在血管中。','贴近毛细血管团，绕一圈看它怎样盘曲。'],
 ['gut','小肠绒毛','消化系统',-19,-229,36,0xff9956,0x331427,'小肠内表面有密集的绒毛，能增加吸收面积。绒毛内部有毛细血管和淋巴管。','下潜至绒毛之间，再从顶端俯瞰这片森林。'],
 ['bone','松质骨','骨骼系统',134,-338,8,0xe7ab64,0x271828,'松质骨由互相连接的骨小梁支撑，小梁之间的空隙可以容纳骨髓。红骨髓是产生血细胞的场所。','沿着骨小梁穿过孔隙，寻找骨髓里的细胞。'],
 ['dna','DNA 双螺旋','细胞核',-164,-358,-32,0x5e42f2,0x0e0934,'DNA 的两条链围成双螺旋。内侧的碱基互补配对，A 配 T，G 配 C。','绕着螺旋上升，看两条长链之间的碱基对。'],
 ['brain','大脑','神经系统',0,446,-34,0xb877ee,0x1c123b,'大脑左右半球表面有密集的脑沟和脑回。折叠让更多大脑皮层容纳在颅腔里。','沿两半球之间的大脑纵裂飞到后下方，寻找小脑与脑干。'],
 ['eye','眼球','感觉器官',-157,419,29,0x52dadd,0x081f39,'光线穿过角膜和瞳孔，经过晶状体等结构折射后在视网膜上成像。视觉信息沿视神经传向大脑。','从眼球切面穿过晶状体，沿光路飞到视网膜。'],
 ['ear','内耳','感觉器官',154,407,18,0x74befc,0x141436,'耳蜗参与听觉，三条半规管感受头部的旋转运动。前庭里的椭圆囊和球囊还可以感受直线加速度。','沿蜗壳形的耳蜗绕行，辨认朝向不同的三个半规管。'],
 ['skin','皮肤','皮肤系统',316,137,0,0xee975d,0x381527,'皮肤外层是表皮，下面是真皮，再深处为皮下组织。真皮内有血管、神经和皮肤附属器。','沿毛囊往下，看看盘曲的汗腺和成团的脂肪。'],
 ['mouth','口腔','消化系统',-148,269,65,0xee7b77,0x350c26,'牙齿把食物切碎磨细，舌头搅拌并把食团推向咽部。唾液中的淀粉酶开始分解淀粉。','穿过上下牙弓，沿舌面向后看软腭和悬雍垂。'],
 ['stomach','胃','消化系统',-294,-110,-28,0xd7548c,0x36102d,'食物经贲门进入胃，在胃壁运动和胃液作用下形成食糜，再经幽门进入十二指肠。','进入胃的剖面，沿胃皱襞观察两端的开口。'],
 ['colon','肠道','消化系统',-160,-234,80,0xff8350,0x340e1f,'小肠负责大部分营养物质的消化和吸收。结肠环绕部分小肠，能吸收水和电解质。','顺着结肠袋环行，再找找盲肠边上的阑尾。'],
 ['pancreas','胰腺与胆道','消化系统',-300,-239,29,0xc9ba36,0x27200f,'胆囊储存和浓缩肝脏产生的胆汁。胆汁和胰液通过各自的管道进入十二指肠，参与消化。','从绿色胆囊追踪胆管，找到胰头旁的十二指肠。'],
 ['airway','气管与肺','呼吸系统',6,161,175,0x42cdcc,0x0b243c,'气管分为左右主支气管，进入肺后反复分支，最终通向肺泡。膈肌收缩有助于吸气。','进入左右肺的分叉处，跟随一条支气管向末端飞。'],
 ['spleen','脾脏','淋巴与免疫',126,-61,117,0xa052cb,0x25082c,'脾脏过滤血液。红髓参与清除衰老的红细胞，白髓参与对血源性抗原的免疫应答。','从血管进入脾门的一侧绕到切面，分辨红髓和白髓。'],
 ['urinary','肾脏与膀胱','泌尿系统',273,-147,27,0x4c9de5,0x081e33,'肾脏形成尿液。尿液经左右输尿管流入膀胱暂存，排尿时再经尿道排出。','从两侧肾门向下飞，追踪输尿管进入膀胱的路径。'],
 ['pelvis','子宫与卵巢','女性生殖系统',-65,-480,19,0xed6895,0x350f2c,'卵巢产生卵细胞并分泌激素。输卵管伞接近卵巢，另一端通入子宫腔。','观察子宫腔，再沿输卵管到达伞端和卵巢。'],
 ['prostate','前列腺与睾丸','男性生殖系统',96,-480,9,0x5dbfbf,0x081e37,'睾丸产生精子，附睾参与精子成熟。输精管向盆腔走行，精囊和前列腺分泌的液体构成精液的一部分。','从后方观察膀胱下方的前列腺，沿输精管寻找附睾。'],
 ['thyroid','甲状腺','内分泌系统',145,214,111,0xe6864d,0x38192a,'甲状腺位于颈部气管的前方和两侧。甲状腺激素参与调节代谢，甲状旁腺则参与血钙调节。','转到双叶背面寻找甲状旁腺，注意两叶之间的峡部。'],
 ['lymph','淋巴结','淋巴与免疫',300,0,-50,0x46c895,0x042b32,'淋巴液由输入淋巴管进入淋巴结。免疫细胞在这里识别抗原，淋巴液再经输出淋巴管离开。','观察切面外侧的皮质滤泡和淋巴结门处的血管。'],
 ['cell','细胞内部','细胞生物学',-298,-367,6,0x5178e5,0x100e34,'细胞膜围成细胞的边界。细胞核储存遗传信息，线粒体参与供能，内质网和高尔基体参与蛋白质的加工和运输。','穿过细胞膜，寻找细胞核、线粒体、内质网和高尔基体。']
].map(([kind,name,system,x,y,z,tint,fog,info,tip],i)=>({i,kind,name,system,pos:v(x,y,z),tint:new T.Color(tint),fog:new T.Color(fog),info,tip}))
function mergeGeometries(geos){
 const out=new T.BufferGeometry()
 for(const [name,attr] of Object.entries(geos[0].attributes)){
  const length=geos.reduce((s,g)=>s+g.attributes[name].array.length,0)
  const data=new attr.array.constructor(length)
  let i=0
  for(const g of geos){const a=g.attributes[name].array;data.set(a,i);i+=a.length}
  out.setAttribute(name,new T.BufferAttribute(data,attr.itemSize,attr.normalized))
 }
 if(geos[0].index){
  const Index=out.attributes.position.count>65535?Uint32Array:Uint16Array
  const indices=new Index(geos.reduce((n,g)=>n+g.index.count,0))
  let start=0,at=0
  for(const g of geos){
   const data=g.index.array
   for(let i=0;i<data.length;i++)indices[at++]=data[i]+start
   start+=g.attributes.position.count
  }
  out.setIndex(new T.BufferAttribute(indices,1))
 }
 return out
}

// Anterior view along -Z. Surface coordinates keep the coronaries in their grooves.
function makeHeart(root, rand) {
  const T = THREE, heart = new T.Group(), muscle = new T.Group()
  root.add(heart)
  heart.add(muscle)
  const { sin, cos, PI } = Math
  const v = (x,y,z) => new T.Vector3(x,y,z)
  const paint = (color, emissive, specular=0xffac93) =>
    new T.MeshPhongMaterial({color, emissive, specular, shininess:44})
  const myocardium = paint(0xffffff,0x320511,0x9b5950)
  myocardium.vertexColors = true
  const artery = paint(0xe43b31,0x440c04)
  const auricle = paint(0xb62843,0x34050f,0xc7676b)
  const vein = paint(0x3268ab,0x081a45,0x65cbff)
  const gold = paint(0xff873f,0x93230b)
  const cyan = paint(0x399ecd,0x0c355a,0xa7e9ff)
  const cut = paint(0x29081b,0x100107,0x160511)
  cut.side=T.BackSide
  function add(geo, mat, group=heart) {
    const mesh = new T.Mesh(geo,mat)
    group.add(mesh)
    return mesh
  }

  const seam = q => .23 + q*.48
  const belt = a => .74 + .026*sin(a) + .036*cos(2*a)
  function surface(q,a,lift=0) {
    const r = Math.pow(Math.max(0,sin(q*PI)),.56)*(.69+.55*q)
    const groove = Math.exp(-88*sin(a-seam(q))**2)
    const waist = Math.exp(-960*(q-belt(a))**2)
    const bump = .19*sin(3*a+q*7) + .12*sin(5*a-q*8)
    const offset = r*(bump - .78*groove - .8*waist) + lift
    return v(5.35-11.2*q+2.9*q*q + (10.3*r+offset)*sin(a),
             -14+21*q + .55*r*sin(a-.3),
             2.3-4.2*q + (7.6*r+offset)*cos(a))
  }
  const verts=[], colors=[], indices=[], uv=[], cols=168, rows=112
  const base = new T.Color(0xcd2530)
  for(let i=0;i<=rows;i++){
    const q=(1-cos(PI*i/rows))*.5
    for(let j=0;j<cols;j++){
      const a=2*PI*j/cols, k=i*cols+j
      const p=surface(q,a)
      uv.push((p.x+.21*p.z)*.033+.5,(p.y+.26*p.z)*.035+.5)
      verts.push(p.x,p.y,p.z)
      const shade=.94 + .085*sin(a*14+26*q+sin(a*4))+.05*sin(a*29+q*49)
        -.46*Math.exp(-43*sin(a-seam(q))**2)-.26*Math.exp(-650*(q-belt(a))**2)
      colors.push(base.r*shade,base.g*(.72+q*.7),base.b*(1.25-.8*q))
      const m=i*cols+(j+1)%cols
      if(i<rows) indices.push(k,m,k+cols,k+cols,m,m+cols)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const fibers = new Uint8Array(512*512)
  for(let i=0;i<fibers.length;i++){
    const x=i%512, y=i>>9
    const wave=x+.32*y+18*sin(.015*y+.009*x)+3*sin(.077*y+.07*x)
    fibers[i]=128+36*sin(.53*wave)+24*sin(1.58*wave+sin(.04*y))+24*sin(.16*wave+.045*y)
  }
  const tissue=new T.DataTexture(fibers,512,512,grayFormat)
  tissue.magFilter=T.LinearFilter
  tissue.minFilter=T.LinearMipmapLinearFilter
  tissue.generateMipmaps=true
  tissue.needsUpdate=true
  myocardium.bumpMap=tissue
  myocardium.bumpScale=.14
  geo.setIndex(indices)
  geo.computeVertexNormals()
  add(geo,myocardium,muscle)

  // Upper chambers and the two folded atrial appendages.
  function lobe(x,y,z,w,h,d,tilt,mat,fold) {
    const g=new T.SphereGeometry(1,36,24), p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=p.getX(i), b=p.getY(i), c=p.getZ(i)
      p.setXYZ(i,a*w,b*h+fold*sin(a*3+b),c*d*(1+fold*.19*sin(12*a-2*b)))
    }
    g.computeVertexNormals()
    const mesh=add(g,mat)
    mesh.position.set(x,y,z)
    mesh.rotation.z=tilt
  }
  lobe(-6.5,3.1,-1.25,4.45,4.25,4.2,.28,auricle,.15)
  lobe(1.9,4.2,-3.1,5.25,3.28,3.9,.08,artery,.14)
  lobe(-5.9,3.96,3.0,3.9,2.45,2.4,.38,auricle,.46)
  lobe(5.6,4.65,1.5,3.45,2.15,2.7,-.58,artery,.39)

  function vessel(mat,r,coords,start=false) {
    const path = new T.CatmullRomCurve3(coords.map(p=>v(...p)))
    add(new T.TubeGeometry(path,coords.length*4,r,24,false),mat)
    // Recessed openings with rounded lips instead of flat caps.
    for(const t of start?[0,1]:[1]){
      const dir=path.getTangent(t).multiplyScalar(t?1:-1), p=path.getPoint(t)
      const ring=add(new T.TorusGeometry(.912*r,.092*r,8,24),mat)
      ring.position.copy(p)
      ring.quaternion.setFromUnitVectors(v(0,0,1),dir)
      const hole=add(new T.SphereGeometry(r*.91,24,8,0,PI*2,PI/2,PI/2),cut)
      hole.scale.y=.64
      hole.position.copy(p)
      hole.quaternion.setFromUnitVectors(v(0,1,0),dir)
    }
  }
  vessel(artery,2.25,[[-1,2,1],[-2.3,7.4,1.2],[-1.4,10,.2],[1.3,11.1,-1.8],[4.4,9.6,-4.4],[4.8,5.4,-6.2],[4,1,-6.3],[3.8,-5.4,-7.1]])
  vessel(artery,1.01,[[-1.15,10.1,0],[-1.9,12,.45],[-3.2,14.25,.9]])
  vessel(artery,.79,[[.5,11,-1],[.8,13,-.7],[.6,15.1,-.5]])
  vessel(artery,.87,[[2.5,10.4,-2.8],[3.35,12.7,-2.7],[4.6,14.1,-2.85]])
  vessel(vein,1.75,[[-6.8,11.9,-.5],[-6.6,8,-.8],[-6.9,3,-1.4],[-7.1,0,-3],[-6.1,-6.25,-5]],true)
  for(const s of [-1,1]) for(const y of [3,5.55])
    vessel(artery,1.05,[[1.5,y,-4.6],[s*5,y,-5.2],[s*9.75,y+.36,-5.95]])
  vessel(vein,1.45,[[1.65,7.35,2],[.8,8.2,-2],[-3.2,8.1,-3.75],[-10.6,8.9,-3.35]])
  vessel(vein,2.05,[[-.35,1.85,3.4],[.3,4.7,4.9],[1.32,7.16,3.63],[3.6,8,1.65],[6.4,8.1,.7],[10,8.94,1.25]])

  // Vessels follow the surface even as the ventricles contract.
  function trace(mat,r,n,at){
    const points=Array.from({length:n+1},(_,i)=>at(i/n))
    const path=new T.CatmullRomCurve3(points)
    const g=new T.TubeGeometry(path,n,r,8,false)
    const centers=path.getSpacedPoints(n)
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const k=Math.floor(i/9), size=1-.92*(k/n)**2.3, center=centers[k]
      const pos=v().fromBufferAttribute(p,i).lerp(center,1-size)
      p.setXYZ(i,pos.x,pos.y,pos.z)
    }
    g.computeVertexNormals()
    add(g,mat,muscle)
  }
  for(const back of [0,PI]){
    const front=back===0
    const axis=q=>seam(q)+back+.03*sin(28*q)
    trace(gold,.275,52,t=>surface(.827-.805*t,axis(.827-.805*t),.19))
    trace(cyan,.205,52,t=>surface(.76-.68*t,axis(.76-.68*t)-.067,.16))
    for(const side of [-1,1]){
      const lat=t=>back+seam(.74)+side*(t*1.88-.05)
      trace(side===1?gold:cyan,.27,40,t=>surface(belt(lat(t)),lat(t),.16))
      for(let j=0;j<4;j++){
        const start=.64-j*.128+rand()*.04
        const length=.55+rand()*.52
        const off=side===1?0:-.067
        const branch=t=>[start-t*(.105+.022*j)+.018*sin((6+j)*t),axis(start)+off+side*(length*t+.035*sin(10*t))]
        const mat=side===1?gold:cyan
        trace(mat,.122,26,t=>surface(...branch(t),.066))
        const [q,a]=branch(.34+rand()*.23)
        trace(mat,.072,14,t=>surface(q-.11*t,a+side*(.18*t+.03*sin((5+j)*t)),.034))
        trace(mat,.061,14,t=>surface(q+.018*t+.012*sin(5*t),a+side*.39*t,.032))
      }
      for(let j=0;j<3;j++){
        const a=lat(.45+j*.21),randLength=rand()*.15
        const mat=(j===1)===front?cyan:gold
        const branch=t=>[belt(a)-t*(.31+randLength),a+side*(.38*t+.045*sin(t*12))]
        trace(mat,.158,27,t=>surface(...branch(t),.105))
        if(front){
          const [q,b]=branch(.39+.1*j)
          trace(mat,.092,19,t=>surface(q-.21*t,b-side*(.23*t+.04*sin(t*9)),.058))
        }
      }
    }
  }
  for(const [group,materials] of [[heart,[artery,auricle,vein,cut]],[muscle,[gold,cyan]]]){
    for(const mat of materials){
      const parts=group.children.filter(part=>part.material===mat)
      const geos=parts.map(part=>{
        part.updateMatrix()
        return part.geometry.applyMatrix4(part.matrix)
      })
      group.remove(...parts)
      add(mergeGeometries(geos),mat,group)
    }
  }
  return time=>{
    const p=(time*1.14)%1
    const beat=Math.exp(-((p-.24)**2)*68)+.22*Math.exp(-((p-.45)**2)*250)
    muscle.scale.set(1-.059*beat,1-.042*beat,1-.066*beat)
    muscle.rotation.y=.047*beat
    heart.scale.setScalar(1+.012*beat)
    heart.rotation.z=.018*beat
  }
}

// All positions are local to the chamber. The moving lights follow the same curves as the tissue.
function makeMicro(root, kind, rand) {
  const T = THREE, v = (x,y,z) => new T.Vector3(x,y,z), pi = Math.PI, tau = 2*pi
  const jitter = r => (rand()-.5)*2*r, offset = r => v(jitter(r),jitter(r),jitter(r))
  const tissue = new T.Group(), fibers = [], colors = [], triangles = [], cells = [], membranes = [], pulses = []
  root.add(tissue)
  const ball = (at, r, tint, shell=false, stretch=1) => (shell ? membranes : cells).push({at,r,tint,stretch})
  // Shared, tapered cross sections keep the branching tissue in one draw call.
  function stem(points, width, start, end, steps=10, sides=8) {
    const path = new T.CatmullRomCurve3(points)
    const frames = path.computeFrenetFrames(steps,false)
    const a = new T.Color(start), b = new T.Color(end)
    for (let i=0; i<=steps; i++) {
      const u=i/steps, p=path.getPointAt(u), base=fibers.length/3
      const col=a.clone().lerp(b,u)
      for (let j=0; j<sides; j++) {
        const t=tau*j/sides, r=width(u,t)
        const q=p.clone().addScaledVector(frames.normals[i],r*Math.cos(t)).addScaledVector(frames.binormals[i],r*Math.sin(t))
        fibers.push(q.x,q.y,q.z)
        colors.push(col.r,col.g,col.b)
        if (i) {
          const n=base+j, m=base+(j+1)%sides
          triangles.push(n-sides,m-sides,n,n,m-sides,m)
        }
      }
    }
    return path
  }
  const texels = new Uint8Array(64*64*4)
  for(let i=0;i<4096;i++){
    const r=Math.hypot(i%64-31.5,(i>>6)-31.5)/32
    texels.set([255,255,255,255*Math.max(0,1-r)**3],4*i)
  }
  const halo = new T.DataTexture(texels,64,64)
  halo.magFilter = T.LinearFilter
  halo.needsUpdate = true
  function glow(p, tint, size, path) {
    const sprite=new T.Sprite(new T.SpriteMaterial({map:halo,color:tint,blending:T.AdditiveBlending,depthWrite:false}))
    sprite.position.copy(p)
    sprite.scale.setScalar(size)
    tissue.add(sprite)
    pulses.push({sprite,path,size,phase:rand()})
  }

  if(kind==='neuron') {
    const centers=[v(-2,1,-1),v(24,-12,-18),v(-24,15,-20),v(-33,-20,5),v(17,27,9)]
    centers.forEach((p,index)=>{
      const s=index ? .58 : 1
      ball(p,4.7*s,0x6ccaff,true,.89)
      ball(p,2.9*s,0x6246c4)
      for(let n=0;n<29;n++)ball(p.clone().addScaledVector(offset(1).normalize(),3.1*s),(.15+rand()*.48)*s,0x74fcff)
      glow(p.clone().add(v(0,0,3.2*s)),0x6dffff,15*s)
      const count=index?6:9
      for(let j=0;j<count;j++){
        const a=j*tau/count+index*.47+jitter(.16)
        const dir=v(Math.cos(a),Math.sin(a),jitter(.7)).normalize()
        const fork=p.clone().addScaledVector(dir,(10+rand()*6)*s)
        const joint=p.clone().lerp(fork,.55).add(offset(1.3*s))
        const tip=fork.clone().addScaledVector(dir,(7+rand()*6)*s).add(offset(s*3))
        ball(tip,.47*s,0x65efff)
        const path=stem([p,joint,fork,tip],u=>s*(.16+2.9/(1+12*u)),0x91fcff,0x4956df,15,9)
        if(!index || j===0)glow(p,0x71ffff,6,path)
        for(let k=0;k<3;k++){
          const q=k===2?joint:fork
          const d=v(-dir.y,dir.x,jitter(.7)).multiplyScalar(k%2?1:-1)
          const to=q.clone().addScaledVector(dir,7*s).addScaledVector(d,s*(4+rand()*10)).add(offset(s*5))
          const bend=q.clone().lerp(to,.55).add(offset(s*2))
          stem([q,bend,to],u=>s*(.46-.36*u),0x3883ef,0xbb8fff,8,6)
          ball(to,s*.38,0x79faff)
          if(k!==2) {
            const bud=bend.clone().addScaledVector(dir,6*s).add(offset(3*s))
            stem([bend,bud],u=>(.22-.15*u)*s,0x7353be,0xa1d6ff,3,5)
            ball(bud,.27*s,0xacd5ff)
          }
        }
      }
    })
    centers.slice(1).forEach((p,i)=>{
      const start=centers[0],mid=start.clone().lerp(p,.52).add(offset(5))
      const path=stem([start,mid,p],u=>.19+.34*Math.sin(u*7*pi)**2,0xab95ff,0x1bc8ef,32)
      glow(start,0xff9dff,8,path)
    })
  }
  if(kind==='alveoli'){
    const base=v(4,-42,-15), joint=v(2,-17,-6)
    ball(joint,3,0xed8876)
    stem([base,v(-1,-31,-8),joint],u=>4.5-u*1.6,0x91456a,0xff927e,16,14)
    const lobules=[v(-10,3,0),v(9,3,1),v(0,12,-7),v(-2,-4,7),v(-26,14,-19),v(28,-1,-16),v(-29,-14,8),v(21,26,-14)]
    lobules.forEach((p,i)=>{
      const elbow=joint.clone().lerp(p,.62).add(v(jitter(5),-4,jitter(3)))
      stem([joint,elbow,p],u=>2.45-u*1.4,0xed8876,0xffb5aa,15,10)
      const s=i<4?1:.85
      for(let j=0;j<11;j++) {
        const y=1-2*(j+.5)/11, r=Math.sqrt(1-y*y), t=j*2.4
        const q=p.clone().addScaledVector(v(Math.sin(t)*r,y,Math.cos(t)*r),5*s)
        const rad=s*(2.7+rand()*1.15)
        ball(q,rad,j%4===0?0x81ecff:0xffb4c0,true)
        ball(q,rad*.69,j%4===0?0x359ebb:0xd74c70)
        for(let k=0;k<2;k++){
          const axis=v(jitter(1),jitter(1),jitter(1)).normalize()
          const loop=[]
          for(let n=0;n<=12;n++){
            const a=n*tau/12
            loop.push(v(Math.cos(a),Math.sin(a),.21*Math.sin(3*a)).applyAxisAngle(axis,t+k).multiplyScalar(rad*.98).add(q))
          }
          const vein=stem(loop,()=>.115*s,k?0xb52550:0x168baf,k?0xff445a:0x64dbff,15,5)
          if(!k&&!j)glow(q,0x83f7ff,5,vein)
        }
      }
      glow(p,0xff8c73,19)
    })
  }
  if(kind==='gut'){
    for(let j=0;j<63;j++){
      const a=2.4*j, r=4.45*Math.sqrt(j)
      const x=r*Math.cos(a), z=r*Math.sin(a)-6
      if(z>10 && Math.abs(x)<16)continue
      const base=v(x,-Math.sqrt(47*47-x*x-z*z),z)
      const h=base.y+25+rand()*12+17*Math.exp(-r*r/140)
      const tip=v(x*.96+jitter(2.7),h,z+jitter(2))
      const mid=base.clone().lerp(tip,.58).add(v(3.9,0,jitter(3)))
      const thick=2.25+rand()*.95
      const path=stem([base,mid,tip],(u,t)=>thick*(1.1-.32*u+.085*Math.sin(5*t+u*3))*Math.sqrt(1-u**10),
        0x973532,j%3?0xffad44:0xffd37b,19,15)
      const rim=[]
      for(let n=0;n<25;n++){
        const u=n/24, t=u*pi*3
        rim.push(path.getPointAt(u).addScaledVector(v(Math.cos(t),0,Math.sin(t)),thick*(1.16-.32*u)*Math.sqrt(1-u**10)))
      }
      const vessel=stem(rim,()=>.125,0xb92237,0xff7735,25,5)
      if(j%5===0)glow(base,0xffde60,7,vessel)
      for(let n=0;n<12;n++){
        const t=tau*n/12, u=.87+rand()*.12
        const q=path.getPointAt(u).addScaledVector(v(Math.cos(t),0,Math.sin(t)),thick*(1.09-.32*u)*Math.sqrt(1-u**10))
        ball(q,.27+rand()*.22,0xffc055)
      }
    }
    for(let n=0;n<18;n++) {
      const q=v(jitter(25),jitter(12)+12,jitter(18))
      ball(q,.5,0xff9833)
      glow(q,0xffb237,6)
    }
  }
  if(kind==='bone'){
    const nodes=[]
    for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
      const p=v(16*x,16*y,16*z).add(offset(5))
      if(p.length()>43 || (p.z>6&&Math.hypot(p.x,p.y)<16)) continue
      nodes.push(p)
      ball(p,3.35,0xefbc80)
      for(let j=0;j<7;j++){
        const q=p.clone().addScaledVector(offset(1).normalize(),3.25)
        ball(q,.58+rand()*.75,j===2?0xffb02e:j%2?0xc33544:0x861936)
      }
    }
    nodes.forEach((p,i)=>{
      const sites=nodes.slice(i+1).filter(q=>q.distanceTo(p)<22).sort((a,b)=>p.distanceToSquared(a)-p.distanceToSquared(b))
      for(const q of sites.slice(0,4)){
        const mid=p.clone().lerp(q,.5).add(offset(2.8))
        const w=1+rand()*.35
        stem([p,mid,q],(u,t)=>w*(.85+1.16*(2*u-1)**4+.14*Math.cos(3*t+4*u)),0xffdd94,0xe9b67e,10,8)
      }
      if(i%7===0) {
        const at=p.clone().add(v(0,4,1))
        ball(at,2.35,0xffaf58,true)
        ball(at,1.27,0xff4760)
        glow(at,0xff981e,11)
      }
    })
  }

  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(fibers,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(triangles)
  g.computeVertexNormals()
  tissue.add(new T.Mesh(g,new T.MeshPhongMaterial({vertexColors:true,specular:0x734663,shininess:32,emissive:kind==='neuron'?0x07194d:0x29090a})))
  for(const batch of [cells, membranes]) {
    if(!batch.length) continue
    const shell=batch===membranes
    const mat=new T.MeshPhongMaterial({specular:shell?0xb6fbff:0x657687,shininess:shell?68:39,transparent:shell,opacity:shell ? .37 : 1,depthWrite:!shell,emissive:kind==='neuron'?0x073e76:0x280705})
    if(shell)mat.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float edge = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.);
        outgoingLight += edge * vec3(.9,1.2,1.4);
        diffuseColor.a += .55 * edge;
        #include <opaque_fragment>`)
    }
    const detail=batch.length>300?[7,5]:shell?[18,13]:[11,8]
    const mesh=new T.InstancedMesh(new T.SphereGeometry(1,...detail),mat,batch.length)
    batch.forEach(({at,r,tint,stretch},i)=>{
      mesh.setMatrixAt(i,new T.Matrix4().makeScale(r,r*stretch,r).setPosition(at))
      mesh.setColorAt(i,new T.Color(tint))
    })
    mesh.instanceMatrix.needsUpdate=true
    tissue.add(mesh)
  }
  return time=>{
    if(kind==='alveoli')tissue.scale.setScalar(1+.048*Math.sin(time*1.35))
    if(kind==='gut')tissue.rotation.z=.022*Math.sin(time*1.7)
    for(const {sprite,size,path,phase} of pulses) {
      if(path)path.getPointAt((time*.43+phase)%1,sprite.position)
      sprite.scale.setScalar(size*(1+.17*Math.sin(time*3+phase*tau)))
    }
  }
}

function makeTissue(root,kind,rand){
  const T=THREE,V=T.Vector3,pi=Math.PI,tau=2*pi,{sin,cos}=Math
  const main=new T.Group()
  root.add(main)
  const motion=[]
  const mat=(color,light=.22,alpha=1)=>new T.MeshPhongMaterial({
    color,emissive:color,emissiveIntensity:light,specular:0xffdeb9,shininess:48,
    transparent:alpha<1,opacity:alpha,depthWrite:alpha===1
  })
  function mesh(parent,geo,material){
    const m=new T.Mesh(geo,material)
    parent.add(m)
    return m
  }
  const batches=new Map()
  function tube(parent,points,radius,material,n=32,k=9){
    const curve=new T.CatmullRomCurve3(points)
    const geo=new T.TubeGeometry(curve,n,radius,k)
    if(!batches.has(material))batches.set(material,{parent,geos:[]})
    batches.get(material).geos.push(geo)
    return curve
  }
  const particle=new T.SphereGeometry(1,8,5)
  const tmp=new T.Object3D()
  function copies(parent,geo,material,items){
    const m=new T.InstancedMesh(geo,material,items.length)
    for(const [i,{p,s,angle=0,color}] of items.entries()){
      tmp.position.copy(p)
      tmp.scale.set(...s)
      tmp.rotation.set(0,angle,0)
      tmp.updateMatrix()
      m.setMatrixAt(i,tmp.matrix)
      if(color)m.setColorAt(i,new T.Color(color))
    }
    parent.add(m)
    return m
  }
  function sparks(parent,curves,n,r,color){
    const m=new T.InstancedMesh(particle,new T.MeshBasicMaterial({color}),n)
    m.frustumCulled=false
    parent.add(m)
    const p=new V()
    motion.push(t=>{
      for(let i=0;i<n;i++){
        curves[i%curves.length].getPoint((i*.381966+t*.15)%1,p)
        tmp.matrix.makeScale(r,r,r).setPosition(p)
        m.setMatrixAt(i,tmp.matrix)
      }
      m.instanceMatrix.needsUpdate=true
    })
  }
  function membrane(color){
    return new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true,
      uniforms:{tint:{value:new T.Color(color)}},
      vertexShader:`varying float edge;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          edge=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(p.xyz))),2.);
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`uniform vec3 tint;varying float edge;
        void main(){gl_FragColor=vec4(tint,.055+.67*edge);}`
    })
  }
  if(kind==='kidney'){
    const red=mat(0xd32146),rose=mat(0xff5260),blue=mat(0x218eca),aqua=mat(0x4aafad,.21,.73)
    const pearl=mat(0xffd9a1,.44)
    const polar=(a,r,y)=>new V(r*cos(a),y,r*sin(a))
    // Each capillary loop branches off the incoming arteriole and rejoins the outflow.
    for(let i=0;i<9;i++){
      const angle=tau*i/9
      const path=[new V(-3,11,-3)]
      for(let j=0;j<=36;j++){
        const v=j/36,a=pi*v,b=3*tau*v+angle
        const r=8+1.65*cos(b)
        const p=polar(angle,r*sin(a),r*cos(a))
        p.x-=2*sin(angle)*sin(b)
        p.z+=2*cos(angle)*sin(b)
        path.push(p)
      }
      path.push(new V(0,-5,0),new V(2,0,-.6),new V(3,10,-3))
      tube(main,path,.93,i%3?red:rose,116,10)
    }
    const inlet=[[-51,20,-12],[-34,22,-6],[-22,18,-6],[-12,21,-9],[-6,17,-6],[-3,11,-3],[-1,6,-1]]
    const outlet=[[2,7,-1],[3,10,-3],[3,17,-5],[10,19,-8],[24,27,-11],[33,25,-15],[48,24,-21]]
    tube(main,inlet.map(p=>new V(...p)),2.17,red)
    tube(main,outlet.map(p=>new V(...p)),1.58,rose)
    const shell=mesh(main,new T.SphereGeometry(13.1,44,28,0,tau,.88,pi-.88),membrane(0x7ff7fc))
    shell.rotation.x=pi*.5
    const lip=mesh(main,new T.TorusGeometry(13.1*sin(.88),.28,8,68),mat(0x77fedf,.34,.67))
    lip.position.z=13.1*cos(.88)
    const drain=[[-1,-11,0],[1,-16,0],[8,-18,2],[15,-15,1],[22,-14,-4],[22,-21,-8],[13,-25,-9],[6,-23,-15],[8,-20,-25],[18,-22,-31],[26,-22,-45]]
    const path=drain.map(p=>new V(...p))
    const flow=[tube(main,path,2.42,aqua,65,14)]
    tube(main,path,1.22,blue,60)
    for(let i=0;i<16;i++){
      const a=tau*i/16,b=1.1+(i%4)*.31
      flow.push(new T.CatmullRomCurve3([polar(a,8,b),polar(a,12,b*1.4),polar(a,11,-6),polar(a,5,-11),path[1]]))
    }
    sparks(main,flow,105,.19,0xc0fff0)
    for(let i=0;i<8;i++){
      const a=tau*i/8
      const points=Array.from({length:18},(_,j)=>polar(a+.16*cos(j*.76+i),32+4*sin(j*.81),j*5.65-48))
      if(i===2)continue
      tube(main,points,1.3+rand(),i%2?blue:aqua,47,8)
    }
    const grains=Array.from({length:110},()=>({p:polar(tau*rand(),10+rand()*2,rand()*6-3),s:[.1,.12,.13]}))
    copies(main,particle,pearl,grains)
    motion.push(t=>{main.scale.setScalar(1+.013*sin(t*4.1));main.rotation.y=sin(t*.22)*.12})
  }
  if(kind==='dna'){
    main.rotation.z=-.44
    const helix=(y,i,r=5.6)=>new V(r*cos(y*.335+i*pi),y,r*sin(y*.335+i*pi))
    const beads=[],rods=[],curves=[]
    const strands=[0x31dfed,0xffaf38],bases=[0x44ffc4,0xe65bff,0xff5472,0x78acff]
    for(let i=0;i<2;i++){
      const pts=Array.from({length:109},(_,j)=>helix(j*.5-27,i))
      curves.push(tube(main,pts,.51,mat(strands[i],.51),242,10))
    }
    for(let j=-23;j<=23;j++){
      const y=j*1.12,b=Math.floor(rand()*4)
      for(let i=0;i<2;i++){
        const angle=y*.335+i*pi
        beads.push({p:helix(y,i),s:[.71,.71,.71],color:strands[i]})
        rods.push({p:helix(y,i,2.85),s:[.35,.35,5.27],angle:pi*.5-angle,color:bases[b^i]})
      }
    }
    const tint=mat(0xffffff,0)
    copies(main,new T.SphereGeometry(1,12,8),tint,beads)
    const rod=new T.CylinderGeometry(1,1,1,10).rotateX(pi/2)
    copies(main,rod,tint,rods)
    sparks(main,curves,9,.62,0xd8ffff)
    const chrom=mat(0x8267de,.3)
    const histones=[]
    for(let i=0;i<8;i++){
      const line=[]
      const a=tau*i/8
      if(i===2)continue
      for(let j=0;j<=80;j++){
        const u=j/80,b=a+sin(9*u+i)*.22
        const r=31+5*cos(u*8+i)+2.3*sin(j*.74)
        const p=new V(r*cos(b),u*58-29,r*sin(b))
        line.push(p)
        if(j%6===0)histones.push({p,s:[1.45,1.2,1.45],angle:b})
      }
      tube(root,line,.4,chrom,110,7)
    }
    copies(root,new T.SphereGeometry(1,9,6),mat(0x6646ab),histones)
    motion.push(t=>{main.rotation.y=t*.23;main.position.y=sin(t*.38)*.55})
  }
  if(kind==='liver'){
    main.rotation.x=.94
    main.rotation.y=.13
    const shell=mat(0xa13e49),honey=mat(0xffaa48,.51),vein=mat(0x5d52b9),artery=mat(0xef4a43)
    const blood=mat(0x894073),bile=mat(0x61c59e)
    const hex=new T.CylinderGeometry(1,1.05,1,6),rim=mat(0xbfa8ff,.67)
    const plates=[],flow=[]
    const ray=(x,z,a,r,h)=>new V(x+sin(a)*r,h,z+cos(a)*r)
    for(let i=-1;i<6;i++){
      const angle=pi*i/3,r=i<0?0:24.6,x=r*cos(angle),z=r*sin(angle)
      const top=i<0?4:-4
      const block=mesh(main,new T.CylinderGeometry(14,14,11,6),shell)
      block.position.set(x,top-6,z)
      const core=mesh(main,new T.CylinderGeometry(1.86,1.86,13,20),vein)
      core.position.set(x,top-5.2,z)
      const ring=mesh(main,new T.TorusGeometry(1.9,.19,7,28),rim)
      ring.rotation.x=pi/2
      ring.position.set(x,top+1.28,z)
      for(let j=0;j<6;j++){
        const a=pi*j/3,b=a+pi/3
        const end=ray(x,z,a,14,top)
        tube(main,[end,ray(x,z,b,14,top)],.19,honey,1,7)
        for(let k=0;k<3;k++){
          const stem=ray(x,z,a+(k-1)*.062,12.8,top+.5)
          tube(main,[stem,stem.clone().setY(top-11)],k===1?.46:.29,[artery,vein,bile][k],1,8)
        }
        for(let k=0;k<3;k++){
          const a1=a+k*pi/9
          const pts=Array.from({length:8},(_,l)=>ray(x,z,a1+.041*sin(l*2+j),12.2-l*1.5,top+.62+.11*cos(l*2)))
          flow.push(tube(main,pts,.25,blood,11,6))
          for(let l=0;l<4;l++){
            const d=3.55+l*2.29,w=d*.16
            plates.push({p:ray(x,z,a1+pi/18,d,top),s:[w,.98+rand()*.45,1.32],angle:a1+pi/18,color:[0xb55730,0xe57a39,0xe69e53,0xdb6136][Math.floor(rand()*4)]})
          }
        }
      }
    }
    copies(main,hex,new T.MeshPhongMaterial({specular:0x382118}),plates)
    sparks(main,flow,178,.34,0xffec94)
    motion.push(t=>{honey.emissiveIntensity=.51+.2*sin(t*1.6);main.rotation.y=.13+.085*sin(t*.23)})
  }
  if(kind==='muscle'){
    main.rotation.z=-1.03
    main.rotation.x=.16
    const pink=mat(0xea514f,.13),orange=mat(0xfe8540,.15),paths=[]
    const data=new Uint8Array(32*4)
    for(let i=0;i<32;i++){
      const v=i===16?93:i>9&&i<23?235:i<2||i>30?205:148
      data.set([v,v,v,255],4*i)
    }
    const bands=new T.DataTexture(data,32,1)
    bands.wrapS=T.RepeatWrapping;bands.repeat.x=36;bands.magFilter=T.LinearFilter;bands.needsUpdate=true
    pink.map=orange.map=bands
    for(let i=-1;i<17;i++){
      const a=tau*i/(i<7?7:10),r=i<0?0:i<7?6.6:27
      if(i>=7&&sin(a)>.8)continue
      const pts=Array.from({length:17},(_,j)=>new V(r*cos(a)+2.2*sin(.44*j),(j-8)*(i<7?7.2:6.4),r*sin(a)+cos(j*.3)*1.4))
      tube(main,pts,i<7?2.85:4.1,i%3?pink:orange,50,15)
      const path=pts.map(p=>p.clone().add(new V(3.07*cos(a),0,3.07*sin(a))))
      paths.push(new T.CatmullRomCurve3(path))
    }
    sparks(main,paths,68,.21,0xffeb86)
    const coat=membrane(0xff9d71),fold=mat(0xffad42,.49),matrix=mat(0x971229)
    const outerGeo=new T.SphereGeometry(1,18,12),innerGeo=new T.SphereGeometry(1,14,9)
    for(let i=0;i<16;i++){
      const a=tau*i/7,r=12+rand()*4
      const mito=new T.Group()
      main.add(mito)
      mito.position.set(r*cos(a),-23+i*3,r*sin(a))
      mito.rotation.y=-a;mito.rotation.x=rand()-.5;mito.rotation.z=rand()-.5
      const body=mesh(mito,outerGeo,coat)
      body.scale.set(2,4.6,1.85)
      const inner=mesh(mito,innerGeo,matrix)
      inner.scale.set(1.45,3.8,1.09)
      for(let side of [1,-1]){
        const path=Array.from({length:29},(_,j)=>{
          const f=j/14-1,l=Math.sqrt(1-f*f)
          return new V(l*1.56*sin(j*pi*.5),f*3.95,side*l*1.2)
        })
        mesh(mito,new T.TubeGeometry(new T.CatmullRomCurve3(path),58,.23,7),fold)
      }
    }
    motion.push(t=>{main.scale.y=1+.036*sin(t*2.7);main.scale.x=main.scale.z=1-.016*sin(t*2.7)})
  }
  for(const [material,{parent,geos}] of batches)mesh(parent,geos.length===1?geos[0]:mergeGeometries(geos),material)
  batches.clear()
  return t=>{for(const move of motion)move(t)}
}

function makeSenses(root,kind,rand){
 const {sin,cos,PI:pi,abs,pow}=Math,tau=pi*2
 const main=new T.Group(),batches=new Map(),updates=[]
 root.add(main)
 const paint=(color,emissiveIntensity=.14,opacity=1)=>new T.MeshPhongMaterial({
  color,emissive:color,emissiveIntensity,specular:0xb17b6e,shininess:42,
  transparent:opacity<1,opacity,depthWrite:opacity===1
 })
 const red=paint(0xe42840),blue=paint(0x337cc3),gold=paint(0xffad36,.32),rose=paint(0xdb5964)
 const points=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))
 function add(geo,mat){
  if(!batches.has(mat))batches.set(mat,[])
  batches.get(mat).push(geo)
  return geo
 }
 function ball(pos,size,mat,n=16){
  return add(new T.SphereGeometry(1,n,Math.ceil(n*.66)).scale(...size).translate(...pos),mat)
 }
 function tube(line,r,mat,n=28,k=8){
  const path=new T.CatmullRomCurve3(line.map(p=>p.isVector3?p:v(...p)))
  add(new T.TubeGeometry(path,n,r,k),mat)
  return path
 }
 function sparkle(path,c,r,speed,offset=0){
  const tip=new T.Mesh(new T.SphereGeometry(r,9,6),new T.MeshBasicMaterial({color:c}))
  main.add(tip)
  updates.push(t=>path.getPoint((t*speed+offset)%1,tip.position))
 }
 function sculpt(geo,fn){
  const attr=geo.attributes.position
  for(let i=0;i<attr.count;i++){
   const p=fn(attr.getX(i),attr.getY(i),attr.getZ(i),i)
   attr.setXYZ(i,p.x,p.y,p.z)
  }
  geo.computeVertexNormals()
  return geo
 }
 if(kind==='brain'){
  const cortex=paint(0xffffff,.025),peach=paint(0xe89379),leaf=paint(0xc26965)
  cortex.vertexColors=true
  for(const side of [-1,1]){
   // Warped sulci use the same surface for both the folds and the vessels.
   function fold(x,y,z,colors){
    const X=12.5*pow(Math.max(0,(x+1)/2),1.72),Y=9.2*y,Z=13.7*z
    const a=sin(1.22*Z+.87*sin(.79*X+.88*Y)+.85*sin(1.13*Y-.54*Z)+side*.38)
    const b=cos(.78*X+.77*Y+.42*sin(1.24*Y)+1.47*sin(.71*Z+.32*X))
    const cleft=Y+2.45+.32*Z+sin(.64*Z)
    const depth=.95*Math.exp(-6*a*a)+.83*Math.exp(-7*b*b)+Math.max(0,x)*Math.exp(-cleft*cleft)
    if(colors){
     const color=new T.Color(0xffaca1).lerp(new T.Color(0x691a38),Math.min(1,depth*.79))
     colors.push(color.r,color.g,color.b)
    }
    return v(side*(.19+X-depth*x*.72),2.45+Y-y*depth-.54*z*z,Z-z*depth)
   }
   const colors=[]
   const hemi=sculpt(new T.SphereGeometry(1,112,72),(x,y,z)=>fold(x,y,z,colors))
   hemi.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   if(side<0){
    const f=hemi.index.array
    for(let i=0;i<f.length;i+=3)[f[i],f[i+1]]=[f[i+1],f[i]]
    hemi.computeVertexNormals()
   }
   add(hemi,cortex)
   const surface=(a,b)=>fold(cos(a)*cos(b),sin(b),sin(a)*cos(b))
   for(let j=0;j<3;j++){
    const meridian=t=>-.9+j*.99+t*.3+.13*sin(10*t+side)
    const mat=j===1?blue:red
    tube(points(48,t=>surface(meridian(t),-.68+1.92*t)),.13,mat,55,7)
    for(let k=0;k<4;k++){
     const u=.19+.17*k
     tube(points(12,t=>surface(meridian(u)+.55*(k%2?1:-1)*t,-.68+1.92*u+.25*t+.035*sin(10*t))),.066,mat,13,6)
    }
   }
   const cerebellum=sculpt(new T.SphereGeometry(1,32,36),(x,y,z)=>{
    const r=1+.07*sin(37*y+1.8*sin(3*x))
    return v(side*4.8+5.35*r*x,-5.43+4.4*y,-6.1+5.7*z*r)
   })
   add(cerebellum,leaf)
  }
  tube([[0,1,0],[0,-4,-1],[0,-10,-2],[0,-15.6,-3]],1.76,peach)
  ball([0,-7,.33],[3.2,2.7,2.3],peach,22)
  main.rotation.x=.19
  updates.push(t=>{main.rotation.y=-.59+.11*sin(.29*t);red.emissiveIntensity=.19+.09*sin(4.8*t)})
 }
 if(kind==='eye'){
  const white=paint(0xffe4c6),retina=paint(0xe67d56),choroid=paint(0x952f46)
  const teal=paint(0x12b8b1),glass=paint(0x80eafa,.25,.42),light=paint(0x87faff,.62,.71)
  const angle=.625
  // Posterior hemisphere is retained in the cutaway. The optical axis runs along +X.
  for(const [r,m] of [[12,white],[11.4,choroid],[10.96,retina]]){
   m.side=T.DoubleSide
   add(new T.SphereGeometry(r,46,32,pi,pi,angle,pi-angle).rotateZ(pi/2),m)
   tube(points(64,t=>v(-r*cos(angle+(tau-2*angle)*t),r*sin(angle+(tau-2*angle)*t),0)),r===12?.36:.27,m,83)
  }
  add(new T.SphereGeometry(1,28,18,pi,pi,0,pi/2).scale(7.1,4.25,7.1).rotateZ(pi/2).translate(-9.56,0,0),glass)
  glass.side=T.DoubleSide
  for(const s of [-1,1]){
   tube([[-9.9,s*6.9,0],[-10.2,s*4.3,0],[-10.3,s*2,0]],.31,teal)
   tube([[-9.4,s*7.4,0],[-8,s*6.85,0],[-7.6,s*5.88,0]],.68,choroid)
   for(let i=0;i<6;i++)tube([[-7.8,s*6.3,-i*.55],[-7.5,s*4.28,-i*.34]],.059,white,2,5)
  }
  add(new T.RingGeometry(2,6.7,48,2,pi/2,pi).rotateY(-pi/2).translate(-10.1,0,0),teal)
  teal.side=T.DoubleSide
  for(let i=0;i<44;i++){
   const a=pi*i/43
   tube([[-10.2,2*cos(a),-2*sin(a)],[-10.2,6.65*cos(a),-6.65*sin(a)]],.064,i%2?teal:light,1,5)
  }
  ball([-7.5,0,0],[2.25,4.45,4.45],glass,32)
  tube([[9.3,-1,-4],[14,-2,-3],[18,-3,-1],[22,-5,-3]],1.6,gold,26,13)
  const inner=(a,b)=>v(10.81*cos(a),10.81*sin(a)*sin(b),-10.81*sin(a)*cos(b))
  for(const s of [-1,1])for(const k of [0,1]){
   const branch=t=>s*(.1+k*.7+.27*sin(4*t))
   tube(points(36,t=>inner(.4+t*1.86,branch(t)*t*1.44)),.142,k?red:blue,46)
   for(let j=0;j<4;j++){
    const u=.2+j*.17
    tube(points(9,t=>inner(.4+u*1.86+t*.38,branch(u)*u*1.44+s*t*.28)),.064,k?red:blue,11,6)
   }
  }
  for(const s of [-1,0,1]){
   const beam=tube([[-21,s*2.4,0],[-12.3,s*1.85,0],[-7.4,s*1.5,0],[10.77,0,0]],.064,light,33,6)
   sparkle(beam,0xe1fffb,.19,.49)
  }
  updates.push(t=>{main.rotation.y=.29+.12*sin(.42*t);light.emissiveIntensity=.6+.19*cos(4*t)})
 }
 if(kind==='ear'){
  const amber=paint(0xff9a4b),aqua=paint(0x28c8ce),lavender=paint(0x9a89ec)
  ball([0,-1,0],[4.1,3.2,3.9],amber,26)
  // The two vertical canals occupy different planes, the third is nearly horizontal.
  const axes=[[[6,0,2],[0,7,0],[4,6,0]],[[-3.5,0,5.8],[0,6.8,0],[-2.3,5.6,2]],[[7.7,0,0],[0,-1.15,6.9],[7,-1,-1]]]
  for(const [i,[a,b,ctr]] of axes.entries()){
   const path=points(43,t=>{
    const q=1.52*pi+t*tau*.91
    const p=v(...ctr).addScaledVector(v(...a),cos(q)).addScaledVector(v(...b),sin(q))
    return p.lerp(v(0,-1,0),pow(abs(t*2-1),12))
   })
   const m=[aqua,lavender,amber][i]
   const arc=tube(path,.94,m,68,11)
   ball(arc.getPoint(.103).toArray(),[1.49,1.41,1.44],m)
   sparkle(arc,0xfffbd9,1.02,.17,i*.23)
  }
  const spiral=points(107,t=>{
   const a=-t*5.1*pi,r=8.8-7.86*t
   return v(-8.4+cos(a)*r,-5+sin(a)*r*.88,t*6.3)
  })
  const shell=new T.CatmullRomCurve3(spiral)
  const geo=new T.TubeGeometry(shell,152,1,15)
  sculpt(geo,(x,y,z,i)=>{
   const u=Math.floor(i/16)/152,p=shell.getPointAt(u)
   return v(x,y,z).sub(p).multiplyScalar(1.79-.75*u).add(p)
  })
  add(geo,amber)
  ball(spiral.at(-1).toArray(),[1.06,1.06,1.06],amber)
  const channel=tube(spiral.map((p,i)=>p.clone().add(v(0,0,1.68-i*.006))),.19,aqua,127,8)
  sparkle(channel,0xbaffff,.38,.17)
  for(let i=0;i<17;i++){
   const a=tau*i/17
   const r=1.33*cos(a),s=1.33*sin(a)
   tube([[i%2?-8:0,i%2?-5:0,-1],[-4+r,-3+s,-5],[1+r,-6+s,-7],[8+r,-8+s,-9],[14+r,-8+s,-12]],.305,gold,25,6)
  }
  main.rotation.x=.36
  updates.push(t=>{main.rotation.y=.13*sin(.37*t)})
 }
 if(kind==='skin'){
  const butter=paint(0xffbe4f),lemon=paint(0xffdf78),hair=paint(0x54332e),sweat=paint(0x44d4d7),peach=paint(0xef9978)
  const wave=x=>.31*sin(1.29*x)+.16*cos(2.23*x)+.07*sin(4.15*x)
  function layer(y,top,m){
   const section=new T.Shape()
   section.moveTo(-15,y+wave(-15))
   for(let i=1;i<=96;i++){const x=i/3.2-15;section.lineTo(x,y+wave(x))}
   for(let i=96;i>=0;i--){const x=i/3.2-15;section.lineTo(x,top+wave(x))}
   section.closePath()
   const block=new T.Mesh(new T.ExtrudeGeometry(section,{depth:13,bevelEnabled:false}),m)
   block.position.set(0,-1,-10);main.add(block)
  }
  layer(-10,-3,paint(0xcf7c36));layer(-3,5.4,peach);layer(5.4,6.4,rose);layer(6.4,7.5,paint(0xffc392))
  for(let row=0;row<3;row++)for(let i=0;i<14;i++)
   ball([-13.8+2.09*i+rand()*.47,-9.7+row*2.13+rand()*.39,3.47],[1.19,1.16,.85],rand()>.52?butter:lemon,10)
  for(const x of [-9,3]){
   const hairline=[[x,-5,4.36],[x+.6,0,4],[x+1.5,5,3],[x+2,8,2.4],[x+3.8,13.2,1.6]]
   tube(hairline.slice(0,3),.9,rose)
   ball(hairline[0],[1.32,1.5,1.23],rose)
   tube(hairline.map(([a,b,c],i)=>[a,b,c+(i<3?1.02:0)]),.38,hair)
   for(let i=0;i<7;i++)ball([x+2.1+rand()*1.3,1.8+rand()*1.7,3.6+rand()*.58],[.59,.67,.68],butter,11)
   tube([[x-.65,-2,4],[x-2.1,.5,3.74],[x-3.2,4.4,3.3]],.4,red)
  }
  for(const x of [-2,11.5]){
   const coil=points(50,t=>v(x+1.35*cos(25*t),-2.5+3.2*t+.69*sin(25*t),4.74+.79*sin(25*t)))
   coil.push(...points(18,t=>v(x+.29*sin(19*t),1.1+t*(5.5+wave(x)),3.7-t*2)))
   const gland=tube(coil,.28,sweat,86)
   sparkle(gland,0x94ffff,.34,.18)
   ball([x,7+wave(x),1.7],[.41,.53,.41],sweat)
  }
  for(const s of [-1,1]){
   const color=s>0?red:blue
   const trunk=tube(points(30,t=>v(-15+t*30,-4.3+s*.59+.43*sin(t*17),5.34)),.34,color,41)
   sparkle(trunk,0xffe1a6,.39,.25)
   for(let i=0;i<7;i++){
    const x=-13.8+4.4*i+.2*s
    tube([[x,-4.5+s*.59,5.32],[x+.47,-1,4.69],[x,2,3.68],[x+.23,3.47,3.48],[x-.2*s,3.94,3.55]],.10,color,22,6)
   }
  }
  main.rotation.x=.21
  updates.push(t=>{main.rotation.y=-.24+.06*sin(t*.46)})
 }
 if(kind==='mouth'){
  const enamel=paint(0xfff5d8),palate=paint(0xec8d86),tongue=paint(0xe2596b),papilla=paint(0xfe968b)
  const round=t=>Math.sign(t)*pow(abs(t),.54)
  const arch=(a,h)=>v(11.6*sin(a),h,19*cos(a)-9.45)
  for(const jaw of [-1,1]){
   tube(points(48,t=>arch((t-.5)*pi,jaw*9.25)),2.03,rose,72,14)
   for(const side of [-1,1])for(let i=0;i<8;i++){
    const angle=side*([.121,.338,.525,.729,.926,1.111,1.295,1.478][i])
    const crown=arch(angle,jaw*(6.92-.31*cos(angle)))
    const incisor=i<2,canine=i===2,molar=i>=5
    const dx=[1.38,1.18,1.18,1.51,1.52,1.71,1.72,1.59][i]
    const geo=sculpt(new T.SphereGeometry(1,19,13),(x,y,z)=>{
     const u=round(x),w=round(z),q=round(y)
     const tip=canine?.92*(1-abs(u)):molar?.34*abs(sin(3.44*u)*sin(3.44*w)):0
     return v(u*dx*(1-jaw*q*.06),q*(incisor?2.23:1.81)-jaw*tip,w*(incisor?.87:molar?1.69:1.19))
    })
    const tilt=Math.atan2(19*sin(angle),11.6*cos(angle))
    add(geo.rotateY(tilt).translate(...crown.toArray()),enamel)
   }
   for(const side of [-1,1])tube([[side*8.5,jaw*9,-8],[side*7,jaw*6,-12],[side*9,jaw*2,-12],[side*10,0,-10]],1.69,palate)
  }
  for(const s of [-1,1]){
   ball([s*10.84,0,-8.66],[2.46,9.87,5.5],rose,23)
   ball([s*9.1,0,-12.4],[3.24,7.75,2.82],palate)
  }
  ball([0,9.47,-2.8],[10.8,1.92,12.2],palate,32)
  for(let i=0;i<7;i++)tube(points(18,t=>v(13*t-6.5,7.96+.11*i,6.14-1.36*i-5*(t-.5)**2)),.23,rose,24)
  ball([0,7.48,-11.5],[7.83,2.43,4.47],palate,24)
  tube([[0,6.7,-10],[.4,4.25,-9.6],[.12,2.53,-9.2]],1.07,rose)
  ball([.12,2.53,-9.2],[1.22,1.69,1.24],rose)
  for(const s of [-1,1])ball([s*6.28,.56,-10.3],[1.79,2.82,2.18],rose,23)
  const shape=(x,y,z)=>v(8.98*x,-5.44+4.28*y-1.17*z-.62*Math.exp(-104*x*x),11.09*z-3.46)
  add(sculpt(new T.SphereGeometry(1,56,32),shape),tongue)
  for(let i=0;i<280;i++){
   const a=rand()*tau,r=.91*Math.sqrt(rand())
   const p=shape(r*cos(a),Math.sqrt(1-r*r),r*sin(a))
   ball(p.toArray(),[.123,.144,.132],papilla,7)
  }
  updates.push(t=>{tongue.emissiveIntensity=.14+.025*sin(2*t);main.rotation.y=.116*sin(.44*t)})
 }
 for(const [mat,parts] of batches)main.add(new T.Mesh(parts.length>1?mergeGeometries(parts):parts[0],mat))
 batches.clear()
 return time=>{for(const update of updates)update(time)}
}

function makeDigest(root,kind,rand){
 const {sin,cos,PI}=Math, tau=PI*2
 const body=new T.Group(),batches=new Map(),motions=[]
 root.add(body)
 const artery=0xee3946,vein=0x367ad9,cream=0xffddaa
 function add(g,color){
  if(!batches.has(color))batches.set(color,[])
  batches.get(color).push(g)
 }
 function bulb(p,r,color,angle=0,n=10){
  add(new T.SphereGeometry(1,n,Math.ceil(n*.67)).scale(...r).rotateZ(angle).translate(p.x,p.y,p.z),color)
 }
 const path=pts=>new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:v(...p)))
 const series=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
 function tube(pts,r,color,n=22,k=8){
  const curve=path(pts),g=new T.TubeGeometry(curve,n,typeof r==='number'?r:1,k)
  if(typeof r==='function'){
   const a=g.attributes.position
   for(let i=0;i<=n;i++){
    const q=curve.getPointAt(i/n),s=r(i/n)
    for(let j=0;j<=k;j++){
     const m=i*(k+1)+j
     a.setXYZ(m,...v().fromBufferAttribute(a,m).sub(q).multiplyScalar(s).add(q).toArray())
    }
   }
   g.computeVertexNormals()
  }
  add(g,color)
  return curve
 }
 function sheet(nx,ny,p,color){
  const g=new T.PlaneGeometry(1,1,nx,ny)
  for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++)g.attributes.position.setXYZ(i*(nx+1)+j,...p(j/nx,i/ny).toArray())
  g.computeVertexNormals()
  add(g,color)
 }
 function flow(curve,color,r=.31,rate=.14){
  const light=new T.Mesh(new T.SphereGeometry(r,10,7),new T.MeshBasicMaterial({color}))
  body.add(light)
  bloom(light,v(),r*10,color,.86)
  motions.push(t=>curve.getPointAt((t*rate)%1,light.position))
 }

 if(kind==='stomach'){
  // Matched stations along the lesser and greater curvatures, with an open anterior wall.
  const inner=path([[-4.6,14],[-4.5,9],[-3.6,6],[-2.9,3.8],[-2.6,1],[-3,-1],[-4.7,-2.2],[-6.7,-2.7],[-9,-2.7],[-13,-2.2]])
  const outer=path([[-.8,14],[-.7,9],[4,11.8],[9.6,9.9],[12,3],[10,-5.1],[3,-10.2],[-4.1,-10.3],[-9,-6.2],[-13,-5.8]])
  const section=(s,t)=>{
   const a=inner.getPoint(t),b=outer.getPoint(t)
   const d=a.distanceTo(b)
   return a.lerp(b,(1-cos(s*PI))*.5).setZ(-.41*d*sin(s*PI))
  }
  sheet(38,62,section,0xb32c42)
  sheet(38,62,(s,t)=>section(s,t).add(v(0,0,-.64)),0xd0595a)
  for(const edge of [inner,outer]){
   tube(edge.points,.86,0xf47566,84,12)
   tube(edge.points.map(p=>p.clone().setZ(.8)),.14,cream,80)
  }
  for(let i=0;i<12;i++){
   const u=(i+.5)/12
   const fold=t=>section(u+sin(40*t+i)*.014+.01*sin(78*t+i),t).add(v(0,0,.09))
   tube(series(56,fold),t=>.09+.27*sin(PI*t)**2,i%2?0xfa856c:0xff9f72,85)
   for(let j=0;j<3;j++){
    const start=.24+.49*rand()
    tube(series(6,t=>section(u+.045*t,start+.09*t)),.115,0xfd866a,8,6)
   }
  }
  for(const [p,rot] of [[[-2.6,8.8,0],0],[[-9.8,-4.4,0],PI/2]]){
   add(new T.TorusGeometry(2.14,.46,10,28,PI).rotateX(-PI/2).rotateZ(rot).translate(...p),0xffbb7b)
  }
  flow(path(series(30,t=>section(.51,t).multiply(v(1,1,.32)))),0xffd775,.37,.13)
  motions.push(t=>body.scale.set(1+.026*sin(t*1.7),1-.018*sin(t*1.7),1))
 }

 if(kind==='colon'){
  const colon=[[-10.6,-6.6,.4],[-10.7,-2,0],[-11,4,-.8],[-10,8,0],[-6,8.4,1],[0,6.9,2],[5.5,7.9,1.8],[10,9.4,0],[11,5.3,-1],[10.7,-.8,0],[10.3,-6,0],[7.5,-8.4,1],[3,-7.4,2],[.5,-9,1],[0,-14,0]]
  const radius=t=>1.55+.64*Math.pow(Math.sin(PI*32*t)**2,.44)*(1-T.MathUtils.smoothstep(t,.89,.99))
  const course=tube(colon,radius,0xe37473,300,18)
  bulb(v(-10.6,-5.8,.45),[2.25,2.84,2.08],0xec816d,0,18)
  tube([[-11.3,-7.5,0],[-12,-9,1],[-10.8,-11,1.2],[-9,-11.3,.8],[-8.2,-10.3,.9]],t=>.56-.27*t,0xe1505b)
  // Longitudinal muscle bands cross the haustral bulges.
  for(const side of [-1,1]){
   sheet(2,300,(u,t)=>{
    const p=course.getPointAt(t),a=course.getTangentAt(t)
    const angle=side*.34+(u-.5)*.12
    const radial=v(-a.y,a.x,0).normalize().multiplyScalar(sin(angle))
    return p.addScaledVector(radial.addScaledVector(v(0,0,1).addScaledVector(a,-a.z).normalize(),cos(angle)),radius(t)+.04)
   },0xffc692)
  }
  const coils=[[6.2,5.7,-1],[6,4.7,0],[1,4.3,.3],[-4.7,5.4,0],[-7.4,4.6,0],[-6.5,2.4,0],[-2.8,2.1,1],[3.7,2,1.5],[7.4,3,.7],[7.2,.5,.2],[4.6,-.3,1.3],[-.3,-.6,2.3],[-5,.2,.6],[-7.6,-.5,0],[-6.7,-2.8,.4],[-2.7,-2.6,.2],[1.8,-3.4,-.4],[5.8,-3,0],[7.5,-4.8,.7],[4.5,-5.3,2],[.8,-6,1.7],[-3.3,-5.3,2],[-6,-6.3,2],[-9.9,-4.7,.2]]
  const small=tube(coils,t=>1.16+.055*sin(145*t),0xf19973,188,12)
  flow(path(series(80,t=>small.getPointAt(t).add(v(0,0,1.17)))),0xffe785,.27,.083)
  motions.push(t=>body.scale.y=1+.022*sin(t*1.4))
 }

 if(kind==='pancreas'){
  const duct=0x98d446
  const duodenum=[[-14,6,-1],[-10,6.4,-1],[-7,5,0],[-9.5,2,0],[-11,-3,.7],[-9,-7,.6],[-3,-7.4,0],[1,-6,-1],[3,-2,-4]]
  tube(duodenum,t=>1.5+.1*sin(t*93),0xef7964,96,16)
  const gland=path([[-5,-4,0],[-5,-1,0],[-2,.3,0],[3,1.2,.3],[8,2.7,0],[12,3.5,0]])
  const width=t=>2.62-.88*t+.95*sin(t*PI*3)*Math.exp(-2*t)-.52*t*t
  tube(gland.points,width,0xdd7d2a,64,14)
  for(let i=0;i<145;i++){
   const t=rand(),a=tau*rand(),q=gland.getPointAt(t),dir=gland.getTangentAt(t)
   q.addScaledVector(v(-dir.y*cos(a),dir.x*cos(a),sin(a)),width(t)*.85)
   const s=.48+rand()*.49
   bulb(q,[1.3*s,s,.91*s],i%3?0xf8b34c:0xf8933a,t*.4,8)
  }
  const bile=[[-6.4,11,1],[-4,8.6,2],[-4,6.1,2.6],[-4.8,3.5,3],[-5.9,1.1,3.9],[-7.5,-1.6,3.2],[-9.4,-2.8,1.7]]
  tube([[.3,10.9,1],[-2,9.9,1],[-4,8.6,2]],.42,duct)
  tube([[-10.6,7.5,2],[-8,8.6,2.7],[-6.5,6.9,2.8],[-4,6.1,2.6]],.44,duct)
  bulb(v(-10,7.9,2.35),[1.6,3.17,1.62],0x85b52c,-.51,24)
  const common=tube(bile,.5,duct)
  const main=tube([[12,3.4,1.9],[8,2.65,2.41],[3.1,1,2.58],[-1,.23,2.74],[-3,.13,3.8],[-5.6,-.3,4.2],[-7.5,-1.6,3.2]],.29,cream)
  for(let i=0;i<18;i++){
   const p=main.getPointAt(.04+i*.051),s=i%2?1:-1
   tube([p,p.clone().add(v(-.15,s*.68,0)),p.clone().add(v(-.93,s*1.71,-1.5))],.106,cream,8,6)
  }
  flow(common,0xcfff7d,.58)
  flow(main,0xfff5a9,.38)
  motions.push(t=>body.rotation.y=.095*sin(t*.45))
 }

 if(kind==='airway'){
  const airway=0xf0976a,bands=0xffdfbb
  tube([[0,15,1],[0,9,.4],[0,3.7,0]],1.28,airway,18,18)
  for(let j=0;j<13;j++){
   const y=14.7-j*.86
   add(new T.TorusGeometry(1.31,.165,7,21,1.7*PI).rotateZ(-.35*PI).rotateX(PI/2).translate(0,y,(y-3.7)*.088),bands)
  }
  for(const side of [-1,1]){
   const lung=new T.MeshPhongMaterial({color:0xe4496d,emissive:0x621036,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide})
   const wall=(u,t)=>{
    const a=tau*u,r=Math.pow(sin(PI*t),.44)*(6.85+2.1*t)
    const notch=side>0?Math.exp(-(((t-.6)*6)**2))*2.6*Math.max(0,-cos(a)):0
    return v(side*(7+1.72*t+r*.865*cos(a)+notch),11.5-24.8*Math.pow(t,.91)+1.2*cos(a)*sin(PI*t),r*.71*sin(a))
   }
   sheet(48,28,wall,lung)
   const end=v(side*6,side>0?.55:-.6,0)
   tube([[0,4.4,0],[side*2.5,2,0],end],t=>1.16-.39*t,airway)
   for(let i=0;i<6;i++){
    const y=-9+i*3.05
    const fork=v(side*(y>4?6.1:7.9),y*.7,(i%2-.5)*2.7)
    const branch=tube([end,fork.clone().lerp(end,.45).add(v(.15,0,.4)),fork],t=>.62-.23*t,airway,12)
    for(const dir of [-1,1]){
     const tip=v(side*(y>4?7.9:9.65)+dir*.82,y+dir*.96,(i%2-.5)*3.4)
     tube([fork,fork.clone().lerp(tip,.48).add(v(.5,.25,.25)),tip],t=>.4-.18*t,bands,10,7)
     for(const s of [-1,1]){
      const q=tip.clone().add(v(side*(.8+.45*rand()),s*.71,dir*.57))
      tube([tip,q],.125,bands,2,6)
      bulb(q,[.45,.6,.42],0xffaaa7,.14,8)
     }
    }
    if(i===2||i===4)flow(branch,0x8efffa,.31,.24)
   }
   for(const s of [-1,1]){
    const base=v(0,-1+s,-1.9)
    tube([base,[side*3,s,1],[side*5.7,s,1.25],[side*8,-4+s,2.3],[side*9,-8,1.9]],t=>.57-.43*t,s>0?vein:artery,20)
   }
  }
  motions.push(t=>{const f=.5+.5*sin(t*1.43);body.scale.set(1+.048*f,1+.035*f,1+.06*f)})
 }

 if(kind==='spleen'){
  body.rotation.z=-.44
  // A cut face with splenic pulp inside a convex capsule, indented at the hilum.
  const face=(u,r)=>{
   const a=tau*u,notch=Math.exp(-((cos(a)+.98)**2)*72)*1.9
   return v(r*(8.95*cos(a)+notch+.87*sin(2*a)),r*13.4*sin(a),.1*(1-r))
  }
  sheet(72,18,(u,t)=>face(u,t),0x942142)
  sheet(72,18,(u,t)=>face(u,sin(t*PI*.5)).setZ(-6.65*cos(t*PI*.5)),0x6c1b42)
  tube(series(76,t=>face(t,1)),.45,0xed7581,86,9)
  for(let j=0;j<120;j++){
   const p=face(rand(),Math.sqrt(rand())*.93)
   bulb(p,[.4+.56*rand(),.52+.72*rand(),.25],j%2?0xc03a58:0xb82a3e,rand()*PI,8)
  }
  for(const s of [-1,1]){
   const hilum=v(-5.92,s*1.4,1.05)
   const color=s>0?artery:vein
   const incoming=[[-16,s*3,-2],[-14.2,s*1.5,-.9],[-11,s*2.3,0],[-8.3,s*.85,.66],hilum]
   if(s<0)incoming.reverse()
   const vessel=tube(incoming,.84,color)
   flow(vessel,s>0?0xff957c:0x78ccff,.88,.23)
   for(let j=0;j<6;j++){
    const p=face(.28-j*.112,.79),q=p.clone().lerp(hilum,.56)
    p.z=.68;q.z=.91;q.y+=s*.83
    tube([hilum,q,p],t=>.36-.25*t,color,14,8)
    for(let i=0;i<4;i++){
     const branch=q.clone().lerp(p,.14+.22*i)
     const tip=branch.clone().add(v(.65,(i%2?1:-1)*(1.1+rand()*.89),-.18))
     tube([branch,tip],.13,color,3,6)
     if(s>0)bulb(tip,[.54,.69,.62],0xffccb7,rand()*PI,10)
    }
   }
  }
  motions.push(t=>body.scale.setScalar(1+.013*sin(t*4.5)))
 }

 for(const [color,geos] of batches){
  const mat=color.isMaterial?color:new T.MeshPhongMaterial({color,emissive:color,emissiveIntensity:.14,specular:0x754740,shininess:42,side:T.DoubleSide})
  body.add(new T.Mesh(geos.length===1?geos[0]:mergeGeometries(geos),mat))
 }
 return time=>{for(const animate of motions)animate(time)}
}

function makeSystems(root,kind,rand){
 const {sin,cos,PI,exp}=Math,tau=2*PI,sides=[-1,1]
 const red=0xe43748,blue=0x3187d7,rose=0xca3957,peach=0xff9879,cream=0xffda9b,amber=0xffa644
 const model=new T.Group(),parts=new Map(),flow=[]
 root.add(model)
 // Batch static surfaces by colour, keeping only the moving tracer beads separate.
 function add(color,g,x=0,y=0,z=0,angle=0){
  if(!parts.has(color))parts.set(color,[])
  parts.get(color).push(g.rotateZ(angle).translate(x,y,z))
 }
 function oval(color,x,y,z,w,h=w,d=w,angle=0,n=w<.7?10:16){
  add(color,new T.SphereGeometry(1,n,n*.625|0).scale(w,h,d),x,y,z,angle)
 }
 function pipe(color,r,coords,n=19,k=8){
  const line=new T.CatmullRomCurve3(coords.map(p=>v(...p)))
  add(color,new T.TubeGeometry(line,n,r,k))
  return line
 }
 function profile(color,points,depth=1){
  add(color,new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),40).scale(1,1,depth))
 }
 function arc(color,x,y,z,r,t,start=0,end=tau){
  add(color,new T.TorusGeometry(r,t,7,40,end-start),x,y,z,start)
 }
 function bladder(y,w){
  oval(0xe46b64,0,y,0,w,w*.85,w*.78,0,32)
  for(let i=-3;i<=3;i++){
   const path=[]
   for(let j=0;j<12;j++){
    const a=-1.46+j*.245,b=.31*i+.08*sin(a*4+i)
    path.push([w*cos(a)*sin(b),y+.85*w*sin(a),w*.78*cos(a)*cos(b)])
   }
   pipe(i%2?peach:rose,.06,path,17,5)
  }
 }
 if(kind==='urinary'){
  // Front view: the patient's right kidney sits slightly lower, on the viewer's left.
  bladder(-10.4,3.4)
  pipe(peach,.52,[[0,-12.4,0],[0,-13.8,0],[0,-15,1]])
  for(const s of sides){
   const x=8.5*s,y=6.1+.56*s
   const bean=new T.SphereGeometry(1,38,24)
   const p=bean.attributes.position
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i)
    p.setXYZ(i,3.28*a+s*(1.98*Math.max(0,-a*s)*exp(-10*b*b)-.6*b),5.3*b,2.61*p.getZ(i))
   }
   bean.computeVertexNormals()
   add(0xad2947,bean,x,y,0)
   oval(amber,x-1.36*s,y+4.84,-.1,1.79,.83,1.35,.52*s)
   oval(cream,6*s,y-.49,.14,1.23,1.39,.95)
   const duct=[[6*s,y,.34],[5.12*s,y-1.63,.26],[4.7*s,.8,.52],[4.4*s,-4.75,.4],[3*s,-8.1,-.3],[1.66*s,-9.88,-.75]]
   flow.push(pipe(cream,.35,duct,29))
   for(const [side,color] of [[1,red],[-1,blue]]){
    const h=y+(color===red?.64:.28),z=color===red?-.55:1.02
    pipe(color,.56,[[side,h+.2,z],[3.6*s,h,z],[5.6*s,h+.26,z],[8*s,h+.4,z]])
    for(const a of sides)pipe(color,.27,[[5.35*s,h+.18,z],[6.2*s,h+a*.94,z],[8.44*s,h+a*2.3,z]])
   }
   for(const [color,u,z] of [[red,1,-.6],[blue,-1,1]]){
    pipe(color,.53,[[u,-2.8,z],[u+s,-4.24,z],[(4.2+.62*u)*s,-7.3,z-.5]])
   }
   pipe(s===1?red:blue,.89,[[s,14,-.21-.8*s],[s,6,.1-.81*s],[s,-2.84,.14-.72*s]])
  }
 }
 if(kind==='pelvis'){
  // Frontal section with a narrow cervical canal and an endometrial lining.
  profile(0xcb3e57,[[0,-11],[2.4,-11],[2.3,-7],[1.88,-5],[2.6,-2],[4.26,1],[5.41,4.5],[5.3,6],[4.1,7.3],[2,7.94],[0,8.1]],.57)
  const lining=[[0,-10.9,1.34],[0,-5,1.15],[0,-2.1,1.51],[0,.6,2.32],[0,3.1,2.85],[0,5.2,3.05]]
  pipe(peach,.91,lining,30)
  pipe(0x901738,.31,lining.map(([x,y,z])=>[x,y,z+.69]),30)
  for(const s of sides){
   for(const [r,color,d] of [[.93,peach,0],[.38,0xa01b48,.62]]){
    pipe(color,r,[[0,.05,2.26+d],[s*.86,2.31,2.81+d],[s*2.26,4.12,2.72+d],[s*4.89,5.35,1+d]])
    pipe(color,r,[[0,5.14,3.01+d],[s*2,5.22,2.8+d],[s*4.89,5.35,1+d]])
   }
   for(let j=1;j<7;j++)pipe(peach,.34,[[s*.14,.63*j+.48,2.8],[s*(.42+j*.4),.54*j+1.22,2.74],[s*(.49+j*.39),4.75,2.55]],8)
   const oviduct=[[4.64*s,5.3,1],[6.95*s,6.15,.38],[8*s,7.51,.2],[10*s,7.39,.36],[11.39*s,8.12,.1],[13.52*s,6.17,0],[13.3*s,3.58,.1]]
   flow.push(pipe(0xff887b,.61,oviduct.reverse(),46,10))
   for(let j=0;j<10;j++){
    const a=tau*j/10
    pipe(0xf76970,.19,[[13.3*s,3.7,.1],[s*(13.22+.75*cos(a)),2.61,.98*sin(a)],[s*(12.8+1.41*cos(a)),1.39+.25*sin(a),1.45*sin(a)]],11)
   }
   oval(0xffc287,9.97*s,1.25,-.21,2.6,1.72,1.45,.44*s,26)
   for(let j=0;j<6;j++){
    const a=tau*j/6
    oval(0xffddad,s*(10+1.41*cos(a)),1.26+.72*sin(a)+.61*cos(a),.9,.35+.17*rand())
   }
   pipe(peach,.41,[[4.3*s,3.7,0],[6.3*s,1.75,-.4],[8.13*s,1.22,-.25]])
   const vessel=Array.from({length:18},(_,j)=>[s*(2.62+.04*j*j*.31+.3*sin(2*j)),j*.68-6.66,.37])
   pipe(red,.22,vessel,48)
   for(let j=0;j<6;j++)pipe(rose,.11,[vessel[3+j*2],[s*(2.71+j*.46),-3.3+j*1.3,1.14],[s*(1.1+j*.48),-3.12+j*1.4,1.67]],8)
  }
 }
 if(kind==='prostate'){
  bladder(5.19,5.72)
  oval(0xb66261,0,-1.17,0,3.41,2.46,2.69,0,28)
  pipe(cream,.42,[[0,1.87,.4],[0,-1,.56],[0,-3.21,.61],[0,-5.32,1.49]])
  for(const s of sides){
   pipe(0xf7bc73,.37,[[7.68*s,12.82,-3.2],[6.71*s,7.22,-3.3],[3.18*s,4.25,-2.9]])
   const vesicle=[[s*1.44,-.74,-1.1],[s*2.28,1.52,-2.91]]
   for(let i=0;i<=22;i++)vesicle.push([s*(2.47+i*.16+.57*cos(i*1.41)),1.58+i*.18+.28*sin(i*1.41),-3.1+.58*sin(i*1.41)])
   pipe(amber,.64,vesicle,84)
   const h=-9.65-s*.52
   oval(0xf6af80,s*8.14,h,.18,2.26,3.42,2.16,-.24*s,26)
   const epididymis=[]
   for(let j=0;j<=24;j++){
    const a=-1.14+j*.122
    epididymis.push([s*(8.13+2.31*cos(a)+.24*sin(j*2.45)),h+3.19*sin(a),-.41+.21*cos(j*2.45)])
   }
   pipe(0xfb8058,.49,epididymis,63)
   flow.push(pipe(peach,.34,[epididymis[0],[s*10.11,h+1,-1],[s*9.76,-.4,-1.11],[s*8.12,4.25,-1.3],[s*6.73,5.72,-1.7],[s*3.12,5,-4.19],[s*1.34,1.14,-3.18],[s*.71,-1.54,-.45]],47))
   for(let j=0;j<4;j++){
    const a=j*.56
    pipe(0xc33f55,.075,[[s*8.51,h+3.34,0],[s*(8.39+sin(a)*1.74),h+1.36,1.74*cos(a)],[s*(8.01+sin(a)*2.26),h,2.17*cos(a)],[s*(7.51+sin(a)*1.34),h-2.53,1.53*cos(a)]],13,5)
   }
  }
  // Look from behind so the bladder does not hide the seminal vesicles.
  model.rotation.y=PI-.18
 }
 if(kind==='thyroid'){
  const cartilage=0x84d2d3,edge=0xc4e6dc
  add(0x469599,new T.CylinderGeometry(3.06,3.14,18.44,36,1,true),0,-5,0)
  for(let j=0;j<11;j++){
   const ring=new T.TorusGeometry(3.13,.46,9,36,PI*1.65)
   add(cartilage,ring.rotateZ(-.325*PI).rotateX(PI/2),0,3.02-j*1.59,0)
  }
  profile(cartilage,[[3.1,3.63],[3.94,4],[4.07,4.98],[3,5.36]])
  const shield=new T.CylinderGeometry(5.68,3.81,5.61,44,12,true,-1.99,3.98)
  const p=shield.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   p.setXYZ(i,x,y-exp(-x*x*.56)*1.46*(y/5.61+.5),z*.74+1.26*exp(-Math.abs(x)*.8))
  }
  shield.computeVertexNormals();add(edge,shield,0,8.2,0)
  oval(rose,0,.12,3.91,4.69,1.69,.97,0,24)
  for(const s of sides){
   pipe(edge,.52,[[4.33*s,8.24,-1.28],[5.17*s,10.9,-1.54],[4.97*s,13.43,-1.96]])
   const lobe=new T.SphereGeometry(1,36,28),pts=lobe.attributes.position
   for(let i=0;i<pts.count;i++){
    const x=pts.getX(i),y=pts.getY(i),z=pts.getZ(i)
    pts.setXYZ(i,x*(3.04-.86*y)+s*(.58*y+.6*sin(y*2)),y*7.71,z*3.27-.85*y)
   }
   lobe.computeVertexNormals()
   add(0xb32745,lobe,s*5.42,-.43,1.93)
   const a=Array.from({length:23},(_,j)=>{const t=(j-11)/11;return [s*(5.14+1.45*t+.26*sin(t*10)),t*7.63-.4,2.03+3.32*Math.sqrt(1-t*t)-t*.85]})
   pipe(0xff825c,.17,a,42)
   for(let j=3;j<=19;j+=3)for(const branch of sides){
    const [x,y,z]=a[j]
    pipe(0xfd6961,.091,[a[j],[x+branch*.83,y+.56,z-.1],[x+1.72*branch,y+.46,z-.52],[x+branch*2.31,y+1.11,z-1.4]],9,6)
   }
   for(const [color,w,z] of [[red,9.52,-1.02],[blue,11.26,.22]])pipe(color,.72,[[s*(w-.62),-13,z],[s*w,-4,z-.44],[s*w,6,z],[s*(w-.42),13,z-.42]])
   pipe(red,.32,[[9.4*s,9,-1.02],[7.21*s,9.19,.19],a[22]])
   pipe(blue,.34,[[11.26*s,-1,-.22],[9.31*s,-1.42,1.68],[7.5*s,-2,3.65]])
   for(const y of [-4.1,2.68])oval(amber,5.59*s,y,-1.24,.64,.98,.47,.29*s)
  }
  model.rotation.y=-.16
 }
 if(kind==='lymph'){
  const outline=new T.Shape()
  outline.moveTo(6.55,0)
  outline.bezierCurveTo(6.55,3.05,11.34,5.56,6.36,9.36)
  outline.bezierCurveTo(-1,14.06,-12.72,9.44,-12.21,0)
  outline.bezierCurveTo(-12.72,-9.44,-1,-14.06,6.36,-9.36)
  outline.bezierCurveTo(11.34,-5.56,6.55,-3.05,6.55,0)
  const slice=(color,d,scale,z)=>add(color,new T.ExtrudeGeometry(outline,{depth:d,bevelSegments:4,bevelSize:.61,bevelThickness:.52,curveSegments:15}).scale(scale,scale,1),0,0,z-d)
  slice(0x378877,4.46,1,.06);slice(0x22596d,1,.924,.49);slice(0x3c9b90,.31,.673,1.06)
  const border=outline.getSpacedPoints(140)
  for(let i=0;i<16;i++){
   const a=border[Math.round(4+8.8*i)]
   const x=a.x*.795,y=a.y*.795
   oval(0x72d2a5,x,y,1.02,1.63,1.71,.95)
   oval(0xb9f99b,x,y,1.64,1.07,1.13,.56)
   for(let j=0;j<9;j++)oval(0x4cbcaa,x+1.27*cos(tau*j/9),y+1.29*sin(tau*j/9),1.68,.23)
   if(i%2)pipe(0x88dabe,.19,[[x,y,1.4],[.79*x,.79*y,1.65],[.42*x,.48*y,1.69],[.18*x+1.9,.27*y,1.74],[6.38,.125*y,1.12]],17)
  }
  for(let i=0;i<5;i++){
   const a=border[24+i*23]
   const path=Array.from({length:6},(_,j)=>{const s=1.79-.18*j;return [s*a.x+.71*sin(i+j),s*a.y+.69*sin(.3*i+j),-.61]})
   flow.push(pipe(0x75d7bc,.57,path))
   if(i<4)pipe(0x75d7bc,.4,[path[2],[path[2][0]-2,path[2][1]+2,-1],[path[2][0]-4,path[2][1]+3,-4]])
  }
  flow.push(pipe(0x65ceac,.89,[[6.12,0,1],[10.48,.03,.1],[14.51,.24,-.4],[19.57,2.43,-.8]]))
  for(const s of sides){
   const color=s===1?red:blue
   pipe(color,.42,[[17,s*4.92,0],[11.68,s*2.88,-.5],[8,s*1.81,.83],[4.83,s*1.67,1.8],[.48,s*2.89,1.83],[-5,s*2.84,1.61]])
   for(let j=0;j<3;j++)pipe(color,.14,[[4-2.51*j,s*2.43,1.83],[3.6-2.51*j,s*3.93,1.84],[2-2.51*j,s*5.54,1.52]],11)
  }
  model.rotation.z=-.25
 }
 if(kind==='cell'){
  const aqua=0x68e1de,er=0x3d95db
  const shell=new T.SphereGeometry(14.6,48,32,0,tau,.98,PI-.98).rotateX(PI/2)
  add(0x33709b,shell)
  arc(aqua,0,0,8.12,12.14,.39)
  arc(0xa4f4cd,0,0,7.45,12.47,.22)
  oval(0x703aaf,-2.9,.77,.1,5.46,5.73,5.25,0,32)
  oval(0xe26ad2,-3.67,1.56,4.16,2.44,2.31,1.8,0,24)
  for(let j=0;j<9;j++)arc(0xa478ef,-2.9,.77,2.41+sin(j),4.91,.085,.48+j*.65,.82+j*.65)
  for(let i=0;i<7;i++){
   const pts=[]
   for(let j=0;j<=23;j++){
    const u=j*.137+.75,r=6.25+.5*i+.55*sin(u*6+i)
    const p=[-2.9+r*cos(u),.77+r*sin(u),3.72-.72*i+.73*sin(u*4)]
    pts.push(p)
    if(i%2===0&&j%2===0)oval(0x94edff,p[0],p[1],p[2]+.44,.206)
   }
   pipe(i%2?er:0x50bfdf,.56,pts,38)
  }
  for(let i=0;i<6;i++){
   const p=Array.from({length:13},(_,j)=>{const y=(j-6)*.54;return [5.52+i*.79+.69*cos(y*1.17),-.24+y-i*.16,1.4-.34*i+.34*sin(y)]})
   pipe(i%2?amber:0xffca6f,.43,p,23)
   for(const j of [0,12])oval(peach,...p[j],.55)
  }
  for(let i=0;i<5;i++){
   const a=i*1.26+.44,x=9.82*cos(a),y=9.62*sin(a),z=1.3+sin(i)*2.2
   oval(0xd04058,x,y,z,1.61,3.04,1.39,a,22)
   const pts=[]
   for(let j=0;j<28;j++){
    const u=(j-13.5)/5.72,w=.94*sin(u*6)*Math.sqrt(1-u*u/8.9)
    pts.push([x+w*cos(a)-u*sin(a),y+w*sin(a)+u*cos(a),z+1.42*Math.sqrt(1-u*u/9.25-w*w/2.59)])
   }
   pipe(0xffb070,.225,pts,44)
  }
  for(let j=0;j<100;j++){
   const x=rand()*22-11,y=rand()*22-11,z=rand()*12-6
   if(x*x+y*y+z*z>144||(x+3)**2+y*y+z*z<35)continue
   oval([aqua,0xffcd64,0xaa6df6][j%3],x,y,z,.14+.51*rand())
  }
 }
 for(const [color,geos] of parts){
  const mat=new T.MeshPhongMaterial({color,emissive:color,emissiveIntensity:.19,shininess:44,specular:0x9d7e8a,side:T.DoubleSide})
  model.add(new T.Mesh(geos.length===1?geos[0]:mergeGeometries(geos),mat))
 }
 const init=model.rotation.y
 const traces=flow.map(path=>{
  const dot=new T.Mesh(new T.SphereGeometry(.48,10,7),new T.MeshBasicMaterial({color:0xfff4bc}))
  model.add(dot)
  return {dot,path}
 })
 return time=>{
  model.rotation.y=init+.15*sin(.32*time)
  model.position.y=.19*sin(.72*time)
  traces.forEach(({dot,path},i)=>path.getPoint((time*.16+i*.38)%1,dot.position))
 }
}

const canvas=document.querySelector('#view')
const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'})
const grayFormat=renderer.capabilities.isWebGL2?T.RedFormat:T.LuminanceFormat
const scene=new T.Scene(),camera=new T.PerspectiveCamera(68,1,.085,175)
const player=camera.position
camera.rotation.order='YXZ'
scene.fog=new T.FogExp2(0x380b20,.0107)
scene.background=scene.fog.color
function light(color,intensity,x,y,z){
 const l=new T.DirectionalLight(color,intensity)
 l.position.set(x,y,z);scene.add(l)
}
light(0xffe1cf,2.05,5,7,4)
light(0x5dbdff,2.35,-6,2,-5)
scene.add(new T.HemisphereLight(0xffeef9,0xaf7ead,1.12))
const lamp=new T.PointLight(0xffe7cf,84,31,1.65)
scene.add(lamp)
// Periodic noise gives the walls layered fibres and ridges without external textures.
function membrane(){
 const size=256,bytes=new Uint8Array(size*size),noise=new Float32Array(bytes.length)
 for(let n=4;n<=size;n*=2){
  const grid=Float32Array.from({length:n*n},rand)
  const s=t=>t*t*(3-2*t)
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const i=x*n/size,j=y*n/size,a=i|0,b=j|0,u=s(i-a),w=s(j-b)
   const row=k=>grid[k*n+a]*(1-u)+grid[k*n+(a+1)%n]*u
   noise[y*size+x]+=((1-w)*row(b)+w*row((b+1)%n))*Math.pow(4/n,.8)
  }
 }
 for(let i=0;i<bytes.length;i++)bytes[i]=clamp(noise[i]*115,0,255)
 const tex=new T.DataTexture(bytes,size,size,grayFormat)
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=true
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 return tex
}
const wall=new T.ShaderMaterial({
 uniforms:{clock:{value:0},tissue:{value:membrane()},dye:{value:rooms[0].tint.clone()},haze:{value:scene.fog.color}},
 vertexShader:`
 varying vec3 wp,N;
 void main(){
   wp=position;N=normal;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 varying vec3 wp,N;
 uniform float clock;
 uniform vec3 dye,haze;
 uniform sampler2D tissue;
 void main(){
   vec3 n=normalize(N), d=cameraPosition-wp;
   float depth=length(d);
   vec3 eye=d/depth;
   vec3 p=wp*.023;
   vec3 weights=n*n;
   float f=dot(weights,vec3(texture2D(tissue,p.yz).r,texture2D(tissue,p.zx).r,texture2D(tissue,p.xy).r));
   float strands=texture2D(tissue,wp.xy*vec2(.014,.092)+wp.z*vec2(.018,.036)+f*.23).r;
   float veins=smoothstep(.0,.025,abs(strands-.52));
   float pulse=sin(clock*2.25+wp.y*.122+wp.z*.095+f*3.);
   vec3 l=normalize(vec3(.6,.8,.4));
   float fresnel=pow(1.-abs(dot(n,eye)),2.);
   float contour=pow(clamp(.5+.5*sin(19.*f+3.*strands),0.,1.),5.);
   float key=.52+.42*dot(n,l)+.13*pulse;
   float grain=texture2D(tissue,p.xz*11.+p.y).r;
   float glint=pow(max(0.,dot(n,normalize(eye+l))),12.);
   vec3 color=dye*(.034+key*key*.86+contour*.13)*(.21+strands*1.1+grain*.32)*(.58+.42*veins);
   color+=vec3(.87,.42,.32)*glint*(.11+contour*.35)*strands;
   color+=vec3(.45,.24,.28)*max(0.,key)*contour*fresnel;
   color+=vec3(.13,.28,.39)*fresnel*(.33+strands*.5);
   color+=dye*max(0.,1.-depth*.065)*.24;
   gl_FragColor=vec4(mix(haze,color,exp(-depth*depth*.00023)),1.);
   #include <colorspace_fragment>
 }`
})

// Exhibit rooms are isolated. A shared inner shell keeps their boundaries separate from anatomical pathways.
const exhibit=new T.Mesh(new T.SphereGeometry(55,64,36).scale(-1,1,1),wall)
scene.add(exhibit)
function glowTexture(){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 ;[[0,1],[.11,.73],[.28,.25],[.63,.06],[1,0]].forEach(([r,a])=>g.addColorStop(r,'rgba(255,255,255,'+a+')'))
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 return new T.CanvasTexture(c)
}
const glow=glowTexture()
function bloom(root,pos,size,color,opacity){
 const m=new T.SpriteMaterial({map:glow,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const s=new T.Sprite(m);s.position.copy(pos);s.scale.setScalar(size)
 root.add(s)
 return s
}
// Locations and save indices must exist even when the exhibit has not been built.
const artifacts=rooms.flatMap(r=>[0,1].map(s=>{
 const a=r.i*2.1+s*2.75
 return {room:r.i,pos:r.pos.clone().add(v(Math.cos(a)*29,s?19:-20,Math.sin(a)*29))}
}))
function buildRoom(r){
 const g=new T.Group()
 scene.add(g);g.position.copy(r.pos)
 const build=['brain','eye','ear','skin','mouth'].includes(r.kind)?makeSenses:
  ['airway','stomach','colon','pancreas','spleen'].includes(r.kind)?makeDigest:
  ['urinary','pelvis','prostate','thyroid','lymph','cell'].includes(r.kind)?makeSystems:
  ['neuron','bone','gut','alveoli'].includes(r.kind)?makeMicro:makeTissue
 const animate=r.kind==='heart'?makeHeart(g,rand):build(g,r.kind,rand)
 r.root=g;r.update=animate
 bloom(g,v(-5,4,-18),78,r.tint,1)
 bloom(g,v(-23,21,-21),64,0xff9f76,.63)
 bloom(g,v(23,-17,-20),56,0x62c7fa,.53)
 // Two optional field samples per region. Fixed locations keep save files portable.
 for(let s=0;s<2;s++){
  const item=artifacts[r.i*2+s],group=item.group=new T.Group()
  group.position.subVectors(item.pos,r.pos);g.add(group)
  const crystal=new T.Mesh(new T.OctahedronGeometry(1.2),new T.MeshStandardMaterial({color:0xffedb3,emissive:0xfe9320,metalness:.5,roughness:.3}))
  crystal.scale.y=1.47;group.add(crystal)
  const ring=new T.Mesh(new T.TorusGeometry(1.75,.048,6,44),new T.MeshBasicMaterial({color:0xffea8d}))
  ring.rotation.x=1.08;group.add(ring)
  bloom(group,v(),11,0xffc53c,.94)
 }
}
const specks=new T.BufferGeometry(),dust=[]
for(let i=0;i<2300;i++)dust.push(rand()*108,rand()*108,rand()*108)
specks.setAttribute('position',new T.Float32BufferAttribute(dust,3))
const motes=new T.Points(specks,new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 uniforms:{clock:{value:0},sprite:{value:glow},height:{value:900}},
 vertexShader:`
 uniform float clock,height;varying float fade;
 void main(){
  vec3 p=position;float f=fract(p.y*.53);
  p+=vec3(sin(clock*.63+p.y),clock*(.3+.6*f),-clock*.45);
  p=mod(p-cameraPosition+54.,108.)-54.;
  fade=(1.-smoothstep(31.,54.,length(p)))*(.45+.36*sin(clock*1.27+position.z)) * smoothstep(0.,5.,length(p));
  gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+p,1.);
  gl_PointSize=clamp((.12+f*.38)*height/max(1.,gl_Position.w),1.,38.);
 }`,fragmentShader:`
 uniform sampler2D sprite; varying float fade;
 void main(){gl_FragColor=vec4(1.,.74,.48,fade*texture2D(sprite,gl_PointCoord).a);}`
}))
motes.frustumCulled=false;scene.add(motes)
// Biconcave discs with changing tilt flow around the organs and along the passages.
const profile=[]
for(let i=0;i<=16;i++){
 const a=i*Math.PI/16,r=Math.sin(a)
 profile.push(new T.Vector2(r,-Math.cos(a)*(.115+.59*r*r-.24*r**4)))
}
const blood=new T.InstancedMesh(new T.LatheGeometry(profile,22),new T.MeshPhongMaterial({
 color:0xd61529,emissive:0x57041a,specular:0xff8568,shininess:26
}),185)
blood.frustumCulled=false;scene.add(blood)
const dummy=new T.Object3D()
const cells=Array.from({length:95},()=>({phase:rand()*6.28,rad:24+rand()*26,y:(rand()-.5)*67,speed:.038+rand()*.068,size:.52+rand()**2*2.04}))

function tickScene(time,dt){
 const tint=wall.uniforms.dye.value
 let index=0
 const cell=(x,y,z,size,angle)=>{
  if(index>=blood.instanceMatrix.count)return
  dummy.position.set(x,y,z)
  if(dummy.position.distanceToSquared(player)>9600)return
  dummy.rotation.set(angle*.72,angle*.31,angle*1.37)
  dummy.scale.setScalar(size);dummy.updateMatrix();blood.setMatrixAt(index++,dummy.matrix)
 }
 for(const r of rooms){
  if(r.i!==region){if(r.root)r.root.visible=false;continue}
  if(!r.root)buildRoom(r)
  r.root.visible=true
  r.update?.(time)
  const num=r.i===0?cells.length:0
  for(let i=0;i<num;i++){
   const c=cells[i],u=c.phase+c.speed*time,x=c.rad*Math.cos(u),y=c.y+Math.sin(time*.3+i)*1.9,z=c.rad*Math.sin(u)
   const visibility=clamp((2600-x*x-y*y-z*z)/280,0,1)*(z>0?clamp(Math.max(Math.abs(x)-10,Math.abs(y)-13)*.21,0,1):1)
   if(visibility>0)cell(r.pos.x+x,r.pos.y+y,r.pos.z+z,c.size*visibility,i+time*.35)
  }
 }
 blood.count=index;blood.instanceMatrix.needsUpdate=true
 wall.uniforms.clock.value=time;motes.material.uniforms.clock.value=time
 lamp.position.copy(player)
 const r=rooms[region]
 tint.lerp(r.tint,1-Math.exp(-dt*3.7));scene.fog.color.lerp(r.fog,1-Math.exp(-dt*3.7))
 artifacts.forEach(({group},i)=>{
  if(!group?.parent.visible)return
  group.visible=!found.has(i)
  group.rotation.y=time*1.3+i;group.rotation.z=.22*Math.sin(time*1.4+i)
 })
}

// Normal circulation, anterior view. The two return paths stand for upper and lower body.
function showCycle(host,start=0){
 const steps=[
  ['静脉回心','上、下腔静脉把身体各处的低氧血送回右心房。'],
  ['右心室充盈','三尖瓣打开，血液从右心房流入右心室。'],
  ['右心泵血','右心室收缩，血液通过肺动脉瓣，沿肺动脉流向双肺。'],
  ['肺部换气','血液在肺部毛细血管中吸收氧，排出二氧化碳。'],
  ['富氧血回心','肺静脉把刚刚获得氧气的血液送入左心房。'],
  ['左心室充盈','二尖瓣打开，血液从左心房流入左心室。'],
  ['左心泵血','左心室收缩，血液通过主动脉瓣，沿主动脉流向全身。'],
  ['组织换气','血液向组织供氧，接收二氧化碳，随后经静脉回心。']
 ]
 const blue='#47b7ff',red='#ff766e'
 const paths=[
  ['M133 327 H41 Q14 327 14 300 V126 Q14 106 34 106 H61 Q80 106 90 124',blue,0,.58],
  ['M133 309 H70 Q42 309 42 281 V175 Q42 150 68 150 H89',blue,0,.51],
  ['M123 155 V216',blue,1,.68],
  ['M158 235 H175 Q197 235 197 212 V111 Q197 91 177 91 H129 Q106 91 106 68 V61 Q106 43 126 43 H135',blue,2,.40],
  ['M135 43 H285','url(#lungs)',3,.55],
  ['M285 43 H353 Q379 43 379 69 V111 Q379 136 354 136 H329',red,4,.52],
  ['M294 155 V216',red,5,.68],
  ['M329 235 H383 Q405 235 405 257 V295 Q405 318 382 318 H285',red,6,.50],
  ['M285 318 H133','url(#body)',7,.53]
 ]
 const chambers=[[123,136,'右心房',0],[123,235,'右心室',1],[294,136,'左心房',4],[294,235,'左心室',5]]
 const labels=[[52,94,'上腔静脉',0],[80,172,'下腔静脉',0],[80,198,'三尖瓣',1],[146,80,'肺动脉',2],[247,187,'肺动脉瓣',2],[210,20,'肺部毛细血管',3],[336,91,'肺静脉',4],[336,187,'二尖瓣',5],[365,218,'主动脉瓣',6],[357,300,'主动脉',6],[210,349,'全身组织毛细血管',7]]
 const wrap=document.createElement('div')
 wrap.style.cssText='height:100%;width:100%;min-height:0'
 const root=wrap.attachShadow({mode:'open'})
 host.replaceChildren(wrap)
 function capillary(y,id,i){
  return `<g data-step="${i}" transform="translate(0 ${y})" stroke="url(#${id})" stroke-width="3" stroke-linecap="round" fill="none">
   ${[-1,1].map(d=>`<path transform="scale(1 ${d})" d="M132 0 Q151 -22 182 -13 T231 -15 Q268 -18 286 0 M155 0 Q173 -28 196 -4 Q210 6 230 -13 T265 0 M179 -15 L187 0 M248 -14 L236 0"/>`).join('')}
  </g>`
 }
 root.innerHTML=`
 <style>
 :host{container-type:inline-size}
 section{height:100%;display:grid;grid-template-rows:auto minmax(0,1fr) auto auto;gap:5px;color:#ebf5ff;background:#0b1929;border-radius:15px;padding:9px;box-sizing:border-box;font:500 clamp(13px,3.75cqw,16px)/1.4 system-ui,"PingFang SC",sans-serif}
 header,nav,button,article b{display:flex;align-items:center;justify-content:center;gap:7px}
 header{justify-content:space-between;color:#b9cede;font-size:.93em}
 header b{color:#f7fbff;letter-spacing:.08em;font-size:1.13em}
 header span{display:flex;align-items:center;gap:5px}
 i{width:10px;height:10px;border-radius:50%;background:${blue}}
 i:last-of-type{background:${red};margin-left:9px}
 svg{display:block;width:100%;height:100%}
 text{font-size:16px;font-weight:600;fill:#d4e4f0;text-anchor:middle;paint-order:stroke;stroke:#0b1929;stroke-width:5;stroke-linejoin:round}
 .room text{font-weight:700;fill:white;stroke:none;font-size:17px}
 .pipe{opacity:.6;stroke-width:9;stroke-linecap:round;fill:none}
 .pipe.hot{opacity:1;stroke-width:12}
 .hot rect{stroke:white;stroke-width:2.5}
 text.hot{fill:#ffeab3;font-weight:800}
 article{border-radius:10px;padding:7px 10px;background:#142b41;color:#dfecfa;min-height:4.2em}
 article b{justify-content:flex-start;color:#8bfce5;margin-bottom:2px}
 button{color:#e3f4ff;font:600 1em system-ui,sans-serif;border:1px solid #abcde23b;background:#152a3e;border-radius:10px;flex:1;cursor:pointer;min-height:36px}
 button:nth-child(2){color:#092532;background:#82f8e2}
 button:focus-visible{outline:2px solid white;outline-offset:1px}
 button:hover{filter:brightness(1.18)}
 </style>
 <section>
 <header><b>血液循环</b><span><i></i>低氧血<i></i>富氧血</span></header>
 <svg viewBox="0 0 420 360" role="img" aria-label="正面观，图左是右心，图右是左心。箭头表示血流方向。">
 <defs>
  <linearGradient id="lungs" gradientUnits="userSpaceOnUse" x1="135" x2="285"><stop stop-color="${blue}"/><stop offset="1" stop-color="${red}"/></linearGradient>
  <linearGradient id="body" gradientUnits="userSpaceOnUse" x1="135" x2="285" href="#lungs"/>
 </defs>
 <g fill="#f79caa" stroke="#ffacaa" stroke-opacity=".38" fill-opacity=".12">
 <path d="M205 24 Q200 6 177 12 Q143 19 132 46 Q120 75 156 66 L193 59 Q205 57 205 45Z"/>
 <path d="M215 24 Q220 6 243 12 Q277 19 288 46 Q300 75 264 66 L227 59 Q215 57 215 45Z"/>
 </g>
 <path d="M145 293 H275 Q293 294 293 311 V324 Q293 341 275 341 H145 Q127 341 127 324 V311 Q127 294 145 293Z" fill="#1e3244"/>
 ${capillary(43,'lungs',3)}${capillary(318,'body',7)}
 ${paths.map(([d,col,i])=>`<path data-step="${i}" class="pipe" stroke="${col}" d="${d}"/>`).join('')}
 ${[[123,182,0],[197,181,180],[294,182,0],[360,235,-90]].map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M-12 -5 Q-7 -4 -4 5 M12 -5 Q7 -4 4 5" stroke="#ffe5ae" fill="none" stroke-width="3" stroke-linecap="round"/>`).join('')}
 ${chambers.map(([x,y,name,i])=>`<g class="room" data-step="${i}"><rect x="${x-39}" y="${y-21}" width="78" height="42" rx="16" fill="${i<3?'#0b5383':'#902f43'}" stroke="${i<3?blue:red}" stroke-width="2"/><text x="${x}" y="${y+6}">${name}</text></g>`).join('')}
 ${paths.map(()=>'<path class="arrow" fill="white" stroke="#0b1929" stroke-width="1" stroke-linejoin="round" d="M-7 -6 L7 0 L-7 6 L-4 0Z"/>').join('')}
 ${labels.map(([x,y,label,i])=>`<text data-step="${i}" x="${x}" y="${y}">${label}</text>`).join('')}
 </svg>
 <article><b></b><span></span></article>
 <nav><button>上一步</button><button></button><button>下一步</button></nav>
 </section>`
 const pipes=root.querySelectorAll('.pipe'),arrows=root.querySelectorAll('.arrow')
 const lengths=Array.from(pipes,p=>p.getTotalLength())
 const [prev,pause,next]=root.querySelectorAll('button')
 const duration=6100
 let step=start,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=0,last=0
 function draw(movingOnly=false){
  paths.forEach(([, ,i,spot],k)=>{
   if(movingOnly&&i!==step)return
   const active=i===step,dist=lengths[k]*(active&&elapsed>0 ? .09+.82*elapsed/duration : spot)
   const p=pipes[k].getPointAtLength(dist),q=pipes[k].getPointAtLength(dist+1)
   arrows[k].setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI}) scale(${active?1.25:.84})`)
  })
 }
 function update(){
  root.querySelectorAll('[data-step]').forEach(el=>el.classList.toggle('hot',+el.dataset.step===step))
  root.querySelector('article b').textContent=(step+1)+' / '+steps.length+'　'+steps[step][0]
  root.querySelector('article span').textContent=steps[step][1]
  pause.textContent=playing?'暂停':'播放'
  draw()
  host.dispatchEvent(new CustomEvent('cyclechange',{detail:{step,playing}}))
 }
 function animate(ms){
  if(!playing||!wrap.isConnected)return
  if(last)elapsed+=Math.min(100,ms-last)
  last=ms
  if(elapsed>=duration){step=(step+1)%steps.length;elapsed=0;update()}
  else draw(true)
  frame=requestAnimationFrame(animate)
 }
 let frame
 function manual(delta){
  cancelAnimationFrame(frame)
  playing=!delta&&!playing
  if(delta){step=(step+delta+steps.length)%steps.length;elapsed=0}
  last=0
  update()
  if(playing)frame=requestAnimationFrame(animate)
 }
 prev.onclick=()=>manual(-1)
 next.onclick=()=>manual(1)
 pause.onclick=()=>manual(0)
 update()
 if(playing)frame=requestAnimationFrame(animate)
}

// The coloured curves explain order and direction; fine capillary beds are enlarged.
const flowTours=[
 {name:'心肺与全身循环'},
 {name:'冠脉 · 心肌供血',center:[14,448,0],span:240,stages:[
  ['主动脉根部 → 冠状动脉','左、右冠状动脉从主动脉根部发出。这里沿一条代表性分支观察。','#ff625d',[[16,487,45],[29,470,64],[53,457,58]]],
  ['冠状动脉分支 → 心肌','细小的动脉分支向心肌供氧。血液经过毛细血管网后流入静脉。','#ff8e61',[[53,457,58],[46,440,73],[38,415,64],[60,404,47]]],
  ['心静脉 → 冠状窦','大部分心静脉的血液汇入心脏后面的冠状窦。转身可以看到背侧路线。','#4bc8ff',[[60,404,47],[67,436,12],[42,450,-20],[3,438,-18]]],
  ['冠状窦 → 右心房','这部分血液回到右心房，随后通过右心室流向肺。','#50aaff',[[3,438,-18],[-20,439,-5],[-18,461,15]]]
 ]},
 {name:'肝门静脉 · 肠道回流',center:[-18,272,0],span:477,stages:[
  ['小肠毛细血管 → 肠系膜上静脉','小肠吸收的许多水溶性营养物质随静脉血进入肠系膜上静脉。','#66ddf8',[[34,128,79],[-14,143,66],[11,190,44],[4,259,4]]],
  ['肠系膜上静脉 → 肝门静脉','肠系膜上静脉通常与脾静脉汇合形成肝门静脉。图中追踪来自小肠的血流。','#4bbcff',[[4,259,4],[-5,291,0],[-31,309,0]]],
  ['肝门静脉分支 → 肝血窦','门静脉血与肝动脉送来的血液在肝血窦内汇合。','#9a98ff',[[-31,309,0],[-66,331,26],[-96,342,30],[-70,356,20]]],
  ['中央静脉 → 肝静脉 → 下腔静脉','血液离开肝小叶后汇入肝静脉，进入下腔静脉，最后回到右心房。','#59baff',[[-70,356,20],[-42,356,7],[-10,365,-19],[-16,406,0],[-18,458,23]]]
 ]},
 {name:'肾脏 · 血液过滤',center:[36,284,0],span:290,stages:[
  ['腹主动脉 → 左肾动脉','以左肾为例。肾动脉从腹主动脉分出，进入肾门后不断分支。','#ff645e',[[10,332,6],[10,263,10],[31,263,6],[45,264,-6]]],
  ['入球小动脉 → 肾小球','部分水和小分子滤入肾小囊。血细胞和绝大多数蛋白质留在血管中。','#ff7963',[[45,264,-6],[62,279,-18],[74,277,-13],[80,271,-11]]],
  ['出球小动脉 → 肾小管周围毛细血管','血液由出球小动脉离开肾小球，随后通过肾小管周围的毛细血管或直小血管。','#be8acf',[[80,271,-11],[73,260,-14],[59,245,-13],[42,251,-8]]],
  ['左肾静脉 → 下腔静脉','静脉血回到下腔静脉。尿液有自己的排出路径，可以在上方切换查看。','#4fbeff',[[42,251,-8],[26,251,22],[11,251,29],[-13,251,20],[-14,320,14],[-17,381,12]]]
 ]},
 {name:'吸气与呼气',center:[0,591,0],span:600,stages:[
  ['吸气 · 鼻腔 → 咽 → 喉','吸气时，空气经鼻腔或口腔进入咽，再通过喉。','#67ffe5',[[0,710,108],[0,705,69],[0,674,10],[0,615,5]]],
  ['气管 → 支气管 → 肺泡','以左肺为例。空气沿越来越细的气道到达肺泡。','#67ffe5',[[0,615,5],[0,519,4],[49,483,4],[82,450,0],[88,390,-1]]],
  ['呼气 · 肺泡 → 支气管 → 气管','呼气时气流方向反转，空气从肺泡经支气管回到气管。','#f6c469',[[88,390,-1],[82,450,0],[49,483,4],[0,519,4],[0,615,5]]],
  ['喉 → 咽 → 鼻腔或口腔','含有较多二氧化碳的呼出气离开身体。','#f6c469',[[0,615,5],[0,674,10],[0,705,69],[0,710,108]]]
 ]},
 {name:'食物 · 消化道',center:[0,345,0],span:865,stages:[
  ['口腔 → 咽 → 食管','咀嚼后的食团被吞下，经咽进入食管。','#fce693',[[0,690,105],[0,678,40],[0,642,-8]]],
  ['食管 → 胃','食管蠕动推动食团穿过贲门进入胃。','#ffd385',[[0,642,-8],[0,501,-25],[18,385,-17],[33,350,15],[74,334,42],[44,286,75],[-10,292,48]]],
  ['十二指肠 → 空肠 → 回肠','食糜通过幽门进入十二指肠。这里用几段弯曲路线概括盘绕的小肠。','#ffc467',[[-10,292,48],[-43,253,5],[42,211,39],[-37,163,42],[41,126,47],[-57,91,55],[-99,129,55]]],
  ['盲肠 → 结肠 → 直肠 → 肛门','从身体右侧向上，经横结肠到左侧下行，再经乙状结肠、直肠排出。','#f7ac68',[[-99,129,55],[-97,247,44],[-20,240,94],[96,270,9],[102,128,18],[60,70,36],[0,69,-22],[0,-46,-17]]]
 ]},
 {name:'胆汁 · 肝胆胰通道',center:[-27,315,0],span:236,stages:[
  ['肝内胆管 → 肝总管','肝脏产生胆汁，经左右肝管汇入肝总管。这里演示经胆囊储存的路线。','#82f6bb',[[-82,366,9],[-52,345,6],[-23,322,36],[-22,301,30]]],
  ['胆囊管 → 胆囊','部分胆汁经胆囊管进入胆囊，储存并浓缩。','#adf69a',[[-22,301,30],[-39,306,42],[-54,289,74]]],
  ['胆囊 → 胆囊管 → 胆总管','进食后，胆囊收缩，胆汁沿胆囊管反向流出，进入胆总管。','#ffe278',[[-54,289,74],[-39,306,42],[-22,301,30],[-28,279,12]]],
  ['胆总管 → 十二指肠','胆汁流入十二指肠，帮助消化和吸收脂肪。','#ffbc5c',[[-28,279,12],[-29,270,9],[-34,250,15],[-41,242,19]]]
 ]},
 {name:'尿液 · 肾脏到体外',center:[0,123,0],span:443,stages:[
  ['集合管 → 肾盏 → 肾盂','以左肾为例。尿液经过集合管，流入肾盏和肾盂。','#fff090',[[68,289,-13],[60,279,-26],[47,247,-16]]],
  ['肾盂 → 输尿管','尿液经输尿管向下输送。','#ffcf63',[[47,247,-16],[30,210,2],[29,140,17],[33,99,-12],[40,67,-36],[28,41,-27]]],
  ['输尿管 → 膀胱','左右输尿管分别开口于膀胱。膀胱可以储存尿液。','#ffbf59',[[28,41,-27],[14,22,-15],[0,14,4]]],
  ['排尿 · 膀胱 → 尿道 → 体外','排尿时尿液从膀胱进入尿道，最终排出体外。','#ffa756',[[0,14,4],[0,-12,23],[0,-36,53],[0,-66,84]]]
 ]}
]
for(const tour of flowTours.slice(1))tour.paths=tour.stages.map((s,i)=>({step:i,color:s[2],points:new T.CatmullRomCurve3(s[3].map(p=>v(...p))).getSpacedPoints(48)}))

// Approximate landmarks in millimetres in the atlas frame, separate from the source meshes.
function makeLandmarks(){
 const parts=[]
 function part(name,type,room,color,...shapes){
  const geo=shapes.length===1?shapes[0]:mergeGeometries(shapes)
  geo.computeBoundingBox()
  parts.push({name:name+'（示意）',type,room,geo,color})
 }
 const oval=(x,y,z,a,b,c,angle=0)=>new T.SphereGeometry(1,12,8).scale(a,b,c).rotateZ(angle).translate(x,y,z)
 const cord=(pts,r,n=36)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>v(...p))),n,r,8)
 // Region guides follow the centre of the corresponding atlas meshes in mm.
 // ponytail: section limits are estimates. Replace with individually segmented surfaces when available.
 part('鼻咽','器官',13,0xcc8b8d,cord([[0,716,25],[0,709,11],[0,694,4]],7))
 part('口咽','器官',13,0xd88c8f,cord([[0,694,4],[0,677,2],[0,655,0]],8))
 part('喉咽','器官',13,0xe59792,cord([[0,655,0],[0,635,-6],[0,610,-10]],6))
 part('胆总管','器官',16,0xb9d476,cord([[-22,301,30],[-27,288,18],[-29,270,9],[-34,250,15],[-41,242,19]],2.6))
 part('乙状结肠','器官',15,0xec9169,cord([[90,107,18],[70,101,9],[48,90,-2],[50,70,0],[23,58,-8],[17,44,-21],[4,50,-53]],12))
 part('左肾盂','器官',19,0xe99867,oval(47,247,-16,10,14,6,-.58))
 part('左肾盏','器官',19,0xf4b67e,...[[58,229,-14],[65,256,-21],[60,279,-26]].map(q=>cord([[48,247,-16],q],3.7)))
 const nerve=0xffce58
 part('脊髓','神经',2,nerve,cord([[0,704,-39],[0,655,-36],[0,622,-30],[0,597,-34],
  [0,568,-46],[0,520,-62],[0,460,-71],[0,411,-70],[0,354,-60],[0,298,-42],[0,265,-33],[0,249,-30]],5.1,78))
 const lobes=[oval(0,599,12,16,4.3,3.4)]
 for(const s of [-1,1]){
  const side=s===1?'左':'右'
  // Bilateral apices, domed diaphragmatic bases and an asymmetric cardiac impression.
  const lung=new T.SphereGeometry(1,52,39),p=lung.attributes.position
  for(let i=0;i<p.count;i++){
   const x=s*p.getX(i),t=(p.getY(i)+1)*.5,z=p.getZ(i)
   const y0=s>0?393:414
   const y=y0+(567-y0)*t**1.61-(68*Math.max(0,-z)**2+17*Math.max(0,x))*(1-t)
   const depth=-4-14*t+z*(z<0?74-24*t:86-24*t)
   const notch=Math.exp(-(((y-445)/48)**2+((depth-42)/62)**2))
   const w=79-33*t+x*(66-26*t)
   const medial=(s>0?58:23)*notch*Math.max(0,-x)**1.3
   p.setXYZ(i,s*(w+medial),y,depth)
  }
  lung.computeVertexNormals()
  part(side+'肺','器官',17,0x77cece,lung)
  lobes.push(oval(s*16,606,3,8,23,10,-s*.14))
  const path=(pts,r,n)=>cord(pts.map(([x,y,z])=>[s*x,y,z]),r,n)
  const upper=[[1,588,-39],[42,568,-18],[93,540,4],[133,508,-10],[151,472,-16],[178,392,-20],
   [199,302,-12],[215,256,-8],[232,178,1],[244,104,14],[251,23,31],[261,-28,43]]
  const lower=[[4,75,-61],[45,32,-75],[74,-36,-66],[85,-154,-50],[86,-267,-41],[78,-396,-53],
   [83,-474,-49],[78,-619,-39],[64,-731,-35],[49,-778,-29],[70,-825,5],[108,-842,68]]
  part(side+'上肢神经主干','神经',2,nerve,path(upper,2.6,64),
   path([[151,472,-16],[197,408,-56],[227,330,-45],[245,244,-17],[258,148,-5],[271,40,17]],1.8),
   path([[178,392,-20],[190,300,-31],[191,240,-47],[216,170,-1],[232,61,24],[239,-26,32]],1.8))
  part(side+'下肢神经主干','神经',2,nerve,path(lower,3.5,80),
   path([[78,-396,-53],[111,-440,-39],[104,-516,-17],[100,-640,-8],[93,-772,-6],[108,-808,57]],2.1))
  const roots=[]
  for(let j=0;j<5;j++)roots.push(path([[0,258-j*5,-33],[j*1.1,181,-36],[3*j,135,-55],[6*j,85,-72],[28,56,-68],[46,29,-75]],1.18,28))
  part(side+'腰骶神经根','神经',2,nerve,...roots)
  for(const [name,sites] of [
   ['颈部',[[27,633,4],[29,616,1],[26,596,4],[33,580,-3],[44,565,1],[52,572,6]]],
   ['腋窝',[[126,501,3],[132,489,11],[133,473,7],[138,488,-8],[142,456,2],[129,471,-12]]],
   ['腹股沟',[[37,24,67],[51,33,62],[65,42,56],[83,52,49],[58,14,57],[60,1,54]]]
  ])part(side+name+'淋巴结','淋巴',23,0x62e99c,...sites.map(([x,y,z],i)=>oval(s*x,y,z,4,6,3.8,s*.3*(i%3-1))))
 }
 part('甲状腺','器官',22,0xf5934b,...lobes)
 return parts
}

// Match the route to an existing atlas mesh, using a labelled regional reference
// for microscopic structures or sites without a separate mesh in BodyParts3D.
function atlasReference(){
 if(!voyage)return null
 const k=voyage.kind,i=voyage.index,side=lung>0?'左':'右',nose=noseSide>0?'左':'右'
 const label=$('#name').textContent
 if(label==='体外')return null
 const name=k===2?label.replace(/^[左右](?:肺 · )?/,''):label
 const anchors={
  小肾盏:'左肾盏（示意）',大肾盏:'左肾盏（示意）',肾盂:'左肾盂（示意）',口腔:'舌',口咽:'口咽（示意）',喉咽:'喉咽（示意）',贲门:'胃',胃窦:'胃',幽门:'胃',
  十二指肠降部:'十二指肠',十二指肠水平部:'十二指肠',十二指肠升部:'十二指肠',
  空肠:'空肠中段',回肠:'回肠中段',回盲瓣:'回盲交界处',盲肠:'回盲交界处',
  乙状结肠:'乙状结肠（示意）',肛管:'肛门外括约肌',肛门:'肛门外括约肌',
  鼻孔:nose+'鼻外侧软骨',鼻腔:nose+'下鼻甲',鼻咽:'鼻咽（示意）',喉:'甲状软骨',声门裂:'左声带肌',
  气管分叉:'气管',主支气管:lung>0?'左主支气管':'右主支气管本部',
  叶支气管:side+'肺（示意）',段支气管:side+'肺后底段支气管树',
  右心房:'右心房腔',右心室:'右心室腔',左心房:'左心房腔',左心室:'左心室腔',
  三尖瓣:'三尖瓣前叶',肺动脉瓣:'肺动脉瓣后瓣',二尖瓣:'二尖瓣前叶',主动脉瓣:'主动脉瓣前瓣',
  肺动脉:side+'肺动脉',肺小动脉:side+'肺动脉',肺毛细血管:side+'肺（示意）',
  肺小静脉:side+'肺下静脉',肺静脉:side+'肺下静脉',主动脉根部:'升主动脉',
  股深动脉:'左股动脉',小动脉与微动脉:'左股直肌',组织毛细血管:'左股直肌',微静脉与小静脉:'左股直肌',
  输尿管膀胱连接处:'左输尿管',膀胱颈:'膀胱',尿道外口:'尿道',小肠毛细血管:'小肠系膜',
  肝血窦:'肝第Ⅶ段',中央静脉:'肝第Ⅶ段',肝静脉:'肝右静脉',冠状动脉:'左冠状动脉主干',
  心肌毛细血管:'心室壁',肝内胆管:'右肝管',胆总管:'胆总管（示意）',胰腺小导管:'胰腺',主胰管:'胰管'
 }
 let ref=anchors[name]??name
 if(k===2&&i>=5)ref=side+'肺（示意）'
 if(k===7||k===4&&i>=1&&i<=4)ref='左肾'
 else if(/^(股深静脉|髂总[动静]脉|髂外[动静]脉|股[动静]脉|肾[动静]脉|输尿管)$/.test(name))ref='左'+name
 return {label,ref}
}
// The reference atlas shares the game's coordinates only through named destinations.
// Its coordinates are millimetres relative to the centre of the reference body.
function openMap(mode='regions'){
 release()
 if(!openMap.viewer)openMap.viewer=bodyAtlas()
 atlas.showModal()
 openMap.viewer.open(mode)
}
function bodyAtlas(){
 const el=$('#anatomy'),overlay=$('#arrows'),ctx=overlay.getContext('2d')
 const render=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true})
 const model=new T.Scene(),cam=new T.OrthographicCamera(-500,500,900,-900,1,7000)
 const key=new T.DirectionalLight(0xffefde,2.15),rim=new T.DirectionalLight(0x85daff,2)
 key.position.set(5,7,5);rim.position.set(-6,3,-6)
 model.add(key,rim,new T.HemisphereLight(0xe7f6ff,0x99b3cc,1.28))
 const target=v(),ray=new T.Raycaster()
 const colors={'器官':0xf48377,'神经':0xffb463,'淋巴':0x7ce7b5,'静脉':0x3884e4,'动脉':0xff3e4d,'肌肉':0xc85a47,'骨骼':0xffedc8,'体表':0x68c6e8,'其他':0x8ac4bb}
 const layers=[],parts=[]
 let mode='',filter='总览',active=null,selected=0,yaw=0,pitch=0,span=1810
 let w=1,h=1,dirty=true,raf=0,ready=false,progress=0,flowTime=0,playing=true,clock=0
 const mark=new T.Mesh(new T.BufferGeometry(),new T.MeshPhongMaterial({color:0xffc057,emissive:0xb13e06,side:T.DoubleSide,depthTest:false,transparent:true}))
 mark.renderOrder=10;model.add(mark);mark.visible=false
 function loadGeometry(bytes){
  const header=new DataView(bytes).getUint32(0,true)
  const rows=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,header)))
  let offset=4+header
  for(const [id,cn,en,type,room,count,len] of rows){
   const part={id,cn,en,type,room,count,len,offset,search:(cn+' '+en+' '+id).toLowerCase()}
   offset+=(3*count+len)*2;parts.push(part)
  }
  for(const type of Object.keys(colors)){
   const items=parts.filter(p=>p.type===type)
   if(!items.length)continue
   const pos=new Float32Array(items.reduce((s,p)=>s+p.count*3,0)),rgb=new Float32Array(pos.length)
   const idx=new Uint32Array(items.reduce((s,p)=>s+p.len,0))
   let a=0,b=0
   for(const p of items){
    const xyz=new Int16Array(bytes,p.offset,3*p.count)
    const faces=new Uint16Array(bytes,p.offset+xyz.byteLength,p.len)
    const tint=type!=='器官'?colors[type]:({0:0xe54447,4:0xb55042,5:0xd66d59,6:0xe48464,10:0x9bd3e2,13:0xffedc7,14:0xf49776,15:0xe59469,16:0xebaf52,17:0x86d5d1,18:0xa74368,19:0xd86951,21:0xffb16c}[p.room]||colors[type])
    const color=new T.Color(tint)
    p.first=b;p.base=a/3
    for(let i=0;i<xyz.length;i++)pos[a+i]=xyz[i]/32
    for(let i=0;i<p.count;i++)color.toArray(rgb,a+3*i)
    for(let i=0;i<faces.length;i++)idx[b+i]=faces[i]+p.base
    a+=xyz.length;b+=faces.length
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.BufferAttribute(pos,3))
   geo.setAttribute('color',new T.BufferAttribute(rgb,3))
   geo.setIndex(new T.BufferAttribute(idx,1));geo.computeVertexNormals()
   const mesh=new T.Mesh(geo,new T.MeshPhongMaterial({vertexColors:true,shininess:21,side:T.DoubleSide,specular:0x2d3945}))
   mesh.name=type;mesh.userData.parts=items
   items.forEach(p=>p.mesh=mesh)
   layers.push(mesh);model.add(mesh)
  }
  for(const {name:cn,type,room,geo,color} of makeLandmarks()){
   const mesh=new T.Mesh(geo,new T.MeshPhongMaterial({color,side:T.DoubleSide,shininess:21}))
   const id='S'+(parts.length+1)
   const p={id,cn,en:'补充示意模型',type,room,mesh,base:0,first:0,count:geo.attributes.position.count,len:geo.index.count,search:(cn+' '+id).toLowerCase()}
   mesh.name=type;mesh.userData.parts=[p];mesh.userData.lung=cn.includes('肺')
   parts.push(p);layers.push(mesh);model.add(mesh)
  }
  ready=true;dirty=true
 }
 const status=$('#modelStatus')
 function downloadModel(){
  return new Promise((resolve,reject)=>{
   const req=new XMLHttpRequest()
   req.open('GET','atlas.bin')
   req.responseType='blob'
   req.timeout=90000
   req.onprogress=e=>{status.textContent='载入全身图 · '+(e.lengthComputable?Math.floor(100*e.loaded/e.total)+'%':(e.loaded/1e6).toFixed(1)+' MB')}
   req.onload=()=>req.status===200?resolve(req.response):reject()
   req.onerror=req.ontimeout=reject
   req.send()
  })
 }
 async function init(){
  status.hidden=false
  status.textContent='正在载入全身图…'
  if(typeof DecompressionStream==='undefined'){
   status.textContent='全身图需要新版浏览器。仍可从列表进入各展区。'
   return
  }
  try{
   const data=$('#modelData')
   let blob
   if(data){
    const raw=atob(data.textContent),bin=new Uint8Array(raw.length)
    for(let i=0;i<raw.length;i++)bin[i]=raw.charCodeAt(i)
    blob=new Blob([bin])
   }else blob=await downloadModel()
   status.textContent='正在绘制全身图…'
   const stream=blob.stream().pipeThrough(new DecompressionStream('gzip'))
   loadGeometry(await new Response(stream).arrayBuffer())
  }catch{
   status.textContent='全身图载入失败'
   button('重试',init,status)
   return
  }
  status.hidden=true
  if(mode==='parts')list()
  if(mode==='regions'&&selected===region)pinHere()
  updateLayers()
 }
 init()
 const chest=button('心肺',()=>{target.set(0,455,0);span=Math.max(440,350*h/w);yaw=pitch=0;dirty=true},$('#bodyTools'))
 const chart=$('#chart'),details=$('#details'),query=$('#query'),layersEl=$('#layers')
 function updateLayers(){
  for(const m of layers){
   let opacity
   if(mode==='flow')opacity=({'骨骼':.075,'体表':.055,'器官':.27,'神经':.22,'动脉':.17,'静脉':.17}[m.name]||0)
   else if(filter==='总览')opacity=({'骨骼':.19,'体表':.048,'肌肉':.066,'其他':.16}[m.name]||1)
   else if(filter==='单独')opacity=0
   else opacity=m.name===filter?1:m.name==='体表'?.035:0
   if(m.userData.lung)opacity=Math.min(opacity,mode==='flow'?.16:.28)
   m.visible=opacity>0;m.material.opacity=opacity
   const translucent=opacity<1
   if(m.material.transparent!==translucent){
    m.material.transparent=translucent;m.material.depthWrite=!translucent
    m.material.side=translucent?T.FrontSide:T.DoubleSide;m.material.needsUpdate=true
   }
  }
  dirty=true
 }
 function reset(){
  target.set(0,0,0);span=1810;yaw=0;pitch=0;dirty=true
 }
 function focusPart(p){
  const src=p.mesh.geometry,g=mark.geometry
  const points=new T.BufferAttribute(src.attributes.position.array.subarray(p.base*3,(p.base+p.count)*3),3)
  const box=new T.Box3().setFromBufferAttribute(points)
  box.getCenter(target)
  span=clamp(box.getSize(v()).length()*1.55,23,1830)
  g.dispose()
  mark.geometry=new T.BufferGeometry()
  mark.geometry.setAttribute('position',points)
  const faces=src.index.array.slice(p.first,p.first+p.len)
  for(let j=0;j<faces.length;j++)faces[j]-=p.base
  mark.geometry.setIndex(new T.BufferAttribute(faces,1));mark.geometry.computeVertexNormals()
  mark.material.depthTest=mark.material.depthWrite=filter==='单独'
  mark.material.transparent=filter!=='单独'
  mark.visible=true;dirty=true
 }
 function button(label,onclick,parent,cls=''){
  const b=document.createElement('button')
  b.textContent=label;b.onclick=onclick;b.className=cls;parent.appendChild(b);return b
 }
 function pinHere(){
  const here=atlasReference()
  if(!ready||!here)return
  const p=parts.find(p=>p.cn===here.ref)
  if(!p)return
  focusPart(p)
  const center=target.clone()
  reset()
  pin=center
  $('#viewLabel').textContent='当前位置 · '+here.label
  const line=$('#details .line')
  $('#details h3').textContent=here.label
  $('#details p').textContent=$('#insideInfo').textContent
  $('#details small').textContent=here.label===here.ref?'金色为该结构':'金色定位参照 · '+p.cn+'（代表性结构）'
  line.querySelector('#jump').textContent=rooms[region].name+'展区'
  line.querySelector('#entry')?.remove()
  button('定位放大',()=>{
   open('parts');query.value=p.cn;list();showPart(p)
   span=Math.max(165,span)
   $('#viewLabel').textContent=here.label+' · 定位参照'
   $('#details small').textContent='当前在'+here.label+'，金色显示'+here.ref+'。'+(here.label===here.ref?'':'用于辨认所在区域，不表示精确镜头位置。')
  },line,'primary').id='atSite'
  line.prepend($('#atSite'))
 }
 let pin=null
 function choose(i){
  pin=null;mark.visible=false
  selected=i
  const r=rooms[i]
  $('#viewLabel').textContent='全身定位 · '+r.name
  chart.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.kind===r.kind))
  details.innerHTML='<h3>'+r.name+'</h3><p>'+(scanned.has(i)?r.info:r.tip)+'</p><small>'+r.system+'　·　'+(scanned.has(i)?'已扫描':'待扫描')+'　·　样本 '+localCount(i)+' / 2</small><div class="line"></div>'
  const line=details.lastChild
  button('独立展区',()=>{atlas.close();warp(i);flash()},line,'primary').id='jump'
  const entry={0:[0,1],1:[2,6],3:[0,14],4:[5,4],5:[4,2],6:[1,4],13:[1,0],14:[1,2],15:[1,5],16:[8,2],17:[2,3],19:[3,3]}[i]
  if(entry)button('进入内腔',()=>{atlas.close();beginTrip(...entry)},line).id='entry'
  if(i===region)pinHere()
  dirty=true
 }
 function showPart(p){
  active=p
  if(!ready)return
  $('#viewLabel').textContent=p.cn
  focusPart(p)
  chart.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.id===p.id))
  details.replaceChildren()
  const heading=document.createElement('h3'),desc=document.createElement('small'),line=document.createElement('div')
  heading.textContent=p.cn
  desc.textContent=p.en+' · '+p.id+' · '+p.type
  line.className='line';details.append(heading,desc,line)
  button(filter==='单独'?'恢复全身':'单独查看',()=>{
   filter=filter==='单独'?'总览':'单独'
   updateLayers();list();showPart(p)
  },line,'primary')
  button('全身定位',()=>{reset();filter='总览';updateLayers();list();showPart(p);reset()},line)
  if(p.room>=0)button('去'+rooms[p.room].name,()=>{atlas.close();warp(p.room);flash()},line)
 }
 function list(){
  const q=query.value.toLowerCase().trim()
  layersEl.replaceChildren();chart.replaceChildren();chart.scrollTop=0
  if(mode==='regions'){
   const order=[9,2,10,11,13,22,17,1,0,14,4,16,18,6,15,19,5,20,21,23,7,3,12,24,8]
   for(const i of order){
    const r=rooms[i]
    if(q&&!(r.name+r.system+r.info+r.tip+r.kind).toLowerCase().includes(q))continue
    const b=button(r.name+(scanned.has(i)?' ✓':''),()=>choose(i),chart,(i===region?'here ':'')+(i===selected?'selected':''))
    b.style.setProperty('--dot','#'+r.tint.getHexString());b.dataset.kind=r.kind
   }
  }else{
   for(const name of ['总览',...Object.keys(colors)]){
    button(name,()=>{
     filter=name;query.value='';active=null;mark.visible=false;reset();updateLayers();list();partIntro()
    },layersEl,filter===name?'selected':'')
   }
   const results=parts.filter(p=>(filter==='总览'||filter==='单独'||filter===p.type)&&p.search.includes(q))
   if(q)results.sort((a,b)=>Number(b.cn===q)-Number(a.cn===q)||a.cn.length-b.cn.length)
   let index=0
   function page(){
    chart.querySelector('.more')?.remove()
    for(const p of results.slice(index,index+80)){
     const b=button(p.cn,()=>showPart(p),chart,p===active?'selected':'')
     b.dataset.id=p.id;b.title=p.en+' · '+p.id;b.style.setProperty('--dot','#'+colors[p.type].toString(16))
    }
    index+=80
    if(index<results.length)button('继续显示 · 还有 '+(results.length-index)+' 个部件',page,chart,'more')
   }
   page()
  }
  if(ready&&!chart.children.length)chart.innerHTML='<small>没有匹配项，试试缩短名称或切换到总览。</small>'
 }
 function partIntro(){
  $('#viewLabel').textContent='解剖图层 · '+filter
  details.innerHTML='<p>在人体上点选，或按部件名称查找。</p><small>同名部件可能属于不同分段，编号可区分它们。金色表示当前选择。</small>'
 }
 function open(tab){
  chest.hidden=tab!=='flow';mode=tab;filter='总览';active=null;mark.visible=false;reset();query.value=''
  atlas.classList.toggle('flow',mode==='flow')
  $('#copyright').open=false
  $('#tabs').querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.tab===mode))
  $('#cyclePane')?.remove();$('#flowHead')?.remove()
  for(const node of [query,layersEl,chart,details])node.hidden=mode==='flow'
  $('#modelHint').textContent=touch?'拖动转向 · 双指缩放':'拖动转向 · 滚轮缩放 · 点击部件'
  if(mode==='flow'){
   const picker=document.createElement('select')
   picker.id='flowPicker';picker.setAttribute('aria-label','选择流向演示')
   flowTours.forEach((t,i)=>picker.add(new Option(t.name,i)))
   const head=document.createElement('div')
   head.id='flowHead';head.appendChild(picker);$('#controls').appendChild(head)
   const enter=button('进入血管',()=>{
    atlas.close()
    beginTrip(0,[0,2,4,6,7,9,11,14][progress])
   },head)
   enter.id='enterBlood'
   const host=document.createElement('div')
   host.id='cyclePane';$('#controls').appendChild(host)
   host.addEventListener('cyclechange',e=>{progress=e.detail.step;playing=e.detail.playing;dirty=true})
   picker.onchange=()=>startTour(host,+picker.value)
   startTour(host,0)
  }else{
   query.placeholder=mode==='regions'?'查找 25 个探索区域':'按名称或编号搜索 2,234 个网格和补充模型'
   selected=region;list()
   if(mode==='regions')choose(region)
   else partIntro()
  }
  updateLayers();cancelAnimationFrame(raf);clock=performance.now();raf=requestAnimationFrame(draw)
 }
 let tour,stageTime,stepTo
 function startTour(host,i){
  host.replaceChildren()
  tour=flowTours[i];chest.hidden=$('#enterBlood').hidden=i!==0
  progress=flowTime=stageTime=0;playing=!reduced
  reset()
  $('#viewLabel').textContent=i?tour.name:'主干血流示意'
  $('#modelHint').textContent=i?'流向示意 · 箭头表示方向':'红色富氧 · 蓝色低氧 · 箭头表示流向'
  if(!i){
   const stage=voyage?.kind===0?[0,0,1,1,2,2,3,4,4,5,5,6,6,6,7,0][voyage.index]:0
   showCycle(host,stage);return
  }
  target.set(...tour.center)
  span=tour.span*Math.max(1,.71*el.clientHeight/Math.max(1,el.clientWidth))
  const rows=tour.stages.map(([name,desc,color],j)=>{
   const b=button('',()=>stepTo(j,false),host,'stage')
   b.style.setProperty('--stage',color)
   b.innerHTML='<strong>'+(j+1)+'　'+name+'</strong><span>'+desc+'</span>'
   return b
  })
  const nav=document.createElement('div')
  nav.className='line';host.appendChild(nav)
  button('上一步',()=>stepTo(progress-1,false),nav)
  const pause=button('',()=>stepTo(progress,!playing),nav,'primary')
  button('下一步',()=>stepTo(progress+1,false),nav)
  stepTo=(j,play)=>{
   progress=(j+rows.length)%rows.length;playing=play;stageTime=0
   rows.forEach((b,n)=>b.classList.toggle('selected',n===progress))
   pause.textContent=playing?'暂停':'播放'
  }
  stepTo(0,playing)
 }
 query.oninput=list
 for(const b of $('#tabs').children)b.onclick=()=>open(b.dataset.tab)
 atlas.onclose=()=>{cancelAnimationFrame(raf);$('#cyclePane')?.remove();$('#flowHead')?.remove();last=performance.now()}
 $('#nearer').onclick=()=>{span=Math.max(10,span*.62);dirty=true}
 $('#farther').onclick=()=>{span=Math.min(2900,span*1.55);dirty=true}
 $('#backView').onclick=()=>{yaw+=Math.PI;dirty=true}
 $('#resetView').onclick=reset
 const fingers=new Map()
 let motion=0
 const gap=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 el.onpointerdown=e=>{
  el.setPointerCapture(e.pointerId);fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  motion=fingers.size>1?100:0
 }
 el.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return
  const old=fingers.get(e.pointerId),dx=e.clientX-old.x,dy=e.clientY-old.y
  const before=fingers.size===2?gap():0
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});motion+=Math.abs(dx)+Math.abs(dy)
  if(before)span=clamp(span*before/Math.max(1,gap()),10,2900)
  else if(e.shiftKey){
   target.addScaledVector(v(1,0,0).applyQuaternion(cam.quaternion),-dx*span/h)
   target.addScaledVector(v(0,1,0).applyQuaternion(cam.quaternion),dy*span/h)
  }else{yaw-=dx*.011;pitch=clamp(pitch+dy*.01,-1.45,1.45)}
  dirty=true
 }
 el.onlostpointercapture=e=>fingers.delete(e.pointerId)
 el.onpointerup=e=>{
  fingers.delete(e.pointerId)
  if(motion>6||mode==='flow'||!ready)return
  const rect=el.getBoundingClientRect()
  ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/w-1,1-2*(e.clientY-rect.top)/h),cam)
  const hit=ray.intersectObjects(layers.filter(m=>m.visible&&m.material.opacity>.12),false)[0]
  if(!hit)return
  const p=hit.object.userData.parts.find(p=>p.first+p.len>hit.faceIndex*3)
  if(mode!=='parts')open('parts')
  query.value=p.id;list();showPart(p)
 }
 el.onwheel=e=>{e.preventDefault();span=clamp(span*Math.exp(e.deltaY*.0017),10,2900);dirty=true}
 function project(p){
  const q=p.clone().project(cam)
  return [(q.x+1)*w*.5,(1-q.y)*h*.5]
 }
 function draw(ms){
  if(!atlas.open)return
  const ww=el.clientWidth,hh=el.clientHeight
  if(ww!==w||hh!==h){
   w=Math.max(1,ww);h=Math.max(1,hh)
   render.setPixelRatio(Math.min(devicePixelRatio,touch?1.2:1.65));render.setSize(w,h,false)
   overlay.width=w*2;overlay.height=h*2;ctx.scale(2,2);dirty=true
  }
  if(dirty){
   cam.top=span/2;cam.bottom=-span/2;cam.left=-span*w/(h*2);cam.right=-cam.left
   cam.position.copy(target).add(v().setFromSphericalCoords(3000,Math.PI/2-pitch,yaw))
   cam.lookAt(target);cam.updateProjectionMatrix();render.render(model,cam)
   ctx.clearRect(0,0,w,h)
   if(mode==='regions')locate()
   dirty=false
  }
  if(mode==='flow'){
   if(playing){
    const dt=clamp((ms-clock)/1000,0,.15)
    flowTime+=dt
    if(tour.paths&&(stageTime+=dt)>5.8)stepTo(progress+1,true)
   }
   let paths=tour.paths
   if(tour===flowTours[4]||tour===flowTours[6])paths=paths.slice(progress<2?0:2,progress<2?2:4)
   traceFlow(ctx,w,h,project,flowTime,progress,paths)
  }
  clock=ms;raf=requestAnimationFrame(draw)
 }
 function locate(){
  const spots=[[17,446,42],[-84,455,20],[0,760,5],[203,413,25],[-56,344,20],[60,260,-18],[0,168,53],[85,-281,0],null,[0,774,5],[31,741,66],[79,718,-7],[251,211,2],[0,679,65],[56,320,24],[0,190,35],[0,305,9],[0,538,4],[92,330,-28],[0,235,0],null,[0,-3,5],[0,607,23],[-116,556,5],null]
  const pos=pin?.toArray()??spots[selected]
  if(!pos){
   $('#viewLabel').textContent=rooms[selected].name+' · 独立场景'
   return
  }
  const [x,y]=project(v(...pos))
  ctx.strokeStyle='#72ffef';ctx.lineWidth=1.6;ctx.fillStyle='#5dfce482'
  ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();ctx.stroke()
  ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill()
 }
 return {open}
}
// A schematic overlay on the reference body, not a simulation of individual vessel segments.
const circulation=[]
function lineOfFlow(step,...points){
 const curve=new T.CatmullRomCurve3(points.map(p=>v(...p)))
 circulation.push({step,points:curve.getSpacedPoints(48)})
}
lineOfFlow(0,[-25,684,1],[-35,568,-4],[-20,520,14],[-18,464,27])
lineOfFlow(0,[-12,150,-3],[-13,290,-12],[-20,396,3],[-18,464,27])
lineOfFlow(1,[-18,464,27],[-15,438,53],[0,422,62])
lineOfFlow(5,[26,473,1],[39,445,23],[43,427,42])
lineOfFlow(6,[43,427,42],[17,477,44],[6,518,26],[28,529,7],[25,487,-26],[13,334,-20],[13,150,-10])
for(const s of [-1,1]){
 lineOfFlow(2,[0,422,62],[0,492,52],[s*50,498,8],[s*93,482,-13])
 lineOfFlow(3,[s*93,482,-13],[s*113,444,-7],[s*88,423,3])
 lineOfFlow(4,[s*88,423,3],[s*60,442,7],[26,473,1])
 lineOfFlow(6,[13,150,-10],[s*66,48,28],[s*92,-260,14],[s*83,-583,-5],[s*93,-788,6])
 lineOfFlow(7,[s*93,-788,6],[s*75,-808,34],[s*62,-781,6])
 lineOfFlow(0,[s*62,-781,6],[s*62,-555,-13],[s*67,-260,-6],[s*45,42,9],[-12,150,-3])
 lineOfFlow(6,[14,520,12],[s*132,545,1],[s*190,443,7],[s*221,243,8],[s*278,32,39])
 lineOfFlow(7,[s*278,32,39],[s*294,12,47],[s*304,38,35])
 lineOfFlow(0,[s*304,38,35],[s*248,240,7],[s*212,443,20],[s*145,564,13],[-35,568,-4])
 lineOfFlow(6,[13,304,-19],[s*57,281,-24])
 lineOfFlow(7,[s*57,281,-24],[s*77,268,-15],[s*57,254,-24])
 lineOfFlow(0,[s*57,254,-24],[-13,265,-12])
}
lineOfFlow(6,[14,520,12],[26,619,7],[22,756,5])
lineOfFlow(7,[22,756,5],[2,802,7],[-25,769,8])
lineOfFlow(0,[-25,769,8],[-25,684,1])
function traceFlow(c,w,h,project,t,step,paths=circulation){
 c.clearRect(0,0,w,h)
 const low='#46baff',high='#ff615c'
 for(const route of paths){
  const hot=step===route.step
  const pts=route.points.map(project),a=pts[0],b=pts.at(-1)
  const len=Math.hypot(a[0]-b[0],a[1]-b[1])
  if(!len)continue
  const s=route.step
  let color=route.color||(s<3?low:high)
  if(!route.color&&(s===3||s===7)){
   color=c.createLinearGradient(...a,...b)
   color.addColorStop(0,s===3?low:high);color.addColorStop(1,s===3?high:low)
  }
  c.lineCap='round';c.lineJoin='round'
  c.beginPath();for(const p of pts)c.lineTo(...p)
  c.globalAlpha=hot?1:.68
  c.lineWidth=hot?5:2.6;c.strokeStyle=color;c.stroke()
  if(len<14&&!hot)continue
  const count=Math.max(1,Math.round(len/54))
  for(let j=0;j<count;j++){
   const i=Math.floor(((t*.42+j/count)%1)*42)+3
   const [x,y]=pts[i],d=pts[i+1],prev=pts[i-1]
   c.save();c.translate(x,y);c.rotate(Math.atan2(d[1]-prev[1],d[0]-prev[0]))
   const r=hot?6:3.9
   c.beginPath();c.moveTo(r,0);c.lineTo(-r,-r*.8);c.lineTo(-r*.5,0);c.lineTo(-r,r*.8);c.closePath()
   c.lineWidth=1;c.strokeStyle='#081c2b';c.stroke();c.fillStyle='white';c.fill();c.restore()
  }
 }
 c.globalAlpha=1
}

// The two intervals with both sets closed represent isovolumetric contraction and relaxation.
function valvePhase(time){
 const beat=(time*1.14)%1
 const {smoothstep}=T.MathUtils
 const ejection=smoothstep(beat,.1,.19)*(1-smoothstep(beat,.4,.495))
 const filling=smoothstep(beat,.53,.63)+(1-smoothstep(beat,.025,.095))
 return {ejection,filling}
}
function decorateHeart(root,frame,rand){
 const {sin,cos,PI}=Math, tau=PI*2, moving=[]
 const material=(color,glow,specular)=>new T.MeshPhongMaterial({
  color,emissive:glow,specular,shininess:28,side:T.DoubleSide
 })
 const ridge=material(0xc74153,0x420a18,0xe67d75)
 const muscle=material(0xdd5150,0x4d0e19,0xf78870)
 const cord=material(0xffd5a9,0x693938,0xffedd3)
 const cusp=material(0xffffff,0x502023,0xffbea0)
 cusp.vertexColors=true
 function radial(f,angle,d){
  return f.p.clone().addScaledVector(f.a,cos(angle)*d*f.r).addScaledVector(f.b,sin(angle)*d*f.r)
 }
 function point(i,u,angle,d){return radial(frame(i,u),angle,d)}
 function strand(path,r,steps=10,sides=7){
  return new T.TubeGeometry(new T.CatmullRomCurve3(path),steps,r,sides)
 }
 function batch(parts,mat,open,arterial){
  const geo=mergeGeometries(parts)
  if(open){
   const second=mergeGeometries(open)
   for(const attr of ['position','normal'])geo.morphAttributes[attr]=[second.attributes[attr]]
   geo.computeBoundingSphere()
  }
  const mesh=new T.Mesh(geo,mat)
  if(open)moving.push({mesh,arterial})
  root.add(mesh)
 }
 for(const i of [1,3,8,10]){
  const ventricle=i===3||i===10, coarse=[],fine=[]
  const count=ventricle?28:i===1?20:12
  // Pectinate ridges in the atria and branching, oblique trabeculae in the ventricles.
  for(let j=0;j<count;j++){
   const angle=tau*j/count, start=.05+.2*rand(), length=.45+.26*rand()
   const skew=(ventricle?.65:.3)*(rand()-.35)
   const radius=ventricle?1+rand()*.97:.55+rand()*.6
   const line=(s,offset=0,depth=0)=>point(i,start+length*s,
    angle+skew*s+.055*sin(7*s+angle*4)+offset,1.02-(.09+depth)*sin(PI*s))
   const path=Array.from({length:15},(_,k)=>line(k/14))
   coarse.push(strand(path,radius,20,9))
   const side=j%2?-1:1
   for(let k=0;k<(ventricle?3:1);k++){
    const u=.13+.17*k+rand()*.08
    fine.push(strand([line(u),line(u+.09,.074*side,.023),
     line(u+.21,.18*side,.014),line(u+.33,.29*side,-.04)],radius*(.3+.22*rand()),10,6))
   }
  }
  batch(coarse,ridge);batch(fine,muscle)
 }
 for(const i of [2,4,9,11]){
  const arterial=i===4||i===11, count=i===9?2:3, phi=i===9?-.32:.42
  const bases=[],papillae=[],tips=[]
  // Semilunar cusps attach low at the belly and high at each commissure.
  const seat=a=>.265+(arterial?.116:.027)*cos(count*(a-phi))
  const perimeter=(s,d)=>point(i,seat(s),s,d)
  for(let band=0;band<2;band++){
   const ring=Array.from({length:73},(_,j)=>perimeter(tau*j/72,band?.9:.966))
   bases.push(strand(ring,band?.26:1.02,84,9))
  }
  batch(bases,muscle)
  if(!arterial){
   for(let j=0;j<count;j++){
    const a=phi+tau*j/count,u=.167+.033*rand()
    const path=[point(i+1,u,a,.65),point(i+1,u+.095,a+.03,.686),
     point(i+1,.38,a+.11,.81),point(i+1,.56,a+.17,.983),point(i+1,.68,a+.21,1.1)]
    tips.push(path[0])
    const shape=new T.CatmullRomCurve3(path)
    const body=new T.TubeGeometry(shape,24,1,12)
    const pts=body.attributes.position
    for(let k=0;k<=24;k++){
     const s=k/24,center=shape.getPointAt(s),width=(1.65+2.6*sin(PI*s*.85))*Math.min(1,.04+s*13)
     for(let m=0;m<=12;m++){
      const q=k*13+m,p=v().fromBufferAttribute(pts,q)
      p.sub(center).multiplyScalar(width).add(center);pts.setXYZ(q,p.x,p.y,p.z)
     }
    }
    body.computeVertexNormals();papillae.push(body)
   }
   batch(papillae,muscle)
  }
  const skin=[[],[]],fibers=[[],[]]
  for(let j=0;j<count;j++){
   const begin=phi+tau*j/count
   for(const state of [0,1]){
    function leaf(s,h){
     const w=4*s*(1-s),bend=sin(PI*h)*w
     // Bring neighboring free margins together along the commissures.
     const edge=s<.5?4*s**3:1-4*(1-s)**3
     const angle=begin+(s+(edge-s)*h*(1-state))*tau/count
     const base=seat(begin+s*tau/count)
     const reach=arterial?.045+(.23+.07*state)*w:.045+(.105+.18*state)*w
     const u=base+reach*h-(arterial?.064:.034)*bend*(1-state)
     const fold=.014*sin(9*PI*s+.55*h)*bend
     // ponytail: Leave a central flight path until particles and camera can wait for full valve opening.
     const depth=.912-(state?.15:.67)*h*w+fold+(arterial?.064:-.018)*bend
     return point(i,u,angle,depth)
    }
    const n=32,m=14,geo=new T.PlaneGeometry(1,1,n,m)
    const pos=geo.attributes.position,colors=[]
    for(let row=0;row<=m;row++)for(let col=0;col<=n;col++){
     const s=col/n,h=row/m,p=leaf(s,h)
     pos.setXYZ(row*(n+1)+col,p.x,p.y,p.z)
     const tint=new T.Color(arterial?0xd96966:0xd8716b).lerp(new T.Color(0xffdcaf),h*.86+.12*sin(s*PI)**2)
     tint.multiplyScalar(.93+.07*cos(29*s+1.4*h));colors.push(tint.r,tint.g,tint.b)
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    geo.computeVertexNormals();skin[state].push(geo)
    fibers[state].push(strand(Array.from({length:n+1},(_,k)=>leaf(k/n,1)),.163,36,7))
    // Only atrioventricular valves have chordae. Each papillary tip serves two adjacent leaflets.
    if(arterial)continue
    for(const side of [0,1]){
     const tip=tips[(j+side)%count]
     for(let k=0;k<3;k++){
      const s=side+(side?-1:1)*(.154+.128*k)
      const insert=leaf(s,1)
      const angle=begin+(side+(s-side)*.62)*tau/count
      const fork=point(i,.812,angle,.67+.08*state)
      const stem=point(i+1,.044,begin+(side+(s-side)*.23)*tau/count,.637)
      fibers[state].push(strand([tip,stem,fork,insert],.113,14,6))
      for(const ds of [-.032,.032])fibers[state].push(strand([fork,leaf(s+ds,.955)],.061,6,5))
     }
    }
   }
  }
  batch(skin[0],cusp,skin[1],arterial)
  batch(fibers[0],cord,fibers[1],arterial)
 }
 return time=>{
  const {ejection,filling}=valvePhase(time)
  for(const part of moving)part.mesh.morphTargetInfluences[0]=part.arterial?ejection:filling
 }
}

// Coordinates are intrinsic to the passage, so a fold follows both its bend and its changing diameter.
function decorateGut(root,frame,rand){
 const {PI,sin,cos,pow,abs}=Math,tau=2*PI
 const c=hex=>new T.Color(hex)
 const rose=c(0xb1294b),coral=c(0xfb7467),peach=c(0xffad80),wine=c(0x8e2446)
 const wall=(f,a,d)=>f.p.clone().addScaledVector(f.a,cos(a)*f.r*d).addScaledVector(f.b,sin(a)*f.r*d)
 const side=(f,a)=>f.a.clone().multiplyScalar(-sin(a)).addScaledVector(f.b,cos(a))
 const material=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x370d18,specular:0x7b4b44,shininess:34})
 let xyz=[],rgb=[],indices=[],labels=[]
 // Keep the pick ranges on the merged geometry, so moving the view never shifts the labels.
 const label=(name,desc)=>labels.push({face:indices.length/3,name,desc})
 function mesh(mat=material){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  const item=new T.Mesh(g,mat)
  item.userData.labels=labels;labels=[]
  root.add(item)
  xyz=[];rgb=[];indices=[]
  return g
 }
 // Closed rows share their seam. Winding is consistent even when a passage curves back.
 function grid(n,m,loop,vertex){
  const columns=loop?n:n+1
  for(let j=0;j<=m;j++){
   const start=xyz.length/3
   for(let i=0;i<columns;i++){
    const [p,col]=vertex(i/n,j/m)
    xyz.push(p.x,p.y,p.z);rgb.push(col.r,col.g,col.b)
    if(j&&(loop||i<n)){
     const a=start+i,b=start+(i+1)%columns
     indices.push(a-columns,b-columns,a,b-columns,b,a)
    }
   }
  }
 }
 function longitudinal(segment,lo,hi,n,angle,width,depth,base,tip){
  let f,a,h
  grid(8,n,false,(x,t)=>{
   if(!x){
    f=frame(segment,lo+(hi-lo)*t)
    a=angle(t)
    h=depth(t)*Math.min(1,8*t,8*(1-t))
   }
   const arc=pow(sin(PI*x),.72),d=1-h*arc+.054*cos(tau*x)
   return [wall(f,a+(x-.5)*width,d),base.clone().lerp(tip,arc*(.81+.09*sin(19*t)))]
  })
 }
 function crescent(segment,u,center,span,depth,width,tip){
  grid(6,Math.ceil(span*8),false,(x,t)=>{
   const a=center+span*(t-.5),bend=sin(t*PI)
   const f=frame(segment,u+width*(x-.5+.3*bend+.09*sin(5*a)))
   const h=pow(bend,.55)*pow(sin(x*PI),.7)
   const base=segment===5?1.14:1.057
   return [wall(f,a,base-(depth+base-1.043)*h),rose.clone().lerp(tip,h)]
  })
 }
 // The crown necks follow the same curved alveolar ridge as the continuous gingiva.
 const gum=c(0xeb9491),mucosa=c(0xd75f68),crease=c(0x842336),enamel=c(0xfff6e3),dentin=c(0xeccba6)
 const smooth=T.MathUtils.smoothstep
 const oral=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x37090e,specular:0x9c6963,shininess:92})
 material.onBeforeCompile=mucosaShader
 function arch(jaw,hand,t){
  const span=.732+(jaw<0?-.027:0)
  const x=span*(1-(1-t)**3),u=.116+.469*t**1.57
  const f=frame(0,u)
  const along=f.a.clone().multiplyScalar(hand*3*span*(1-t)**2)
    .addScaledVector(f.t,1.57*.469*t**.57*80/f.r)
  const width=along.length()*.0586*f.r
  along.normalize()
  const across=v().crossVectors(f.b,along).multiplyScalar(hand)
  const p=f.p.clone().addScaledVector(f.a,hand*x*f.r).addScaledVector(f.b,jaw*(.805-.334*smooth(x,0,.74))*f.r)
  return {p,f,along,across,width}
 }
 for(const jaw of [-1,1])for(const hand of [-1,1]){
  let row
  const quadrant=(hand>0?'左':'右')+(jaw>0?'上':'下')+'颌'
  label(quadrant+'牙龈','牙龈围绕牙颈，覆盖牙槽骨表面。')
  grid(14,64,false,(x,t)=>{
   if(!x)row=arch(jaw,hand,t)
   const {p,f,across}=row
   const rise=.061*sin(PI*x)-.054*cos(2*PI*x)-.031*cos(t*8*tau)*sin(PI*x)
   return [p.clone().addScaledVector(across,(x-.5)*.532*f.r)
     .addScaledVector(f.b,jaw*(.226-rise-.178*sin(PI*x)+.19*smooth(t,.942,1))*f.r),
    crease.clone().lerp(gum,.11+.83*sin(PI*x))]
  })
  for(let j=0;j<8;j++){
   const {p,f,along,across,width}=arch(jaw,hand,(j+.5)/8)
   const incisor=j<2,canine=j===2
   label(quadrant+(incisor?'切牙':canine?'尖牙':j<5?'前磨牙':'磨牙'),'从牙弓中线向后，依次是切牙、尖牙、前磨牙和磨牙。左右按人体自身区分。')
   const depth=(incisor?.076:canine?.098:j<5?.118:.137)*f.r
   const height=(incisor?.295:canine?.286:.232)*f.r
   grid(22,13,true,(x,t)=>{
    const a=tau*x*jaw*hand
    const rounded=q=>Math.sign(q)*pow(abs(q),.74)
    const rim=smooth(t,.64,1),neck=.72+.28*smooth(t,0,.54)
    const w=neck*(1-.99*rim),d=w*(incisor?1-.51*smooth(t,.35,.84):1)
    const cusp=incisor?.028*cos(6*a):canine?.19*rim:.135*sin(2*a)**2-.075*rim
    const z=-.22+1.16*smooth(t,0,.95)+smooth(t,.5,.77)*cusp
    const q=p.clone().addScaledVector(along,width*w*rounded(cos(a)))
       .addScaledVector(across,depth*d*rounded(sin(a))).addScaledVector(f.b,-jaw*height*z)
    const color=dentin.clone().lerp(enamel,smooth(t,.1,.76)).multiplyScalar(.86+.14*neck-.09*rim)
    return [q,color]
   })
  }
 }
 mesh(oral.clone())
 oral.onBeforeCompile=mucosaShader
 // Anterior palatal rugae fade into the hard palate. Its posterior continuation
 // is the soft palate with a free lower edge between the two palatoglossal arches.
 label('腭','口腔的顶壁。靠近门牙的是硬腭，向后延续为软腭。')
 grid(80,80,false,(x,t)=>{
  const u=.093+.813*t,a=(x-.5)*3.43,f=frame(0,u)
  const ripple=.048*pow(.5+.5*cos(128*u+5*abs(a)),2)*Math.exp(-((u-.293)**2/.013+a*a*1.78))
  const raphe=.026*Math.exp(-a*a*125)*sin(PI*t)
  const veil=smooth(u,.53,.767)*(1-smooth(u,.78,.894))
  const h=(.159+.068*cos(a*2)+ripple+raphe+veil*(.172+.045*cos(5*a)))*
    smooth(t,0,.12)*(1-smooth(t,.89,1))*sin(PI*x)**.39
  const col=mucosa.clone().lerp(gum,.55+.26*cos(4*a)-.35*veil+.1*sin(29*u+a))
  return [wall(f,PI/2+a,1.021-h),col]
 })
 for(const hand of [-1,1])for(const rear of [0,1]){
  if(rear)label('腭咽弓','这道后方的黏膜皱襞从软腭延伸到咽侧壁。')
  else label('腭舌弓','这道前方的黏膜皱襞从软腭延伸到舌侧，是口腔通向口咽的标志。')
  grid(12,46,false,(x,t)=>{
   const u=.725+rear*.086-.135*t+.172*t*t+(.168-rear*.053)*(x-.5)
   const a=.012+2.18*t+.233*sin(PI*t)
   const h=sin(PI*x)**1.39*(.343+.085*cos(t*tau)-rear*.076)*smooth(t,0,.074)*(1-smooth(t,.68,1))
   return [wall(frame(0,u),PI/2+hand*a,1.021-h),mucosa.clone().lerp(gum,.75*sin(x*PI))]
  })
 }
 label('颊黏膜','贴在面颊内侧，位于上下牙弓外侧。')
 // The buccal lining rounds over the sides of both arches.
 for(const hand of [-1,1])grid(18,38,false,(x,t)=>{
  const a=(x-.5)*1.71+(hand<0?PI:0),u=.025+.837*t
  const h=sin(PI*x)**.78*sin(PI*t)**.55*(.194+.058*cos(5*a)+.019*sin(19*t+2*a))
  return [wall(frame(0,u),a,1.05-h),mucosa.clone().lerp(gum,.24+.26*sin(PI*x))]
 })
 label('悬雍垂','俗称小舌，从软腭后缘的中间垂下。吞咽时它随软腭上抬，帮助封闭鼻咽。')
 const veil=frame(0,.747)
 grid(28,21,true,(x,t)=>{
  const r=(.085+.159*Math.exp(-t*4)+.015*Math.exp(-((t-.71)**2)/.035))*Math.sqrt(1-t**7)
  const h=.83-.449*t
  const p=veil.p.clone().addScaledVector(veil.b,veil.r*h)
   .addScaledVector(veil.a,veil.r*(r*cos(tau*x)+.018*t*t))
   .addScaledVector(veil.t,veil.r*(r*sin(tau*x)+.052*t))
  return [p,mucosa.clone().lerp(gum,.6*sin(PI*t))]
 })
 mesh(oral)
 // Fine papillae are part of the tongue itself. The dorsum slopes down into the tongue root.
 label('舌背','舌的上表面有许多舌乳头。吞咽时，舌把食团向后送入口咽。')
 grid(106,94,false,(x,t)=>{
  const u=.092+.907*t,q=x*2-1,f=frame(0,u)
  const envelope=smooth(u,.095,.273)*(1-smooth(u,.8,1))*sin(PI*x)**.72
  const grain=.5+.5*sin(316*x+3*cos(154*t))*cos(430*t+2*sin(183*x))
  const groove=.055*Math.exp(-q*q*172)*(1-smooth(u,.61,.74))
  const root=.034*sin(56*x+3*sin(19*t))*sin(59*t)*smooth(u,.66,.81)
  const h=envelope*(.553-.071*q*q-groove+root+.004*grain)
  const tissue=mucosa.clone().lerp(peach,envelope*(.24+.21*grain-groove*3))
  return [wall(f,-PI/2+q*1.51,1.045-h),tissue]
 })
 const dorsum=oral.clone()
 dorsum.onBeforeCompile=mucosaShader
 dorsum.specular.setHex(0x915452)
 const texture=new Uint8Array(256*256)
 for(let i=0;i<texture.length;i++)texture[i]=255*(.5+.48*sin(i*81.63+22*cos(i*8.7)))
 const dots=new T.DataTexture(texture,256,256,grayFormat)
 dots.wrapS=dots.wrapT=T.RepeatWrapping
 dots.magFilter=T.LinearFilter;dots.minFilter=T.LinearMipmapLinearFilter
 dots.generateMipmaps=true;dots.needsUpdate=true
 dorsum.bumpMap=dots;dorsum.bumpScale=.088
 const uv=new Float32Array(xyz.length/3*2)
 for(let i=0;i<uv.length/2;i++){uv[2*i]=i%107/106*1.6;uv[2*i+1]=Math.floor(i/107)/94*1.9}
 mesh(dorsum).setAttribute('uv',new T.BufferAttribute(uv,2))

 for(let j=0;j<9;j++){
  const off=rand()*tau
  longitudinal(1,.25,1,60,t=>tau*j/9+.085*sin(13*t+off)+.07*sin(5*t),.51,
   t=>.092+.053*sin(t*13+off),rose,c(0xf59589))
 }
 mesh()

 // Branching, meandering gastric rugae vary in depth along the greater curvature.
 for(let j=0;j<14;j++){
  const off=rand()*tau
  const axis=t=>j*tau/14+.092*sin(16*t+off)+.037*cos(46*t+off)+.035*sin(32*t+1.6)
  longitudinal(2,.005,.995,106,axis,.34+rand()*.13,t=>.16+.066*sin(23*t+off)+.031*sin(51*t+off),wine,j%3?coral:peach)
  for(let k=0;k<3;k++){
   const start=.045+.255*k+rand()*.15,extent=.114+.08*rand(),sign=rand()>.5?1:-1
   longitudinal(2,.005+.99*start,.005+.99*(start+extent),18,
    t=>axis(start+t*extent)+sign*(.29*sin(t*1.9)+.031*sin(12*t)),
    .185,t=>.117+.028*sin(t*7+off),rose,coral)
  }
 }
 mesh()

 for(let i=0;i<11;i++)crescent(3,.063+i*.087,i*2.35,4.6+.91*rand(),.18+.1*rand(),.079,peach)
 // The common biliary and pancreatic opening is the interactive port on this wall.
 mesh()

 // Villi emerge from the same circular folds as the underlying wall.
 const fold=(u,a)=>1.034-.184*pow(.5+.5*cos(tau*16*u+.76*sin(3*a)+.26*sin(7*a)),2)
 grid(38,128,true,(x,t)=>{
  const u=t*.927,f=frame(4,u),d=fold(u,x*tau)
  return [wall(f,x*tau,d),rose.clone().lerp(coral,(1.034-d)*4.9)]
 })
 const rows=touch?33:51
 for(let row=0;row<rows;row++)for(let j=0;j<32;j++){
  const u=.927*(row+.1+.79*rand())/rows,a=(j+rand()*.8+row*.38197)*tau/32
  const f=frame(4,u),d=Math.min(.99,fold(u,a)),length=.109+.156*rand(),width=.047+.043*rand()
  const lean=rand()*.135-.068,tilt=rand()*.14-.05,shade=coral.clone().lerp(peach,.28+.72*rand())
  grid(5,4,true,(x,u)=>{
   const j=4*u,t=[0,.37,.73,.931,1][j]
   const r=width*f.r*[1.22,.95,.88,.69,.01][j]
   const p=wall(f,a+lean*t*t,d+.026-(length+.026)*t)
   p.addScaledVector(side(f,a),r*cos(x*tau)).addScaledVector(f.t,.83*r*sin(x*tau)+f.r*tilt*t*t)
   return [p,rose.clone().lerp(shade,.17+.83*t)]
  })
 }
 mesh()

 for(let i=0;i<3;i++)crescent(6,.16+i*.21,i%2?PI:.1,3.24,.32,.13,c(0xff9280))
 for(let i=0;i<10;i++)longitudinal(6,.77,1,16,t=>i*tau/10+.028*sin(5*t+i),.53,t=>.08+.13*t,rose,coral)
 mesh()
}

function decorateUrinary(root,frame,rand){
 const {sin,cos,PI,abs}=Math,tau=PI*2
 const lining=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:42,emissive:0x30101a,specular:0x8f6859})
 const deep=new T.Color(0x541a3b),pink=new T.Color(0xda5c7b),pearl=new T.Color(0xffc4a2)
 const shade=t=>pink.clone().lerp(t<0?deep:pearl,Math.min(abs(t),1))
 const wall=(f,a,d)=>f.p.clone().addScaledVector(f.a,f.r*d*cos(a)).addScaledVector(f.b,f.r*d*sin(a))
 const surfaces=[]
 function relief(n,m,point){
  const g=new T.PlaneGeometry(1,1,n,m),colors=[]
  let k=0
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [p,color]=point(i/n,j/m)
   g.attributes.position.setXYZ(k++,p.x,p.y,p.z)
   colors.push(color.r,color.g,color.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  surfaces.push(g)
 }
 function finish(){
  const mesh=new T.Mesh(mergeGeometries(surfaces),lining)
  root.add(mesh)
  surfaces.length=0
  return mesh
 }
 // The dark centre and a raised lip give each opening depth without piercing the passage boundary.
 function opening(i,u,a,width,height,depth,base=.946){
  relief(36,10,(x,t)=>{
   const theta=tau*x,r=.003+t
   const f=frame(i,u+height*sin(theta)*r)
   const lip=sin(PI*t)**2
   const d=base-depth*lip+.13*Math.max(0,(t-.68)/.32)
   return [wall(f,a+r*width*cos(theta),d),shade(t<.31?-1+.18*t:.93*lip-.13)]
  })
 }
 const apex=(a,u)=>{
  const f=frame(0,u)
  return wall(f,a,.61)
 }
 // A renal papilla projects into a minor calyx. Collecting ducts end at its perforated apex.
 const angle=-.91
 relief(68,24,(x,t)=>{
  const a=tau*x,r=t**1.32,f=frame(0,.565+.196*r*sin(a))
  const d=.61+.45*r*r+.012*cos(15*a)*r
  return [wall(f,angle+.87*r*cos(a),d),shade(.87-.98*r+.1*cos(15*a)*r)]
 })
 for(let j=0;j<16;j++){
  const a=j*2.39996,r=.024*Math.sqrt(j)
  const u=.565+r*.34*sin(a),q=angle+r*1.6*cos(a)
  const f=frame(0,u)
  const tip=apex(q,u)
  relief(10,3,(x,t)=>{
   const p=tip.clone().addScaledVector(f.a,-.39*t*sin(q)*cos(tau*x))
    .addScaledVector(f.b,.39*t*cos(q)*cos(tau*x)).addScaledVector(f.t,.31*t*sin(tau*x))
   p.addScaledVector(f.a,-.23*sin(PI*t)*cos(q)).addScaledVector(f.b,-.23*sin(PI*t)*sin(q))
   return [p,shade(t<.6?-.96:.64)]
  })
 }
 relief(58,8,(x,t)=>{
  const a=tau*x,r=.82+.36*t,f=frame(0,.565+.196*r*sin(a))
  const lip=sin(t*PI)
  return [wall(f,angle+.88*r*cos(a),1.062-.27*lip),shade(lip*.81-.14)]
 })
 finish()

 // Larger calyceal recesses converge into the pelvis.
 for(let j=0;j<4;j++){
  const a=.64+tau*j/4,u=.21+.122*j
  opening(1,u,a,.69,.157,.19)
  for(const side of [-1,1])relief(7,20,(x,t)=>{
   const f=frame(1,u+t*(.99-u)),fold=sin(PI*x)*sin(PI*t)**.5
   return [wall(f,a+side*(.46-.29*t)+.42*(x-.5),1.055-.19*fold),shade(.66*fold-.12)]
  })
 }
 finish()

 // The ureter narrows in a travelling wave, leaving the central flight path open.
 const rows=134,cols=60,centres=[]
 relief(cols,rows,(x,u)=>{
  const f=frame(2,u),a=x*tau
  if(!x)centres.push(f.p)
  const h=(.5+.5*cos(5*a+.43*sin(u*13)+.34*sin(2*a+u*7)))**1.52
  return [wall(f,a,.973-.194*h),shade(.88*h-.17)]
 })
 const ureter=finish().geometry.attributes.position,rest=ureter.array.slice()

 // Bladder rugae stop at the smooth trigone on the floor of the cavity.
 const floor=-PI/2
 for(let i=0;i<19;i++){
  const a=floor+(i+.5)*tau/19,off=rand()*tau
  const end=[.48,.47,.48,.52,.57][Math.min(i,18-i)]??.975
  relief(8,62,(x,t)=>{
   const u=.03+(end-.03)*t,f=frame(3,u)
   const q=a+.082*sin(u*23+off)+.031*sin(u*52+off)+.354*(x-.5)
   const h=sin(PI*x)**.77*Math.min(1,t*9,(1-t)*7)*(.15+.054*sin(u*27+off))
   return [wall(f,q,1.057-h),shade(h*4.6-.17)]
  })
 }
 relief(54,38,(x,t)=>{
  const u=.43+.557*t,f=frame(3,u),width=1.05-.86*t
  const blend=Math.min(1,t*13,(1-t)*13,x*11,(1-x)*11)
  return [wall(f,floor+(2*x-1)*width,1.059-.165*blend),shade(.74*blend-.12)]
 })
 relief(32,8,(x,t)=>{
  const f=frame(3,.484+.018*sin(PI*x)+.054*t),h=sin(t*PI)*sin(x*PI)**.35
  return [wall(f,floor+1.42*(x-.5),.926-.104*h),shade(.62+.28*h)]
 })
 for(const side of [-1,1])opening(3,.523,floor+side*.69,.21,.045,.083,.884)
 finish()

 for(let j=0;j<9;j++){
  const off=rand()*tau
  relief(7,35,(x,t)=>{
   const f=frame(4,t),a=tau*j/9+.51*(x-.5)+.05*sin(8*t+off)
   const fold=sin(PI*x)**.75*(.117+.039*sin(14*t+off))
   return [wall(f,a,1.053-fold),shade(5.4*fold-.12)]
  })
 }
 finish()

 return time=>{
  for(let j=0;j<=rows;j++){
   const wave=Math.max(0,cos(tau*(j/rows*1.9-time*.31)))**8*.161
   const p=centres[j]
   for(let i=0;i<=cols;i++){
    const k=3*(j*(cols+1)+i)
    ureter.setXYZ(k/3,rest[k]+wave*(p.x-rest[k]),rest[k+1]+wave*(p.y-rest[k+1]),rest[k+2]+wave*(p.z-rest[k+2]))
   }
  }
  ureter.needsUpdate=true
 }
}

// Coordinates use the same segment fractions as anatomyStops. The central channel stays open.
function decorateAir(root,frame,rand){
 const {sin,cos,PI,abs,pow}=Math,tau=2*PI,clamp01=x=>Math.max(0,Math.min(1,x))
 const shade=n=>new T.Color(n),rose=shade(0xb95155),red=shade(0x782334),peach=shade(0xe88578),cream=shade(0xffd8b7)
 const tissue=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x280810,specular:0x855f57,shininess:40})
 tissue.onBeforeCompile=mucosaShader
 const at=(f,a,h)=>f.p.clone().addScaledVector(f.a,cos(a)*h*f.r).addScaledVector(f.b,sin(a)*h*f.r)
 const point=(i,u,a,h)=>at(frame(i,u),a,h)
 const parts=[]
 function patch(nx,ny,fn){
  const g=new T.PlaneGeometry(1,1,nx,ny),pos=g.attributes.position,colors=new Float32Array(pos.count*3)
  for(let k=0;k<pos.count;k++){
   const [p,c]=fn(k%(nx+1)/nx,Math.floor(k/(nx+1))/ny)
   pos.setXYZ(k,p.x,p.y,p.z);c.toArray(colors,k*3)
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3));g.computeVertexNormals();parts.push(g)
 }
 function flush(parent=root){
  const g=mergeGeometries(parts)
  parts.length=0;parent.add(new T.Mesh(g,tissue))
 }
 const arch=t=>pow(Math.max(0,sin(PI*t)),.62)
 // A broad attachment and rolled free lower margin make each concha one fleshy shelf.
 for(const s of [-1,1]){
  const side=s>0?0:PI
  for(let j=0;j<3;j++)patch(22,36,(x,t)=>{
   const u=.18+j*.114+t*(.76-j*.121),bulge=arch(t)*arch(x)*(1+s*.061*sin(t*4+j))
   const a=side+s*(-.49+j*.58+.23-.49*x+.045*sin(7*t+j)-.083*bulge)
   const h=1.074-bulge*(.524-.052*j+.022*sin(11*t+x*6))
   const tint=red.clone().lerp(peach,bulge*(.87+.12*cos(t*12+x*4)))
   return [point(0,u,a,h),tint]
  })
 }
 flush()
 for(const s of [-1,1]){
  const side=s>0?0:PI
  // Pharyngeal opening of each auditory tube, above the soft palate.
  patch(30,12,(x,t)=>{
   const a=x*tau,lift=Math.exp(-40*(t-.55)**2)
   return [point(1,.16+.127*sin(a)*t,side+s*(.13+.39*cos(a)*t),.92-.135*lift+.174*t*t),
    shade(0x381626).lerp(peach,.48*t+.56*lift)]
  })
  // Tonsillar fossa between two rounded palatal arches in the oropharynx.
  patch(32,26,(x,t)=>{
   const u=.303+.314*t,a=side+s*(.57-.97*x+.07*sin(t*PI))
   const hill=arch(t)*arch(x),rim=pow(abs(sin(x*tau)),6),crypt=pow(.5+.5*sin(31*x+4*t)*cos(26*t),4)
   const h=1.072-hill*(.325+.105*rim-.08*crypt)
   return [point(1,u,a,h),rose.clone().lerp(peach,.39*hill+.41*rim).lerp(red,.72*crypt)]
  })
  patch(12,21,(x,t)=>[point(1,.608+.398*t,side+s*(.32*x-.42+.13*sin(PI*t)),1.07-.21*arch(x)*arch(t)),rose.clone().lerp(peach,.64*arch(x))])
  // Vestibular and vocal folds. Pale free margins converge towards the anterior commissure.
  for(const lower of [false,true])patch(36,16,(x,t)=>{
   const a=side+s*(x-.5)*2.67,u=(lower?.583:.354)+.178*t+.035*sin(x*PI)
   const ridge=arch(t)*arch(x),depth=(lower?.533:.347)*(.92-.16*(x-.5))
   return [point(2,u,a,1.063-ridge*depth),rose.clone().lerp(lower?cream:peach,ridge*(lower?1:.85))]
  })
 }
 patch(32,23,(x,t)=>{
  const w=2*x-1,spread=.252+.64*sin(PI*(.21+.79*t))
  const depth=1.061-(.45+.052*cos(PI*w))*arch(t)*pow(1-w*w,.27)
  return [point(2,.006+.36*t+.032*w*w,-PI/2+w*spread,depth),rose.clone().lerp(peach,.8*arch(t)+.12*cos(10*w))]
 })
 flush()
 // Posterior muscular membrane between the ends of the C-shaped tracheal cartilages.
 patch(42,110,(x,t)=>{
  const a=PI/2+1.34*(x-.5),h=arch(x)*clamp01(16*Math.min(t,1-t))
  const ripple=.5+.5*cos(42*x+.55*sin(t*19)+.32*sin(x*7+t*9))
  return [point(3,t,a,1.051-h*(.179+.022*ripple+.009*cos(17*t))),rose.clone().lerp(peach,.28+.29*ripple)]
 })
 // A side ostium recedes behind a continuous, asymmetric mucosal lip.
 function ostium(i,u,angle,span,width){
  patch(40,16,(x,t)=>{
   const a=x*tau,arc=sin(a),r=t*(1+.058*sin(3*a+.6))
   const lip=Math.exp(-42*(t-.68)**2),fall=clamp01((t-.72)*3.57)
   const h=.938-(i===3?.39:.277)*lip*(.84+.16*arc)+.17*fall
   const tint=shade(0x190911).lerp(red,.63*t).lerp(peach,.93*lip).lerp(rose,fall)
   return [point(i,u+width*r*arc,angle+span*cos(a)*r,h),tint]
  })
 }
 ostium(3,.926,lung===1?PI:0,1.05,.068)
 flush()
 // Lobar, segmental and smaller branches. Fine longitudinal folds replace cartilage distally.
 for(const [u,a,span] of [[.285,.22,.86],[.469,3.55,.69],[.63,1.71,.69],[.819,4.92,.54]])ostium(4,u,a,span,.093)
 for(const [u,a] of [[.154,-.32],[.33,2.73],[.53,1.27]])ostium(5,u,a,.48,.073)
 for(let j=0;j<14;j++)patch(7,39,(x,t)=>{
  const a=tau*(j+x*.9)/14+.045*sin(5*t+j)
  const h=arch(x)*arch(t)
  return [point(5,.76*t,a,1.045-.116*h),rose.clone().lerp(peach,h*.72)]
 })
 for(let j=0;j<7;j++)ostium(5,.71+.037*j,j*2.43,.31,.051)
 flush()

 // Thin, irregular shared septa enclose hollow alveolar recesses. Their capillary beds
 // follow the contours of the walls rather than crossing the air space.
 const vessels=[],streams=[],cols=11
 for(let row=0;row<9;row++)for(let j=0;j<cols;j++){
  const ax=j+.5*row,ay=row,brim=.71+.046*rand()
  const paint=shade(0x682733).lerp(rose,.39*rand()),phase=rand()*tau
  function pocket(x,t,offset=0){
   const a=x*tau
   const theta=(a+PI/6)%(PI/3)-PI/6
   const radius=.484+.045*sin(3*a+phase)
   const width=t*(radius+(.5/cos(theta)-radius)*t**5),q=ax+width*cos(a),r=ay+width*sin(a)*1.1547
   const angle=q*tau/cols+.046*sin(2.61*r+q*tau/cols)+.015*cos(3*q*tau/cols+r)
   const u=clamp01(.06+.109*r+.01*sin(PI*r/8)*sin(3*q*tau/cols+r*.85))
   const edge=.5-.5*cos(PI*t*t)
   const h=.91-(.17+.018*cos(3*angle+23*u))*edge+(brim-.72+.025*sin(3*a+phase))*t*(1-t)+offset
   return point(6,u,angle,h)
  }
  patch(24,8,(x,t)=>[pocket(x,t),paint.clone().lerp(peach,pow(t,1.65)).multiplyScalar(.85+.13*sin(phase+x*tau)*t)])
  for(const sign of [-1,1]){
   const path=new T.CatmullRomCurve3(Array.from({length:11},(_,k)=>pocket(.25+sign*k/20,.64+.122*sin(phase+k*1.14),-.007)))
   vessels.push(new T.TubeGeometry(path,16,.077,4))
   if((row+j)%4===0)streams.push(path)
  }
 }
 const sac=new T.Group(),anchor=frame(6,.48).p
 root.add(sac);flush(sac)
 sac.add(new T.Mesh(mergeGeometries(vessels),new T.MeshPhongMaterial({color:0x982541,emissive:0x2c0411,specular:0x6c2536})))
 const sparks=new T.InstancedMesh(new T.SphereGeometry(1,7,5),new T.MeshPhongMaterial({color:0xf86d56,emissive:0x9f2330}),streams.length)
 sac.add(sparks)
 // Vibrissae stay in the nasal vestibule. Airway cilia beat towards the pharynx.
 const moving=[],hairs=[],lashes=[]
 for(let i=0;i<404;i++){
  const nose=i<66,section=nose?0:i<254?3:i<355?4:5
  const f=frame(section,nose?.071+rand()*.092:rand()*(section===5?.62:1)),a=rand()*tau
  const len=nose?.085+rand()*.175:.062+rand()*.052,bend=rand()-.5
  const base=nose?1.045:section===3?.97:.988
  const line=Array.from({length:5},(_,k)=>{
   const t=k/4
   return at(f,a+bend*len*t*t,base-len*t).addScaledVector(f.t,f.r*len*t*t*(nose?.54:-.48))
  })
  const geo=new T.TubeGeometry(new T.CatmullRomCurve3(line),4,nose?.088:.034,4)
  const pos=geo.attributes.position
  for(let k=1;k<=4;k++)for(let l=0;l<=4;l++){
   const j=k*5+l,p=v().fromBufferAttribute(pos,j).lerp(line[k],k*.228)
   pos.setXYZ(j,p.x,p.y,p.z)
  }
  if(!nose)moving.push({t:f.t,phase:f.p.y*.59+f.p.z*.48+a})
  ;(nose?hairs:lashes).push(geo)
 }
 root.add(new T.Mesh(mergeGeometries(hairs),new T.MeshPhongMaterial({color:0x56271f})))
 const cilia=mergeGeometries(lashes),tips=cilia.attributes.position,base=tips.array.slice()
 tips.setUsage(T.DynamicDrawUsage)
 root.add(new T.Mesh(cilia,new T.MeshPhongMaterial({color:0xe59d83})))
 const matrix=new T.Matrix4(),dot=v()
 function update(time){
  const breath=.012*sin(time*1.46)
  sac.scale.setScalar(1+breath);sac.position.copy(anchor).multiplyScalar(-breath)
  for(let j=0;j<streams.length;j++){
   streams[j].getPoint((j*.3347+time*.33)%1,dot)
   sparks.setMatrixAt(j,matrix.makeScale(.146,.146,.146).setPosition(dot))
  }
  sparks.instanceMatrix.needsUpdate=true
  for(let j=0;j<moving.length;j++){
   const {t,phase}=moving[j],swing=.27*sin(time*6.8+phase)
   for(let l=5;l<25;l++){
    const i=25*j+l,k=3*i,d=swing*(Math.floor(l/5)/4)**2
    tips.setXYZ(i,base[k]+d*t.x,base[k+1]+d*t.y,base[k+2]+d*t.z)
   }
  }
  tips.needsUpdate=true
 }
 update(0)
 return update
}

// Sample the same tissue noise as the host wall, in stationary world coordinates.
function mucosaShader(shader){
  shader.uniforms.airSkin=wall.uniforms.tissue
  shader.vertexShader='varying vec3 skinPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n skinPos=position;')
  shader.fragmentShader='varying vec3 skinPos;uniform sampler2D airSkin;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 uvSkin=(skinPos.xy+skinPos.z*vec2(.62,-.41))*.061;
   float grain=texture2D(airSkin,uvSkin*6.8).r;
   float fine=texture2D(airSkin,uvSkin+grain*.032).r;
   diffuseColor.rgb*=.48+.68*fine+.37*grain;
   diffuseColor.gb*=.79+.21*smoothstep(.0,.047,abs(fine-.49));
  `)
 }

// Cross sections are a continuous centreline with magnification for the small vessels.
const passages=[
 {title:'血液循环',section:['下腔静脉','右心房','三尖瓣','右心室','肺动脉瓣','肺动脉','肺毛细血管','肺静脉','左心房','二尖瓣','左心室','主动脉瓣','主动脉','体循环动脉','组织毛细血管','体循环静脉'],
  sizes:[145,90,32,120,32,162,115,136,90,32,120,32,145,168,120,145],radii:[16,26,13,29,13,17,8,15,25,13,32,13,19,15,8,15],
  tips:['来自下半身的静脉血流向右心房。','上、下腔静脉将低氧血送进右心房。','血液通过三尖瓣进入右心室。','右心室收缩，血液流向肺动脉瓣。','肺动脉瓣打开时，血液从右心室流向肺动脉。','肺动脉把低氧血送到肺部。','氧气进入血液，二氧化碳进入肺泡。','肺静脉把富氧血带回左心房。','肺静脉的血液汇入左心房。','血液通过二尖瓣从左心房进入左心室。','左心室收缩，把富氧血泵入主动脉。','血液通过打开的主动脉瓣流入主动脉。','血液沿主动脉和各级分支输送到全身。','这次沿通往下半身的动脉前进。','氧进入组织，二氧化碳进入血液。','血液在静脉中汇集，向下腔静脉流去。'],
  link:[0,0,0,0,0,17,1,17,0,0,0,0,0,3,3,0]},
 {title:'消化道',section:['口腔','食管','胃腔','十二指肠','小肠','结肠','直肠'],sizes:[80,130,148,135,442,675,100],radii:[22,12,34,14,16,21,15],
  tips:['舌头把咀嚼后的食团送向咽部。','食管通过蠕动将食团送入胃。','食物和胃液在这里混合，沿胃皱襞前往幽门。','胰液和胆汁在这里参与消化。','绒毛增大吸收面积。小肠末端连接盲肠。','结肠吸收水和电解质，内容物逐渐成形。','直肠暂存粪便，排便时经肛管排出。'],link:[13,14,14,16,6,15,15]},
 {title:'呼吸道',section:['鼻腔','咽','喉','气管','支气管','细支气管','肺泡囊'],sizes:[90,55,55,160,100,105,100],radii:[18,16,15,16,14,11,25],
  tips:['空气经过鼻腔时被加温、湿润和过滤。','空气经咽流向喉。','声带之间的空间叫声门裂，呼吸时气流从这里通过。','软骨环支撑气管。纤毛把黏液推向咽部。','沿一侧支气管飞入肺叶。','细支气管继续分支，向肺泡输送气体。','肺泡与毛细血管交换氧和二氧化碳。'],link:[13,13,17,17,17,17,1]},
 {title:'泌尿道',section:['肾盏','肾盂','输尿管','膀胱','尿道'],sizes:[65,75,195,155,95],radii:[14,22,11,39,13],
  tips:['尿液从肾乳头流入肾盏。','肾盏汇集到肾盂。','输尿管壁的蠕动推动尿液进入膀胱。','膀胱储存尿液，排尿时膀胱壁收缩。','排尿时尿液从膀胱经尿道排出体外。'],link:[5,19,19,19,19]}
]
let voyage=null
function createPassage(kind){
 const spec=passages[kind],seg=spec.sizes,rs=spec.radii
 const dist=[0]
 for(const len of seg)dist.push(dist.at(-1)+len)
 const path=lumenPath(kind,dist)
 const length=dist.at(-1),loop=kind===0,R=length/((loop?2:1.72)*Math.PI)
 const oral=kind===1,bloodRoute=loop||spec.exchange!==undefined
 const inside=new T.Scene()
 inside.background=new T.Color(bloodRoute?0x260516:oral?0x360910:kind===2?0x2b0813:kind>=8?0x311816:0x341524)
 inside.fog=new T.FogExp2(inside.background,.017)
 function at(s,out){
  if(s<0&&oral){
   const head=frame(0,0,out)
   head.p.addScaledVector(head.t,s);head.s=s
   return head
  }
  s=loop?(s%length+length)%length:clamp(s,0,length)
  let i=0
  while(i+1<seg.length&&s>=dist[i+1])i++
  return frame(i,(s-dist[i])/seg[i],out)
 }
 // The analytic tangent lets the moving particles share one scratch frame.
 function frame(i,u,out={p:v(),a:v(),b:v(),t:v()}){
  const s=dist[i]+u*seg[i]
  path(s,out)
  const prev=rs[i-1]??(loop?rs.at(-1):rs[i]),next=rs[i+1]??(loop?rs[0]:rs[i])
  const start=Math.min(rs[i],prev),end=Math.min(rs[i],next)
  let r=rs[i]+(start-rs[i])*(1-T.MathUtils.smoothstep(u,0,.38))+(end-rs[i])*T.MathUtils.smoothstep(u,.62,1)
  if(!loop)r*=.22+.78*T.MathUtils.smoothstep(Math.min(oral?20:s,length-s),0,18)
  r*=1+.032*Math.sin(58*s/R)+.02*Math.sin(33*s/R)
  out.r=r;out.i=i;out.s=s
  return out
 }
 function wallPos(f,ang,k=1,out=v()){
  return out.copy(f.p).addScaledVector(f.a,Math.cos(ang)*f.r*k).addScaledVector(f.b,Math.sin(ang)*f.r*k)
 }
 const portrait=oral?new T.Scene():null
 if(oral)addOutside(portrait,at(0))
 const sides=touch?44:72
 const base=new T.Color(bloodRoute?0xe34a5a:oral?0xec827d:kind===2?0xeb9797:kind>=8?0xd5976c:0xdc8b92)
 const rings=Math.ceil(length/(touch?1.2:.78)),points=(rings+1)*(sides+1)
 const vertices=new Float32Array(3*points),uv=new Float32Array(2*points)
 const indices=new Uint32Array(rings*sides*6)
 const repeat=Math.round(length/43)
 for(let j=0;j<=rings;j++){
  const f=at(length*j/rings),s=f.s
  for(let k=0;k<=sides;k++){
   const ang=k/sides*Math.PI*2
   const ripple=.017*Math.cos(7*ang+s*.24)+.019*Math.sin(3*ang+s*.32)+.008*Math.sin(13*ang+s*.5)
   const ridge=oral&&f.i===5?.072*Math.cos(s*.31+.92*Math.cos(3*ang+.015*s)):0
   const n=j*(sides+1)+k
   const edge=oral?1-T.MathUtils.smoothstep(s,0,12):0
   // The posterior wall of the trachea is membranous. Cartilage lies beneath the lining.
   const ring=kind===2&&f.i===3?.051*(.5+.5*Math.cos(2*Math.PI*(17*(s-dist[3])/seg[3]-.54)+.13*Math.sin(ang*3)))*T.MathUtils.smoothstep(-Math.sin(ang),-.9,-.4):0
   const pt=wallPos(f,ang,1+(ripple+ridge)*(1-edge)-ring)
   if(edge)pt.addScaledVector(f.b,-6*edge*Math.sin(ang))
   pt.toArray(vertices,3*n)
   uv[2*n]=j/rings*repeat;uv[2*n+1]=k/sides*3
   if(j&&k){
    const m=n-sides-1,q=((j-1)*sides+k-1)*6
    indices[q]=indices[q+3]=m-1;indices[q+1]=n-1
    indices[q+2]=indices[q+4]=n;indices[q+5]=m
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.userData.sides=sides
 geo.setAttribute('position',new T.BufferAttribute(vertices,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(indices,1));geo.computeVertexNormals()
 const lining=new T.ShaderMaterial({
  extensions:{derivatives:true},
  side:T.DoubleSide,
  uniforms:{tissue:wall.uniforms.tissue,clock:{value:0},haze:{value:inside.background},base:{value:base}},
  vertexShader:`varying vec2 coord;varying vec3 n,p;
  void main(){coord=uv;p=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec2 coord;varying vec3 n,p;
  uniform sampler2D tissue;uniform float clock;uniform vec3 haze,base;
  void main(){
   vec3 d=cameraPosition-p;float z=length(d);vec3 eye=d/max(z,.001);
   vec3 normal=normalize(n);normal*=sign(dot(eye,normal));
   float f=texture2D(tissue,coord).r;
   vec2 q=coord+vec2(f*.17,f*.06);
   float fine=texture2D(tissue,q*vec2(2.8,7.)).r;
   float ridge=texture2D(tissue,q*vec2(.56,2.2)).r;
   float tiny=texture2D(tissue,q*14.).r;
   float lines=smoothstep(0.,.043,abs(ridge-.515));
   // A wet surface catches the light at grazing angles along each fold.
   float height=.26*f+.12*fine+.024*tiny;
   vec3 dx=dFdx(p),dy=dFdy(p),a=cross(dy,normal),b=cross(normal,dx);
   float det=dot(dx,a);
   vec3 wet=normalize(max(abs(det),.0000001)*normal-sign(det)*(a*dFdx(height)+b*dFdy(height)));
   float lambert=max(0.,dot(wet,eye));
   float shine=max(0.,dot(wet,normalize(eye+vec3(.22,.24,.12))));
   float pulse=.99+.026*sin(6.8*clock-2.*coord.x);
   float light=(.32+.76*lambert+.13*dot(normal,vec3(.65,-.7,.4)))*pulse;
   vec3 col=base*(light*(.54+.47*ridge+.24*f)*(.83+.17*lines)*(.77+.29*fine+.15*tiny));
   col+=vec3(1.,.66,.51)*(.17*pow(shine,13.)+1.35*pow(shine,125.));
   col+=vec3(.85,.19,.19)*.06*max(0.,1.-z/38.);
   gl_FragColor=vec4(mix(haze,col,exp(-z*z*.00052)),1.);
   #include <colorspace_fragment>
  }`
 })
 // Shared vertices and normals keep seams invisible. Cull bends independently.
 const stride=64
 for(let j=0;j<rings;j+=stride){
  const end=Math.min(rings,j+stride)
  const part=new T.BufferGeometry()
  part.attributes=geo.attributes;part.setIndex(geo.index)
  part.setDrawRange(j*sides*6,(end-j)*sides*6)
  const xyz=vertices.subarray(j*(sides+1)*3,(end+1)*(sides+1)*3)
  part.boundingSphere=new T.Box3().setFromArray(xyz).getBoundingSphere(new T.Sphere())
  inside.add(new T.Mesh(part,lining))
 }
 if(!loop)for(const s of oral?[length]:[0,length]){
  const f=at(s),end=new T.Mesh(new T.SphereGeometry(f.r*1.9,24,16),new T.MeshPhongMaterial({color:0x952b40}))
  end.position.copy(f.p);inside.add(end)
 }
 const lamp=new T.PointLight(0xffded5,105,59,1.7)
 const key=new T.DirectionalLight(0xffdddd,2.06);key.position.set(5,7,4)
 inside.add(key,lamp,new T.HemisphereLight(0xffe5e4,0xb58db9,1.23))
 const air=motes.clone();inside.add(air)
 const decorate=[decorateHeart,decorateGut,decorateAir,decorateUrinary][kind]??(bloodRoute?decorateBranches:decorateDucts)
 const animate=decorate(inside,frame,rand,kind,lining,geo)
 const anatomyMeshes=inside.children.filter(m=>m.userData.labels?.length)
 const flora=oral?addFlora(inside,frame,rand):null
 let magnify=false
 const localPorts=ports.filter(p=>p.spot[0]===kind).map(p=>{
  const f=frame(p.spot[1],p.spot[2])
  // Project anatomical directions onto the cross-section, even after a bend.
  let normal
  if(oral&&f.i===3)normal=bodyVector(1,0,-.65)
  if((oral||kind===2)&&f.i===1)normal=bodyVector(0,0,oral?1:-1)
  if(loop&&p.target[0]===4)normal=bodyVector(1,0,0)
  if(loop&&p.target[0]===5)normal=f.i===0?bodyVector(-1,0,0):bodyVector(0,0,1)
  const angle=normal?Math.atan2(normal.dot(f.b),normal.dot(f.a)):p.angle
  return {p,f,...makePort(inside,f,angle,p.type,bloodRoute)}
 })
 // Organic ridges and branching capillaries hug the curved wall.
 const streaks=Array.from({length:Math.ceil(length/60)},()=>[])
 for(let j=0;loop&&j<Math.floor(length/6);j++){
  const s=rand()*length,ang=rand()*6.28
  const size=10+rand()*25,skew=rand()-.5
  const sample=u=>wallPos(at(s+u*size),ang+u*skew+.05*Math.sin(u*7),.969)
  for(const branch of [false,true]){
   const path=[]
   for(let i=0;i<9;i++){
    const u=i/8
    path.push(branch?wallPos(at(s+size*(.4+.52*u)),ang+(.4+.52*u)*skew+.05*Math.sin((.4+.52*u)*7)+.42*u,.969):sample(u))
   }
   streaks[Math.floor(s/60)].push(new T.TubeGeometry(new T.CatmullRomCurve3(path),13,branch?.042:.11,5))
  }
 }
 const vessel=new T.MeshPhongMaterial({color:kind===2?0x9b417c:0xc12b46,emissive:0x410819,shininess:32,specular:0xec8b75})
 for(const batch of streaks)if(batch.length)inside.add(new T.Mesh(mergeGeometries(batch),vessel))
 const count=bloodRoute?124:52
 const props=new T.InstancedMesh(bloodRoute?blood.geometry:new T.SphereGeometry(1,12,8),
  bloodRoute?blood.material:new T.MeshPhongMaterial({color:[0,0xffd374,0x99efff,0xffdf67][kind]??(kind===10?0xabfffb:kind===7?0xffe776:0xbfff61),transparent:true,opacity:.62,shininess:95}),count)
 props.frustumCulled=false;inside.add(props)
 const particles=[props],ray=new T.Raycaster(),frustum=new T.Frustum(),ball=new T.Sphere()
 const dark=new T.Color(0xe4b0c6),bright=new T.Color(0xffffff),shade=new T.Color()
 if(bloodRoute){
  const white=new T.SphereGeometry(1,50,32)
  const pos=white.attributes.position
  for(let i=0;i<pos.count;i++){
   const p=v().fromBufferAttribute(pos,i)
   p.multiplyScalar(1+.045*Math.cos(16*p.x+9*p.y)*Math.sin(21*p.z-8*p.x)+.03*Math.sin(32*p.y+12*p.z))
   pos.setXYZ(i,p.x,p.y,p.z)
  }
  white.computeVertexNormals()
  // ponytail: magnified sample counts favour visibility. Use measured cell densities for a quantitative simulation.
  for(const [geo,color,n] of [[white,0xd8d3ff,4],[new T.IcosahedronGeometry(1,1).scale(1,.46,.8),0xf8bf6a,18]]){
   const mesh=new T.InstancedMesh(geo,new T.MeshPhongMaterial({color,specular:0xceafae,shininess:22}),n)
   mesh.frustumCulled=false;particles.push(mesh);inside.add(mesh)
  }
  ray.far=45
 }
 function inspect(x,y){
  if(comparison)return
  if(s<0){
   const f=at(0)
   const hit=p=>{
    p.project(camera)
    return Math.hypot((1+p.x)*innerWidth*.5-x,(1-p.y)*innerHeight*.5-y)
   }
   for(const [i,[a,b,z]] of nostrils.entries()){
    if(hit(f.p.clone().addScaledVector(f.a,a).addScaledVector(f.b,b).addScaledVector(f.t,-z))<19){
     noseSide=i?1:-1;approach(true);return
    }
   }
   if(hit(f.p)<Math.max(26,innerHeight*.053))enterMouth(false)
   return
  }
  ray.setFromCamera(new T.Vector2(2*x/innerWidth-1,1-2*y/innerHeight),camera)
  for(const m of localPorts){
   if(m.center.distanceTo(player)<52&&ray.ray.distanceToPoint(m.center)<m.radius){takePort(m.p);return}
  }
  const micro=magnify&&flora?.pick(ray)
  if(micro){
   show(micro[0],'常驻菌群 · '+spec.section[current],'<p>'+micro[1]+'</p><br><small>颜色、大小、数量为示意。许多结肠细菌能帮助分解未完全消化的食物成分。</small>',[['继续观察'],['切换菌群位置',showFlora]])
   return
  }
  if(oral&&current===0&&!magnify){
   const hit=ray.intersectObjects(anatomyMeshes,false)[0]
   const part=hit?.object.userData.labels.filter(p=>p.face<=hit.faceIndex).pop()
   if(part)show(part.name,'口腔 · 结构定位','<p>'+part.desc+'</p>',[['继续探索']])
  }
  if(!bloodRoute)return
  const hit=ray.intersectObjects(particles,false)[0]
  if(!hit)return
  const [name,desc]=[
   ['红细胞','看看它中央的凹陷。红细胞呈双凹圆盘形，内部的血红蛋白能结合氧，在肺部携氧，再把氧输送到组织。'],
   ['白细胞','浅色、表面起伏的是白细胞示意模型。白细胞有很多种，有些能吞噬异物，有些参与产生抗体。'],
   ['血小板','这些小片状结构来自骨髓里的巨核细胞。血管受损时，血小板会黏附、聚集，参与止血。']
  ][particles.indexOf(hit.object)]
  show(name,'血液成分 · '+spec.section[current],'<p>'+desc+'</p><br><small>它们都悬浮在血浆里。为了便于观察，大小、数量、颜色和间距经过调整。</small>',[['继续探索'],['看血流方向',()=>openMap('flow')]])
 }
 const space=loop?length/Math.round(length/164):164
 const objects=particles.flatMap((mesh,k)=>Array.from({length:mesh.count},(_,i)=>({
  mesh,i,angle:rand()*6.28,rad:.225+rand()*.56,
  size:!bloodRoute?.08+rand()*.28:k===1?1.68:k===2?.48+rand()*.18:.67+rand()*1.26,
  speed:(bloodRoute?12:10)+rand()*4,offset:(i+.31*k)/mesh.count
 })))
 // Face each chevron toward the viewer, using the local flow projected into that plane.
 const chevron=new T.Shape()
 chevron.moveTo(0,.54);chevron.lineTo(-.65,-.21);chevron.lineTo(-.47,-.43);chevron.lineTo(0,.02);chevron.lineTo(.47,-.43);chevron.lineTo(.65,-.21)
 const arrows=new T.InstancedMesh(new T.ShapeGeometry(chevron),new T.MeshBasicMaterial({color:0x87fff5,side:T.DoubleSide}),32)
 arrows.frustumCulled=false;inside.add(arrows)
 const eye=v(),forward=v(),offset=v(),right=v(),basis=new T.Matrix4()
 const spacing=length/Math.round(length/13),valves=[2,4,9,11],scratch=at(0),ahead=at(0)
 const cruise=bloodRoute?9:8
 let s=0,auto=true,dir=1,travel=0,current=0,previous='',mapTick=0
 const lesions=new Map()
 const min=oral?-faceDistance:kind===2?6:10
 let nasal=false,guide
 function noseAt(f){
  const [x,y]=nostrils[noseSide<0?0:1]
  return f.p.addScaledVector(f.a,x).addScaledVector(f.b,y)
 }
 function follow(){
  guide??=redCellJourney(inside,at,dist)
  journey=guide
  guide.start()
 }
 function enter(i,sign=1,u){
  journey?.stop()
  canvas.style.opacity=''
  endCompare();release();region=spec.link[i];current=i;flight=null;dir=sign
  const gap=loop&&seg[i]===32?.5:Math.min(seg[i]*.24,25)
  s=dist[i]+(u==null?gap:u*seg[i])
  nasal=magnify=false
  if(oral&&u===-1)s=min
  if(u==null&&sign===1){
   if(oral&&i===1)s=dist[1]+seg[1]*.28
   if(oral&&i===5)s=dist[5]+seg[5]*.145
   if(kind===2&&i===6)s=dist[6]+seg[6]*.32
   if(kind===2&&i===0)s=dist[0]+seg[0]*.21
  }
  if(!loop)s=clamp(s,min,length-10)
  auto=!reduced&&s>=0
  const f=at(s)
  player.copy(f.p)
  camera.lookAt(at(s+dir*17).p)
  previous='';mapTick=0
 }
 function approach(nose=false){
  if(s<0&&(touch||reduced)){
   if(nose)startBreath(noseSide)
   else enter(0,1,.125)
   return
  }
  release();auto=true;dir=1;nasal=nose
 }
 function finishOutlet(){
  auto=false;release()
  show('到达体外',oral?'消化道 · 肛门':'泌尿道 · 尿道外口',
   '<p>'+(oral?'排便时，粪便通过肛管和肛门排出体外。':'排尿时，尿液通过尿道外口排出体外。')+'</p>',
   [['留在这里'],['查看路线',showPath],['回到入口',outside]])
 }
 function toggle(){
  if(comparison)return
  release()
  if(s<0&&!auto)approach()
  else if(!loop&&s>=length-10&&kind!==2&&!spec.into){enter(0);auto=true}
  else auto=!auto
 }
 function join(route){
  const [k,i,u]=route
  beginTrip(k,i,1,u)
  if(!auto)voyage.stop()
 }
 function focus(p){
  const m=localPorts.find(n=>n.p===p)
  // A unit of route progress covers more space in long, stretched segments.
  s=m.f.s
  const reach=Math.max(16,m.f.r*1.65)
  while(s>min+1&&at(s,scratch).p.distanceTo(m.f.p)<reach)s--
  player.copy(at(s).p)
  camera.lookAt(m.center)
  auto=false
 }
 function compare(c,hunt=false){
  const f=frame(current,.54)
  if(!lesions.has(current))lesions.set(current,addLesion(inside,frame,kind,current,rand))
  const target=f.p.clone()
  const alveoli=kind===2&&current===6
  if(alveoli){
   player.copy(f.p).addScaledVector(f.t,-.65*f.r).addScaledVector(f.a,-.32*f.r)
   target.addScaledVector(f.a,.72*f.r).addScaledVector(f.b,-.15*f.r)
  }else if(oral){
   player.copy(f.p).addScaledVector(f.t,-.46*f.r).addScaledVector(f.b,.22*f.r)
   target.addScaledVector(f.b,-.68*f.r).addScaledVector(f.t,-.13*f.r)
  }else{
   s=f.s-f.r*(kind===6?2.6:kind===2?2.15:1.85)/f.speed
   player.copy(at(s).p)
   if(kind===6)target.addScaledVector(f.a,-.13*f.r)
   if(kind===3||kind===8)target.addScaledVector(f.a,.36*f.r)
  }
  release();auto=false
  startCompare(c,lesions.get(current),f,target,alveoli,hunt)
 }
 function obstruction(f,point){
  if(!comparison?.narrow)return 1
  const {f:lesion,narrow,shift,reach}=comparison
  const w=1-T.MathUtils.smoothstep(Math.abs(f.s-lesion.s)/lesion.r,reach,reach+.68)
  point.lerp(f.p,narrow*w).addScaledVector(f.a,-shift*w*f.r)
  return 1-narrow*w
 }
 function tick(dt,time){
  const wasOutside=s<0
  if(keys.size||stick.lengthSq()>.001||Math.abs(zoom)>.1)auto=false
  if(journey){
   const ride=journey.move(dt)
   if(!ride)return
   s=ride.s;time=ride.time
   // Keep background cells and flow arrows travelling ahead of the guided camera.
   travel+=ride.step/11
  }else if(comparison){
   const c=comparison,smooth=T.MathUtils.smoothstep
   if(c.playing&&!c.normal){
    const next=Math.min(1,c.amount+dt/24)
    seekCase(next,next<1)
   }else{
    if(c.drawn===(c.normal?0:c.amount))return
    dt=0
   }
   const amount=c.drawn=c.normal?0:c.amount
   time=c.clock+=reduced?0:dt
   c.lesion.update(amount,time)
   if(kind===6){
    const plaque=smooth(amount,.1,.4),clot=smooth(amount,.6,1)
    c.narrow=.64*plaque+.21*clot
    c.shift=.56*plaque+.23*clot
    c.reach=1.19
   }else if(kind===2&&!c.alveoli){
    c.narrow=.24*smooth(amount,.1,.4)+.42*smooth(amount,.4,.7)+.12*smooth(amount,.7,1)
    c.shift=0
    c.reach=1.48
   }else if(kind===3||kind===8){
    const move=smooth(amount,.1,.25)
    c.narrow=.77*move
    c.shift=.53*move
    c.reach=.74+1.85*(1-smooth(amount,.1,.63))
   }
  }else if(life){
   // Keep each scene within its chosen landmark until the player makes a choice.
   const f=at(s,scratch)
   if(!reduced){
    s+=dir*Math.min(cruise*dt,Math.max(0,life.remaining))
    life.remaining=Math.max(0,life.remaining-cruise*dt)
    at(s,f)
   }
   player.copy(f.p)
   camera.lookAt(offset.copy(f.p).addScaledVector(f.t,dir*15))
  }else if(auto){
   s+=dt*dir*(s<0?-s*.82:cruise)
   if(loop)s=(s+length)%length
   else if(s>=length-10){
    if(spec.into){join(spec.into);return}
    s=length-10
    if(kind===2)dir=-1
    else finishOutlet()
   }else if(s<=min&&dir<0){
    if(spec.from){join(spec.from);return}
    if(kind===2){outside();return}
    s=min;auto=false
   }
   const f=at(s)
   if(nasal)noseAt(f)
   player.lerp(f.p,1-Math.exp(-7.8*dt))
   look.position.copy(f.p).addScaledVector(f.t,dir*17)
   look.lookAt(player)
   camera.quaternion.slerp(look.quaternion,1-Math.exp(-dt*6))
  }else{
   const start=s
   move(dt)
   for(let pass=0;pass<3;pass++){
    const f=at(s,scratch)
    s+=offset.subVectors(player,f.p).dot(f.t)/f.speed
    s=loop?(s+length)%length:clamp(s,min,length-10)
   }
   // The joystick moves in world units. Cap only downstream progress in route
   // units so a compressed stretch or an inside bend can't put us ahead of the flow.
   const delta=loop?(s-start+1.5*length)%length-length*.5:s-start
   if(start>=0&&delta*dir>dt*cruise&&!keys.has('ShiftLeft')&&!keys.has('ShiftRight')){
    s=start+dt*cruise*dir
    if(loop)s%=length
   }
   if(!loop&&s>=length-10&&velocity.dot(at(s).t)>0){
    if(spec.into){join(spec.into);return}
    if(oral||kind===3)finishOutlet()
   }
   if(!loop&&s<=min&&velocity.dot(at(s).t)<0){
    if(spec.from){join(spec.from);return}
    if(kind===2){outside();return}
   }
   const f=at(s,scratch)
   offset.subVectors(player,f.p).projectOnPlane(f.t)
   if(oral&&s<0){
    const x=offset.dot(f.a),y=offset.dot(f.b)
    const nostril=nostrils.findIndex(([a,b])=>Math.hypot(a-x,b-y)<5)
    if(s>-195){
     if(nostril>=0){noseSide=nostril?1:-1;nasal=true}
     else if(x*x/380+y*y/199>1)s=-195
    }
    offset.clampLength(0,73)
    player.copy(at(s).p).add(offset)
   }else{
    offset.clampLength(0,Math.max(1,f.r*(oral&&s<12?.6:.87)))
    player.copy(f.p).add(offset)
   }
  }
  if(oral&&s<0&&!wasOutside){outside();return}
  if(wasOutside&&s>= (auto?-158:-191)){
   const follow=auto
   if(nasal)startBreath(noseSide)
   else enter(0,1,.055)
   if(!follow)voyage.stop()
   if(!reduced)canvas.animate?.([{opacity:0},{opacity:1}],{duration:410,easing:'ease-out'})
   return
  }
  if(!comparison&&oral&&oralAir&&s>=81&&dir>0){beginTrip(2,1,1,.315);return}
  if(!comparison&&kind===2&&oralAir&&s<=108&&dir<0){
   beginTrip(1,0,-1,.98);oralAir=true;return
  }
  if(!comparison)current=at(s,scratch).i
  region=spec.link[current]
  const exterior=oral&&s<0
  if(exterior){
   portraitView()
   canvas.style.opacity=auto&&!reduced?T.MathUtils.smoothstep(-s,158,220):1
  }else if(!comparison)resetViewCamera()
  if(!journey)travel+=dt*dir*(1-(comparison?.narrow||0)*.9)
  if(oral){
   const nearMouth=1-T.MathUtils.smoothstep(s,45,85)
   lamp.intensity=105+78*nearMouth
   inside.fog.density=.017-.006*nearMouth
  }
  lamp.position.copy(player);lining.uniforms.clock.value=time;air.material.uniforms.clock.value=time
  animate?.(time);flora?.update(time,magnify)
  camera.updateMatrixWorld()
  frustum.setFromProjectionMatrix(basis.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  const phase=loop?valvePhase(time):null
  for(const mesh of particles)mesh.count=0
  // Keep the original phases, but upload and pick only particles in the camera frustum.
  for(const o of objects){
   const {mesh,i}=o
   const shift=((o.offset*space+travel*o.speed-s+space*.42)%space+space)%space-space*.42
   const d=s+shift
   if(!loop&&(d<=(oral?78:5)||d>=length-5))continue
   const f=at(d,scratch)
   const angle=o.angle+.07*Math.sin(i+time*.6)
   let radius=o.rad
   if(loop)for(const j of valves){
    const gap=Math.max(0,dist[j]-f.s,f.s-dist[j+1])
    if(gap<18){
     const opening=j===2||j===9?phase.filling:phase.ejection
     radius*=T.MathUtils.lerp(.12+.28*opening,1,T.MathUtils.smoothstep(gap,0,18))
    }
   }
   ball.center.copy(f.p).addScaledVector(f.a,Math.cos(angle)*f.r*radius).addScaledVector(f.b,Math.sin(angle)*f.r*radius)
   const squeeze=obstruction(f,ball.center)
   const size=o.size*clamp((f.r-3)/10,.5,1)*(kind===6?Math.sqrt(squeeze):squeeze)
   ball.radius=1.1*size
   if(!frustum.intersectsSphere(ball)||journey&&Math.abs(shift)<6&&radius*f.r<3.6)continue
   if(comparison&&(comparison.hunt||ball.center.distanceToSquared(player)<size*size*36))continue
   dummy.position.copy(ball.center)
   dummy.rotation.set(angle+time*.35,o.angle*.5+time*.51,i+time*.3)
   dummy.scale.setScalar(size)
   if(bloodRoute&&mesh===props){
    const fraction=loop?T.MathUtils.smoothstep(f.s,dist[6],dist[7])-T.MathUtils.smoothstep(f.s,dist[14],dist[15]):1-T.MathUtils.smoothstep(f.s,dist[spec.exchange],dist[spec.exchange+1])
    props.setColorAt(mesh.count,shade.lerpColors(dark,bright,fraction))
   }
   dummy.updateMatrix();mesh.setMatrixAt(mesh.count++,dummy.matrix)
  }
  for(const mesh of particles){
   mesh.instanceMatrix.needsUpdate=true
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
   mesh.boundingSphere=null
  }
  let n=0
  // Give the guides a visible lead on the moving camera, especially through bends.
  const drift=travel*(bloodRoute?19:12)
  for(let j=-7;j<=7;j++){
   const d=(Math.floor((s-drift)/spacing)+j)*spacing+drift
   if(!loop&&(d<6||d>length-6))continue
   const f=at(d,scratch)
   at(d+dir*.3,ahead)
   for(const side of [-1,1]){
    const angle=side<0?3.7:-.56
    wallPos(f,angle,.52,dummy.position)
    const squeeze=obstruction(f,dummy.position)
    if(squeeze<.45&&side>0)continue
    eye.subVectors(player,dummy.position)
    const distance=eye.length()
    if(distance<4||distance>=64)continue
    eye.normalize()
    // Follow the arrow's own path along the wall, including tapers and lesions.
    wallPos(ahead,angle,.52,forward)
    obstruction(ahead,forward)
    forward.sub(dummy.position).normalize().projectOnPlane(eye)
    const clarity=T.MathUtils.smoothstep(forward.lengthSq(),.002,.04)*(1-T.MathUtils.smoothstep(distance,32,64))
    if(!clarity)continue
    forward.normalize();right.crossVectors(forward,eye)
    dummy.quaternion.setFromRotationMatrix(basis.makeBasis(right,forward,eye))
    dummy.scale.setScalar(Math.min(distance*.065,clamp(f.r/14,.65,1.3)+distance*.013)*(.5+.5*squeeze)*clarity)
    dummy.updateMatrix();arrows.setMatrixAt(n++,dummy.matrix)
   }
  }
  arrows.count=comparison&&(comparison.alveoli||oral||comparison.hunt)||oral&&current===0&&s<52?0:n;arrows.instanceMatrix.needsUpdate=true
  let active=0
  if(exterior&&!auto){
   const entry=at(0)
   active=labelPort(active,'鼻孔 · 吸气',entry.p.clone().addScaledVector(entry.a,-18).addScaledVector(entry.b,20),'out nose',()=>{noseSide=-1;approach(true)})
   active=labelPort(active,'口腔 · 吞咽',entry.p.clone().addScaledVector(entry.a,21).addScaledVector(entry.b,4),'out mouth',()=>enterMouth(false))
  }
  for(const m of localPorts){
   if(Math.abs(s-m.f.s)>93)continue
   m.update(time)
   if(comparison||exterior||journey||life)continue
   const d=m.center.distanceTo(player)
   if(!auto&&d<m.radius*.91&&velocity.lengthSq()>2&&velocity.dot(offset.subVectors(m.center,player))>0){
    release();takePort(m.p);return
   }
   if(d>61)continue
   const label=m.p.type==='exchange'?'换看 · ':m.p.type==='in'?'汇入 · ':'↗ '
   active=labelPort(active,label+m.p.label,m.center,m.p.type,()=>takePort(m.p),-25)
  }
  hideBadges(active)
  const u=clamp(((comparison?.f.s??s)-dist[current])/seg[current],0,1)
  const stops=anatomyStops[kind]
  const index=stops&&stopIndex(stops,current,u)
  const stop=stops?.[index]
  let name=stop?.[2]??spec.section[current]
  let next=stops?.[index+dir]?.[2]??spec.section[current+dir]??(loop?'下腔静脉':spec.into?spotName(spec.into):kind===2&&dir>0?'肺泡换气':'体外')
  let tip=stop?.[3]??spec.tips[current]
  if(exterior){name='体外';next=oralAir?'口腔 → 咽 → 喉':'口腔 → 咽 → 食管';tip='穿过嘴唇进入口腔，或从鼻孔吸气。'}
  if(exterior&&nasal){next='鼻孔 → 鼻腔 → 鼻咽';tip='沿鼻孔吸气，空气将通过鼻腔进入鼻咽。'}
  if(oral&&s>=0&&s<95&&oralAir){name=s<80?'口腔':'口咽';next=dir<0?'体外':'咽 → 喉 → 气管';tip=dir<0?'呼气时，空气从口腔回到体外。':'用口呼吸时，空气从口腔经咽、喉进入气管。'}
  if(kind===2&&dir<0)tip='呼气时，气流沿呼吸道返回体外。'
  if(kind===2&&current>=4)name=(lung===1?'左':'右')+(name==='肺泡'||name==='肺泡管'||name==='肺泡囊'?'':'肺 · ')+name
  if(kind===2&&current===1&&oralAir&&dir<0&&u<.61)next='口腔'
  if(kind===2&&current===3&&dir>0&&u>=.86)next=lung===1?'左主支气管':'右主支气管'
  const landing=exterior&&!auto
  const upstream=bloodRoute&&!auto&&!comparison&&!journey&&camera.getWorldDirection(forward).dot(at(s,scratch).t)<-.25
  const state=[name,next,auto,dir,upstream,!!comparison,s>=length-10,s>94,landing,magnify].join(':')
  if(state!==previous){
   previous=state
   document.body.classList.toggle('outside',landing)
   document.body.classList.toggle('entering',exterior&&auto)
   $('#name').textContent=name
   if(journey)$('#rideName').textContent=name
   mapTick=0
   const micro=oral&&!exterior&&[0,4,5,6].includes(current)
   $('#inspectHint').hidden=!bloodRoute&&!(micro&&(magnify||current===0))
   $('#microbes').textContent=magnify?'收起菌群':'看菌群'
   $('#inspectHint').textContent=micro&&magnify?'点选彩色菌群，观察细菌形态':bloodRoute?'点一下血细胞，查看它的作用':'点选牙齿、舌或上腭，查看结构'
   const oxygen=loop?(current===6||current===14?'换气':current>6&&current<14?'富氧血':'低氧血'):bloodRoute?(current===spec.exchange?'交换区':current<spec.exchange?'富氧血':'低氧血'):exterior?'人体入口':spec.title
   $('#mode').textContent=(oral&&oralAir?'口呼吸':oxygen)+' · '+(auto?'随流前进':upstream?'面向上游':'自由飞行')
   $('#localInfo').textContent=(kind===2||oral&&oralAir?(dir===1?'吸气':'呼气'):bloodRoute?'血流':'去向')+' → '+next
   $('#advance').textContent=stops?.[index+dir]||loop||spec.into?'下一站 ›':dir<0?'回到体外':kind===2?'开始呼气':'到达体外'
   $('#action span').textContent=auto?'手动探索':exterior?'进入口腔':upstream?'转回顺流':!loop&&s>=length-10&&!spec.into&&kind!==2?'重新出发':'随流前进'
   $('#insideInfo').textContent=tip
   $('#home').hidden=landing
   $('#microbes').hidden=!micro
   $('#advance').hidden=exterior
   $('#mouthChoice').hidden=!oral||s>94||dir<0||landing||nasal
   $('#mouthChoice').textContent=oralAir?'切回吞咽':'用口呼吸'
   $('#lungChoice').hidden=kind!==2||current!==3
   $('#lungChoice').textContent=lung===1?'去右肺':'去左肺'
  }
  if((mapTick-=dt)<=0){
   $('#locatorBox').hidden=exterior
   drawLocator(name,exterior?-1:kind,current,u,dir,lung)
   mapTick=exterior||comparison?Infinity:.125
  }
  renderer.render(exterior?portrait:inside,camera)
 }
 function next(){
  if(s<0){approach();return}
  const stops=anatomyStops[kind]
  if(stops){
   const idx=stopIndex(stops,current,(s-dist[current])/seg[current])
   if(oral&&oralAir&&dir>0&&current===1){beginTrip(2,1,1,.61);return}
   if(oral&&oralAir&&dir<0){outside();return}
   if(kind===2&&oralAir&&dir<0&&current===1&&s<dist[1]+seg[1]*.61){
    beginTrip(1,0,-1,.8);oralAir=true;return
   }
   const target=stops[idx+dir]
   if(target){
    const [i,u]=target
    enter(i,dir,u+.008)
    return
   }
   if(kind===2&&dir===1){enter(6,-1,.87);return}
   if(!loop){if(kind===2)outside();else finishOutlet();return}
  }
  const i=current+1
  if(i===seg.length&&spec.into){join(spec.into);return}
  enter(i===seg.length?0:i)
 }
 return {enter,follow,tick,toggle,next,kind,inspect,focus,compare,approach,flora(on){magnify=on},get showingFlora(){return magnify},get index(){return current},stop(){auto=false}}
}
const builtPassages=[]
function beginTrip(kind,i=0,way=1,u){
 if(life)exitLife()
 endCompare();hideBadges()
 if(kind!==2||i===0)oralAir=false
 document.body.classList.add('inside')
 const key=lung===-1&&(kind===0||kind===2)?'right'+kind:kind
 voyage=builtPassages[key]??=createPassage(kind)
 voyage.enter(i,way,u)
}
function leaveTrip(){
 if(!voyage)return
 journey?.stop()
 endCompare();hideBadges();voyage=null;lastLabel=''
 document.body.classList.remove('inside','outside','entering')
 canvas.style.opacity=''
 resetViewCamera()
}
function chooseTrip(){
 release()
 const kind=voyage?.kind??0
 show('进入人体内部','第一人称视角','<p>选择一条路线，或直接进入其中一段。点「连接点」可查看器官之间的去向。</p><div id="kinds"></div><div id="stops"></div><small>血管内可点选红细胞、白细胞和血小板。各段按观察需要放大，弯曲、长度及流速为示意。心瓣保留了可供穿行的开口。</small>',[['回到体外',outside],['连接点',showJunctions],['看菌群',showFlora]])
 function pick(k){
  const row=$('#stops');row.replaceChildren()
  Array.from($('#kinds').children).forEach((b,i)=>b.classList.toggle('primary',i===k))
  passages[k].section.forEach((name,i)=>{
   const btn=document.createElement('button')
   btn.textContent=(i+1)+' '+name
   btn.onclick=()=>{panel.close();beginTrip(k,i)}
   row.append(btn)
  })
 }
 passages.forEach((p,k)=>{
  const btn=document.createElement('button')
  btn.textContent=p.title;btn.onclick=()=>pick(k);$('#kinds').append(btn)
 })
 pick(kind)
}

// Deform the existing lining, retaining its UVs and the normals shared by draw ranges.
// Every sample moves toward the centre of its ring, inside the original bounds.
function shapeLining(geo,frame,kind,depth){
 const n=geo.userData.sides,p=geo.attributes.position,rings=p.count/(n+1)-1
 const lengths=passages[kind].sizes,total=lengths.reduce((a,b)=>a+b,0)
 const q=v(),other=v(),tau=2*Math.PI
 let i=0,start=0
 for(let j=0;j<=rings;j++){
  const s=total*j/rings
  while(i<lengths.length-1&&s>=start+lengths[i])start+=lengths[i++]
  const u=(s-start)/lengths[i],f=frame(i,u)
  const taper=T.MathUtils.smoothstep(Math.min(u,1-u),0,.10)
  for(let k=0;k<=n;k++){
   const idx=j*(n+1)+k,a=tau*k/n
   const d=taper*depth(i,u,a)
   q.fromBufferAttribute(p,idx).lerp(f.p,d)
   p.setXYZ(idx,q.x,q.y,q.z)
  }
 }
 geo.computeVertexNormals()
 const normal=geo.attributes.normal
 for(let j=0;j<=rings;j++){
  const first=j*(n+1),last=first+n
  q.fromBufferAttribute(normal,first).add(other.fromBufferAttribute(normal,last)).normalize()
  normal.setXYZ(first,q.x,q.y,q.z);normal.setXYZ(last,q.x,q.y,q.z)
 }
}

function decorateBranches(root,frame,rand,kind,lining,geo){
 const {sin,cos,PI}=Math,renal=kind===4,portal=kind===5
 const sites=renal?[2,4]:portal?[1,4]:[1]
 // Shallow depressions for fenestrated segments; continuous endothelium in the heart.
 shapeLining(geo,frame,kind,(i,u,a)=>{
  if(!sites.includes(i))return 0
  const h=7*a+sin(5*a+15*u)+.55*cos(22*u-2*a)
  const waves=sin(31*u+2*a+cos(h))*.5+.5
  const ridge=.017+.022*waves+.016*cos(h)
  if(kind===6)return ridge
  const pores=(.5+.5*cos(19*a+1.3*sin(77*u+3*a))*cos(185*u+2*sin(h)))**4
  const sieve=portal&&i===4
  const relief=.025*(1-pores)*(sieve?waves:1)
  // Low, lobulated cell bodies along the sinusoid wall.
  const cell=sieve?.128*(.5+.5*cos(5*a+sin(12*u)+.43*sin(h))*sin(22*u+2*a))**6:0
  return ridge+relief+cell
 })
 // Tracers begin or end at the actual surface, following net exchange through it.
 const points=geo.attributes.position,paths=[],stride=geo.userData.sides+1
 const lengths=passages[kind].sizes,total=lengths.reduce((a,b)=>a+b,0)
 for(const i of sites){
  const out=kind===6||renal&&i===2||portal&&i===4
  for(let j=0;j<76;j++){
   const f=frame(i,.08+.84*rand()),row=Math.round(f.s/total*(points.count/stride-1))
   const idx=stride*row+Math.floor(rand()*(stride-1))
   const center=v().fromBufferAttribute(points,idx)
   const inward=f.p.clone().sub(center).multiplyScalar(.16+.14*rand())
   paths.push({center,inward,out,phase:rand(),speed:.38+rand()*.26})
  }
 }
 const dots=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
  new T.MeshBasicMaterial({color:renal?0x81f5f4:portal?0xffde65:0xaadfff}),paths.length)
 const matrix=new T.Matrix4(),p=v()
 root.add(dots)
 function update(time){
  for(let i=0;i<paths.length;i++){
   const q=paths[i],phase=(time*q.speed+q.phase)%1
   const radius=.16*sin(PI*phase)
   p.copy(q.center).addScaledVector(q.inward,q.out?1-phase:phase)
   dots.setMatrixAt(i,matrix.makeScale(radius,radius,radius).setPosition(p))
  }
  dots.instanceMatrix.needsUpdate=true
 }
 update(0)
 return update
}

// All folds belong to the mucosal surface; they share its lighting and texture.
function decorateDucts(root,frame,rand,kind,lining,geo){
 const {sin,cos}=Math
 shapeLining(geo,frame,kind,(i,u,a)=>{
  const s=passages[kind].sizes[i]*u
  const wave=a+.08*sin(s*.17+3*a)+.026*sin(s*.42+a)
  const crease=(.5+.5*cos(9*wave+sin(5*a-s*.12)))**2
  const uneven=.5+.5*cos(4*a+.19*s+sin(3*a+.07*s))
  const grain=.5+.5*sin(19*a+.63*s+cos(8*wave))*sin(1.7*s+2*a)
  if(kind===7){
   if(i===0){
    // The vascular tuft bulges into one side of the capsular space.
    const tuft=T.MathUtils.smoothstep(cos(a+.22*sin(s*.23)),-.16,.66)
    return .012+tuft*(.11+.145*crease+.082*uneven)
   }
   // The proximal brush border is dense, with a soft, finely irregular silhouette.
   if(i===1)return .053+.045*crease+.043*uneven+.036*grain
   if(i===2)return .008+.009*uneven+.007*grain
   return .02+.033*crease+.024*uneven+.013*grain
  }
  if(kind===9){
   if(i===0){
    // Anastomosing ridges, interrupted where the gallbladder stretches.
    const across=(.5+.5*cos(.54*s+4*wave+2*sin(6*a-.13*s)))**3
    return .03+(.12+.085*uneven)*(crease+across-.87*crease*across)+.017*grain
   }
   const spiral=(.5+.5*cos(.51*s-wave+.47*sin(3*a+.14*s)))**3
   return .03+spiral*(.137+.15*uneven)+.026*crease
  }
  // Biliary and pancreatic duct folds run predominantly along the flow.
  return .014+crease*(kind===8?.066:.041)*(.6+.8*uneven)+.026*uneven+.008*grain
 })
}

// Magnified morphology groups. Colour and spacing are illustrative.
function addFlora(root,frame,rand){
 const forms=[
  ['球菌','一粒粒近似小球的细菌，有的成对，有的连成短链或聚成一簇。'],
  ['杆菌','这些细菌的轮廓像细棒，两端圆钝。试着绕到侧面，看看它们和球菌有什么不同。'],
  ['弯曲杆形细菌','看起来像弯弯的短棒或逗号。形状能帮助描述细菌，单凭外形无法判断具体种类。']
 ]
 const groups=[[],[],[]],pose=new T.Object3D(),basis=new T.Matrix4()
 function cluster(i,u,angle,k){
  const f=frame(i,u),out=f.a.clone().multiplyScalar(Math.cos(angle)).addScaledVector(f.b,Math.sin(angle))
  const side=v().crossVectors(out,f.t)
  basis.makeBasis(f.t,side,out)
  const scale=f.r*(i===4?.031:.041)
  const center=f.p.clone().addScaledVector(out,f.r*(i===4?.59:i===0?.626:.688))
  for(let j=0;j<(k?3:7);j++){
   const a=j*2.4,d=k?2.9:j?1.9:0
   pose.position.copy(center).addScaledVector(f.t,scale*d*Math.cos(a))
    .addScaledVector(side,scale*d*Math.sin(a)).addScaledVector(out,scale*(rand()-.5))
   pose.quaternion.setFromRotationMatrix(basis)
   pose.rotateZ(1.46*(rand()-.5));pose.rotateY((rand()-.5)*1.15)
   pose.scale.setScalar(scale*(.77+.23*rand()))
   pose.updateMatrix()
   groups[k].push(pose.matrix.clone())
  }
 }
 cluster(0,.5,2.89,0);cluster(0,.61,-.16,1);cluster(0,.72,-1.95,0)
 for(let j=0;j<9;j++)cluster(4,.2+j*.091,j*2.45+.28,j%2)
 for(let j=0;j<10;j++){
  const u=.18+.079*j
  cluster(5,u,2.91+j*1.77,j%3)
  cluster(5,u+.013,.29+j*1.77,(j+1)%3)
  cluster(5,u+.042,-1.56+j*1.77,(j+2)%3)
 }
 for(let j=0;j<5;j++)cluster(6,.19+j*.14,2.6*j,j%3)
 const meshes=groups.map((matrices,k)=>{
  const geo=new T.SphereGeometry(1,12,k?14:8),pos=geo.attributes.position
  if(k){
   // Round off the ends, then bend the long axis of the comma-shaped cells.
   for(let j=0;j<pos.count;j++){
    const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j)
    const r=1/Math.max(.02,1-y*y)**.14,t=(y+1.43*Math.tanh(1.8*y))/2.55
    if(k===1)pos.setXYZ(j,x*r,t*2.55,z*r)
    else pos.setXYZ(j,(x*r+2.55)*Math.cos(t)-2.01,(x*r+2.55)*Math.sin(t),z*r)
   }
   geo.computeVertexNormals()
  }
  const color=[0xffcd54,0x47efd0,0xb69aff][k]
  const mesh=new T.InstancedMesh(geo,new T.MeshPhongMaterial({color,emissive:color,emissiveIntensity:.23,specular:0xe4ffff,shininess:31}),matrices.length)
  mesh.count=0
  root.add(mesh)
  return mesh
 })
 return {
  pick(ray){
   const hit=ray.intersectObjects(meshes,false)[0]
   return hit&&hit.distance<65?forms[meshes.indexOf(hit.object)]:null
  },
  update(time,visible){
   // Beyond this distance the fog hides the cells. Keep far clusters out of both rendering and picking.
   for(let i=0;i<meshes.length;i++){
    const mesh=meshes[i]
    mesh.count=0
    if(visible)for(const m of groups[i])if(pose.position.setFromMatrixPosition(m).distanceToSquared(player)<110*110)mesh.setMatrixAt(mesh.count++,m)
    mesh.visible=mesh.count>0
    if(!mesh.visible)continue
    mesh.instanceMatrix.needsUpdate=true;mesh.boundingSphere=null
    mesh.position.y=.084*Math.sin(time*.84+i*2)
   }
  }
 }
}

// Local +Z points out of the branch and into the main lumen.
function makePort(root,f,angle,type,hasBlood=false){
 const exchange=type==='exchange',inlet=type==='in'
 const color=exchange?0xffda78:inlet?0x77c8ff:0x68ffe1
 const radial=f.a.clone().multiplyScalar(Math.cos(angle)).addScaledVector(f.b,Math.sin(angle))
 const normal=radial.clone().multiplyScalar(-.75).addScaledVector(f.t,-.66).normalize()
 const side=v().crossVectors(radial,f.t)
 const center=f.p.clone().addScaledVector(radial,.7*f.r),radius=Math.min(.245*f.r,7)
 const group=new T.Group()
 group.position.copy(center);group.scale.set(radius,radius*.94,radius)
 group.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(side,v().crossVectors(normal,side),normal))
 root.add(group)

 // The inner lip rolls into a dark recess. The outer skirt blends back into the host wall.
 const rings=exchange?[]:[[0,-1.41,0x150616],[.52,-1.18,0x280918],[.71,-.8,0x410c1d],[.8,-.64,0x772432],[.86,-.29,0xa13446]]
 rings.push([.94,-.11,0xb14455],[1,0,0xf78a79],[1.09,.018,0xf49b84],[1.19,-.06,0xd86166],[1.32,-.23,0xc24c5a],[1.55,-.56,0x972a4b],[1.84,-1,0x7a2035])
 const skin=new T.LatheGeometry(rings.map(([r,z])=>new T.Vector2(r,z)),40).rotateX(Math.PI/2)
 const p=skin.attributes.position,colors=[]
 for(let i=0;i<p.count;i++){
  const j=i%rings.length,x=p.getX(i),y=p.getY(i),a=Math.atan2(y,x)
  const fold=Math.sin(7*a+.3)+.5*Math.sin(13*a)
  const flare=Math.max(0,(rings[j][0]-1.19)/.65)
  const depth=(.46*f.r/radius+.62*y)/.75
  p.setZ(i,p.getZ(i)+.019*fold-flare*(depth-1))
  colors.push(...new T.Color(rings[j][2]).multiplyScalar(1+.09*fold).toArray())
 }
 skin.setAttribute('color',new T.Float32BufferAttribute(colors,3));skin.computeVertexNormals()
 group.add(new T.Mesh(skin,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x753635,shininess:32})))
 const rim=new T.Mesh(new T.TorusGeometry(1,.037,6,40),new T.MeshBasicMaterial({color}))
 rim.position.z=.046;group.add(rim)
 if(exchange){
  const film=new T.Mesh(new T.SphereGeometry(1,28,10),new T.MeshPhongMaterial({
   color:0xffd482,emissive:0x99621b,specular:0xffffd6,shininess:42,transparent:true,opacity:.55,depthWrite:false
  }))
  film.scale.z=.15;group.add(film)
 }
 let drops
 const pose=new T.Object3D()
 if(exchange||hasBlood){
  const shape=new T.SphereGeometry(1,10,7),pos=shape.attributes.position
  if(!exchange){
   for(let i=0;i<pos.count;i++){
    const y=pos.getY(i)
    pos.setY(i,y*(.24+.66*(1-y*y)))
   }
   shape.computeVertexNormals()
  }
  const material=exchange?new T.MeshBasicMaterial({color:0xfff4bc,transparent:true,opacity:.82,depthWrite:false}):
   new T.MeshPhongMaterial({color:0xf62946,emissive:0x5a0a23,specular:0xff7860,shininess:26})
  drops=new T.InstancedMesh(shape,material,exchange?11:5)
  drops.boundingSphere=new T.Sphere(v(),1.6)
  drops.renderOrder=1;group.add(drops)
 }
 function update(time){
  if(!drops)return
  for(let i=0;i<drops.count;i++){
   const u=(time*.48+i/drops.count)%1
   const a=i*2.4+.19*Math.sin(i+time),r=exchange?.31+.46*(i%4)/3:.46
   const d=(u-.5)*(exchange?.69:1.94)*(inlet||exchange&&i%2?1:-1)
   pose.position.set(r*Math.cos(a),r*Math.sin(a),d)
   // The opening faces the viewer. Bend exiting cells downstream along local +Y.
   if(inlet&&d>0)pose.position.y+=1.45*d
   pose.rotation.set(i+time*.83,i*1.67,time*.52)
   pose.scale.setScalar((exchange?.061:.19)*Math.min(1,u*7,(1-u)*7))
   pose.updateMatrix();drops.setMatrixAt(i,pose.matrix)
  }
  drops.instanceMatrix.needsUpdate=true
 }
 update(0)
 return {center,radius,update}
}

// The portrait is projected onto the head and torso from the starting camera.
// The mouth and nose are entry targets. The internal scene has its own scale and lighting.
const faceDistance=460,faceScale=22/46
const faceMap=new T.TextureLoader().load('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAACQKADAAQAAAABAAABRAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgBRAJAAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMAAwMDAwMDBQMDBQcFBQUHCQcHBwcJDAkJCQkJDA4MDAwMDAwODg4ODg4ODhERERERERQUFBQUFhYWFhYWFhYWFv/bAEMBAwQEBgUGCgUFChcQDRAXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXF//dAAQAJP/aAAwDAQACEQMRAD8A/M+iikr6U8odSUUUAFLSCloADRRS0AKDThTBThQSxwpeaT6UZqhC5ozTaWmIXNGabT6BWEzSY54p1JQACnHmkBopALg08HFIDTsUgJQwYYakMRHSo6lRyPpVp9zNq2xE8TAZxxUJzWmHVhiqsiD6U2uwoz6MrqaeOaaeKQGszQdjmpkOOajDZqZQCOOtUiJeZoQkNwetZ91AYZSOx5FTxMUYVoyxC5hx/EOlb8vMrHJzckr9Dncd6lj5zSuhBIPGKSH/AFgB6HiuVLWx2N6XIj1oqWSMoxWkC5pWsO91cljORinSjA4pq048rir6WM+tyAdakFIBTqgoKdTgKMVVhD0w3BpGXB+lICQeKsBS4yTV2uiG7alUdafjPFPKEGnpG0jhEUszEAAdST0AqNir3INtWIbW5uHEcEbSM3ACgkmupl8NzwHYXWHaMvLL8ufXYD/D2B6nqOK6jw34bt5E+1NA90FcAhyVWXpiNcclWP3j6VxVcVCmr3PRo4KpVko2K+j/AA/lXSD4j8QyCz05R8rEfPK2OEiXqxPdsYA9awF0m61i4ZdDspGiU8EA4H5Z/UmvUvGmreJ5rdP+Es1SKJUGIrWFMBVHACjA2gYwMDtXiF9rHJEFzcEf7THH5ZFeVDFyqe9/wx7FXBwo2gv+CdNP4S1uyQz6paTwxL1cxkr+YNdFAvhTUrP7PaXC20iceXMCTgAfdYYySc5yK8ri8RapEpjjuZNp5I3Hmo43kncSIfmP6/WumE5t6s5JqnFe6j0U+G4ILtSJcqR/CQM9cZHOR69/51laroMluzMkZLDPCg7SRg5HfBBqtpl3JZzx/aAxjc4yc4B68V9CaPrvgy6txpep7Y3eIqZjztODnI7ggA/jX0dDDqUJVG0rI+UxWLdOpToxi3d9Pu1PnVNHu3tBeBCVzgqvUY7k0DS/N+VT5bHoHIIz7kcj6kYr3LxPeaNpJSDTJll8hDHE0XQqWLEnGOpPevMZNb0+WT/TraNx/eC7T+h/Ws4VKEnaMjapSxUE3KFvzOIn069t3aOWJgyEhgOcEdemaq7SODXvenXHgHXxFb6k8kMy4TeCN20DAzn7w/EEdjWP4z+GmqaKEv8AT3/tHSpyBFcqMtGT0VyOQf8Ae69jmu6eCfL7Sk+ZeR4lPN4KqsPiU4Se11ZP0ex43ikxVqSJo3KOMMpII9CKZsNcHKe5zLch6VPE5U4PQ05YyTxUhQIPetIp7mUpJ6DxBHKwG8KD3PaojHEpIDbsHtULZJpmDVOS7EqL7j3cnjoKjSN5XCIMk8CpSCa9K8IeHEkjOoXfAHIzXNXrKnFzkelgcHPFVVRpLVjPDnhbbi5uRz1rodcu5LSDyY/lXH50261+G3mMcP3V4Fc9O1zrU2T9yvk6lWVd3P2LDYSll1Pkjv1Zy8zyTuepoSGRTk11U1pb2EWDjdWMZA59BR7JxaM5YlVE2tjN1WUtaiN+1YdtAFHmycDt71tz273U4Tog5J7YqnNLEjfKNxHAHYV9hhaLjTUpn4/muJjVxElSP//Q/M+jFApa+lPKEpaM0UAFKKSloAKMUtKKdhXG4p1FFOxIUtFFMBaKKXNArhiijNITQITNLmkooHYXFOFNzTs0hi4p2TTQacKkQ8c0uKaKXdiqTJDJzTt56Gk4NNNMmw1kbtzUVShiKXIPWkPVEQNSKxBzQUB+6aPLYdaQXTLUcgbhq0YZCnB6Vi4I5qeKYpweRWsZ23OepTvsaNxAJ1Mkf316j1HrWWBtPoa2YGWUboj847HvUc8CyfMPlNayjze8jCFTl91lSZfMUSj05qtjFXI8xnY/Q9aSaExt7HpWbjf3jWM7PlKyrk81bwp4AFV8VKDjrWTidEJpbgYcnpg1E0ZQ4arSyHPBpJTvx7UkipNdCuBT9tGKkAyM1aRi2R7akHTijaamghknkEUKlnboBRsLc0Y9OkltRcBW2hd7sBkAM21AP9piDj/9ddd4N0q4kvJLmyhaW8t1BgRULhZGbAdsA52DLYA64r334X+BvDfi74T6lHqt39n1DTp/MjeDlpICp2iQMMFVc8MvJB+lcrpnjvQ/AGiXOh6HG0l9dEiacADg4yqYLMc46k14mLxiScFufQYPA3cajdkVofBONRR9VkF7fN+8ZHYbYQvVpST97ttBwD15o8deONI0pF0nQgu2BdjSjgM/VmA+vA7YrD1LXrjS9Bl1B0CXOqqViiJDSNGpO5zz+7jB+X1Y/TNfOt/fSTTsZSXYnOB0r52EJYifPUeiPpataGFp8lFas6HUtWj1G4a6up5J5GOWJ6E/4VkFLeU5Ylc+2RWQsVzJ8yjA+lPF61u+HXcB1HbFexCKjofPzm5O7NNtLWX/AFR/EcVCpvNNOXXcnZuoqQaltUNBwp5x3Bpkt7lTLD0b769j6nFdF0tUYNM208Q74/JlwYH7YHyn2rBmv3WRtrHjjr+VZDkZIj6Nzj0qZovLAMh+Y1c8ROatJmUMNCDvFHQw61drEVGSGGDnuKdHqSycS7c+9YaEdEkI+oq3Gsg+ZgHHqtZxbWxtJX0ZprciGXgn8K9M8N67qVmBHPqM8FpMNp2YeMg9mRgVI9q8xdI/J8wHI6Hjp9an0vVfschiuQXgfgr6V6uExDpTV2eLj8GsRTcbX+79T6Z1fwba6toJ18WovAg3TXFmu2Rcnq8WSCO+Vx714vdaJbRsBDOFMn+rLDCOf7u7na3s2PrXdeDfiLqPgu5Q2J86zlAPluf4W9D0+o/OvV7jwj4R8dWNzrHhRtlww33NljDDPJZVJ5APcdO3pX2MqVPErmp25uq/rc/LljMRlc3DF39m3pJbLykun5eh8ovFLA5jdSjLwQetQMpPWu31XQr60la2uVLbRmNwPT7w/IZx61zLW5FeRKk46M+ypYmM1zJmSUpuytMwUwwGsnA6VVIrG38+7jiPQkV7Bq10NK0WO2h4LjmvKrTNvcpKexrt9WuBf2kZU5Kivn81pylFW2P0LhPEU4VJuXxW0OTi3zzZbpmushvoLSHy4/vYrnIkZOgpwRi25q8mjFp2ij7DFzjNNzehZuZWnYsx4rJnkC4jTqelWri4XZsXrWXGjBjI3J7V9JhsFdqUz87zHOUk6NAtukmzygcYHPuawZyY22KMGtK4uXLBAcAVXniEqiVevevZqWatE+Lp3TvPqf/R/M/BpetPor6U8oZjtSVJTCKYBS0gFLRYBRTqZTqZLCjFFJQIWlpop1MBaSjNA9aACgmlNNxQAUtNpaAAU4U0U6kAd6cKQYzS0rAPyaM8UlFBIE4pM0hpnNMCT3oplLmpCw/PNTRzFKr0tNOxLSe5fDW0vDZQ+o6UjWTsN0JDj26/lVKnhmXkHFXzJ7oy5GvhZIvmQtzkEVqxXayjbccH+9/jWcLlzw/zD3qTETj5eDWkXb4WYzjf4kaEkJX5h8y+tH+sTb1x0qrBLLAcfeHcVpKqSnzIeD3XvW0bPY55Ll3MspzTimUJHWtGW33jzI+vcVDCFLbG/i4qeTWw1UurmbjFSrViW3aJyrCmBKz5bM2501cZtzUqLwRTwlShTTUTNzHPalLaK4wSsm7JxwCpxj8iPzrpfD3h6+1eW3s7P5ftjkPIe0ankDHJAwWb8BWx4J8SWmjzNp+r2C6pY3Bx5LMyMjngMjLyrfgc9wRX114F/wCEfulQeDLBNJns0EE13Luu2QzniNX+VGcknCqCa8zF4h0Yv3T2sDho15L3gstO0n4R+Grm/wDEk6Q3OpxptssfeQ4wHwSWwAAo4AB718kwiz8R+Lxai3aOxRzPdtGP3ropz5aHkjcfkXHUnP0+jPi54ct9DtJ7rXfP1DUpiyx3F2++Tt/q4lwqDjqcnkVx/hfwX/whnhy41m9IbVL22aeOPPzQqzKqMfUl8H/gJr4mpib3qPd6H3lPC/DTXwrV/wBeZ8/+P9Qkm1eaCIpvyFcRf6tNvAjT/Yj+6PXGe9cDBBbg4mPPf0FW9bnX+0HgtDubJBPv3rPFuVi3NyfU9Pwr2qEOWKPncRPmm2WLq7tYRsgAI9SCc1kTSRz5O0fhxVaQcls55xntUSKSfStmznFQlG2g8HkVLG5BIHQ81Ols7fMBnFXI9Pl3Y29Km4DFgjt4RK/Vvujv1pg8qZsyE5/Orlzay5zIDxwKzTETlWHI6U7jsaaaasg3WzZPp/hVmC2lQ4kGMd/8ayrdprdlkQ5Hoa6P7alwDsO1wMlW/pW0bGbuU5bgxP8AMO2D6EVVljR182Dp3Hdf/rUkhEhwRtz+hqsrNbvuQ5x19Krm7k8ptaXrEtiptpB5kRbdt9D7ZyPqO9e6/Drxj4Ws9RWfUZXspAeJI8lcd/k6jPqrfhXz8gt7k8MIyex6D+v8619I0W4vrlYEBO7hXHI9s4zXuYDF1qUkoanzGb5dh8VSnGs3G+7X9WPvHVtV+HPim0uHs0+0zeQ22ZY3iKyY+8zH5Twf7vXnpXzrqOh6G97II7p7UMx2idNyj6smT1/2a6/wHqVl4Xu5fCuot9otZQI5ZU/gc4+ZTjnY3Ws3xrompaZeT22oKsqp80NzHwHQ/dLD3BAz9K+0qfvKanJa9fJn5JgaX1LESw0JvlfwtvdeWlvlucx/wgWszxmfTY11CIc7rRxKR9VX51/FRXOS6TPC5jkQqw4IIwRWnZXlzZMLu2domRgA6kqwJ54I57V6tpHxJafZbeK7K31uAcEzjbOB/szJh8/724e1cKhCR9FOtiaTvpJfc/1v+B4RLYsmciqyTTw/L2r61fwV8OfGsG7wfqf2C+ccWGokKCfSOcYQ+24Ka8V8VfD3X/C921prFpJbSDs64BHqD0IPqKwqYZS0OvB5vaV78r/r+rbnmjXj46VTe5mJyOK1J7NoyQRisySIivP+rxg7pH1DzGrWVpzuizBi6Kpj5icVo65Fb2xS3tTnYo3HvnvWZpu6Oczf3KnvJg1y0jDcrcV3Ra9m77s8mUX7VWeiMSZSSH9RTA20A1emhDRh4uccEVScYT3Jrjloz04WkrH/0vzUoopa+lPKExSEU6m0wEooopiEpaKKBjqKSikIU+tJS0UgsFAFFLTAKSlpKAsJS0UUCYUtJS0yQpQaQikpgSClNNFKaBCGm0uKSkwCiilpDAVIopgp4NAh2BRiinUCEAp4OKQcGloIZMsh6GrCOQwZDzVOpBmtIsxlE3IbtGYedwfUVotZRTKJYiPqK5lST1rRtrieE5Q12QqLaR59Sk1rB2Np7QvFtkGSOjD0rLezdfmHK+tdFp2rQqwW6Tg9xWvPpcU3+lWEisCMlf8A61dnso1FeJ5LxMqM+WorL8DhVj7U/wAs10X2JJThRtb9Ku22iSOjGVGC5ADrzjr2461g6TR1LExejHeGdJmu5Io7dhFPdyGJJW4EMSjMspPYheB+PfFfbHwlvdN0nTftCgQ2Gnx+VarjG+4d/mmb1fHTPTNeK+AfhZLqyx3c1xIkEo8uL5NrP82WVAxGST17Cu6+J/iuPwppkXgjwxYxkQk+YUbzHeQbtxJXGByc818nnTcYcl9X0/X+vM+24ecak3NbLdr8vXr9xz/j7xhb3vihru8kWdywEKP80NnEv8b/AN+U8nHbv6V4fq3ji91SHXfFEZZYLlltLJZDnEMHA/8Ar+5rhHvNT1C7v5ricyNDEQQv3VZjt4xxwMj8eKj1dGlk03wmoKeUgV1zj55DubPvjrXzMKEYtX/rqfW1MVKSfLov12/zOZisHjsl1S7+/dSFVH+yvLH8ScVlXlw08nkLxjj/AD+Fd34xvbSW9tLLTcG2s7dIkI43MxJdvxJrjLOyeVjcOOTk17FOTcE2eFVglNxj0KElpIzrDGpIrYsvD91KV+Q8+1eo+DtDhvAWZQTgEZH1r2fTvD1urLmJTj2rCdWzsdVLC86u2eW+H/hpNcQCS4AUNXpdp8MdKxmQEn2r06zsUVVXGK6K2tUUjFYe0bPTjh4RWqPFr/4V6VLASIyPfNeM+IPh6NNnYQgnAyK+6poImgC7ea8r8X6YpCTkD5cg/TFU5NdSXRhLSx8Mz6e8akAcHkVWMLCMTAfMn8q9W1XTVhskuGTAKbvzGa4O6VFDr0z/AEOa76clI8OrT5Tn5Mn5hyDz9f8A69QkJN91trCpGRkX5TkDsarHZI3Xa1WYjSlxEdx6etXrHU7m1mWSAhXU5DEZx781CvmJwWyKmkMWPLC4PUkf4VtTbT5kznqJNWaudv4X8X39hdqwT7W27OGXewPtgivr7RPFPh3xdozW3iawEItkEbSxuFA7qjL8xHPtgV8O6OViuo3im8py3HXB9v8A9Zr33w1p0l800VlG0BmhbKHKsJoxuwQPUbsCvtsor1JRcJO6PyzirL8PK1X4ZLqrq3f8DnfE19atfyW1jB9nhRsKpO4jHHXjOfXFYMVwUPWptacGcnrkKwPTnGHGO3zDOKxRIRVVJvmZ24agvZRR1VtqckTbkYivYPDvxa1Wys10bW0j1jSuhtLwF1Uesb53xn3Uj3Br57SUircdwVrSNXozmr4GM9T6Xl+H/hbx+puvh5cFL0gs2k3bATe/kycLKPbhvY14LrXhy90q6ktL2FoZY2KsjgggjqCDTtO1ee0lWWFyjKQQwOCCPSvofRvHXhnx5bJovxNU+cAEg1eNc3EfoJh/y1T3PzD1PSui0Zr+v6f5+p5TdbCO+8f6/rt6Hy1DA0aScVlH7zB+hr3rxv8ADrVfCl0DtW5sbpd9teQHfBMnqrDv6g4I7ivFruzaGQ5Fc9SnZJrY9rCYmNVtmPzG2B0NFxEqONvQjI/Gr6w+aGHGcEj1qjOhUIO+0Zrgke9T2uf/0/zVopaWvpTyRKTFLikpgNxRilooGGKWlAoIoENFGKWjFIYlFLiigAFOxTaXNMkMUhpc0maQBRRSUAFLSgU6miRtFLgUlUIWlptOoADTTTqTFADaWjFKB3NKwCinDrTRSigCSnAc00VKKRLExSilxS45pkC4qQCmipVHNUjNskVatIvFRxrnmr0Uea2ijknKxNCm7qK6XTg2QhJA7EdqzrS3LsBXpHhjwteaxeRWlnE0kkjBVVRkknsK9TD023ofOY/FQpxbmyPS9Kmu7hYhGZGJAG0cnNfTlh4X8I/DzSVuPHMAutRn2yR6erYaJcfen5wM8EJ971xTnbRvg1Z+XD5d34nZfmfho7HPYdmm9+ifXp876v4kudVupJb2Uu8rFmdySST1JJr05Rjy2e35/wDA/P03+Rp1a1eonT0/r8/y9dvpS38e6ZrM91Z+GkktxHau899IFMqIoACRgKEjUFsAAV5Vr9lYW3heQ6dvimvHllluGO6U28A+6CefmY49zisHSbwaT4F1O6hYi5vp4rNSP4I13s7H67xj3Ga6680qXWNN02C0do7YWY+13MgKokQcs2TwOyjrzX5ZnFOMXKotdbX383/l8j+g8glJ04UmktL2SstdEv1+Z5R4c8LWOk+F7rxDqOBFDKp8s4zIYFycn0LsBjvxnk14Hf6hMdVW+u+Ly4k82TH/ACzVuQv1PU+2PWvc/iD410OSyt9D8OQubC1YASyfKZ5Bkk7P7u7J59vSvmpWkmuTM5LMzFmJ6nnmvLwsZPmnPqerjZxjy06fQ1b7IvEzyAcH8K6bSbZZSygcYIrlN7XM+W7nIrtdDYWt4IpOkvA+td83aNjgpK8uZnd+BLhbS9+xzHG9cpnuQeR/OvoGyh5BFeCWumC11CKZ1/du3Tp8knBIPqrYI9K950V7gWipKpdo/kc/xqw9R3B6gjtXDUd9T2qCsuU6m3IUZJrUt3BPArno5BKwVSK6zT4I0CtIcD3rJXbsjstpdltnOzFed+OGdtMeKP8A1kxESeu5/lz+Gc/hXoeo6lo2nwl726jiA9WGfyrwDxX8QdLkvgliBPHADtfsXPp9B+prr9lJnDOrBaHGeMtPW100ovAVCPyFeKanZv8AZY7kDhxz+PNd94k8YtqVnJbTQ8uCoccdeOlW4o9NvbK3t7dlfy0Mjg9RsH+RVRThucdTlqtpHhDMULLVKQBzkcV6T4j8LSWare26/I6hiPqOa87ZRkr0YdjXXCaktDzalNwdmV8zL3yBViORiRkjHbNNCHscemalUDHI57/41vE5pbGrFcbCruAwT+6AK9l+HHxGuIfEFu2p24uIoxjCHBVF69c545OefpXhls7M2AAccEGu38JpFDr0Dqo2sGxjvlSCP1r38BWnGpFwel9T5bOMHRrYepGtG+jser+P/C1jp+oyXenX1s9tK5dE3HzFD84YYIyOB1ry141ViFbcB0PrW/qLvPLuJzkKDnrwOP0rHMZr2qzUptxR4uApTp0YwqSu0VxxUqk9qjZSDU8Kgnjn1+lY3O7kuSQuScenNa0Nz5e0g81kQowkY4yFB/woMnzcnOPStYzsc1WimtT6H+HfxKfSIJNE1yEajo1yR59pIeATx5kZ/gkHZh16HIp/xF+HFpaWC+K/Cc/9oaJcNhZQMPAx58qZR91x+R6ivD9NlYNkdMHNd74R8d6l4XuZSmLmxu18u7tJuYZ4+6sOxHVWHKnkV6CmnHXqfMVMHOnUdXD7rp/X9fjfyydGgkORhlPWodT2S3KtGoRWRTgfTmu78XWukXF49/4d3mxlPypJzJCx5KPjg47N3HPqK57UNPFlOi3/ABiJMKOpBGea86tDlZ9ZgqjrQvt+h//U/NikpTRmvpjyBKCKWigBlLQaBSGGaXrRxSUxCYpRS0UhAaSlopgIRSYNOFGKLANx3op1JSASkxS0uKoAFLRRQhMKKWkpiDFOpuaUmmIWikzS0AGKXGKUUtIBnWnClxQKAFqQUwc1IOlIkeKdiowaeOeBTM2OFWY0ZzhQSfat210GVIRcXSH5uQg/rXT6ZYPG3nXG22hUZ4HJrza2PhTdoq7PqsDw3XxKU6r5E++/3HEpC6HEilT7itOCPPFdvdXdnd6NdLNEGKYMMhHzBs9PxFcrax5Ne3hZ+1gp23Pj84wv1KvLD817dTrfDekS6jeRWkKFnlYKqgZJJ4AAr65uLjTvgto/9n2RSXxNcR4nlGCLFWH3FP8Az1I+8f4eg5r538M66PBsX9pWoA1VhiByP+PdT/y0H/TQ/wAPp164rnNU165v5GmuJGd2JLMxJJJ7mvoocsI2f9f1/Xn+YYmlUxVX+6v60/z+7o1e1nWZ76V5ZXLFiTkn1rlJ33rnPPSoZLkseagJyM5+tc9Sq5vU9rD4VUklFHX+FvG+qeFhi3SG4gLkS29wgljdWA/hboRtyCMGvqTXLhPGXghw+NPSyjfEMACRbo0yflGRwxI5PavjezS3jlSW9KmI4JQHJbnjp09ye1evW3ifV9Qs3sLNAkc7T7kXhd0p2jP4v1r4fOsMqkeeK17n6lw/inB+zqPysfN+o/6V4gW3GSkWY0x0wOOB7nmuUkgNqjh/vg4Yeles+ItDfSdXimkIVHX5cdWOOfxz1rza/sZYWnYqQCQ/Pua8KnPoe3Xhq2ZtjmU5H8Jx+Br1O0sbeWyjuvMXzImGeeeOT+VeV6crFXiUHLenoK6i10PWLuMPBkIcc57VtK27ZjSbWiVz2xLi21bSfJeVFuYeU5746e4Yf54r1Xwxr0Os2EVwu1L6Jdkino+31/nnsa+WovC+tWTiQ7uRnK56DrXTaLf3ek3BV9wWQhsjghumR9R1rjna2jPXpTlf3kfR93qyQJJOFw6clD1H+P1ry/xB8QPENwDaaWTEDxleuK7m1sF1vTTNOWVlXKuOOv8AnkVxsukrpkpZx5ig8tj+dYqfLqdk4OeiZ5vF4S8U+IZhLc3D5c9ZGP8AKvVND+FGk2kHnapdNK6jJBYKtc3qut6jLfw6TpbCAuPnl/uA/wBcV59rfh/xYuszWwuJ7qN/9XJvY/L1BGDjPY5rphKclduyOCpThTdlFtnoWqaFo8utw2dlEiwWuZJCOQzDoM/zq7DoNqy3N6sKRtMBDCAAMAkDPHck1wtj4V1y1uIFSdzvVfM3f3++DxxXt2h6BfedAl24dEHmkemOFz+P8qiU2nozeNJNXasYniHSUm06RNoHy7QPc8V8w+LtBOj6s8C9DytfbmpWSOqptzhwT+FeEfFjQt8MWpxL/qzhvoa1oT95HJi6V4NrofN67s9K7Dw1of2zUopLuMmLsMZ3HsPfPasixtWuLwR9SMkj6V9CeC7bQ7ea3sdRkVCSXi35AODxz2PtXdVny6HmYaj7R3Kl74SXWIW0m8sYbYPhYLmMbZIXP3C395SeGB7e9eefD+1kh8QLp14MTQTNG6NzhlBBHPoRX2ZrVnY3kXn2JUrs2Pt75HDfga+YtbsIrL4ha5cw/Lt8qRgO0kkSFj/30WNenlM37aPXqcHEVCP1RtaN6f5GFd5Nw4ZdrKSCB04pBEZUPynI5qW6nWeUvtAY9SO59fxqNY5pBmEn6dK+rluz4ukmoq5Tntzwx71B5bRYkHSuhghvbwC2ZS7ocqCOSO4rOuYrmAMsildrYKsKjc3cbe8Mv3jCoiKQzIHfPqfT2rJXOc10t/DFMBcLgeZGrBfwxx+VZaWTGHzgO+AKEmya1lKxoWSlFIHVk4+lQxyFZQM8E4q9Ipto224AwFLfQVnQRb7+LcfkyGYjso61vKVoo5I0m6jaNrSJZbW9knYD7ODh1bo/PA+o61U1i2eeZ7uNjIk33G7/AEPoRVS6vRdXMjRAiJSRGBx1PXHrW3Dcw20KQzAkFfmH90/3h71MHzR975G9VJT5aW278/66H//V/NiiiivqDxgxS0UUgGYOaUClxQfWkMSim5ozQA6iiigAo6UZooAKWikpgLikxxS0UCEopSKQii4BSikxSj3piFpKDRjvQAmO9HNLS4pgJil2mlpeaBCU4UYpaQC4NJipBR1oENFOoHFKKQgrQ054472KSYZRWBOapKKmC0NXTQoz5JKXY9BfxNqUg+yxKoQnrgE/nWs2o6fDZhbphJI3Jxyx/wAK8zjLgYBOKuxrk1x0MBGDvJ3PosdxLVqw5aa5ToZb1r5ljVRHEp+VR/X3rqrPSjY6V/b92F8ov5duh6ySAZJx/dTufXArL8L6MNRvVW5Jjtox5k8uOEjXqfr2A7nAq/4t1pdRvsWqeTZwKIraHORHEvQe5PVj3JNfUUoqEOZr0PyzF1p4iv7NO/d/p6v8vkYc19JK7SSNlmJJJ71Wa4J71QMmTTGY5rF1GztjQSWiLpkNXoj5sR9TWWMEAev6VetnY3MMadMgfnRGWppKlZE9rateTeWkiR46mRgoA+prvxrWlaPox0nTv9Kk3q9xc8jJPACDrtXHXuTXC3MCWkzQzEbhnIHJz6GqiyJETjJ3DB+lctejGsrT27Ho4atLDu8NG+p1niGFtR0YXv3mtWDBicnY/wD+uuA1pDLawpGC3dnI6n29h0r1PwsltPoGrzanJsiWAQwqeskjsCAP90A89uKwLazM8Utoyb0X5o37DHXP1FfF4uhKnUbitEfdYStGtTSbs3/X/APK9FtXTUJBj7q7x6YBwf511trqd6L0abpJ8tifvMOnrV/wvoTN4xttPcgfaRNGqt0JKEgZ9CQPpXbL4Q8mzN/5LRyGXH+1xnNefOrFPU9CjQk46HntzL40g1N7BJZWZD+72gYxwc7cHIIrr4LbUb6wkfU4DFcQqrbgMK+euPcHqK7XTdFvZiCVMa4xuY5bFb93pUVvbrAuSWPOaUqieyOqNBwWsrnovgi3J8NRJNyXhAbNUm0vZLLEyB43BGD7/wBRXa6LbC1sFiwBiNf1AquVTzDnqKweyaO6K6M8vu/CBacyIqoWO4vtzk4A/kKuW/hPUGxiSIDpnbzXrlnFHcRFWA4p7WKR8oMYp20uXzPY4nTvCsdv+9mbzH65Nbi6abZWd1w79fYDoPwrftSwPzLmqWoXBLGqdkjJ3b1OZngAJP415l44tluNHuIHGfkOK9NuZgc1534jVp7aYDkbSKuBx1eqPm3wJpSXviZYJPu4PPvnP8ga+nIvAWn3WoNZJIo+RGjPdc8j8M9a8i8AaWlrq1zeS5Xa6gH6E5r6H0sXe9r+4CAOW2bDukcdFH+yAK3rTTmc+Dp8sGyDRkaBb6ykxJsh2kjpuPAH1r5r1p5JvEniK8lOBLqMqD/dVmA/LAr6K8R6pb+FdEl1ifbF5JzFD3muG+7n1x/LmvmZjILOJrpi006mZz6szHOfrivqMlpW5ptbHyvEtdN06UXuZwVgcipFYg725I6ClUkfSrAKDawXcR1FfTWPkLkQv7uNywlZS3OQcGtP7bdyp9oyJzjayuNwI6VWNms67iBCB/eNWbG3dS8aOhVuD83Ix3FLT7R0RVV/wy1eeRqmmC7s41ga0QRvEDk47MM+9ZaRm1t4LqY7mKllX1weCa6rSLO0XWHt7hsLJC5cNwDgZ5x6niuMvpZJ5HlI2ruIVeyqOgFK1nys0b54qt1f5oZE76hIYHOSeR6Cr11EtjokZbAuLhmXHcIp/rVPToJJLhEhzvlOxcdcnivRPElrolm6jU38y6t0WGOCIfLuUcsx9/alNppIvDU5e/O/T+n9xwuiaYrTLLeZjt4zl5COAapX1zbvdSCLLqD8o6AD3963Ly5v7m0FuWWOLOccAAe3vXP29kk8jIGwiDLN2pyT5by0RzpRUvZUdZP+v6uf/9b82KAKdiivqDxhtFBpKQxaQ9KWloAjpcU8AU00gEFLSUtABRRS4oAKSlopiEooooGKKKSloEH0opKKYhRS0lFAhcU8DuaQCngUwExRin4pcUCuNpRSkUuKAuFLRilpANp4FNxzUgoJY9Vqwo9ajSr8UW9ciqSOeTFiTmtqzsmldQoJLcDHNVLe3LMBXv3ws8ORQR3vjTVEH2PREWVFYfLNdMcQR+43Dc3+yprvoUuZnh47FqjByZl3F3c+FtAm8HzwKk9wUmuWYfvFIGUj9gAcsPX6V5FfyEyke1dX4n1251XUZ7/UGMs88jSPJ3LMck/nXKyxi5QTxOGIyGX+L8vSunETv7q6HLluGtF1JfE9X6lCM7mxUsmW+YDioUG0sSPujP8ASrFqWmcxnqRgVxJ9D2+XQtWTJKHWU42oWHHUjtWpY2WyI6lO6oFICKxwWY9wPQYpujQxxGe7nhEqRIU2twCzcDp6darX88jAee+5+vHQew+gpq7N7KMYze/9al+4Xy8MCJC+cnsT3rJZgXyB05pyy74OOq1BnL5HWtpHDDc6B9VurqzEMpG2PkBRjA7dK2dO1VdP0qWOEhppyqk/3FHP5k/lXNxRvLbttXnKqf1odljTyxzXHOjGa5Wj1qdWVN+0T6HqfhKGOHW/D/jG3Ac6ZqkD3CHnEW8bsj0K7q+vPjR4T0fTb5JNLXyvOO6WIfdVxxkflXwp4c1eXTHYKcxyMA6+o/z0r7z8RTt4q8G6N4ic75JbZFdx/E6DaW/4EAD+Nfn2b4d4eqpL4W9D9DybELE07N+8lqeM2trhRuFUJrCfUNYs9NtRukup44UHq0jBR/OuqWIxjawqPQ9R0zSPFMGr6ixX+z45bqEDqZo1/d/kTu/CuDn0uew49Ed/eWAstUvdNtj5i20jRAjv5fBP6Vy9zE/mbl49a4Oz+JqtLPcWtwJdzvucHnLE5z6Vyl3458YyXLy6Jpv2yNGwxZwuR32j0961i7pJBLR3PbLC9eGcxMO2QfauiV1l5zXlvhvWbzXbyOSW3aIxgmTPQEj7ue5r0cQuG3KePSmnpcJKzLbOkScCua1CbeSa3Jht4Nc5e8miTvoc9+phTsSOelYd7aebE2O4roGjZvcUww7l2itIs5amup59p1rp+k7BqDCGFpcyMeBzXoV94j8N6Bp0mom4j+zRJuJHbH0rzbxlpE2qxR6dE2Nz7z/wHp/Osm+8EXFr8O9Ykk+dhAxA/wB0Z/pW0Ic89zF1XSp3SPIfHXxBuPiPr0DW4MFhaZW3iPcsRukb3OBj0H41tatEYJo7Z+scUeD7Mgb+ZNeNaUhZFmXgg4H1Ne4apOt20e7/AFkKLEfcJwDn2HFfoOWpKlJeh+XZrKUsRCXTX79DDRdvJqcSYGeDj2pPLwwB71E6EHFekcdxvmM7fvDkHio/LZWIHGO9ShMnFWZomRBkctz/AIUPYqmne56D4ca2vtDvL6SHdNYRiPzR1Ids8/lXASwG8mRLfneN30zXqPgqxufsC6YQyrqbgyAdDGOAT/MV65pXwc8MaJBJqXifWLeJOPLhJwzDtkdcVhGUVec3ZI+iq0atWFKnSjdv9X1PGdD8NLoVsuu3gLzSKRZp23dDIfUL29646/ktLaV7i6b7RcEnA7L/APXr2W/1Pw9qk4trq+eGCAGJGHO2NeyKBwCa4DUU8JW8khsIpLxl5V5PlXHqc0/rdCK5o6t7eRtUybFzSpcyUI6t3td/5JdDibHT5fEV2FjHkjuzHCADnvSXsdtHB9kik8uMdWxlm9/8KTWPEr3BEShAiABUjG1Bjv7muOmvbiTIZyB6CudynV1krI5ZfVcInTpvml3W3yP/1/zaFLSUtfUHjhikIoooAbilopDxQApptGaKBXClpKWgLhilpKM0CFpKM0UAJRilNFAwpaKWgkbRS0UDCiinUxCipAKYKlWgTHCkp1JTsIKMUtJSsAnenUlLmgdwx6VIqk0gHpUqHafWkQ2TRROx2rzmtG3RFb5ifwqspO3d68Vbtky3NbxRx1JWR2Ph+1N7epEkQYscAV9NfE2a18IeGtN+HtqqrNbILvUNpxm7mUHaf+uaYX65rzr4K22mW+uS+IdWUNaaJA99Ip6O0eBEn/ApCo+ma47xh4judc1i61G8kMklxK0jsepLHJ/nXt02oQufDYlTxWKUPsxOOv088sYiAeuCeaxF822lEgyrDnNWppFcnAzSx3ESLsuF3r1C9/z7V5s3dn19GKSS2L7xQTWb3MOcYXt0bPzD/Cs9RJB+8Cgg9xW7p9/pkEMkZiJEowVLEj6/WtFNO0rUgy2crRR46yevbP40k+rOqVJytyNPy/yHIts3h5Z94GZi8vPPAwq49zzXH3B8yRnA4zXbT+H7ux8PzmdBiNw6uDkFema46dNijnlwG/ChO6LxFOSlHm7IghJDgdjUhTa1FvGXJA9M1YPMmAOpovpYxUOpo6fKYrS6ZlJLKqqfQk5/lUEcLSngVsXdlFa20EEsyqxAeQDkgnoPwH61W8yFAEts9SNx9KmLvsddWk1yxm9kCbYsBRwv86+yvgB4gsfEfg3UfA9/LtvbGX7VaKx+/FJgMq/7rjOP9qviqWYsx21f068u9MuYr6xme3njO5JI2KsD7EVwZhgli6LpPfp6nZgMc8LWVWK06+h9x63o8tuPNUEDkGvGfEWnXN3MDCT8uenvX1P4S1KH4g+DbHxCqr5lxHsuFH8NxH8sgx2yfmHsa838Sxadokm2QAM8jfgAcV+Xw5qc3SqLVaH6nKUasFVg9HqfPFr8P2ZDdNvjaRwDjjKn1r03w1pFlYTzaSFLAjcC3JPrzUfjnx9o2hW0ek6UizXTAPNMT8sY6hV9/U15RJ8TZl/f27rHKeCU+Yke3Wu6m29RKlfqfTFtaR2q7YwAPQVdFwE4Y18w2nxL8Vyn9yssgz/Egxj8q2IfEXxB1+dLSygjiOfmlfoo75Arpb8jOdCaXMe+XE+/7prHuBkZNQ6at9DbINQIMgHJHQmm3FwA2BzXHe7MWtCNgEXNUVmVXqaebK4HSsSWcIcVopWMHG4XMSy6ipHZf5muyFglz4Y1C1cZEkMgx9VNc5p6LPM8o52gLn9a9F05EazaN+AQQa7MPrVuceJ0pWPzG0NVGpJZSA7VbY31JxXsWsWMunajLbyA7lP557157q2jz6b4ku1gU480yLj0yf8ACvWvEFyt+ttLJ8twsEYf0fCgBgfcda/QstadF330Py3NeaGKgls00/XQ5qMF8blyueaSSBnmc44BNPjOw9SPpW4xVrFbnZ95ijN/exz+demjm3TsYVpaSXFykKDljj8O9dzpvhE3ROraoxhs0JCBuC4X+Q96634feG1kz4i1KMR2UWQNw++SOf0q94r1658ZXUWnafFHZ2EB8tFXgBR3J6knrUS00W7PWwtFcrq1fhWrZzR8W30F3s8PrtKLsEuOQo4+X0FcXf689xct9pka5mY4JJ+XP171qeJZrTTXOiaVMrKvE0y/xH+6PYVxVuluLpQrbiOQT0zUTw63qO7/AARrDN6jtHDLli+r3f8Al5Iiu9QuTKwiYIoPAAqgmoXUZO99ykEFT3FQXBZpGLdSTVQihwja1jzJYurzOTk/vLJhs7nfJG/k4Gdrc/lVF4YEHzsWPGNo4/OlU7T7Hg1CxKH5TWbQueMtWj//0PzapKXFIRX1R4wUtIKWgLhSGlpDRYQ2ilNApWAKSnUGmIbRThRilYYfSkpaOaQhDQKKCKBi0UlOApiExS4p1LjNAEeKcKdil20AKBmpBTQKdTExeaWkpc0xCUUtOoAbigCnUCkBIoJ4FWo7dmIAHJquuRzVmNmBBXrTRlJlpUITaOgbn8qtR/IcUyGaCJs3A3A9QP51MvlSEJbElieAfftW0Wc04X2PRbLUf7O8LyWkDYl1KTzJB6xw8IPxcsfwFcVd3G9yCec81blYvqsVtnHklIhngfLwfzOTWDOWWVkbqCQfwrqqT+z0R5lCgknUtq3f+vkPyeoquc9TSK5BzUrjdEXXp0+lYNndGI9CVQkelWbO4dGMTkhX4+h7GmQ7EhCsOcZz9eaAqk5U80J21RbjfRnZ6HftFqK22psZLZztdc/wnt/hVDxNaW1jqbRWTGS3wPKY9So9ayPKkUeZ0I/rXd22h3XiaLTrW1CrJKdrO5wqjuST6CqTt7qWjOxQlWg1J3lHb0OUsLGa5tJJbdSzFgnHYdSc1rWUWn6ckk95mWcIfKC9FfsT64FX9XvbbTVTRdJI8qDcHlHWQk/eP9PauO3F26lifWstZehvNQw7XWS+5P8AUneRp5DI3zMTnJq2iCOEMx5IpkERHytwSwX8asXX7yZt2FA+VVHoOK3VlocDTlebKijzHCIOvArQKhWIHzY4zUy2y2qh2+YuvGONuf61WkmUL5cYwB+pppEu0dG9T6f/AGb/ABvFpOtT+ENSl2W+q4e3yeFukHA9vMX5fqBXrHxn0NpZIZoV2xTqRuHYnrXwZZyzxTJNAxR42DKynBBByCD6g194eCPGtr8V/C50e/ZRrNogMinjzMcCRfr/ABDsa+Cz7AuE1jaa06/5n3uQY5Th9TqPXp/kfJx+GzLNcX+qXUlzEnKoTjJ/+tTbPT9JtgpECIwOQSOa+gNf0W6tka1kQrjINcdbeGY5Dh0z7mvBhWcj7SlP2KslqZemxR3qJEFGwegxmvS9KsIbOPMa7ai0vw9FDgxgA11DWXlL83atveZlXxLn8Ri3ErMdo6VizA7s9K6GYRxKWJzXCatrUVuTkgYrO3U85u7sWridIhlzXHT3017c/ZrMZJOC3YVi3WsT6nJ5cBKp0J9a7Lw9pyW6hiPmNZXbdkbcqSuzqNJtfsVsEJyT1PvXW2tyUhZOtYABCg9AKtWz4NehS91o8+uuZHn2t/D1NTSbWYY9ptXAl/65yHAb8GI/OvItUtpY3S2HzrCoVW77R0r7a8KtZ3l9Pot+P9G1GB7eQ+gcYBHupwR9K+R9b8N6nous3eiX4Pn2czRP6fKeCPYjkexr9Oy5xeHUY7n49mamsdJ1NrJo4XyyDtIxXqvgDR4dagksr9f9HEoIDdNxGM59awotKhaWOOcebIwACr0B9zXp3nafoWhi3zidslNnHPqfxr0bci5mVhYe1qci2J/HOuac4g8PaMwSxsU2sU4DH+Jj/IVwlzdwWuiTX0UXlmNfLjz1LPxk/hzWXNIsUe0Auc7m9z6VW8QES6ZFbqxaU/vXUdgMjH4daKMHBOrL4mb47Equ1g6PwQ/F9bnnEzFiXPJPJqG3H75WPQHJqy6VGE2nJrNo4FOzIZ4kbLL9cVnPGB0r0Lwho1nqD3N9qb4trNQSnd2boK6LUGsTZtNZWcOxeo25ryq+Pp0Z+yerPr8u4axOYUPrcGox6X6niLKc8VFIldez6TeS7ZYTbOT95On5Vi6pp89qxbh4ieHXp/8AWroo4mnWXuM8jH5RisC/30dO61R//9H82qKKDX1Z4wClNJRQIKDSUtIQYpKXikouAuOaSjNIKVxjqKKUUAAFGKdSUhiYoxTqSgQ3FKM07ilAoAMCloAp+KZNxMUuKcOlO4qhDaKO9LQITmilpaBiU6kpaBCU9RTQKmQGkIeBnpUv3Fz3PSmA9qCcmmiWOAzXRaHCj3qPJ92ENM30jUt/TFc8g5rq9JQR6bqF03aJIl+sjjP/AI6propfEebinam0uun36EAu1lVhMuSWBEn8Q55pmoQRrPvgbesnI+ves0uw4Xoa2dOkt3iktplyT80Z9GH9KhvW7O6muePJ1M0RDLbuNoqeyjVhMZjhUTf9SCMD8c0ke8bi/wAw6EfWtCK3VoZ2hbjYMoevBBx79KomMb6oyZJGlbc3WlUkdKft6mkApmfmbmlrHcSG1lbG8HB9Gxx+dd/dp/Y3h6yWUkSOHdh7DAA/EmvPtJs5Lu+gt48je4yfQdzXqXxGa0nvY9O0lWkjtEjt92OrxrmQ/wDfbVDvKSgj2sO/Z0Z4h7rT+vQ8qmdpMt/ePJ9atWVpyJZOnUD6Vv6X4aur+aNJisMCsBLK33UB9a2l+waXPm2g+1EqRufpzwCB7da6bNS5banlqDnD20mlHu/07mGbZra0LPFme4GYwfvKv97H+12qs0bacCJk3TuOAf4M9/rWpc387S+dJOOOikZP0zVVr6QN5zt5jnkZ5+lUqc/tEzrUL2pt6bafj6mdHHO5Lt+Z4oFsexHvzV2a6W4YeaAH746Uqxb+HxjtjrVWZz+50ZWxtG2LkdzW54d1u/8ADOqwa1pkzRXNuwZGX26g+oPcVlmJcEk7QvY1HlRwvPvUTgpLlktGONRxanHSx+h3h7xN4f8Aih4eOuQxiK6jGy7g7xy46j/ZbqD+FcTe/ZornyoQAFr5S8J+LdW8JaiL7TJNoYbJYz92RD1Vh/I9q9e0TWNS8XXs0egQPNMkRneLPIQEAkeuCRX5tj8rnhJupTXufkfp+WZtTxdNU6j9/wDP0PSUv0tpOTVW/wDEEWCGYCvP/FUPinw3ZRahq9o8MEwyjD5gfy6V41f+Lr26ysQK57mvNhV5loerUhy/Eeu+IfGNvaxMqvljXksuo3Wr3BZidmelYVpZ3up3IeVi2eua9K03RorZAMc4q7XOdPUbo9md65GAK9S06LOB0FclaQqj4A6V2VgyriqhHUqT0Nh+VwO1QKwjOc1OWBXpVFoZ53EFshllfhUXkk1vZt6HM3Zal+y1SS2vFniPIIxXtbad4V1jVLXxXr0EYcwoLkSKMyGPhWOeg29fXFcDpGgWHhOwfXPEkyebEpkbef3cI9/U18d/Fj4133jG8fTdDd7bS42xkHDzkdz6L6D86+0y5TowftOp8DnFGni5RdPeN9fU+itQl+FsXjfUrbSb4GCeTNuYsMsZcZZeeyNkD2rifEFo9rrk9tqHyi3IVcdGGMqw9iOa+RLPUZ4J1nRiCpB4r6y0nXrf4i+G44oP+Qxp0e3Z3nhHUD1ZOo9q+yoyp4imuVe9H8UfBzeIyub5p81Oejenuvv6Pby0OfA+3XqWdtwi/MzHpgc5rj7udv7RckkjcVGfTpXYbRYWU0nKyN8v59q4+5i2OJm6sMn6mlUvuzppJQVkZLhSx+Xp6VWkCYOBjir0gKtuXoapSLg1iaSepPY3z21tcWiHHnAEfUUmi65dWtyYsbw3DI3Qis5sCoXXc3mA7WHQivAxuAc5+2p7n3uQ8QrD0vqdd+70+fQ9L/s3RdTUICIbg87W4INVLfwvqOnuxulD2znDA9GFeZXNzqJcO7liOhHWtG31/V2UQySuyjsTXkNNNaWaPvKVejOLcmnF7p6n/9L82qKKK+pueOFFFFFxBSU7FLQIbTafSUAJikp1GKQxBTqSlxxQIWlpvIpwFABSgUopwpiGYpwFOxRinYVwFPwKRRS0xCilxSUUCDHpSClzQKADFFOoIoAbQKdilC0AOUVOoFRqMVKKCROlAFLjmnFcGmZseoroo38rQXTvNcjP0jQ/1esBAScCtV/MNpFHjgF2/PA/pW8Ha5xVouXKvMoZ55rR0tC+o26jndIo/M1Q2HOO9dX4btEkFxfuDizjLjH95uBn8azkd1CN5pIp6osVndzwW7Bh5hJI6DrgCs+2nkjmEg/H3zSyqz/vG6uSxpsaN94CqsEpXl7pqz2ISNbiMfupeQewYdRVJY8tkV1cWmXFx4aS8jOVW4KlB1AwPm+meK9o+G3wVu9VtpPE/ixTZ6PaqHbeMPKeyge/8vaiUlGPMzrpYSVaoqdNdvxOA8J6QbDTH8T3o8sIQIdw4Y9QPxP6CrFt4c1jXdSSCwVmYjcx6LlvmZmNdp4n8SeHri/jtTZt9ktTiK0jYhTjjLHuT7Vi638Q7owrpmkRxabbD/ljbrl8f7btlifxrlpV2pc0I3b/AAPpcVl9KFFUcRPkit+rf9f0xb7Tr4WX9iWCbYYm3OWYAySjILn8OAOwrib7w/q1p8gCc8kK2Tz61Uk1a5klO3cSBlmdiev5Cqb6rc7t0b4Y9/au1e1jorfqeDWlgavvSctNEkkkkTjRb2DD3UTqW+6MdavLpocNK7CNgPkVuMmoE8QalIyNNIZAnTnOOn+FWbuW21Nmu2AhZzwFPAP0NbKrKOko/qee8JQqJyozbfZ2X+ZnyWDWvMoO4/xdqqOecIeK2beO7VdrMJF7d8fgalOmPOu8JtPv0NapRlrFnDL2kHyzhb7zA3PxuOacoYmtaTT2t/8AXAKTg4J9ehoaExKHyDnv2qbk+ye70KaxkfWvTvhRrx8N+OtKvpn2W8kwt5/+uU48ts/TOfwrzwbMcZJPU1PbozSqqKzMxAULyST0wB3rnr0o1acqc9mrG9Go6NSNSG6Z+i/jrTLe7+Hes6NNGJJrJi8eefl9q/PuLQXlmxjHNfo3bjUNQ0TSZtYhMEupWKRXcb43CUrtO70O4ZI7V8cazYroGtXWmTLgxOQufTNfjdBeznKnLofts7Vqcai66/ec7Y6bFZgADmugVRtyeOKqQASHNXmGAFr0Uzz3Gw+0jHU10lsMD0rJt4wq5xXe+GfCt9rzCaTMFmp5kPVvZf8AGumjTlUfLFHNXqKnG8mRaZp99rNwLSwTef4m/hUepNem2unaV4Vt2ZXVrnaTLO3AUDk49AK0HnsNAsv7O0eMR+pHJJ9Se9fEXx0+LE17PL4M0Kf92pK30yH77f8APIH0H8WOp4r6nD4WNFc0tWfK4nFSq+6tEcx8aPi9c+NL59C0eQro9s+Nw4Nw4/iP+yP4R+NeAFz0oLDoKQCu27Z5zRNBOI2zjI7ivWvBHiXSdJ1CC+WSS0uImBV1PGa8hAFWrfaHBNeng8XLDzUkk/U8nH4KGKpunNtX7H3ZrOgQ+N7Bde8OSRvOAZLi2QgbyeS6D19V/KvGLhcu8bDGzIHtiuE8EeJx/bNvY3M8sdhu+dYnKGX2LAghfoRmvpe60bwbq8/lWwl02VxlZMmWJie7Kx3fiGr66FL65F1sOtOqPzKWInk9T6rjJOUd07bLs+/3HhUq46VRkBr1XVPhr4nska4ggF9AORLanzBj/d+8Pyrz6eykhYpIpVh1Vhgj8DXnSpSi7NHt0MbRrrmozT9GYDr6VEUJ4rSePmozH2ArJxOvmMsx1VlBHSt65gWKMHuR0rGlFRKC6o1hWlb3Wf/T/Nqikpa+mPIEpwpvWlBpgOpDS0maYhKWjrS4oEN5op1JimAUopMU4UCD60tFOFOwhvFLnFLikIoEOzTx0qNakpiHUUUUwENHWlAp2MUhDaWinYpgIKcKAKeAaYhuKUCn7aeFosIQCpMU9VxStiiwDACWGKnZfnI9KktomZt+OF5q5FCpYl+e5qlG5jOVkNtYGLB8cDpnvWjOpjjTd83B/U0ikyONowBwAK6q98OXUWjafqLD5LkS4Puj4P8AOuqFNtOx5tbExhKMX1f6M4uJfMbpgdzXfeFX82w1WyiVT5sSjnuQ3H061yxtJ55FtbVCzdMDvXdaRY22jW2y9YCRzudh0X2HrWTg90ethZ3lZ7HEJZ3d3N9mjtneUHG2NSWB9Mc1694X+C3ifxFGJo1FvGBmXzSNyD88fmRSQ+NxZER6Mnmy5BLyAckew6/jVfUfGetzK7anftFv/gjPTPP3RxXNWrNe7QV2fRYHLaVvaY+pyx/P9T3Hw7F8N/CKw2N9H9ourI7SxIyxY/NyMj/PWr3xU8UX+oaDbtpd2E053KwQJxuHIzgfrnnNfJiXqS3YSORyxPDMepPb8a9W8bXr2nh3RXjGzZYmVU7bmkZAfrnmuNKc37Or1PpHXw9ODxGF0UP8nbfr5nl2oSXMMzW9qPMkP+skHJz3A/xqC2tEtbV7+9UjbwB3LHtUWlPcTXKhRg5zkEg+tT3Oowm4eKMs0e7+L5s4r26UPZR5ktD83xdeOLq+9N38/wCtDCeeWXdjhSckDpUABremtZpIzc2/zR5xjuDWYYnPVaS1Oaa5Xa5EjEVbhYnKtnB/nUKx84PWpgu2qsZ8zRdhkeM8NwRWqL2SaEWjuyqDlT2yfWsEGnqxHANCSfQpVZR0T07Gg32iFzljnpQjSk55NNSbnL9G610ehaHq/iPUYNI0SF7q6uG2xxoOT6k9gB1JPAFU5WV2SoJv3Stp2m3eqXsNhY28k9xOwSOKMZZmPYD/ADivqDw14T0b4dwC+vQl3rhXmQHdFa+qx9mf1ft0X1PSaF4OsPh1pbQxMtzq8qbbq9XogPWKH0X+83VvpxXn3ie9kgtZrknhQQK+BzfNJ1b4fDuy6vv/AMA/R8kyenSticUrvou3r5ntvgjxMniLw/qVuXLT6XcLMMnJ2TD+jKfzryX4sWkF7rMGsW3S6jBbH94da4L4LeLY9P8AHE9levtg1e2kt2JPAdSHjP5gj8a63xHOzPJZZz5UpKn+dfH+xdOpofYKsqsG/M5C0iaPAq7HDPd3kdrbI0sjthUQZZj6ADmtfRdDv9WulhgQiMY8yU8JGO5Y/wBOpr6V8IaB4Z0GwF5obC6mlGJLtxiQ+qqP+Wa+w5Pc17GGoSrytHQ8nFYiFBcz1Zwnh/4c/Zwl54hI+XnyAcgf7xHX6Cux1HVI4I/s9qAqqMADpU+s6iT+7SvMPF/iSx8I6BdeIdTYbIVOxM8ySH7qD3Jr7KhQhRjyxPjcRXnWlzTPMvjT8Sv+ES0g6bp0n/E2v1ITHWGM8Fz7novvz2r4NZmYl2JLMcknkk1q+Idf1DxPrFxreqSGSe4bcfRR2VfQAcCsatXK7OSwuc9KcCaaOafQiWKM0yeQgiBOpGWPoPT8akLCNDKei/qewqrGuAXblm5P1pt9BW6mpZT/AGadZQdu3kV7hp/j/TGsYYb15PNiGMrjp6V8+EkmrtuHdgBXtZfmdbCXjS6ng5llNDGpOv0PqzSPi6NLKrpnmEj1b+nSu+h+Jll4lRYfEWkQXitxuKYcfRhgg18maRapG4eU8V6NZa9a2gCyXCxqOuOTX3mFxH1iPNikkfluY5DhqU28LF83dN3/AAPcZfh74M15fN0u5uNLkboko82PP1+8Pzrl9T+EPivSlNxawLqMQ5D2x3HH+6cN+WayLH4n+G9NUZM0zj/awM10tp+0Xp2njFpalSO4YjNRiaGEWtOor+p4VF57Rly06TnH+8v1un9541qFrdQztBdRvFIOCjqVYfgeaoDSrib5guAe5r3ub9onQtY+TWtLgvB6Sxq/64z+tV5fF/wg8ToIprCfTJOge2chR/wA5H6V5H1eMnpJP0Z9QsyxdOCdfCyj36/kf//U/Nqmk07FNIr6Y8lAKUUgp1AMXNGKdiiqJEpaKKYhKKQ9aKAsLThTetSqOKBMMUoGKcBTsVRJHRin4pcUxEeMU4U7FGKYhB6U8Cm4pwoAXNHWnAU4LQK4wCngU4LTsU7E3ALTgtPVamWM1aiZuRDtNPRCatLCSasMkUY5PPoK0UCPaIokHOxRkmrkFixb96ce3eprWOW5cQ2q4J79/wA66A2BtozHEN7/AMbVrGlfVGUq1nZuxnfuIx5JBRCO3WrH2WIAJE4YHn0/PNSf2VfTzRSNCzIw6gZHHbitK08P6jqM5bYYYlP3n4FawpyeiicletCK5nLYrwWjQlWI69B1r3ybRjq3w10QQtsmt7q9R0xlyrCJxgfnXEWmh22kW63c+Zc8Kzd8ddorUu/EsreHpbOxPlrHOrMQeTvQg8+nyivRjSVJfvPuPBq3xbjKj0e5gz3OkaNpzwwx7rt+46KPc9yf0rkJneQm41F9qD+Ecn8qo3d/uYiP5n/vnoPpWVeysSIQxIXrnuTXk1Xzb7H1eHmqUXyb9/8AIluNRkmXZEBCnovX8TT9L825u4rUEv5jBQD6npWRjNa+koRdpIONnzZ9MVj6GsJuU05s0IbZl1WKJ+PLmUH65r2n4g2bQ6Np1rLKssiWMBAU5I8yRn28dwMGvJQ7yX0Eu3hvnOPXGa3fEdzc29zGHcl0cY56CNQo/mahQSqRfZHrxrNYStd2Ta/r8TMtS1rplzcRDBBCbvdga5gZHWu0WUXelTQoNoYF/qw6/jXImPt1r0KmysfLRXK3ct21w4iMQcrg71+ta8d613bbBEhkQEkkcsM/zrn0Ug5Fadq/lyhz91ck1CNFK2gpuY+nlhDjBK9f1qNo3GG3bwehFWLqBEbfENyNyD/Sq6lozlSQaTRPO9pCeU+MmmhSDVkPvGWGaUrkcU0iWyextpr25isrZd8s8ixovqzkKB+JNfob8OPBuh+AfD0kGmN5+rTgLf3bLg4PSKL0j457tjJr4D8OT/Y9f067zxDdwSH/AIDIpr9KGwNNZEXDxzPux3yBtz+Rr5zNas4yhSWzvf5H1GS0oTU6st1a3zON1cG5kMA6d6+ffidILa0FrGcFzivoySLMhlPAPrXzH8W5RE0ty5xHbkknsMg18xUor4j7eNZ2sjwLTtQMPiuyjjbDLLxj0AOa+ufD+lprt/bwXTHy3YvIw67EBZse5AwPevjLwdbS3usnVZlIwGI/2VPAr7s+Fqq09qSQTJbyDn/d/wDrVyzgpVIxLozlGlOZ6GtqssQtLaIRwRjCRpwB/nuep71h6HJLpGpTaW7/ACzZKqDwGXn9RXdxlIZGSIFi3XFeceNY7qyu4NRs0KPuBB9xzzXuSp+zanHoeIp86cH1OkmUszSS4CoMkngDHWvzv+NvxHbxpr5sNPkJ0qwYpCB0kfo0h+vRfb61798evirBp3hmDw/oM/8ApmsRb52U/NDAeCvszkEfQH1r4Tc7uTXrOV1oeM1rZjkA6U+ol61OBgUIljc0q9aY2FG5jgVELh3+W3Td7ngUOVhWH3TfNHCOn3z/ACFIu5/u09Im3GSc7mOOnAwKWWfyABHwzdAKXmw8kATJq5FMIOlVATtGetQlj0rSM+XVEShzbmpLqk7cBiKqG7lY5LE1U60nIpyrTluxKjCOyLgmY9+tWogGP7x9orJDGrCA9+9ONW25MqV9jqLTUdKsulsbiT/bOF/IV1Ft8RNRtI/Li8m1QdEhhUt+LEcfrXmBfH3T+NQMxFd9PMq1P+G7emn/AATy62U4et/Gjzeuv56H/9X83KCKWgivqDxxtKBS4pcUAAoNN5pwpiEopaSgYhFNp9JSAcvpUq1EKkWmSyUU/FMBpwq0QLSYpaKYhtFKaZmgQ6lFR09aAuSZp45qIVKtBLJFFTqtRrU64rRGUmSKgq4qqoyagiGT7VMRzkn6VvFHLJ6jGLdqWG1eZvb1qZQD0q9H8i1vGN9yJTtsXI7hNNhMduPnbqx61HA0903lkFix7VHBbtcS4xkmukgntNJG2LEk5HJ7LXbCnz6ydkefVrez+BXkzqdEt30y3xLIVYnO3PAHvU93rK+YLaMgk9fYd686utVnu5CWciMdhxmrej2l9qshS1iaV5DtUJ2UdST2A7k8V0SxUIR5YKyR58cBUrVFKq7t9DX1jX5b5hCjHyowFUHoAKpWMvn2V/b+sSyL7mNxn/x0mtK78F6mo3yXNpH/ALBm5z7kKV/WsmHSdX0y5RryBkgkzEZUIeMhwV++uV79M5ryIYqNad1K59BjMur4WhyypOEVrqmvM5yRlBJxnFUpmZ5CzdSatzqVJQ9R1+tVTyayluKm9ByKCcVr2ytFGJFGAWxn6c1lIOfWt21ie4kjtRwWI/LiovbU6qcW9EdTpNmU0qfUJ/u52QcdW7/hVfxCrSC2umH+tj3ficZ/Wr2u6ow0630q1/d28GVVfc/eP1JH5Uy2VdQ0yQucvbKGRT3H8WPzzRSi7876np4icfZywsN4r731M2xnkitJI4xhyCyn+77is51STLg49RWnZMmWnlOBgrx33VnTwGB2QAgg9665XsfPJorbcGpuVjwDyaTLFc4FNBJ4NQJl6OWQruB46EVJJDEe5Bx371VjO0YqwBvQAHmqRLZGVKcUISeK6fw34U13xVefYtGtWmYffk+7HGPV3PyqPrX0N4X+EOg6RNHJqLrrF9nO0cWsWOpweXA9TgH0rGrWjT3Z2YbBVcQ/cWnc8Q8NeD7i+t5fEWrbrPRrFfOuLhvlLKvISLP3mY8DtX3Db63byTwT5KQX4XaG5x5gDR/jyB+NfFf7QPxBivGXwPosw+yWxLXDpx5kmMc44AHYdq9R1u+v5tE0PQ9JZpL66srYKB/yzUQpvkb2X9SQK+QzCtKrKMux9tl+HhhlOnHW+7PoO+jljV+OnGO+ScV8rfHe1vLyaz8M6bA0kkrC5uCvZVBCgn3JP5V9K6Lb3osdMstRmkkltbVGnklOXYjOwuf7xXBNeFtqUfiDXbzVAd6SzFY/+uaHav5gZ/GuDEVEoJo9ihTc5NSPNvDvgu60+0UyrtB5cn+Qr37wZdQaXqmkR3Knyd6pJtOCFkBT9M5rL1BkEawgYGMYFer/AA5+HCazbt4u8Q7odLslLxJnDXDRDJOeyKRye54HevHXM56HrT5KdN32PQ7hbaDKwExoOu7Ga8O+J3jmw0LRbyfcGWGMgZ6l2449+w9z7Vqa74rubgtbwEhm5Zh2z2HvXwv8a/GDanrH/COWb7rewP74g8PP3HuE6fXNfUuftJeyh8z5Pl9nH2kvkeO6vql1rGoTaheHMkrZPoB2A9gKyzmkJYmndcV2JdEeY3d3YqnHJp298YTgepppXPNKvWqEOWJCd0nzH3/wp5J6ClwaeowMmqSEyOSRYYy7npzWdDulkNw/U9B6CmSububaP9Wh/M1cVAgxWV+Z+RVrEnJppHNOz6UnetBCZppFPNHWgAjTJ6ZqSQ7fkB+tCnywW79B/jVdnyeKBCMc1GTjik3UzPNS2Kx//9b84KSn4pMV9UeIIKTpTulNNFhjT1paTmigB2aSjBpD60guFFJmlosMKeDTKeKEJkoqQVEpp241SIJM0hpuaN1USKRTKcaSgQ2njim0uKAJBUikVEKlAoEydTxUykd6rinDrVJmbRcE2BheKcpYnmq4qdCK0TZztJGnbqKuhd7bFrMjkxwKsG58uIhPvHvXbCSS1OKcXfQ0Jb1bVDDb/fPBb/CqpLJDhj88nJ9hWdANz5bp1pt1OzucdOlEqrauyY0rOyJWnRDtHze1en6Hr40PwlPFaKBcXcgWR+4jUBgo9iTk+uBXkUfLj61tC4Mkb2jHAfBX/eH+NeRj4yqYecY+X5n1OQV6eGzGlUq7a/JtWR6VoAXxFHNZmQedtLIpP3iBnA965Uanr2h3LNbmSJOQcjKEejA5BHsa5Sx1C70+7SWBzHJG2QRwQRXvGh6rp2vKLe8jWK/cZMT4CzZ7oTxk91P4elfJ0EpWjezR+14qq3Fyirp7r+uhwCQ6X4nDfY1Wy1M8+XnFvOT/AHc/6pz2H3D/ALNcfcQT20729yjRyxsVdGGGVh1BB6EV6frPge40+7E8JMMbNtZMHKntx1x7UupaW3iDS5ZmRjqenxb9xHNxboPmB9XjHIPdQR2FfQYXGSc/q9bfo+5+cZxw/BUXmGBVorePbzX6rtseYw5zwM4rufDtoiTPeXOGCwvtTPI4xk46c9K4dXKAlePet7Q3k3TAZO6M7iOSAOf6V6ruz4zDyjGWu46Wb7VuGeCxZfYdKt2c72zopOBnn8azDGyAY5GOCO9Sxq0pVScc1120szzvaNTU4vU6y9itDEUtiFG4n/OKovAbqIOxBkQ4yD1X/wCtVFp2jnd4jj5sgDpxWhLeLhJ0QYYDJHBDd6tSa0kE4wqNyhozHaMoSKj2YrpbWyuNXeOCxj82ZzgKBk5P9B69h1r2fwN8F7HXYTqeu6gwskJXdb4Cuw4Ko7A7wDwWA256E1lUqRgrtjo4WrWlywR4Ro+japrl6mnaPbSXVxJ92OJSx+vsPc8V77pHwk0bwtLaz/Em63TXILJp9q2cBf8AntIOmemF/OvbIb7wr4I046T4Ut47RMfvJBzJJj+J3PJ9euK+X/EXiaTWNYuNSklKqrEISegHCgV5s8TKWkdEfR0csp0UpVdX+B73Dr1pqy/2L4fgjstPg2rHawAJvJOMtjkj1J5PrXKePfiFD4G8OXVvZyCW5mBhMy9DJj7if7Kdz68V5hoN3eyapJd6az280kHkzvn5ChIYHHZgByR2614d4/8AEX9v64bWAn7HZZjiH97H3mPux5rz6h6/tOWGhx00d1qlwW2vPcXT4CqCzsznAAA5JJPAr9XPDWh23gPRJNUv7NLjxBqUUcYWYB1sLaMARwgcgyfxSdtxxyFr5t/ZZ+HVrcvN8TNVjEv2aVrbTlboJVAMk31UEKnvk9QK+wLqyuLxlu5UYQ79qMehPfHrXkVb1JcsTehFQjzyPJfHurXmgeCb28Zy2oakfIRz94vNwW/Bcn8K8Y8L2D6dapu7ADmvSfixMNQ8TafooP7uziM7j/bkO1fyAP51T0nQ7rVr+30rTUMk9ywjjUdye59AOpPYV52I+LlXQ9vD6Q5n1Oy+HPgqfx7rn2VtyWNtiS7lHZeyKf7z9B6DJ7V7n8XfEdr4d0NPBuk7Y5J41R1TpBbL91B7vj8vrWhearo/wg8Mx+GtBKT6lt3zykZAlYfM7ep7KvYYz7/M8sl54i1KW+vJC5di8kjnJPuTShHldo7nNKXtXzy+FHmvxB8VR+DfCsuqIcXlyTBZqeu8j5pP+ADn64FfB00rSuzyEszEkk8kk9zXr/xk8VR+I/ETC3Ym2tAYbdc8BB1bHq55Ptgdq8YJya+hoUlTjY+exNV1J36C8VIOaYAKkANdKOQM4FOUMTwMfWnAVOoz1qrCAJx61mXkzE/Zo+rfePoKt3dx5CYHLtwo96qQwFRubl25JNRLX3UNdxYYREoxT9x6U8dKYOtUlbRAKKdxSYzzSd6BC0uCxCjvTSRg06MlUL+vApAErjOPSq2aVmyeajJqWxiZpOtKoyak2gdaSEf/1/zkOKSg0hr6s8MKbS0daAExSYxUmMUnWgLjaaakpMUBcixThRikoYx1KKbTqAHfSnZptApiH0maKMUxEnWjFApcVVhMKWk6UtBIDFOBplKKQmSjNSqahFTCgybJl6VOvtUKitG1i3uAa1ir6HPOSSuQAGnZycVYkUZ2r0py2+BubitLPYw5luyAEgcVAUJq420cLUYQmkyk+pHCoVtzUE7mJqcRYHNMKbTSe1hrV3Jdi3ONx2yDo3Y/X3qSS/vYV8i5BO37pPUH2NVxxVhJjt8uQB19D2+hrxa+AU25U9D7LLs/nRtDEapbPqeieGfizr+kBLe9KX8CDaq3Khyoxjhj8wx25rutL8bW97q8N9DAiNvGQBwwPBB9iK8CWGyJydy+2M1qQ362UZFnneRgOeNufQetc1LD1+dc3Q+oq59hFSlZrXouvyGX6QR39zHbf6pZpFj/AN0MQP0qzpjiO5QE7Qxwx9jWStWUJDAjjFfRtXPyiE+WSkdFNALdxbvyVyM+ozkfpUSDymBIz1p08iiXjneB+dRKSXYSf3Tj6103ujGS5Zuw58E+YDknk/WtKxk3honXerYGO/Xt71lKeorpNAnTSRc+ILgAx6em9AejTNxGPwPzfhUznyxbHQjz1FFdTttG0yN9XXwPbExyyJ52tXKH5orcEYtkbsXPDnr+Ar3e98QpFDHpWnKIoYECIijCoijAAH0r5q+H2oSWulXesTEm71WZpXY9do4X9cn8a9JkvGsdPR7g/PcZZm9EHLH8BXiSk5PmZ9zh4xpwtFFDxVrssNu1uj5luhj3WMHn/vo/oK812h5FVuq8KvofU+tQX2oTahqEl+vf7gP8Kj7ord8O2cU8z3+onEUIMjsfQf41JLfMyl4q1b/hEfDH2S3bF7fgjPcIep/H+VeC2NvNf3UdpD80kzAfnW34x12XxBrkt2/ESnbGo6BR0r0P4T+GftE769cp8kQxHn19a5aju7IzvzSP0d/Zq8KWB+HNvp04G2wuJUkAOMl9sn67q9E8U6hFcXUkdqNsFqhSNR0461wfwqkk8NeFprNji41FBebfRc7B+YINWvEF7/Z2iXd8/HlwySH/AICpNeerLmn2PRSbaifMmpXrav4p1LU2OVM5iQ/7MXyfzBNfRHgi1Twbox1t1A1nUY/9HDDm2tm/jPo8n8I7Lz3rxD4YaB/aeNT1Bd9rbEPIp6Syt8wj+hPLf7P1Fe5XUjzs9zctlnJZie9eRBOT5j2KrSXJ0OK19ptQmW3yWLnc7Hkn6/WvJPi14oh8H+F30y1bZdXqFcjqsfRj+PT869jkeOFZL+chFALEnoFHf8BX51/FjxlL4r8SXFyGPkodkI9I16fn1PvXrYWgl7zPJxVfSyPL7mZrmVpXOSTUIFJ15p4WvWR4QVMuCKaFBq3FDmq2AhA60ryrChZz0q40Com41z8r/apto/1aHn3NTKVtgSHxK0zm5k7/AHR6CrZI6CmdFGKaTxzQlYGKaaCKbk0maLgSE0gFJx3pei0ARtk/KOpqaQ4AUdAKgjJ8wsf4eaVnJNTcBppuKeBnrUm3IwKSQEIGKCc1fhsJ5ugrdtfDryEbhQ2jSNKUtkf/0PzjpuaXtTSK+rPDCloA4pcUAGaSg8UUCDNJmjNNNMB4xTSM0gpaBi4pcUtKBQAAU6ikxTELS4poqQc00AAU76U33oqiRaKT3oqRC04U0U8CkSOUGrKLUSLmrsUeeapIwmxyLWjAdiFqrxxM7hQMk1el2w4jHJFbxVtTjnK+gxcR/M3JpjOznJpyRSSHNXo7BmPJpSqJFQozk9EZ2KkUVtppmetXF0jIqFVj3Or6nW/lOaxUTrk11Z0QnoKoT6RLH90VfMnsYuhOG6MDbilAHWrclvJHwwqDbU2IEFPApdlSAcVSRLYAVKnWmgHFWLeIySAAdOTVAtXY1rvaVSSIY2KFf6+v41XVwJARyBTUEhndmOB/F9BVvyIwSY8sB/Wt4pvczqzV3KIbOBjj1qLxhdtZeHrPSIiRJdsbiQeu75U/Tn8aeomuJFgT+Ngo+pOK5/xNdjUfF8dupzHFKkS4/ux8D9BXDjJ2ioo9DLYXlKb9PvPW9DgVPsWkRjJAROPyrZ8YaiEla1hbcG/dqOmI06/99N/KsbwvMTqE98P+XaM7Sezt8q/lkn8Kwr65N1cyXLH5SdqD/ZXgV5iPq27RsPtYvNZdhx6CjxxrkelaGukW52zT8vj09DVnTMW6Ndy8KnOa8Y8Qas+satJcMSRnAok7IxbsiHTLGfUryKyhG55WA/OvvzwF4LTbpvh+2GBIyLIf9kcu35Zr5v8Agl4YN/fyazcJmOH5Y8+p7198eBLAWqX2tkf6iLyYv9+Tg4+gzXM9IuRrRjqkXbjU4j4zie3Hlwbvs6L2EZGxfy4NVPiibq48NvpFipa61GSO0iX1aZgp/DGST2FU7m0aS+jYcNkNn6c16FqFpG1yl3MAzgkwA/w7hgv9cEqPxrx5uycD2Y/EpHN6NolrommwaRZndFartL9PMkP33/4EenoMDtUGpyb/AN2Oh4/DvWzczCJNi9TXMXc8SLJdXDBIolJZj0CqMsTWlKmRUqHg/wAd/GA8PeGhpFq+LnUAQ2Oqwjr/AN9Hj6Zr8/riVp5WdupNemfFLxrJ4v8AElzfqSIS2yJT2jXhR+I5Pua8tr1oqyseHVnzSFxxUqjNIKmiWtDAeqZNXokwD29TUUcZY/L1qPULxLaDYvXocdzSbsWkUNTu3kb7PCcFv0FRxIsKBB2qtbRsczSfearfGKmP8zE2MY88UwtSMMGoiabYiXJp3vUKmpc4oTEOWmytgYzQpHWqk0mTSk7IaRZjOI8+tR55wKeQAqoOwrc0rRJrxwWGFqG7GkIObtFFC0sprkgIv412dhoAABcc11enaAtvGCV7VenlhtBg4zXBVxajpE+xwGQTmvaVdijaaREuCRXQwwWsIG7HFcw+qE8LxT4rmSQgZrz5V5M+nhg6NLRI/9H84RSnmm0or6o8NijilpucUZ7UxBRRRQAmKMU6koGhMUuKKcKYxQKdSDNPA5pkjcUYxUmKTFBNxgFO7Uu2jGKYXEFLikpc4oEBFJ3p1KBSEIKkApKeoJNIknjHNakMLOQq1XtoCeW6VsQqRwgx70c6W41h5zdkWo0S1jO3lzxn0qBIdx3N1qViBxTfNC1x1sX0R7eEynrI0IY1FacQQVzf25U703+0znivGq4qR9nhcspx3R2kZTua1IGirzxNQkbvWtbXUrY5rh+szXU+hjl9K1rHo9vHFJ6VoDSYJh0FcVbXMgHWuhstWeJgGORXpYbGu9pHl4zJ6c4txRBqfhjdGWjWvNbzT5bWQhhX0Va30FzDg4yRXEeI9LidWkQCvrIOM480T8px+CnQm01oePhc1IEqxJD5UhB9aYWHYVVjw27CIg6mtFdqQDAxuJxjrxVNIpZMBAST0Areh0iaRV8wiMKOSa0hBt6ImVRRi3JmKzEnHb2rYsLK6vtqWsZdx1I4AHuelX4I9FtHHmZuGHYdP8K2T8Qns4Ws9KsreGMjG8rufjuCeB+VdUacVrUkeXUr1n7uHp383ov8yWz0ptMR7+5jDvCpfd0RcDt6nNeGafI134kNw/8AD5khP0FeqXOvXd/p19NdSE7YcAZ4yxA6dOma8i0be1xeSRDLmIIv+9IwArw8xqRlUUYbI+ryelUhRcq27Z7DpdwLLws9w7HzdQnOPaNPlz+e6s5MyOBj0Az/AIVLqIit5IbBW3JZRLEMdNyj5j+JzVaCQKDO/AHTtwK4EfRvsVvFWriy01bKM4Z+v0rym0ge5uEij5aRgB9TWj4gvjfX7FTlR0rvfhD4dOueKYXkXMVt87fh0rKTu7GXxM+vfh14dTQvD1raldr7Az/U819JWUC2Xh62s14aZjM4+vT9K860Wx+1XUVqB8uct/uivR5ZN04QdFGAPpUVekTupLqSWenC8uCfuhR8zeg6k/gKmvrsSSGXoFAVR6KBgD8quowtdMwDh7kkn2Rf8T/KuVu58uVFeZJc07HenyxuytcT7st37V8+/HjxeNA8JnR4H23GpZQ4PIhX73/fRwv517u2XkwD3x/ia/N74x+Mh4r8YXlzA5NrCfs9uO3lR8A/8COW/GvQpxscFaeh5JM/mSFz3NRZyaTJJp61ueaPUHOKvRKO9V4wM5q0owMk4Ap3GiZ2WGMnODjr6CuWeRry5LfwJ0qxqd20rC3jJ5/lTYIjGnOF+tYt3diycNgY7UhbimlkxySfpTRKewxWlzOwctwBmmFD1YgfrSszN1NNNRcY5So6ZP6UF8vgdAKQHBpOrH8qLgSnAXNZ33pgvqRV1zgYqzoumyahqKIoyKipKxrTg5OyN7RNFkvpQzKSDXuOj+GlhiV2XGBW/wCDPBw8tZHXjArvNT0wwQGOEdBXg4rF3fJE/YuHeG/c+s1keS6rcJaoY4uorzu7kkmck13mr2cokO4VgCxyelcsF1PocalD3Uc5FA7da6HT7J2ccVo2+njPSuosrSOEAkV0W0PmJ6vQ/9L83gc06owafnivqUeIOpKTNLmqELR1puaeKBCcikFOPNAp2HcWlFIKAaBEgFSCogcVKDTEFKKM0ZoEFNp2aaetAhpFHenUUAOxRilHpUiIScUCERcnFadva55Iot7fnmtqKIAcVzVKlj0sPh+Z3Y2KEACp2IUcU8jaKzLiUjIFebUqH01DCpBNcgcCs6S5J71BIzE1FtJrzpybPahBR2HmYmhHOaasbE1et7N3bgVyTPTopli1BdgBXc6bYllBIrM0rSGZwSK9RstNWGDcRjiuSTsexSOeeDykrJkuNjcGtbV7pI8qDXDz3mW4Na03YdTVHc6fqzxsBmuiuLtbiDLHtXlFreHcOa6y3u2kjCjnPavpMFiGnynxubYZSg5GDqmFmJXGKda2YcCSQBV/nVzUhb2i+bPgyHnHpXMT6jJOdqnC+gr6iEkleR+OYiDc3GOx0ranb2fEHLr3Has2a6ub0LuYgHJOOmKyTt4V2CgDcxP8qrTX0ksZUcKn3foaJ1nsxU6Ctdbl6a6CAww8DufWqvmqOSee1Zoc96n6jNc/O2dKgoo0Xuh/Zl1GOCwX9M1leC4d+pSSkfLEVlb/ALZhmH/j2K3dRtIrLQYgeZ5W8x/ZGHyj+v41leGhLa6dPcg7ftMu0H/Yj6/qf0rx60uadz6TDQcIRTOmaSPLvcNvdju2j1Pqax9ZvWgtNpOCw6UolDOZAeBXI65eGeXZngdqhs6JPQxN25ix719n/Afw+LLRG1ORf3lycg/7NfHOn2rXd3Fapy0jqo/E1+j3gqwjsNJtLKIYCIq/jUx3uEEez+HYPstpLdMBukG1foKvWpkluNg6scVUWURWyQr/AAipbFyEmuB1X5F+rdfyH8656krXkelBbI0NQvFZsIflUBF+i8CubeRiS+fYfWnzyO7bRVdkZ5UgT7xOB9T/APWrKlGyuyqkruyPPPi14nHhDwDeX8Tbbq9P2K29cuD5jj/dTP4kV+Z13KZpmc9zX1H+094tS/8AFUXheyfdbaJF5JweDcPhpT9R8q/hXyiTzmumG1zzq797lHCpE4qIZ61KtaHMWEbmo725EMZyfc0ofZ8xrCnlNzNt6qh/M1E5WRaQ+EsSZG+83Wrfbmoo17VMSqnBNTHQGGOMUhXNJvbsp/Hilyx74qhBjimnA5JpD6Hmmk46cUrgLwe1KpPPvUYPNS5GKAF2l3Cjqa9v+HPhszXSSMteUaJbC5vFB9a+w/AGlJawCfb0Ga8vHVeSOh9jw3gfrOIXNseraZp8NnbLEowcUmpWSGEtVFtUWJvnPSq0+uxz/ugeK+doR5ndn9CVq0cNR5YHmGt2BaUkLXLCwfdyK9luo7WRNxwSa4zUBDDkjAFexaMUfnuInUrSZy6wJCOapXepxWycmqmr6skOQprzTUdWaVzzWblc4ZRVPVn/0/zbxQKXvQK+oPFYgp49aaKcvSmhC06m04VRIUtJS0AFA60tIKYh1SL0qOpF6UgHUUnelpiFxSU70ptAhO9OFN704UICQVft1B5NURWhbUPYcdzZhUYrRjUcVQh6Vox9q86ofUYREcoHNY9wBWzL3rHuO9cFTY+gpGcFB61IqLnFItSL1riZ3Q3LcMMZPSul023iZhkVz8HWun0z74rkkerT2PQtHtYeDtrR1OV4oCE4qvo/3ak1f/UmuV7noQ2PIdZuZWkOTXMNIxNdBq/+tNc43WtomdQvWzHcK7WxkZINy9a4i2+9XaWn/HvXq4P4jwMx/hs5/WJZHY7jmsmyAabnsM1pat941nWP+uP0NfV0uh+QY3SUrDdxaCSRuSTiq8HJZT0xUy/8ez/71Q2/32+lBnskJnmrdoBJNHG3RmUH6E1U7mrlj/x8w/76/wAxSRRo67cSzXeoK54R1VR6BTgVWk/dWdpAnCrAjD6vlj+pp2sf8fupf9dP6mm3H+otf+vaL/0GvG6n0jGFisBIrg7h2aY5ru3/AOPc1wM3+uNNkSOv8BxJL4ps1kGQG3fiK/RHw2B+7/Cvzy+H/wDyNVp9TX6HeG/+Wf4Uo7M3pHfzM24DNaduStgmP4i7H65x/ICsqb7wrUg/48Ivo/8A6E1ctToehHqVIgCxJ+tSaa5W9ubvAL28LyJnpuAOM/lUcPU/Sl0/7+of9e0v8jRP4GKHxH5N+Ib+61PU5769cyTTyPK7HqWclmP4k1zecnFbOp/8fBrF/irqPIe47PFOBx+dM7fjTx/WgRFeOyQsV9KyoPljBHetK+/1DfSs2L/VrWE/iNFsXwvPPNPzjpxTRS9zWhAueM00k0vamnvQwGknGaCaQ/dopMYnenk0zvTjQhnb+DlVr1QRX2j4cUJpWV44r4w8G/8AH8K+0fD3/IJ/CvAzL4T9Q4O/iHNarcSiRgDXOx3U+/O6tvVv9Y1c5H9+vMo7H6RjW7m0t7cN8pbiub126m2kbq2U61z2u/dNdJ5MvgZ5Zrc8hPWuMlZi3Jrrdb61yMn3q3ifL4tn/9k=')
faceMap.colorSpace=T.SRGBColorSpace
const nostrils=[[-18.2,19.8,12],[-2,23,16]]
function makeFace(root){
 const xyz=[],uv=[],index=[]
 const {sqrt,exp}=Math
 const smooth=T.MathUtils.smoothstep
 // Use denser samples for the lips, eye sockets, nose and jaw.
 const columns=[-500]
 for(let x=0;x<1672;x+=x<965||x>=1460?32:x<1140||x>=1270?5:2)columns.push(x)
 columns.push(1672,1160,1252,2250);columns.sort((a,b)=>a-b)
 for(let y=-150;y<=1100;y+=y<150||y>=640?25:4){
   for(const x of columns){
    const dx=x-1206
    const bump=(a,b,w,h)=>exp(-(((x-a)/w)**2+((y-b)/h)**2))
    const mid=1203+.16*(y-392)
    const skull=1-((x-mid)/191)**2-((y-297)/248)**2
    const shoulder=smooth(y,530-.46*(x-1140),730-.46*(x-1140))
    const neck=bump(1271,525,133,134)
    let z=-116+108*sqrt(Math.max(0,skull))
    z+=22*bump(1197,447,85,76)+7*bump(1190,481,60,35)
    z+=26*bump(1172,336,28,60)+12*bump(1178,356,41,19)
    z+=10*bump(1250,329,52,43)+7*bump(1119,351,44,39)
    z-=6*bump(1125,297,35,18)+7*bump(1248,269,45,20)
    z+=10*bump(1196,155,175,115)
    z=Math.max(z,-119+neck*74,-136+shoulder*92)
    z+=7*bump(1206,415,51,19)
    for(const [a,b] of nostrils)z-=6*bump(1206+a/faceScale,415-b/faceScale,8,4)
    z=Math.max(z,-.32*Math.hypot(dx*faceScale,(415-y)*faceScale))
    const scale=faceScale*(1-z/faceDistance)
    const X=dx*scale,Y=(415-y)*scale
    const n=xyz.length/3,m=n-columns.length
    xyz.push(X,Y,z);uv.push(x/1672,1-y/941)
    if(m>=0&&x!==columns[0])index.push(m-1,n-1,n,m-1,n,m)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index)
 const material=new T.MeshBasicMaterial({map:faceMap,side:T.DoubleSide})
 root.add(new T.Mesh(g,material))
 if(document.getElementById('loading').dataset.game)new T.TextureLoader().load('cover.jpg',map=>{
  map.colorSpace=T.SRGBColorSpace
  material.map=map
  faceMap.dispose()
 })
}

function portraitView(){
 const w=innerWidth,h=innerHeight,aspect=w/h
 const height=Math.min(941,1672/aspect)
 const t=T.MathUtils.smoothstep(player.length(),147,faceDistance)
 const x=aspect<=1?.5:Math.max(.68,Math.min(.719,1-466/(height*aspect)))
 const y=aspect<=1?.409:415/height
 camera.zoom=Math.tan(camera.fov*Math.PI/360)*2*faceDistance/(height*faceScale)
 camera.far=1100
 camera.setViewOffset(w,h,w*(.5-x)*t,h*(.5-y)*t,w,h)
}
function resetViewCamera(){
 if(camera.far===175&&!camera.view?.enabled)return
 camera.far=175;camera.zoom=1;camera.clearViewOffset()
}

// Local axes are right, up and upstream. Dimensions are fractions of the vessel radius.
function addLesion(root,frame,kind,index,rand){
 const {PI,sin,cos,exp}=Math,tau=PI*2,smooth=T.MathUtils.smoothstep
 const f=frame(index,.54),length=frame(index,1).s-frame(index,0).s
 const group=new T.Group(),basis=new T.Matrix4().makeBasis(f.a,f.b,f.t.clone().negate())
 group.position.copy(f.p);group.quaternion.setFromRotationMatrix(basis);group.scale.setScalar(f.r)
 group.visible=false;root.add(group)
 const color=x=>new T.Color(x)
 function add(geo,c,shine=38){
  const mat=new T.MeshPhongMaterial({color:c,vertexColors:!!geo.attributes.color,side:T.DoubleSide,
   emissive:c===0xffffff?0x330b11:c,emissiveIntensity:.19,shininess:shine,specular:0xc89072,fog:false})
  const mesh=new T.Mesh(geo,mat);group.add(mesh)
  return mesh
 }
 function relief(n,m,vertex){
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,colors=[]
  for(let j=0;j<p.count;j++){
   const [q,c]=vertex(j%(n+1)*tau/n,Math.floor(j/(n+1))/m)
   p.setXYZ(j,q.x,q.y,q.z);colors.push(c.r,c.g,c.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  return g
 }
 let update,targets
 if(kind===6||kind===2&&index===5){
  // Morph a continuous section of lining, preserving the curved centreline.
  const asthma=kind===2,inv=basis.clone().transpose(),half=asthma?1.3:1.45
  const surface=(a,u,progress)=>{
   const z=half*(2*u-1),s=frame(index,.54+z*f.r/length)
   const w=sin(PI*u)**1.4,fold=.5+.5*sin(11*a+.6*sin(5*z+2*a))
   const q=w*progress
   let x,y,c
   if(asthma){
    const r=1.07-q*(.533+.154*fold+.022*cos(5*a-3*z))
    x=r*cos(a);y=r*sin(a)
    c=color(0x73152c).lerp(color(0xff7171),.08+.56*fold+.19*w+.06*cos(7*a+3*z))
   }else{
    const bulge=q*(.565+.018*cos(6*a+3*z)+.016*sin(9*z+a))
    x=1.07*cos(a)-bulge*(1+cos(a));y=(1.07-.49*q)*sin(a)
    const lipid=smooth(w*(1+cos(a)),.42,1.24)
    c=color(0xa73743).lerp(color(0xf8a44f),lipid)
    c.lerp(color(0xffebbd),lipid*(.38+.18*sin(9*a+6*z)+.09*cos(22*a-2*z)))
   }
   const p=s.p.clone().sub(f.p).addScaledVector(s.a,x*s.r).addScaledVector(s.b,y*s.r)
   return [p.applyMatrix4(inv).divideScalar(f.r),c]
  }
  const section=progress=>relief(80,44,(a,u)=>surface(a,u,progress))
  const normal=section(0),narrow=section(1)
  for(const key of ['position','normal'])normal.morphAttributes[key]=[narrow.attributes[key]]
  const tube=add(normal,0xffffff)
  if(asthma){
   tube.material.bumpMap=wall.uniforms.tissue.value
   tube.material.bumpScale=.02
   tube.material.onBeforeCompile=mucosaShader
   // Taper the translucent film into the folds, keeping the airway open.
   const tint=[]
   const film=amount=>mergeGeometries([.4,1.98,3.64,5.1].map(angle=>relief(18,28,(x,t)=>{
    const width=.31+.14*sin(9*t+angle)+.036*sin(18*t-5*angle)
    const arch=sin(PI*t)**.55
    const a=angle+.16*cos(4*t+angle)+(x/PI-1)*width*arch
    const u=.43+.042*cos(3*angle)+(t-.5)*(.25+.16*amount)
    const h=arch*sin(x/2)**.56*(.78+.16*sin(13*t+angle+.4*x)+.06*cos(4*x+7*t))
    const c=color(0xf6b958).lerp(color(0xfffdd8),h)
    if(!amount)tint.push(c.r,c.g,c.b,smooth(h,.04,.58))
    return [surface(a,u,1.012+(.04+.16*amount)*h)[0],c]
   })))
   const thin=film(0),thick=film(1)
   thin.setAttribute('color',new T.Float32BufferAttribute(tint,4))
   for(const key of ['position','normal'])thin.morphAttributes[key]=[thick.attributes[key]]
   const mucus=add(thin,0xffffff,73)
   Object.assign(mucus.material,{side:T.BackSide,transparent:true,depthWrite:false,specular:color(0xfff8d4)})
   targets=[mucus]
   update=s=>{
    tube.morphTargetInfluences[0]=.42*smooth(s,.1,.4)+.58*smooth(s,.4,.7)
    mucus.visible=s>.7
    mucus.material.opacity=.84*smooth(s,.7,.86)
    mucus.morphTargetInfluences[0]=smooth(s,.7,1)
   }
  }else{
   // Anchor the tear and adhering platelets to the upstream shoulder of the plaque.
   function tear(a,d){
    const z=-.52+.1*a+.039*sin(12*a)+.018*sin(26*a)+d
    return surface(a,.5+z/(2*half),1)[0].add(v(-.017,0,.016))
   }
   const slit=add(relief(56,18,(a,r)=>[
    tear(.83*r*cos(a),.095*r*sin(a)),color(0x50071f).lerp(color(0xe43332),smooth(r,.48,.87))
   ]),0xffffff)
   const sites=Array.from({length:24},(_,i)=>tear(.72*sin(i*2.4),.09*cos(i*4.3)))
   const platelets=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),
    new T.MeshPhongMaterial({color:0xffdd83,emissive:0x553205,shininess:48}),sites.length)
   platelets.frustumCulled=false;group.add(platelets)
   const cell=new T.Object3D(),origin=tear(0,0)
   const clot=add(relief(72,44,(a,r)=>{
    const x=sin(PI*r)*cos(a),y=sin(PI*r)*sin(a),z=cos(PI*r)
    const grain=sin(15*x+8*z)*cos(14*y-7*x)+.6*sin(29*y-12*z)*sin(26*x+7*z)+.34*cos(49*z+33*y)
    const k=1+.088*sin(6*x+3*y)*cos(9*z-4*y)+.053*grain
    return [v(.36*x+.17*z,.47*y,.59*z).multiplyScalar(k),color(0x56081d).lerp(color(0xd9323d),.43+.25*grain)]
   }),0xffffff,24)
   targets=[clot]
   for(const mesh of [tube,clot]){
    mesh.material.bumpMap=wall.uniforms.tissue.value
    mesh.material.bumpScale=.013
    mesh.material.specular.set(0x8c4851)
   }
   update=s=>{
    tube.morphTargetInfluences[0]=smooth(s,.1,.4)
    slit.geometry.setDrawRange(0,56*6*Math.ceil(18*smooth(s,.4,.49)))
    platelets.count=0
    for(let i=0;i<sites.length;i++){
     const t=smooth(s-i*.005,.44,.52)
     if(!t)break
     cell.position.copy(sites[i]);cell.position.x-=.36*(1-t);cell.position.z+=.78*(1-t)
     cell.rotation.set(i+t,i*2.3,t*3);cell.scale.set(.058,.026,.045).multiplyScalar(t)
     cell.updateMatrix();platelets.setMatrixAt(platelets.count++,cell.matrix)
    }
    platelets.instanceMatrix.needsUpdate=true
    const growth=smooth(s,.6,1)
    clot.visible=growth>0
    clot.position.copy(origin);clot.position.x-=.28*growth
    clot.scale.setScalar(growth)
   }
  }
 }else if(kind===3||kind===8){
  const bile=kind===8
  const rock=bile?new T.SphereGeometry(1,56,40).rotateY(-.75*PI):new T.IcosahedronGeometry(1,16)
  const p=rock.attributes.position,colors=[]
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
   const noise=sin(17*x+9*z)*cos(18*y-7*x)+.63*sin(26*z+8*y)+.37*cos(44*x+7*z)
   const k=bile?1+.047*cos(5*z-2*x)*cos(7*y)+.011*noise:1+.067*sin(5*x+3*z)*cos(6*y)+.058*noise
   p.setXYZ(j,x*k,y*k,z*k)
   const c=color(bile?0x41290b:0x45231a).lerp(color(bile?0xe9ae38:0xefcb98),.46+.24*noise+.16*sin(9*y+3*x))
   colors.push(c.r,c.g,c.b)
  }
  rock.setAttribute('color',new T.Float32BufferAttribute(colors,3));rock.computeVertexNormals()
  const stone=add(rock,0xffffff,bile?54:12)
  targets=[stone]
  stone.material.specular.set(bile?0x7c5729:0x64351c)
  stone.scale.set(.43,.54,.59)
  // The narrow folds grip the rotated stone, leaving the opposite side patent.
  colors.length=0
  const folds=add(relief(64,24,(a,t)=>{
   const pinched=sin(PI*t)**1.6*smooth(cos(a),-.56,.3)
   const pleat=.035*cos((bile?9:5)*a+.42*sin(t*6+2*a))
   const r=1.08-pleat
   const c=color(bile?0x915322:0x852844).lerp(color(bile?0xc6843d:0xc95878),.19+.32*pinched+5*pleat)
   colors.push(c.r,c.g,c.b,pinched)
   return [v((r-.28*pinched)*cos(a),(r-.61*pinched)*sin(a),1.35*(t-.5)-.07),c]
  }),0xffffff)
  folds.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4))
  folds.material.transparent=true
  // Upstream fluid is shown as a tinted layer around the stone, open on the drainage side.
  colors.length=0
  const pool=add(relief(72,30,(a,t)=>{
   const edge=smooth(cos(a),-.93,.28)
   const wave=sin(8*a+14*t)+.52*sin(19*a-9*t)
   const r=.28+.79*t+.02*wave
   const z=.31+edge*(.48*t+.063*sin(18*t+wave)+.034*wave)
   const c=color(bile?0x819303:0xefad21).lerp(color(0xfffbd1),.08+.31*cos(18*t+wave)**8)
   colors.push(c.r,c.g,c.b,edge*(1-smooth(t,.57,1)))
   return [v(.36*(1-t)+r*cos(a),r*sin(a),z),c]
  }),0xffffff,94)
  pool.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4))
  pool.renderOrder=1
  pool.material.transparent=true;pool.material.depthWrite=false
  update=(s,time)=>{
   const enter=smooth(s,.1,.4),lodge=smooth(s,.4,.7),fill=smooth(s,.7,1)
   stone.position.set(.36+.31*(1-enter)+.09*(1-lodge),(bile?.27:.14)*(1-enter)+.08*sin(PI*lodge),
    (bile?1.45:1.78)*(1-enter)+.37*(1-lodge))
   stone.rotation.set(.29*sin(PI*enter),1.48*lodge,.13+.77*(1-enter))
   folds.visible=lodge>0
   folds.material.opacity=.8*lodge
   folds.scale.set(1.16-.16*lodge,1.16-.16*lodge,1)
   pool.visible=fill>0
   pool.scale.z=.42+fill*(.58+.027*sin(3*time))
   pool.material.opacity=.74*fill
  }
 }else if(kind===1){
  // Feather into the gastric folds. Keep the same vertices on the floor and rim as the cavity widens.
  const patch=stage=>{
   const colors=[]
   const g=relief(84,80,(u,t)=>{
    const x=u/PI-1,z=2*t-1,a=Math.atan2(z,x)
    const grain=sin(28*x+4*cos(11*z))*cos(31*z-6*x)+.64*sin(47*z+20*x)*cos(51*x-15*z)
    const r=Math.hypot(x,z)*(1+.052*cos(5*a)+.036*sin(8*a)+.018*grain)
    const d=r-.325,lip=exp(-((d-.051)**2)/.008),floor=1-smooth(d,-.08,.008)
    const fold=cos(12*a+.82*sin(5*a+7*r)+.68*r)*smooth(r,.35,.63)
    const swell=.051*cos(12*x+.85*sin(6*z))*(1-smooth(r,.35,.8))
    const scale=stage===1?.57+.43*smooth(r,.31,.83):1
    const depth=.615+.085*z+.34*smooth(r,.57,1)-.004*grain+
     (stage?.033*fold-.044*stage*lip+.034*stage*floor:swell)
    const c=color(0x95243a).lerp(color(0xe43740),1-smooth(r,.32,.8))
    c.lerp(color(0x80172d),stage?1-smooth(d,-.02,.059):0)
    c.lerp(color(stage===2?0xffe3ad:0xf9926c),stage?floor:0)
    c.multiplyScalar(1+.061*grain-.14*fold-.91*swell)
    colors.push(c.r,c.g,c.b,1-smooth(r,.46,.81))
    return [v(.70*x*scale,-depth,.63*z*scale+.13),c]
   })
   g.setAttribute('color',new T.Float32BufferAttribute(colors,4))
   return g
  }
  const lining=patch(0),shallow=patch(1),deep=patch(2)
  for(const key of ['position','normal'])lining.morphAttributes[key]=[shallow.attributes[key],deep.attributes[key]]
  // WebGL 1 supports shape morphs but ignores color morphs.
  const tint=lining.attributes.color,red=tint.array.slice(),pink=shallow.attributes.color.array,pale=deep.attributes.color.array
  tint.setUsage(T.DynamicDrawUsage)
  const ulcer=add(lining,0xffffff,52)
  targets=[ulcer]
  ulcer.material.transparent=ulcer.material.forceSinglePass=true
  ulcer.material.specular.set(0x773e38)
  ulcer.material.bumpMap=wall.uniforms.tissue.value
  ulcer.material.bumpScale=.087
  update=s=>{
   ulcer.material.opacity=smooth(s,.1,.4)
   const erode=smooth(s,.4,.7),widen=smooth(s,.7,1)
   ulcer.morphTargetInfluences[0]=erode-widen
   ulcer.morphTargetInfluences[1]=widen
   for(let j=0;j<red.length;j++)tint.array[j]=red[j]+erode*(pink[j]-red[j])+widen*(pale[j]-pink[j])
   tint.needsUpdate=true
  }
 }else{
  // Fill a patch of the same alveoli used by decorateAir, leaving neighbours clear.
  const spaces=[],inverse=basis.clone().transpose()
  for(let row=2;row<=6;row++)for(const j of [0,1,2,9,10]){
   if((j===2||j===9)&&row%2===0)continue
   const sac=frame(index,.06+.109*row),a=tau*(j+.5*(row%2))/11
   const radial=sac.a.clone().multiplyScalar(cos(a)).addScaledVector(sac.b,sin(a))
   const center=sac.p.clone().addScaledVector(radial,.88*sac.r).sub(f.p).applyMatrix4(inverse).divideScalar(f.r)
   const engulf=j===0&&row%2===0||j===10&&row===5
   const target=center.clone().addScaledVector(radial.applyMatrix4(inverse),-(engulf?.29:.24)*sac.r/f.r)
   const r=Math.min(7.05,.28*sac.r)/f.r
   spaces.push({r,center,target,amount:.73+.22*rand(),phase:.16*row+.13*j,engulf})
  }
  const fluid=relief(24,18,(a,t)=>{
   const r=sin(PI*t),x=r*cos(a),z=r*sin(a),y=-cos(PI*t)
   const wave=.03*cos(9*z+4*x)+.018*sin(14*x+3*z)
   const tint=color(0xff952b).lerp(color(0xffed98),.21+.19*y+.45*exp(-70*(y-.52)**2)+wave*3)
   return [v(x+wave,Math.min(y,.43+.16*r*r)+wave,z*.9),tint]
  })
  const fill=new T.InstancedMesh(fluid,new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.82,depthWrite:false,
   emissive:0x6b340c,shininess:85,specular:0xffefd2,fog:false}),spaces.length)
  const bacteria=new T.InstancedMesh(new T.SphereGeometry(1,14,10),new T.MeshPhongMaterial({color:0x12ffdf,emissive:0x006566,shininess:60,fog:false}),spaces.length*2)
  const cell=relief(32,24,(a,t)=>{
   const x=cos(a)*sin(PI*t),y=-cos(PI*t),z=sin(a)*sin(PI*t)
   const fold=sin(15*x+9*y)*cos(16*z-8*x)+.52*cos(27*y+11*z)
   return [v(x,y,z).multiplyScalar(1+.07*fold),color(0xa19cef).lerp(color(0xfffaff),.57+.32*fold)]
  })
  const cells=new T.InstancedMesh(cell,new T.MeshPhongMaterial({vertexColors:true,emissive:0x393458,specular:0xaca2fb,fog:false}),spaces.length*3)
  fill.frustumCulled=bacteria.frustumCulled=cells.frustumCulled=false
  group.add(fill,bacteria,cells)
  targets=[cells]
  const matrix=new T.Matrix4(),point=v()
  update=(s,time)=>{
   group.visible=s>.1
   if(!group.visible)return
   const fluidLevel=smooth(s,.4,.89),arrival=smooth(s,.4,.7),swallow=smooth(s,.7,.97)
   fill.visible=fluidLevel>0
   bacteria.count=cells.count=0
   for(let j=0;j<spaces.length;j++){
    const {center,target,r,amount,phase,engulf}=spaces[j],w=r*(.945+.065*sin(time*1.46-phase))
    const h=w*fluidLevel*amount,d=w*Math.sqrt(fluidLevel)
    fill.setMatrixAt(j,matrix.makeScale(d,h,d).setPosition(center.x,center.y+h-w,center.z))
    // Each pair stays at the same pocket when scrubbing. Only some are engulfed.
    const growth=smooth(s,engulf?.1:.12+.028*(j%6),.39)
    const size=r*growth*(engulf?.14*(1-smooth(s,.84,.96)):.10+.025*cos(j*11))
    point.copy(target)
    point.y+=r*.06*sin(time*1.8+j)
    const a=engulf?.3*sin(time+j):3*phase+time*.17
    if(size>0)for(const sign of [-1,1]){
     const offset=sign*size*.93
     bacteria.setMatrixAt(bacteria.count++,matrix.makeScale(size,size,size).setPosition(point.x,point.y+offset*sin(a),point.z+offset*cos(a)))
    }
    if(!engulf||!arrival)continue
    const radius=.52*r*arrival
    point.lerp(center,1-arrival)
    point.y+=r*(.89-.85*swallow)
    cells.setMatrixAt(cells.count++,matrix.makeScale(radius,radius,radius).setPosition(point))
    // Two extensions reach around the pair, then retract into the cell.
    if(swallow>0&&swallow<1)for(const sign of [-1,1]){
     const length=radius*sin(PI*swallow)
     cells.setMatrixAt(cells.count++,matrix.makeScale(.35*length,.58*length,.32*length)
      .setPosition(point.x,point.y-.76*radius,point.z+sign*radius*(.63-.45*swallow)))
    }
   }
   fill.instanceMatrix.needsUpdate=bacteria.instanceMatrix.needsUpdate=cells.instanceMatrix.needsUpdate=true
  }
 }
 return {
  update(amount,time=0){
   group.visible=amount>.1
   if(group.visible)update(amount,time)
  },
  hit(ray){
   for(const mesh of targets)if(mesh.isInstancedMesh)mesh.boundingSphere=null
   const first=ray.intersectObjects(group.children.filter(m=>m.visible&&(!m.material.transparent||targets.includes(m))),false)[0]
   if(!first||!targets.includes(first.object))return false
   return kind!==1||Math.hypot(first.uv.x-.5,first.uv.y-.5)<.25
  }
 }
}

// Each stop is the end of an illustrated step, not a clinical time or severity.
const cases3D=[
 [6,0,'冠脉斑块与血栓',[
  [.1,'正常','红细胞沿冠状动脉前进，把氧送往心肌。'],
  [.4,'斑块长大','看金黄色的隆起。脂质等物质逐渐积聚在动脉壁内，血液能通过的空间变小。'],
  [.6,'斑块破裂','有些斑块表面会破裂。留意裂口处聚集的浅黄色血小板。'],
  [1,'血栓形成','暗红色血栓在裂口处长大。这里仍有少量血液通过，但心肌可能因供血减少而缺氧。']
 ],['血栓','找附在金色斑块表面、颜色暗红的团块。'],'https://www.nhlbi.nih.gov/health/atherosclerosis'],
 [2,6,'细菌性肺炎',[
  [.1,'正常','肺泡内充满空气。氧穿过薄薄的肺泡壁，进入周围的毛细血管。'],
  [.4,'细菌进入','看肺泡里的青绿色小球。这里放大展示了成对的细菌。'],
  [.7,'炎性渗出','炎症使淡黄色液体渗入肺泡。空气能占的空间变小，进入血液的氧可能减少。'],
  [1,'吞噬细菌','淡紫色的免疫细胞包住并吞入部分细菌。渗出液还在，肺泡换气仍可能受影响。']
 ],['正在吞噬细菌的免疫细胞','找靠近青绿色细菌、表面凹凸不平的淡紫色大细胞。'],'https://www.nhlbi.nih.gov/health/pneumonia'],
 [2,5,'哮喘发作',[
  [.1,'正常','这里是终末细支气管。管腔通畅，空气可以进出。'],
  [.4,'管壁肿胀','气道发生炎症，内壁发红、肿胀。观察管腔边缘向内突出的变化。'],
  [.7,'气道收缩','气道周围的平滑肌收缩，内壁皱褶变得明显，气流通过的空间更小。'],
  [1,'黏液增多','黏稠的分泌物附在气道壁上，进一步阻碍气流。呼气尤其费力，有时会听到喘鸣。']
 ],['附着在气道壁上的黏液','沿着粉红色皱褶找浅黄色、带光泽的黏液。'],'https://www.nhlbi.nih.gov/health/asthma/attacks'],
 [3,2,'输尿管结石',[
  [.1,'正常','顺着箭头看，尿液从肾盂经过输尿管，向膀胱流去。'],
  [.4,'结石下移','这颗结石在肾里形成，现在沿输尿管向下移动。'],
  [.7,'结石嵌顿','结石卡在管腔里。注意它旁边还有一条小缝，部分尿液仍然能通过。'],
  [1,'尿液积聚','排出受阻，结石靠近肾脏的一侧开始积尿。上游压力可能升高，引起腰腹痛。']
 ],['输尿管里的结石','找占据管腔、表面粗糙的浅色石块。'],'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/definition-facts'],
 [8,2,'胆总管结石',[
  [.1,'正常','胆汁经胆总管流向十二指肠，帮助消化脂肪。'],
  [.4,'结石移入','胆囊中的结石可能经胆囊管进入胆总管。看这颗黄褐色结石沿管道移动。'],
  [.7,'部分堵塞','结石卡在胆总管里，胆汁只能绕过结石，从剩下的缝隙流走。'],
  [1,'胆汁淤积','黄绿色的胆汁积在结石上游。若胆红素在体内积聚，眼白和皮肤可能变黄。']
 ],['卡住胆总管的结石','黄绿色的是胆汁，找挡住它的黄褐色石块。'],'https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones/definition-facts'],
 [1,2,'胃溃疡',[
  [.1,'正常','胃壁内侧覆盖着一层连续的黏膜，表面可以看到自然的皱襞。'],
  [.4,'局部充血','观察这片胃黏膜，局部颜色逐渐变红。仅凭发红还不能判断有溃疡。'],
  [.7,'表浅糜烂','黏膜表面出现一处浅浅的缺损。糜烂和溃疡的区别在于损伤深度。'],
  [1,'溃疡形成','这里的损伤已经穿过黏膜肌层。看中央凹陷的溃疡，损伤累及血管时可能出血。']
 ],['胃溃疡的凹陷处','沿胃壁皱襞向中间找，注意红色边缘包围的浅色凹陷。'],'https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/definition-facts']
]
let comparison=null
function openCase(c,hunt=false){
 panel.close()
 beginTrip(c[0],c[1])
 voyage.compare(c,hunt)
}
function showCases(){
 show('疾病演变','显微观察 · 6 个场景','<p>拖动画面换角度，点「特写」看细节。</p><div id="caseList"></div><small>每段演示一种可能的变化。大小和时间为示意，实际过程可同时发生。</small>',[['观察挑战 · 找出 6 个目标',()=>openCase(cases3D[0],true)]])
 cases3D.forEach((c,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<small>'+passages[c[0]].section[c[1]]+'</small><b>'+c[2]+'</b>'
  b.style.setProperty('--frame',20*i+'%')
  b.onclick=()=>openCase(c)
  $('#caseList').append(b)
 })
}
function endCompare(){
 if(!comparison)return
 comparison.lesion.update(0)
 comparison=null
 document.body.classList.remove('compare','hunting')
 resetViewCamera()
}
function startCompare(c,lesion,f,target,alveoli,hunt){
 const [,,title,steps,task,source]=c
 camera.lookAt(target)
 comparison={c,steps,lesion,f,alveoli,hunt,amount:hunt?(alveoli?.81:1):0,playing:!hunt&&!reduced,clock:0,
  target,eye:player.clone(),right:v(1,0,0).applyQuaternion(camera.quaternion),up:v(0,1,0).applyQuaternion(camera.quaternion),
  x:0,y:0,zoom:1,fingers:new Map()}
 document.body.classList.add('compare')
 document.body.classList.toggle('hunting',hunt)
 $('#caseTitle').textContent=title
 $('#caseSource').href=source
 $('#endCase').textContent=hunt?'退出挑战':'自由探索'
 $('#caseNext').hidden=true
 $('#caseSteps').replaceChildren()
 if(hunt){
  $('#caseTitle').textContent='观察挑战　'+(cases3D.indexOf(c)+1)+' / '+cases3D.length
  $('#caseText').textContent='请点出'+task[0]+'。'
 }else{
  steps.forEach(([end,name],i)=>{
   const b=document.createElement('button')
   b.textContent=name
   b.onclick=()=>seekCase(i?end:0)
   $('#caseSteps').append(b)
  })
  describeChange()
 }
 caseView()
}
function caseView(x=0,y=0,zoom=1){
 const c=comparison
 c.x=clamp(x,-1,1);c.y=clamp(y,-1,1);c.zoom=clamp(zoom,1,2.5)
 // Shift the viewpoint inside the lumen. Limit the diagonal to avoid crossing its wall.
 const limit=c.c[0]===3?.18:c.c[0]===8?.32:.59
 const span=Math.min(c.f.r*limit,c.eye.distanceTo(c.target)*.27)/Math.max(1,Math.hypot(c.x,c.y))
 player.copy(c.eye).addScaledVector(c.right,c.x*span).addScaledVector(c.up,c.y*span)
 camera.up.copy(c.up)
 camera.lookAt(c.target)
 camera.up.set(0,1,0)
 camera.zoom=c.zoom
 camera.far=175
 camera.setViewOffset(innerWidth,innerHeight,0,innerHeight*(c.hunt?.045:.095),innerWidth,innerHeight)
 c.drawn=null
 $('#caseZoom').textContent=c.zoom>1.01?'复位':'特写'
}
function seekCase(amount,playing=false){
 comparison.normal=false
 comparison.playing=playing
 comparison.amount=amount
 describeChange()
}
function describeChange(){
 const {steps,amount,playing,normal}=comparison
 const i=normal?0:steps.findIndex(([end])=>amount<=end)
 const slider=$('#severity')
 if(slider.valueAsNumber!==Math.round(amount*100))slider.value=Math.round(amount*100)
 if(comparison.stage!==i){
  comparison.stage=i
  $('#caseText').textContent=steps[i][2]
  slider.setAttribute('aria-valuetext',steps[i][1])
  Array.from($('#caseSteps').children).forEach((b,k)=>b.setAttribute('aria-current',k===i?'step':'false'))
 }
 const label=normal?'返回':playing?'暂停':amount===1?'重播':amount?'继续':'播放'
 if($('#casePlay').textContent!==label)$('#casePlay').textContent=label
 const toggle=$('#caseNormal')
 if(toggle.getAttribute('aria-pressed')!==String(!!normal)){
  toggle.setAttribute('aria-pressed',String(!!normal))
  toggle.textContent=normal?'返回病变':'正常对照'
 }
}
function huntTap(x,y){
 const c=comparison
 if(!c?.hunt||c.solved||c.drawn==null)return
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(2*x/innerWidth-1,1-2*y/innerHeight),camera)
 const hint=c.c[4][1]
 if(!c.lesion.hit(ray)){
  $('#caseText').textContent='再试试。'+hint
  return
 }
 c.solved=true
 flash()
 $('#caseText').textContent='找到了！'+c.steps.at(-1)[2]
 const next=cases3D[cases3D.indexOf(c.c)+1],button=$('#caseNext')
 button.hidden=false
 button.textContent=next?'下一关 ›':'完成挑战'
 button.onclick=()=>{
  if(next)return openCase(next,true)
  outside()
  show('全部找到！','观察挑战 · 6 / 6','<p>你找到了血栓、免疫细胞、黏液、两种结石和胃溃疡。回到演示可以拖动进度，看看它们怎样出现。</p>',[['回看演变',showCases],['回到体外']])
 }
}
function loadCase(hash){
 const m=/^#case\/(\d)\/(\d)\/(\d{1,3})\/(L|R)$/.exec(hash)
 if(!m||+m[3]>100)return showCases()
 const c=cases3D.find(row=>row[0]===+m[1]&&row[1]===+m[2])
 if(!c)return showCases()
 if(c[0]===2)lung=m[4]==='R'?-1:1
 openCase(c)
 seekCase(+m[3]/100)
}
function shareCase(){
 const {c,hunt,normal,amount}=comparison
 const hash=hunt?'#hunt':'#case/'+c[0]+'/'+c[1]+'/'+(normal?0:Math.ceil(amount*100-1e-7))+'/'+(lung===1?'L':'R')
 return shareLink(hash,hunt?'观察挑战':c[2],hunt?'挑战链接已复制':'当前进度的链接已复制')
}
async function shareLink(hash,title,notice){
 const url=location.origin+location.pathname+'?'+$('#loading').dataset.game.split('?')[1]+hash
 if(navigator.share)try{
  await navigator.share({title:'人体世界 3D · '+title,url})
  return
 }catch(e){if(e.name==='AbortError')return}
 try{
  await navigator.clipboard.writeText(url)
  say(notice)
 }catch{
  show('分享链接','人体世界 3D','<p>长按下方链接复制，发给朋友即可打开。</p><input id="caseUrl" readonly aria-label="游戏链接">',[['返回']])
  const input=$('#caseUrl')
  input.value=url;input.select()
 }
}

// Shared by the HUD, next-stop control and junction labels, including older mobile browsers.
function stopIndex(stops,segment,u){
 for(let i=stops.length-1;i>=0;i--){
  const [part,start]=stops[i]
  if(part<segment||part===segment&&start<=u)return i
 }
 return -1
}
const anatomyStops=[
 [
  [0,0,'下腔静脉','下半身的静脉血沿此上行，途中接收肾静脉、肝静脉的血，回到右心房。'],
  [1,0,'右心房','上、下腔静脉和冠状窦汇入右心房。血液接着流向三尖瓣。'],
  [2,0,'三尖瓣','右心室舒张时，血液通过三尖瓣从右心房进入右心室。'],
  [3,0,'右心室','右心室收缩，把低氧血经肺动脉瓣泵入肺动脉干。'],
  [4,0,'肺动脉瓣','瓣叶顺着射血方向打开，关闭时防止血液倒流回右心室。'],
  [5,0,'肺动脉干','肺动脉干离开右心室后，分为左、右肺动脉。'],
  [5,.28,'肺动脉','沿其中一侧进入肺，动脉在肺内逐级分支。'],
  [5,.78,'肺小动脉','低氧血经过更细的动脉，进入包绕肺泡的毛细血管网。'],
  [6,0,'肺毛细血管','氧从肺泡扩散进血液，二氧化碳反向扩散进肺泡。'],
  [7,0,'肺小静脉','经过气体交换的血液从毛细血管汇入小静脉。'],
  [7,.3,'肺静脉','肺静脉把富氧血送回左心房。'],
  [8,0,'左心房','来自双肺的富氧血在这里汇合，接着流向二尖瓣。'],
  [9,0,'二尖瓣','左心室舒张时，血液从左心房通过二尖瓣流入左心室。'],
  [10,0,'左心室','左心室的肌壁收缩，把血液经主动脉瓣泵入主动脉。'],
  [11,0,'主动脉瓣','射血时打开，关闭时防止主动脉内的血液倒流回左心室。'],
  [12,0,'主动脉根部','左、右冠状动脉从主动脉根部发出，向心肌供血。'],
  [12,.17,'升主动脉','血液从主动脉根部向上流，进入主动脉弓。'],
  [12,.27,'主动脉弓','弓上的分支通向头颈和上肢。主路向后转弯，沿胸部下降。'],
  [12,.39,'胸降主动脉','沿胸部下行，穿过膈肌的主动脉裂孔后续为腹主动脉。'],
  [12,.51,'腹主动脉','向下经过肠系膜上动脉和肾动脉等分支，最后分成左右髂总动脉。'],
  [13,0,'髂总动脉','沿一侧髂总动脉下行，在髂内、髂外动脉的分叉处转向髂外动脉。'],
  [13,.18,'髂外动脉','向下经过腹股沟韧带深面后，延续为股动脉。'],
  [13,.37,'股动脉','这里沿供应大腿肌肉的股深动脉分支前进。'],
  [13,.55,'股深动脉','股深动脉的分支把血液送入大腿肌肉内的小动脉。'],
  [13,.79,'小动脉与微动脉','管径逐渐变小，血液流进肌肉中的毛细血管网。'],
  [14,0,'组织毛细血管','血液向肌肉组织供应氧和营养物质，接收二氧化碳。'],
  [15,0,'微静脉与小静脉','毛细血管内的血液逐级汇集，沿大腿深部静脉回流。'],
  [15,.24,'股深静脉','大腿深部的部分静脉血经股深静脉汇入股静脉。'],
  [15,.43,'股静脉','向上经过腹股沟韧带深面后，延续为髂外静脉。'],
  [15,.64,'髂外静脉','髂外静脉与髂内静脉汇合，形成同侧髂总静脉。'],
  [15,.83,'髂总静脉','左右髂总静脉汇成下腔静脉，血液沿下腔静脉回心。']
 ],
 [
  [0,0,'口腔','牙齿咀嚼食物，舌把混合了唾液的食团向后推入口咽。'],
  [1,0,'口咽','食团从口腔经过口咽，继续向下到达喉咽。'],
  [1,.12,'喉咽','前方是喉口。吞咽时气道受到保护，食团从后方进入食管。'],
  [1,.25,'食管','食管在气管后方下行，穿过膈肌，靠蠕动把食团送向胃。'],
  [2,0,'贲门','食管与胃在这里相接，食团进入胃腔。'],
  [2,.14,'胃','胃壁收缩使食物和胃液混合，形成食糜，向胃窦移动。'],
  [2,.68,'胃窦','胃窦在胃的出口附近，收缩时帮助进一步研磨和混合食糜。'],
  [2,.87,'幽门','幽门括约肌调节胃排空，食糜分批进入十二指肠。'],
  [3,0,'十二指肠','小肠的第一段，沿胰头周围弯成近似 C 形。'],
  [3,.29,'十二指肠降部','胆汁和胰液通常经十二指肠大乳头进入肠腔，参与消化。'],
  [3,.62,'十二指肠水平部','肠管从身体右侧横向左侧，随后向上弯。'],
  [3,.81,'十二指肠升部','沿脊柱左侧向上，到十二指肠空肠曲转入空肠。'],
  [4,0,'空肠','空肠有丰富的环形皱襞和绒毛，许多营养物质在这里被吸收。'],
  [4,.45,'回肠','小肠的末段继续消化和吸收，末端通常在右下腹接入大肠。'],
  [4,.93,'回盲瓣','肠内容物从回肠进入盲肠，回盲瓣有助于限制反流。'],
  [5,0,'盲肠','大肠起始于右下腹。阑尾连在盲肠上，主路向上进入升结肠。'],
  [5,.105,'升结肠','沿身体右侧向上，到肝脏下方的结肠右曲转向左侧。'],
  [5,.32,'横结肠','从身体右侧横向左侧，靠近脾脏时在结肠左曲向下转弯。'],
  [5,.58,'降结肠','沿身体左侧向下，接入乙状结肠。'],
  [5,.77,'乙状结肠','弯曲成近似 S 形，向盆腔内延伸并接入直肠。'],
  [6,0,'直肠','直肠暂存粪便，排便时将内容物推向肛管。'],
  [6,.68,'肛管','消化道末端的短管，肛门内、外括约肌参与控制排便。'],
  [6,.86,'肛门','排便时，粪便通过肛门排出体外。']
 ],
 [
  [0,0,'鼻孔','吸气时，外界空气经鼻孔进入鼻前庭，再进入鼻腔深部。'],
  [0,.18,'鼻腔','鼻甲周围的黏膜帮助温暖和湿润空气，气流经后鼻孔进入鼻咽。'],
  [1,0,'鼻咽','鼻腔后方的气流沿咽部向下进入口咽。'],
  [1,.31,'口咽','口咽与口腔相通，来自鼻腔或口腔的气流都可经这里进入喉咽。'],
  [1,.61,'喉咽','吸气时空气向前进入喉。吞咽时食团沿后方通道进入食管。'],
  [2,0,'喉','空气从喉口进入喉腔，继续向下通过声门。'],
  [2,.57,'声门裂','两侧声带之间的开口，呼吸时空气由此通过。'],
  [3,0,'气管','气管由 C 形软骨环支撑，在食管前方通往胸腔。'],
  [3,.86,'气管分叉','气管在这里分成左、右主支气管。沿其中一侧进入肺。'],
  [4,0,'主支气管','左右主支气管分别通往左右肺，再分出供应各肺叶的支气管。'],
  [4,.32,'叶支气管','右肺通常有三条叶支气管，左肺有两条。每条再分出段支气管。'],
  [4,.62,'段支气管','段支气管通向各肺段，继续分支成更细的小支气管和细支气管。'],
  [5,0,'细支气管','细支气管管壁不再有软骨，空气沿细小的分支继续前进。'],
  [5,.39,'终末细支气管','这里是单纯传导空气的最后一级，接下来进入呼吸性细支气管。'],
  [5,.66,'呼吸性细支气管','管壁上已经出现肺泡，可以交换气体。前方通向肺泡管。'],
  [6,0,'肺泡管','管壁布满肺泡开口，末端通向肺泡囊。'],
  [6,.28,'肺泡囊','多个肺泡共同开口于一个空间，像一簇小气囊。'],
  [6,.5,'肺泡','氧穿过薄薄的气血屏障进入血液，二氧化碳从血液进入肺泡。']
 ],
 [
  [0,0,'小肾盏','尿液经肾乳头上的乳头管开口流入小肾盏。'],
  [0,.54,'大肾盏','几个小肾盏汇成大肾盏，尿液继续流向肾盂。'],
  [1,0,'肾盂','大肾盏汇入漏斗形的肾盂，肾盂下方逐渐收窄并接入输尿管。'],
  [2,0,'输尿管','输尿管向下通入盆腔，管壁蠕动把尿液推向膀胱。'],
  [2,.85,'输尿管膀胱连接处','输尿管末段斜穿膀胱壁，有助于防止尿液反流。'],
  [3,0,'膀胱','左右输尿管分别开口于膀胱，尿液在这里暂时储存。'],
  [3,.76,'膀胱颈','排尿时，尿液通过膀胱颈处的尿道内口进入尿道。'],
  [4,0,'尿道','排尿时，尿液从膀胱沿尿道流向尿道外口。'],
  [4,.81,'尿道外口','尿液经尿道外口排出体外。']
 ]
]
// Landmarks in a front view (+x subject's left, +y down, +z anterior).
// Magnify bends so the camera can pass. X rotation keeps the view stable during vertical travel.
function bodyVector(x,down,front){
 return v(x,-.839*down-.544*front,-.544*down+.839*front)
}
function lumenPath(kind,dist){
 const routes={
  // Approximate centre lines in body axes. Chambers and bends are enlarged for flight.
  0:[[[ -34,188,3],[-43,107,3],[-69,20,2]],
     [[-76,-18,19],[-73,-12,52],[-62,9,75]], [[-52,35,90]],
     [[-43,77,98],[-18,86,115],[-1,66,119],[0,24,110]], [[-4,-9,104]],
     [[1,-52,95],[43,-91,62],[136,-83,13]],
     [[186,-58,-13],[196,-7,-44],[166,24,-51]],
     [[126,19,-49],[80,9,-40],[44,-4,-21]],
     [[44,-1,9],[65,14,36]], [[75,34,48]],
     [[94,70,60],[88,104,68],[57,120,67],[24,93,56],[16,41,49]], [[11,10,47]],
     [[13,-24,39],[44,-60,8],[66,-55,-69],[53,55,-111],[26,186,-82]],
     [[33,234,-58],[83,320,-23],[107,428,3]],
     [[122,465,7],[112,499,22],[76,506,26],[48,468,25]],
     [[44,380,13],[32,294,14],[-14,232,8],[-34,188,3]]],
  4:[[[0,0,0],[55,2,-7],[102,9,-29]],[[152,-24,-28],[182,-18,-17]],
     [[209,6,6],[197,47,27],[164,47,23]],[[139,34,16],[105,55,7]],
     [[88,83,24],[59,86,47],[45,63,61]],[[13,35,67],[-56,25,42]]],
  5:[[[0,0,0],[4,40,42],[-9,99,67]],[[21,144,76],[9,164,119],[-35,146,109]],
     [[-49,110,86],[-36,53,63]],[[-48,-27,48],[-82,-57,27]],
     [[-135,-56,23],[-170,-89,15],[-148,-124,6]],[[-104,-132,-16],[-75,-150,-33]],
     [[-51,-170,-26],[-27,-198,-15]]],
  6:[[[0,0,0],[58,18,30],[76,88,61]],[[62,143,79],[24,150,114],[8,105,129]],
     [[5,59,113],[14,14,89]],[[-31,-15,62],[-58,-6,-13]]],
  7:[[[0,0,0],[37,-10,11],[69,13,37]],[[53,57,60],[16,45,78],[-27,55,67]],
     [[-53,111,47],[-81,130,33],[-105,90,31]], [[-113,49,50],[-149,33,75]],
     [[-182,63,57],[-210,135,19]]],
  8:[[[0,0,0],[53,14,-6],[90,46,-8]],[[97,88,-6],[95,133,4]],[[91,187,-18],[65,243,-7]]],
  9:[[[0,0,0],[34,-50,-24],[69,-59,-61]],[[98,-35,-92],[144,4,-117]]],
  10:[[[0,0,0],[-36,4,18],[-84,-6,25]],[[-142,0,21],[-187,37,41]]],
  1:[[[0,0,0],[0,0,-43],[0,5,-80]],
     [[0,34,-106],[0,92,-110],[7,142,-102]],
     [[51,168,-90],[79,210,-72],[49,252,-51],[-2,239,-52]],
     [[-39,247,-63],[-45,288,-86],[-6,311,-90],[29,304,-85]],
     [[70,327,-56],[48,361,-42],[-46,369,-52],[-74,397,-54],[-37,422,-54],[57,424,-56],[63,471,-46],[6,492,-47],[-65,487,-50],[-132,475,-41]],
     [[-147,407,-46],[-147,324,-48],[-117,286,-22],[-29,297,-1],[64,291,3],[121,271,-19],[139,311,-53],[132,422,-74],[111,482,-81],[63,509,-73],[8,526,-96]],
     [[0,569,-113],[0,617,-91]]],
  2:[[[0,0,0],[0,-7,-44],[0,6,-88]],[[0,30,-105],[0,59,-93]],[[0,86,-80],[0,111,-79]],
     [[0,202,-83],[0,267,-82]],[[lung*46,302,-86],[lung*82,352,-85]],[[lung*103,397,-92],[lung*125,441,-65]],[[lung*154,485,-39],[lung*158,537,-17]]],
  3:[[[0,0,0],[-36,34,5],[-56,49,10]],[[-90,69,8],[-97,104,6]],[[-94,202,4],[-111,294,13]],
     [[-132,346,38],[-147,427,51]],[[-147,470,53],[-147,516,105]]]
 }
 if(kind===0&&lung===-1)routes[0].splice(5,3,
  [[-12,-61,90],[-66,-89,54],[-136,-82,15]],
  [[-184,-58,-12],[-187,-5,-48],[-155,22,-61]],
  [[-90,20,-78],[-21,-6,-71],[31,-7,-26]])
 const path=routes[kind],knots=[path[0][0]],ends=[0]
 for(const part of path){knots.push(...part.slice(knots.length===1?1:0));ends.push(knots.length-1)}
 if(kind===0)knots.pop()
 const curve=new T.CatmullRomCurve3(knots.map(([x,y,z])=>bodyVector(x,y,z).multiplyScalar(kind===0?1.4:1)),kind===0)
 const scale=40,arcs=curve.getLengths(ends.at(-1)*scale)
 curve.arcLengthDivisions=arcs.length-1
 const samples=[]
 for(let i=0;i<path.length;i++){
  const a=arcs[ends[i]*scale],b=arcs[ends[i+1]*scale]
  for(let j=0;j<dist[i+1]-dist[i];j++)samples.push(curve.getPointAt((a+(b-a)*j/(dist[i+1]-dist[i]))/arcs.at(-1)))
 }
 samples.push(curve.getPoint(1))
 // Smooth abrupt curvature changes over a short distance without moving the endpoints.
 const last=samples.length-1
 const at=(i)=>samples[kind===0?(last+i)%last:clamp(i,0,last)]
 const center=samples.map((p,i)=>{
  const reach=kind===0?13:Math.min(9,i,last-i)
  const q=p.clone().multiplyScalar(reach+1)
  for(let j=1;j<=reach;j++)q.addScaledVector(at(i-j),reach+1-j).addScaledVector(at(i+j),reach+1-j)
  return q.divideScalar((reach+1)**2)
 })
 const tangent=center.map((p,i)=>center[Math.min(i+1,last)].clone().sub(center[Math.max(i-1,0)]).normalize())
 if(kind===0)tangent[0]=tangent[last]=center[1].clone().sub(center[last-1]).normalize()
 // Transport the section around bends. A fresh cross with world up would flip a vertical section.
 const axis=[],turn=new T.Quaternion()
 for(const [i,t] of tangent.entries()){
  if(!i||kind===2||kind===1&&i<dist[2])axis.push(v(-t.z,0,t.x).normalize())
  else axis.push(axis[i-1].clone().applyQuaternion(turn.setFromUnitVectors(tangent[i-1],t)))
 }
 if(kind===0){
  const angle=axis[last].angleTo(axis[0])*Math.sign(tangent[0].dot(v().crossVectors(axis[last],axis[0])))
  axis.forEach((a,i)=>a.applyAxisAngle(tangent[i],angle*i/last))
 }
 return (s,out)=>{
  const i=clamp(Math.floor(s),0,last-1),u=clamp(s-i,0,1)
  out.p.lerpVectors(center[i],center[i+1],u)
  out.t.lerpVectors(tangent[i],tangent[i+1],u).normalize()
  out.a.lerpVectors(axis[i],axis[i+1],u).projectOnPlane(out.t).normalize()
  out.b.crossVectors(out.a,out.t)
  out.speed=center[i].distanceTo(center[i+1])
 }
}

// Anterior, head to proximal thighs. Screen left is the person's right.
// Each pair list continues from the last point of the preceding passage segment.
const locatorTracks=[
 [[69,178],[69,134,68,109,66,102],[66,98,69,99],[71,104],[73,109,76,104,75,99],[75,95],
  [75,89,83,87,93,89],[99,87,103,91,102,97,96,100],[86,97,81,98],[82,102],[84,105],
  [88,112,82,109,79,103],[79,97],[78,89,82,84,86,86,85,93,79,102,79,166],
  [80,178,96,198,98,228],[100,237,94,241,88,234],[87,204,76,184,69,178]],
 [[75,35],[75,41],[75,55,75,92,79,119],[83,125,91,123,96,128,95,137,87,144,77,145,70,142],
  [65,142,63,145,64,152,70,156,80,154],
  [90,162,88,167,65,165,58,169,60,173,90,174,92,180,63,180,58,184,84,187,80,191,64,191,55,186,48,188],
  [47,178,47,158,50,154,72,159,90,156,100,151,103,155,103,182,100,190,91,194,82,193,76,198],
  [73,203,75,216]],
 [[75,29],[75,37],[75,50],[75,61],[75,82],[86,89,93,92],[99,98,97,106],[102,108,100,112]],
 [[94,153],[90,151],[87,155],[89,169,89,184,82,198],[77,201,75,207],[75,219]],
 [[79,147],[90,147],[98,141],[102,143,101,146,97,147],[94,150],[100,152,101,157,94,159],[89,153,69,153]],
 [[79,144],[77,154,72,167],[60,172,66,180,78,176],[73,163,71,143],[66,136,59,133],
  [48,134,45,129,51,125],[57,127,62,124],[68,119]],
 [[79,97],[86,96,90,103,88,112],[83,115,77,109],[82,103,85,99,79,96],[72,96,67,100]],
 [[98,141],[102,143,101,146],[97,146,99,149],[91,149,90,153,99,153],[102,156,98,159],[94,153]],
 [[46,127],[58,130,67,132],[67,138],[68,145,64,148]],
 [[56,141],[58,137,61,135],[64,135,67,138]],
 [[97,139],[92,143,87,142],[76,145,68,145,64,148]]
]
// Representative sites on this anterior diagram, independent of the exhibit scene layout.
const exhibitPins={
 heart:[78,102],alveoli:[54,99],neuron:[70,18],muscle:[123,92],liver:[57,126],
 kidney:[100,146],gut:[73,174],bone:[95,232],brain:[75,15],eye:[66,28],
 ear:[92,29],skin:[137,153],mouth:[75,36],stomach:[90,133],colon:[51,167],
 pancreas:[78,144],airway:[75,80],spleen:[105,128],urinary:[86,167],pelvis:[75,194],
 prostate:[75,211],thyroid:[75,54],lymph:[51,67]
}
function drawLocator(name,kind=-1,index,u,dir=1,lung=1){
 const label=$('#here'),canvas=$('#locator'),track=locatorTracks[kind]??[]
 if(label.textContent!==name)label.textContent=name
 const c=canvas.getContext('2d'),exhale=kind===2&&dir<0
 c.save();c.setTransform(canvas.width/150,0,0,canvas.height/250,0,0)
 c.clearRect(0,0,150,250);c.lineJoin=c.lineCap='round'
 function silhouette(d,fill,stroke='#9dd7ff82',width=1.2){
  const p=new Path2D(d)
  c.fillStyle=fill;c.fill(p);c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)
 }
 function mark(x,y){
  c.beginPath();c.arc(x,y,13,0,Math.PI*2)
  c.fillStyle='#ffcb4340';c.fill();c.strokeStyle='#ffe991c9';c.lineWidth=1.6;c.stroke()
  c.beginPath();c.arc(x,y,7,0,Math.PI*2)
  c.strokeStyle='#091422';c.lineWidth=6;c.stroke()
  c.fillStyle='#ffcc48';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke()
 }
 if(!track.length&&name!=='体外'&&!exhibitPins[rooms[region].kind]){
  // A cell and its DNA have no unique body location.
  silhouette('M12 112C7 39 126 27 140 110C149 197 24 212 12 112Z','#164763','#84ede4',2)
  silhouette('M47 109C48 67 109 77 108 113C106 159 45 151 47 109Z','#6976b7','#a4cfff',2)
  c.font='bold 22px system-ui,sans-serif';c.textAlign='center';c.fillStyle='#c5ecff'
  c.fillText('细胞示意',75,220)
  mark(rooms[region].kind==='dna'?76:30,110)
  c.restore();return
 }
 silhouette('M75 3C57 3 52 18 57 32Q58 39 64 45L63 54Q58 58 34 65Q19 69 18 89L10 131L3 185Q8 190 15 186L30 134L38 98C40 113 45 124 42 148Q36 169 34 186Q32 198 39 247H69L75 215L81 247H111Q118 198 116 186Q114 169 108 148C105 124 110 113 112 98L120 134L135 186Q142 190 147 185L140 131L132 89Q131 69 116 65Q92 58 87 54L86 45Q92 39 93 32C98 18 93 3 75 3Z','#194260df','#9fe8ffcb',2.1)
 c.font='bold 17px system-ui,sans-serif';c.textAlign='center'
 c.fillStyle='#c5ecff';c.fillText('右',27,45);c.fillText('左',123,45)
 c.strokeStyle='#b7e0ff43';c.lineWidth=1.3
 c.stroke(new Path2D('M67 28h2M81 28h2M75 29v3M71 35q4 2 8 0M66 46q9 7 18 0M38 70Q60 64 74 73Q90 64 112 70M45 183Q65 188 75 206Q85 188 105 183'))
 const blood=kind===0,air=kind===2,kidney=[3,4,7].includes(kind),bile=kind>=8
 for(const side of [-1,1]){
  c.save()
  if(side<0){c.translate(150,0);c.scale(-1,1)}
  const lit=(air||blood)&&lung===side
  silhouette('M82 77Q83 62 93 68Q109 79 108 113Q108 120 100 116Q91 112 83 115Q76 106 82 77Z',lit?'#358987aa':'#2f637679')
  c.strokeStyle=lit?'#9efef65c':'#a9ddff35'
  c.stroke(new Path2D('M75 54V82L93 92L99 98L97 106M92 92L96 81M96 100L104 101M93 92L89 104'))
  c.restore()
 }
 silhouette('M66 91Q69 84 78 89C90 90 94 102 89 116Q79 117 69 111Q60 105 66 91Z',blood||kind===6?'#bf405ab8':'#8c3c5e7d')
 silhouette('M42 130Q42 115 65 117L84 121Q78 130 68 135L47 144Q40 145 42 130Z',bile||kind===5?'#aa673aab':'#87514a78')
 silhouette('M79 118Q81 125 89 121C103 116 103 142 90 146Q83 149 70 143L73 140Q85 140 76 119Z',kind===1?'#cf765f99':'#92566676')
 if(bile||kind===1||kind<0){
  silhouette('M62 134Q61 144 54 144Q50 137 62 134Z','#9eaf47c4')
  silhouette('M65 146Q70 140 87 141L100 137Q95 147 78 147Q65 154 65 146Z','#df945e9e')
 }
 for(const side of [-1,1]){
  c.save()
  if(side<0){c.translate(150,5);c.scale(-1,1)}
  silhouette('M88 145C90 134 103 131 106 143Q111 162 101 165Q91 168 89 158Q96 151 88 145Z',kidney&&side>0?'#a35371c9':'#86455969')
  c.restore()
 }
 c.strokeStyle=kind===1||kind===5?'#ef936e8b':'#ac879751';c.lineWidth=5
 c.stroke(new Path2D('M48 189V158Q47 153 54 155Q76 164 99 151Q104 150 103 159V182Q101 194 91 194H82Q75 194 75 205'))
 c.lineWidth=2.6;c.stroke(new Path2D('M58 169Q72 163 90 169L60 176L89 182L60 187'))
 if(kidney||kind<0){
  c.lineWidth=1;c.strokeStyle='#f6d983a1';c.stroke(new Path2D('M61 158Q60 185 68 198M88 154Q92 185 82 198'))
  silhouette('M65 201C65 192 85 192 85 201Q84 208 75 209Q66 208 65 201Z','#dca8567a')
 }
 if(bile){
  c.lineWidth=1.6;c.strokeStyle='#b2efaa91'
  c.stroke(new Path2D('M46 127L67 132V138L68 145L64 148M56 141L61 135L67 138M97 139L68 145'))
 }
 const blue='#49c4ff',red='#ff7271',gold='#ffd771',mixed='#c2a1fd'
 function tint(i){
  if(blood)return i===6||i===14?mixed:i<6||i===15?blue:red
  if(kind===4||kind===5||kind===6){
   const exchange=kind===4?4:1
   return i<exchange?red:i===exchange?mixed:blue
  }
  return [null,'#ffba71',exhale?'#ffce7d':'#69ffdb',gold,null,null,null,'#91f3ff','#a7fc8c','#a7fc8c','#ffa5df'][kind]
 }
 function arrow(x,y,a,size){
  c.save();c.translate(x,y);c.rotate(a+(exhale?Math.PI:0));c.scale(size,size)
  c.beginPath();c.moveTo(1,0);c.lineTo(-.85,-.78);c.lineTo(-.4,0);c.lineTo(-.85,.78);c.closePath()
  c.lineWidth=.32;c.strokeStyle='#05192e';c.stroke();c.fillStyle='#fff';c.fill();c.restore()
 }
 let pin=name==='体外'?[46,32]:exhibitPins[rooms[region].kind]
 for(let j=1;j<track.length;j++){
  const i=j-1,pts=track[j].slice(),live=i===index
  if(lung===-1&&air)for(let k=0;k<pts.length;k+=2)pts[k]=150-pts[k]
  if(lung===-1&&blood&&i>=5&&i<=7)for(let k=0;k<pts.length-(i===7?2:0);k+=2)pts[k]=150-pts[k]
  const prev=track[j-1]
  let x=prev.at(-2),y=prev.at(-1),len=0
  if(lung===-1&&(air||blood&&(i===6||i===7)))x=150-x
  const edges=[]
  c.beginPath();c.moveTo(x,y)
  for(let k=0;k<pts.length;k+=2){
   const dx=pts[k]-x,dy=pts[k+1]-y,d=Math.hypot(dx,dy)
   edges.push({x,y,dx,dy,d,start:len,angle:Math.atan2(dy,dx)})
   x+=dx;y+=dy;len+=d;c.lineTo(x,y)
  }
  if(journey)c.globalAlpha=i>index?.45:1
  c.strokeStyle='#061529ae';c.lineWidth=live?4.7:3.6;c.stroke()
  c.strokeStyle=tint(i);c.lineWidth=live?4:2.4;c.stroke()
  function locate(t){
   const e=edges.find(p=>p.start+p.d>=t)||edges.at(-1),v=(t-e.start)/e.d
   return [e.x+e.dx*v,e.y+e.dy*v,e.angle]
  }
  const n=Math.round(len/29)
  for(let k=0;k<n;k++)arrow(...locate(len*(k+.5)/n),2.95)
  if(live){
   let d=len*Math.max(0,Math.min(1,u))
   if(kind===1&&i===1)d=u<.25?14*u/.25:14+(len-14)*(u-.25)/.75
   pin=locate(d)
  }
 }
 c.globalAlpha=1
 mark(...pin)
 if(journey)arrow(...pin,5)
 c.restore()
}

// Branches share the same passage engine. "from" and "into" are positions on the parent route.
passages.push(
 {title:'肾脏血流',section:['肾动脉','入球小动脉','肾小球毛细血管','出球小动脉','管周毛细血管','肾静脉'],
  sizes:[105,78,115,76,102,106],radii:[16,12,11,10,11,17],link:[19,5,5,5,5,19],
  from:[0,12,.82],into:[0,0,.36],exchange:4,
  tips:['腹主动脉分出肾动脉，向肾脏送血。','肾内动脉逐级分支，血液经入球小动脉流入肾小球。','青色小点表示水等小分子滤入肾小囊，血细胞仍在血管内。','血液经过出球小动脉继续流动。','部分水和溶质从肾小管重吸收，回到周围的毛细血管。','静脉血逐级汇集，经肾静脉回到下腔静脉。']},
 {title:'肠肝血流',section:['肠系膜上动脉','小肠毛细血管','肠系膜上静脉','肝门静脉','肝血窦','中央静脉','肝静脉'],
  sizes:[99,108,82,86,119,76,86],radii:[15,10,13,17,13,11,16],link:[6,6,6,4,4,4,4],
  from:[0,12,.58],into:[0,0,.69],exchange:1,
  tips:['腹主动脉分出的肠系膜上动脉供应大部分小肠。','许多水溶性营养物质穿过绒毛上皮进入血液。','血液汇入肠系膜上静脉，它通常与脾静脉汇合形成门静脉。','门静脉血经肝内分支进入肝血窦。','这里还有肝动脉供血。肝细胞与血液交换物质。','肝血窦的血液向中央静脉汇集。','血液经肝静脉进入下腔静脉。']},
 {title:'心肌供血',section:['冠状动脉','心肌毛细血管','心大静脉','冠状窦'],
  sizes:[128,126,92,78],radii:[16,11,13,16],link:[0,0,0,0],
  from:[0,12,.13],into:[0,1,.59],exchange:1,
  tips:['左右冠状动脉起自主动脉根部。这里沿左冠状动脉的一支前进。','淡蓝色小点表示氧从血液扩散到心肌。','这一部分心肌的静脉血流入心大静脉。','冠状窦将大部分心肌的静脉血送回右心房。']},
 {title:'滤液与尿液',section:['肾小囊腔','近端小管','髓袢','远端小管','集合管'],
  sizes:[85,116,106,90,98],radii:[22,14,10,12,16],link:[5,5,5,5,19],into:[3,0,.18],
  tips:['滤过屏障的另一侧是肾小囊腔，滤液从这里流入近端小管。','刷状缘增大表面积。大量水和有用物质在这里被重吸收。','滤液沿降支深入肾髓质，再沿升支返回。','肾小管继续调节盐和水的平衡。','尿液经集合管和乳头管到达肾乳头，再流入肾小盏。']},
 {title:'肝脏与胆管',section:['肝内胆管','肝总管','胆总管'],
  sizes:[96,88,121],radii:[11,13,14],link:[4,4,16],into:[1,3,.44],
  tips:['肝细胞产生的胆汁经毛细胆管汇入肝内胆管。','左右肝管汇成肝总管。这里沿向十二指肠排出的方向观察。','肝总管与胆囊管汇合形成胆总管。胆汁通常与胰液经共同开口排入十二指肠。']},
 {title:'胆囊排空',section:['胆囊','胆囊管'],sizes:[104,85],radii:[23,11],link:[16,16],into:[8,2,.05],
  tips:['胆囊储存并浓缩胆汁。这里演示进食后胆囊排空。','胆汁经胆囊管流向胆总管。储存胆汁时，胆囊管内的流向相反。']},
 {title:'胰液通道',section:['胰腺小导管','主胰管'],sizes:[83,112],radii:[10,13],link:[16,16],into:[1,3,.44],
  tips:['胰腺的外分泌部分产生消化液，流入细小导管。','小导管汇入主胰管。这里演示它和胆总管共同开口于十二指肠的情形。']}
)
const ports=[]
function port(spot,angle,label,target,type='out',note=''){
 ports.push({spot,angle,label,target,type,note})
}
passages.forEach((p,k)=>{
 if(p.from)port(p.from,k===5?2.92:.26,p.section[0], [k,0])
 if(p.into&&k!==10)port(p.into,k===4||k===8?.24:2.85,k===8?'胆胰管开口':p.section.at(-1),[k,p.section.length-1],'in')
})
port([1,1,.13],-Math.PI/2,'喉 → 气管',[2,2],'out','呼吸时空气可以从咽进入喉。切换到呼吸路线后，看到的是气流，食物不会跟着进入气道。')
port([2,1,.69],Math.PI/2,'咽 → 食管',[1,1,1,.26],'out','吞咽时会厌等结构保护气道，食团经咽进入食管。这里切换到吞咽路线。')
function spotName([k,i,u]){
 const stops=anatomyStops[k]
 return stops?.[stopIndex(stops,i,u)]?.[2]??passages[k].section[i]
}
function barrier(a,b,why){
 for(const [start,end] of [[a,b],[b,a]])port(start,2.82,spotName(end),[end[0],end[1],1,end[2]],'exchange',why)
}
barrier([0,6,.6],[2,6,.58],'空气和血液之间隔着肺泡壁与毛细血管壁。氧和二氧化碳在两侧扩散。')
barrier([4,2,.61],[7,0,.64],'血液与滤液之间隔着肾小球滤过屏障。水和许多小分子通过，血细胞和大部分蛋白质留在血液中。')
barrier([5,1,.6],[1,4,.42],'营养物质要经过肠上皮等结构才能进入毛细血管。食团和肠腔内的菌群继续留在肠腔中。')
barrier([5,4,.55],[8,0,.57],'肝细胞从血液中摄取物质，并向另一侧的胆小管分泌胆汁。血液和胆汁走不同的通道。')
function takePort(p){
 const run=()=>beginTrip(...p.target)
 if(p.target[0]===8&&p.type==='in'){
  show('十二指肠大乳头','胆胰管开口','<p>这里展示两管汇合后共同开口的情况。选一条管道，跟随胆汁或胰液流入十二指肠。</p>',[['从胆总管出发',run],['从主胰管出发',()=>beginTrip(10,1)],['留在这里']])
 }else if(p.note){
  const membrane=p.type==='exchange'
  show(p.label,membrane?'交换界面 · 两侧不相通':'咽部 · 选择去向','<p>'+p.note+'</p>',[[membrane?'换到另一侧':'进入这条路线',run],['留在这里']])
 }else run()
}
function showJunctions(){
 show('器官连接点','第一人称 · J','<p>点选一处定位到入口。点蓝色汇入口，可从支路顺流进入主干。金色表示隔着组织交换物质。</p><div id="nodeList"></div>',[['返回探索']])
 const list=$('#nodeList')
 function row(label,fn,cls=''){
  const b=document.createElement('button');b.className=cls;b.textContent=label
  b.onclick=()=>{panel.close();fn()};list.append(b)
 }
 row('体外 → 嘴唇 / 鼻孔',outside)
 row('口腔与肠道菌群',showFlora,'gold')
 for(const p of ports){
  const [k,i]=p.spot
  if(p.type==='exchange'&&k>p.target[0])continue
  const parent=spotName(p.spot)
  const text=p.type==='in'?p.label+' → '+parent:parent+(p.type==='exchange'?' ⇄ ':' → ')+p.label
  row(text,()=>{beginTrip(k,i);voyage.focus(p)},p.type)
 }
}
function showFlora(){
 show('口腔与肠道菌群','微观观察','<p>选择一个位置，点选彩色菌群看形态和作用。这里展示常驻菌群，健康的血液里不会放入这些模型。</p><div id="floraSites"></div><small>细菌经过放大，颜色和数量为示意，不能凭形状判定菌种。</small>',[['返回探索']])
 for(const i of [0,4,5,6]){
  const b=document.createElement('button')
  b.textContent=passages[1].section[i];b.onclick=()=>{panel.close();beginTrip(1,i);voyage.stop();voyage.flora(true)}
  $('#floraSites').append(b)
 }
}
// These are observation routes. Only side branches connect lumens. A membrane requires an explicit change of view.
let oralAir=false,lung=1,noseSide=1
function outside(){
 beginTrip(1,0,1,-1)
}
function startBreath(side){
 noseSide=side;oralAir=false
 beginTrip(2,0,1,.074)
}
function enterMouth(air){
 oralAir=air
 voyage.approach()
}
function showPath(){
 if(!voyage)return
 const k=voyage.kind
 const stops=anatomyStops[k]??passages[k].section.map((n,i)=>[i,0,n,passages[k].tips[i]])
 show(passages[k].title,'生理顺序 · 可点选定位','<p>按流动顺序排列。体内通道放大展开，右侧定位图表示大致位置。</p><div id="pathList"></div>',[['解剖定位',()=>openMap()],['继续探索']])
 for(const [index,u,name,tip] of stops){
  const b=document.createElement('button')
  b.textContent=name;b.title=tip
  if((k===2?$('#name').textContent.replace(/^[左右](?:肺 · )?/,''):$('#name').textContent)===name)b.className='primary'
  b.onclick=()=>{panel.close();beginTrip(k,index,1,Math.max(.015,u+.008));voyage.stop()}
  $('#pathList').append(b)
 }
}
function addOutside(scene,entry){
 const head=new T.Group()
 head.position.copy(entry.p)
 head.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(entry.a,entry.b,entry.t.clone().negate()))
 makeFace(head)
 scene.add(head)
 scene.background=new T.Color(0x031224)
}
const badgePool=[]
function labelPort(j,text,position,color,fn,dy=0){
 const p=position.clone().project(camera)
 if(Math.abs(p.x)>1.06||Math.abs(p.y)>.96||p.z>=1||p.z< -1)return j
 let b=badgePool[j]
 if(!b){
  b=document.createElement('button');badgePool.push(b);$('#ports').append(b)
 }
 if(b.textContent!==text)b.textContent=text
 if(b.className!==color)b.className=color
 b.onclick=fn;b.hidden=false
 const x=clamp((p.x+1)*innerWidth/2,75,innerWidth-75)
 const anchor=(1-p.y)*innerHeight/2
 const y=dy?clamp(anchor+dy,innerHeight<520?91:132,innerHeight-(touch&&innerHeight>525?222:90)):anchor
 b.style.left=Math.round(x)+'px';b.style.top=Math.round(y)+'px'
 return j+1
}
function hideBadges(first=0){
 for(let j=first;j<badgePool.length;j++)badgePool[j].hidden=true
}

// Keep one identifiable cell on the blood centreline. The surrounding instances
// recycle with the view, so their indices cannot be used to track a whole lap.
let journey=null
function startJourney(){
 beginTrip(0,0,1,0)
 voyage.follow()
}
function redCellJourney(inside,at,dist){
 const root=new T.Group()
 inside.add(root)
 const cell=new T.Mesh(blood.geometry,blood.material.clone())
 cell.material.shininess=32
 cell.material.specular.set(0xd27464)
 const rim=new T.Mesh(blood.geometry,new T.MeshBasicMaterial({color:0xffd88b,side:T.BackSide}))
 rim.scale.setScalar(1.045);cell.add(rim);root.add(cell)
 const gases=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial(),32)
 const oxygen=new T.Color(0x6cfeff),carbon=new T.Color(0xffcd71)
 for(let j=0;j<gases.count;j++)gases.setColorAt(j,j%2?carbon:oxygen)
 gases.frustumCulled=false
 root.add(gases)
 const dark=new T.Color(0x780727),bright=new T.Color(0xf62c2a)
 const f=at(0),behind=at(0),point=v(),rotation=new T.Matrix4()
 // Durations are presentation time, independent of real vessel length and transit time.
 const durations=[6,5,3,6,3,6,9,6,5,3,6,3,7,7,9,6]
 // Slow the clock at each valve so the tracked cell crosses the open leaflets.
 const beats=[0,7,12.51,12.99,19.09,19.52,26,36,43,48.51,48.99,55.09,55.52,63,71,81,88]
 const stages=[0,5,6,7,12,14,15]
 const side=lung===1?'左肺':'右肺'
 const titles=['回到右心','前往'+side,side+'换气','回到左心','奔向腿部','为肌肉供氧','静脉回流']
 const story=[
  '跟着金边红细胞出发。它正随低氧血流向右心房。',
  '下腔静脉把下半身的血液送进右心房。','慢放中。三尖瓣打开，红细胞进入右心室。',
  '右心室收缩，把血液泵向肺动脉。','慢放中。肺动脉瓣打开，血液流出右心室。',
  '肺动脉里的血含氧较少，正要去肺部换气。',
  '答对了！血红蛋白结合氧，红细胞逐渐变亮。',
  '肺静脉把刚获得氧的血液送回左心房。','血液从左心房流向左心室。',
  '慢放中。红细胞穿过打开的二尖瓣。','左心室收缩，把富氧血泵向全身。',
  '慢放中。经过主动脉瓣，离开左心室。','血液经过主动脉弓，沿降主动脉向下流动。',
  '沿左侧髂动脉进入股动脉，再经过分支到达肌肉。',
  '答对了！红细胞释放部分氧，颜色逐渐变深。',
  '血液沿腿部静脉回到下腔静脉，准备下一圈。'
 ]
 const hint=$('#rideHint'),answers=$('#gasChoice'),pause=$('#ridePause'),sound=$('#rideSound')
 const options=answers.querySelectorAll('button')
 const progress=$('#rideFill'),state=$('#rideState'),view=$('#rideView')
 let i,u,stage,paused,first,asking,passed,lastBeat,audio
 function setPause(on){
  paused=on
  pause.textContent=on?'继续':'暂停'
  pause.setAttribute('aria-pressed',String(on))
 }
 function setView(on){
  first=on
  view.textContent=on?'跟随视角':'第一视角'
  cell.visible=!on
  if(i===0)hint.textContent=on?'你正随低氧血从下腔静脉流向右心房。':story[0]
 }
 function enterPart(part){
  i=part;u=0
  if(stages.includes(i))stage=stages.indexOf(i)
  $('#rideLeg').textContent=(stage+1)+' / '+stages.length+'　'+titles[stage]
  $('#rideNext').textContent=i===15?'到终点':'下一段'
  state.textContent=i===6||i===14?'气体交换':i<6||i>14?'低氧血':'富氧血'
  $('#gasKey').hidden=true
  if(i===6||i===14)challenge()
  else hint.textContent=story[i]
 }
 function challenge(){
  asking=true;answers.hidden=false;$('#rideKeys').hidden=true
  hint.textContent=i===6?'来到肺泡旁，氧气会往哪边走？':'到达腿部肌肉，氧气会往哪边走？'
  options[0].textContent=i===6?'肺泡 → 血液':'肌肉 → 血液'
  options[1].textContent=i===6?'血液 → 肺泡':'血液 → 肌肉'
 }
 function answer(j){
  if(!asking)return
  if(j!==(i===6?0:1)){
   hint.textContent=i===6?'再想想，吸进的氧从肺泡出发。':'再想想，肌肉细胞需要消耗氧。'
   return
  }
  asking=false;passed++;answers.hidden=true;$('#rideKeys').hidden=false
  hint.textContent=story[i]
  $('#gasKey').hidden=false
  $('#oxygenWay').textContent=i===6?'氧气进入血液':'氧气进入肌肉'
  $('#carbonWay').textContent=i===6?'二氧化碳进入肺泡':'二氧化碳进入血液'
 }
 function silence(){
  audio?.close();audio=null
  sound.setAttribute('aria-pressed','false');sound.textContent='开启心音'
 }
 function thump(high){
  const t=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain()
  osc.frequency.setValueAtTime(high?146:112,t)
  osc.frequency.exponentialRampToValueAtTime(high?72:50,t+.115)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.22,t+.012)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.17)
  osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.18)
 }
 function start(){
  options.forEach((b,j)=>b.onclick=()=>answer(j))
  pause.onclick=()=>setPause(!paused)
  view.onclick=()=>setView(!first)
  $('#rideFree').onclick=()=>{voyage.enter(i,1,u);voyage.stop()}
  $('#rideNext').onclick=()=>{
   if(asking)return
   if(i===15){finish();return}
   enterPart(stages[stage+1]);setPause(false)
   voyage.tick(0,0)
  }
  // Short synthesized heart sounds follow the same clock as the valve motion.
  sound.onclick=()=>{
   if(audio){silence();return}
   try{
    const ctx=audio=new (window.AudioContext||window.webkitAudioContext)()
    ctx.resume().catch(()=>{if(ctx===audio){silence();say('浏览器未允许播放声音')}})
    sound.setAttribute('aria-pressed','true');sound.textContent='关闭心音'
   }catch{say('此浏览器无法播放心音')}
  }
  asking=false;passed=0;lastBeat=-1
  root.visible=true;answers.hidden=true;$('#rideKeys').hidden=false
  document.body.classList.add('riding')
  enterPart(0);setPause(false);setView(false)
 }
 function stop(){
  silence();root.visible=false;journey=null
  document.body.classList.remove('riding')
 }
 function finish(){
  voyage.enter(0,1,0);voyage.stop()
  show('红细胞回到起点','完成一圈 · '+passed+' / 2 次气体交换',
   '<p>这颗红细胞经过右心，在肺里携氧，经过左心把氧送到腿部肌肉，再随静脉血返回。</p><p>红细胞一直留在血管和心腔内，穿过交换屏障的是气体分子。</p><small>速度、比例、颜色及心音为示意。<a target="_blank" rel="noopener" href="https://www.nhlbi.nih.gov/health/heart/blood-flow">血流路线</a> · <a target="_blank" rel="noopener" href="https://www.nhlbi.nih.gov/health/lungs/respiratory-system">肺部换气</a></small>',
   [['再来一圈',startJourney],['自由探索'],['回到体外',outside]])
 }
 function move(dt){
  if(!paused&&!asking){
   u+=dt/durations[i]
   if(u>=1){
    if(i===15){finish();return}
    enterPart(i+1)
   }
  }
  const s=dist[i]+(dist[i+1]-dist[i])*u
  const beat=beats[i]+(beats[i+1]-beats[i])*u
  const soundStep=Math.floor(beat)+(beat%1>=.46?.5:beat%1>=.06?0:-.5)
  if(audio&&soundStep!==lastBeat&&!paused&&!asking)thump(!Number.isInteger(soundStep))
  lastBeat=soundStep
  progress.style.transform='scaleX('+s/dist.at(-1)+')'
  at(s,f)
  // Use local arc speed: the same model distance spans very different lengths of each route.
  const gap=clamp(f.r*.78,7,14)
  at(s-gap/f.speed,behind)
  rotation.makeBasis(f.a,f.b,point.copy(f.t).negate())
  cell.position.copy(f.p);cell.quaternion.setFromRotationMatrix(rotation)
  cell.rotateX(1.02+.29*Math.sin(s*.12));cell.rotateZ(.31*Math.cos(s*.089))
  const exchange=i===6||i===14
  const load=T.MathUtils.smoothstep(u,0,.89)
  cell.material.color.lerpColors(dark,bright,i===6?load:i===14?1-load:i>6&&i<14?1:0)
  player.copy(first?f.p:behind.p)
  const distance=player.distanceTo(f.p)
  cell.scale.setScalar(distance*.155)
  camera.up.copy(f.b)
  // Frame the cell clear of the lower controls on shorter screens.
  const pitch=innerHeight<740?-.085:innerWidth>innerHeight?-.04:.045
  camera.lookAt(point.copy(f.p).addScaledVector(f.t,first?10:0).addScaledVector(f.b,first?0:distance*pitch))
  camera.up.set(0,1,0)
  gases.visible=exchange&&!asking
  if(gases.visible){
   for(let j=0;j<gases.count;j++){
    const a=j*2.4,t=(u*4+j*.317)%1
    const r=((i===6)===(j%2===0)?1-t:t)*f.r
    dummy.position.copy(f.p).addScaledVector(f.a,Math.cos(a)*r).addScaledVector(f.b,Math.sin(a)*r)
     .addScaledVector(f.t,(first?7:0)+r*.32)
    dummy.scale.setScalar(.16*Math.min(1,t*10,(1-t)*10))
    dummy.updateMatrix();gases.setMatrixAt(j,dummy.matrix)
   }
   gases.instanceMatrix.needsUpdate=true
  }
  return {s,time:beat/1.14,step:paused||asking?0:(dist[i+1]-dist[i])*dt/durations[i]}
 }
 return {start,stop,move}
}

// Each actor has its own local pose. The journey controls its world transform.
function makeLifeActor(form){
 const root=new T.Group(),body=new T.Group(),{sin,cos,PI}=Math
 root.add(body)
 function material(color,opacity=1){
  const m=new T.MeshPhongMaterial({color,emissive:color,emissiveIntensity:.1,
   shininess:54,specular:0x79717b,fog:false,opacity,transparent:opacity<1,depthWrite:opacity===1})
  m.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float rim=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.7);
    outgoingLight+=rim*(vec3(.33,.52,.7)+.4*diffuseColor.rgb);
    diffuseColor.a+=.58*rim*(1.-diffuseColor.a);
    #include <opaque_fragment>`)
  }
  return m
 }
 function add(geo,color,alpha){
  const m=new T.Mesh(geo,material(color,alpha))
  body.add(m)
  return m
 }
 function sphere(r,color,opacity=1,fold=0){
  const g=new T.SphereGeometry(r,48,32)
  if(fold){
   const pos=g.attributes.position,p=v()
   for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i)
    p.multiplyScalar(1+fold*(sin(11*p.x+6*p.z)*cos(14*p.y)+.4*cos(30*p.z-7*p.y)*sin(20*p.x)))
    pos.setXYZ(i,p.x,p.y,p.z)
   }
   g.computeVertexNormals()
  }
  return add(g,color,opacity)
 }
 function globules(items,n=20){
  const m=new T.InstancedMesh(new T.SphereGeometry(1,n,Math.round(n*.7)),material(0xffffff),items.length)
  m.material.emissiveIntensity=.024
  const mat=new T.Matrix4()
  items.forEach(([p,r,c],i)=>{
   m.setMatrixAt(i,mat.makeScale(r,r,r).setPosition(p))
   m.setColorAt(i,new T.Color(c))
  })
  body.add(m)
 }
 const red=0xea1732,ivory=0xffe1a5
 if(form==='red'){
  // Darken the two recesses without changing the other cells in the vessel.
  const g=blood.geometry.clone(),p=g.attributes.position,shade=[]
  for(let i=0;i<p.count;i++){
   const radius=Math.hypot(p.getX(i),p.getZ(i))
   if(radius<.001)g.attributes.normal.setXYZ(i,0,Math.sign(p.getY(i)),0)
   const k=T.MathUtils.smoothstep(radius,.11,.77)
   shade.push(.32+.68*k,.12+.88*k,.48+.52*k)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(shade,3))
  const disc=add(g,0xd90e29)
  disc.material.vertexColors=true
  disc.rotation.set(.75,.18,-.24)
  disc.material.specular.set(0xc45b55)
 }else if(form==='oxygen'||form==='water'||form==='co2'){
  if(form==='water'){
   const a=52.25*PI/180
   globules([[v(0,-.2),.63,red],...[-1,1].map(s=>[v(s*.76*sin(a),.76*cos(a)-.2),.35,0xd9f6ff])],32)
  }else if(form==='co2'){
   globules([[v(-.63),.38,red],[v(),.41,0x324560],[v(.63),.38,red]],32)
  }else globules([[v(-.42),.57,red],[v(.42),.57,red]],32)
  body.rotation.z=form==='water'?-.19:.38
 }else if(form==='iron'){
  const iron=sphere(.86,0xc88d69)
  iron.material.specular.set(0xffeca4)
  iron.material.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 dir=reflect(-normalize(vViewPosition),normal);
    float h=dir.y+dir.x*.27;
    outgoingLight*=.22+.69*smoothstep(-.18,.03,h);
    outgoingLight+=vec3(.49,.72,.95)*pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.);
    outgoingLight+=vec3(.89,.74,.52)*exp(-42.*abs(h+.29));
    #include <opaque_fragment>`)
  }
 }else if(form==='sperm'){
  sphere(.26,0xe0f3ff).scale.set(1.5,.82,.86)
  const line=new T.CatmullRomCurve3([v(.26),v(.51,.05),v(.92,.25),v(1.34,-.18),v(1.91,.06)])
  add(new T.TubeGeometry(line,27,.047,7),0xb9d9ff)
  body.children.forEach(m=>m.position.x=-.66)
  body.scale.setScalar(.85);body.rotation.z=.42
 }else if(form==='glycogen'){
  const units=[]
  for(let j=0;j<6;j++){
   const ray=v(cos(j*PI/3),sin(j*PI/3),.25*cos(j*PI))
   for(let i=1;i<=4;i++)units.push([ray.clone().multiplyScalar(.205*i),.123,0x48cbcc])
   for(const sign of [-1,1]){
    const a=j*PI/3+sign*1.12
    for(let i=1;i<=2;i++)units.push([ray.clone().multiplyScalar(.57).addScaledVector(v(cos(a),sin(a),.18),i*.21),.112,0xffcc76])
   }
  }
  globules(units,12)
 }else if(form==='glucose'||form==='starch'||form==='lactate'){
  // Carbon and oxygen skeleton only. The short starch segment omits side groups.
  const chain=form==='starch',atoms=[],links=[]
  function link(a,b){
   const d=b.clone().sub(a)
   links.push(new T.CylinderGeometry(.053,.053,d.length(),8).rotateZ(PI/2)
    .applyQuaternion(new T.Quaternion().setFromUnitVectors(v(1),d.normalize()))
    .translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2))
  }
  if(form==='lactate'){
   const pts=[v(-.74,-.08),v(-.17,.23),v(.37,-.08),v(-.19,.86,.13),v(.37,-.74),v(.88,.24)]
   pts.forEach((p,i)=>atoms.push([p,.19,i<3?0x247587:red]))
   for(const [a,b] of [[0,1],[1,2],[1,3],[2,4],[2,5]])link(pts[a],pts[b])
  }else for(let j=chain?-1:0;j<=(chain?1:0);j++){
   const ring=[]
   for(let i=0;i<6;i++){
    const a=i*PI/3,x=cos(a),y=-sin(a)
    const p=v(j*1.6+.42*x,.42*y+.14*cos(j*PI),i%2?.075:-.075)
    ring.push(p)
    atoms.push([p,.157,i===5?red:0x247587])
    if(i)link(ring[i-1],p)
    if(!chain&&i<5){
     const side=v(.76*x,.76*y+.14,i===2||i===4?.29:-.29)
     atoms.push([side,.148,i===4?0x247587:red])
     link(p,side)
     if(i===4){
      const end=v(-.8,.75,.21)
      atoms.push([end,.14,red]);link(side,end)
     }
    }
   }
   link(ring[5],ring[0])
   if(j<1&&chain){
    const bridge=v(j*1.6+.8,0,-.18)
    atoms.push([bridge,.145,red])
    link(ring[0],bridge);link(bridge,v((j+1)*1.6-.42,-ring[0].y,.075))
   }
  }
  globules(atoms,16)
  add(mergeGeometries(links),0xffdfa1)
  body.rotation.z=chain?.42:-.24
  body.scale.setScalar(chain?.45:.86)
 }else{
  const platelet=form==='platelet'||form==='clot',active=form==='clot',white=form==='white'
  const embryo=form==='morula'||form==='egg'||form==='ovum'
  if(platelet){
   const core=sphere(active?.48:.94,0xffaf39,.84,active?.095:.026)
   core.scale.set(1,active?.82:.47,.74)
   if(!active)core.rotation.z=.34
   if(active){
    const arms=[],threads=[]
    for(let i=0;i<11;i++){
     const a=i*2.4,r=.81+.13*sin(i*9)
     arms.push(new T.ConeGeometry(.109,r,9).translate(0,r*.5,0)
      .rotateX(.53*cos(i*2)).rotateZ(a))
     const b=a+2.6+sin(i),p=v(cos(a),sin(a),.25*sin(5*a)),q=v(cos(b),sin(b),.35*cos(5*a))
     const mid=p.clone().lerp(q,.5).add(v(.18*sin(i),.16*cos(i),i%4?.13:-.5))
     threads.push(new T.TubeGeometry(new T.CatmullRomCurve3([p,mid,q]),12,.014,5))
    }
    add(mergeGeometries(arms),0xffbd54)
    add(mergeGeometries(threads),ivory,.68)
   }
  }else{
   const macro=form==='macro'
   sphere(.966,embryo?0xffcea4:macro?0x52ddd3:0x98dfff,embryo?.22:.31,macro?.096:white?.036:.009)
   if(macro){
    const curve=new T.CatmullRomCurve3([v(-.56,.23),v(-.44,-.17),v(-.17,-.48),v(.22,-.56)])
    add(new T.TubeGeometry(curve,24,.213,12),0x5441ac)
   }else if(white){
    const lobes=[v(-.11,-.4,.15),v(-.41,.12,.08),v(.07,.39,.1),v(.43,-.06,.15)]
    const parts=lobes.map(({x,y,z},i)=>new T.SphereGeometry(.27,24,16)
     .scale(.84,1.27,.94).rotateZ([1.4,.25,-1.15,-.31][i]).translate(x,y,z))
    parts.push(new T.TubeGeometry(new T.CatmullRomCurve3(lobes),24,.07,7))
    add(mergeGeometries(parts),0x5929ad)
   }else if(form==='precursor'){
    sphere(.64,0x773ec7,1,.031).position.set(-.07,.05,0)
    sphere(.176,0xe187ff).position.set(.15,.22,.52)
   }else if(form==='ovum'||form==='egg'){
    sphere(.827,0xea9162,.42)
    globules(form==='egg'?[[v(-.23,.1,.18),.24,0xffc663],[v(.23,-.11,.16),.24,0xe88ab7]]:[[v(),.29,0xffc663]])
   }else if(form==='morula'){
    const cells=[[v(),.36,0xffb78c]]
    for(let i=0;i<15;i++){
     const y=(i-7)/7.5,r=Math.sqrt(1-y*y),a=i*2.4
     cells.push([v(cos(a)*r,y,sin(a)*r).multiplyScalar(.586),.321+.016*sin(i),i%2?0xffae76:0xffcc90])
    }
    globules(cells)
   }else throw Error('Unknown life form: '+form)
  }
  if(form!=='morula'){
   const grains=[]
   for(let i=0;i<(platelet?46:142);i++){
    const y=sin(i*6.8),r=Math.sqrt(1-y*y),a=i*2.4
    const p=v(r*cos(a),y,r*sin(a)).multiplyScalar(.76+.126*cos(i*4.1))
    if(platelet)p.multiply(v(.84,.31,.57)).applyAxisAngle(v(0,0,1),.34).multiplyScalar(active?.5:1)
    grains.push([p,(platelet?.049:.024)+.013*sin(i*1.29),i%3?ivory:white?0xcf73ef:0xd14f47])
   }
   globules(grains,7)
  }
 }
 const tilt=body.rotation.z
 root.userData.tick=t=>body.rotation.set(.15*sin(t*.96),.34*sin(t*.72),tilt+.1*sin(t*.61))
 return root
}

function makeAgeActor(form){
 const womb=form==='fetus',baby=womb||form==='baby',young=form==='child',old=form==='elder'
 const root=new T.Group(),figure=new T.Group(),parts=[]
 root.add(figure)
 const skin=womb?0xff9376:0xffb586,hair=old?0xb9c8d6:0x342335,ink=0x321f2a,cream=0xfff5df
 const teal=0x12bda9,gold=0xffad38,navy=0x203554,coat=old?0x196480:young?0xff792f:teal
 const mat=new T.MeshPhongMaterial({vertexColors:true,specular:0x262b38,shininess:22})
 function add(g,color){
  const c=new T.Color(color),attr=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3)
  for(let i=0;i<attr.count;i++)attr.setXYZ(i,c.r,c.g,c.b)
  parts.push(g.setAttribute('color',attr))
  return attr
 }
 // Batch everything that moves together, retaining a separate pivot for each arm.
 function batch(x=0,y=0){
  const m=new T.Mesh(mergeGeometries(parts).translate(-x,-y,0),mat)
  parts.length=0;m.position.set(x,y,0);figure.add(m)
  return m
 }
 function oval(c,x,y,z,a,b,d,roll=0){
  add(new T.SphereGeometry(1,16,10).scale(a,b,d).rotateZ(roll).translate(x,y,z),c)
 }
 function line(c,r,...points){
  add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>v(...p))),Math.max(12,(points.length-1)*6),r,6),c)
 }
 // Elliptical sections from low to high: height, width radius, depth radius, centre.
 function sew(c,rows,slope=0){
  const g=new T.LatheGeometry(rows.map(([y,w])=>new T.Vector2(w,y)),20,Math.PI),p=g.attributes.position
  for(let j=0;j<p.count;j++){
   const [,w,d,x=0,z=0]=rows[j%rows.length]
   p.setXYZ(j,p.getX(j)+x,p.getY(j)+slope*p.getX(j),p.getZ(j)*d/w+z)
  }
  g.computeVertexNormals();add(g,c)
 }
 const w=baby?1.07:young?.99:.87
 const face=new T.SphereGeometry(1,36,24).scale(w,1,.91),p=face.attributes.position
 const blush=new T.Color(0xff7369),tint=new T.Color(),colors=add(face,skin)
 const width=y=>w*(1-.13*Math.max(0,-y)**2)
 const cheek=(x,y)=>.91*Math.sqrt(Math.max(0,1-y*y-(x/width(y))**2))
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),x=p.getX(i)*width(y)/w
  p.setX(i,x)
  const blushAt=18*(Math.abs(x)/w-.54)**2+39*(y+.32)**2
  tint.set(skin).lerp(blush,p.getZ(i)>0?.74*Math.exp(-blushAt):0)
  colors.setXYZ(i,tint.r,tint.g,tint.b)
 }
 face.computeVertexNormals()
 const e=w*.365
 for(const s of [-1,1]){
  if(baby)line(ink,.027,[s*.21,-.11,.895],[s*.38,-.17,.85],[s*.54,-.1,.78])
  else{
   oval(skin,s*w*.95,-.16,0,.17,.22,.13)
   oval(0xea8369,s*w,-.17,.086,.09,.12,.06)
   oval(ink,s*e,-.105,.837,.077,.123,.054)
   oval(cream,s*e-.015,-.066,.887,.024,.026,.01)
  }
  line(old?0x68768a:hair,.034,[s*e*.54,.19,.87],[s*e,.24,.825],[s*e*1.46,.2,.75])
  if(old){
   add(new T.TorusGeometry(.275,.022,6,32).rotateY(s*.35).translate(s*e,-.09,.948),navy)
   line(navy,.02,[s*.57,-.08,.85],[s*.8,-.03,.48],[s*.89,-.035,.01])
  }
 }
 if(old)line(navy,.024,[-.07,-.06,1.03],[0,-.04,1.05],[.07,-.06,1.03])
 oval(0xffa47b,0,-.305,.855,.078,.077,.085)
 const smile=baby?.12:.185
 line(0x9a413e,.025,[-smile,-.48,cheek(smile,-.48)],[0,-.54,cheek(0,-.54)],[smile,-.48,cheek(smile,-.48)])
 if(womb){
  for(const s of [-1,1])oval(0xff8064,s,-.12,.01,.128,.18,.126)
 }else if(baby){
  line(hair,.064,[-.26,.84,.39],[-.18,.72,.64],[.03,.66,.709],[.155,.744,.61],[.11,.82,.52],[-.008,.808,.508])
 }else{
  // Raise the hairline over the forehead, leaving the nape covered at the back.
  const cap=new T.SphereGeometry(1,36,18),q=cap.attributes.position
  for(let i=0;i<q.count;i++){
   const a=cap.attributes.uv.getX(i)*Math.PI*2,f=Math.sin(a)
   const cut=2.43-1.34*T.MathUtils.smoothstep(f,-.38,.8)
   const b=cut*(1-cap.attributes.uv.getY(i)),r=Math.sin(b)
   q.setXYZ(i,-Math.cos(a)*r*(w+.07),1.15*Math.cos(b),f*r*1.045-.06)
  }
  cap.computeVertexNormals();add(cap,hair)
  oval(hair,-.24,.765,.569,.69,.335,.35,.39)
  oval(hair,.52,.69,.48,.42,.29,.345,-.69)
 }
 const head=womb?null:batch()
 const arms=[]
 if(womb){
  for(const g of parts)g.rotateY(.976).rotateZ(-.436).translate(-.45,.93,0)
  oval(skin,-.96,-.68,0,.741,1.345,.687,.366)
  oval(skin,-.615,-1.42,0,.781,.644,.677,.26)
  for(const s of [-1,1]){
   const z=s*.51,k=.722-.155*s
   oval(skin,(k-.56)/2,-1.09,z,.357,1.054,.352,-.85)
   oval(skin,k,-.546,z,.241,.242,.229)
   oval(skin,k-.084,-1.13,z,.25,.782,.243,-.177)
   oval(skin,k+.079,-1.78,z,.378,.169,.204,.53)
   oval(skin,-.958,-.481,z,.219,.625,.246,.687)
   oval(skin,-.46,-.521,z*1.289,.178,.534,.18,-.618)
   oval(skin,-.721,-.839,z*1.164,.177,.174,.151)
   oval(skin,-.216,-.155,z*1.23,.19,.272,.168,-.52)
  }
  // A curved cord leads from the abdomen to the placental disk on the sac wall.
  oval(0xe25e60,1.871,.99,0,.253,.896,.718,.511)
  line(0xffc26c,.087,[-.39,-.862,0],[.248,-.44,.02],[.872,-.121,.11],[1.422,-.464,.23],[1.686,-.029,.178],[1.23,.74,.08],[1.88,1.121,0])
  const sac=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:`varying float rim;
    void main(){rim=pow(1.-abs(normalize(normalMatrix*normal).z),2.);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying float rim;
    void main(){gl_FragColor=vec4(1.,.53+.28*rim,.35,.09+.86*rim);}`
  })
  figure.add(new T.Mesh(new T.SphereGeometry(2.41,52,36),sac))
 }else if(baby){
  add(new T.SphereGeometry(1,40,14,0,2*Math.PI,0,Math.PI/2).rotateX(-Math.PI/2).scale(1.324,1.26,1.45).translate(0,.02,.24),teal)
  add(new T.TorusGeometry(1.075,.194,12,44).scale(1.055,1,1.36).translate(0,.02,.24),0xc5fff5)
  sew(0x69dcd6,[[-3.88,.02,.02],[-3.84,.39,.32],[-3.7,.68,.55],[-3.42,.912,.755],[-3.04,1.046,.86],
   [-2.32,1.084,.861],[-1.12,1.05,.7],[-.73,.805,.38],[-.64,.14,.12]])
  sew(0xc9fff3,[[-2.46,.73,.732],[-2.23,1.082,.87],[-1.84,1.143,.927],[-1.42,1.165,.856],
   [-1.32,1.147,.81],[-1.242,1.045,.736],[-1.224,.61,.347]],-.52)
  sew(0x97efe3,[[-2.716,.38,.557],[-2.614,1.116,.932],[-2.50,1.204,1.007],[-2.07,1.225,1.021],
   [-1.76,1.202,1.001],[-1.637,1.153,.976],[-1.588,1.051,.933],[-1.562,.45,.515]],.6)
  oval(cream,0,-1.902,1,.213,.213,.063)
  oval(gold,0,-1.902,1.054,.129,.129,.041)
 }else{
  const shoulder=young?-1.44:-1.56,waist=young?-3.95:-5.17,heel=young?-7.83:old?-10.7:-11.4
  const chest=young?1.05:1.27,hip=young?.95:1.075
  const trouser=old?0x465672:navy
  oval(skin,0,-1.115,0,.39,.6,.38)
  sew(coat,[[waist-.09,.02,.02],[waist,hip,.67],[waist+.24,hip+.02,.68],[waist+.87,hip-.007,.68],
   [shoulder-.68,chest,.71],[shoulder-.18,chest,.615],[shoulder+.11,chest*.84,.49],[shoulder+.32,.49,.44],[shoulder+.33,.22,.21]])
  oval(cream,0,shoulder+.215,0,.565,.16,.508)
  if(!young){
   line(cream,.038,[0,shoulder+.16,.48],[0,shoulder-.64,.71],[0,waist+.76,.68],[0,waist,.672])
   if(old){
    sew(cream,[[shoulder-.99,.01,.02,0,.72],[shoulder-.36,.31,.072,0,.62],[shoulder+.15,.457,.157,0,.418]])
    for(let j=0;j<4;j++)oval(gold,0,shoulder-1.36-.61*j,.703,.089,.089,.041)
   }
  }
  if(!old)line(young?cream:0xb2fefa,.071,[-chest*.94,shoulder-.52,.3],[-.51,shoulder-.76,.656],[0,shoulder-.98,.715],
   [.51,shoulder-.76,.656],[chest*.94,shoulder-.52,.3])
  batch()
  for(const s of [-1,1]){
   const joint=s*chest,elbow=waist+.54,hand=waist-(young?.54:.8),x=joint+s*.36
   sew(young?skin:coat,[[hand,.21,.218,x,.18],[hand+.17,.283,.285,x,.16],[elbow,.327,.341,x],
    [shoulder-.75,.34,.36,joint*1.18],[shoulder-.18,.355,.369,joint],[shoulder+.08,.12,.12,joint*.91]])
   if(young)sew(coat,[[shoulder-1.19,.384,.4,joint*1.24],[shoulder-.56,.41,.42,joint*1.12],[shoulder-.14,.39,.41,joint],[shoulder+.17,.147,.161,joint*.82]])
   const seam=young?shoulder-1.19:hand+.07,sx=young?joint*1.24:x,sz=young?0:.17,r=young?.41:.286
   sew(young?cream:navy,[[seam-.06,r,r,sx,sz],[seam+.085,r+.019,r+.019,sx,sz]])
   oval(skin,x,hand-.163,.222,.25,.373,.276)
   oval(skin,x-s*.152,hand-.116,.412,.125,.204,.125)
   arms.push(batch(joint,shoulder))
  }
  sew(trouser,[[waist-.42,.02,.02],[waist-.35,.725,.41],[waist-.26,hip,.612],[waist+.107,hip*.92,.63]])
  for(const s of [-1,1]){
   const x=s*hip*.68,knee=(waist+heel)*.5
   sew(trouser,[[heel+.29,.326,.32,x],[heel+.66,.347,.394,x],[knee-.34,.418,.45,x*.94],[knee,.432,.486,x*.94,.078],
    [waist-.66,hip*.511,.597,x*.756],[waist-.23,hip*.512,.574,x*.69],[waist+.095,.42,.428,x*.71]])
   const shoe=old?0x513239:cream
   sew(shoe,[[heel+.045,.018,.018,x,.24],[heel+.07,.422,.775,x,.24],[heel+.27,.405,.76,x,.24],[heel+.47,.346,.557,x,.093],[heel+.64,.34,.368,x]])
   sew(old?navy:teal,[[heel,.42,.779,x,.24],[heel+.125,.436,.8,x,.24]])
   if(!old)oval(young?gold:navy,x,heel+.379,.692,.26,.078,.1)
  }
 }
 batch()
 const bounds=new T.Box3().setFromObject(figure),scale=2.25/(bounds.max.y-bounds.min.y)
 figure.scale.setScalar(scale)
 bounds.getCenter(figure.position).multiplyScalar(-scale)
 root.userData.tick=t=>{
  if(womb){figure.rotation.z=.043*Math.sin(.87*t);return}
  head.rotation.z=(baby?.115:.026)*Math.sin(t*1.55)
  head.rotation.y=.097*Math.sin(t*.87)
  head.position.y=.028*Math.sin(t*2)
  for(let j=0;j<arms.length;j++)arms[j].rotation.x=(j?-1:1)*.085*Math.sin(t*1.8)
 }
 return root
}

// Each stop is an organ exhibit or a [passage, section, position] close-up.
// The choices select possible events, not conscious decisions by cells or predictions.
const lives={
 red:{name:'红细胞',form:'red',intro:'从一小份铁开始，亲历造血、送氧和衰老。红细胞被清除后，铁还能去哪？',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4045156/',steps:{
  start:[7,'precursor','造血原料','我还没有变成红细胞','我是红骨髓里的幼红细胞。把铁送来，我就能用它和其他原料合成血红蛋白。','iron',{'排出细胞核':'born'}],
  born:[[0,0,.25],'red','诞生','第一次进入血流','脱核后，我从网织红细胞逐渐成熟。现在我是一枚双凹圆盘，正从下半身随静脉血回到右心。',null,{'经右心前往肺':'load'}],
  load:[[0,6,.25],'red','携氧','肺泡就在薄壁的另一边','氧气穿过肺泡壁和毛细血管壁，和我体内的血红蛋白结合。我会经肺静脉回到左心。','oxygen',{'给腿部送氧':'leg','给心肌送氧':'heart'}],
  leg:[[0,14,.35],'red','工作','长跑的最后一公里','我沿主动脉和腿部动脉来到肌肉旁，放出氧气。这样的往返会重复许多次。',null,{'继续循环到衰老':'old','遇到提前受损':'early'}],
  heart:[[6,1,.25],'red','工作','给心脏自己供氧','从主动脉根部转入冠状动脉，我把氧交给心肌。有一天，我变得不再柔软。',null,{'走完约 120 天':'old','遇到提前受损':'early'}],
  old:[18,'red','衰老','过不了脾脏的窄缝','约 120 天后，我不像年轻时那样容易变形。脾脏红髓里的巨噬细胞吞下并拆解了我。接下来跟着铁走。',null,{'再去造血':'reuse','送去储存':'store'}],
  reuse:[7,'iron','回收','下一枚红细胞的起点','这枚红细胞的一生结束了。回收的铁搭上转铁蛋白，又被骨髓里的幼红细胞利用。'],
  store:[4,'iron','储备','留在肝脏的铁','红细胞已经被清除。铁可以由铁蛋白储存起来，等身体以后需要时再动用。'],
  early:[18,'red','提前退场','没走满一生','这次，我的细胞膜提前受损，很快被脾脏里的巨噬细胞清除。约 120 天是平均寿命，每一枚都可能不同。']
 }},
 white:{name:'中性粒细胞',form:'white',intro:'从骨髓出发，扮演一种白细胞。巡逻、追踪炎症信号，或迎战细菌。',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10050134/',steps:{
  start:[7,'precursor','骨髓造血','长出分叶的核','我来自造血干细胞。经过多次分裂和成熟，细胞核逐渐分叶，胞质里装满了颗粒。',null,{'成熟后进入血液':'patrol'}],
  patrol:[[0,0,.34],'white','巡逻','血液里传来信号','平时我在血管里巡逻。如果组织发出炎症信号，我可以贴近血管壁，再穿过内皮细胞之间的缝隙。',null,{'皮肤有伤口':'skin','肺里有感染':'lung','今天很平静':'quiet'}],
  skin:[12,'white','离开血管','循着信号来到伤口','我从附近的小静脉穿出，沿化学信号爬到皮肤受损处。把细菌包进细胞里，再用颗粒中的物质分解它们。','germ',{'等待清理':'healed'}],
  lung:[1,'white','进入肺泡','在肺里迎战细菌','我经过肺部毛细血管，从血液进入发炎的肺组织，再来到肺泡腔。周围还有许多同伴。','germ',{'炎症逐渐消退':'clear'}],
  healed:[12,'white','伤口清理','把现场交给巨噬细胞','战斗后我进入凋亡。巨噬细胞收走我的残骸，周围组织继续修复。'],
  clear:[1,'white','肺泡清理','最后一次交接','我完成任务后凋亡。肺泡里的巨噬细胞清除我和其他残骸，炎症逐渐消退。'],
  quiet:[18,'white','自然更新','没有遇见敌人','这次没有感染。我衰老后在脾脏被清除，骨髓还会不断补充新的中性粒细胞。']
 }},
 platelet:{name:'血小板',form:'platelet',intro:'从巨核细胞分出，接到血管破损的信号。相同的聚集反应，也可能堵塞血管。',source:'https://my.clevelandclinic.org/health/body/22879-platelets',steps:{
  start:[7,'precursor','诞生之前','一小片细胞质','骨髓里的巨核细胞伸出长长的突起。我从突起上分离出来，成了一片没有细胞核的血小板。',null,{'进入循环':'patrol'}],
  patrol:[[0,12,.14],'platelet','巡行','血管壁还完整吗？','我穿过左心进入主动脉。完整的血管内壁让我保持静息。换一种遭遇，看我的命运如何变化。',null,{'手指擦伤':'cut','冠脉斑块破裂':'risk','平稳循环':'aged'}],
  cut:[12,'platelet','止血','抓住破口','我在伤口附近黏住暴露的结构，伸出突起，招呼其他血小板赶来。','platelet',{'一起封住破口':'repair'}],
  risk:[[6,0,.32],'platelet','意外激活','冠状动脉里的裂口','冠脉斑块破裂，内部物质暴露在血液中。我和伙伴开始在管腔里聚集。','platelet',{'看血栓形成':'blocked'}],
  repair:[12,'clot','止血完成','临时的补丁','纤维蛋白网加固了血小板栓。伤口修复后，凝块逐渐被分解，我也被清除。'],
  blocked:[[6,0,.54],'clot','血栓','堵在了不该堵的地方','我被消耗在血栓里，失去了自由流动的能力。如果血栓挡住冠脉，心肌可能缺氧。'],
  aged:[4,'platelet','自然清除','安静的七到十天','我没有遇到伤口。衰老的血小板会被肝脏或脾脏清除，新的血小板接着巡行。']
 }},
 oxygen:{name:'氧气',form:'oxygen',intro:'你是一对相连的氧原子。从鼻腔到肺泡，有机会搭上红细胞，也可能原路呼出。',source:'https://www.nhlbi.nih.gov/health/lungs/breathing-benefits',steps:{
  start:[[2,0,.25],'oxygen','吸气','一次深呼吸','我是空气中的一个氧分子。跟着这口气，我从鼻腔经过咽、喉和气管，再走进越来越细的支气管。',null,{'抵达肺泡':'air'}],
  air:[[2,6,.59],'oxygen','交换','隔着一层薄壁','不是所有吸入的氧都会进入血液。看看这次我是在呼气时离开，还是扩散到肺毛细血管里。',null,{'穿过薄壁':'blood','留在气腔':'exhaled'}],
  blood:[[0,6,.39],'oxygen','运输','寻找血红蛋白','我在肺毛细血管里寻找一枚红细胞，与其中的血红蛋白结合，再经肺静脉和左心进入体循环。','red',{'送往骨骼肌':'muscle','送往心肌':'heart'}],
  muscle:[3,'water','肌肉供能','我成了水的一部分','我离开血液进入肌肉细胞。在许多线粒体反应的末端，氧接受电子并与氢离子结合成水，帮助细胞制造 ATP。'],
  heart:[0,'water','心脏供能','陪伴一次心跳','从冠脉进入心肌后，我在线粒体中被还原成水。这个过程帮助心肌获得持续跳动所需的能量。'],
  exhaled:[[2,0,.31,-1],'oxygen','呼气','下一口空气','我从肺泡沿支气管、气管、喉和咽回到鼻腔，随呼气离开身体。我的两个氧原子仍连在一起。']
 }},
 water:{name:'水分子',form:'water',intro:'两个氢原子和一个氧原子的旅程。从一口水开始，看看肾脏与皮肤怎样调节水分。',source:'https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work',steps:{
  start:[[1,0,.18],'water','喝水','我在杯子里就已经是水','我随一口水来到了嘴里。吞咽后，我会依次经过咽、食管和胃，进入小肠。',null,{'咽下这口水':'absorb'}],
  made:[24,'water','接力 · 代谢水','在细胞里诞生','我是氧参与细胞呼吸后生成的水分子。离开细胞后，我能与体液中的水交换，接下来跟我去哪里？',null,{'随血流去肾脏':'filter','来到汗腺':'sweat'}],
  absorb:[[1,4,.25],'water','吸收','穿过绒毛表面','我穿过肠壁，随门静脉经过肝脏，又经过心肺循环来到全身。带我穿过标记的三个路点。','gate',{'流向肾脏':'filter','来到汗腺':'sweat'}],
  filter:[[4,2,.33],'water','滤过','离开肾小球','我穿过滤过屏障进入肾小囊。血细胞留在血管内，我和其他小分子一起进入肾小管。',null,{'沿肾小管前进':'tubule'}],
  tubule:[[7,1,.35],'water','重吸收','回到血里，还是继续走？','大部分滤出的水都会回到血中。跟着一个分子走，看看两种可能。',null,{'被重吸收':'back','留在管内':'urine'}],
  urine:[[3,2,.31],'water','输送','顺着输尿管向下','我随尿液经集合管、肾盏和肾盂来到输尿管。管壁的蠕动把我送进膀胱。','gate',{'等到排尿':'out'}],
  out:[[3,4,.83],'water','排尿','从尿道离开身体','我在膀胱里暂时停留。排尿时，膀胱收缩，我跟着尿液从尿道外口离开身体。'],
  back:[[4,4,.28],'water','回到循环','被身体留了下来','我穿过肾小管壁，被周围的毛细血管收回。旅程暂时结束，水分子还会在体内流动。'],
  sweat:[12,'water','散热','从皮肤表面蒸发','我从血液来到汗腺，经汗管到达皮肤表面。蒸发带走热量，水分子进入了空气。']
 }},
 glucose:{name:'葡萄糖',form:'glucose',intro:'从一口米饭里的淀粉出发。成为肌肉的燃料，或暂时留在肝脏。',source:'https://www.ncbi.nlm.nih.gov/books/NBK545201/',steps:{
  start:[[1,0,.2],'starch','食物原料','藏在淀粉链里','我还是淀粉链上的一个葡萄糖单元。咀嚼时唾液淀粉酶开始拆链，食团随后经过食管和胃。',null,{'进入小肠':'sugar'}],
  sugar:[[1,4,.22],'glucose','消化与吸收','终于独立了','胰淀粉酶和小肠表面的酶接力，释放出葡萄糖。我穿过小肠上皮进入绒毛里的毛细血管。',null,{'沿门静脉去肝脏':'liver'}],
  liver:[[5,4,.23],'glucose','分配','一顿饭后的岔路','经过肠系膜静脉和肝门静脉，我来到肝血窦。肝细胞可以摄取我，我也可能随血液离开。','gate',{'留下来储存':'store','送往肌肉':'work'}],
  work:[3,'glucose','肌肉活动','冲刺还是慢跑？','肌肉细胞摄取了我。多种供能方式能同时发生，选择一次要追踪的代谢去向。',null,{'追踪有氧氧化':'burn','追踪乳酸生成':'lactate'}],
  store:[4,'glycogen','储存','加入肝糖原','我的葡萄糖单元被接入有许多分支的糖原分子。两餐之间，肝脏还可以分解糖原来维持血糖。'],
  burn:[24,'co2','氧化','变成了二氧化碳','经过一系列反应，我的碳原子最终进入二氧化碳。细胞获得 ATP，二氧化碳由血液送往肺部呼出。'],
  lactate:[3,'lactate','转化','碳原子还有下一站','这次糖酵解产生的丙酮酸被转成乳酸。乳酸还能被其他组织利用，或经血液回到肝脏，再转成葡萄糖。']
 }},
 iron:{name:'铁元素',form:'iron',intro:'扮演食物里的一份铁。跟着运输蛋白找到骨髓，或加入肝脏的储备。',source:'https://www.ncbi.nlm.nih.gov/books/NBK448204/',steps:{
  start:[[1,3,.1],'iron','食物原料','离开食物','我是一份膳食铁。食物经过胃的消化，我来到十二指肠，面前是小肠上皮。',null,{'被肠道吸收':'transfer','没有被吸收':'exit'}],
  transfer:[[5,3,.35],'iron','运输','搭上转铁蛋白','我从肠上皮细胞进入血浆，与转铁蛋白结合。它能把我带到需要铁的细胞。',null,{'骨髓需要铁':'marrow','肝脏储存铁':'reserve'}],
  marrow:[7,'precursor','合成','成为血红蛋白的一部分','幼红细胞接收了我，把我装进血红素。血红素与珠蛋白组成血红蛋白。','iron',{'跟随新红细胞':'reborn'}],
  reborn:[[0,6,.28],'red','再出发','从食物到运氧','现在我在一枚红细胞的血红蛋白里，可以与氧暂时结合。即使将来红细胞被清除，铁也可能再次被利用。'],
  reserve:[4,'iron','储备','安顿在肝细胞','铁蛋白把我储存起来。身体需要时，我还有机会被释放，再次进入血液。'],
  exit:[[1,6,.87],'iron','离开','随残渣走完全程','这次我留在肠腔里，随内容物经过小肠和结肠，最终随粪便离开身体。']
 }},
 human:{name:'人的一生',form:'adult',intro:'从精子与卵子相遇，到第一口呼吸、成长、老去与告别。选择你想经历的人生片段。',source:'https://medlineplus.gov/ency/article/002398.htm',steps:{
  start:[20,'ovum','生命起点','两个细胞相遇','这次从卵子开始。卵子从卵巢排出后进入输卵管，在这里遇到一枚精子。','sperm',{'形成受精卵':'zygote'}],
  zygote:[20,'egg','受精','从一个细胞开始','精子与卵子结合，形成受精卵。接下来，在向子宫移动的途中，我会一分为二，再分成四个细胞……',null,{'开始分裂':'grow'}],
  grow:[20,'morula','发育','从一个细胞到许多个','我分裂成了一团细胞。接下来会形成囊胚，在子宫内膜着床。随着胚胎发育，器官逐渐形成。',null,{'在子宫中长大':'womb'}],
  womb:[20,'fetus','胎儿期','出生之前','羊水环绕着我。现在我通过胎盘和脐带获得氧和营养，还没有用肺来呼吸空气。',null,{'迎接出生':'birth'}],
  birth:[1,'baby','出生','第一口呼吸','出生前，我通过胎盘获得氧。出生后，随着最初几次呼吸，肺逐渐充气，开始承担气体交换。','oxygen',{'长大一点':'child'}],
  child:[9,'child','童年','今天想学点什么？','大脑在成长。练习新技能时，神经细胞之间的连接也在改变。选择一段想带进成年生活的记忆。',null,{'学会跑步':'run','学会弹琴':'music','认识自然':'garden'}],
  run:[3,'adult','成年','从第一步到马拉松','我和朋友一起训练。跑起来时，心跳加快，血液把更多氧送到正在工作的肌肉。老了以后，我想……','oxygen',{'和老友散步':'walk','开辟一片菜园':'seed'}],
  music:[2,'adult','成年','我的第一场演出','跟着亮圈弹一段旋律。反复练习让手指动作和听觉配合得更好。多年后，离开舞台的我想……','notes',{'教学生弹琴':'teach','和老友散步':'walk'}],
  garden:[6,'adult','成年','收获一个小菜园','从认识一粒种子，到给家人做一顿饭。我吃下的谷物提供淀粉，消化后释放葡萄糖。老了以后，我想……','glucose',{'留种给邻居':'seed','和老友散步':'walk'}],
  walk:[3,'elder','老年','清晨的散步','肌肉力量随年龄改变。我慢了下来，依旧和老朋友结伴走过清晨的公园。',null,{'走到生命终点':'park'}],
  teach:[2,'elder','老年','最后一堂钢琴课','手指不再像年轻时那样灵活。我把练了几十年的曲子，一小节一小节地教给学生。',null,{'走到生命终点':'song'}],
  seed:[12,'elder','老年','手心里的种子','手上的皮肤薄了，掌纹更深了。春天，我把留了许多年的种子送给邻居。',null,{'走到生命终点':'spring'}],
  park:[0,'elder','告别','公园的小路','多年后，我的心跳与呼吸永久停止，生命结束。老朋友还会沿着那条小路散步，讲起我们第一次见面的事。'],
  song:[0,'elder','告别','还在响的琴声','多年后，我的心跳与呼吸永久停止，生命结束。学生们在一场音乐会上，再次弹起那首曲子。'],
  spring:[0,'elder','告别','第二年的春天','多年后，我的心跳与呼吸永久停止，生命结束。邻居把种子播进土里，第二年春天又长出了新芽。']
 }}
}

let life=null,lifeView
const lifeBook={}
const lifeGoals={iron:'收集铁',oxygen:'收集氧气',red:'靠近红细胞',platelet:'聚集血小板',germ:'吞噬细菌',glucose:'收集葡萄糖',sperm:'与精子相遇',gate:'沿路点前进',notes:'按顺序弹奏'}
const handoffs={
 'iron.reborn':['接力红细胞','red','load'],
 'oxygen.muscle':['接力水分子','water','made'],
 'oxygen.heart':['接力水分子','water','made'],
 'red.reuse':['再造红细胞','red','born']
}
function readLives(){
 let saved
 try{saved=JSON.parse(localStorage.getItem('bodyLives.v1'))}catch{}
 for(const [id,role] of Object.entries(lives)){
  const entry=saved?.[id],steps=role.steps
  const ends=Object.keys(steps).filter(k=>!steps[k][6])
  const found=ends.filter(k=>Array.isArray(entry?.found)&&entry.found.includes(k))
  const path=entry?.path
  const valid=Array.isArray(path)&&path.length<=Object.keys(steps).length&&
   (path[0]==='start'||Object.values(handoffs).some(([,r,k])=>r===id&&k===path[0]))&&
   path.every((k,i)=>!i||Object.values(steps[path[i-1]][6]||{}).includes(k))
  lifeBook[id]={found,path:valid?path:[]}
 }
}
function exitLife(){
 life=null
 document.body.classList.remove('living','choosing')
 $('#lifeLayer').hidden=true
 $('#lifeArena').replaceChildren()
}
function lifeButton(parent,name,action){
 const b=document.createElement('button')
 b.textContent=name;b.onclick=action
 $(parent).append(b)
 return b
}
function chooseLife(id='red'){
 if(!Object.hasOwn(lives,id))id='red'
 if(!lifeView){lifeView=lifeStudio();readLives()}
 release()
 life={id,picking:true,turn:0}
 document.body.classList.add('living','choosing')
 $('#lifeLayer').hidden=$('#lifeActions').hidden=$('#lifeNote').hidden=$('#lifeRoster').hidden=false
 $('#lifePick').hidden=$('#lifeLog').hidden=$('#lifeMission').hidden=true
 $('#lifePanel').classList.remove('ended')
 const role=lives[id],book=lifeBook[id]
 $('#lifeLabel').textContent='生命历程　·　选择角色'
 $('#lifeCount').textContent='结局 '+Object.values(lifeBook).reduce((n,b)=>n+b.found.length,0)+' / 24'
 $('#lifeTitle').textContent=role.name
 $('#lifeText').textContent=role.intro
 $('#lifeRoster').replaceChildren()
 for(const [key,r] of Object.entries(lives)){
  const b=lifeButton('#lifeRoster',r.name,()=>chooseLife(key))
  b.setAttribute('aria-pressed',key===id)
  b.setAttribute('aria-label',r.name+'，已解锁 '+lifeBook[key].found.length+' 个结局')
  const dots=document.createElement('i')
  for(let i=0;i<3;i++)dots.appendChild(document.createElement('b')).classList.toggle('got',i<lifeBook[key].found.length)
  b.append(dots)
 }
 $('#lifeActions').replaceChildren()
 lifeButton('#lifeActions','从起点出发',()=>lifeStep(id,['start'])).id='lifeBegin'
 if(book.path.length)lifeButton('#lifeActions',role.steps[book.path.at(-1)][6]?'继续上次':'回看结局',()=>lifeStep(id,book.path))
 lifeView.set(role.form)
}
function lifeStep(id,path){
 const role=lives[id],book=lifeBook[id],key=path.at(-1)
 const [site,form,phase,title,description,goal,actions]=role.steps[key]
 if(Array.isArray(site)){
  const [kind,index,u,dir=1]=site
  beginTrip(kind,index,dir,u);voyage.stop()
 }else warp(site)
 life={id,path,goal,turn:0,remaining:0}
 if(voyage){
  // Stop short of the next named landmark, including when travelling out on exhalation.
  const [k,i,u,dir=1]=site,stops=anatomyStops[k]
  const bound=dir<0?.19:stops?.find(([j,t])=>i===j&&t>u)?.[1]??.85
  life.remaining=clamp(dir*(bound-u)*passages[k].sizes[i]*.86,0,48)
  voyage.tick(0,elapsed)
 }else{
  $('#name').textContent=rooms[site].name
  drawLocator(rooms[site].name)
 }
 document.body.classList.add('living')
 $('#lifeLayer').hidden=$('#lifePick').hidden=$('#lifeLog').hidden=false
 $('#lifeNote').hidden=$('#lifeRoster').hidden=true
 $('#lifePanel').classList.toggle('ended',!actions)
 $('#lifeLabel').textContent=role.name+'　·　'+phase
 $('#lifeTitle').textContent=title
 $('#lifeText').textContent=description
 const fresh=!actions&&!book.found.includes(key)
 if(fresh)book.found.push(key)
 $('#lifeCount').textContent=actions?'第 '+path.length+' 幕':(fresh?'新结局 ':'结局 ')+book.found.length+' / 3'
 $('#lifeActions').replaceChildren()
 if(actions){
  for(const [name,next] of Object.entries(actions)){
   const b=lifeButton('#lifeActions',name,()=>lifeStep(id,[...path,next]))
   if(Object.keys(actions).length>1&&book.found.includes(next))b.textContent+=' ✓'
  }
 }else{
  const forks=path.filter(k=>Object.keys(role.steps[k][6]||{}).length>1)
  const last=forks.at(-1)
  lifeButton('#lifeActions','重选分支',()=>lifeStep(id,path.slice(0,path.indexOf(last)+1)))
  const handoff=handoffs[id+'.'+key]
  if(handoff)lifeButton('#lifeActions',handoff[0],()=>lifeStep(handoff[1],[handoff[2]]))
  else if(key==='blocked'||key==='clear')lifeButton('#lifeActions','看疾病演变',()=>openCase(cases3D[key==='blocked'?0:1]))
  else lifeButton('#lifeActions','从头再来',()=>lifeStep(id,['start']))
  lifeButton('#lifeActions','换个角色',()=>chooseLife(id))
 }
 book.path=path
 try{localStorage.setItem('bodyLives.v1',JSON.stringify(lifeBook))}catch{}
 lifeView.set(form,goal,['old','early','healed','clear','quiet','aged'].includes(key))
 if(fresh)flash()
}
function lifeLog(){
 const {id,path}=life,role=lives[id],book=lifeBook[id]
 const titles=book.found.map(k=>role.steps[k][3])
 show('我的足迹',role.name+' · '+titles.length+' / 3 个结局',
  '<p>点选走过的一幕，可以从那里重新选择。</p><div id="lifeTrail"></div><p>'+(titles.length?'已解锁「'+titles.join('」「')+'」':'还没有解锁结局')+
  '</p><small>场景展示可能的经历，时间、大小和路线经过简化，糖分子仅示意部分骨架。人的一生为虚构故事。<a href="'+role.source+'" target="_blank" rel="noopener">科普资料 ↗</a></small>',
  [['继续扮演'],['在这里自由探索',()=>{exitLife();lastLabel='';voyage?.stop()}]])
 path.forEach((k,i)=>lifeButton('#lifeTrail',role.steps[k][3],()=>{panel.close();lifeStep(id,path.slice(0,i+1))}))
}
function lifeFrame(dt,time){
 if(life.id==='human'&&$('#lifePanel').classList.contains('ended'))time=0
 if(!life.picking){
  if(voyage)voyage.tick(dt,time)
  else{
   const pos=rooms[region].pos,a=.26*Math.sin(time*.19)
   player.copy(pos).add(v(44*Math.sin(a),3,44*Math.cos(a)))
   camera.lookAt(pos)
   tickScene(time,dt)
   renderer.render(scene,camera)
  }
 }
 lifeView.draw(dt,time)
}
// The playable actor is magnified in a separate depth layer. Keep one WebGL context.
function lifeStudio(){
 const stage=new T.Scene(),lens=new T.OrthographicCamera(0,1,1,0,.1,2000)
 lens.position.z=1000
 const key=new T.DirectionalLight(0xffe9d4,1.75),edge=new T.DirectionalLight(0x89ebff,2.6)
 key.position.set(-3,5,4);edge.position.set(3,2,-3)
 stage.add(new T.HemisphereLight(0xfff4f0,0x939fd0,1.3),key,edge)
 const orbit=new T.Group(),cast=new Map(),loot=new T.Group()
 stage.add(orbit,loot)
 const night=new T.Color(0x061326)
 bloom(orbit,v(0,0,-3),10,0x147c99,.92)
 bloom(orbit,v(-.8,-.4,-2),4,0x5f4ace,.46)
 for(const tilt of [-.38,.48]){
  const ring=new T.Mesh(new T.TorusGeometry(1.4,.004,4,128),new T.MeshBasicMaterial({color:0x70defe,transparent:true,opacity:.42}))
  ring.rotation.set(1,tilt,tilt);orbit.add(ring)
  const point=new T.Group()
  ring.add(point);point.position.x=1.4
  bloom(point,v(),.3,0xb3ffff,1)
 }
 const dust=[]
 for(let i=0;i<550;i++)dust.push(6*Math.sin(17.3*i),4*Math.sin(.73*i),-3)
 orbit.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(dust,3)),new T.PointsMaterial({size:1.8,sizeAttenuation:false,color:0x85e6ff,transparent:true,opacity:.55})))
 const arena=$('#lifeArena'),avatar=new T.Group(),items=[]
 stage.add(avatar)
 const pos=new T.Vector2(),aim=new T.Vector2()
 let box,actor,drag,angle,started,macro,total,ordered,audio
 function enableNotes(){
  if(life.goal!=='notes'||!window.AudioContext)return
  try{
   audio??=new AudioContext()
   if(audio.state==='suspended')audio.resume().catch(()=>{})
  }catch{} // The numbered sequence also works without sound.
 }
 const resize=()=>{box=arena.getBoundingClientRect()
  lens.right=innerWidth;lens.top=innerHeight;lens.updateProjectionMatrix()
 }
 new ResizeObserver(resize).observe(arena)
 function model(form){
  if(!cast.has(form)){
   let m
   if(['fetus','baby','child','adult','elder'].includes(form))m=makeAgeActor(form)
   else if(form==='germ'){
    m=new T.Group()
    for(const side of [-1,1]){
     const cell=new T.Mesh(new T.SphereGeometry(.49,16,12),new T.MeshPhongMaterial({color:0x1ce0aa,shininess:80}))
     cell.position.x=.42*side;m.add(cell)
    }
   }else m=makeLifeActor(form)
   cast.set(form,m)
  }
  return cast.get(form)
 }
 function status(){
  $('#lifeActions').hidden=!!items.length
  $('#lifeMission').hidden=!items.length
  if(items.length){
   if(ordered)items[0].b.disabled=false
   $('#lifeMission').innerHTML='<span>'+(ordered?'依次点亮圆圈，':'拖动角色或点亮圈，')+lifeGoals[life.goal]+'</span><b>'+(total-items.length)+' / '+total+'</b>'
  }
 }
 const tokens=new Map()
 function set(form,goal,clearance=false){
  arena.replaceChildren();avatar.clear();loot.clear();items.length=0
  actor=model(form);avatar.add(actor)
  actor.position.set(0,0,0);actor.scale.setScalar(1)
  macro=clearance?model('macro'):null
  if(macro)avatar.add(macro)
  pos.set(.5,.5);aim.copy(pos);drag=null;angle=0;started=0
  orbit.visible=!!life.picking
  stage.background=life.picking?night:null
  ordered=goal==='gate'||goal==='notes'
  if(goal){
   const marks=goal==='sperm'||goal==='red'?[[.22,.25]]:[[.2,.24],[.75,.57],[.29,.78]]
   total=marks.length
   for(const [i,[x,y]] of marks.entries()){
    const b=lifeButton('#lifeArena','',()=>{enableNotes();aim.set(x,y)})
    b.className='lifePickup'
    b.setAttribute('aria-label',lifeGoals[goal]+' '+(i+1))
    b.style.left=x*100+'%';b.style.top=y*100+'%'
    let token
    if(ordered){
     b.textContent=goal==='notes'?['Do','Mi','Sol'][i]:i+1
     b.disabled=true
    }else{
     if(!tokens.has(goal))tokens.set(goal,marks.map(()=>model(goal).clone()))
     token=tokens.get(goal)[i]
     token.scale.setScalar(21);loot.add(token)
    }
    items.push({x,y,token,b})
   }
  }
  status();resize()
 }
 function steer(e){
  if(items.length)aim.set(clamp((e.clientX-box.left)/box.width,.05,.95),clamp((e.clientY-box.top)/box.height,.05,.95))
  else angle=drag.angle+(e.clientX-drag.x)*.014
 }
 arena.onpointerdown=e=>{
  if(e.button||e.target!==arena)return
  enableNotes()
  arena.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,angle};steer(e)
 }
 arena.onpointermove=e=>{if(e.pointerId===drag?.id)steer(e)}
 arena.onlostpointercapture=()=>{drag=null}
 function draw(dt,t){
  const {width:w,height:h,left,top}=box
  const span=Math.min(w,h),cx=left+w/2,cy=innerHeight-top-h/2
  const r=Math.min(life.picking?172:109,span*(life.picking?.33:items.length?.115:.27))
  started+=dt
  orbit.position.set(cx,cy,-270);orbit.scale.setScalar(r);orbit.rotation.z=t*.08
  pos.lerp(aim,reduced?1:1-Math.exp(-dt*15))
  avatar.position.set(left+w*pos.x,innerHeight-top-h*pos.y,0)
  avatar.rotation.y=angle+.18*Math.sin(t*.67)
  avatar.scale.setScalar(r*(reduced?1:.7+.3*T.MathUtils.smoothstep(started,0,.35)))
  actor.userData.tick?.(t)
  if(macro){
   // The spent cell shrinks inside the engulfing macrophage.
   const u=reduced?1:T.MathUtils.smoothstep(started,.55,3.2)
   macro.position.set(-1.22+1.22*u,0,0);macro.scale.setScalar(.63+.37*u)
   actor.position.set(.65-.42*u,.12,.18)
   actor.scale.setScalar(.59-.42*u)
  }
  for(const [i,item] of items.entries()){
   const {x,y,token,b}=item
   if(b.disabled)continue
   if(token){
    token.position.set(left+x*w,innerHeight-top-y*h,145)
    token.rotation.z=.37*Math.sin(t*2+x*8)
   }
   if(Math.hypot((pos.x-x)*w,(pos.y-y)*h)<Math.max(16,r*.65)){
    if(life.goal==='notes'&&audio?.state==='running'){
     const note=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime
     note.frequency.value=[261.63,329.63,392][total-items.length]
     gain.gain.setValueAtTime(0,now)
     gain.gain.linearRampToValueAtTime(.12,now+.01)
     gain.gain.exponentialRampToValueAtTime(.001,now+.6)
     note.connect(gain).connect(audio.destination)
     note.start();note.stop(now+.62)
    }
    b.remove();if(token)loot.remove(token)
    items.splice(i,1);status()
    if(!items.length){aim.set(.5,.5);started=0;flash()}
    break
   }
  }
  if(!life.picking){renderer.autoClear=false;renderer.clearDepth()}
  renderer.render(stage,lens)
  renderer.autoClear=true
 }
 return {set,draw}
}

const $=selector=>document.querySelector(selector)
const atlas=$('#atlas'),panel=$('#panel'),keys=new Set()
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const touch=matchMedia('(pointer: coarse)').matches
const scanned=new Set(),found=new Set()
try{
 const save=JSON.parse(localStorage.getItem('microcosm3D.v1'))
 if(save){rooms.forEach((r,i)=>{if(save.scans?.includes(i))scanned.add(i)})
 artifacts.forEach((a,i)=>{if(save.samples?.includes(i))found.add(i)})}
}catch{}
function record(){
 $('#reads').textContent=scanned.size+' / '+rooms.length
 $('#samples').textContent=found.size+' / '+artifacts.length
 try{localStorage.setItem('microcosm3D.v1',JSON.stringify({scans:[...scanned],samples:[...found]}))}catch{}
}
let region=0,flight=null,elapsed=0,last=0,toastTimer
const velocity=v(),stick=new T.Vector2()
let drag=null,zoom=0
function say(text){
 const el=$('#message');el.textContent=text;el.hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2400)
}
// Scale only the 3D buffer. Keep the HUD sharp and ignore isolated frame spikes.
let detail=1,slowFrames=0
function resize(){
 const w=innerWidth,h=innerHeight
 const ratio=Math.min(devicePixelRatio,touch?1.15:1.5,Math.sqrt((touch?650000:1920000)/(w*h)))*detail
 renderer.setDrawingBufferSize(w,h,ratio)
 motes.material.uniforms.height.value=canvas.height
 camera.aspect=w/h
 camera.fov=clamp(68/Math.min(1,Math.pow(camera.aspect,.64)),68,99)
 camera.updateProjectionMatrix()
 if(comparison)caseView(comparison.x,comparison.y,comparison.zoom)
}
addEventListener('resize',resize)
canvas.addEventListener('webglcontextrestored',resize)
function release(){
 comparison?.fingers.clear()
 keys.clear();drag=null;stick.set(0,0);zoom=0;velocity.set(0,0,0)
 $('#stick').style.transform=''
}
function warp(i){
 if(life)exitLife()
 exhibit.position.copy(rooms[i].pos)
 camera.far=175;camera.updateProjectionMatrix()
 leaveTrip()
 release();flight=null;region=i
 player.copy(rooms[i].pos).add(v(0,1,38));camera.lookAt(rooms[i].pos)
 wall.uniforms.dye.value.copy(rooms[i].tint);scene.fog.color.copy(rooms[i].fog)
}
const look=new T.Object3D()
function orbit(){
 warp(region)
 flight={goal:region,target:rooms[region].name,angle:0,orbit:true}
}
function autopilot(dt){
 if(flight.orbit){
  const a=flight.angle+=dt*.295
  player.copy(rooms[region].pos).add(v(Math.sin(a)*38,1+Math.sin(2*a)*10,Math.cos(a)*38))
  camera.lookAt(rooms[region].pos)
  if(a>=2*Math.PI)warp(region)
  return
 }
 const end=artifacts[flight.sample].pos,d=player.distanceTo(end)
 camera.lookAt(end)
 player.lerp(end,Math.min(1,dt*25/Math.max(.01,d)))
 if(d<1){flight=null;camera.lookAt(rooms[region].pos)}
}
function move(dt){
 if(flight){autopilot(dt);return}
 camera.rotation.z*=Math.exp(-dt*9)
 const down=k=>keys.has(k)?1:0
 const forward=down('KeyW')+down('ArrowUp')-down('KeyS')-down('ArrowDown')-stick.y
 const sideways=down('KeyD')-down('KeyA')+stick.x
 const up=down('Space')-down('KeyC')
 const speed=keys.has('ShiftLeft')||keys.has('ShiftRight')?40:16
 camera.rotation.y+=(down('ArrowLeft')-down('ArrowRight'))*dt*1.75
 camera.rotation.x=clamp(camera.rotation.x+(down('KeyI')-down('KeyK'))*dt*1.5,-1.54,1.54)
 const desired=v(sideways,0,-forward).applyQuaternion(camera.quaternion)
 desired.y+=up;desired.clampLength(0,1).multiplyScalar(speed)
 desired.addScaledVector(v(0,0,-1).applyQuaternion(camera.quaternion),zoom)
 zoom*=Math.exp(-8*dt)
 velocity.lerp(desired,1-Math.exp(-dt*12))
 player.addScaledVector(velocity,dt)
 if(!voyage)player.sub(exhibit.position).clampLength(0,52).add(exhibit.position)
}
function flySample(){
 let next=-1,dist=Infinity
 artifacts.forEach((a,i)=>{
  const d=a.pos.distanceToSquared(player)
  if(a.room===region&&!found.has(i)&&d<dist){dist=d;next=i}
 })
 if(next<0){say('这一区域的样本已收集完毕');return}
 release();flight={sample:next,target:'金色样本'}
}
function flash(){
 if(reduced)return
 $('#sweep').animate?.([{opacity:0},{opacity:.57,offset:.24},{opacity:0}],{duration:700})
}
function collect(){
 artifacts.forEach((a,i)=>{
  if(found.has(i)||player.distanceToSquared(a.pos)>15)return
  found.add(i);record();flash()
  say(found.size===artifacts.length?'全部 '+found.size+' 份样本已收集':'获得样本 · '+rooms[a.room].name+'　'+found.size+' / '+artifacts.length)
 })
}
const localCount=i=>Number(found.has(2*i))+Number(found.has(2*i+1))
function show(title,category,content,buttons){
 release()
 $('#body').innerHTML='<div class="readout">'+category+'</div><h2>'+title+'</h2>'+content+'<div class="line"></div>'
 for(const [text,run] of buttons){
  const el=document.createElement('button')
  el.textContent=text;el.onclick=()=>{panel.close();run?.()}
  if(!$('#body .line').children.length)el.className='primary'
  $('#body .line').append(el)
 }
 panel.showModal()
}
function interact(){
 if(voyage){voyage.toggle();return}
 if(flight){flight=null;release();return}
 const r=rooms[region],fresh=!scanned.has(region)
 scanned.add(region);record()
 const actions=[['继续探索'],['环绕观察',orbit]]
 if(localCount(region)<2)actions.push(['寻找样本',flySample])
 else actions.push(['查看地图',openMap])
 show(r.name,r.system+' · '+(fresh?'扫描完成':'探索记录'),
  '<p>'+r.info+'</p><br><small>'+r.tip+'</small>'+(scanned.size===rooms.length&&fresh?'<p class="gold">全部区域的探索记录已集齐。</p>':''),actions)
}
$('#action').onclick=interact
function help(){
 show('自由飞行','操作指南',
 '<p>'+(touch?'左下摇杆移动，拖动画面转向。右下箭头用来上浮或下潜。':'按住鼠标拖动转向，滚轮前后移动。W / S 前进后退，A / D 左右平移，空格上浮，C 下潜，Shift 加速。')+'</p><ul><li>右上角小地图的黄点标出大致位置。点图打开全身图，点「路线顺序」查看前后各站。</li><li>体内路线（T）可直达心瓣、胃腔、肺泡等。青色箭头表示流向。按 E 切换自由飞行与随流前进，按 R 回到本段入口。</li><li>按 J 找器官连接点。青色为分支、蓝色为汇入，金色只能换到另一侧观察。按 B 看血流等方向示意，按 M 打开全身图。选择探索区域后，点击「独立展区」进入器官展区。</li><li>展区内，按 E 扫描，按 O 环绕，按 N 寻找样本。</li></ul><small>场景按观察需要放大。独立展区用于放大观察，金色样本是游戏道具。</small>',
 [['继续探索'],['查看地图',openMap]])
}
document.querySelectorAll('.close').forEach(el=>el.onclick=()=>el.closest('dialog').close())
$('#showMap').onclick=$('#locate').onclick=$('#radar').onclick=()=>openMap()
$('#bloodView').onclick=()=>openMap('flow')
$('#showHelp').onclick=help
$('#trips').onclick=chooseTrip
$('#showNodes').onclick=showJunctions
$('#showCases').onclick=showCases
$('#locatorBox').onclick=showPath
$('#home').onclick=outside
$('#vesselStart').onclick=()=>beginTrip(0)
$('#tourStart').onclick=startJourney
$('#lifeStart').onclick=()=>chooseLife()
$('#lifeExit').onclick=()=>{exitLife();outside()}
$('#lifePick').onclick=()=>chooseLife(life.id)
$('#lifeLog').onclick=lifeLog
$('#lifeShare').hidden=!$('#loading').dataset.game||!/^https?:$/.test(location.protocol)
$('#lifeShare').onclick=()=>shareLink('#life/'+life.id,'生命历程 · '+lives[life.id].name,'角色入口已复制')
$('#rideExit').onclick=outside
$('#microbes').onclick=()=>voyage.showingFlora?voyage.flora(false):showFlora()
$('#mouthChoice').onclick=()=>enterMouth(!oralAir)
$('#lungChoice').onclick=()=>{lung=-lung;beginTrip(2,4)}
$('#endCase').onclick=()=>{
 if(comparison.hunt){openCase(comparison.c);return}
 voyage.enter(voyage.index,1,.54);voyage.stop()
}
$('#caseNormal').onclick=()=>{comparison.normal=!comparison.normal;describeChange()}
$('#caseZoom').onclick=()=>comparison.zoom>1.01?caseView():caseView(comparison.x,comparison.y,1.7)
$('#caseShare').hidden=!$('#loading').dataset.game||!/^https?:$/.test(location.protocol)
$('#caseShare').onclick=shareCase
$('#casePlay').onclick=()=>{
 if(comparison.normal)$('#caseNormal').click()
 else seekCase(comparison.amount===1?0:comparison.amount,!comparison.playing)
}
$('#severity').oninput=e=>seekCase(e.target.valueAsNumber/100)
$('#advance').onclick=()=>voyage?.next()
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{say('当前浏览器未允许全屏')}
}
const moves=['KeyW','KeyS','KeyA','KeyD','KeyC','KeyI','KeyK','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return
 if(atlas.open||panel.open){
  if(e.target.tagName==='INPUT')return
  if(!e.repeat&&(e.code==='KeyM'&&atlas.open||e.code==='KeyE'&&panel.open||e.code==='KeyH'&&panel.open)){atlas.close();panel.close()}
  return
 }
 if(life){
  if(e.code==='Escape')life.picking?$('#lifeExit').click():$('#lifePick').click()
  if(!e.repeat&&e.code==='KeyM'&&!life.picking)openMap()
  return
 }
 if(journey){
  if(!e.repeat){
   if(e.code==='Escape')outside()
   if(e.code==='KeyM')openMap()
   if(e.code==='KeyE'&&!$('#rideKeys').hidden)$('#ridePause').click()
  }
  return
 }
 if(comparison){
  if(e.code==='Escape')$('#endCase').click()
  if(!e.repeat&&e.code==='KeyM')openMap()
  if(!e.repeat&&e.code==='KeyE'&&!comparison.hunt)$('#casePlay').click()
  if(e.target.tagName==='INPUT')return
  if(e.code==='KeyR')caseView()
  if(e.code.startsWith('Arrow')){
   e.preventDefault()
   const {x,y,zoom}=comparison
   caseView(x+(e.code==='ArrowRight'?.15:e.code==='ArrowLeft'?-.15:0),y+(e.code==='ArrowUp'?.15:e.code==='ArrowDown'?-.15:0),zoom)
  }
  return
 }
 if(moves.includes(e.code)){
  if(e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return
  e.preventDefault();flight=null;keys.add(e.code);return
 }
 if(e.repeat)return
 if(e.code==='KeyM')openMap()
 if(e.code==='KeyB')openMap('flow')
 if(e.code==='KeyE')interact()
 if(e.code==='KeyH')help()
 if(e.code==='KeyT')chooseTrip()
 if(e.code==='KeyJ'&&voyage)showJunctions()
 if(e.code==='KeyO'&&!voyage)orbit()
 if(e.code==='KeyR')voyage?voyage.enter(voyage.index):warp(region)
 if(e.code==='KeyN'&&!voyage)flySample()
 if(e.code==='Escape'){flight=null;voyage?.stop()}
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',release)
canvas.onpointerdown=e=>{
 if(e.button||journey)return
 if(comparison){
  const fingers=comparison.fingers
  if(fingers.size>=2)return
  canvas.focus();canvas.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,new T.Vector2(e.clientX,e.clientY))
  comparison.motion=fingers.size>1?Infinity:0
  return
 }
 if(drag)return
 canvas.focus();drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0}
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(comparison){
  const {x,y,zoom,fingers}=comparison,p=fingers.get(e.pointerId)
  if(!p)return
  const dx=e.clientX-p.x,dy=e.clientY-p.y
  comparison.motion+=Math.hypot(dx,dy)
  const [a,b]=fingers.values(),gap=b?a.distanceTo(b):0
  p.set(e.clientX,e.clientY)
  if(gap)caseView(x,y,zoom*a.distanceTo(b)/gap)
  else if(comparison.motion>5){
   const scale=2.5/Math.min(innerWidth,innerHeight)
   caseView(x-dx*scale,y+dy*scale,zoom)
  }
  return
 }
 if(e.pointerId!==drag?.id)return
 drag.moved+=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)
 if(drag.moved>3)voyage?.stop()
 const k=2.7/Math.max(400,Math.min(innerWidth,innerHeight))
 flight=null;camera.rotation.y-=(e.clientX-drag.x)*k
 camera.rotation.x=clamp(camera.rotation.x-(e.clientY-drag.y)*k,-1.54,1.54)
 drag.x=e.clientX;drag.y=e.clientY
}
canvas.onpointerup=e=>{
 if(comparison?.fingers.delete(e.pointerId)&&comparison.motion<=5)huntTap(e.clientX,e.clientY)
 if(e.pointerId===drag?.id&&drag.moved<=3)voyage?.inspect(e.clientX,e.clientY)
}
canvas.onlostpointercapture=e=>{
 comparison?.fingers.delete(e.pointerId)
 if(drag?.id===e.pointerId)drag=null
}
canvas.onwheel=e=>{
 e.preventDefault()
 if(comparison)return caseView(comparison.x,comparison.y,comparison.zoom*Math.exp(-e.deltaY*.0017))
 if(journey)return
 voyage?.stop();flight=null;zoom=clamp(zoom-e.deltaY*.26,-56,56)
}
const pad=$('#joystick')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);flight=null;pad.onpointermove(e)}
pad.onpointermove=e=>{
 if(!pad.hasPointerCapture(e.pointerId))return
 const box=pad.getBoundingClientRect()
 stick.set(e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2).divideScalar(35).clampLength(0,1)
 $('#stick').style.transform='translate('+stick.x*32+'px,'+stick.y*32+'px)'
}
pad.onlostpointercapture=()=>{stick.set(0,0);$('#stick').style.transform=''}
document.querySelectorAll('#lift button').forEach(b=>{
 b.onpointerdown=e=>{flight=null;b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)}
 b.onlostpointercapture=()=>keys.delete(b.dataset.key)
})
const radar=$('#scope').getContext('2d')
function drawRadar(){
 const c=radar
 c.clearRect(0,0,360,360);c.save();c.translate(180,180)
 function dot(x,y,r,color,fill=true){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2)
  if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.stroke()}
 }
 c.lineWidth=2
 for(const r of [65,118,162])dot(0,0,r,'#b4e6fa48',false)
 c.beginPath();c.moveTo(0,0);c.arc(0,0,160,-2.21,-.93);c.fillStyle='#4edbc727';c.fill()
 for(let i=0;i<48;i++){c.rotate(Math.PI/24);c.fillStyle='#c4eaf3a1';c.fillRect(-1,161,2,i%6?5:13)}
 const at=(p,color)=>{
  const delta=p.clone().sub(player).applyQuaternion(camera.quaternion.clone().invert())
  const x=delta.x,y=delta.z-.54*delta.y,scale=clamp(136/Math.max(1,Math.hypot(x,y)),0,2.4)
  dot(x*scale,y*scale,15,color+'32');dot(x*scale,y*scale,6.5,color)
 }
 artifacts.forEach((a,i)=>{if(a.room===region&&!found.has(i))at(a.pos,'#ffc760')})
 c.beginPath();c.moveTo(0,-19);c.lineTo(13,14);c.lineTo(0,8);c.lineTo(-13,14);c.closePath();c.fillStyle='white';c.fill();c.restore()
}
let lastLabel=''
function hud(){
 const r=rooms[region],name=r.name
 const label=[region,name,flight?.target,scanned.size,found.size].join(',')
 if(label!==lastLabel){
  $('#mode').textContent=flight?.orbit?'环绕观察':flight?'自动巡航':'独立展区 · '+r.system
  $('#name').textContent=flight&&!flight.orbit?'前往'+flight.target:name
  $('#localInfo').innerHTML='<svg class="gold"><use href="#diamond"/></svg>区域样本　'+localCount(region)+' / 2'
  $('#action span').textContent=flight?.orbit?'停止环绕':flight?'停止巡航':(scanned.has(region)?'查看记录':'扫描'+name)
  drawLocator(name)
  lastLabel=label
 }
 drawRadar()
}
function frame(ms){
 const dt=Math.min(.07,Math.max(0,(ms-last)*.001));last=ms
 if(!atlas.open&&!panel.open&&!document.hidden){
  slowFrames=dt>(detail===1?.023:.038)?slowFrames+1:Math.max(0,slowFrames-2)
  if(slowFrames>=8&&detail>.4){
   detail=Math.max(.4,detail*.72);slowFrames=0;resize()
  }
  elapsed+=dt
  if(life)lifeFrame(dt,reduced?0:elapsed)
  else if(voyage)voyage.tick(dt,reduced?0:elapsed)
  else{
   move(dt);collect()
   tickScene(reduced?0:elapsed,dt);hud();renderer.render(scene,camera)
  }
 }
 requestAnimationFrame(frame)
}
resize()
// Warm the blood-cell shaders while the loading screen still covers the canvas.
if(!touch){beginTrip(0);voyage.tick(0,0)}
outside();record();frame(performance.now())
$('#loading').hidden=true
if(location.hash==='#cases')showCases()
else if(location.hash==='#hunt')openCase(cases3D[0],true)
else if(location.hash.startsWith('#case/'))loadCase(location.hash)
else if(/^#life(\/|$)/.test(location.hash))chooseLife(location.hash.split('/')[1])
