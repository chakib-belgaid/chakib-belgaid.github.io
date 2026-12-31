import{a as e,i as t,t as n}from"./say.BAixWpWi.js";var r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,ee=1026,O=1027,k=1028,A=1029,te=1030,j=1031,ne=1033,re=33776,M=33777,ie=33778,ae=33779,oe=35840,N=35841,se=35842,P=35843,ce=36196,le=37492,ue=37496,F=37808,de=37809,fe=37810,pe=37811,me=37812,I=37813,he=37814,L=37815,ge=37816,R=37817,_e=37818,z=37819,B=37820,ve=37821,ye=36492,be=36494,xe=36495,Se=36283,Ce=36284,we=36285,Te=36286,Ee=2300,et=2301,tt=2302,nt=2400,rt=2401,it=2402,at=3200,ot=3201,st=`srgb`,ct=`srgb-linear`,lt=`linear`,ut=`srgb`,dt=7680,ft=35044,pt=35048,mt=2e3,ht=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_t=Math.PI/180,vt=180/Math.PI;function yt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(gt[e&255]+gt[e>>8&255]+gt[e>>16&255]+gt[e>>24&255]+`-`+gt[t&255]+gt[t>>8&255]+`-`+gt[t>>16&15|64]+gt[t>>24&255]+`-`+gt[n&63|128]+gt[n>>8&255]+`-`+gt[n>>16&255]+gt[n>>24&255]+gt[r&255]+gt[r>>8&255]+gt[r>>16&255]+gt[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function bt(e,t){return(e%t+t)%t}function xt(e,t,n){return(1-n)*e+n*t}function St(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var H=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Et.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Et.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tt.copy(this).projectOnVector(e),this.sub(Tt)}reflect(e){return this.sub(Tt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tt=new U,Et=new wt,W=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(en.makeScale(e,t)),this}rotate(e){return this.premultiply(en.makeRotation(-e)),this}translate(e,t){return this.premultiply(en.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},en=new W;function tn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function rn(){let e=nn(`canvas`);return e.style.display=`block`,e}var an={};function on(e){e in an||(an[e]=!0,console.warn(e))}function sn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var cn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ln=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),un=function(){let e={enabled:!0,workingColorSpace:ct,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dn(e.r),e.g=dn(e.g),e.b=dn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?lt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return on(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return on(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ct]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:cn,fromXYZ:ln,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:st},outputColorSpaceConfig:{drawingBufferColorSpace:st}},[st]:{primaries:t,whitePoint:r,transfer:ut,toXYZ:cn,fromXYZ:ln,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:st}}}),e}();function dn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pn,mn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pn===void 0&&(pn=nn(`canvas`)),pn.width=e.width,pn.height=e.height;let t=pn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dn(t[e]/255)*255):t[e]=dn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hn=0,gn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=yt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_n(r[t].image)):e.push(_n(r[t]))}else e=_n(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _n(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var vn=0,yn=new U,bn=class e extends ht{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=yt(),this.name=``,this.source=new gn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yn).x}get height(){return this.source.getSize(yn).y}get depth(){return this.source.getSize(yn).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null,bn.DEFAULT_MAPPING=300,bn.DEFAULT_ANISOTROPY=1;var xn=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sn=class extends ht{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xn(0,0,e,t),this.scissorTest=!1,this.viewport=new xn(0,0,e,t);let r=new bn({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cn=class extends Sn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wn=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tn=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},En=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tr):tr.fromBufferAttribute(r,t),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ur.subVectors(this.max,lr),rr.subVectors(e.a,lr),ir.subVectors(e.b,lr),ar.subVectors(e.c,lr),or.subVectors(ir,rr),sr.subVectors(ar,ir),cr.subVectors(rr,ar);let t=[0,-or.z,or.y,0,-sr.z,sr.y,0,-cr.z,cr.y,or.z,0,-or.x,sr.z,0,-sr.x,cr.z,0,-cr.x,-or.y,or.x,0,-sr.y,sr.x,0,-cr.y,cr.x,0];return!pr(t,rr,ir,ar,ur)||(t=[1,0,0,0,1,0,0,0,1],!pr(t,rr,ir,ar,ur))?!1:(dr.crossVectors(or,sr),t=[dr.x,dr.y,dr.z],pr(t,rr,ir,ar,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new U,new U,new U,new U,new U,new U,new U,new U],tr=new U,nr=new En,rr=new U,ir=new U,ar=new U,or=new U,sr=new U,cr=new U,lr=new U,ur=new U,dr=new U,fr=new U;function pr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fr.fromArray(e,a);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),s=t.dot(fr),c=n.dot(fr),l=r.dot(fr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mr=new En,hr=new U,gr=new U,_r=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(gr)),this.expandByPoint(hr.copy(e.center).sub(gr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vr=new U,yr=new U,br=new U,xr=new U,Sr=new U,Cr=new U,wr=new U,Tr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yr.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(yr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(br),o=xr.dot(this.direction),s=-xr.dot(br),c=xr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yr).addScaledVector(br,d),f}intersectSphere(e,t){vr.subVectors(e.center,this.origin);let n=vr.dot(this.direction),r=vr.dot(vr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,r,i){Sr.subVectors(t,e),Cr.subVectors(n,e),wr.crossVectors(Sr,Cr);let a=this.direction.dot(wr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xr.subVectors(this.origin,e);let s=o*this.direction.dot(Cr.crossVectors(xr,Cr));if(s<0)return null;let c=o*this.direction.dot(Sr.cross(xr));if(c<0||s+c>a)return null;let l=-o*xr.dot(wr);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ei.setFromMatrixColumn(e,0).length(),i=1/ei.setFromMatrixColumn(e,1).length(),a=1/ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ni,e,ri)}lookAt(e,t,n){let r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ii.crossVectors(n,oi),ii.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ii.crossVectors(n,oi)),ii.normalize(),ai.crossVectors(oi,ii),r[0]=ii.x,r[4]=ai.x,r[8]=oi.x,r[1]=ii.y,r[5]=ai.y,r[9]=oi.y,r[2]=ii.z,r[6]=ai.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*ne,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*M,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*ne,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*M,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*ne,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*M,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*ne,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ei.set(r[0],r[1],r[2]).length(),a=ei.set(r[4],r[5],r[6]).length(),o=ei.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ti.copy(this);let s=1/i,c=1/a,l=1/o;return ti.elements[0]*=s,ti.elements[1]*=s,ti.elements[2]*=s,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=l,ti.elements[9]*=l,ti.elements[10]*=l,t.setFromRotationMatrix(ti),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ei=new U,ti=new Er,ni=new U(0,0,0),ri=new U(1,1,1),ii=new U,ai=new U,oi=new U,si=new Er,ci=new wt,li=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return si.makeRotationFromQuaternion(e),this.setFromRotationMatrix(si,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ci.setFromEuler(this),this.setFromQuaternion(ci,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER=`XYZ`;var ui=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},di=0,fi=new U,pi=new wt,mi=new Er,hi=new U,gi=new U,_i=new U,vi=new wt,yi=new U(1,0,0),bi=new U(0,1,0),xi=new U(0,0,1),Si={type:`added`},Ci={type:`removed`},wi={type:`childadded`,child:null},Ti={type:`childremoved`,child:null},Ei=class e extends ht{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=yt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new li,r=new wt,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Er},normalMatrix:{value:new W}}),this.matrix=new Er,this.matrixWorld=new Er,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ui,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.multiply(pi),this}rotateOnWorldAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.premultiply(pi),this}rotateX(e){return this.rotateOnAxis(yi,e)}rotateY(e){return this.rotateOnAxis(bi,e)}rotateZ(e){return this.rotateOnAxis(xi,e)}translateOnAxis(e,t){return fi.copy(e).applyQuaternion(this.quaternion),this.position.add(fi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yi,e)}translateY(e){return this.translateOnAxis(bi,e)}translateZ(e){return this.translateOnAxis(xi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hi.copy(e):hi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(gi,hi,this.up):mi.lookAt(hi,gi,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),pi.setFromRotationMatrix(mi),this.quaternion.premultiply(pi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ci),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,e,_i),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,vi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Ei.DEFAULT_UP=new U(0,1,0),Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ea=new U,ta=new U,na=new U,ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new xn,da=new xn,fa=new xn,pa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ea.subVectors(e,t),r.cross(ea);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ea.subVectors(r,t),ta.subVectors(n,t),na.subVectors(e,t);let a=ea.dot(ea),o=ea.dot(ta),s=ea.dot(na),c=ta.dot(ta),l=ta.dot(na),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ra)!==null&&ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ra)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ra.x),s.addScaledVector(a,ra.y),s.addScaledVector(o,ra.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ua,i.x),a.addScaledVector(da,i.y),a.addScaledVector(fa,i.z),a}static isFrontFacing(e,t,n,r){return ea.subVectors(n,t),ta.subVectors(e,t),ea.cross(ta).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ea.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),ea.cross(ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ia.subVectors(r,n),aa.subVectors(i,n),sa.subVectors(e,n);let s=ia.dot(sa),c=aa.dot(sa);if(s<=0&&c<=0)return t.copy(n);ca.subVectors(e,r);let l=ia.dot(ca),u=aa.dot(ca);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ia,a);la.subVectors(e,i);let f=ia.dot(la),p=aa.dot(la);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(aa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ia,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ma={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ha={h:0,s:0,l:0},ga={h:0,s:0,l:0};function _a(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,un.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=un.workingColorSpace){return this.r=e,this.g=t,this.b=n,un.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=un.workingColorSpace){if(e=bt(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_a(i,r,e+1/3),this.g=_a(i,r,e),this.b=_a(i,r,e-1/3)}return un.colorSpaceToWorking(this,r),this}setStyle(e,t=st){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let n=ma[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return un.workingToColorSpace(va.copy(this),e),Math.round(V(va.r*255,0,255))*65536+Math.round(V(va.g*255,0,255))*256+Math.round(V(va.b*255,0,255))}getHexString(e=st){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=un.workingColorSpace){un.workingToColorSpace(va.copy(this),t);let n=va.r,r=va.g,i=va.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=un.workingColorSpace){return un.workingToColorSpace(va.copy(this),t),e.r=va.r,e.g=va.g,e.b=va.b,e}getStyle(e=st){un.workingToColorSpace(va.copy(this),e);let t=va.r,n=va.g,r=va.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ha),this.setHSL(ha.h+e,ha.s+t,ha.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ha),e.getHSL(ga);let n=xt(ha.h,ga.h,t),r=xt(ha.s,ga.s,t),i=xt(ha.l,ga.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},va=new G;G.NAMES=ma;var ya=0,ba=class extends ht{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=yt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dt,this.stencilZFail=dt,this.stencilZPass=dt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xa=class extends ba{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sa=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Ca(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=V(e,-65504,65504),Sa.floatView[0]=e;let t=Sa.uint32View[0],n=t>>23&511;return Sa.baseTable[n]+((t&8388607)>>Sa.shiftTable[n])}function wa(e){let t=e>>10;return Sa.uint32View[0]=Sa.mantissaTable[Sa.offsetTable[t]+(e&1023)]+Sa.exponentTable[t],Sa.floatView[0]}var Ta=class{static toHalfFloat(e){return Ca(e)}static fromHalfFloat(e){return wa(e)}},Ea=new U,eo=new H,to=0,no=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ft,this.updateRanges=[],this.gpuType=v,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=St(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=St(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=St(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=St(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=St(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ao=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=0,so=new Er,co=new Ei,lo=new U,uo=new En,fo=new En,po=new U,mo=class e extends ht{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=yt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tn(e)?io:ro)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ao(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,uo.min),this.boundingBox.expandByPoint(po),po.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(uo.min,fo.min),uo.expandByPoint(po),po.addVectors(uo.max,fo.max),uo.expandByPoint(po)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new no(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=new Er,go=new Tr,_o=new _r,vo=new U,yo=new U,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=class extends Ei{constructor(e=new mo,t=new xa){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Co.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(So.fromBufferAttribute(s,e),a?Co.addScaledVector(So,r):Co.addScaledVector(So.sub(t),r))}t.add(Co)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),go.copy(e.ray).recast(e.near),_o.containsPoint(go.origin)===!1&&(go.intersectSphere(_o,vo)===null||go.origin.distanceToSquared(vo)>(e.far-e.near)**2)||(ho.copy(i).invert(),go.copy(e.ray).applyMatrix4(ho),(n.boundingBox===null||go.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,go)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ts(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ts(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ts(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ts(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function es(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;To.copy(s),To.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(To);return c<n.near||c>n.far?null:{distance:c,point:To.clone(),object:e}}function ts(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,yo),e.getVertexPosition(c,bo),e.getVertexPosition(l,xo);let u=es(e,t,n,r,yo,bo,xo,wo);if(u){let e=new U;pa.getBarycoord(wo,yo,bo,xo,e),i&&(u.uv=pa.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=pa.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=pa.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};pa.getNormal(yo,bo,xo,t.normal),u.face=t,u.barycoord=e}return u}var ns=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function is(e){let t={};for(let n=0;n<e.length;n++){let r=rs(e[n]);for(let e in r)t[e]=r[e]}return t}function as(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function os(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:un.workingColorSpace}var ss={clone:rs,merge:is},cs=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ls=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,us=class extends ba{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cs,this.fragmentShader=ls,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=as(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ds=class extends Ei{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Er,this.projectionMatrix=new Er,this.projectionMatrixInverse=new Er,this.coordinateSystem=mt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new U,ps=new H,ms=new H,hs=class extends ds{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_t*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vt*2*Math.atan(Math.tan(_t*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,ps,ms),t.subVectors(ms,ps)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_t*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,_s=1,vs=class extends Ei{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hs(gs,_s,e,t);r.layers=this.layers,this.add(r);let i=new hs(gs,_s,e,t);i.layers=this.layers,this.add(i);let a=new hs(gs,_s,e,t);a.layers=this.layers,this.add(a);let o=new hs(gs,_s,e,t);o.layers=this.layers,this.add(o);let s=new hs(gs,_s,e,t);s.layers=this.layers,this.add(s);let c=new hs(gs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ys=class extends bn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ys(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ns(5,5,5),i=new us({name:`CubemapFromEquirect`,uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Eo(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xs=class extends Ei{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ss={type:`move`},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ss)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ws=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends Ei{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=class extends bn{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ec=new U,tc=new U,nc=new W,rc=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ec.subVectors(n,t).cross(tc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nc.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ic=new _r,ac=new H(.5,.5),oc=new U,sc=class{constructor(e=new rc,t=new rc,n=new rc,r=new rc,i=new rc,a=new rc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ic.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ic.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ic)}intersectsSprite(e){return ic.center.set(0,0,0),ic.radius=.7071067811865476+ac.distanceTo(e.center),ic.applyMatrix4(e.matrixWorld),this.intersectsSphere(ic)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oc.x=r.normal.x>0?e.max.x:e.min.x,oc.y=r.normal.y>0?e.max.y:e.min.y,oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=class extends ba{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new U,uc=new U,dc=new Er,fc=new Tr,pc=new _r,mc=new U,hc=new U,gc=class extends Ei{constructor(e=new mo,t=new cc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)lc.fromBufferAttribute(t,e-1),uc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=lc.distanceTo(uc);e.setAttribute(`lineDistance`,new ao(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=i,e.ray.intersectsSphere(pc)===!1)return;dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=_c(this,e,fc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=_c(this,e,fc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=_c(this,e,fc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=_c(this,e,fc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _c(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(lc.fromBufferAttribute(s,i),uc.fromBufferAttribute(s,a),n.distanceSqToSegment(lc,uc,mc,hc)>r)return;mc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(mc);if(!(c<t.near||c>t.far))return{distance:c,point:hc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var vc=new U,yc=new U,bc=class extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)vc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+vc.distanceTo(yc);e.setAttribute(`lineDistance`,new ao(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},xc=class extends ba{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sc=new Er,Cc=new Tr,wc=new _r,Tc=new U,Ec=class extends Ei{constructor(e=new mo,t=new xc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),wc.radius+=i,e.ray.intersectsSphere(wc)===!1)return;Sc.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(Sc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tc.fromBufferAttribute(l,n),el(Tc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tc.fromBufferAttribute(l,a),el(Tc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function el(e,t,n,r,i,a,o){let s=Cc.distanceSqToPoint(e);if(s<n){let n=new U;Cc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tl=class extends bn{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=ee,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nl=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class e extends mo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ao(i,3)),this.setAttribute(`normal`,new ao(i.slice(),3)),this.setAttribute(`uv`,new ao(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},il=new U,al=new U,ol=new U,sl=new pa,cl=class extends mo{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(_t*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u={},d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=sl;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),sl.getNormal(ol),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=sl[c[e]],o=sl[c[t]],f=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(ol.dot(u[p].normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u[p]=null):f in u||(u[f]={index0:s[e],index1:s[t],normal:ol.clone()})}}for(let e in u)if(u[e]){let{index0:t,index1:n}=u[e];il.fromBufferAttribute(a,t),al.fromBufferAttribute(a,n),d.push(il.x,il.y,il.z),d.push(al.x,al.y,al.z)}this.setAttribute(`position`,new ao(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ll=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new Er;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function ul(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var dl=new U,fl=new ul,pl=new ul,ml=new ul,hl=class extends ll{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(dl.subVectors(r[0],r[1]).add(r[0]),c=dl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(dl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=dl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),pl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ml.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(fl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),pl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ml.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(fl.calc(s),pl.calc(s),ml.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},gl=class e extends rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_l=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vl=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yl=class extends ba{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends ba{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xl=class extends ba{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=at,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends ba{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Tl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},El=class extends Tl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nt,endingEnd:nt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rt:i=e,o=2*t-n;break;case it:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rt:a=e,s=2*n-t;break;case it:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},eu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cl(t,this.TimeBufferType),this.values=Cl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ee:t=this.InterpolantFactoryMethodDiscrete;break;case et:t=this.InterpolantFactoryMethodLinear;break;case tt:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ee;case this.InterpolantFactoryMethodLinear:return et;case this.InterpolantFactoryMethodSmooth:return tt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};nu.prototype.ValueTypeName=``,nu.prototype.TimeBufferType=Float32Array,nu.prototype.ValueBufferType=Float32Array,nu.prototype.DefaultInterpolation=et;var ru=class extends nu{constructor(e,t,n){super(e,t,n)}};ru.prototype.ValueTypeName=`bool`,ru.prototype.ValueBufferType=Array,ru.prototype.DefaultInterpolation=Ee,ru.prototype.InterpolantFactoryMethodLinear=void 0,ru.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};iu.prototype.ValueTypeName=`color`;var au=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`number`;var ou=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wt.slerpFlat(i,0,a,c-o,a,c,s);return i}},su=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};su.prototype.ValueTypeName=`quaternion`,su.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends nu{constructor(e,t,n){super(e,t,n)}};cu.prototype.ValueTypeName=`string`,cu.prototype.ValueBufferType=Array,cu.prototype.DefaultInterpolation=Ee,cu.prototype.InterpolantFactoryMethodLinear=void 0,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};lu.prototype.ValueTypeName=`vector`;var uu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},du=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fu=class{constructor(e){this.manager=e===void 0?du:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var pu=new WeakMap,mu=class extends fu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=uu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=pu.get(a);e===void 0&&(e=[],pu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=nn(`img`);function s(){l(),t&&t(this);let n=pu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}pu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),uu.remove(`image:${e}`);let n=pu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}pu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),uu.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},hu=class extends fu{constructor(e){super(e)}load(e,t,n,r){let i=new bn,a=new mu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},gu=class extends Ei{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_u=class extends gu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vu=new Er,yu=new U,bu=new U,xu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new Er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(yu),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Su=class extends ds{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends xu{constructor(){super(new Su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wu=class extends gu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.target=new Ei,this.shadow=new Cu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tu=class extends hs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Eu=RegExp(`[\\[\\]\\.:\\/]`,`g`),ed=`[^\\[\\]\\.:\\/]`,td=`((?:WC+[\\/:])*)`.replace(`WC`,ed),nd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ed),rd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ed),id=RegExp(`^`+td+`([^\\[\\]:\\/]+)?`+nd+rd+`$`),ad=[`material`,`materials`,`bones`,`map`],od=class{constructor(e,t,n){let r=n||sd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Eu,``)}static parseTrackName(e){let t=id.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ad.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sd.Composite=od,sd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sd.prototype.GetterByBindingType=[sd.prototype._getValue_direct,sd.prototype._getValue_array,sd.prototype._getValue_arrayElement,sd.prototype._getValue_toArray],sd.prototype.SetterByBindingTypeAndVersioning=[[sd.prototype._setValue_direct,sd.prototype._setValue_direct_setNeedsUpdate,sd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sd.prototype._setValue_array,sd.prototype._setValue_array_setNeedsUpdate,sd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sd.prototype._setValue_arrayElement,sd.prototype._setValue_arrayElement_setNeedsUpdate,sd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sd.prototype._setValue_fromArray,sd.prototype._setValue_fromArray_setNeedsUpdate,sd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cd=new Er,ld=class{constructor(e,t,n=0,r=1/0){this.ray=new Tr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ui,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(e,t=!0,n=[]){return dd(e,this,n,t),n.sort(ud),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)dd(e[r],this,n,t);return n.sort(ud),n}};function ud(e,t){return e.distance-t.distance}function dd(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)dd(r[e],t,n,!0)}}function fd(e,t,n,r){let i=pd(r);switch(n){case T:return e*t;case k:case A:return e*t/i.components*i.byteLength;case te:case j:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case ne:return e*t*4/i.components*i.byteLength;case re:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case P:return Math.max(e,16)*Math.max(t,8)/4;case oe:case se:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case I:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case L:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case B:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ye:case be:case xe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*8;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function pd(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function md(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},gd={basic:{uniforms:is([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:is([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:is([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:is([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:is([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:is([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:is([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:is([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:is([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:is([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:is([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distanceRGBA:{uniforms:is([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distanceRGBA_vert,fragmentShader:K.distanceRGBA_frag},shadow:{uniforms:is([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};gd.physical={uniforms:is([gd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var _d={r:0,b:0,g:0},vd=new li,yd=new Er;function bd(e,t,n,r,i,a,o){let s=new G(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(_d,os(e)),r.buffers.color.setClear(_d.r,_d.g,_d.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Eo(new ns(1,1,1),new us({name:`BackgroundCubeMaterial`,uniforms:rs(gd.backgroundCube.uniforms),vertexShader:gd.backgroundCube.vertexShader,fragmentShader:gd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),vd.copy(n.backgroundRotation),vd.x*=-1,vd.y*=-1,vd.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(vd.y*=-1,vd.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(vd)),u.material.toneMapped=un.getTransfer(r.colorSpace)!==ut,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Eo(new _l(2,2),new us({name:`BackgroundMaterial`,uniforms:rs(gd.background.uniforms),vertexShader:gd.background.vertexShader,fragmentShader:gd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=un.getTransfer(r.colorSpace)!==ut,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function xd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Sd(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Cd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function wd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rc,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Td(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new bs(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var Ed=4,ef=[.125,.215,.35,.446,.526,.582],tf=20,nf=new Su,rf=new G,af=null,of=0,sf=0,cf=!1,lf=(1+Math.sqrt(5))/2,uf=1/lf,df=[new U(-lf,uf,0),new U(lf,uf,0),new U(-uf,0,lf),new U(uf,0,lf),new U(0,lf,-uf),new U(0,lf,uf),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ff=new U,pf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ff}=i;af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(af,of,sf),this._renderer.xr.enabled=cf,e.scissorTest=!1,gf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:l,minFilter:l,generateMipmaps:!1,type:y,format:D,colorSpace:ct,depthBuffer:!1},r=hf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mf(r)),this._blurMaterial=_f(r,e,t)}return r}_compileMaterial(e){let t=new Eo(this._lodPlanes[0],e);this._renderer.compile(t,nf)}_sceneToCubeUV(e,t,n,r,i){let a=new hs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(rf),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new xa({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Eo(new ns,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(rf),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;gf(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Eo(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;gf(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,nf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=df[(r-t-1)%df.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Eo(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):tf;m>tf&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tf}`);let h=[],g=0;for(let e=0;e<tf;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];gf(t,3*v*(r>_-Ed?r-_+Ed:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,nf)}};function mf(e){let t=[],n=[],r=[],i=e,a=e-Ed+1+ef.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Ed?s=ef[o-e+Ed-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new mo;h.setAttribute(`position`,new no(f,3)),h.setAttribute(`uv`,new no(p,2)),h.setAttribute(`faceIndex`,new no(m,1)),t.push(h),i>Ed&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function hf(e,t,n){let r=new Cn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function gf(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _f(e,t,n){let r=new Float32Array(tf),i=new U(0,1,0);return new us({name:`SphericalGaussianBlur`,defines:{n:tf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bf(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function vf(){return new us({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yf(){return new us({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bf(){return`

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
	`}function xf(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new pf(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new pf(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Sf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Cf(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(tn(n)?io:ro)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function wf(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Tf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function Ef(e,t,n){let r=new WeakMap,i=new xn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new wn(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ep(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var tp=new bn,np=new tl(1,1),rp=new wn,ip=new Tn,ap=new ys,op=[],sp=[],cp=new Float32Array(16),lp=new Float32Array(9),up=new Float32Array(4);function dp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=op[i];if(a===void 0&&(a=new Float32Array(i),op[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mp(e,t){let n=sp[t];n===void 0&&(n=new Int32Array(t),sp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fp(n,t))return;e.uniform2fv(this.addr,t),pp(n,t)}}function _p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fp(n,t))return;e.uniform3fv(this.addr,t),pp(n,t)}}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fp(n,t))return;e.uniform4fv(this.addr,t),pp(n,t)}}function yp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pp(n,t)}else{if(fp(n,r))return;up.set(r),e.uniformMatrix2fv(this.addr,!1,up),pp(n,r)}}function bp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pp(n,t)}else{if(fp(n,r))return;lp.set(r),e.uniformMatrix3fv(this.addr,!1,lp),pp(n,r)}}function xp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pp(n,t)}else{if(fp(n,r))return;cp.set(r),e.uniformMatrix4fv(this.addr,!1,cp),pp(n,r)}}function Sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fp(n,t))return;e.uniform2iv(this.addr,t),pp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fp(n,t))return;e.uniform3iv(this.addr,t),pp(n,t)}}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fp(n,t))return;e.uniform4iv(this.addr,t),pp(n,t)}}function Ep(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fp(n,t))return;e.uniform2uiv(this.addr,t),pp(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fp(n,t))return;e.uniform3uiv(this.addr,t),pp(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fp(n,t))return;e.uniform4uiv(this.addr,t),pp(n,t)}}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(np.compareFunction=515,a=np):a=tp,n.setTexture2D(t||a,i)}function im(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ip,i)}function am(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ap,i)}function om(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rp,i)}function sm(e){switch(e){case 5126:return hp;case 35664:return gp;case 35665:return _p;case 35666:return vp;case 35674:return yp;case 35675:return bp;case 35676:return xp;case 5124:case 35670:return Sp;case 35667:case 35671:return Cp;case 35668:case 35672:return wp;case 35669:case 35673:return Tp;case 5125:return Ep;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return om}}function cm(e,t){e.uniform1fv(this.addr,t)}function lm(e,t){let n=dp(t,this.size,2);e.uniform2fv(this.addr,n)}function um(e,t){let n=dp(t,this.size,3);e.uniform3fv(this.addr,n)}function dm(e,t){let n=dp(t,this.size,4);e.uniform4fv(this.addr,n)}function fm(e,t){let n=dp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function pm(e,t){let n=dp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mm(e,t){let n=dp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hm(e,t){e.uniform1iv(this.addr,t)}function gm(e,t){e.uniform2iv(this.addr,t)}function _m(e,t){e.uniform3iv(this.addr,t)}function vm(e,t){e.uniform4iv(this.addr,t)}function ym(e,t){e.uniform1uiv(this.addr,t)}function bm(e,t){e.uniform2uiv(this.addr,t)}function xm(e,t){e.uniform3uiv(this.addr,t)}function Sm(e,t){e.uniform4uiv(this.addr,t)}function Cm(e,t,n){let r=this.cache,i=t.length,a=mp(n,i);fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||tp,a[e])}function wm(e,t,n){let r=this.cache,i=t.length,a=mp(n,i);fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ip,a[e])}function Tm(e,t,n){let r=this.cache,i=t.length,a=mp(n,i);fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ap,a[e])}function Em(e,t,n){let r=this.cache,i=t.length,a=mp(n,i);fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rp,a[e])}function eh(e){switch(e){case 5126:return cm;case 35664:return lm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return hm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return vm;case 5125:return ym;case 36294:return bm;case 36295:return xm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sm(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eh(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function ah(e,t){e.seq.push(t),e.map[t.id]=t}function oh(e,t,n){let r=e.name,i=r.length;for(ih.lastIndex=0;;){let a=ih.exec(r),o=ih.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ah(n,l===void 0?new th(s,e,t):new nh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rh(s),ah(n,e)),n=e}}}var sh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);oh(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ch(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lh=37297,uh=0;function dh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fh=new W;function ph(e){un._getMatrix(fh,un.workingColorSpace,e);let t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(un.getTransfer(e)){case lt:return[t,`LinearTransferOETF`];case ut:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function mh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+dh(e.getShaderSource(t),r)}return i}function hh(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var gh=new U;function _h(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vh(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yh(e){return e!==``}function bh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(e){return e.replace(Sh,Th)}var wh=new Map;function Th(e,t){let n=K[t];if(n===void 0){let e=wh.get(t);if(e!==void 0)n=K[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ch(n)}var Eh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(e){return e.replace(Eh,tg)}function tg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ng(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function rg(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function ig(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function ag(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function og(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function sg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}(n),l=rg(n),u=ig(n),d=ag(n),f=og(n),p=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yh).join(`
`)}(n),m=_h(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(yh).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(yh).join(`
`)).length>0&&(_+=`
`)):(g=[ng(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yh).join(`
`),_=[ng(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:hh(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=ph(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(un.getLuminanceCoefficients(gh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gh.x.toFixed(4)}, ${gh.y.toFixed(4)}, ${gh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yh).join(`
`)),o=Ch(o),o=bh(o,n),o=xh(o,n),s=Ch(s),s=bh(s,n),s=xh(s,n),o=eg(o),s=eg(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=ch(i,i.VERTEX_SHADER,y),S=ch(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=mh(i,x,`vertex`),n=mh(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new sh(i,h),T=vh(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,lh)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uh++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var cg=0,lg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}},ug=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function dg(e,t,n,r,i,a,o){let s=new ui,c=new lg,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=gd[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),k=c.getFragmentShaderID(a);let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,re=!!a.map,M=!!a.matcap,ie=!!x,ae=!!a.aoMap,oe=!!a.lightMap,N=!!a.bumpMap,se=!!a.normalMap,P=!!a.displacementMap,ce=!!a.emissiveMap,le=!!a.metalnessMap,ue=!!a.roughnessMap,F=a.anisotropy>0,de=a.clearcoat>0,fe=a.dispersion>0,pe=a.iridescence>0,me=a.sheen>0,I=a.transmission>0,he=F&&!!a.anisotropyMap,L=de&&!!a.clearcoatMap,ge=de&&!!a.clearcoatNormalMap,R=de&&!!a.clearcoatRoughnessMap,_e=pe&&!!a.iridescenceMap,z=pe&&!!a.iridescenceThicknessMap,B=me&&!!a.sheenColorMap,ve=me&&!!a.sheenRoughnessMap,ye=!!a.specularMap,be=!!a.specularColorMap,xe=!!a.specularIntensityMap,Se=I&&!!a.transmissionMap,Ce=I&&!!a.thicknessMap,we=!!a.gradientMap,Te=!!a.alphaMap,Ee=a.alphaTest>0,et=!!a.alphaHash,tt=!!a.extensions,nt=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ct,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:N,normalMap:se,displacementMap:f&&P,emissiveMap:ce,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:le,roughnessMap:ue,anisotropy:F,anisotropyMap:he,clearcoat:de,clearcoatMap:L,clearcoatNormalMap:ge,clearcoatRoughnessMap:R,dispersion:fe,iridescence:pe,iridescenceMap:_e,iridescenceThicknessMap:z,sheen:me,sheenColorMap:B,sheenRoughnessMap:ve,specularMap:ye,specularColorMap:be,specularIntensityMap:xe,transmission:I,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:a.combine,mapUv:re&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:N&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:P&&h(a.displacementMap.channel),emissiveMapUv:ce&&h(a.emissiveMap.channel),metalnessMapUv:le&&h(a.metalnessMap.channel),roughnessMapUv:ue&&h(a.roughnessMap.channel),anisotropyMapUv:he&&h(a.anisotropyMap.channel),clearcoatMapUv:L&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ge&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:z&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:B&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ve&&h(a.sheenRoughnessMap.channel),specularMapUv:ye&&h(a.specularMap.channel),specularColorMapUv:be&&h(a.specularColorMap.channel),specularIntensityMapUv:xe&&h(a.specularIntensityMap.channel),transmissionMapUv:Se&&h(a.transmissionMap.channel),thicknessMapUv:Ce&&h(a.thicknessMap.channel),alphaMapUv:Te&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||F),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(re||Te),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&un.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&a.emissiveMap.isVideoTexture===!0&&un.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:tt&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=gd[t];n=ss.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new sg(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function fg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hg(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pg),r.length>1&&r.sort(t||mg),i.length>1&&i.sort(t||mg)}}}function gg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hg,e.set(t,[i])):n>=r.length?(i=new hg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _g(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function vg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yg=0;function bg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xg(e){let t=new _g,n=vg(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Er,o=new Er;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(bg);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=yg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function Sg(e){let t=new xg(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function Cg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sg(e),t.set(n,[a])):r>=i.length?(a=new Sg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Eg(e,t,n){let r=new sc,i=new H,a=new H,s=new xn,c=new xl({depthPacking:ot}),l=new Sl,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:wg,fragmentShader:Tg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new mo;h.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Eo(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:o,magFilter:o};f.map!==null&&f.map.dispose(),f.map=new Cn(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Cn(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var e_={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function t_(e,t){let n=new function(){let t=!1,n=new xn,r=null,i=new xn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=e_[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new G(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),O=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(A)[1]),O=k>=1);let te=null,j={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),M=new xn().fromArray(ne),ie=new xn().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),ue(!1),F(1),N(e.CULL_FACE),le(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(se(e.BLEND),f=!1);else if(f===!1&&(N(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(P[n],P[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function ue(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function F(t){t===0?se(e.CULL_FACE):(N(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function de(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:se,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:F,setLineWidth:function(t){t!==T&&(O&&e.lineWidth(t),T=t)},setPolygonOffset:de,setScissorTest:function(t){t?N(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+ee-1:te);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){M.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),M.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},te=null,j={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new G(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,M.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n_(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):nn(`canvas`)}function w(e,t,n){let r=1,i=B(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?lt:un.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),ne(t),t.isVideoTexture&&y.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),M(t)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function re(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function M(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,r){let i=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{de(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}let N={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},se={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},P={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,N[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,N[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,N[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,P[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=le(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+i);let t=un.getPrimaries(un.workingColorSpace),l=r.colorSpace===``?null:un.getPrimaries(r.colorSpace),u=r.colorSpace===``||t===l?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=w(r.image,!1,p.maxTextureSize);d=z(r,d);let f=m.convert(r.format,r.colorSpace),h=m.convert(r.type),g=ee(r.internalFormat,f,h,r.colorSpace,r.isVideoTexture);ce(a,r);let _,v=r.mipmaps,y=r.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(r,d);if(r.isDepthTexture)g=k(r.format===O,r.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,d.width,d.height):n.texImage2D(e.TEXTURE_2D,0,g,d.width,d.height,0,f,h,null));else if(r.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);r.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,g,d.width,d.height),x&&F(r,d,f,h)):n.texImage2D(e.TEXTURE_2D,0,g,d.width,d.height,0,f,h,d.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,d.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],r.format!==1023){if(f!==null){if(y){if(x){if(r.layerUpdates.size>0){let i=fd(_.width,_.height,r.format,r.type);for(let a of r.layerUpdates){let r=_.data.subarray(a*i/_.data.BYTES_PER_ELEMENT,(a+1)*i/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,_.width,_.height,1,f,r)}r.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,d.depth,f,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,d.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,d.depth,f,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,d.depth,0,f,h,_.data)}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,i=v.length;t<i;t++)_=v[t],r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(r.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,d.width,d.height,d.depth),x){if(r.layerUpdates.size>0){let t=fd(d.width,d.height,r.format,r.type);for(let i of r.layerUpdates){let r=d.data.subarray(i*t/d.data.BYTES_PER_ELEMENT,(i+1)*t/d.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,d.width,d.height,1,f,h,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,d.width,d.height,d.depth,f,h,d.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,d.width,d.height,d.depth,0,f,h,d.data)}else if(r.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,g,d.width,d.height,d.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,d.width,d.height,d.depth,f,h,d.data)):n.texImage3D(e.TEXTURE_3D,0,g,d.width,d.height,d.depth,0,f,h,d.data);else if(r.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,g,d.width,d.height);else{let t=d.width,r=d.height;for(let i=0;i<S;i++)n.texImage2D(e.TEXTURE_2D,i,g,t,r,0,f,h,null),t>>=1,r>>=1}}}else if(v.length>0){if(y&&b){let t=B(v[0]);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):n.texImage2D(e.TEXTURE_2D,t,g,f,h,_);r.generateMipmaps=!1}else if(y){if(b){let t=B(d);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,d)}else n.texImage2D(e.TEXTURE_2D,0,g,f,h,d);T(r)&&E(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function fe(t,r,i){if(r.image.length!==6)return;let a=le(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=un.getPrimaries(un.workingColorSpace),c=r.colorSpace===``?null:un.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=w(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=z(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=ee(r.internalFormat,g,_,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=A(r,h),C;if(ce(e.TEXTURE_CUBE_MAP,r),u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=B(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(r)&&E(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function pe(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=ee(i.internalFormat,c,l,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,R(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=R(n);_e(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.colorSpace),l=R(n);r&&_e(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):_e(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function I(t,r){if(r&&r.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let i=f.get(r.depthTexture);i.__renderTarget=r,i.__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),oe(r.depthTexture,0);let a=i.__webglTexture,o=R(r);if(r.depthTexture.format===1026)_e(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0);else if(r.depthTexture.format===1027)_e(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0);else throw Error(`Unknown depthTexture format`)}function he(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?I(r.__webglFramebuffer[0],t):I(r.__webglFramebuffer,t)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),me(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let i=t.texture.mipmaps;if(i&&i.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),me(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let L=[],ge=[];function R(e){return Math.min(p.maxSamples,e.samples)}function _e(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(un.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function B(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ie;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.setTexture2D=oe,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?de(i,t,r):n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r)},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?de(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=function(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?fe(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)},this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&pe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&he(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,j);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps&&r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps&&r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&_e(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=ee(r.internalFormat,a,s,r.colorSpace,t.isXRRenderTarget===!0),l=R(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),me(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),ce(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps&&r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)pe(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else pe(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(r)&&E(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ce(c,a),pe(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),T(a)&&E(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),ce(o,r),r.mipmaps&&r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)pe(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else pe(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);T(r)&&E(o),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(T(i)){let t=D(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer);let u=t.texture.mipmaps;u&&u.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(L.length=0,ge.length=0,L.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(L.push(s),ge.push(s),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e}function r_(e,t){return{convert:function(n,r=``){let i,a=un.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,o_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new us({vertexShader:i_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Eo(new _l(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s_=class extends ht{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new o_,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new H,E=null,k=new hs;k.viewport=new xn;let A=new hs;A.viewport=new xn;let te=[k,A],j=new Tu,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Cs,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Cs,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Cs,C[e]=t),t.getHandSpace()};function M(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,g.reset();for(let e in v)delete v[e];e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:ee,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Cn(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new tl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Cn(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let oe=new U,N=new U;function se(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),N.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(N),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=A.near=k.near=t,j.far=A.far=k.far=n,(ne!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ne=j.near,re=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&3,A.layers.mask=j.layers.mask&5;let i=e.parent,a=j.cameras;P(j,i);for(let e=0;e<a.length;e++)P(a[e],i);a.length===2?se(j,k,A):j.projectionMatrix.copy(k.projectionMatrix),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new md;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=te[n];o===void 0&&(o=new hs,o.layers.enable(n),o.viewport=new xn,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new nl,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},c_=new li,l_=new Er;function u_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,c_.copy(o),c_.x*=-1,c_.y*=-1,c_.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(c_.y*=-1,c_.z*=-1),e.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(c_)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,os(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function d_(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var f_=class{constructor(e={}){let{canvas:t=rn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=st;let w=0,T=0,E=null,D=-1,ee=null,O=new xn,k=new xn,A=null,te=new G(0),j=0,ne=t.width,re=t.height,M=1,ie=null,ae=null,oe=new xn(0,0,ne,re),N=new xn(0,0,ne,re),se=!1,P=new sc,ce=!1,le=!1,ue=new Er,F=new U,de=new xn,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return E===null?M:1}let I=n;function he(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),I===null){let t=`webgl2`;if((I=he(t,e))===null)throw he(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let L,ge,R,_e,z,B,ve,ye,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,lt,ut;function dt(){L=new Sf(I),L.init(),ot=new r_(I,L),ge=new Cd(I,L,e,ot),R=new t_(I,L),ge.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),_e=new Tf(I),z=new fg,B=new n_(I,L,R,z,ge,ot,_e),ve=new Td(S),ye=new xf(S),be=new hd(I),lt=new xd(I,be),xe=new Cf(I,be,_e,lt),Se=new ep(I,xe,be,_e),rt=new Ef(I,ge,B),et=new wd(z),Ce=new dg(S,ve,ye,L,ge,lt,et),we=new u_(S,z),Te=new gg,Ee=new Cg(L),nt=new bd(S,ve,ye,R,Se,m,s),tt=new Eg(S,Se,ge),ut=new d_(I,_e,ge,R),it=new Sd(I,L,_e),at=new wf(I,L,_e),_e.programs=Ce.programs,S.capabilities=ge,S.extensions=L,S.properties=z,S.renderLists=Te,S.shadowMap=tt,S.state=R,S.info=_e}dt();let ft=new s_(S,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=L.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=L.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){ft.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*M,re*M).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),R.viewport(O.copy(oe).multiplyScalar(M).round())},this.getScissor=function(e){return e.copy(N)},this.setScissor=function(e,t,n,r){e.isVector4?N.set(e.x,e.y,e.z,e.w):N.set(e,t,n,r),R.scissor(k.copy(N).multiplyScalar(M).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){R.setScissorTest(se=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,I.clearBufferuiv(I.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,I.clearBufferiv(I.COLOR,0,g))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),nt.dispose(),Te.dispose(),Ee.dispose(),z.dispose(),ve.dispose(),ye.dispose(),Se.dispose(),lt.dispose(),ut.dispose(),Ce.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,V),ft.removeEventListener(`sessionend`,bt),xt.stop()};function pt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function ht(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=_e.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;dt(),_e.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function gt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ce.releaseProgram(e)}),e.isShaderMaterial&&Ce.releaseShaderCache(e))})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=tn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=xe.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=be.get(c),(g=at).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*me()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*me()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)on(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(L.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?be.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,n),e.side=0,e.needsUpdate=!0,Et(e,t,n),e.side=2):Et(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=Ee.get(n),v.init(t),x.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];vt(a,n,e),r.add(a)}else vt(t,n,e),r.add(t)}}),v=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){z.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}L.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function V(){xt.stop()}function bt(){xt.start()}let xt=new md;xt.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){yt=e,ft.setAnimationLoop(e),e===null?xt.stop():xt.start()},ft.addEventListener(`sessionstart`,V),ft.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),v=Ee.get(e,x.length),v.init(t),x.push(v),ue.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(ue,mt,t.reversedDepth),le=this.localClippingEnabled,ce=et.init(this.clippingPlanes,le),_=Te.get(e,b.length),_.init(),b.push(_),ft.enabled===!0&&ft.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,S.sortObjects)}St(e,t,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(ie,ae),(pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1)&&nt.addToRenderList(_,e),this.info.render.frame++,ce===!0&&et.beginShadows();let n=v.state.shadowsArray;tt.render(n,e,t),ce===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)H(r,i,e,n[t]);pe&&nt.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Ct(_,e,r,r.viewport)}}else i.length>0&&H(r,i,e,t),pe&&nt.render(e),Ct(_,e,t);E!==null&&T===0&&(B.updateMultisampleRenderTarget(E),B.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),lt.resetDefaultState(),D=-1,ee=null,x.pop(),x.length>0?(v=x[x.length-1],ce===!0&&et.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,b.pop(),_=b.length>0?b[b.length-1]:null};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||P.intersectsSprite(e)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ue);let t=Se.update(e),i=e.material;i.visible&&_.push(e,t,i,n,de.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||P.intersectsObject(e))){let t=Se.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),de.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(ue)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,de.z,o)}}else i.visible&&_.push(e,t,i,n,de.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),ce===!0&&et.setGlobalState(S.clippingPlanes,n),r&&R.viewport(O.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function H(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new Cn(1,1,{generateMipmaps:!0,type:L.has(`EXT_color_buffer_half_float`)||L.has(`EXT_color_buffer_float`)?y:f,minFilter:d,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:un.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),l=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(te),(j=S.getClearAlpha())<1&&S.setClearColor(0xffffff,.5),S.clear(),pe&&nt.render(n);let u=S.toneMapping;S.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),ce===!0&&et.setGlobalState(S.clippingPlanes,r),wt(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),L.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,Tt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,l),S.setClearColor(te,j),p!==void 0&&(r.viewport=p),S.toneMapping=u}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function Et(e,t,n){t.isScene!==!0&&(t=fe);let r=z.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=Ce.getParameters(e,i.state,a,t,n),c=Ce.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ye:ve).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return en(e,s),u}else s.uniforms=Ce.getUniforms(e),e.onBeforeCompile(s,S),u=Ce.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=et.uniform),en(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function W(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function en(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tn(e,t,n,r,i){t.isScene!==!0&&(t=fe),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ct,c=(r.isMeshStandardMaterial?ye:ve).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=z.get(r),y=v.state.lights;if(ce===!0&&(le===!0||e!==ee)){let t=e===ee&&r.id===D;et.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==et.numPlanes||_.numIntersection!==et.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=Et(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),k=_.uniforms;if(R.useProgram(x.program)&&(T=w=C=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,F.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,T=w=!0)}if(i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,B),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&rt.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(k.envMap.value=c,k.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(I,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&nn(k,T),a&&r.fog===!0&&we.refreshFogUniforms(k,a),we.refreshMaterialUniforms(k,r,M,re,v.state.transmissionRenderTarget[e.id]),sh.upload(I,W(_),k,B)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sh.upload(I,W(_),k,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,x),ut.bind(n,x)}}return x}function nn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let an=I.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=z.get(e);if(s.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(I.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(s.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),A=e.scissorTest}else O.copy(oe).multiplyScalar(M).floor(),k.copy(N).multiplyScalar(M).floor(),A=se;if(n!==0&&(i=an),R.bindFramebuffer(I.FRAMEBUFFER,i)&&r&&R.drawBuffers(e,i),R.viewport(O),R.scissor(k),R.setScissorTest(A),a){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!ge.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ge.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),I.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a))}finally{let e=E===null?null:z.get(E).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!ge.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ge.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s),I.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0);let f=E===null?null:z.get(E).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,f);let p=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sn(I,p,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,d),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.deleteBuffer(d),I.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()};let cn=I.createFramebuffer(),ln=I.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(on(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(I.UNPACK_ROW_LENGTH),b=I.getParameter(I.UNPACK_IMAGE_HEIGHT),x=I.getParameter(I.UNPACK_SKIP_PIXELS),S=I.getParameter(I.UNPACK_SKIP_ROWS),C=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,l),I.pixelStorei(I.UNPACK_SKIP_ROWS,u),I.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,o,s,f,p,o,s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,cn),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,ln);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,o,s,f,p,o,s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(I.UNPACK_ROW_LENGTH,y),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(I.UNPACK_SKIP_PIXELS,x),I.pixelStorei(I.UNPACK_SKIP_ROWS,S),I.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,R.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=un._getDrawingBufferColorSpace(e),t.unpackColorSpace=un._getUnpackColorSpace()}},p_=Math.PI*2,m_=e=>Math.min(1,Math.max(0,e)),h_=(e,t,n)=>e+(t-e)*n,g_=e=>{let t=m_(e);return t*t*(3-2*t)},J=(e,t,n)=>g_((e-t)/(n-t)),__=e=>new U(...e),v_=e=>[e.x,e.y,e.z];function y_(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}var b_=new yl({side:2,roughness:.92,vertexColors:!0,flatShading:!0}),x_=new xa({side:2,vertexColors:!0}),S_=()=>{},C_=new Promise(e=>{S_=e}),w_=new hu().load(`data:image/webp;base64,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`,()=>S_(),void 0,()=>{b_.map=b_.bumpMap=null,S_()});w_.wrapS=w_.wrapT=a,w_.anisotropy=4,b_.map=w_,b_.bumpMap=w_,b_.bumpScale=.6;function T_(e,t=0,n=0,r=0){let i=new xs;return i.position.set(t,n,r),e.add(i),i}var Y=class{p=[];uv=[];c=[];tri(e,t,n,r,i=1){let a=new G(r).multiplyScalar(i);for(let[r,i,o]of[e,t,n])this.p.push(r,i,o),this.uv.push(r*.55+o*.16,i*.6+o*.43),this.c.push(a.r,a.g,a.b);return this}quad(e,t,n,r,i,a=1){return this.tri(e,t,n,i,a).tri(e,n,r,i,a*.96)}rod(e,t,n,r,i,a=5,o=0){let s=__(t).sub(__(e)).normalize(),c=s.clone().cross(Math.abs(s.z)>.94?new U(1,0,0):new U(0,0,1)).normalize(),l=s.clone().cross(c),u=(e,t,n)=>v_(__(e).addScaledVector(c,t*Math.cos(n)).addScaledVector(l,t*Math.sin(n)));for(let s=0;s<a;s++){let c=p_*s/a,l=p_*(s+1)/a,d=u(e,n,c),f=u(e,n,l),p=u(t,r,l+o),m=u(t,r,c+o);this.quad(d,f,p,m,i,s%2?.86:1),n&&this.tri(e,f,d,i),r&&this.tri(t,m,p,i)}return this}box(e,t,n,r,i,a,o){let[s,c,l,u,d]=[e-r/2,e+r/2,n-a/2,n+a/2,t+i];return this.quad([s,t,u],[c,t,u],[c,d,u],[s,d,u],o).quad([c,t,u],[c,t,l],[c,d,l],[c,d,u],o,.86).quad([s,t,l],[s,t,u],[s,d,u],[s,d,l],o,.8).quad([c,t,l],[s,t,l],[s,d,l],[c,d,l],o,.75).quad([s,d,u],[c,d,u],[c,d,l],[s,d,l],o,1.12)}mesh(e,t=b_){let n=new mo;n.setAttribute(`position`,new ao(this.p,3)),n.setAttribute(`color`,new ao(this.c,3)),n.setAttribute(`uv`,new ao(this.uv,2)),n.computeVertexNormals();let r=new Eo(n,t);return r.castShadow=r.receiveShadow=t===b_,e.add(r),r}};function E_(e,t,n,r,i=!1){let a=new Eo(new gl(n,1),i?new xa({color:r}):new yl({color:r,roughness:.4,flatShading:!0}));return a.position.set(...t),e.add(a),a}var e1=519,t1=475,n1=0,r1=72e-12,i1=1.465e-9/3,a1=class{constructor(e){this.allowRatings=!1,this.options=e,this.KWH_PER_BYTE_FOR_NETWORK=i1}perByte(e,t){return e<1?0:t?e*r1*n1+e*i1*t1:e*5603333333333333e-25*e1}},o1={GIGABYTE:1e9},s1={data:{AFG:123.71,AFRICA:545.09,ALB:24.42,DZA:633.65,ASM:647.06,AGO:167.22,ATG:611.11,ARG:344.83,ARM:243.52,ABW:550,ASEAN:573.65,ASIA:572.12,AUS:553.76,AUT:102.62,AZE:632.89,BHS:653.66,BHR:902.41,BGD:694.63,BRB:600,BLR:323.63,BEL:117.58,BLZ:155.56,BEN:590,BTN:24.19,BOL:468.02,BIH:638.05,BWA:849.42,BRA:106.06,BRN:892.67,BGR:264.21,BFA:554.91,BDI:230.77,CPV:480,KHM:497.46,CMR:285.71,CAN:184.99,CYM:642.86,CAF:0,TCD:615.39,CHL:265.52,CHN:557.5,COL:285.8,COM:642.86,COG:713.73,COD:27.04,COK:250,CRI:63.01,CIV:393.53,HRV:174.48,CUB:638.98,CYP:512.24,CZE:413.86,DNK:143.3,DJI:450,DMA:600,DOM:565.97,ECU:209.7,EGY:574.5,SLV:99.29,GNQ:605.1,ERI:590.91,EST:341.02,SWZ:142.86,ETH:23.55,EU:213.02,EUROPE:285,FLK:1e3,FRO:354.17,FJI:278.26,FIN:72.25,FRA:44.18,GUF:204.08,PYF:436.62,G20:468.38,G7:343.3,GAB:429.47,GMB:666.67,GEO:143.06,DEU:342.06,GHA:452.86,GRC:319.76,GRL:111.11,GRD:666.67,GLP:493.9,GUM:611.11,GTM:272.66,GIN:182.72,GNB:625,GUY:634.33,HTI:534.65,HND:289.5,HKG:681.99,HUN:182.82,ISL:28.33,IND:708.96,IDN:682.43,IRN:648.68,IRQ:689.4,IRL:279.79,ISR:567.26,ITA:287.75,JAM:561.25,JPN:483.73,JOR:539.21,KAZ:801.79,KEN:84.83,KIR:500,XKX:958.72,KWT:637.24,KGZ:152.65,LAO:232.12,"LATIN AMERICA AND CARIBBEAN":254.21,LVA:136.22,LBN:369.47,LSO:20.83,LBR:435.9,LBY:830.53,LTU:139.34,LUX:134.62,MAC:448.98,MDG:477.27,MWI:54.65,MYS:604.43,MDV:611.77,MLI:394.5,MLT:484.16,MTQ:516.78,MRT:481.71,MUS:633.03,MEX:483.14,"MIDDLE EAST":637.24,MDA:629.56,MNG:784.01,MNE:413.51,MSR:1e3,MAR:577.65,MOZ:127.81,MMR:569.69,NAM:47.62,NRU:750,NPL:23.36,NLD:252.7,NCL:585.76,NZL:120.11,NIC:288.33,NER:687.5,NGA:507.85,"NORTH AMERICA":358.36,PRK:344.26,MKD:568.97,NOR:30.75,OCEANIA:495.47,OECD:337.99,OMN:545.33,PAK:398.61,PSE:460.78,PAN:258.74,PNG:513.74,PRY:24.86,PER:263.27,POL:614.98,PRT:111.8,PRI:664.53,QAT:602.83,REU:525.22,ROU:245.55,RUS:446.17,RWA:301.89,KNA:636.36,LCA:650,SPM:600,VCT:600,WSM:400,STP:555.56,SAU:691.95,SEN:535.4,SRB:670.8,SYC:571.43,SLE:47.62,SGP:498.74,SVK:96.49,SVN:227.11,SLB:636.36,SOM:523.81,ZAF:713.9,KOR:415.65,SSD:610.17,ESP:146.15,LKA:509.78,SDN:214.33,SUR:383.18,SWE:35.89,CHE:36.72,SYR:682.27,TWN:635.15,TJK:98.7,TZA:371.59,THA:555.43,PHL:613.38,TGO:478.26,TON:571.43,TTO:682.11,TUN:560.25,TUR:469.7,TKM:1306.3,TCA:653.85,UGA:57.39,UKR:250.47,ARE:467.51,GBR:215.79,USA:383.55,URY:96.7,UZB:1121.18,VUT:500,VEN:180.25,VNM:486.13,VGB:647.06,VIR:641.79,WORLD:472.94,YEM:586.32,ZMB:111,ZWE:298.44},type:`average`},c1=.81,l1=.52,u1=.14,d1=.15,f1=.19,p1=s1.data.WORLD,m1=.75,h1=.25,g1=.02,_1={OPERATIONAL_KWH_PER_GB_DATACENTER:.055,OPERATIONAL_KWH_PER_GB_NETWORK:.059,OPERATIONAL_KWH_PER_GB_DEVICE:.08,EMBODIED_KWH_PER_GB_DATACENTER:.012,EMBODIED_KWH_PER_GB_NETWORK:.013,EMBODIED_KWH_PER_GB_DEVICE:.081,GLOBAL_GRID_INTENSITY:494},v1={FIFTH_PERCENTILE:.095,TENTH_PERCENTILE:.186,TWENTIETH_PERCENTILE:.341,THIRTIETH_PERCENTILE:.493,FORTIETH_PERCENTILE:.656,FIFTIETH_PERCENTILE:.846},y1={FIFTH_PERCENTILE:.04,TENTH_PERCENTILE:.079,TWENTIETH_PERCENTILE:.145,THIRTIETH_PERCENTILE:.209,FORTIETH_PERCENTILE:.278,FIFTIETH_PERCENTILE:.359},b1=_1.GLOBAL_GRID_INTENSITY,x1=e=>parseFloat(e.toFixed(2)),S1=(e,t)=>e<=t;function C1(e={},t=3,n=!1){let r=t===4?b1:p1;if(typeof e!=`object`)throw Error(`Options must be an object`);let i={};function a(e,t){t||t===0?typeof t==`object`?(s1.data[t.country?.toUpperCase()]||(console.warn(`"${t.country}" is not a valid country. Please use a valid 3 digit ISO 3166 country code. 
See https://developers.thegreenwebfoundation.org/co2js/data/ for more information. 
Falling back to global average grid intensity.`),i.gridIntensity[e]={value:r}),i.gridIntensity[e]={country:t.country,value:parseFloat(s1.data[t.country?.toUpperCase()])}):typeof t==`number`?i.gridIntensity[e]={value:t}:(i.gridIntensity[e]={value:r},console.warn(`The ${e} grid intensity must be a number or an object. You passed in a ${typeof t}. 
Falling back to global average grid intensity.`)):i.gridIntensity[e]={value:r}}if(e?.gridIntensity){i.gridIntensity={};let{device:t,dataCenter:n,network:r}=e.gridIntensity;a(`device`,t),a(`dataCenter`,n),a(`network`,r)}else i.gridIntensity={device:{value:r},dataCenter:{value:r},network:{value:r}};return e?.greenHostingFactor||e.greenHostingFactor===0&&t===4?typeof e.greenHostingFactor==`number`?e.greenHostingFactor>=0&&e.greenHostingFactor<=1?i.greenHostingFactor=e.greenHostingFactor:(i.greenHostingFactor=0,console.warn(`The returnVisitPercentage option must be a number between 0 and 1. You passed in ${e.returnVisitPercentage}. 
Falling back to default value.`)):(i.greenHostingFactor=0,console.warn(`The returnVisitPercentage option must be a number. You passed in a ${typeof e.returnVisitPercentage}. 
Falling back to default value.`)):t===4&&(i.greenHostingFactor=0),n&&(i.greenHostingFactor=1),i}function w1(e={},t=3,n=!1){if(typeof e!=`object`)throw Error(`Options must be an object`);let r=C1(e,t,n);return(e?.dataReloadRatio||e.dataReloadRatio===0)&&typeof e.dataReloadRatio==`number`?e.dataReloadRatio>=0&&e.dataReloadRatio<=1?r.dataReloadRatio=e.dataReloadRatio:(r.dataReloadRatio=t===3?g1:0,console.warn(`The dataReloadRatio option must be a number between 0 and 1. You passed in ${e.dataReloadRatio}. 
Falling back to default value.`)):(r.dataReloadRatio=t===3?g1:0,console.warn(`The dataReloadRatio option must be a number. You passed in a ${typeof e.dataReloadRatio}. 
Falling back to default value.`)),(e?.firstVisitPercentage||e.firstVisitPercentage===0)&&typeof e.firstVisitPercentage==`number`?e.firstVisitPercentage>=0&&e.firstVisitPercentage<=1?r.firstVisitPercentage=e.firstVisitPercentage:(r.firstVisitPercentage=t===3?m1:1,console.warn(`The firstVisitPercentage option must be a number between 0 and 1. You passed in ${e.firstVisitPercentage}. 
Falling back to default value.`)):(r.firstVisitPercentage=t===3?m1:1,console.warn(`The firstVisitPercentage option must be a number. You passed in a ${typeof e.firstVisitPercentage}. 
Falling back to default value.`)),(e?.returnVisitPercentage||e.returnVisitPercentage===0)&&typeof e.returnVisitPercentage==`number`?e.returnVisitPercentage>=0&&e.returnVisitPercentage<=1?r.returnVisitPercentage=e.returnVisitPercentage:(r.returnVisitPercentage=t===3?h1:0,console.warn(`The returnVisitPercentage option must be a number between 0 and 1. You passed in ${e.returnVisitPercentage}. 
Falling back to default value.`)):(r.returnVisitPercentage=t===3?h1:0,console.warn(`The returnVisitPercentage option must be a number. You passed in a ${typeof e.returnVisitPercentage}. 
Falling back to default value.`)),r}function T1(e,t){let{FIFTH_PERCENTILE:n,TENTH_PERCENTILE:r,TWENTIETH_PERCENTILE:i,THIRTIETH_PERCENTILE:a,FORTIETH_PERCENTILE:o,FIFTIETH_PERCENTILE:s}=v1;return t===4&&(n=y1.FIFTH_PERCENTILE,r=y1.TENTH_PERCENTILE,i=y1.TWENTIETH_PERCENTILE,a=y1.THIRTIETH_PERCENTILE,o=y1.FORTIETH_PERCENTILE,s=y1.FIFTIETH_PERCENTILE),S1(e,n)?`A+`:S1(e,r)?`A`:S1(e,i)?`B`:S1(e,a)?`C`:S1(e,o)?`D`:S1(e,s)?`E`:`F`}var E1=Object.defineProperty,e0=Object.defineProperties,t0=Object.getOwnPropertyDescriptors,n0=Object.getOwnPropertySymbols,r0=Object.prototype.hasOwnProperty,i0=Object.prototype.propertyIsEnumerable,a0=(e,t,n)=>t in e?E1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,o0=(e,t)=>{for(var n in t||={})r0.call(t,n)&&a0(e,n,t[n]);if(n0)for(var n of n0(t))i0.call(t,n)&&a0(e,n,t[n]);return e},s0=(e,t)=>e0(e,t0(t)),c0=class{constructor(e){this.allowRatings=!0,this.options=e,this.version=3}energyPerByteByComponent(e){let t=e/o1.GIGABYTE*c1;return{consumerDeviceEnergy:t*l1,networkEnergy:t*u1,productionEnergy:t*f1,dataCenterEnergy:t*d1}}co2byComponent(e,t=p1,n={}){let r=p1,i=p1,a=p1,o=p1;if(n?.gridIntensity){let{device:e,network:t,dataCenter:o}=n.gridIntensity;(e?.value||e?.value===0)&&(r=e.value),(t?.value||t?.value===0)&&(i=t.value),(o?.value||o?.value===0)&&(a=o.value)}t===!0&&(a=50);let s={};for(let[t,n]of Object.entries(e))t.startsWith(`dataCenterEnergy`)?s[t.replace(`Energy`,`CO2`)]=n*a:t.startsWith(`consumerDeviceEnergy`)?s[t.replace(`Energy`,`CO2`)]=n*r:t.startsWith(`networkEnergy`)?s[t.replace(`Energy`,`CO2`)]=n*i:s[t.replace(`Energy`,`CO2`)]=n*o;return s}perByte(e,t=!1,n=!1,r=!1,i={}){e<1&&(e=0);let a=this.energyPerByteByComponent(e,i);if(typeof t!=`boolean`)throw Error(`perByte expects a boolean for the carbon intensity value. Received: ${t}`);let o=this.co2byComponent(a,t,i),s=Object.values(o).reduce((e,t)=>e+t),c=null;return r&&(c=this.ratingScale(s)),n?r?s0(o0({},o),{total:s,rating:c}):s0(o0({},o),{total:s}):r?{total:s,rating:c}:s}perVisit(e,t=!1,n=!1,r=!1,i={}){let a=this.energyPerVisitByComponent(e,i);if(typeof t!=`boolean`)throw Error(`perVisit expects a boolean for the carbon intensity value. Received: ${t}`);let o=this.co2byComponent(a,t,i),s=Object.values(o).reduce((e,t)=>e+t),c=null;return r&&(c=this.ratingScale(s)),n?r?s0(o0({},o),{total:s,rating:c}):s0(o0({},o),{total:s}):r?{total:s,rating:c}:s}energyPerByte(e){let t=this.energyPerByteByComponent(e);return Object.values(t).reduce((e,t)=>e+t)}energyPerVisitByComponent(e,t={},n=m1,r=h1,i=g1){(t.dataReloadRatio||t.dataReloadRatio===0)&&(i=t.dataReloadRatio),(t.firstVisitPercentage||t.firstVisitPercentage===0)&&(n=t.firstVisitPercentage),(t.returnVisitPercentage||t.returnVisitPercentage===0)&&(r=t.returnVisitPercentage);let a=this.energyPerByteByComponent(e),o={};Object.values(a);for(let[e,t]of Object.entries(a))o[`${e} - first`]=t*n,o[`${e} - subsequent`]=t*r*i;return o}energyPerVisit(e){let t=0,n=0,r=Object.entries(this.energyPerVisitByComponent(e));for(let[e,n]of r)e.indexOf(`first`)>0&&(t+=n);for(let[e,t]of r)e.indexOf(`subsequent`)>0&&(n+=t);return t+n}emissionsPerVisitInGrams(e,t=p1){return x1(e*t)}annualEnergyInKwh(e,t=1e3){return e*t*12}annualEmissionsInGrams(e,t=1e3){return e*t*12}annualSegmentEnergy(e){return{consumerDeviceEnergy:x1(e*l1),networkEnergy:x1(e*u1),dataCenterEnergy:x1(e*d1),productionEnergy:x1(e*f1)}}ratingScale(e){return T1(e,this.version)}},l0=Object.defineProperty,u0=Object.defineProperties,d0=Object.getOwnPropertyDescriptors,f0=Object.getOwnPropertySymbols,p0=Object.prototype.hasOwnProperty,m0=Object.prototype.propertyIsEnumerable,h0=(e,t,n)=>t in e?l0(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,g0=(e,t)=>{for(var n in t||={})p0.call(t,n)&&h0(e,n,t[n]);if(f0)for(var n of f0(t))m0.call(t,n)&&h0(e,n,t[n]);return e},_0=(e,t)=>u0(e,d0(t)),{OPERATIONAL_KWH_PER_GB_DATACENTER:v0,OPERATIONAL_KWH_PER_GB_NETWORK:y0,OPERATIONAL_KWH_PER_GB_DEVICE:b0,EMBODIED_KWH_PER_GB_DATACENTER:x0,EMBODIED_KWH_PER_GB_NETWORK:S0,EMBODIED_KWH_PER_GB_DEVICE:C0,GLOBAL_GRID_INTENSITY:w0}=_1;function T0(e,t){let n=e.dataCenter+e.network+e.device,r=t.dataCenter+t.network+t.device,i=e.dataCenter+t.dataCenter,a=e.network+t.network,o=e.device+t.device;return{dataCenterOperationalCO2e:e.dataCenter,networkOperationalCO2e:e.network,consumerDeviceOperationalCO2e:e.device,dataCenterEmbodiedCO2e:t.dataCenter,networkEmbodiedCO2e:t.network,consumerDeviceEmbodiedCO2e:t.device,totalEmbodiedCO2e:r,totalOperationalCO2e:n,dataCenterCO2e:i,networkCO2e:a,consumerDeviceCO2e:o}}function E0(e,t){return e?1:t?.greenHostingFactor||t?.greenHostingFactor===0?t.greenHostingFactor:0}var ev=class{constructor(e){this.allowRatings=!0,this.options=e,this.version=4}operationalEnergyPerSegment(e){let t=e/o1.GIGABYTE;return{dataCenter:t*v0,network:t*y0,device:t*b0}}operationalEmissions(e,t={}){let{dataCenter:n,network:r,device:i}=this.operationalEnergyPerSegment(e),a=w0,o=w0,s=w0;if(t?.gridIntensity){let{device:e,network:n,dataCenter:r}=t.gridIntensity;(e?.value||e?.value===0)&&(s=e.value),(n?.value||n?.value===0)&&(o=n.value),(r?.value||r?.value===0)&&(a=r.value)}return{dataCenter:n*a,network:r*o,device:i*s}}embodiedEnergyPerSegment(e){let t=e/o1.GIGABYTE;return{dataCenter:t*x0,network:t*S0,device:t*C0}}embodiedEmissions(e){let{dataCenter:t,network:n,device:r}=this.embodiedEnergyPerSegment(e),i=w0,a=w0,o=w0;return{dataCenter:t*i,network:n*a,device:r*o}}perByte(e,t=!1,n=!1,r=!1,i={}){if(e<1)return 0;let a=this.operationalEmissions(e,i),o=this.embodiedEmissions(e),s=E0(t,i),c={dataCenter:a.dataCenter*(1-s)+o.dataCenter,network:a.network+o.network,device:a.device+o.device},l=c.dataCenter+c.network+c.device,u=null;if(r&&(u=this.ratingScale(l)),n){let e=g0({},T0(a,o));return r?_0(g0({},e),{total:l,rating:u}):_0(g0({},e),{total:l})}return r?{total:l,rating:u}:l}perVisit(e,t=!1,n=!1,r=!1,i={}){let a=1,o=0,s=0,c=E0(t,i),l=this.operationalEmissions(e,i),u=this.embodiedEmissions(e);if(e<1)return 0;(i.firstVisitPercentage||i.firstVisitPercentage===0)&&(a=i.firstVisitPercentage),(i.returnVisitPercentage||i.returnVisitPercentage===0)&&(o=i.returnVisitPercentage),(i.dataReloadRatio||i.dataReloadRatio===0)&&(s=i.dataReloadRatio);let d=l.dataCenter*(1-c)+u.dataCenter+l.network+u.network+l.device+u.device,f=d*s,p=d*a+f*o,m=null;if(r&&(m=this.ratingScale(p)),n){let e=_0(g0({},T0(l,u)),{firstVisitCO2e:d,returnVisitCO2e:f});return r?_0(g0({},e),{total:p,rating:m}):_0(g0({},e),{total:p})}return r?{total:p,rating:m}:p}ratingScale(e){return T1(e,this.version)}},tv=Object.defineProperty,nv=Object.getOwnPropertySymbols,rv=Object.prototype.hasOwnProperty,iv=Object.prototype.propertyIsEnumerable,av=(e,t,n)=>t in e?tv(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ov=(e,t)=>{for(var n in t||={})rv.call(t,n)&&av(e,n,t[n]);if(nv)for(var n of nv(t))iv.call(t,n)&&av(e,n,t[n]);return e},sv=(e,t)=>{var n={};for(var r in e)rv.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&nv)for(var r of nv(e))t.indexOf(r)<0&&iv.call(e,r)&&(n[r]=e[r]);return n},cv=class{constructor(e){if(this.model=new ev,e?.model===`1byte`)this.model=new a1;else if(e?.model===`swd`)this.model=new ev,e?.version===3?this.model=new c0:e?.version===4&&(this.model=new ev);else if(e?.model)throw Error(`"${e.model}" is not a valid model. Please use "1byte" for the OneByte model, and "swd" for the Sustainable Web Design model.
See https://developers.thegreenwebfoundation.org/co2js/models/ to learn more about the models available in CO2.js.`);else if(!e?.model&&e?.version)throw Error(`"Specified version ${e?.version} but an estimation model is missing. Please specify a model to use for the version you have set.`);if(e?.rating&&typeof e.rating!=`boolean`)throw Error(`The rating option must be a boolean. Please use true or false.
See https://developers.thegreenwebfoundation.org/co2js/options/ to learn more about the options available in CO2.js.`);let t=!!this.model.allowRatings;if(this._segment=e?.results===`segment`,this._rating=e?.rating===!0,!t&&this._rating)throw Error(`The rating system is not supported in the model you are using. Try using the Sustainable Web Design model instead.
See https://developers.thegreenwebfoundation.org/co2js/models/ to learn more about the models available in CO2.js.`)}perByte(e,t=!1){return this.model.perByte(e,t,this._segment,this._rating)}perVisit(e,t=!1){if(this.model?.perVisit)return this.model.perVisit(e,t,this._segment,this._rating);throw Error(`The perVisit() method is not supported in the model you are using. Try using perByte() instead.
See https://developers.thegreenwebfoundation.org/co2js/methods/ to learn more about the methods available in CO2.js.`)}perByteTrace(e,t=!1,n={}){let r=C1(n,this.model.version,t),i=r,{gridIntensity:a}=i,o=sv(i,[`gridIntensity`]),{dataReloadRatio:s,firstVisitPercentage:c,returnVisitPercentage:l}=o,u=sv(o,[`dataReloadRatio`,`firstVisitPercentage`,`returnVisitPercentage`]);return{co2:this.model.perByte(e,t,this._segment,this._rating,r),green:t,variables:ov({description:`Below are the variables used to calculate this CO2 estimate.`,bytes:e,gridIntensity:ov({description:`The grid intensity (grams per kilowatt-hour) used to calculate this CO2 estimate.`},r.gridIntensity)},u)}}perVisitTrace(e,t=!1,n={}){if(this.model?.perVisit){let r=w1(n,this.model.version,t),i=r,{gridIntensity:a}=i,o=sv(i,[`gridIntensity`]);return{co2:this.model.perVisit(e,t,this._segment,this._rating,r),green:t,variables:ov({description:`Below are the variables used to calculate this CO2 estimate.`,bytes:e,gridIntensity:ov({description:`The grid intensity (grams per kilowatt-hour) used to calculate this CO2 estimate.`},r.gridIntensity)},o)}}throw Error(`The perVisitTrace() method is not supported in the model you are using. Try using perByte() instead.
See https://developers.thegreenwebfoundation.org/co2js/methods/ to learn more about the methods available in CO2.js.`)}SustainableWebDesignV3(){return new c0}SustainableWebDesignV4(){return new ev}OneByte(){return new a1}},lv=Object.getOwnPropertyNames;((e,t)=>function(){try{return t||(0,e[lv(e)[0]])((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}})({"src/hosting-json.js"(e,t){function n(e,t){let n=[];for(let r of e)t.indexOf(r)>-1&&n.push(r);return n}function r(e,t){return t.indexOf(e)>-1?e:{url:e,green:!1}}function i(e,t){let n={};for(let i of e)n[i]=r(i,t);return n}t.exports={check:async function(e,t){return typeof e==`string`?function(e,t){return t.indexOf(e)>-1}(e,t):n(e,t)},greenDomainsFromResults:function(e){return Object.entries(e).filter(([e,t])=>t.green).map(([e,t])=>t.url)},find:function(e,t){return typeof e==`string`?r(e,t):i(e,t)}}}})();var uv=new cv({model:`swd`,version:4});function dv(e){if(e>=.01)return`${e.toFixed(e<1?2:1)} g CO₂e`;let t=e*1e3;return t<.01?`Under 0.01 mg CO₂e`:`${t.toFixed(t<1?2:1)} mg CO₂e`}function fv(){let e=0,t=0,n=0,r=!1,i;try{i=new PerformanceObserver(r=>{for(let i of r.getEntries())i.transferSize>0?e+=i.transferSize:i.transferSize===0&&i.decodedBodySize>0?t++:n++}),(r=PerformanceObserver.supportedEntryTypes.includes(`resource`))&&(i.observe({type:`navigation`,buffered:!0}),i.observe({type:`resource`,buffered:!0}))}catch{r=!1}return{read(){let i=r&&(e||!n)?uv.perByte(e):null;return{grams:i,figure:i===null?`Unavailable`:dv(i),source:r?`${(e/1e6).toFixed(2)} MB reported · ${t} cached resources · ${n} sizes unknown.`:`Transfer timing is unavailable in this browser.`}},dispose(){i?.disconnect()}}}var pv=s1.data.WORLD,mv=e=>`${(e/1e3).toFixed(e<1e4?2:1)} s`;function hv(e){if(!e)return{grams:null,figure:`Unavailable`,source:`Rendering is off in this browser.`};let t=(e.cpuMs*10+(e.gpuMs??0)*20)/1e3/36e5*pv,n=e.gpuMs===null?`GPU time not exposed by this browser`:`${mv(e.gpuMs)} GPU`;return{grams:t,figure:dv(t),source:`${mv(e.cpuMs)} CPU · ${n}.`}}var gv=[{key:`observatory`,id:`wattch`,name:`The observatory`},{key:`books`,id:`whisperbook`,name:`The town of books`},{key:`garden`,id:`bplog`,name:`The reading garden`},{key:`gates`,id:`leastward`,name:`The three gates`},{key:`quarter`,id:`areobot`,name:`The red quarter`},{key:`valley`,id:`wings`,name:`The pop-up valley`},{key:`greenhouse`,id:`contact`,name:`The greenhouse`}];gv.map(e=>e.key);var _v={X0:-66,X1:66,Z0:-146,Z1:86},{X0:vv,X1:yv,Z0:bv,Z1:xv}=_v,Sv=new hl([[0,80],[0,66],[3,52],[14,37],[30,26],[38,9],[30,-9],[10,-15],[-14,-14],[-34,-24],[-42,-43],[-30,-60],[-8,-63],[16,-62],[36,-73],[41,-92],[27,-108],[5,-110],[-16,-108],[-32,-116],[-46,-132]].map(([e,t])=>new U(e,0,t)),!1,`centripetal`);Sv.arcLengthDivisions=1200;var Cv=Sv.getLength(),wv=900,Tv=Array.from({length:901},(e,t)=>Sv.getPointAt(t/wv)),Ev=e=>Sv.getPointAt(m_(e/Cv)),ey=e=>Sv.getTangentAt(m_(e/Cv)),ty=yv-vv+1,ny=xv-bv+1,ry=new Float32Array(ty*ny);for(let e=0;e<ny;e++)for(let t=0;t<ty;t++){let n=1e9;for(let r=0;r<=wv;r+=2){let i=Tv[r],a=(i.x-vv-t)**2+(i.z-bv-e)**2;a<n&&(n=a)}ry[e*ty+t]=Math.sqrt(n)}function iy(e,t){let n=Math.min(ty-1.001,Math.max(0,e-vv)),r=Math.min(ny-1.001,Math.max(0,t-bv)),i=Math.floor(n),a=Math.floor(r),o=a*ty+i;return h_(h_(ry[o],ry[o+1],n-i),h_(ry[o+ty],ry[o+ty+1],n-i),r-a)}var X=[[14,37,1,0xdfd6a0],[38,9,1,0xd9cfa6],[10,-15,1,0xc3dcc4],[-34,-24,-1,0xe3cfa2],[-8,-63,-1,0xdf9c7c],[41,-92,-1,0xe6c6c0],[-16,-108,1,0xb5d3a2]].map(([e,t,n,r],i)=>{let{id:a,name:o}=gv[i],s=0;Tv.forEach((n,r)=>{Math.hypot(n.x-e,n.z-t)<Math.hypot(Tv[s].x-e,Tv[s].z-t)&&(s=r)});let c=s/wv*Cv,l=Tv[s],u=ey(c),d={x:-u.z*n,z:u.x*n},f=(e,t)=>new U(l.x+d.x*(10+e)-u.x*t,0,l.z+d.z*(10+e)-u.z*t);return{id:a,name:o,side:n,tint:r,s:c,centre:f(0,0),yaw:Math.atan2(-u.x,-u.z),spot:f}}),ay=(e,t)=>.5+.25*Math.sin(e*.19+t*.11)+.25*Math.sin(t*.17-e*.13+2);function oy(e,t){let n=iy(e,t),r=1;for(let n of X)r=Math.min(r,J(Math.hypot(e-n.centre.x,t-n.centre.z),9,18));let i=J(Math.max(Math.abs(e)-44,bv+16-t),0,20),a=J(n,9,24)*(1+4.4*ay(e,t))*r+i*6*ay(t,e)*r;return-1+1.2*J(n,2.7,4.6)+a+.1*ay(e*5,t*5)*J(n,4,6)}var sy=yv-vv,cy=xv-bv,ly=2,uy=sy*ly,dy=cy*ly,fy=new Float32Array(uy*dy),py=new Uint8Array(uy*dy),my=new Es(py,uy,dy,k);my.minFilter=my.magFilter=l,my.needsUpdate=!0;function hy(e,t,n,r,i=1){let a=Math.max(0,Math.floor((e-n-vv)*ly)),o=Math.min(uy-1,Math.ceil((e+n-vv)*ly)),s=Math.max(0,Math.floor((t-n-bv)*ly)),c=Math.min(dy-1,Math.ceil((t+n-bv)*ly)),l=!1;for(let u=s;u<=c;u++)for(let s=a;s<=o;s++){let a=i*(1-g_((Math.hypot(vv+(s+.5)/ly-e,bv+(u+.5)/ly-t)/n-.25)/.75)),o=u*uy+s;a<=fy[o]||(fy[o]=Math.min(a,fy[o]+r),py[o]=fy[o]*255,l=!0)}l&&(my.needsUpdate=!0)}function gy(e){for(let t=0;t<fy.length;t++)fy[t]>0&&(fy[t]=Math.max(0,fy[t]-e),py[t]=fy[t]*255);my.needsUpdate=!0}var _y=(e,t)=>fy[Math.round(m_((t-bv)/cy)*(dy-1))*uy+Math.round(m_((e-vv)/sy)*(uy-1))],vy=[15,...X.map(e=>e.s)],yy=.3,by=.25,xy=e=>{let t=Math.min(1,e/yy);return yy*(t**3-t**4/2)+Math.max(0,e-yy)};function Sy(e,t){let n=e=>by*e+.75*((t?xy(Math.min(e,.5)):Math.min(e,.5))+(e>.5?xy(.5)-xy(1-e):0));return n(e)/n(1)}function Cy(e){let t=m_(e)*(vy.length-1),n=Math.min(vy.length-2,Math.floor(t)),r=t-n;return h_(vy[n],vy[n+1],Sy(r,n>0))}function wy(e){let t=0,n=1;for(let r=0;r<24;r++){let r=(t+n)/2;Cy(r)<e?t=r:n=r}return(t+n)/2}var Ty=e=>(e+1)/(vy.length-1),Ey={whistle:69,harp:60,bow:48,glass:69,skin:38,brush:69},e2=24e3,t2=Math.PI*2,{sin:n2,exp:r2}=Math;function i2(e,t){let n=440*2**((Ey[t]-69)/12),r=t===`brush`||t===`skin`?.6:5,i=e.createBuffer(1,r*e2,e2),a=i.getChannelData(0),o=113,s=0,c=0;for(let e=0;e<a.length;e++){o=o*16807%0x7fffffff;let r=o/0x40000000-1;s+=(r-s)*.26;let i=e/e2,l=t2*n*i;switch(t){case`whistle`:{let t=n2(t2*(4.7*i+.08*n2(7*i))),r=1-.045*r2(-i*54)+.0038*t*(1-r2(-i*4));c+=t2*n*r/e2;let o=(.064*r2(-i*17)+.017)*s;a[e]=(.83+.032*t+o)*(n2(c)+.094*n2(2*c)+.035*n2(3*c))+o;break}case`harp`:a[e]=.61*r2(-1.38*i)*n2(l)+.26*r2(-2.44*i)*n2(l*2.001)+.14*r2(-3.1*i)*n2(l*3.009)+.09*r2(-6.3*i)*n2(l*4.015)+r2(-55*i)*(.096*n2(l*6.03)+.12*s);break;case`bow`:c+=t2*n*(1+.0033*n2(29*i)+.0012*n2(5.2*i))/e2,a[e]=(.56*n2(c)+.22*n2(2*c+.1)+.16*n2(3*c)+.075*n2(4*c+.41)+.05*n2(5*c)+.035*n2(7*c))*(.87+.09*n2(7*i))+.09*n2(1.004*l)+.012*s;break;case`glass`:a[e]=r2(-1.05*i)*(.54*n2(l)+.19*n2(1.003*l))+.19*r2(-3.1*i)*n2(2.71*l)+.11*r2(-7*i)*n2(4.09*l);break;case`skin`:a[e]=.81*r2(-14*i)*n2(l+3.2*(1-r2(-62*i)))+.34*s*r2(-63*i);break;case`brush`:a[e]=(r-s)*r2(-32*i)}}return i}function a2(e){let t=e.createBuffer(2,Math.floor(e.sampleRate*1.85),e.sampleRate);for(let n=0;n<2;n++){let r=t.getChannelData(n);for(let t=0;t<r.length;t++){let n=t/e.sampleRate;n>.026&&(r[t]=(Math.random()*2-1)*r2(-3.5*n))}}let n=e.createConvolver();return n.buffer=t,n}var o2=class{ctx;bank=new Map;hall;master;constructor(e){this.ctx=e,this.master=e.createGain(),this.master.gain.value=.82,this.master.connect(e.destination),this.hall=a2(e);let t=e.createGain();t.gain.value=.38,this.hall.connect(t).connect(this.master)}part(){let e=this.ctx.createGain();return e.connect(this.master),e.connect(this.hall),e}play(e,t,n){let{voice:r,pitch:i,level:a,pan:o}=t,s=this.bank.get(r);s||(s=i2(this.ctx,r),this.bank.set(r,s));let c=this.ctx.createBufferSource();c.buffer=s,c.playbackRate.value=2**((i-Ey[r])/12);let l=this.ctx.createGain(),u=this.ctx.createStereoPanner();u.pan.value=o;let d=r===`bow`?.37:r===`whistle`?.048:.006,f=r===`bow`?.52:r===`whistle`?.078:.23,p=n+Math.min(t.duration+f,s.duration/c.playbackRate.value),m=l.gain;m.setValueAtTime(0,n),m.linearRampToValueAtTime(a,n+d),m.setValueAtTime(a,p-f),m.linearRampToValueAtTime(0,p),c.connect(l).connect(u).connect(e),c.start(n),c.stop(p)}},s2=.365,c2=6*s2,l2=[69,74,71],u2={G:[43,50,59,62,67,69,74],Bm:[47,54,59,62,66,71,74],C:[36,48,55,59,64,67,74],D:[38,50,57,62,66,69,76],Em:[40,47,55,59,64,67,71],Am:[45,52,57,60,64,67,72],F:[41,48,57,60,65,69,72],Gd:[38,50,55,59,62,67,71]},d2=`A4 - D5 B4 - .`,f2=`. . . . . .`,p2={courtyard:{harmony:[`Em`,`C`,`Gd`,`D`,`Em`,`Bm`,`C`,`D`],pluck:[1,0,0,3,5,0],melody:[d2,f2,`. D5 - E5 D5 .`,`A4 - - . . .`,`. . B4 D5 - .`,`F#4 - . . A4 .`,`E4 - - . . .`,f2],lead:`whistle`,pan:-.16},quay:{harmony:[`G`,`D`,`Em`,`C`,`Am`,`G`,`C`,`D`],pluck:[2,0,4,5,0,3],melody:[`B4 - A4 D5 - .`,`. E5 D5 A4 - .`,`B4 - - . . .`,f2,`A4 C5 E5 - D5 .`,`B4 - A4 . D4 .`,`E4 - . D4 E4 .`,`F#4 - - . . .`],pulse:[0,3,5],lead:`whistle`,pan:.12},roofs:{harmony:[`C`,`G`,`D`,`Em`,`C`,`Am`,`Gd`,`D`],pluck:[3,4,6,2,4,5],melody:[`. E5 D5 G5 - .`,`. D5 B4 A4 - .`,`F#4 A4 D5 - E5 .`,`B4 - . . . .`,`. . G4 E5 - D5`,`C5 A4 - E4 - .`,`D4 - G4 B4 A4 .`,`A4 - - . . .`],pulse:[0,2,3,4,5],lead:`whistle`,pan:.24},cistern:{harmony:[`Am`,`Em`,`F`,`C`,`Am`,`Bm`,`Em`,`Em`],pluck:[1,0,0,0,3,0],melody:[`. . A4 E5 - .`,`B4 - - . . .`,`. A4 . . C5 .`,`E5 - . . . .`,`. . . E5 D5 .`,`B4 - A4 . F#4 .`,`E4 - - . . .`,f2],strings:!0,lead:`glass`,pan:-.32},bells:{harmony:[`Bm`,`G`,`C`,`D`,`Em`,`Bm`,`Am`,`Gd`],pluck:[2,0,5,4,0,0],melody:[`F#4 - - . B4 .`,`. . A4 D5 - .`,`E5 - . . . .`,f2,d2,`. . . . F#4 .`,`E4 - A4 . C5 .`,`B4 - - . . .`],strings:!0,lead:`glass`,pan:.32},garden:{harmony:[`C`,`D`,`G`,`Em`,`C`,`G`,`Am`,`D`],pluck:[2,3,5,4,6,5],melody:[`E5 - D5 B4 - .`,`A4 . F#4 A4 D5 .`,`B4 - - . A4 .`,`E4 - . . . .`,`E4 G4 A4 E5 - D5`,`B4 A4 . D5 - .`,`C5 - B4 A4 - E4`,`D4 - - . . .`],lead:`whistle`,strings:!0,pan:-.2},sky:{harmony:[`G`,`C`,`Em`,`Bm`,`Am`,`C`,`Gd`,`D`],pluck:[3,0,5,6,4,0],melody:[`D5 - G5 B5 - .`,`. G5 . E5 - .`,`. . . D5 B4 .`,`F#4 - . . . .`,`E5 - C5 A4 - .`,`. . B4 D5 - E5`,`G5 - - . . .`,f2],lead:`harp`,pan:.12,strings:!0},tower:{harmony:[`Em`,`Gd`,`C`,`D`],pluck:[1,0,0,0,0,0],melody:[`B4 - . . . .`,`. . . A4 - .`,`E4 - . . . .`,f2],lead:`glass`,strings:!0,pan:.1},home:{harmony:[`G`,`C`,`G`,`D`,`Em`,`C`,`Gd`,`G`],pluck:[2,3,5,4,6,3],melody:[`G4 - - - . .`,`. E4 G4 B4 D5 .`,`G5 - D5 B4 - .`,`A4 - - . . .`,d2,`G4 - . E4 G4 A4`,`B4 - A4 D5 - B4`,`G4 - - - . .`],strings:!0,lead:`whistle`,pan:.2}};function m2(e){return 12*(Number(e.at(-1))+1)+`C D EF G A B`.indexOf(e[0])+Number(e[1]===`#`)}function h2(){return l2.map((e,t)=>({voice:`whistle`,pitch:e,at:[0,2,3][t]*s2,duration:[1.65,.84,1.85][t]*s2,level:.13,pan:-.16}))}function g2(e,t){let n=p2[e],r=t%n.harmony.length,i=u2[n.harmony[r]],a=Math.floor(t/n.harmony.length)%3,o=[];function s(e,t,n,r,i,a=0){o.push({voice:e,pitch:t,at:n*s2,duration:r*s2,level:i,pan:a})}if(e===`courtyard`&&t===0)return h2();let c=e===`home`&&t===0,l=e===`tower`||e===`courtyard`;(n.strings||a===1)&&s(`bow`,i[0],0,6.7,l?.044:.073,-.13),!l&&(n.strings||a===2)&&s(`bow`,i[2],.22,6.3,.038,.34),(!n.strings||c)&&s(`harp`,i[0],0,5.7,.115,-.1);for(let[e,t]of n.pluck.entries()){if(!t||a===2&&e%2==1)continue;let n=e%3==0?.081:.049;s(`harp`,i[t],e+(e%2?.04:0),3.8,n,e%2?.29:-.26)}for(let e of n.pulse??[])e%3==0?s(`skin`,e?42:38,e,.82,e?.047:.085):s(`brush`,69,e,.35,.034,.27);let u=n.melody[r].split(` `);if(a===2&&r%4>=2)return o;for(let t=0;t<u.length;t++){if(u[t]===`.`||u[t]===`-`)continue;let r=1;for(;u[t+r]===`-`;)r++;let i=c?67:m2(u[t]);s(a===1?`glass`:n.lead,i,t,r-.12,c?.145:.103,n.pan),(a===1||e===`home`)&&r>1&&s(`harp`,i+12,t+.08,r+1,.042,-n.pan)}return o}var _2=[`garden`,`cistern`,`bells`,`tower`,`sky`,`roofs`,`home`];function v2(e){let t=new o2(e),n=e.createGain(),r=e.createDynamicsCompressor(),i=t.part(),a=e.createGain();t.master.disconnect(),t.master.connect(r),a.connect(r),r.connect(n),n.connect(e.destination),r.threshold.value=-14,r.ratio.value=6,a.gain.value=.9;let o=e.createBuffer(1,e.sampleRate*4,e.sampleRate),s=o.getChannelData(0);for(let e=0,t=0;e<s.length;e++)t+=(Math.random()*2-1-t)*.12,s[e]=t*2.2;let c=(t,n,r)=>{let i=e.createBufferSource(),s=e.createBiquadFilter(),c=e.createGain();return i.buffer=o,i.loop=!0,s.type=t,s.frequency.value=n,s.Q.value=r,c.gain.value=0,i.connect(s).connect(c).connect(a),i.start(),{f:s,g:c}},l=c(`bandpass`,480,.7),u=c(`highpass`,1500,.3),d=e.createOscillator(),f=e.createGain();d.frequency.value=.11,f.gain.value=130,d.connect(f).connect(l.f.frequency),d.start(),l.g.gain.value=.05;let p=(t,n,r,i,o,s)=>{let c=e.createOscillator(),l=e.createGain(),u=e.createStereoPanner();c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(n*r,t+i),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(o,t+i*.25),l.gain.linearRampToValueAtTime(0,t+i),u.pan.value=s,c.connect(l).connect(u).connect(a),c.start(t),c.stop(t+i+.02)},m=e.currentTime+.1,h=-1,g=`quay`,_={night:!1,rain:0,wind:8},v={};return{town(e){h=e},air(t){_=t;let n=e.currentTime;u.g.gain.setTargetAtTime(t.rain*.05,n,1.5),l.g.gain.setTargetAtTime(.045+t.wind*6e-4,n,2),i.gain.setTargetAtTime(t.night?.62:.85,n,3)},call(){for(let n of h2())t.play(i,{...n,level:.09},Math.max(e.currentTime+.05,m)+n.at)},ahead(n){for(m<e.currentTime&&(m=e.currentTime+.08);m<n;m+=c2){g=h<0?`quay`:_2[h];let e=v[g]??0;v[g]=e+1;for(let n of g2(g,e))t.play(i,n,m+n.at);let n=Math.random()*1.4-.7,r=m+Math.random()*c2;if(_.night)for(let e=0;e<9;e++)p(r+e*.055+Math.floor(e/3)*.12,4300,.98,.04,.006,n);else if(_.rain<.2&&Math.random()<.6)for(let e=0,t=2+Math.floor(Math.random()*3);e<t;e++)p(r+e*.13,2500+Math.random()*900,1.35-e%2*.6,.09,.013,n)}},fade(t,r){n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(t,e.currentTime,r/3)},out:n,get part(){return g}}}var y2={clear:{kind:`clear`,cloud:.04,precip:0,wind:8,label:`Clear`},partly:{kind:`partly`,cloud:.4,precip:0,wind:12,label:`A few clouds`},cloudy:{kind:`cloudy`,cloud:.9,precip:0,wind:14,label:`Overcast`},fog:{kind:`fog`,cloud:.6,precip:0,wind:4,label:`Fog`},drizzle:{kind:`drizzle`,cloud:.85,precip:.3,wind:10,label:`Drizzle`},rain:{kind:`rain`,cloud:.95,precip:.7,wind:18,label:`Rain`},snow:{kind:`snow`,cloud:.9,precip:.6,wind:8,label:`Snow`},storm:{kind:`storm`,cloud:1,precip:1,wind:30,label:`Thunderstorm`}};function b2(e,t,n){let r=Math.min(Math.max(t/100,0),1),i=(e,t,i)=>({kind:e,cloud:e===`clear`||e===`partly`?r:Math.max(r,.75),precip:t,wind:n,label:i});return e===0?i(`clear`,0,`Clear`):e===1?i(`partly`,0,`Mostly clear`):e===2?i(`partly`,0,`Partly cloudy`):e===3?i(`cloudy`,0,`Overcast`):e===45||e===48?i(`fog`,0,`Fog`):e>=51&&e<=57?i(`drizzle`,.3,`Drizzle`):e===61||e===80?i(`rain`,.4,`Light rain`):e===63||e===81?i(`rain`,.65,`Rain`):e===65||e===82?i(`rain`,.95,`Heavy rain`):e===66||e===67?i(`rain`,.6,`Freezing rain`):e===71||e===85?i(`snow`,.35,`Light snow`):e===73?i(`snow`,.6,`Snow`):e===75||e===86?i(`snow`,.9,`Heavy snow`):e===77?i(`snow`,.3,`Snow grains`):e>=95?i(`storm`,1,`Thunderstorm`):i(`partly`,0,`Partly cloudy`)}async function x2(e){let t=new AbortController,n=setTimeout(()=>t.abort(),8e3);try{let n=await fetch(e,{signal:t.signal});if(!n.ok)throw Error(`${n.status} from ${e}`);return await n.json()}finally{clearTimeout(n)}}async function S2(){let e=Intl.DateTimeFormat().resolvedOptions().timeZone??``,t=e.split(`/`).pop()?.replace(/_/g,` `);if(!t||!e.includes(`/`)||e.startsWith(`Etc/`))return null;let n=(await x2(`https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name=${encodeURIComponent(t)}`)).results?.[0];return n?{name:n.name,latitude:n.latitude,longitude:n.longitude}:null}function C2(){return new Promise((e,t)=>{if(!(`geolocation`in navigator))return t(Error(`Location isn’t available in this browser.`));navigator.geolocation.getCurrentPosition(t=>e({name:`your location`,latitude:Math.round(t.coords.latitude*100)/100,longitude:Math.round(t.coords.longitude*100)/100}),e=>t(e),{maximumAge:18e5,timeout:1e4})})}async function w2(e){let t=(await x2(`https://api.open-meteo.com/v1/forecast?latitude=${e.latitude}&longitude=${e.longitude}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m&timezone=auto`)).current;return{...b2(t.weather_code,t.cloud_cover,t.wind_speed_10m),temperature:t.temperature_2m}}var T2=[`spring`,`summer`,`autumn`,`winter`];function E2(e,t=48){if(Math.abs(t)<23.4)return`summer`;let n=(e.getMonth()+1)*100+e.getDate();return T2[((n<320||n>=1221?3:n<621?0:n<922?1:2)+(t<0?2:0))%4]}var e4=e=>document.querySelector(e),t4={spring:[`Spring`,`Printemps`],summer:[`Summer`,`Été`],autumn:[`Autumn`,`Automne`],winter:[`Winter`,`Hiver`]},n4=9e5;function r4(n,r){let i=e4(`#hour`),a=e4(`#sky-note`),o=[...document.querySelectorAll(`#yours .chip[data-set]`)],s={hour:`cycle`,weather:`live`,season:`now`},c={...s},l=null,u=null,d=null,f=t(`Looking outside…`,`Un œil dehors…`),p=()=>{let e=new Date;return e.getHours()+e.getMinutes()/60},m=e=>new Intl.DateTimeFormat(document.documentElement.lang,{hour:`numeric`,minute:`2-digit`}).format(new Date(2e3,0,1,Math.floor(e),Math.round(e%1*60))),h=()=>`${Math.round(d.temperature??0)}${t(`°C`,` °C`)}`,g=()=>u.name===`your location`?t(`your location`,`votre position`):u.name;function _(e){i.value=String(e),e4(`#hour-says`).textContent=m(e),i.setAttribute(`aria-valuetext`,m(e))}function v(){for(let e of o)e.ariaPressed=String(String(c[e.dataset.set])===e.value);let n=c.weather===`live`?d??y2.partly:y2[c.weather],r=e=>e[0].toUpperCase()+e.slice(1);e4(`#sky-says`).textContent=c.weather===`live`?d?t(`${r(e(n.label))}, ${h()} in ${g()}.`,`${r(e(n.label))}, ${h()}, ${g()}.`):f:t(`Trying out: ${e(n.label)}.`,`À l’essai : ${e(n.label)}.`);let i=c.season===`now`?E2(new Date,u?.latitude):c.season,s=i===`cycle`?``:t(...t4[i]);e4(`#season-says`).textContent=c.season===`cycle`?t(`One season after another.`,`Une saison après l’autre.`):c.season===`now`?u?t(`${s} in ${g()}.`,`${s}, ${g()}.`):`${s}.`:t(`Trying out: ${s.toLowerCase()}.`,`À l’essai : ${s.toLowerCase()}.`);let _=c.weather===`live`&&c.season===`now`&&typeof c.hour!=`number`;a.ariaPressed=String(_),a.querySelector(`b`).textContent=d?h():m(p()),a.querySelector(`span`).textContent=d?t(`${g()} now`,g()):t(`your time`,`chez vous`),a.title=_?l?t(`Back to the sky you had picked`,`Revenir au ciel que vous aviez choisi`):t(`The valley has the sky outside`,`La vallée a le ciel du dehors`):t(`Bring the sky outside to the valley`,`Donner à la vallée le ciel du dehors`)}function y(e){if(c={...c,...e},e.weather&&n.setWeather(c.weather===`live`?d??y2.partly:y2[c.weather]),e.season&&n.setSeason(c.season===`now`?E2(new Date,u?.latitude):c.season===`cycle`?null:c.season),e.hour!==void 0){let e=typeof c.hour==`number`?c.hour:p();n.setHour(e,c.hour===`cycle`),_(e)}v()}let b=0;async function x(e){let t=++b,n=await e();if(!n)throw Error(`No city in the time zone`);let r=await w2(n);t===b&&(u=n,d=r,y({weather:c.weather,season:c.season}))}for(let e of o)e.onclick=()=>{l=null,y({[e.dataset.set]:e.value})};i.oninput=()=>{l=null,y({hour:Number(i.value)})},a.onclick=()=>{if(a.ariaPressed!==`true`)l=c,y(s);else if(l){let e=l;l=null,y(e)}else setTimeout(()=>{e4(`#yours`).open=!0})},e4(`#locate`).onclick=async()=>{e4(`#sky-says`).textContent=t(`Finding your location…`,`Recherche de votre position…`);try{await x(C2),l=null,y({weather:`live`,season:`now`})}catch{v(),e4(`#sky-says`).textContent=t(`Your location wasn’t shared.`,`Votre position n’a pas été partagée.`)}},e4(`#wash`).onclick=r,y(c);let S=()=>{f=t(`Live weather isn’t available here, so this is a sample sky.`,`La météo en direct n’est pas disponible ici, ce ciel est donc un exemple.`),v()};return navigator.connection?.saveData?S():x(S2).catch(S),setInterval(()=>{u&&!document.hidden&&c.weather===`live`&&x(async()=>u).catch(()=>{})},n4),{hour(e){c.hour===`cycle`&&_(e)},awake(e,n){e4(`#awake`).textContent=t(`${e} of ${n} towns awake`,`${e} village${e>1?`s`:``} éveillé${e>1?`s`:``} sur ${n}`)}}}var i4=[`#6f8fc4`,`#9384bd`,`#d694ac`,`#d8ab55`,`#cd7c5c`,`#df8f55`,`#76aa70`],a4=400,o4=e=>20+8*Math.sin(e*.047+.6),s4=e=>14+e*372,c4=Array.from({length:75},(e,t)=>{let n=s4(t/74);return`${t?`L`:`M`}${n.toFixed(1)} ${o4(n).toFixed(1)}`}).join(``);function l4(e,n,r){e.innerHTML=`<div class="river"><svg viewBox="0 0 ${a4} 40" aria-hidden="true"><path class="bed" d="${c4}"/><path class="run" pathLength="1" d="${c4}"/></svg>${X.map((e,t)=>`<button type="button" title="${n[t]}" style="--paint:${i4[t]};left:${s4(Ty(t))/a4*100}%;top:${o4(s4(Ty(t)))/40*100}%"></button>`).join(``)}<svg class="over" viewBox="0 0 ${a4} 40" aria-hidden="true"><path class="boat" d="M-11 -3Q-7 5 0 5Q7 5 11 -3Q0 1 -11 -3Z"/></svg></div><p><span></span><button type="button" class="view" hidden>${t(`See what you painted`,`Voir ce que vous avez peint`)}</button></p><div class="steps"><button type="button" class="prev"><span aria-hidden="true">‹</span></button><button type="button" class="next"><b></b><span aria-hidden="true">›</span></button></div>`;let i=[...e.querySelectorAll(`.river button`)],a=e.querySelector(`.run`),o=e.querySelector(`.boat`),s=e.querySelector(`span`),c=e.querySelector(`.view`),l=e.querySelector(`.prev`),u=e.querySelector(`.next`),d=u.querySelector(`b`),f=new Set,p=0,m=0,h=()=>p*X.length,g=()=>Math.floor(h()+.05),_=()=>Math.ceil(h()-.05)-2,v=()=>{let r=g(),i=_(),a=r>=X.length,o=h()<.05;a?d.textContent=c.hidden?t(`Write to me`,`M’écrire`):t(`See your painting`,`Voir votre tableau`):o?d.textContent=`${t(`Start:`,`Départ\xA0:`)} ${n[r]}`:d.innerHTML=`<i>${t(`Next:`,`Suivant\xA0:`)} </i>${n[r]}`,e.classList.toggle(`end`,a),o&&document.activeElement===l&&u.focus({preventScroll:!0}),l.hidden=o,l.ariaLabel=i<0?t(`Back to the start`,`Retour au départ`):t(`Back to ${n[i]}`,`Retour : ${n[i]}`)};l.onclick=()=>r.go(Math.max(-1,_())),u.onclick=()=>{let e=g();e<X.length?r.go(e):c.hidden?r.write():r.finish()};let y=()=>{let n=f.size===X.length;c.hidden=!n,s.hidden=n,s.textContent=f.size?t(`${f.size} of ${X.length} towns awake`,`${f.size} ${f.size>1?`villages éveillés`:`village éveillé`} sur ${X.length}`):t(`Seven towns to wake`,`Sept villages à éveiller`),e.classList.toggle(`whole`,n),v()},b=()=>i.forEach((e,r)=>{e.classList.toggle(`awake`,f.has(r)),e.ariaLabel=`${n[r]}, ${f.has(r)?t(`awake`,`en éveil`):t(`asleep`,`en sommeil`)}`}),x=()=>{try{sessionStorage.setItem(`painting`,JSON.stringify({awake:[...f],at:p}))}catch{}};return i.forEach((e,t)=>{e.onclick=()=>r.go(t)}),c.onclick=()=>r.finish(),addEventListener(`pagehide`,x),b(),y(),{at(e){p=e,a.style.strokeDashoffset=String(1-p),o.style.transform=`translate(${s4(p)}px, ${o4(s4(p))-9}px)`,v()},wake(e){f.has(e)||(f.add(e),b(),x(),clearTimeout(m),s.textContent=t(`${n[e]} is awake`,`${n[e]} : en éveil`),m=window.setTimeout(y,f.size===X.length?7e3:3200))},awake:()=>f.size,clear(){f.clear(),clearTimeout(m),b(),y(),x()},recall(){try{let e=JSON.parse(sessionStorage.getItem(`painting`)??`null`);if(!e||!Array.isArray(e.awake)||typeof e.at!=`number`)return null;for(let t of e.awake)X[t]&&f.add(t);return b(),y(),{awake:[...f],at:Math.min(1,Math.max(0,e.at))}}catch{return null}}}}var u4=0xe8b878,d4=0xfff3df,f4=3351580,p4=0xc98f55,m4=0xf3cd92,h4=0xb87a42;function g4(e,t,n,r){let i=t[1]-n[1],a=n[0]-t[0],o=Math.hypot(i,a)||1,s=i/o*r,c=a/o*r;e.quad([t[0]+s,t[1]+c,t[2]],[t[0]-s,t[1]-c,t[2]],[n[0]-s,n[1]-c,n[2]],[n[0]+s,n[1]+c,n[2]],h4)}function _4(e){let t=T_(e),n=T_(t,0,.7,0),r=T_(n,-.345,.008,0),i=T_(r,-.08,-.06,-.045),a=[],o=[],s=T_(n,.41,.285,0);new Y().rod([-.44,-.06,0],[.318,.032,0],.255,.239,u4,5,.9).rod([.28,-.055,0],[.37,.34,0],.21,.259,m4,5,.34).tri([.67,.33,.13],[.196,.334,.14],[.38,-.218,.16],d4).tri([.67,.33,.13],[.38,-.218,.16],[.57,-.035,-.08],0xffebcc).tri([.38,-.218,.16],[.023,.081,.289],[.214,.38,.16],m4).tri([-.24,.218,.2],[.105,-.206,.148],[.297,.214,.182],0xdca468).tri([-.49,-.225,.17],[.105,-.206,.148],[-.24,.218,.2],m4).mesh(n),new Y().rod([-.14,-.11,0],[.092,-.005,0],.19,.259,p4,5).tri([-.248,-.211,.165],[.174,-.218,.231],[.06,.2,.202],u4).tri([-.248,-.211,.165],[-.197,.06,.154],[.06,.2,.202],m4).mesh(r),new Y().rod([.02,0,0],[-.43,.43,.01],.083,.295,u4,5,.84).rod([-.43,.43,.01],[-.84,.49,.038],.295,.212,m4,5,-.4).rod([-.84,.49,.038],[-1.28,.72,.07],.218,.001,d4,5,.73).tri([-.36,.185,.21],[-.839,.32,.19],[-.673,.666,.138],u4).tri([-.84,.307,.19],[-.62,.559,.259],[-1.28,.72,.07],d4).tri([-.62,.559,.259],[-.75,.698,.12],[-1.28,.72,.07],0xffebcf).mesh(i);let c=new Y;g4(c,[-.06,.03,.096],[-.46,.42,.313],.008),g4(c,[-.46,.42,.313],[-.83,.5,.268],.008),c.mesh(i);let l=new Y;for(let e of[-1,1]){let t=[.038,.017,e*.334];l.tri([-.36,.042,e*.15],[-.21,.375,e*.186],t,p4).tri([-.21,.375,e*.186],[.11,.339,e*.161],t,m4).tri([.11,.339,e*.161],[.62,.146,0],t,u4).tri([.62,.146,0],[.18,.285,0],[.11,.339,e*.161],m4).tri([-.36,.042,e*.15],[-.075,-.217,e*.197],t,u4).tri([.62,.145,0],[.211,-.151,e*.182],t,d4).tri(t,[.211,-.151,e*.182],[-.075,-.217,e*.197],0xffe6c6).tri([.62,.146,0],[.211,-.151,e*.182],[.211,-.151,-e*.182],0xffe4c4);let r=T_(s,-.174,.254,e*.158),i=e<0?.225:0;r.position.x+=i,new Y().tri([-.15,-.118,.015],[.176,-.04,.02],[-.132,.416,.02],u4).tri([-.149,-.107,.018],[-.02,.024,.113],[-.132,.416,.021],m4).tri([-.02,.024,.113],[.175,-.04,.02],[-.132,.416,.022],p4).tri([-.14,.207,.075],[-.005,.183,.095],[-.132,.432,.03],f4).tri([-.079,.201,.085],[.059,.018,.078],[.139,-.04,.044],0xf0c9b0).mesh(r),r.scale.set(1.35,1.75,1.3),a.push(r),E_(s,[.234,.169,.204*e],.033,2299925).scale.set(.74,1.22,.75),E_(s,[.233,.18,.228*e],.008,0xffffff,!0);for(let t of[-1,1]){let r=T_(n,.318*t,-.095,e*.14);new Y().rod([0,.058,0],[.057*t,-.27,.011],.12,.071,t===1?m4:p4).rod([.057*t,-.264,.011],[0,-.52,0],.073,.043,0x9a6a42).rod([0,-.516,0],[.112,-.542,0],.059,.035,f4).mesh(r),o.push(r)}}return l.quad([-.21,.375,.186],[.11,.339,.161],[.11,.339,-.161],[-.21,.375,-.186],u4).tri([.11,.339,.161],[.11,.339,-.161],[.61,.145,0],m4).mesh(s),E_(s,[.6,.151,0],.055,f4),{root:t,pose(e,c,l,u,d,f){let p=J(c,.16,.79),m=Math.sin(e*3.35);n.position.y=.16+.517*p-.146*f+.018*Math.sin(e*2.7)+u*.09*Math.abs(Math.sin(d)),n.rotation.z=.29*f+.11*(1-p),s.rotation.z=h_(-1.6,l,J(c,.38,.91))-.29*f+m*.024,s.rotation.y=-.14+.09*Math.sin(e*1.72),i.rotation.z=h_(-2.28,.03-f*.44+.054*m,J(c,.18,.89)),i.rotation.y=.14*m-.72*f;for(let[t,n]of a.entries())n.rotation.z=1.55*(1-J(c,.69,1))+.15*Math.sin(t+e*3)**11,n.rotation.x=t?.27:-.17;for(let[e,t]of o.entries()){let n=e===1||e===2?1:-1;t.rotation.z=n*.51*Math.sin(d)*u+(e%2?.02:-.09)+(e<2?.13:-.13)+(1-p)*1.45,t.scale.y=p*(1-f*(e%2?.085:.4))}r.rotation.z=f*.07,r.scale.set(1+.26*f,1+.28*f,1),r.position.y=-.095*f,i.scale.set(1+.13*f,1.14,1.1),t.rotation.y=-.19,t.scale.set(1.01*J(c,.06,.58),1.01*p,1.01*J(c,.1,.79)),t.visible=c>.06}}}var v4=12,y4=[.5,.62,.55,1.25,1.95,1.6,2.15,1.75,1.1,.7,.58,.64,.5],b4=[1.05,1.5,1.28,1.85,1.55,2.2,1.85,2.4,1.9,2.05,1.5,1.6,1.1],x4=e=>e/v4*2-1,S4={flat:(e,t,n)=>{let r=x4(e),i=x4(t),a=Math.max(Math.abs(e-v4/2),Math.abs(t-v4/2));return[r*1.15,(a%2?.13:0)+(.2+.07*Math.sin(n*1.1))*(r*r-i*i)+.24,i*1.15]},trace:(e,t)=>[x4(e)*2.15,(1-t/v4)*y4[e],e%2?.2:-.2],heart:(e,t,n)=>{let r=x4(e),i=-x4(t),a=Math.max(Math.abs(r),Math.abs(i)),o=Math.atan2(r,i),s=1+.045*Math.max(0,Math.sin(n*2.4))**6,c=16*Math.sin(o)**3,l=13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o);return[c/16*a*1.02*s,1.12+l/16*a*s,.5*(1-a*a)+.07*((e+t)%2)*(1-a)]},stairs:(e,t)=>{let n=v4-t,r=Math.ceil(n/2),i=Math.floor(n/2);return[x4(e)*h_(1.25,.3,i/6),r*.3,1.1-i*.42]},wings:(e,t,n)=>{let r=Math.abs(x4(e)),i=Math.sign(x4(e)),a=h_(-.5,.95,t/v4),o=.34+.42*Math.sin(n*2.6),s=r*b4[t]*1.02,c=Math.cos(a)*s,l=(t%2?.1:-.1)*r;return[i*(c*Math.cos(o)+.04),c*Math.sin(o)+l,-Math.sin(a)*s+h_(.42,-.12,t/v4)]},plane:(e,t,n)=>{let r=x4(e),i=t/v4,a=Math.max(0,.34-Math.abs(r));return[r*i*1.05,.16*Math.abs(r)*i-a*i*1.7+.03*Math.sin(n*2),(i-.5)*2.7]},canoe:(e,t)=>{let n=x4(e),r=x4(t),i=Math.sqrt(1-Math.abs(r)**2.6);return[n*.62*i,.5*Math.abs(n)**1.5*(.35+.65*i)+.42*r**4+t%2*.03,r*1.6]},book:(e,t,n)=>{let r=x4(e),i=Math.abs(r),a=.34*Math.sin(i*2.5)+.02*Math.sin(n*1.4+i*3);return[r*1.25,.55-x4(t)*.62+a*.5,x4(t)*.5+a]},fan:(e,t)=>{let n=(e/v4-.5)*2.3,r=.25+(1-t/v4)*1.6;return[Math.sin(n)*r,Math.cos(n)*r,(e%2?.11:-.11)*(r/1.85)]},globe:(e,t,n)=>{let r=e/v4*Math.PI*2+n*.35,i=t/v4*Math.PI,a=.85+.035*((e+t)%2);return[Math.sin(i)*Math.cos(r)*a,1.15+Math.cos(i)*a,Math.sin(i)*Math.sin(r)*a]}},C4=e=>Math.abs((e*1.5%2+2)%2-1)-.5,w4=(e,t)=>[C4(x4(e))*.62,.5+e*.016+t*.012,C4(x4(t))*.62];function T4(e){let t=new no(new Float32Array(2592),3).setUsage(pt),n=[],r=[];for(let e=0;e<v4;e++)for(let t=0;t<v4;t++){let[i,a,o,s]=[[t,e],[t,e+1],[t+1,e+1],[t+1,e]],c=t<v4/2==e<v4/2?[i,a,o,i,o,s]:[i,a,s,a,o,s];for(let e of c)r.push(e),n.push(e[0]/v4,e[1]/v4)}let i=new mo;i.setAttribute(`position`,t),i.setAttribute(`uv`,new ao(n,2));let a=new Eo(i,new yl({color:0xff4a2c,side:2,roughness:.8,flatShading:!0,map:b_.map,emissive:0x9c1408,emissiveIntensity:.55}));return a.castShadow=!0,a.frustumCulled=!1,e.add(a),{mesh:a,pose(e,n,a,o){let s=[];for(let t=0;t<=v4;t++)for(let r=0;r<=v4;r++){if(a<=0||a>=1){s.push(S4[a<=0?e:n](r,t,o));continue}let i=r/v4*.1+t/v4*.06,[c,l]=a<.5?[S4[e],J(a,i,.34+i)]:[S4[n],1-J(a,.5+i,.84+i)],u=c(r,t,o),d=w4(r,t,o),f=Math.sin(Math.PI*g_(l))*.12;s.push([h_(u[0],d[0],l),h_(u[1],d[1],l)+f,h_(u[2],d[2],l)])}r.forEach(([e,n],r)=>t.setXYZ(r,...s[n*13+e])),t.needsUpdate=!0,i.computeVertexNormals()}}}var{X0:E4,X1:e3,Z0:t3,Z1:n3}=_v,r3=4,i3=(e3-E4)*r3,a3=(n3-t3)*r3,o3=[[.2,-1.4],[.2,-1.2],[.4,-1.6],[.4,.4],[-2.2,2.2],[.4,-1.4],[.8,-1.6]],s3=4.4,c3=[],l3=y_(1207),u3=(e,t,n=0,r=0,i=-1,a=1/0)=>c3.push({x:e,z:t,s:n,t:r,cost:a,up:i,flow:1,kids:[]})-1,d3=1.7,f3=Math.floor((e3-E4)/d3),p3=Math.floor((n3-t3)/d3),m3=[],h3=Ev(15),g3=ey(15),_3=[...X.map((e,t)=>({s:e.s,c:e.centre,side:e.spot(1,0).sub(e.spot(0,0)),tap:e.spot(...o3[t]),reach:15,back:-12.5})),{s:15,c:h3.clone().addScaledVector(g3,5),side:g3,tap:h3.clone().addScaledVector(g3,9),reach:13,back:-9}];for(let e=0;e<p3;e++)for(let t=0;t<f3;t++){let n=E4+(t+.5+(l3()-.5)*.85)*d3,r=t3+(e+.5+(l3()-.5)*.85)*d3;u3(n,r),m3.push(_3.findIndex(({c:e,side:t,reach:i,back:a})=>{let o=n-e.x,s=r-e.z,c=Math.atan2(s,o);return Math.hypot(o,s)<i+2*Math.sin(c*5+e.x)+1.4*Math.sin(c*11+e.z)&&o*t.x+s*t.z>a}))}var v3=c3.length;function y3(e,t,n,r){let i=Math.floor((e-E4)/d3),a=Math.floor((t-t3)/d3);for(let o=Math.max(0,a-2);o<=Math.min(p3-1,a+2);o++)for(let a=Math.max(0,i-2);a<=Math.min(f3-1,i+2);a++){let i=o*f3+a,s=Math.hypot(c3[i].x-e,c3[i].z-t);s>0&&s<n&&r(i,s)}}var b3=[],x3=(e,t)=>{let n=b3.push([e,t])-1;for(;n;){let e=n-1>>1;if(b3[e][0]<=b3[n][0])break;[b3[e],b3[n]]=[b3[n],b3[e]],n=e}},S3=()=>{let e=b3[0],t=b3.pop();if(b3.length){b3[0]=t;for(let e=0;;){let t=e;for(let n of[2*e+1,2*e+2])n<b3.length&&b3[n][0]<b3[t][0]&&(t=n);if(t===e)break;[b3[t],b3[e]]=[b3[e],b3[t]],e=t}}return e};function C3(e){for(;b3.length;){let[t,n]=S3(),r=c3[n];t>r.cost||y3(r.x,r.z,2.6,(i,a)=>{if(m3[i]!==e)return;let o=t+a/s3*(.4+3*l3()**2.2)/(1+Math.max(0,iy(r.x,r.z)-12)*.08);o<c3[i].cost&&(Object.assign(c3[i],{cost:o,up:n,s:r.s}),x3(o,i))})}}var w3=[],T3=3,E3=-1;for(let e=0;e<=Cv;e+=1){let t=Ev(e),n=u3(t.x,t.z,e,0,E3,0);w3.push(n),E3=n,e>=T3&&(x3(0,n),T3=e+3+l3()*5.5)}C3(-1),_3.forEach((e,t)=>{let n=Ev(e.s),r=e.tap,i=-1;for(let a=0;a<=14;a++){let o=a/14,s=Math.sin(o*7+t)*Math.sin(o*Math.PI)*.8,c=h_(n.x,r.x,o)+(r.z-n.z)*.08*s,l=h_(n.z,r.z,o)-(r.x-n.x)*.08*s,u=o*n.distanceTo(r)/(s3*1.5);i=u3(c,l,e.s,u,i,u),x3(u,i)}C3(t)});var e6=c3.map((e,t)=>t).filter(e=>c3[e].cost<1/0).sort((e,t)=>c3[e].cost-c3[t].cost||e-t);for(let e of e6)e<v3&&c3[e].up>=0&&c3[c3[e].up].kids.push(e);for(let e of[...e6].reverse())if(e<v3)for(let t of c3[e].kids)c3[e].flow+=c3[t].flow;for(let e of e6){let t=c3[e],n=t.kids.reduce((e,t)=>c3[t].flow>(c3[e]?.flow??0)?t:e,-1);for(let r of t.kids)c3[r].t=t.t+c3[r].cost-t.cost+(r===n&&e<v3?0:.15+l3()*.75)}var t6=new Float32Array(i3*a3).fill(1e6),n6=new Float32Array(i3*a3),r6=(e,t)=>e<t?e/t*.6:.6+(Math.sqrt(9e-4+.16*(e-t))-.03)/.08;function i6(e,t,n,r,i,a,o,s,c=1.6){let l=r-e,u=i-t,d=l*l+u*u||1e-6,f=Math.min(n,a),p=Math.max(0,Math.floor((Math.min(e,r)-c-E4)*r3)),m=Math.min(i3-1,Math.ceil((Math.max(e,r)+c-E4)*r3)),h=Math.max(0,Math.floor((Math.min(t,i)-c-t3)*r3)),g=Math.min(a3-1,Math.ceil((Math.max(t,i)+c-t3)*r3));for(let r=h;r<=g;r++)for(let i=p;i<=m;i++){let p=r*i3+i;if(t6[p]<=f)continue;let m=E4+(i+.5)/r3,h=t3+(r+.5)/r3,g=Math.min(1,Math.max(0,((m-e)*l+(h-t)*u)/d)),_=e+l*g-m,v=t+u*g-h,y=Math.sqrt(_*_+v*v);if(y>c)continue;let b=n+(a-n)*g+r6(y,o);b<t6[p]&&(t6[p]=b,n6[p]=s)}}var a6=e=>Math.min(.34,.035+.026*Math.sqrt(e));for(let e of e6){if(e>=v3){let t=c3[e],n=c3[t.up];n&&!(t.t===0&&_3.some(e=>t.s>e.s&&t.s<e.s+13))&&i6(n.x,n.z,n.t,t.x,t.z,t.t,.24,t.s);continue}let t=c3[e],n=c3[t.up],r=n.kids.length&&t.up<v3?.5:0,i=h_(n.x,t.x,r),a=h_(n.z,t.z,r),o=h_(n.t,t.t,r);for(let n of t.kids.length?t.kids:[e]){let e=c3[n],r=h_(t.x,e.x,.5),s=h_(t.z,e.z,.5),c=h_(t.t,e.t,.5),l=a6(e.flow),u=i,d=a,f=o;for(let e=1;e<=2;e++){let n=e/2,p=(1-n)**2,m=2*n*(1-n),h=n*n,g=p*i+m*t.x+h*r,_=p*a+m*t.z+h*s,v=h_(o,c,n);i6(u,d,f,g,_,v,l,t.s),u=g,d=_,f=v}}}var o6=new Uint16Array(i3*a3*2),s6=Ta.toHalfFloat;for(let e=0;e<i3*a3;e++){if(t6[e]>1e5){let t=c3[Math.min(p3-1,Math.floor(Math.floor(e/i3)/r3/d3))*f3+Math.min(f3-1,Math.floor(e%i3/r3/d3))];t6[e]=t.t+5,n6[e]=t.s}o6[e*2]=s6(n6[e]/Cv),o6[e*2+1]=s6(Math.min(200,t6[e]))}var c6=new Es(o6,i3,a3,te,y);c6.minFilter=c6.magFilter=l,c6.needsUpdate=!0;function l6(e,t){let n=Math.min(a3-1,Math.max(0,Math.floor((t-t3)*r3)))*i3+Math.min(i3-1,Math.max(0,Math.floor((e-E4)*r3)));return[n6[n]/Cv,t6[n]]}var u6=512,d6=60,f6=new Float32Array(u6).fill(-9),p6=Array.from({length:u6},(e,t)=>Ev(t/511*Cv)),m6=new Es(f6,u6,1,k,v);m6.needsUpdate=!0;var h6=e=>f6[Math.round(e/Cv*511)];function g6(e){for(let t=0;t<u6;t++){let n=t/511*Cv;n>e-24&&n<e+6&&(f6[t]=d6)}m6.needsUpdate=!0}function _6(){f6.fill(-9),m6.needsUpdate=!0}function v6(e){let t=!1;for(let n=0;n<u6;n++)f6[n]>-9&&(f6[n]=Math.min(f6[n],13)-e*9,f6[n]<=0?f6[n]=-9:t=!0);return m6.needsUpdate=!0,t}var y6=new Int8Array(u6).fill(-1);X.forEach((e,t)=>{let n=Math.round(e.s/Cv*511);y6.fill(t,n-1,n+2)});var b6=e=>Math.min(3,Math.sqrt(.2+.36*e));function x6(e,t,n,r,i,a,o=!1){if(o){for(let e=0;e<u6;e++)f6[e]<d6&&(f6[e]=a?d6:Math.max(0,f6[e])+i*2.2);m6.needsUpdate=!0}else{for(let o=0;o<u6;o++){let s=p6[o],c=Math.hypot(s.x-e,s.z-t),l=o/511*Cv;f6[o]<0&&(y6[o]>=0?y6[o]===r||n!==null&&l<n-7&&l>n-40:n===null?c<13:l<n+1.5&&l>n-40)&&(f6[o]=0),f6[o]>=0&&f6[o]<d6&&c<30&&(f6[o]=a?d6:f6[o]+i*b6(f6[o]))}m6.needsUpdate=!0}}var Z={uRoots:{value:c6},uClock:{value:m6},uMask:{value:my},uNoise:{value:function(){let e=new Uint8Array(262144),t=y_(2024),n=(e,n)=>{let r=Array.from({length:e*n},()=>t());return(t,i)=>{let a=t/256*e,o=i/256*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(t,i)=>r[i%n*e+t%e];return(p(s,c)*(1-d)+p(s+1,c)*d)*(1-f)+(p(s,c+1)*(1-d)+p(s+1,c+1)*d)*f}},i=(e,t,r)=>{let i=Array.from({length:r},(r,i)=>n(e<<i,t<<i));return(e,t)=>{let n=0,r=.5;for(let a of i)n+=a(e,t)*r,r/=2;return n/(1-2*r+r)}},a=[i(4,4,4),i(12,12,4),i(3,32,3),i(48,48,3)];for(let t=0;t<256;t++)for(let n=0;n<256;n++)for(let r=0;r<4;r++)e[(t*256+n)*4+r]=Math.min(255,Math.max(0,((a[r](n,t)-.5)*1.7+.5)*255));let o=new Es(e,256,256,D);return o.wrapS=o.wrapT=r,o.magFilter=l,o.minFilter=d,o.generateMipmaps=!0,o.needsUpdate=!0,o}()},uTown:{value:new Float32Array(X.length+1)},uPaper:{value:new G(0xf4f1e8)},uPencil:{value:new G(9082019)},uHaze:{value:new G(0xe9edf0)},uSun:{value:new G(1,1,1)},uShade:{value:new G(.6,.67,.82)},uKey:{value:1},uNight:{value:0},uTime:{value:0},uWind:{value:.4},uSnow:{value:0},uWet:{value:0},uSeason:{value:new xn(0,1,0,0)}},S6=e=>`vec3(${new G(e).toArray().map(e=>e.toFixed(4)).join(`, `)})`,C6={dab:`
    float turn1 = vDrop.x, own = aCorner.w;
    if (aHabit > 0.5 && aHabit < 1.5) {
      vec3 bloom = own < 0.4 ? ${S6(0xf6d3da)} : own < 0.75 ? ${S6(0xeaa7bb)} : ${S6(0xfbeeea)};
      vColor = mix(vColor, turn1 > 0.5 && own < 0.8 ? bloom : mix(vColor, ${S6(0xb4d67c)}, 0.45), uSeason.x);
      float h = clamp(turn1 + (own - 0.5) * 0.4, 0.0, 1.0);
      vec3 turned = h < 0.18 ? ${S6(0xb3ac5c)} : h < 0.5 ? ${S6(0xe6b751)} : h < 0.78 ? ${S6(0xdd8c48)} : ${S6(0xc65f43)};
      vColor = mix(vColor, turned, 0.9 * uSeason.z);
      // A haze of twigs, some with a few leaves or berries left on them.
      vColor = mix(vColor, turn1 > 0.72 && own < 0.3 ? ${S6(0xc98a68)} : turn1 < 0.3 && own < 0.12 ? ${S6(0xcf5648)} : own < 0.28 ? ${S6(0xa99cb4)} : ${S6(0xc4b8c6)}, 0.95 * uSeason.w);
    } else if (aHabit < 0.5) vColor = mix(vColor, vColor * vec3(0.72, 0.84, 0.95), 0.6 * uSeason.w);`,card:`if (aPart.z > 0.0 && color.g > color.r * 1.08 && color.g > color.b * 1.2) vColor = mix(vColor, ${S6(0xd3b87c)}, 0.75 * max(uSeason.z, uSeason.w));`,ground:`
    float grass = smoothstep(0.0, 0.1, color.g - max(color.r * 0.92, color.b));
    vColor = mix(vColor, ${S6(0xbadb8a)}, 0.4 * grass * uSeason.x);
    vColor = mix(vColor, mix(vColor * vec3(1.02, 0.93, 0.82), ${S6(0xe0ca90)}, 0.5 * grass), uSeason.z);
    // Snow is painted in blue: the white is the paper's. On the red town it stays thin.
    float red = smoothstep(0.25, 0.5, color.r - color.b); vRed = red;
    vColor = mix(vColor, mix(vColor, ${S6(0xbccde4)}, 0.78 - 0.5 * red), uSeason.w);`},{X0:w6,X1:T6,Z0:E6,Z1:eb}=_v,tb=e=>`(${e} - vec2(${w6.toFixed(1)}, ${E6.toFixed(1)})) / vec2(${(T6-w6).toFixed(1)}, ${(eb-E6).toFixed(1)})`;function nb(e,t){let n=t===`card`||t===`lamp`||t===`line`||t===`dab`,r=t===`card`||t===`lamp`;return e.customProgramCacheKey=()=>`ink-`+t,t===`line`&&Object.assign(e,{blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201}),e.onBeforeCompile=e=>{Object.assign(e.uniforms,Z),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 aRoot; attribute vec3 aPart; ${r?`attribute vec4 aPiece;`:``} ${t===`dab`?`attribute vec4 aCorner; attribute float aHabit; varying vec3 vDab;`:``} ${t===`water`?`attribute vec2 aFlow; varying vec2 vFlow;`:``}
        varying vec3 vW, vRel, vDrop; varying vec2 vSoak; ${t===`ground`?`varying float vRed;`:``}
        uniform sampler2D uMask, uClock; uniform float uTime, uWind; uniform vec4 uSeason;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        ${t===`water`?`vFlow = aFlow;`:``}
        ${t===`card`||t===`ground`?C6[t]:``}
        ${t===`dab`?`vDab = aCorner.xyw;`:``}
        ${n?`
        // Nothing happens until a root reaches its foot.
        vDrop = fract(sin(aRoot.x * vec3(12.99, 39.35, 73.16) + aRoot.y * vec3(78.23, 11.14, 52.24)) * 43758.5);
        ${t===`dab`?C6.dab:``}
        vRel = vec3(vW.x - aRoot.x, vW.y - aRoot.z, vW.z - aRoot.y) / max(aRoot.w, 0.5);
        float since = max(texture2D(uClock, vec2(aPart.x, 0.5)).r - aPart.y, texture2D(uMask, ${tb(`aRoot.xy`)}).r * 5.0 - 1.0);
        ${r?`// Built piece by piece: each drops in, a little askew, and settles.
        float land = clamp((since - aPiece.w) / 0.62, 0.0, 1.0), back = land - 1.0, in1 = 1.0 + back * back * (2.4 * back + 1.4);
        { vec3 q = transformed - aPiece.xyz; float tilt = (1.0 - in1) * (vDrop.x - 0.5) * 2.4; q.xy = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * q.xy; transformed = aPiece.xyz + q * step(0.001, land) * (0.35 + 0.65 * in1); }
        transformed.y += (1.0 - in1) * 1.5;
        float soak = clamp((since - aPiece.w - 0.3) / 1.3, 0.0, 1.0);`:t===`line`?`float soak = clamp((since - 0.9) / 1.8, 0.0, 1.0);`:`float soak = clamp((since - aCorner.w * 0.5) / 1.5, 0.0, 1.0);`}
        vSoak = vec2(soak, clamp((vW.y - aRoot.z) / max(aRoot.w, 0.2), 0.0, 1.0));
        float sway = aPart.z * smoothstep(0.5, 1.0, soak) * uWind;
        transformed.x += sway * 0.1 * sin(uTime * 1.4 + aRoot.x * 0.6 + aRoot.y * 0.45 + vW.y * 0.5);
        transformed.z += sway * 0.06 * sin(uTime * 1.05 + aRoot.y * 0.7 + vW.x);`:``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        ${t===`dab`?`{
          // In winter leaves go one by one and leave a haze of twigs. Flowers sleep, and are out in force in spring.
          float gone = smoothstep(aCorner.w * 0.5, aCorner.w * 0.5 + 0.5, uSeason.w), grown = aHabit < 0.5 ? 1.0 : aHabit > 1.5 ? (1.0 + 0.5 * uSeason.x) * (1.0 - 0.5 * uSeason.z) * (1.0 - gone) : 1.0 - gone * (aCorner.w < 0.45 ? 0.42 : 1.0);
          float turn = aCorner.w * 6.283 + 0.14 * sin(uTime * 1.7 + aCorner.w * 40.0) * smoothstep(0.5, 1.0, vSoak.x) * uWind;
          mvPosition.xy += mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * aCorner.xy * aCorner.z * grown * (0.55 + 0.45 * smoothstep(aCorner.w * 0.6, aCorner.w * 0.6 + 0.4, vSoak.x));
          gl_Position = projectionMatrix * mvPosition;
        }`:``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vW, vRel, vDrop; varying vec2 vSoak; ${t===`ground`?`varying float vRed;`:``} ${t===`dab`?`varying vec3 vDab;`:``} ${t===`water`?`varying vec2 vFlow;`:``}
        uniform sampler2D uMask, uNoise, uRoots, uClock; uniform vec3 uPaper, uPencil, uHaze, uSun, uShade; uniform float uKey, uNight, uSnow, uWet, uTime; uniform vec4 uSeason;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); }`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
        vec4 n = texture2D(uNoise, vW.xz * 0.043 + vW.y * 0.06);
        vec4 fine = texture2D(uNoise, vW.xz * 0.19 + vW.y * vec2(0.13, 0.21));
        ${t===`dab`?`
        // One touch of a loaded brush, never quite round.
        float rim = length(vDab.xy) - 0.78 - (texture2D(uNoise, vDab.xy * 0.13 + vDab.z * 7.3).g - 0.5) * 0.6;
        if (rim > 0.0) discard;`:``}
        ${t===`dab`||t===`card`?`if (smoothstep(4.0, 9.0, distance(cameraPosition, vW)) < 0.15 + fine.g * 0.8) discard;`:``}
        float soak = ${t===`pet`?`1.0`:n?`vSoak.x`:`0.0`}, wet = 0.0;
        ${t===`ground`||t===`water`?`
        // Paint runs along the roots, thin and dark at first, then swells until neighbours touch.
        vec2 feed = texture2D(uRoots, ${tb(`vW.xz`)} + (fine.rg - 0.5) * 0.0022).rg;
        float since = texture2D(uClock, vec2(feed.r, 0.5)).r - feed.g + (fine.g - 0.5) * 0.7, dab = texture2D(uMask, ${tb(`vW.xz`)}).r;
        float k = max(smoothstep(0.0, 0.16, since), smoothstep(0.3, 0.42, dab - (fine.g - 0.5) * 0.4)); wet = 1.0 - smoothstep(0.3, 3.2, max(since, dab * 3.2));`:``}
        float deep = 1.0;
        ${t===`line`?`
        float k = smoothstep(0.4, 0.95, soak);
        // Pencil first; once painted, a broken ink line that comes and goes.
        gl_FragColor = vec4(mix(uPencil, mix(uShade * 0.42, uPaper * 0.9, uNight * 0.25), k), mix(0.42, 0.12 + 0.5 * smoothstep(0.35, 0.7, fine.g), k));`:`
        ${t===`ground`?`
        // Broad strokes, each laid down whole, in no particular order.
        vec2 bp = vec2(vW.x * 0.88 + vW.z * 0.47, vW.z * 0.88 - vW.x * 0.47); bp.y += (n.r - 0.5) * 2.2;
                float lap = smoothstep(0.42, 0.5, abs(fract(bp.y * 1.15) - 0.5));`:t===`water`?``:t===`pet`?`float k = 1.0;`:`
        // Colour blooms outward from two drops: a pale wash, then a deeper one inside it.
        float d1 = distance(vRel, vec3(vDrop.x - 0.5, vDrop.y, vDrop.z - 0.5) * 0.9), d2 = distance(vRel, vec3(vDrop.z - 0.5, vDrop.x, 0.5 - vDrop.y) * 0.9) + 0.3;
        float reach = soak * 2.9 - 0.42 - (1.0 - exp(-1.1 * min(d1, d2))) - (n.r - 0.5) * 0.5 - (fine.g - 0.5) * 0.34 ${t===`dab`?`- vDab.z * 0.6`:``};
        float k = smoothstep(0.0, 0.1, reach); deep = smoothstep(0.1, 0.75, reach);`}
        vec3 pigment = diffuseColor.rgb; ${t===`card`||t===`dab`?`pigment = mix(mix(vec3(dot(pigment, vec3(0.3, 0.59, 0.11))), pigment, 0.95), vec3(0.93, 0.89, 0.82), 0.08);`:``} float lum = dot(pigment, vec3(0.3, 0.59, 0.11));
        ${t===`lamp`?`
        // Glass by day, lamplight by night.
        vec3 wash = mix(mix(pigment, vec3(0.6, 0.72, 0.8), 0.62) * uSun * 0.9, pigment * 1.12, smoothstep(0.12, 0.6, uNight));`:`
        float L = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11)) / max(lum, 0.02) / uKey;
        vec3 slope = normalize(cross(dFdx(vW), dFdy(vW)));
        ${t===`water`?``:`pigment = mix(pigment, ${t===`ground`?`mix(vec3(0.88, 0.92, 0.97), vec3(0.74, 0.82, 0.93), uSeason.w)`:`vec3(0.88, 0.92, 0.97)`}, uSnow * ${t===`ground`?`(1.0 - 0.6 * vRed * uSeason.w) * `:``}${t===`dab`?`smoothstep(0.3, 0.75, vSoak.y + (fine.g - 0.5) * 0.5) * 0.8`:t===`pet`?`0.0`:`smoothstep(0.4, 0.75, abs(slope.y)) * 0.88`});`}
        float glaze = smoothstep(0.0, 0.12, L - 0.5 + (n.r - 0.5) * 0.3);
        float light = smoothstep(0.0, 0.16, L - 0.93 + (fine.g - 0.5) * 0.3);
        vec3 wash = pigment * mix(uShade, uSun, glaze);
        wash = mix(wash, uSun * vec3(0.98, 0.97, 0.93), light * ${t===`ground`?`0.12`:`0.2`});`}
        ${t===`ground`?`wash = mix(wash, wash * wash, lap * 0.22 * k); wash *= 1.0 - 0.16 * smoothstep(0.62, 0.75, fine.g) * step(-0.2, vW.y);`:``}
        ${t===`water`?`
        float side = abs(vFlow.y * 2.0 - 1.0), drift = uTime * 0.35;
        float s1 = texture2D(uNoise, vec2(vFlow.x * 0.022 - drift * 0.02, vFlow.y * 1.1 + n.r * 0.12)).b;
        float s2 = texture2D(uNoise, vec2(vFlow.x * 0.05 - drift * 0.055 + 0.4, vFlow.y * 2.3 - n.g * 0.1)).b;
        wash = pigment * mix(uShade, uSun, 0.55 + 0.45 * glaze);
        wash = mix(wash, wash * wash * 1.12, smoothstep(0.5, 0.66, s1) * 0.2);
        wash = mix(wash, mix(uHaze, uSun, 0.5), smoothstep(0.66, 0.78, s2) * 0.4 * smoothstep(0.42, 0.6, n.r));
        wash = mix(wash, wash * wash, smoothstep(0.72, 0.98, side + (n.g - 0.5) * 0.3) * 0.5);`:``}
        // Pigment pools in some places and thins out in others.
        float pool = 1.0 + (n.r - 0.5) * 0.6 + (fine.g - 0.5) * 0.26 + 0.25 * uWet;
        wash -= (wash - wash * wash) * (pool - 1.0) * ${t===`lamp`?`0.3`:`0.7`};
        ${t===`ground`||t===`water`?`wash = mix(wash, wash * wash * 1.05, 0.55 * wet);`:``}
        wash = mix(mix(wash, uPaper, 0.52), wash, deep);
        wash *= 1.0 - 0.3 * k * (1.0 - k) * 4.0;
        ${t===`dab`?`wash = mix(wash, wash * wash, 0.35 * smoothstep(-0.16, -0.02, rim));`:``}
        float dark = 1.0 - smoothstep(0.1, 0.6, lum);
        float hatch = smoothstep(0.4, 0.8, sin((gl_FragCoord.x + gl_FragCoord.y * 0.8) * 0.42 + n.g * 9.0));
        vec3 drawn = mix(uPaper, uPencil, ${t===`lamp`?`0.1`:`dark * hatch * 0.26`});
        ${t===`ground`?`float c = abs(fract(vW.y * 1.1 + 0.5) - 0.5) / fwidth(vW.y * 1.1); drawn = mix(uPencil, drawn, 0.66 + 0.34 * smoothstep(0.4, 1.4, c));`:``}
        ${t===`water`?`float wl = abs(fract(vFlow.y * 9.0 + n.g * 0.7) - 0.5) / fwidth(vFlow.y * 9.0 + n.g * 0.7); drawn = mix(drawn, uPencil, 0.45 * step(0.56, texture2D(uNoise, vec2(vFlow.x * 0.045, floor(vFlow.y * 9.0 + n.g * 0.7) * 0.13)).r) * (1.0 - smoothstep(0.3, 1.2, wl)));`:``}
        ${t===`dab`?`drawn = mix(uPaper, uPencil, 0.62 * smoothstep(-0.16, -0.08, rim) * smoothstep(-0.2, 0.3, vDab.y));`:``}
        gl_FragColor = vec4(mix(drawn, max(wash, 0.0), k), k);`}`)},e}var rb=new xl({depthPacking:ot,side:2});rb.onBeforeCompile=e=>{e.uniforms.uClock=Z.uClock,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aPart; attribute vec4 aPiece; uniform sampler2D uClock;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float land = clamp((texture2D(uClock, vec2(aPart.x, 0.5)).r - aPart.y - aPiece.w) / 0.62, 0.0, 1.0);
      transformed = aPiece.xyz + (transformed - aPiece.xyz) * land; transformed.y += (1.0 - land) * (1.0 - land) * 1.5;`)};function ib(e){let t=new Cn(1,1,{type:y,samples:2}),n={tScene:{value:t.texture},uNoise:Z.uNoise,uPaper:Z.uPaper,uSize:{value:new H},uScale:{value:1}},r=new Eo(new _l(2,2),new us({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      varying vec2 vUv; uniform sampler2D tScene, uNoise; uniform vec3 uPaper; uniform vec2 uSize; uniform float uScale;
      float lum(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }
      void main() {
        vec2 q = vUv * uSize, px = 1.0 / uSize;
        vec2 slow = texture2D(uNoise, q * 0.0013).rg - 0.5, quick = texture2D(uNoise, q * 0.0062 + 0.3).rg - 0.5;
        vec4 grain = texture2D(uNoise, q * 0.0056);
        // The hand is never perfectly steady.
        vec2 uv = vUv + (slow * 4.0 + quick * 1.4) * px;
        vec4 here = texture2D(tScene, uv);
        float k = here.a, wet = 0.8 + 1.2 * smoothstep(0.42, 0.72, slow.r + 0.5);
        vec3 near = here.rgb, wide = vec3(0.0);
        for (int i = 0; i < 6; i++) {
          float a = float(i) * 1.0472 + 0.4; vec2 d = vec2(cos(a), sin(a));
          near += texture2D(tScene, uv + d * px * wet).rgb;
          wide += texture2D(tScene, uv + d.yx * px * 5.5).rgb;
        }
        near /= 7.0; wide /= 6.0;
        vec3 c = mix(here.rgb, near, 0.35 * k);
        // Pigment is pushed to the border of a wash and dries darker there.
        float rim = clamp((lum(wide) - lum(c)) * 2.0, 0.0, 0.42);
        float density = k * (rim + (grain.a - 0.5) * 0.2 + (slow.g) * 0.2);
        c -= (c - c * c) * density;
        // Dry brush: the tooth of the paper shows through thin paint and pencil.
        c = mix(c, uPaper, smoothstep(0.6, 0.95, grain.a) * mix(0.3, 0.03, k));
        // The sheet has a torn edge, and the page shows around it.
        vec2 e = min(q, uSize - q); float border = min(e.x, e.y) - 5.0 - (texture2D(uNoise, q * 0.004).g - 0.3) * 14.0;
                c *= 0.993 + 0.014 * grain.a;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
        gl_FragColor *= smoothstep(0.0, 1.6, border);
      }`})),i=new Ts,a=new ds;r.frustumCulled=!1,i.add(r);let o={calls:0,triangles:0};return{load:o,size(e,r,i){t.setSize(Math.round(e*i),Math.round(r*i)),n.uSize.value.set(e,r),n.uScale.value=i},draw(n,r){e.setRenderTarget(t),e.clear(),e.render(n,r),o.calls=e.info.render.calls,o.triangles=e.info.render.triangles,e.setRenderTarget(null),e.render(i,a)}}}var ab={transparent:!0,depthWrite:!1,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201};function ob(e){let t={uNoise:Z.uNoise,uTime:Z.uTime,uNight:Z.uNight,uPaper:Z.uPaper,uTop:{value:new G},uLow:{value:new G},uCloud:{value:.2},uWind:Z.uWind,uDisc:{value:new U(0,.1,-1)},uGlow:{value:new G},uSoak:{value:.5},uDull:{value:0}},n=new Eo(new vl(118,32,20),new us({uniforms:t,side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      varying vec3 vD; uniform sampler2D uNoise; uniform float uTime, uNight, uCloud, uWind, uSoak, uDull; uniform vec3 uTop, uLow, uDisc, uGlow, uPaper;
      void main() {
        vec3 d = normalize(vD); float el = d.y, az = atan(d.x, -d.z) / 6.2832;
        vec2 p = vec2(az * 3.0 + uTime * 0.0012 * (0.4 + uWind), el * 1.6);
        vec4 n = texture2D(uNoise, p), m = texture2D(uNoise, p * vec2(3.0, 4.0) + 0.2);
        // A wash that runs down the page, wet into wet.
        float fall = smoothstep(0.0, 0.34, el + (n.r - 0.5) * 0.16);
        vec3 c = mix(uLow, uTop, fall);
        c -= (c - c * c) * ((n.r - 0.5) * 0.7 + (m.g - 0.5) * 0.25);
        // Sun or moon: a disc left as bare paper, with its colour bleeding out.
        float a = distance(d, normalize(uDisc)), bare = 1.0 - smoothstep(0.046, 0.05, a + (m.g - 0.5) * 0.006);
        c = mix(c, uGlow, (1.0 - smoothstep(0.03, 0.36, a + (n.g - 0.5) * 0.08)) * 0.6 * (1.0 - uDull));
        c = mix(c, mix(vec3(1.0, 0.95, 0.82), vec3(0.95, 0.95, 0.88), uNight), bare * (1.0 - uDull * 0.8));
        // Stars are flecks of masking fluid.
        vec2 g = vec2(az * 260.0, el * 90.0), cell = floor(g); float h = fract(sin(dot(cell, vec2(12.99, 78.23))) * 43758.5);
        float star = step(0.93, h) * (1.0 - smoothstep(0.08, 0.2, distance(fract(g), vec2(0.3 + 0.4 * h)))) * (0.6 + 0.4 * sin(uTime * 1.5 + h * 90.0));
        c = mix(c, vec3(0.96, 0.96, 0.9), star * uNight * (1.0 - uCloud) * smoothstep(0.02, 0.1, el));
        // Clouds: lifted out with a tissue, darker where they sit.
        float body = n.g * 0.62 + m.r * 0.38, edge = 0.74 - uCloud * 0.44;
        float puff = smoothstep(edge, edge + 0.07, body) * smoothstep(0.0, 0.05, el);
        vec3 fluff = mix(uPaper, uTop, 0.18 + 0.5 * uDull) * (1.0 - 0.2 * uDull);
        c = mix(c, mix(fluff, fluff * mix(vec3(0.8, 0.85, 0.94), vec3(0.7), uDull * 0.4), smoothstep(0.03, 0.2, body - edge) * 0.75), puff * 0.9);
        c = mix(mix(uPaper, c, 0.55), c, uSoak);
        gl_FragColor = vec4(c, 0.85);
      }`}));return n.renderOrder=-10,n.frustumCulled=!1,e.add(n),{dome:n,u:t}}function sb(e,t,n){let r=y_(505),i=[],a=[],o={smoke:0,glow:1,fly:2,petal:3};for(let e of t)for(let t=0;t<(e.kind===`smoke`?7:1);t++)i.push(e.at.x,e.at.y,e.at.z),a.push(o[e.kind],e.kind===`smoke`?t/7+r()*.05:r(),e.town,0);let s=new Ec(new mo().setAttribute(`position`,new ao(i,3)).setAttribute(`aKind`,new ao(a,4)),new us({uniforms:{...Z,...n},...ab,vertexShader:`
      attribute vec4 aKind; uniform float uTime, uWind, uNight, uPx; uniform float uTown[${X.length+1}]; varying float vA, vK, vS;
      void main() {
        vec3 q = position; float s = aKind.y, live = smoothstep(0.55, 0.95, uTown[int(aKind.z + 0.5)]), size = 0.4; vK = aKind.x; vS = s; vA = 0.0;
        if (vK < 0.5) { float f = fract(uTime * 0.09 + s); q += vec3(f * uWind * 0.8 + 0.12 * sin(f * 9.0 + s * 20.0), f * 2.3, 0.1 * sin(f * 7.0)); size = 0.35 + f * 1.1; vA = 0.34 * sin(f * 3.14) * (1.0 - f * 0.4); }
        else if (vK < 1.5) { size = 5.2; vA = 0.62 * smoothstep(0.15, 0.7, uNight) * (0.92 + 0.08 * sin(uTime * 3.0 + s * 30.0)); }
        else if (vK < 2.5) { q += vec3(sin(uTime * 0.5 + s * 40.0) * 0.9, sin(uTime * 0.8 + s * 70.0) * 0.4, cos(uTime * 0.4 + s * 55.0) * 0.9); size = 0.2; vA = smoothstep(0.35, 0.8, uNight) * smoothstep(0.1, 0.7, sin(uTime * 1.3 + s * 60.0)); }
        else { float f = fract(uTime * 0.07 + s); q += vec3(f * (1.0 + uWind) + 0.35 * sin(f * 11.0 + s * 9.0), -f * 2.5, 0.3 * cos(f * 8.0 + s * 30.0)); size = 0.2; vA = smoothstep(0.0, 0.1, f) * (1.0 - smoothstep(0.9, 1.0, f)); }
        vA *= live; vec4 v = viewMatrix * vec4(q, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = size * uPx / max(1.0, -v.z);
      }`,fragmentShader:`
      varying float vA, vK, vS; uniform sampler2D uNoise; uniform vec3 uPaper, uSun; uniform float uNight;
      void main() {
        vec2 q = gl_PointCoord - 0.5; float d = length(q), n = texture2D(uNoise, gl_PointCoord * 0.12 + vS).g; vec3 c = mix(uPaper, vec3(1.0), 0.3); float a = 1.0 - smoothstep(0.3, 0.48, d + (n - 0.5) * 0.3);
        if (vK > 2.5) { c = mix(vec3(0.72, 0.2, 0.12), vec3(0.8, 0.42, 0.12), vS) * uSun; } else if (vK > 1.5) { c = vec3(1.0, 0.86, 0.45); } else if (vK > 0.5) { c = vec3(1.0, 0.68, 0.32); a = pow(max(0.0, 1.0 - d * 2.0 + (n - 0.5) * 0.12), 2.2); }
        if (a * vA < 0.01) discard; gl_FragColor = vec4(c, a * vA);
      }`}));s.frustumCulled=!1,s.renderOrder=5,e.add(s);let c=2400,l=new Float32Array(c*6),u=new Float32Array(c*2);for(let e=0;e<c;e++){let t=[r()*28,r()*28,r()*28];l.set([...t,...t],e*6),u.set([0,1],e*2)}let d=new mo().setAttribute(`position`,new no(l,3)).setAttribute(`aEnd`,new no(u,1)),f={value:new U},p={value:new G},m={value:0},h=e=>({uTime:Z.uTime,uFall:{value:e?1.5:14},uSlant:m,uAt:f,uAmount:{value:0},uTint:e?{value:new G(0xffffff)}:p,...n}),g=(e,t)=>new us({uniforms:t,...ab,vertexShader:`
    attribute float aEnd; uniform float uTime, uFall, uSlant, uAmount, uPx; uniform vec3 uAt; varying float vA;
    void main() {
      vec3 p = position; float n = fract(p.x * 7.13 + p.z * 3.7);
      p.y = mod(p.y - uTime * uFall * (0.8 + n * 0.4), 28.0) + aEnd * ${e?`0.0`:`0.7`};
      p.x = mod(p.x - uAt.x + uTime * uSlant ${e?`+ sin(uTime + n * 40.0) * 0.6`:``}, 28.0) - 14.0 + aEnd * -uSlant * 0.03;
      p.z = mod(p.z - uAt.z, 28.0) - 14.0; p += vec3(uAt.x, -1.0, uAt.z);
      vec4 v = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; ${e?`gl_PointSize = min((0.07 + n * 0.08) * uPx / max(1.0, -v.z), uPx * 0.011);`:``}
      vA = ${e?`(1.0 - aEnd) * `:``}step(n, uAmount) * (1.0 - smoothstep(20.0, 40.0, -v.z));
    }`,fragmentShader:`uniform vec3 uTint; varying float vA; void main() { if (vA < 0.01) discard; ${e?`float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uTint, 0.9 * vA * (1.0 - smoothstep(0.3, 0.5, d)));`:`gl_FragColor = vec4(uTint, 0.62 * vA);`} }`}),_=h(!1),v=h(!0),y=new bc(d,g(!1,_)),b=new Ec(d,g(!0,v));y.frustumCulled=b.frustumCulled=!1,y.renderOrder=b.renderOrder=6,e.add(y,b);let x=new Float32Array(780).map(()=>r()*28),S={uTime:Z.uTime,uSun:Z.uSun,uSeason:Z.uSeason,uNoise:Z.uNoise,uAt:f,uSlant:m,uAmount:{value:0},...n},C=new Ec(new mo().setAttribute(`position`,new no(x,3)),new us({uniforms:S,...ab,vertexShader:`
    uniform float uTime, uSlant, uAmount, uPx; uniform vec3 uAt; uniform vec4 uSeason; varying float vA, vN, vTurn;
    void main() {
      vec3 p = position; float n = fract(p.x * 7.13 + p.z * 3.7), m = fract(n * 17.3); vN = n; vTurn = uTime * (0.6 + m) + n * 40.0;
      float many = dot(uSeason, vec4(0.75, 0.22, 0.6, 0.0));
      p.y = mod(p.y - uTime * (0.35 + 0.4 * m) * (1.0 - 0.7 * uSeason.y), 28.0) * 0.45;
      p.x = mod(p.x - uAt.x + uTime * (0.3 + uSlant * 0.5) + sin(uTime * 0.7 + n * 40.0) * 0.9, 28.0) - 14.0;
      p.z = mod(p.z - uAt.z + cos(uTime * 0.5 + n * 25.0) * 0.6, 28.0) - 14.0; p += vec3(uAt.x, -0.6, uAt.z);
      vec4 v = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = min(mix(0.17, 0.2, uSeason.z) * (0.7 + 0.6 * m) * uPx / max(1.0, -v.z), uPx * 0.016);
      vA = step(m, many) * uAmount * smoothstep(5.0, 10.0, -v.z) * (1.0 - smoothstep(22.0, 38.0, -v.z)) * smoothstep(0.0, 1.2, p.y + 0.6);
    }`,fragmentShader:`
    uniform vec4 uSeason; uniform vec3 uSun; varying float vA, vN, vTurn;
    void main() {
      // A small leaf that tumbles: an ellipse that turns, and narrows as it shows its edge.
      vec2 q = gl_PointCoord - 0.5; float c = cos(vTurn * 0.7), s = sin(vTurn * 0.7); q = mat2(c, s, -s, c) * q; q.y /= 0.35 + 0.5 * abs(sin(vTurn));
      float a = (1.0 - smoothstep(0.34, 0.46, length(q))) * vA; if (a < 0.02) discard;
      vec3 petal = mix(vec3(0.92, 0.55, 0.65), vec3(0.98, 0.86, 0.86), vN), leaf = vN < 0.4 ? vec3(0.86, 0.6, 0.18) : vN < 0.75 ? vec3(0.8, 0.38, 0.14) : vec3(0.66, 0.2, 0.12);
      gl_FragColor = vec4((petal * uSeason.x + vec3(0.97, 0.96, 0.88) * uSeason.y + leaf * uSeason.z + vec3(0.9) * uSeason.w) * uSun, a * 0.9);
    }`}));return C.frustumCulled=!1,C.renderOrder=6,e.add(C),{set(e,t,n,r,i,a){S.uAmount.value=a*(1-t*.6),C.visible=a>.02&&Z.uSeason.value.w<.98,f.value.copy(e).setY(0),_.uAmount.value=t*.75,v.uAmount.value=n*.8,m.value=r*.12,p.value.copy(i),y.visible=t>.02,b.visible=n>.02}}}var Q={wall:0xc9d6ee,shade:9414354,deep:5007526,dusk:3428492,night:2374512,ivory:0xf4ead6,sand:0xd9b487,clay:0xc27a52,lamp:0xffc877,glow:0xffe3ad,leaf:4165500,moss:2912106,pine:2053472,bloom:0xf2c9d2,water:6272726,foam:0xcdeef7},cb=new Er,lb=new Er;function ub(e,t){cb.set(1,0,0,e.at.x,0,Math.max(t,5e-4),0,e.at.y,0,-.62*(1-t),1,e.at.z,0,0,0,1),e.root.matrix.copy(cb).multiply(lb.makeRotationY(e.turn)).scale(new U(e.size,e.size,e.size)),e.root.matrixWorldNeedsUpdate=!0}function db(e,t,n,r){let i=new xs,a=[];return r((e,t,n,r={})=>{let o=new xs;o.matrixAutoUpdate=!1,i.add(o),n(o),a.push({root:o,at:new U(e,.012,t),turn:r.turn??0,size:r.size??1,order:r.order??J(t,3,-3)})}),{root:i,name:e,fold:t,...n,lift(e){i.visible=e>.001;for(let t of a){let n=J(e,(1-t.order)*.45,(1-t.order)*.45+.55);ub(t,n+Math.sin(n*Math.PI)*.07*n)}},outline(){let e=[],t=new U,n=new U;for(let r of a)ub(r,0),r.root.updateMatrixWorld(!0),r.root.traverse(r=>{if(!(r instanceof Eo))return;let i=new cl(r.geometry,24).getAttribute(`position`);for(let a=0;a<i.count;a+=2)t.fromBufferAttribute(i,a).applyMatrix4(r.matrixWorld),n.fromBufferAttribute(i,a+1).applyMatrix4(r.matrixWorld),e.push([t.x,t.z,n.x,n.z])});return e}}}var fb=(e,t=[Q.leaf,Q.moss,Q.pine])=>n=>{let r=y_(e),i=new Y,a=1.1+r()*.5;i.rod([0,0,0],[.05,a,0],.1,.05,6965828,5);for(let n=0;n<4;n++){let o=a*.6+n*.4,s=(.92-n*.19)*(.9+r()*.2),c=t[(n+e)%t.length],l=(r()-.5)*.24,u=(r()-.5)*.2;for(let e=0;e<14;e++){let t=e=>{let t=s*(e%2?.84:1),n=e/14*p_;return[l+Math.cos(n)*t,o-(e%2?.02:.14),u+Math.sin(n)*t]};i.tri([l,o+.27,u],t(e),t(e+1),c,e%2?.8:1.12)}}i.mesh(n)},pb=e=>fb(e,[Q.bloom,0xe9a9b8,0xf7dde0]),mb=(e,t=Q.leaf)=>n=>{let r=y_(e),i=new Y;for(let e=0;e<9;e++){let n=r()*p_,a=.2+r()*.24,o=Math.cos(n),s=Math.sin(n);i.tri([o*.05-s*.04,0,s*.05+o*.04],[o*.05+s*.04,0,s*.05-o*.04],[o*a*.7,a,s*a*.7],e%3?t:Q.ivory,.8+r()*.4)}i.mesh(n)},hb=(e,t,n,r)=>i=>{let a=y_(e),o=new Y,s=Array.from({length:10},(e,t)=>n*Math.sin(t/9*Math.PI)**.7*(.55+.45*a()));for(let e=0;e<9;e++){let n=(e/9-.5)*t,i=((e+1)/9-.5)*t,a=e=>e%2?.16:0;o.quad([n,0,a(e)],[i,0,a(e+1)],[i,s[e+1],a(e+1)],[n,s[e],a(e)],r,e%2?.86:1.1)}o.mesh(i)},gb=e=>{new Y().rod([0,0,0],[0,1,0],.035,.03,Q.night,4).rod([0,.98,0],[0,1.03,0],.17,.17,Q.night,6).rod([0,1.36,0],[0,1.5,0],.19,.02,Q.night,6).mesh(e),new Y().rod([0,1.03,0],[0,1.36,0],.13,.17,Q.lamp,6).mesh(e,x_)};function _b(e,t,n,r,i,a,o,s,c=.16){let l=i/2,u=a-l-o;e.box(t-l-o/2,n,r,o,u,c,s).box(t+l+o/2,n,r,o,u,c,s);for(let i=0;i<8;i++){let a=(e,r,i)=>{let a=Math.PI*(1-e/8);return[t+Math.cos(a)*r,n+u+Math.sin(a)*r,i]},d=r+c/2,f=r-c/2,p=l+o;e.quad(a(i,l,d),a(i+1,l,d),a(i+1,p,d),a(i,p,d),s,i%2?.92:1.05).quad(a(i,p,d),a(i+1,p,d),a(i+1,p,f),a(i,p,f),s,1.1).quad(a(i,l,f),a(i+1,l,f),a(i+1,l,d),a(i,l,d),s,.7)}}var vb=e=>{let t=new Y,n=new Y,r=1.35,i=1.5,a=(e,t,n)=>{let r=e/12*p_+p_/24;return[Math.sin(r)*t,n,Math.cos(r)*t]};for(let e=0;e<12;e++){t.quad(a(e,r*1.14,0),a(e+1,r*1.14,0),a(e+1,r*1.1,.24),a(e,r*1.1,.24),Q.shade,e%2?.9:1).quad(a(e,r*1.1,.24),a(e+1,r*1.1,.24),a(e+1,r,.24),a(e,r,.24),Q.wall).quad(a(e,r,.24),a(e+1,r,.24),a(e+1,r,i),a(e,r,i),Q.wall,e%2?.86:1).quad(a(e,r*1.09,i),a(e+1,r*1.09,i),a(e+1,r*1.09,1.63),a(e,r*1.09,1.63),Q.ivory).quad(a(e,r*1.09,1.63),a(e+1,r*1.09,1.63),a(e+1,r,1.63),a(e,r,1.63),Q.ivory);let o=(t,n)=>{let i=a(e,r*1.012,n),o=a(e+1,r*1.012,n);return[h_(i[0],o[0],t),n,h_(i[2],o[2],t)]};if(n.quad(o(.3,.55),o(.7,.55),o(.7,1.18),o(.3,1.18),e%3?Q.lamp:Q.glow).tri(o(.3,1.18),o(.7,1.18),o(.5,1.33),Q.lamp),e!==0)for(let n=0;n<4;n++){let i=e=>1.63+Math.sin(e/4*(Math.PI/2))*1.2,o=e=>Math.cos(e/4*(Math.PI/2))*r;t.quad(a(e,o(n),i(n)),a(e+1,o(n),i(n)),a(e+1,o(n+1),i(n+1)),a(e,o(n+1),i(n+1)),Q.deep,(e%2?.85:1.1)+n*.05)}}t.rod([.1,1.85,.15],[.72,2.85,1.5],.2,.27,Q.ivory,7).rod([.7,2.8200000000000003,1.46],[.76,2.92,1.6],.31,.31,Q.sand,7),t.mesh(e),n.mesh(e,x_)},yb=e=>{let t=new Y,n=new Y;_b(t,0,0,.36,.62,1.5,.3,Q.sand,.2),t.box(-.5,0,-.06,.22,1.5,.7,Q.sand).box(.5,0,-.06,.22,1.5,.7,Q.sand).box(0,1.5,0,1.24,.12,.94,Q.ivory),t.box(0,1.62,0,1.12,1.35,.82,Q.sand).box(0,2.97,0,1.2,.1,.9,Q.ivory).box(-.12,3.07,0,.84,.62,.74,Q.sand),t.box(-.36,3.69,0,.34,.3,.7,Q.sand).box(.06,3.69,.1,.26,.14,.5,Q.sand);for(let e of[-.27,.27])n.quad([e-.13,1.9,.418],[e+.13,1.9,.418],[e+.13,2.5,.418],[e-.13,2.5,.418],Q.lamp).tri([e-.13,2.5,.418],[e+.13,2.5,.418],[e,2.68,.418],Q.lamp),t.box(e,1.82,.43,.36,.07,.08,Q.clay);t.mesh(e),n.mesh(e,x_)},bb=e=>{let t=new Y,n=new Y,r=y_(31);t.box(0,0,0,3.5,.2,2,Q.shade).box(0,.2,0,3.2,.08,1.8,Q.ivory),t.quad([-1.5,.28,-.8],[1.5,.28,-.8],[1.5,1.95,-.8],[-1.5,1.95,-.8],Q.dusk),n.quad([-1.42,.34,-.785],[1.42,.34,-.785],[1.42,1.9,-.785],[-1.42,1.9,-.785],0xd98a45);for(let e=0;e<3;e++){let n=.34+e*.52;t.box(0,n-.05,-.64,2.95,.05,.32,Q.clay);for(let e=-1.38;e<1.35;){let i=.06+r()*.08,a=.28+r()*.14;r()>.1&&t.box(e+i/2,n,-.6,i*.9,a,.22,[Q.ivory,Q.deep,Q.leaf,Q.sand,Q.water,Q.bloom][Math.floor(r()*6)]),e+=i}}for(let e of[-1.48,-.5,.5,1.48])t.rod([e,.28,.78],[e,1.95,.78],.075,.06,Q.ivory,6);for(let e of[-1,1])for(let n=0;n<10;n++){let r=(n/10-.5)*3.9,i=((n+1)/10-.5)*3.9,a=e=>e%2?.05:0;t.quad([r,1.88+a(n),e*1.2],[i,1.88+a(n+1),e*1.2],[i,2.75+a(n+1),0],[r,2.75+a(n),0],Q.deep,n%2?.86:1.1)}for(let e of[-1.6,1.6])t.tri([e,1.95,.95],[e,1.95,-.95],[e,2.7,0],Q.wall);t.box(.85,.28,.15,.5,.26,.46,Q.clay).box(1.06,.28,.15,.1,.72,.46,Q.clay).box(.1,.5,.2,.62,.05,.42,Q.ivory).box(.1,.28,.2,.1,.22,.1,Q.shade),t.mesh(e),n.mesh(e,x_)},xb=e=>{let t=new Y,n=new Y;t.box(0,0,0,.98,1.8,.12,Q.night),n.quad([-.41,.12,.064],[.41,.12,.064],[.41,1.68,.064],[-.41,1.68,.064],3103398),[.16,.34,.22,.5,.3,.42,.18,.28,.12].forEach((e,t)=>{let r=-.32+t*.08;n.quad([r-.024,.95-e/2,.07],[r+.024,.95-e/2,.07],[r+.024,.95+e/2,.07],[r-.024,.95+e/2,.07],t<5?Q.glow:8957664)});for(let[e,t]of[[1.52,.5],[1.42,.34],[.38,.6],[.29,.44]])n.quad([-.32,e,.07],[-.32+t,e,.07],[-.32+t,e+.04,.07],[-.32,e+.04,.07],0xb8cdf0);t.mesh(e),n.mesh(e,x_)},Sb=(e,t,n)=>r=>{let i=new Y;_b(i,0,0,0,e,t,.2,n,.24),i.box(-e/2-.1,0,0,.3,.12,.36,Q.shade).box(e/2+.1,0,0,.3,.12,.36,Q.shade),i.mesh(r)},Cb=e=>{let t=new Y,n=new Y;t.box(0,.62,0,1.7,.08,.8,Q.sand);for(let e of[-.75,.75])for(let n of[-.3,.3])t.box(e,0,n,.09,.62,.09,Q.clay);[Q.ivory,Q.water,Q.bloom,Q.leaf,Q.lamp].forEach((e,n)=>{let r=(n-2)*.24,i=-.4+Math.sin(r)*.62,a=.72+Math.cos(r)*.62-.4,o=(e,t)=>[i+e*Math.cos(r)+t*Math.sin(r),a-e*Math.sin(r)+t*Math.cos(r),.06+n*.018];t.quad(o(-.14,-.2),o(.14,-.2),o(.14,.24),o(-.14,.24),e)}),t.box(.48,.7,0,.6,.04,.4,Q.night),t.quad([.18,.74,-.2],[.78,.74,-.2],[.78,1.14,-.32],[.18,1.14,-.32],Q.night),n.quad([.22,.78,-.2],[.74,.78,-.2],[.74,1.1,-.3],[.22,1.1,-.3],0x9cc4f2),t.mesh(e),n.mesh(e,x_)},wb=e=>{let t=new Y,n=e=>.55*Math.sin(e*.9)+.25;for(let e=0;e<22;e++){let r=-3.05+e/22*6.1,i=-3.05+(e+1)/22*6.1,a=e=>e%2?.05:.015;for(let o=0;o<3;o++){let s=(e,t)=>n(t)+(e/3-.5)*1.75;t.quad([s(o,r),a(e+o),r],[s(o+1,r),a(e+o+1),r],[s(o+1,i),a(e+o),i],[s(o,i),a(e+o+1),i],(e*7+o*3)%11?Q.water:Q.foam,.62+(e*5+o*8)%7*.035)}}t.mesh(e)},Tb=e=>{let t=new Y,n=new Y;t.box(0,0,0,2.3,.16,1.5,Q.shade);for(let e of[-1.05,-.35,.35,1.05]){for(let n of[-.65,.65])t.box(e,.16,n,.06,1.1,.06,Q.ivory);t.rod([e,1.26,.65],[e,1.85,0],.035,.035,Q.ivory,4).rod([e,1.26,-.65],[e,1.85,0],.035,.035,Q.ivory,4)}t.rod([-1.08,1.86,0],[1.08,1.86,0],.045,.045,Q.ivory,4).rod([-1.08,1.27,.65],[1.08,1.27,.65],.035,.035,Q.ivory,4),n.quad([-1.02,.18,-.63],[1.02,.18,-.63],[1.02,1.24,-.63],[-1.02,1.24,-.63],0xe0974e).quad([-1.02,1.24,-.63],[1.02,1.24,-.63],[1.02,1.83,-.02],[-1.02,1.83,-.02],Q.lamp),t.mesh(e),n.mesh(e,x_);for(let[t,n]of[[-.7,3],[0,8],[.68,5]]){let r=T_(e,t,.16,.05);r.scale.setScalar(.42),fb(n)(r)}},Eb=e=>{let t=new Y;t.box(0,0,0,.12,.85,.12,Q.clay).box(0,.85,0,.5,.42,.72,Q.ivory).box(0,1.27,0,.56,.06,.78,Q.deep).box(0,1.08,.365,.32,.05,.02,Q.night),t.mesh(e)};db(`The observatory`,`trace`,{sheet:{at:[1.75,.02,1.75],turn:-.14,size:1.05},fennec:{at:[-2.5,0,2.05],turn:.1},lamp:[.2,1.2,1.5]},e=>{e(-2.9,-2.6,hb(5,4.4,2.5,Q.dusk)),e(2.7,-2.7,hb(9,4.8,3.1,Q.night)),e(3.4,-2.1,hb(14,3.2,1.6,Q.deep)),e(-.15,-.9,vb,{size:1.12}),e(-3.9,-1.2,fb(3),{size:1.15}),e(-2.75,-1.75,fb(8),{size:.95}),e(3.3,-.9,fb(6),{size:1.05}),e(4.4,.1,fb(2),{size:.75}),e(-4.2,.9,mb(4)),e(-3.5,1.4,mb(11,Q.moss)),e(4.5,1.2,mb(7)),e(-1.4,1.6,mb(9)),e(-1.75,.95,gb)}),db(`The reading pavilion`,`heart`,{sheet:{at:[3.35,.05,1.15],turn:-.32,size:1.02},fennec:{at:[.75,0,2.05],turn:.05},lamp:[-.9,1.5,.5]},e=>{e(-3.2,-2.75,hb(21,4,2.2,Q.night)),e(2.6,-2.75,hb(26,4.8,2.5,Q.dusk)),e(-.75,-.85,bb,{size:1.18}),e(-3.4,1.35,xb,{turn:.3,size:1.05}),e(2.35,-1.7,pb(4),{size:1.1}),e(3.95,-1,fb(12),{size:.95}),e(-4.2,-.9,pb(7),{size:.95}),e(-1.5,1.9,mb(3)),e(-4.5,1.9,mb(8)),e(1.9,.9,mb(5,Q.moss)),e(4.6,.4,mb(6)),e(1.75,.4,gb,{size:.95})}),db(`The workshop`,`stairs`,{sheet:{at:[.75,.02,1.2],turn:.32,size:1.02},fennec:{at:[-1.35,0,2.2],turn:.2},lamp:[.6,1.4,.7]},e=>{e(-2.6,-2.75,hb(33,5,2.6,Q.dusk)),e(3,-2.75,hb(38,4.2,2,Q.night)),e(-3.1,-1.15,yb,{turn:.22,size:1.1}),e(.1,-.65,Sb(1.5,2.55,Q.wall),{turn:.32}),e(-.18,-1.45,Sb(1.05,2.05,Q.shade),{turn:.32}),e(-.45,-2.2,Sb(.65,1.6,Q.deep),{turn:.32}),e(3.35,.35,Cb,{turn:-.28,size:1.1}),e(3.1,-1.55,fb(9),{size:1.05}),e(4.5,-1.1,fb(15),{size:.7}),e(-4.4,.7,mb(2)),e(-2.3,.9,mb(13)),e(4.5,1.7,mb(7,Q.moss)),e(2.4,1.9,mb(1)),e(-3.4,1.5,gb)}),db(`The garden`,`wings`,{sheet:{at:[.7,2.25,-.1],turn:.12,size:1.12,tilt:.42},fennec:{at:[-2.35,0,1.75],turn:.25},lamp:[-1.8,1.5,.4]},e=>{e(-2.9,-2.8,hb(41,4.6,2.9,Q.night)),e(2.7,-2.8,hb(47,5,2.4,Q.dusk)),e(0,0,wb,{order:1}),e(-3.9,-1.4,fb(3),{size:1.35}),e(-2.4,-1.9,pb(5),{size:1.1}),e(-4.4,.3,fb(8),{size:.85}),e(3,-1.6,fb(6),{size:1.3}),e(4.4,-.6,pb(2),{size:1}),e(2.9,.9,fb(13),{size:.8}),e(-1.5,.5,mb(1)),e(-3.6,1.6,mb(2)),e(1.9,1.9,mb(3)),e(4.2,1.6,mb(4)),e(-1.1,2.4,mb(5,Q.moss)),e(2,-.4,mb(6)),e(-1.9,-.5,gb)}),db(`The greenhouse`,`plane`,{sheet:{at:[1.95,2.25,.9],turn:.75,size:.85,tilt:-.28},fennec:{at:[1.1,0,1.95],turn:.35},lamp:[-.8,1.2,.4]},e=>{e(-2.9,-2.75,hb(51,4.4,2.3,Q.dusk)),e(2.8,-2.75,hb(57,4.6,3,Q.night)),e(-1.05,-.5,Tb,{turn:.16,size:1.35}),e(3,.45,Eb,{turn:-.35,size:1.05}),e(-3.9,-1.2,pb(9),{size:1.2}),e(2.5,-1.7,fb(4),{size:1.2}),e(4.2,-.9,pb(6),{size:.95}),e(-3.6,1.2,mb(8)),e(-2,1.9,mb(9)),e(4.4,1.2,mb(10)),e(2.3,1.8,mb(2,Q.moss)),e(-3,.95,gb)});function e8(e,t=Math.PI/3){let n=Math.cos(t),r=(1+1e-10)*100,i=[new U,new U,new U],a=new U,o=new U,s=new U,c=new U;function l(e){return`${~~(e.x*r)},${~~(e.y*r)},${~~(e.z*r)}`}let u=e.index?e.toNonIndexed():e,d=u.attributes.position,f={};for(let e=0,t=d.count/3;e<t;e++){let t=3*e,n=i[0].fromBufferAttribute(d,t+0),r=i[1].fromBufferAttribute(d,t+1),s=i[2].fromBufferAttribute(d,t+2);a.subVectors(s,r),o.subVectors(n,r);let c=new U().crossVectors(a,o).normalize();for(let e=0;e<3;e++){let t=l(i[e]);t in f||(f[t]=[]),f[t].push(c)}}let p=new no(new Float32Array(d.count*3),3,!1);for(let e=0,t=d.count/3;e<t;e++){let t=3*e,r=i[0].fromBufferAttribute(d,t+0),u=i[1].fromBufferAttribute(d,t+1),m=i[2].fromBufferAttribute(d,t+2);a.subVectors(m,u),o.subVectors(r,u),s.crossVectors(a,o).normalize();for(let e=0;e<3;e++){let r=f[l(i[e])];c.set(0,0,0);for(let e=0,t=r.length;e<t;e++){let t=r[e];s.dot(t)>n&&c.add(t)}c.normalize(),p.setXYZ(t+e,c.x,c.y,c.z)}}return u.setAttribute(`normal`,p),u}var t8=0,n8=1,r8=2;function i8(e,t,n,r,i,a,o,s=t8){let c=y_(t*131+17),l=[];for(let e=0;e<r;e++)l.push({...a(c),size:i*(.75+c()*.6),color:n[Math.floor(c()*n.length)],habit:s});let u=new Ei;u.userData={dabs:l,shade:o},e.add(u)}var a8=(e,t,n,r,i)=>a=>{let o=a()*2-1,s=a()*p_,c=Math.sqrt(1-o*o),l=[c*Math.cos(s),o,c*Math.sin(s)],u=.62+.38*a();return{p:[e+l[0]*r*u,t+l[1]*i*u,n+l[2]*r*u],n:l}},o8=(e,t,n,r=9269084)=>{new Y().rod([0,0,0],[.05,t,0],n,n*.6,r,6).mesh(e)},s8=[9614718,8366205,0xadc78a,7576956],c8=[0x9fae86,9084284,0xb7c09a],l8=[0xe9a9b4,0xf2c4c6,0xdd8fa3,0xf7dcd8],u8=[0xd9704f,0xe59a56,0xc95a49,0xeebb6b],d8=(e,t=s8,n=.9)=>r=>{o8(r,1.25,.11),i8(r,e,t,26,.46,a8(0,1.95,0,n,.82),[[[0,1.95,0],[n*.9,.75,n*.9]]],n8)},f8=e=>t=>{o8(t,.5,.08),i8(t,e,[7181433,6260849,8693636],40,.33,e=>{let t=e(),n=e()*p_,r=.42*Math.sin(Math.PI*Math.min(1,.12+t*.88))**.7;return{p:[Math.cos(n)*r,.45+t*3,Math.sin(n)*r],n:[Math.cos(n),.25,Math.sin(n)]}},[[[0,1.9,0],[.4,1.5,.4]]])},p8=(e,t=s8,n=1)=>r=>i8(r,e,t,9,.3*n,a8(0,.26*n,0,.42*n,.28*n),[],n8),m8=(e,t,n=9,r=.7)=>i=>{let a=y_(e*13+3),o=new Y,s=Array.from({length:n},()=>[(a()-.5)*2*r,.16+a()*.24,(a()-.5)*2*r]);for(let[e,t,n]of s)o.tri([e-.025,0,n],[e+.025,0,n],[e,t,n],8363884);o.mesh(i);let c=0;i8(i,e,t,n,.1,()=>({p:s[c++],n:[0,1,0]}),[],r8)},h8=e=>t=>{let n=y_(e*7+1),r=new Y;for(let e=0;e<8;e++){let t=(n()-.5)*.7,i=(n()-.5)*.5,a=.5+n()*.7,o=(n()-.5)*.4;r.tri([t-.035,0,i],[t+.035,0,i],[t+o,a,i],[9414255,0xa8b67d,8231540][e%3])}r.mesh(t)},g8=(e,t,n,r,i)=>a=>i8(a,e,t,n,r,i,[]),_8=()=>({p:[],c:[],r:[],a:[],w:[]}),v8=()=>({card:_8(),lamp:_8(),line:_8(),dab:{..._8(),n:[],k:[],h:[]},shade:_8()}),y8=nb(new bl({side:2,vertexColors:!0}),`card`),b8=nb(new xa({side:2,vertexColors:!0}),`lamp`),x8=nb(new cc({transparent:!0,depthWrite:!1}),`line`),S8=nb(new bl({side:2,vertexColors:!0}),`dab`),C8=new xa({colorWrite:!1,depthWrite:!1}),w8=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];function T8(e){let t=e.count,n=Int32Array.from({length:t},(e,t)=>t),r=new Map,i=e=>{for(;n[e]!==e;)e=n[e]=n[n[e]];return e};for(let a=0;a<t;a++){let t=(Math.round(e.getX(a)*500)+5e4)*1e10+(Math.round(e.getY(a)*500)+5e4)*1e5+Math.round(e.getZ(a)*500)+5e4,o=r.get(t);o===void 0?r.set(t,a):n[i(a)]=i(o),a%3&&(n[i(a)]=i(a-1))}return Array.from({length:t},(e,t)=>i(t))}function E8(e,t,n={}){e.updateMatrixWorld(!0);let{sway:r=0}=n,i=n.root??e.getWorldPosition(new U),a=new U,o=new U,s=new G,[c,l]=l6(i.x,i.z),u=.3;e.traverse(t=>{if(t instanceof Eo){let n=t.geometry.getAttribute(`position`);for(let r=0;r<n.count;r+=3)u=Math.max(u,a.fromBufferAttribute(n,r).applyMatrix4(t.matrixWorld).y-e.position.y)}for(let n of t.userData.dabs??[])u=Math.max(u,a.set(...n.p).applyMatrix4(t.matrixWorld).y-e.position.y)});let d=n.root?0:i.y,f=(e,t,a=0)=>{e.r.push(i.x,i.z,n.root?i.y:d,u),e.a.push(c,l+.15,r*Math.max(0,t-d)**1.2+a)};e.traverse(e=>{let n=e.userData;if(n.dabs){let r=e.getWorldScale(o).x;for(let i of n.dabs){a.set(...i.p).applyMatrix4(e.matrixWorld);let n=new U(...i.n).transformDirection(e.matrixWorld),o=Math.abs(Math.sin(a.x*12.9+a.y*78.2+a.z*37.7)*43758.5)%1;s.set(i.color);for(let[e,c]of w8)t.dab.p.push(a.x,a.y,a.z),t.dab.c.push(s.r,s.g,s.b),t.dab.n.push(n.x,n.y,n.z),t.dab.k.push(e,c,i.size*r,o),t.dab.h.push(i.habit),f(t.dab,a.y)}for(let[r,a]of n.shade??[]){let n=new gl(1,1).scale(...a).translate(...r).applyMatrix4(e.matrixWorld).getAttribute(`position`);for(let e=0;e<n.count;e++)t.shade.p.push(n.getX(e),n.getY(e),n.getZ(e)),t.shade.w.push(i.x,d,i.z,.3),f(t.shade,d)}}if(!(e instanceof Eo))return;let r=e.material===x_?t.lamp:t.card,c=e.geometry.getAttribute(`position`),l=e.geometry.getAttribute(`color`),u=T8(c),p=new Map;for(let t=0;t<c.count;t++){a.fromBufferAttribute(c,t).applyMatrix4(e.matrixWorld),r.p.push(a.x,a.y,a.z),r.c.push(l.getX(t),l.getY(t),l.getZ(t)),f(r,a.y);let n=p.get(u[t])??[0,0,0,0];n[0]+=a.x,n[1]+=a.y,n[2]+=a.z,n[3]++,p.set(u[t],n)}let m=new Map([...p].map(([e,[n,i,a,o]])=>[e,[n/o,i/o,a/o,Math.min(2.6,Math.max(0,i/o-d)*.62)+Math.abs(Math.sin(n*3.1+i*7.7+a*5.3))%1*.35+(r===t.lamp?.5:0)]]));for(let e=0;e<c.count;e++)r.w.push(...m.get(u[e]));let h=new cl(e.geometry,28).getAttribute(`position`);for(let n=0;n<h.count;n++)a.fromBufferAttribute(h,n).applyMatrix4(e.matrixWorld),t.line.p.push(a.x,a.y,a.z),f(t.line,a.y)})}function ex(e,t=.9){let n=(e,t)=>new ao(e,t),r=new mo().setAttribute(`position`,n(e.p,3));return e.r?.length&&(r.setAttribute(`aRoot`,n(e.r,4)),r.setAttribute(`aPart`,n(e.a,3))),e.w?.length&&r.setAttribute(`aPiece`,n(e.w,4)),e.c?.length&&r.setAttribute(`color`,n(e.c,3)),e.k?(r.setAttribute(`aCorner`,n(e.k,4)),r.setAttribute(`aHabit`,n(e.h,1)),r.setAttribute(`normal`,n(e.n,3))):e.c?.length&&(r=e8(r,t)),r}function tx(e,t){if(t.card.p.length){let n=new Eo(ex(t.card),y8);n.castShadow=n.receiveShadow=!0,n.customDepthMaterial=rb,e.add(n)}if(t.lamp.p.length&&e.add(new Eo(ex(t.lamp),b8)),t.dab.p.length){let n=new Eo(ex(t.dab),S8);n.receiveShadow=!0,e.add(n)}if(t.shade.p.length){let n=new Eo(ex(t.shade),C8);n.castShadow=!0,n.customDepthMaterial=rb,e.add(n)}if(t.line.p.length){let n=new bc(ex(t.line),x8);n.renderOrder=2,e.add(n)}}function nx(e,t,n,r=0,i=1){let a=T_(e,n.x,n.y,n.z),o=new xs,s=v8();return t(o),E8(o,s,{root:n}),tx(a,s),a.rotation.y=r,a.scale.setScalar(i),a}var $={lime:0xf6efe0,chalk:0xe9e3d8,clay:0xd98f72,tile:0xcf7f63,blue:8232132,deep:6125736,sage:0x9dbd98,plum:0xa893bf,straw:0xe6c987,rose:0xe3a59d,wood:0xa57f62,gold:0xe3b04b,stone:0xcfc9bd,iron:7174021,ink:4938595,coral:0xe5836b},rx=0xffd98f,ix=(e,t)=>n=>{let r=y_(e*97+5),i=new Y,a=new Y,o=1.15+r()*.4,s=1+r()*.25,c=.85+r()*.45,l=.55+r()*.2,u=t.wall??$.lime,d=.14;i.box(0,0,0,o,c,s,u);for(let e of[-o/2,o/2])i.tri([e,c,s/2],[e,c,-s/2],[e,c+l-.05,0],u,.94);for(let e of[-1,1]){let n=(t,n)=>[n,c-.1+t,e*(s/2+d)],r=(e,t)=>[t,c+l+e,0],a=o/2+d;if(t.book){i.quad(n(0,-a),n(0,a),r(0,a),r(0,-a),0xfbf4e2).quad(n(.15,-a-.06),n(.15,a+.06),r(.17,a+.06),r(.17,-a-.06),t.roof),i.quad(n(0,-a),n(0,a),n(.15,a),n(.15,-a),0xf3e8cf);for(let e of[-a,a])i.quad(n(0,e),r(0,e),r(.17,e),n(.15,e),0xf0e4ca);i.quad([-a*.5,c+l*.62,e*(s/2+d)*.42],[a*.5,c+l*.62,e*(s/2+d)*.42],[a*.5,c+l*.78,e*(s/2+d)*.27],[-a*.5,c+l*.78,e*(s/2+d)*.27],$.gold)}else i.quad(n(0,-a),n(0,a),r(0,a),r(0,-a),t.roof,e>0?1.05:.94)}i.quad([-.14,0,s/2+.012],[.14,0,s/2+.012],[.14,.5,s/2+.012],[-.14,.5,s/2+.012],t.door??$.blue);for(let e of[-o*.33,o*.33])a.quad([e-.11,c*.44,s/2+.014],[e+.11,c*.44,s/2+.014],[e+.11,c*.8,s/2+.014],[e-.11,c*.8,s/2+.014],rx);if(t.stack)for(let e=0;e<t.stack;e++)i.box(o*.3,c+l*.4+e*.24,-.14,.24,.2,.24,[$.sage,$.straw,$.coral,$.clay][Math.min(3,e)]);else i.box(o*.28,c+l*.35,-.12,.18,l*.95,.18,$.stone);t.dial!==void 0&&ax(i,[0,c+.12,s/2+d+.06],.3,t.dial),i.mesh(n),a.mesh(n,x_)};function ax(e,[t,n,r],i,a,o=!0){for(let a=0;a<14;a++){let o=a/14*p_,s=(a+1)/14*p_,c=(e,i,a)=>[t+Math.cos(e)*i,n+Math.sin(e)*i,r+a];e.tri([t,n,r+.02],c(o,i,.02),c(s,i,.02),0xfdf9ee).quad(c(o,i,0),c(s,i,0),c(s,i*1.16,.03),c(o,i*1.16,.03),$.iron)}for(let a=0;a<=6;a++){let o=Math.PI*(1.15-a/6*1.3);e.quad([t+Math.cos(o)*i*.74,n+Math.sin(o)*i*.74-.012,r+.03],[t+Math.cos(o)*i*.93,n+Math.sin(o)*i*.93-.012,r+.03],[t+Math.cos(o)*i*.93,n+Math.sin(o)*i*.93+.012,r+.03],[t+Math.cos(o)*i*.74,n+Math.sin(o)*i*.74+.012,r+.03],a>4?$.coral:$.ink)}if(o){let o=Math.PI*(1.15-a*1.3);e.tri([t+Math.sin(o)*.03,n-Math.cos(o)*.03,r+.045],[t-Math.sin(o)*.03,n+Math.cos(o)*.03,r+.045],[t+Math.cos(o)*i*.8,n+Math.sin(o)*i*.8,r+.045],$.coral)}}var ox={0:`abcdef`,1:`bc`,2:`abdeg`,3:`abcdg`,4:`bcfg`,5:`acdfg`,6:`acdefg`,7:`abc`,8:`abcdefg`,9:`abcdfg`};function sx(e,t,n,r,i,a,o){let s=a*.52,c=a*.12,l=(t,r,i,a)=>e.quad(n(t,r),n(i,r),n(i,a),n(t,a),o);for(let e of ox[t])e===`a`&&l(r,i+a-c,r+s,i+a),e===`g`&&l(r,i+a/2-c/2,r+s,i+a/2+c/2),e===`d`&&l(r,i,r+s,i+c),e===`f`&&l(r,i+a/2,r+c,i+a),e===`b`&&l(r+s-c,i+a/2,r+s,i+a),e===`e`&&l(r,i,r+c,i+a/2),e===`c`&&l(r+s-c,i,r+s,i+a/2)}var cx=e=>{let t=new Y,n=new Y;t.box(0,0,0,1.15,.3,1.15,$.stone).box(0,.3,0,.9,2.5,.9,$.lime).box(0,2.8,0,1.15,.14,1.15,$.wood).box(0,2.94,0,.95,1.05,.95,$.lime),t.rod([0,3.99,0],[0,4.85,0],.8,.02,$.deep,4),ax(t,[0,3.46,.49],.4,0,!1);for(let e of[.9,1.8])n.quad([-.12,e,.462],[.12,e,.462],[.12,e+.45,.462],[-.12,e+.45,.462],rx);t.mesh(e),n.mesh(e,x_)},lx=e=>{new Y().tri([-.045,-.08,0],[.045,-.08,0],[0,.36,0],$.coral).mesh(e)},ux=[.35,.42,.38,.8,1.45,1.2,1.7,1.35,.8,.5,.4,.45,.36],dx=g8(4,[8825716,0x9cbb7c,7576429],150,.24,e=>{let t=e()*12,n=Math.min(11,Math.floor(t)),r=ux[n]+(ux[n+1]-ux[n])*(t-n);return{p:[(t/12-.5)*5.4,.12+Math.sqrt(e())*r,(e()-.5)*.45],n:[0,.6,.8]}}),fx=e=>{new Y().rod([0,0,0],[0,2.3,0],.74,.44,$.lime,10).rod([0,2.3,0],[0,2.95,0],.56,.02,$.deep,10).rod([0,2.35,.3],[0,2.35,.72],.06,.06,$.wood,5).quad([-.17,0,.72],[.17,0,.72],[.15,.62,.66],[-.15,.62,.66],$.blue).mesh(e)},px=e=>{let t=new Y;for(let e=0;e<4;e++){let n=e/4*p_,r=(e,t,r)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n),r];t.quad(r(-.03,0,0),r(.03,0,0),r(.03,1.55,0),r(-.03,1.55,0),$.wood).quad(r(.04,.35,0),r(.42,.35,.08),r(.42,1.5,.02),r(.04,1.5,-.05),$.lime)}t.mesh(e)},mx=(e,t)=>n=>{let r=new Y,i=e=>2.1-Math.sin(e*Math.PI)*.5,a=e=>(e-.5)*t,o=[$.coral,$.blue,$.straw,$.sage,$.plum];for(let e of[-1,1])r.rod([e*t/2,0,0],[e*t/2,2.2,0],.05,.04,$.wood,5);for(let e=0;e<24;e++)r.rod([a(e/24),i(e/24),0],[a((e+1)/24),i((e+1)/24),0],.012,.012,$.ink,3);for(let t=0;t<e;t++){let n=(t+.8)/(e+.6),s=.5/e;r.tri([a(n-s*.8),i(n),0],[a(n+s*.8),i(n),0],[a(n),i(n)-.34,.03],o[t%5])}r.mesh(n)},hx=e=>t=>{let n=new Y;for(let[t,r]of e){n.rod([t,0,r],[t,1.9,r],.045,.035,$.wood,5).box(t,1.8,r,.4,.06,.06,$.wood);for(let e=0;e<8;e++){let i=e=>[t*e,1.86+(1-e)*.7-Math.sin(e*Math.PI)*.35,r*e];n.rod(i(e/8),i((e+1)/8),.013,.013,$.ink,3)}}n.mesh(t)},gx=(e,t)=>n=>{let r=y_(e),i=new Y,a=0;for(let e=0;e<t;e++){let t=.24+r()*.14,n=1.5-e*.12+r()*.2,o=(r()-.5)*.2,s=[$.deep,$.coral,$.sage,$.straw,$.plum][Math.floor(r()*5)];i.box(o,a,0,n,.05,1.1,s).box(o+.04,a+.05,0,n-.1,t-.1,1.02,0xfaf2de).box(o,a+t-.05,0,n,.05,1.1,s).box(o-n/2+.03,a,0,.06,t,1.1,s),a+=t}i.mesh(n)},_x=e=>{let t=new Y;t.box(0,0,0,.8,.42,.7,$.wood).rod([0,.42,0],[0,.47,0],.3,.3,$.ink,12).rod([.2,.45,-.1],[.1,1,-.15],.05,.07,$.gold,6);let n=(e,t)=>{let n=.08+.62*e**1.7,r=e*.85;return[.1-r*.5+Math.cos(t)*n*.9,1+r*.55+Math.sin(t)*n,-.15+r+Math.cos(t)*n*.4]};for(let e=0;e<4;e++)for(let r=0;r<9;r++)t.quad(n(e/4,r/9*p_),n(e/4,(r+1)/9*p_),n((e+1)/4,(r+1)/9*p_),n((e+1)/4,r/9*p_),e===3?0xf0cd84:$.gold);t.mesh(e)},vx=(e,t)=>n=>{let r=new Y,i=(e,t=1)=>[Math.cos(e/16*p_)*.62*t,Math.sin(e/16*p_)*.4*t,0];for(let t=0;t<16;t++)e===null?r.quad(i(t),i(t+1),i(t+1,.88),i(t,.88),0xa9aeb5):r.tri([0,0,0],i(t),i(t+1),e);r.tri([-.3,-.32,0],[-.08,-.38,0],[-.42,-.68,0],e??0xa9aeb5);for(let e=0;e<t;e++)for(let t of[-.015,.015])r.quad([-.36,.13-e*.16,t],[.36-e%2*.2,.13-e*.16,t],[.36-e%2*.2,.19-e*.16,t],[-.36,.19-e*.16,t],0xfffaf0);r.mesh(n)},yx=e=>{let t=new Y,n=new Y;t.box(0,0,0,2.5,.22,1.5,$.stone);let r=(e,t,n=.02)=>[e,.22+t*1.85,.66-t*.85+n];t.quad(r(-1.15,0,0),r(1.15,0,0),r(1.15,1,0),r(-1.15,1,0),$.lime).quad([-1.15,.22,-.65],[1.15,.22,-.65],r(1.15,1,0),r(-1.15,1,0),$.chalk);for(let e of[-1.15,1.15])t.tri(r(e,0,0),[e,.22,-.65],r(e,1,0),$.chalk);t.quad(r(-.92,.12),r(.5,.12),r(.5,.92),r(-.92,.92),0xc2d4bd),[...`120`].forEach((e,n)=>sx(t,e,(e,t)=>r(e,t,.05),-.78+n*.4,.55,.3,$.ink)),[...`80`].forEach((e,n)=>sx(t,e,(e,t)=>r(e,t,.05),-.38+n*.4,.17,.3,$.ink));for(let e of[.3,.68])t.quad(r(.68,e,.04),r(.98,e,.04),r(.98,e+.18,.04),r(.68,e+.18,.04),e>.5?$.coral:$.blue);t.mesh(e),n.mesh(e,x_)},bx=e=>{let t=new Y;for(let e=0;e<3;e++){let n=e/3*p_+.5;t.rod([Math.cos(n)*.5,0,Math.sin(n)*.5],[0,1.25,0],.045,.035,$.wood,5)}t.box(0,1.25,0,.72,.5,.42,$.ink).box(.15,1.75,0,.26,.12,.25,$.ink).rod([0,1.5,-.2],[0,1.5,-.55],.19,.22,$.iron,10).rod([0,1.5,-.55],[0,1.5,-.56],.17,0,0xbcd6e4,10),t.mesh(e)},xx=g8(9,l8,90,.2,e=>{let t=e()*p_,n=Math.sqrt(e()),r=Math.sin(t)**3,i=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16;return{p:[r*n*1.05,1.55+i*n*1.05,(e()-.5)*.35],n:[r*.5,i*.5+.3,.8]}}),Sx=e=>{new Y().rod([0,0,0],[0,.7,0],.09,.06,$.wood,6).mesh(e),xx(e)},Cx=(e,t)=>n=>{let r=new Y;r.box(0,0,0,.78,1.12,.2,$.lime),sx(r,e,(e,t)=>[e,t,.115],-.2,.2,.76,t),r.mesh(n)},wx=e=>{let t=new Y,n=e=>[0,e,Math.sin(e*2.2)*.12];for(let e=0;e<6;e++){let r=n(e*.28),i=n((e+1)*.28);t.quad([-.42,r[1],r[2]],[.42,r[1],r[2]],[.42,i[1],i[2]],[-.42,i[1],i[2]],0xfffbf0)}for(let e=0;e<3;e++){let r=.45+e*.36,i=n(r)[2]+.02;t.quad([-.02,r,i],[.3,r,i],[.3,r+.07,i],[-.02,r+.07,i],$.iron).tri([-.3,r+.06,i],[-.22,r-.03,i],[-.21,r+.03,i],$.sage).tri([-.22,r-.03,i],[-.08,r+.17,i],[-.21,r+.05,i],$.sage)}t.mesh(e)},Tx=(e,t,n,r)=>i=>{Sb(e,t,n)(i);let a=new Y,o=2.1;for(let n of[-1,1]){a.box(n*(e/2+.25+o/2),0,0,o,t*.55,.34,$.straw);for(let r=0;r<4;r++)a.box(n*(e/2+.5+r*.55),t*.55,0,.28,.2,.34,$.straw)}Ex(a,[0,t+.62,.05],r),a.mesh(i)};function Ex(e,[t,n,r],i){for(let a=0;a<12;a++){let o=(e,i,a)=>[t+Math.cos(e/12*p_)*i,n+Math.sin(e/12*p_)*i,r+a];for(let s of[-.05,.05])e.tri([t,n,r+s],o(a,i,s),o(a+1,i,s),$.gold,a%2?1.05:.95).tri([t,n,r+s*1.3],o(a,i*.6,s*1.3),o(a+1,i*.6,s*1.3),0xf3d489);e.quad(o(a,i,-.05),o(a+1,i,-.05),o(a+1,i,.05),o(a,i,.05),0xb9893a)}}var e5=e=>{let t=new Y,n=new Y;t.box(0,0,0,.8,1.35,.8,$.deep).rod([0,1.35,0],[0,1.9,0],.72,.02,$.clay,4).box(0,0,.5,.95,.62,.22,$.wood),n.quad([-.25,.7,.405],[.25,.7,.405],[.25,1.15,.405],[-.25,1.15,.405],rx),t.mesh(e),n.mesh(e,x_)},t5=e=>{let t=new Y,n=.86,r=0;for(let e=-2;e<=2;e++)for(let i=Math.max(-2,-e-2);i<=Math.min(2,-e+2);i++){let a=n*1.74*(e+i/2),o=n*1.5*i,s=`rrgrroocrrgogrrcroggrrr`[r++%23],c=s===`o`?.05:.13,l={r:0xd98b69,g:0x9dbd7e,o:9420242,c:0xd8d2c8}[s],u=(e,t)=>[a+Math.sin(e/6*p_)*n*.94,t,o+Math.cos(e/6*p_)*n*.94];for(let e=0;e<6;e++)t.tri([a,c,o],u(e,c),u(e+1,c),l,e%2?1:1.04).quad(u(e,0),u(e+1,0),u(e+1,c),u(e,c),0xb9714f);if(s===`c`)for(let[e,n,r]of[[-.25,0,.7],[.2,.15,.95],[.05,-.3,.5]])t.box(a+e,c,o+n,.24,r,.24,$.chalk);s===`g`&&t.rod([a,c,o],[a,c+.75,o],.32,.01,8366188,6).rod([a+.38,c,o+.2],[a+.38,c+.5,o+.2],.22,.01,9615482,6)}t.mesh(e)},n5=e=>t=>{let n=new Y,r=new Y,i=(t,n)=>{let r=t/10*p_,i=n/4*(Math.PI/2);return[Math.cos(r)*Math.cos(i)*e,.2+Math.sin(i)*e,Math.sin(r)*Math.cos(i)*e]};n.rod([0,0,0],[0,.2,0],e*1.08,e*1.02,$.chalk,10);for(let e=0;e<4;e++)for(let t=0;t<10;t++)(e===0&&t%2?r:n).quad(i(t,e),i(t+1,e),i(t+1,e+1),i(t,e+1),e===0&&t%2?rx:t%2?0xd4e4e8:0xbfd8e0);n.mesh(t),r.mesh(t,x_)},r5=e=>{let t=new Y;t.rod([0,.45,0],[0,1.9,0],.3,.32,$.lime,9).rod([0,1.9,0],[0,2.75,0],.32,.02,$.coral,9).rod([0,.2,0],[0,.45,0],.24,.18,$.iron,8);for(let e=0;e<3;e++){let n=e/3*p_+.4,r=Math.cos(n),i=Math.sin(n);t.tri([r*.28,1,i*.28],[r*.75,0,i*.75],[r*.28,.45,i*.28],$.coral)}t.mesh(e)},i5=e=>{let t=new Y().rod([0,0,0],[0,.18,0],.7,.58,$.wood,10).rod([0,.18,0],[0,.75,0],.1,.07,$.gold,6);for(let e=0;e<14;e++){let n=e=>{let t=e/14*Math.PI-Math.PI/2;return[Math.cos(t)*1.02,1.7+Math.sin(t)*1.02,0]};t.rod(n(e),n(e+1),.035,.035,$.gold,4)}t.mesh(e)},a5=e=>{let t=new Y,n=y_(8),r=(e,t)=>{let n=e/14*p_,r=t/9*Math.PI;return[Math.sin(r)*Math.cos(n)*.88,Math.cos(r)*.88,Math.sin(r)*Math.sin(n)*.88]};for(let e=0;e<9;e++)for(let i=0;i<14;i++)t.quad(r(i,e+1),r(i+1,e+1),r(i+1,e),r(i,e),e===0||e===8?0xf4ebe0:n()>.88?0x9dbd7e:n()>.9?9420242:[0xd99a7c,0xcf8260,0xe3ae90][Math.floor(n()*3)]);t.mesh(e)};function o5(e,t,n,r,i=.46,a=.66){let o=(e,n,r=0)=>{let i=new U(e,n,r).applyMatrix4(t);return[i.x,i.y,i.z]};e.quad(o(-i/2,0),o(i/2,0),o(i/2,a),o(-i/2,a),0xfffaf0);for(let t of[-.012,.012])e.quad(o(-i*.4,a*.07,t),o(i*.4,a*.07,t),o(i*.4,a*.93,t),o(-i*.4,a*.93,t),n);r!==null&&e.quad(o(0,a*.28,.02),o(i*.22,a*.5,.02),o(0,a*.72,.02),o(-i*.22,a*.5,.02),r)}var s5=e=>{let t=new Y;t.rod([0,0,0],[0,.85,0],.16,.1,$.wood,7).rod([0,.85,0],[0,.97,0],1.35,1.35,$.wood,16).rod([0,.97,0],[0,.985,0],1.22,1.22,8826258,16);for(let e=0;e<5;e++)o5(t,new Er().makeRotationZ((2-e)*.26).setPosition((e-2)*.24,1-Math.abs(e-2)*.05,.62+e*.012),e===2?0xfffaf0:$.deep,e===2?$.coral:$.blue,.5,.74);for(let e=0;e<3;e++)for(let n=0;n<3-e;n++)for(let r of[-1,1]){let i=new Er().makeRotationZ(r*.32).setPosition((n-(2-e)/2)*.46+r*.11,.99+e*.6,-.4);o5(t,i,r>0?$.rose:$.blue,0xfffaf0,.02,.62),o5(t,i.clone().multiply(new Er().makeRotationY(Math.PI/2)),r>0?$.rose:$.blue,null,.42,.62)}t.mesh(e)},c5=e=>{let t=new Y,n=2.9,r=2.3;for(let e of[-1,1]){t.box(e*n/2,0,0,3.02,.09,4.84,$.deep);for(let i=0;i<6;i++){let a=e=>.16+.26*Math.sin(Math.min(1,e*1.15)*Math.PI)**.8*(1-e*.6),o=i/6,s=(i+1)/6;t.quad([e*o*n,a(o),r],[e*s*n,a(s),r],[e*s*n,a(s),-2.3],[e*o*n,a(o),-2.3],0xfcf5e4,1-i*.008).quad([e*o*n,.09,r],[e*s*n,.09,r],[e*s*n,a(s),r],[e*o*n,a(o),r],0xeadfc8)}}t.mesh(e)},l5=e=>{let t=new Y;t.rod([0,0,0],[.1,1.5,0],.17,.11,9267802,7);for(let[e,n,r]of[[-1,2.3,.1],[.9,2.5,-.2],[.1,2.9,.3]])t.rod([.1,1.45,0],[e,n,r],.09,.04,9267802,5);t.mesh(e),g8(21,u8,46,.42,e=>{let t=e()*2-1,n=e()*p_,r=Math.sqrt(1-t*t);return{p:[r*Math.cos(n)*1.55,2.65+t*.75,r*Math.sin(n)*1.1],n:[r*Math.cos(n),t,r*Math.sin(n)]}})(e)},u5=e=>{let t=new Y;for(let e=0;e<7;e++)t.box(0,0,-e*.26,.85,.24+e*.24,.26,e%2?$.coral:0xeb9a82);t.mesh(e)},d5=e=>{let t=new Y,n=new Y;for(let e=0;e<12;e++){let t=(e,t)=>{let n=-.55+e/12*(Math.PI+1.1)+Math.PI/2,r=Math.sin(e/12*Math.PI);return[Math.cos(n)*.55+(t?.36*r:0),Math.sin(n)*.55,0]};n.quad(t(e,!1),t(e+1,!1),t(e+1,!0),t(e,!0),0xffe7a6)}t.rod([0,.5,0],[0,1.6,0],.012,.012,$.ink,3),t.mesh(e),n.mesh(e,x_)},f5=e=>{let t=new Y,n=new Y;t.rod([0,0,0],[0,.35,0],.9,.74,$.stone,10);for(let e=0;e<4;e++)t.rod([0,.35+e*.65,0],[0,1+e*.65,0],.6-e*.07,.53-e*.07,e%2?$.deep:$.lime,10);t.rod([0,2.95,0],[0,3.05,0],.5,.5,$.wood,10).rod([0,3.5,0],[0,3.95,0],.46,.02,$.deep,10),n.rod([0,3.05,0],[0,3.5,0],.29,.29,0xffe2a3,8),t.mesh(e),n.mesh(e,x_)},p5=e=>{let t=new Y,n=5595258;for(let e=0;e<12;e++){let r=e=>[Math.cos(e/12*p_)*.33,1.42+Math.sin(e/12*p_)*.46,0];t.tri([0,1.42,0],r(e),r(e+1),n)}t.quad([-.06,0,0],[.06,0,0],[.05,1.05,0],[-.05,1.05,0],n).tri([-.3,0,0],[.3,0,0],[0,.22,0],n),t.mesh(e)},m5=e=>{let t=new Y;t.tri([0,.8,0],[-.55,.1,.05],[0,.1,.16],$.rose).tri([0,.8,0],[.55,.1,.05],[0,.1,.16],$.straw).tri([0,-.8,0],[-.55,.1,.05],[0,.1,.16],$.blue).tri([0,-.8,0],[.55,.1,.05],[0,.1,.16],$.sage);for(let e=0;e<4;e++)t.tri([-.12,-1-e*.28,0],[.12,-1.1-e*.28,0],[0,-.92-e*.28,0],e%2?$.rose:$.straw);t.mesh(e)},h5=e=>{let t=new Y;for(let e of[-1,1])t.rod([e*2,0,0],[e*2,1.7,0],.05,.04,$.wood,5);t.rod([-2,1.62,0],[2,1.62,0],.012,.012,$.ink,3);for(let e=0;e<5;e++){let n=-1.5+e*.75;t.quad([n-.26,.85,.06],[n+.26,.88,.1],[n+.26,1.6,0],[n-.26,1.6,0],0xfffaf0);for(let r=0;r<3;r++)t.quad([n-.18,1.42-r*.14,.05],[n+.18-r%2*.1,1.42-r*.14,.055],[n+.18-r%2*.1,1.46-r*.14,.05],[n-.18,1.46-r*.14,.045],[$.blue,$.coral,$.sage,$.plum,$.straw][e])}t.mesh(e)},g5=()=>e=>{let t=new Y;t.box(0,0,0,2.2,.16,.6,0xa98468);for(let e=0;e<6;e++){let n=-.9+e*.36,r=.12+e*.075;t.rod([n,.16,0],[n,.16+r,0],.02,.015,8366188,4).tri([n,.16+r*.6,0],[n+.16,.2+r,.05],[n,.16+r,0],0x9dbd7e).tri([n,.16+r*.6,0],[n-.16,.2+r,.05],[n,.16+r,0],9417588)}t.mesh(e)},_5=e=>{new Y().tri([0,0,.55],[-.36,.06,-.4],[0,0,-.4],0xfffaf0).tri([0,0,.55],[.36,.06,-.4],[0,0,-.4],0xf3ead8).tri([0,0,.55],[0,-.16,-.4],[0,0,-.4],$.coral).mesh(e)},v5=e=>{let t=new Y;for(let e of[-.45,.45])t.box(e,0,0,.13,1.8,.13,$.wood);t.box(0,1.8,0,1.25,.12,.3,$.wood),[[-.24,.2],[.06,.15],[.28,.11]].forEach(([e,n])=>t.rod([e,1.75,0],[e,1.7-n*2.2,0],n*.4,n,$.gold,9)),t.mesh(e)},y5=e=>{let t=new Y;for(let e=0;e<10;e++){let n=(e,t)=>{let n=e/10;return[(n-.5)*10,.1+Math.sin(n*Math.PI)*2.1,t]};t.quad(n(e,.5),n(e+1,.5),n(e+1,-.5),n(e,-.5),$.wood);for(let r of[-.5,.5]){let i=n(e,r),a=n(e+1,r);t.rod([i[0],i[1],r],[i[0],i[1]+.42,r],.035,.035,$.lime,4).rod([i[0],i[1]+.42,r],[a[0],a[1]+.42,r],.03,.03,$.lime,4)}}t.mesh(e)},b5=e=>{let t=new Y;for(let e=0;e<7;e++)t.box(-1.5+e*.5,.02,0,.44,.08,1.1,$.wood);for(let e of[-1.4,0])for(let n of[-.5,.5])t.box(e,-.9,n,.1,1.25,.1,$.wood);t.mesh(e)},x5={books:{make:gx(21,7),pin:2.3,room:.9,fold:`book`,size:1.1},camera:{make:bx,pin:2.2,room:.8,fold:`flat`,size:1.1},cards:{make:s5,pin:3.2,room:1.3,fold:`fan`,size:1.1},chart:{make:e=>{cx(e);let t=new xs;t.position.set(0,3.29,.51),t.rotation.z=-.5,lx(t),e.add(t)},pin:4.6,room:.9,fold:`trace`},dome:{make:n5(1.2),pin:2.1,room:1.2,fold:`globe`},drop:{make:e=>{let t=new Y,n=new Y;t.box(0,0,0,2.1,.16,1.7,$.wood).box(0,.16,-.62,1.9,1.95,.1,$.lime);for(let e of[-1,1])t.box(e,.16,-.62,.1,2.05,.16,$.wood);t.box(0,2.11,-.62,2.1,.1,.16,$.wood);let r=e=>{let t=e/28*p_;return[Math.sin(t)**3*.66,1.2+(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16*.64,-.555]};for(let e=0;e<28;e++)t.tri([0,1.2,-.555],r(e+1),r(e),7300208);t.rod([.5,.16,.2],[.5,.56,.2],.025,.025,$.iron,5);let i=[.02,.2,.29,.3,.24,.14,.05,0];i.slice(1).forEach((e,n)=>t.rod([.5,.52+n*.115,.2],[.5,.52+(n+1)*.115,.2],i[n],e,0xc9402f,10)),t.rod([-.62,.16,.55],[-.62,.52,.55],.15,.05,$.iron,8).rod([-.62,.62,.72],[-.5,.68,.42],.1,.2,$.deep,9),n.rod([-.5,.68,.42],[-.49,.685,.4],.18,.1,rx,9),t.mesh(e),n.mesh(e,x_)},pin:2.9,room:1.15,fold:`flat`,size:1.1},game:{make:e=>{let t=new Y;t.box(0,.1,0,1.5,2.5,.16,$.deep).rod([0,.1,-.1],[0,0,-.5],.06,.06,$.iron,5),((e,n,r,i,a,o)=>t.quad([e,n,a],[.66,n,a],[.66,2.44,a],[e,2.44,a],o))(-.66,.3,1.32,2.14,.09,0xf4f0e2);let n=[[$.coral,`3`],[$.sage,`2`],[$.straw,`4`],[$.plum,`5`],[$.straw,`1`],[$.plum,`6`],null,[$.coral,`2`],[$.sage,`4`],null,null,null],r=(e,n,r,i)=>{t.box(e+.15,n,.13,.29,.29,.08,r),sx(t,i,(e,t)=>[e,t,.18],e+.1,n+.06,.18,0xfffaf0)};n.forEach((e,t)=>e&&r(-.64+t%4*.325,.33+Math.floor(t/4)*.32,e[0],e[1])),r(.01,1.72,$.blue,`7`),t.mesh(e)},pin:3,room:.95,fold:`fan`},gate:{make:Tx(1.1,2.1,$.plum,.31),pin:3.3,room:1.4,fold:`stairs`},horn:{make:_x,pin:2.7,room:.9,fold:`fan`,size:1.2},houses:{make:e=>{let t=new Y,n=new Y;t.box(0,0,0,2.5,.16,2,$.chalk);for(let[e,r,i,a,o]of[[-.75,-.45,.75,$.deep,8825302],[.05,-.6,1.15,$.coral,0xe7a3b6],[.8,-.4,.6,$.straw,0xecc968]]){t.box(e,.16,r,.5,i,.5,$.lime).rod([e,.16+i,r],[e,.56+i,r],.42,.02,a,4),n.quad([e-.08,.16+i*.5,r+.256],[e+.08,.16+i*.5,r+.256],[e+.08,.36+i*.5,r+.256],[e-.08,.36+i*.5,r+.256],rx);let s=Math.min(.96,r+.28+i*1.15),c=e*.28;t.quad([e-.25,.175,r+.26],[e+.25,.175,r+.26],[e+.25+c,.175,s-.16],[e-.25+c,.175,s-.16],o).tri([e-.25+c,.175,s-.16],[e+.25+c,.175,s-.16],[e+c*1.2,.175,s],o)}t.rod([1.1,.16,-.85],[1.1,2.3,-.85],.04,.03,$.iron,5).rod([1.1,2.3,-.85],[.05,2.5,-.75],.03,.025,$.iron,5).rod([.05,2.5,-.75],[.05,2.3,-.75],.04,.2,$.iron,8),n.rod([.05,2.3,-.75],[.05,2.2,-.75],.16,.08,rx,8),t.mesh(e),n.mesh(e,x_)},pin:3.1,room:1.35,fold:`flat`},lighthouse:{make:f5,pin:4.6,room:1,fold:`flat`,size:1.05},maze:{make:e=>{let t=new Y,n=new Y,r=.44,i=.62,a=Math.cos(i),o=Math.sin(i),s=(e,t,n)=>[(e-3)*r,.28+t*r*o+n*a,(2-t)*r*a+n*o],c=(e,n,r,i,a,o,c)=>{let l=[[e,n],[e+r,n],[e+r,n+i],[e,n+i]],u=(e,t)=>s(l[e%4][0],l[e%4][1],t);t.quad(u(0,o),u(1,o),u(2,o),u(3,o),c,1.05);for(let e=0;e<4;e++)t.quad(u(e,a),u(e+1,a),u(e+1,o),u(e,o),c,e%2?.86:.93)};c(-.22,-.22,6.44,4.44,-.14,0,$.wood),c(-.1,-.1,6.2,4.2,0,.02,0xf4f0e2);for(let e of[.2,5.8]){let n=s(e,4,-.1);t.rod([n[0],0,n[2]-.1],n,.07,.07,$.wood,5)}let l=[[0,0],[1,0],[1,1],[1,2],[0,2],[0,3],[1,3],[2,3],[2,2],[2,1],[3,1],[3,0],[4,0],[5,0],[5,1],[4,1],[4,2],[4,3],[5,3]],u=(e,t)=>[e,t].map(String).sort().join(`|`),d=new Set(l.slice(1).map((e,t)=>u(l[t],e)));for(let[e,t]of[[[0,1],[0,0]],[[2,0],[2,1]],[[3,2],[3,1]],[[3,3],[3,2]],[[5,2],[5,3]]])d.add(u(e,t));let f=.16,p=(e,t,n,r)=>c(e-f/2,t-f/2,n+f,r+f,.02,.24,(e*3+t*5)%2?$.sage:8825734);p(0,0,6,0),p(0,4,6,0),p(0,0,0,4),p(6,0,0,4);for(let e=0;e<6;e++)for(let t=0;t<4;t++)e+1<6&&!d.has(u([e,t],[e+1,t]))&&p(e+1,t,0,1),t+1<4&&!d.has(u([e,t],[e,t+1]))&&p(e,t+1,1,0);l.slice(1).forEach((e,t)=>{let n=l[t],r=Math.min(e[0],n[0])+.43,i=Math.min(e[1],n[1])+.43;c(r,i,Math.abs(e[0]-n[0])+.14,Math.abs(e[1]-n[1])+.14,.02,.07,$.coral)}),c(.2,.26,.5,.48,.02,.42,$.deep),c(.7,.4,.1,.2,.1,.32,$.gold);let m=s(5.5,3.5,.02),h=s(5.5,3.5,.34);t.rod(m,h,.13,.13,$.iron,7);let[g,_,v]=h;n.rod([g,_,v],[g,_+.26,v],.13,.3,rx,9).rod([g,_+.26,v],[g,_+.5,v],.3,.2,rx,9).rod([g,_+.5,v],[g,_+.6,v],.2,.02,rx,9),t.mesh(e),n.mesh(e,x_)},pin:2.7,room:1.15,fold:`trace`},monitor:{make:yx,pin:2.7,room:1.4,fold:`heart`},phone:{make:xb,pin:2.5,room:.8,fold:`fan`},rocket:{make:r5,pin:3.6,room:.8,fold:`plane`,size:1.2},tower:{make:yb,pin:4.2,room:1.2,fold:`stairs`},workbench:{make:Cb,pin:2.4,room:1.2,fold:`plane`}};function S5(e,t=[]){let n=[],r=[],i=[],a=[],o=[],s=e=>Z.uTown.value[e];X.forEach((c,l)=>{let u=v8(),d=y_(l*31+9),f=[],p=(e,t,n=0)=>{let r=c.spot(e,t);return r.setY(Math.max(.12,oy(r.x,r.z))-.03+n)},m=(e,t,n,r=1,i=0,a=0,o=1)=>{let s=new xs;return s.position.copy(p(e,t)),s.rotation.y=c.yaw+i,s.scale.setScalar(r),n(s),d(),E8(s,u,{sway:a}),f.push([e,t,o*r]),s.position},h=(t,n,r,i,a=1,o=0,s=0)=>{d();let l=p(t,n,r);return l.x+=Math.sin(c.yaw+o)*s,l.z+=Math.cos(c.yaw+o)*s,nx(e,i,l,c.yaw+o,a)},g=(e,t,n,i,a,o,s,c=1,u=0)=>{r.push({id:e,town:l,at:p(t,n),pin:i,fold:a,sheet:p(o,s,u),size:c}),f.push([o,s,1.3])},_=(e,...t)=>{a.push({town:l,path:t.map(([e,t])=>p(e,t)),size:e});for(let[e,n]of t)f.push([e,n,.5])},v=[],y=[[-4.3,3],[-4.2,-1.2],[2.4,4.9]],b=(e,...t)=>{for(let e=1;e<t.length;e++)for(let n=0;n<=1;n+=.1)v.push([t[e-1][0]+(t[e][0]-t[e-1][0])*n,t[e-1][1]+(t[e][1]-t[e-1][1])*n]);for(let n=1;n<t.length;n++)o.push({a:p(...t[n-1]),b:p(...t[n]),w:e})},x=-c.side*.35,S=[{roof:$.clay},{roof:$.tile},{roof:$.rose}];if(l===0){m(.2,-1.4,vb,1.15,x*.6,0,2),g(`wattch`,.2,-1.4,4.3,`trace`,-2.6,2.4,.8),m(.2,-1.4,hx([[3.6,1.2],[-3.1,-2.2],[3.1,-4.2]].map(([e,t])=>[e*Math.cos(c.side<0?Math.PI:0),t])),1,0,0,0),m(-3.2,-4.6,cx,.95,x,0,.9);let e=h(-3.2,-4.6,3.29,lx,.95,x,.51);n.push((t,n)=>{e.rotation.z=1.75-s(0)*(2.1+.5*Math.sin(t*.7)+.02*n+.12*Math.sin(t*5))}),m(1.5,3.2,dx,.95,x*.4,.2,1.6),m(-1.2,-5.8,mx(19,5.4),1,.1,.35,1),m(5.4,.4,fx,1.1,x,0,1.1),g(`pyjoules`,5.4,.4,3.9,`trace`,3.4,2.5,.7);let t=h(5.4,.4,2.55,px,1.05,x,.82),r=.4,i=0;n.push((e,n)=>{r+=Math.min(.1,Math.max(0,e-i))*n*.05*s(0),i=e,t.rotation.z=r}),S=[{roof:$.deep,dial:.3,stack:2},{roof:$.clay,dial:.75,stack:4},{roof:$.sage,dial:.5,stack:3},{roof:$.straw,dial:.15,stack:1}],_(.42,[-3.8,.4],[-1.8,.8],[.2,1.6],[-2.4,.2]),b(.8,[-5,1.2],[-1,1],[5,1.8])}if(l===1&&(m(.2,-1.2,bb,1.15,x*.4,0,2.1),g(`whisperbook`,.2,-1.2,3.9,`book`,-2.5,2,.85),m(3.2,1.5,_x,1.25,x,0,.9),m(4.9,-.6,gx(5,5),1.05,.3,0,1),m(-3.4,-3.4,gx(12,7),.9,-.2,0,1),m(1,3.1,gx(31,2),.7,.5,0,.7),m(5.6,2.2,xb,1,x,0,.8),g(`decoding`,5.6,2.2,2.5,`fan`,3.9,3.5,.55),[[-2.2,2.9,$.coral],[2.2,2.8,$.blue],[4.6,2.6,$.sage],[-4,3.3,$.plum],[6.4,3.5,null]].forEach(([e,t,r],i)=>{let a=[-3.4,-4.6,-3.2,-2.2,-1.8][i],o=h(e,a,t,vx(r,r===null?0:2),.95,x*.5),c=o.position.y;n.push(e=>{let t=J(s(1),.55+i*.07,.75+i*.05);o.position.y=c+Math.sin(e*.9+i*1.7)*.1,o.scale.setScalar(.95*t*(r===null?1:1+.05*Math.sin(e*2.4+i*2))),o.visible=t>.01})}),S=[{roof:$.coral,book:!0,door:$.deep},{roof:$.deep,book:!0,door:$.coral},{roof:$.sage,book:!0,door:$.wood},{roof:$.plum,book:!0,door:$.deep}],_(.42,[-1.6,1.5]),_(.3,[-3.6,.6],[-2.8,1],[-3.2,1.8]),_(.3,[.4,1.7]),b(.8,[-5,1.4],[0,1.2],[6,.8])),l===2){m(.4,-1.6,yx,1.15,x,0,1.6),g(`bplog`,.4,-1.6,2.8,`heart`,-2.8,1.8,.8),m(1.8,2,bx,1.1,x-.3,0,.7),m(4.6,.6,Sx,1.15,x,.3,1),[...`1257`].forEach((e,t)=>m(-3.4+t*1.25,-4.6-t%2*.4,Cx(e,[$.coral,$.deep,$.wood,$.plum][t]),1,x*.6,0,.6)),m(3.4,3.1,wx,.85,x,0,.6);for(let e=0;e<6;e++)m(-1.4+e*1.2,3.8+e%2*.4,p8(e+40,l8,.9),1,0,.4,.3);S=[{roof:$.sage,wall:0xf3f4ea},{roof:$.blue,wall:0xf3f4ea},{roof:$.rose,wall:0xf3f4ea}],_(.42,[-1.4,.9],[.4,1],[1.2,1.4]),b(.8,[-5,1.2],[-1,.9],[4,1.6])}if(l===3){[[2.4,1.55,2.6,.42],[-.6,1.1,2.1,.31],[-3.4,.7,1.65,.21]].forEach(([e,t,n,r],i)=>m(.4,e,Tx(t,n,[$.clay,$.plum,$.deep][i],r),1.1,0,0,1.5)),g(`leastward`,.4,.4,3.6,`stairs`,-3,3.4,.7),m(4.6,-4.8,yb,1.15,x*.5,0,1.3),m(2.7,4,e5,.95,x,0,.7);let e=e=>{let t=new Y;Ex(t,[0,0,0],.36),t.mesh(e)},t=h(.4,5,.75,e),r=h(.4,5,.9,e,1.5),i=p(.4,5),a=p(.4,-5);n.push(e=>{let n=s(3),o=e*.055%1,l=o*10;t.position.lerpVectors(i,a,o).setY(.95-o*.4),t.scale.setScalar(Math.max(.01,n*(1-.27*J(l,2.3,2.8)-.25*J(l,5.3,5.8)-.2*J(l,8.1,8.6))*J(o,0,.05)*(1-J(o,.94,1)))),t.rotation.y=c.yaw+e*1.3;let u=(e*.055+.5)%1,d=u<.42?u/.42:1-(u-.42)/.58;r.position.lerpVectors(i,a,d*.5).setY(1.05),r.scale.setScalar(Math.max(.01,1.5*n*(.86+.14*(1-J(d,.2,.3)))*J(u,0,.05)*(1-J(u,.94,1)))),r.rotation.y=c.yaw+Math.sin(e*9)*.25*J(d,.94,1)}),S=[{roof:$.clay,wall:0xefdcb8},{roof:$.tile,wall:0xf3e4c6},{roof:$.straw,wall:0xefdcb8}],_(.42,[2,5],[-1.6,4.4],[-3.6,1.6]),b(.9,[-5,1.5],[-2,4.4],[.4,4.6],[.4,-5])}if(l===4){m(.6,-2.2,t5,1.1,.2,0,3.6),m(-3.6,-4.4,n5(1.1),1,x,0,1.1),m(5.4,-4.6,n5(1.35),1,x,0,1.3),m(3.6,-6.6,n5(.8),1,x,0,.8),m(5.4,-.6,r5,1.25,.3,0,.8),m(-2.2,2.2,i5,1.1,x,0,.9),g(`areobot`,-2.2,2.2,3.4,`globe`,-3.9,3.8,.55);let e=h(-2.2,2.2,1.87,a5,1.1);n.push(t=>e.rotation.set(.35,t*.25,0)),m(2.8,3,s5,1.15,x,0,1.4),g(`innovation`,2.8,3,3.3,`fan`,.4,4.4,.62),S=[],_(.42,[1,2.2]),_(.34,[-3.8,-1.2],[-3.4,.4],[-4,1]),b(.7,[-5,1.4],[-1,1.4],[5,1.6])}if(l===5){m(.4,-1.4,c5,1.15,x*.5,0,3.3);let e=(e,t,n,r,i=0,a=0)=>{let o=new xs;return o.position.copy(p(e,t,.3)),o.rotation.y=c.yaw+i,o.scale.setScalar(r),n(o),d(),E8(o,u,{sway:a}),o.position};e(-1,-1.8,l5,1.15,x,.5),e(2.3,-1.6,u5,1,x+.4),e(1,.2,p8(77,u8,.8),1);let t=h(2.3,-3,4,d5,1.1,x);n.push(e=>{t.rotation.z=Math.sin(e*.6)*.08}),g(`wings`,-.4,-1.4,4.7,`wings`,-3,2.6,.62,1.2),m(5.4,-3.6,f5,1.1,0,0,1),g(`shapes`,5.4,-3.6,4.6,`flat`,4.6,2.2,.62,.5),m(3.9,1.4,p5,1,x,0,.4),i.push({at:p(3.4,1.8,1.7),kind:`glow`,town:5});let r=h(-3.4,-4.6,4.2,m5,.95),a=r.position.clone();n.push((e,t)=>{let n=s(5);r.position.set(a.x+n*Math.sin(e*.7)*.7,a.y+n*(.4+.02*t+Math.sin(e*1.1)*.25),a.z),r.rotation.z=.25+n*Math.sin(e*.9)*.25}),S=[{roof:$.deep},{roof:$.rose},{roof:$.plum}];for(let e=0;e<26;e++)i.push({at:p(-1+(d()-.5)*4,-1.6+(d()-.5)*4,2.4+d()),kind:`petal`,town:5});_(.42,[-3.4,.6],[-2.6,2],[.4,2.8]),b(.8,[-5,1.4],[-2.6,1.6],[4.4,2])}if(l===6){m(.8,-1.6,Tb,1.45,x*.6,0,2.2),m(4.8,.4,h5,1,x,.3,1.6),g(`notebook`,4.8,.4,2.4,`book`,3,2.6,.62),m(-2,2.6,Eb,1.3,x,0,.8),g(`contact`,-2,2.6,2.4,`plane`,-.2,3.6,.7,1.1);for(let e=0;e<3;e++)m(-.6+e*.1,-4.6-e*.9,g5(),1.1,0,.2,.8);m(-3.2,-2.6,v5,1.05,x,0,.8);for(let e=0;e<3;e++){let t=h(-1.5,0,3.4,_5,.8),r=p(-1.5,0,3.6);n.push(n=>{let i=n*.32+e*2.1,a=3.4+e*.7;t.position.set(r.x+Math.cos(i)*a,r.y+e*.5+Math.sin(i*2)*.35,r.z+Math.sin(i)*a),t.rotation.set(.1*Math.cos(i*2),-i,.3),t.visible=s(6)>.5})}S=[{roof:$.sage},{roof:$.clay}];for(let e=0;e<10;e++)m(-3.6+d()*9,4.2+d()*1.2,m8(e+60,[$.coral,$.straw,0xf7f0e0,$.plum]),1,0,.5,.2);_(.42,[-3.2,.8],[-1.4,1],[.8,1.4]),b(.8,[-5,1.4],[-1,1.2],[5,2])}for(let e of t)if(e.town===l){let t=x5[e.stands],n=t.size??1,i=t.room*n,a=(e,t)=>Math.min(...f.map(([n,r,i])=>Math.hypot(n-e,r-t)-i),...v.map(([n,r])=>Math.hypot(n-e,r-t)-.3),...y.map(([n,r])=>Math.hypot(n-e,r-t)-.4)),o=(e,t,n)=>{let r=-1/0,i=e;for(let a=e[0];a<=t[0];a+=.4)for(let o=e[1];o<=t[1];o+=.4){let e=n(a,o);e>r&&(r=e,i=[a,o])}return i},[s,d]=o([-3.6,-4.4],[6.2,6.4],(e,t)=>Math.min(.3,a(e,t)-i)*4+t*.12-Math.abs(e-1)*.16-Math.max(0,e-4)*.35-Math.max(0,t-4.4)*Math.max(0,e+.6)*.3),m=new xs;m.position.copy(p(s,d)),m.rotation.y=c.yaw+x,m.scale.setScalar(n),t.make(m),E8(m,u),f.push([s,d,i]);let[h,g]=o([s-2.4,d+.4],[s+2.4,d+2.2],(e,t)=>Math.min(.2,a(e,t)-.6)*4-Math.abs(Math.abs(e-s)-1.9)-Math.abs(t-d-1)*.4);r.push({id:e.id,town:l,at:p(s,d),pin:t.pin*n,fold:t.fold,sheet:p(h,g),size:.6}),f.push([h,g,1])}let C=(e,t,n)=>f.every(([r,i,a])=>Math.hypot(r-e,i-t)>a+n);for(let e=0,t=0;e<160&&t<6&&S.length;e++){let e=d()*p_,n=3.4+d()*5.4,r=Math.cos(e)*n,a=Math.sin(e)*n;if(r<-4||a>(r>6.4?.8:-2.4)||!C(r,a,.85))continue;let o=m(r,a,ix(l*10+t,S[t%S.length]),1+d()*.25,x*(.4+d()*.8),0,.95);i.push({at:o.clone().add(new U(0,2.1,0)),kind:`smoke`,town:l}),t++}let w=[s8,s8,l8,c8,c8,u8,s8][l];for(let e=0,t=0;e<200&&t<17;e++){let e=d()*p_,n=5+d()*10,r=Math.cos(e)*n,i=Math.sin(e)*n;if(r<-3.8||i>(r>8.5?3:-2)||!C(r,i,.75))continue;let a=p(r,i);iy(a.x,a.z)<5.6||(m(r,i,l===4&&t%3?p8(t,[0xc98d6a,0xdba486],1.2):t%4==1?f8(t+l):d8(t*3+l,t%3==0?w:s8),.85+d()*.5,0,.8,.8),t++)}for(let e=0;e<26;e++){let t=-4.4+d()*11,n=-7+d()*12.5;C(t,n,.25)&&m(t,n,e%3?m8(e+l*40,[[$.straw,0xf7f0e0,$.blue],[$.plum,0xf7f0e0],[$.rose,0xf7f0e0],[$.straw,$.coral],[$.clay,0xf0d2b8],[$.coral,$.straw],[$.coral,$.plum,0xf7f0e0]][l],7,.5):p8(e+l,l===4?[0xc98d6a,0xdba486]:s8,.8),1,0,.6,.15)}for(let[e,t]of y){let n=m(e,t,gb,1.05,0,0,.3);i.push({at:n.clone().setY(n.y+1.5),kind:`glow`,town:l})}for(let e=0;e<9;e++)i.push({at:p(-4+d()*10,-4+d()*8,.6+d()*1.6),kind:`fly`,town:l});{let e=new xs,t=Ev(c.s+-1.4),n=ey(c.s-1.4);e.position.set(t.x-n.z*c.side*3.5,.06,t.z+n.x*c.side*3.5),e.rotation.y=c.yaw+(c.side>0?0:Math.PI),b5(e),E8(e,u)}tx(e,u)});{let t=1.3,n=Math.floor((_v.X1-_v.X0)/t),r=Math.floor((_v.Z1-_v.Z0)/t),i=new Float32Array((n+1)*(r+1)*3),a=new Float32Array(i.length),s=[],c=new G,l=new G,u=new G(0xeedfbd),d=new G(0xefdfc2),f=new G(0xaebfcb),p=[0xc4d6a4,0xb3cc9b,0xd3dcab,0xa8c69c].map(e=>new G(e));for(let e=0;e<=r;e++)for(let m=0;m<=n;m++){let h=_v.X0+m*t,g=_v.Z0+e*t,_=oy(h,g),v=e*(n+1)+m,y=iy(h,g),b=1.5+1.49*Math.sin(h*.21+Math.sin(g*.17)*2),x=Math.floor(b);c.copy(p[x]).lerp(p[x+1],b-x);for(let e of X)c.lerp(l.set(e.tint),(1-J(Math.hypot(h-e.centre.x,g-e.centre.z),7,14))*(e.id===`areobot`?.95:.6));c.lerp(f,J(_,2,9)*.8).lerp(u,1-J(y,3.2,5.2));for(let{a:e,b:t,w:n}of o){let r=t.x-e.x,i=t.z-e.z,a=Math.min(1,Math.max(0,((h-e.x)*r+(g-e.z)*i)/(r*r+i*i)));c.lerp(d,(1-J(Math.hypot(e.x+r*a-h,e.z+i*a-g),n*.6,n*1.9))*.9)}i.set([h,_,g],v*3),a.set([c.r,c.g,c.b],v*3),m<n&&e<r&&s.push(v,v+n+1,v+1,v+1,v+n+1,v+n+2)}let m=new mo().setAttribute(`position`,new no(i,3)).setAttribute(`color`,new no(a,3));m.setIndex(s),m.computeVertexNormals();let h=new Eo(m,nb(new bl({vertexColors:!0}),`ground`));h.receiveShadow=!0,e.add(h)}{let t=[],n=[],r=[],i=[];for(let e=0;e<=420;e++){let a=e/420*Cv,o=Ev(a),s=ey(a);for(let c=0;c<=8;c++){let l=(c/8-.5)*8.2;if(t.push(o.x-s.z*l,-.26,o.z+s.x*l),n.push(a,c/8),i.push(0,1,0),e<420&&c<8){let t=e*9+c;r.push(t,t+1,t+8+1,t+1,t+8+2,t+8+1)}}}let a=new mo().setAttribute(`position`,new ao(t,3)).setAttribute(`aFlow`,new ao(n,2)).setAttribute(`normal`,new ao(i,3));a.setIndex(r);let o=new Eo(a,nb(new bl({color:0xa9cdd8,side:2}),`water`));o.receiveShadow=!0,e.add(o)}let c=v8(),l=y_(404);for(let e=0;e<900;e++){let t=_v.X0+4+l()*(_v.X1-_v.X0-8),n=_v.Z0+4+l()*(_v.Z1-_v.Z0-8),r=iy(t,n),i=oy(t,n);if(r<6.4||r>17&&e%3||X.some(e=>Math.hypot(t-e.centre.x,n-e.centre.z)<14))continue;let a=new xs;a.position.set(t,i-.05,n),a.scale.setScalar(.85+l()*.65),(e%9==0?d8(e,l8):e%5==0?f8(e):e%4==0?p8(e,s8,1.3):d8(e,e%3?s8:c8))(a),E8(a,c,{sway:.8})}for(let e=6;e<Cv-4;e+=1.7){let t=Ev(e),n=ey(e),r=l()>.5?1:-1,i=4.2+l()*1.3;if(X.some(t=>t.side===r&&Math.abs(t.s-e)<7))continue;let a=new xs,o=t.x-n.z*r*i,s=t.z+n.x*r*i;a.position.set(o,Math.max(-.25,oy(o,s))-.05,s),(l()>.4?h8(e):m8(e,[$.straw,0xf7f0e0,$.blue],8,.6))(a),E8(a,c,{sway:.9})}for(let[e,t]of[[0,.5],[2,.55],[4,.5]]){let n=X[e].s+(X[e+1].s-X[e].s)*t,r=Ev(n),i=ey(n),a=new xs;a.position.set(r.x,0,r.z),a.rotation.y=Math.atan2(-i.x,-i.z),y5(a),E8(a,c)}tx(e,c);for(let t=0;t<9;t++){let r=T_(e),i=[-1,1].map(e=>nx(r,t=>{new Y().tri([0,0,.12],[0,0,-.16],[e*.42,.02,-.08],$.iron).mesh(t)},new U)),a=X[t%X.length].centre;n.push((e,n,o)=>{let c=e*.22+t*2.1;r.visible=s(t%X.length)>.5&&o>6&&o<20,r.position.set(a.x+Math.cos(c)*(4+t%3),5.4+Math.sin(e*.5+t)*.5+t%3*.5,a.z+Math.sin(c)*5),r.rotation.y=-c+Math.PI,i.forEach((n,r)=>{n.rotation.z=(r?1:-1)*Math.sin(e*6+t)*.55})})}return{living:r,motes:i,residents:a,tick(e,t,r){for(let i of n)i(e,t,r)}}}var C5=250,w5=240,T5=40,E5=e=>new G(e),e7=(e,t,n)=>new G(e,t,n),t7={day:{top:E5(0xa9c8dc),low:E5(0xecefe9),paper:E5(0xf4f1e8),pencil:E5(8884641),sun:e7(1.03,1.01,.95),shade:e7(.55,.64,.8),glow:E5(0xffe9b8)},gold:{top:E5(0xb7abc9),low:E5(0xf7d6b8),paper:E5(0xf6ebdc),pencil:E5(9668762),sun:e7(1.06,.84,.64),shade:e7(.7,.58,.68),glow:E5(0xffb27a)},night:{top:E5(3097456),low:E5(6584480),paper:E5(5531279),pencil:E5(0xc3d0e6),sun:e7(.34,.44,.68),shade:e7(.13,.19,.38),glow:E5(0x9db4dc)}};function n7(e,t){let n=new f_({canvas:e,antialias:!1,alpha:!0,powerPreference:`low-power`});n.shadowMap.enabled=!0,n.shadowMap.type=1,n.setClearColor(0,0);let r=new Ts,i=new hs(38,1,.5,420),a=new ws(0xe9edf0,26,84),o={uPx:{value:1e3}};r.fog=a;let s=new _u(0xffffff,0xb8b8b8,1),c=new wu(0xffffff,2);Z.uKey.value=.8,c.castShadow=!0,c.shadow.mapSize.set(1536,1536),c.shadow.radius=3,c.shadow.bias=-.001,c.shadow.normalBias=.06,Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:80}),r.add(s,c,c.target);let l=S5(r,t.arrivals),u=ob(r),d=sb(r,l.motes,o),f=ib(n),p={cloud:.2,rain:0,snow:0,fog:0,wind:8,storm:0},m=`summer`,h=1,g={...p},_=0,v=!1,y=!1,b=11,x=!0,S=!1,C=0,w=null,T=!1,E=-1,D={top:E5(0),low:E5(0),g:E5(0),t:E5(0)},ee=E5(0xbfc7ce),O=E5(4937850),k=new U;function A(){let e=J(b,5,7)*(1-J(b,18.6,20.4)),n=Math.max(J(b,5.2,6.6)*(1-J(b,7.2,9)),J(b,16.4,18.2)*(1-J(b,18.9,20)))*.9,r=(t,r)=>r.copy(t7.night[t]).lerp(t7.day[t],e).lerp(t7.gold[t],n),i=m_(p.cloud*.55+p.rain*.45+p.fog*.3),o=D.g.copy(O).lerp(ee,e);r(`top`,D.top).lerp(o,i*.75),r(`low`,D.low).lerp(o,i*.35),r(`paper`,Z.uPaper.value).lerp(o,i*.16),r(`pencil`,Z.uPencil.value),r(`sun`,Z.uSun.value).multiplyScalar(1-i*.1+_*.4),r(`shade`,Z.uShade.value).lerp(D.t.copy(Z.uSun.value).multiplyScalar(.8),i*.45),Z.uHaze.value.copy(D.low),a.color.copy(D.low),a.near=h_(h_(26,7,p.fog),260,C),a.far=h_(h_(84,36,p.fog),520,C),Z.uNight.value=1-m_(e+n*.35),Z.uSnow.value=m_(Math.max(p.snow*1.6,Z.uSeason.value.w*.42)),Z.uSun.value.multiply(D.t.setRGB(1+.03*Z.uSeason.value.z,1-.01*Z.uSeason.value.z,1-.07*Z.uSeason.value.z+.03*Z.uSeason.value.w)),Z.uWet.value=p.rain,Z.uWind.value=.45+p.wind/16;let s=b>6&&b<18.5?(b-6)/12.5*Math.PI:(b-18.5+24)%24/11.5*Math.PI;k.set(Math.cos(s)*.85,.55+.6*Math.sin(s),.42).normalize(),c.intensity=2*g_(Math.sin(s)*13)*(1-i*.55),u.u.uTop.value.copy(D.top),u.u.uLow.value.copy(D.low),r(`glow`,u.u.uGlow.value),u.u.uCloud.value=p.cloud,u.u.uDull.value=i;let l=Math.atan2(Te.x-we.x,Te.z-we.z),d=Math.cos(s)*.24,f=.02+.075*Math.sin(s);u.u.uDisc.value.set(Math.sin(l-d),f,Math.cos(l-d));let m=Z.uNight.value>.52;(m!==T||Math.abs(b-E)>.2)&&(T=m,E=b,t.onHour(b,m))}let te=T_(r),j=T4(te),ne=_4(r),re=nb(new bl({side:2,vertexColors:!0,flatShading:!0}),`pet`),M=e=>e.traverse(e=>{e instanceof Eo&&e.material===b_&&(e.material=re)});j.mesh.material=nb(new bl({color:0xe98a72,side:2,flatShading:!0}),`pet`),M(ne.root);let ie=l.residents.map(e=>{let t=_4(r);M(t.root);let n=0,i=e.path.slice(1).map((t,r)=>{let i=t.distanceTo(e.path[r]);return n+=i,i});return{...e,f:t,legs:i,long:n}}),ae=`canoe`,oe=t.still,N=0,se=0,P=15,ce=0,le=24,ue=!1,F=null,de=-2,fe=-1,pe=0,me=!1,I={x:0,z:0,yaw:Math.PI,v:0,spin:0},he={x:0,y:0,on:!1},L=new Set,ge=()=>{let e=Ev(P),t=ey(P),n=.03+Z.uWind.value*.014;return{fold:`canoe`,at:e.setY(-.1+.03*Math.sin(N*1.4)),turn:Math.atan2(t.x,t.z),tilt:n*Math.sin(N*1.1),size:.92}},R=()=>({fold:`wings`,at:new U(I.x,z+.15*Math.sin(N*1.3),I.z),turn:I.yaw,tilt:.12,size:.8}),_e=e=>({fold:e.fold,at:e.sheet,turn:X[e.town].yaw+(e.fold===`wings`||e.fold===`plane`?.3:.1),tilt:e.fold===`flat`?.7:0,size:e.size}),z=5,B=ge(),ve=ge(),ye=1,be=`canoe`,xe=()=>F?_e(F):ae===`wings`?R():ge();function Se(){let e=F?F.id:ae;e!==be&&(be=e,ve={...B,at:B.at.clone()},ye=+!!oe)}let Ce=new U(0,1,0),we=new U,Te=new U,Ee=new U,et=new U,tt=new U(0,0,-1),nt=new U,rt=1,it=1,at=0,ot=0,st=(e,t)=>{e.y=Math.max(e.y,oy(e.x,e.z)+t)};function ct(e){let t=m_(1.25-i.aspect),n=1+t*.55;if(w){let{x:e,z:t,turn:n,tilt:r}=w,i=Math.sin(r)*C5;et.set(e,0,t),Ee.set(e+Math.sin(n)*i,Math.cos(r)*C5,t+Math.cos(n)*i)}else if(S){let e=i.aspect>1,t=Math.tan(i.fov*Math.PI/360),n=(_v.Z0+_v.Z1)/2,r=Math.min(260,Math.max(165,(e?104:62)/(t*i.aspect)));et.set(e?6:0,0,e?n:n+8),Ee.set(e?6+r*.6:0,r*.8,e?n:n+8+r*.6)}else if(F){let e=X[F.town],t=F.at.clone().lerp(F.sheet,.45),r=Math.sin(e.yaw),i=Math.cos(e.yaw),a=e.side*2.6;et.set(t.x,t.y+1.5,t.z),Ee.set(t.x+r*11*n-i*a,t.y+4.2*n,t.z+i*11*n+r*a),st(Ee,2.4)}else if(ae===`wings`){let e=Math.sin(I.yaw),t=Math.cos(I.yaw);et.set(I.x+e*6,z-1.6,I.z+t*6),Ee.set(I.x-e*12*n,z+4.6*n,I.z-t*12*n),st(Ee,2.6)}else{let r=0,i=0,a=.2*Math.sin(P*.055+1.2);nt.copy(ey(P+3));for(let e of X){let t=g_(1-J(Math.abs(P-e.s),3,15));r+=e.side*t,i=Math.max(i,t),t>0&&nt.lerp(pt.set(-Math.sin(e.yaw),0,-Math.cos(e.yaw)),t)}let o=1-J(P,15,25);a=h_(a,-.42,o)*(1-i)+r*.5,nt.normalize().applyAxisAngle(Ce,-a),tt.lerp(nt,Math.min(1,e*.8)).normalize();let s=Ev(P),c=-tt.z,l=tt.x,u=12.6+i*3.4,d=r*(4.4-t*.6)-o*2.2;et.set(s.x+tt.x*5+c*d,2.5-o*.2,s.z+tt.z*5+l*d),Ee.set(s.x-tt.x*u*n+c*d,(5.6+i*.7)*n,s.z-tt.z*u*n+l*d),st(Ee,2.6)}}function lt(){let e=rt>=900,t=F&&X[F.town],n=t&&e?-t.side*rt*.16:0,r=e?t?0:it*.05:t?-it*.24:me?-it*.26:it*.06;S?(at=ot=0,i.setViewOffset(rt,it,0,0,rt,it)):(at=oe?n:at+(n-at)*.06,ot=oe?r:ot+(r-ot)*.06,i.setViewOffset(rt,it,at,ot,rt,it))}let ut=Math.min(devicePixelRatio,1.6),dt=!1;function ft(){rt=e.clientWidth||1,it=e.clientHeight||1,n.setPixelRatio(ut),n.setSize(rt,it,!1),f.size(rt,it,ut),i.aspect=rt/it,i.fov=w?Math.atan(w.tall/2/C5)*360/Math.PI:38+m_(1.25-i.aspect)*17,i.updateProjectionMatrix(),o.uPx.value=it*ut/2/Math.tan(i.fov*Math.PI/360),xt(0)}let pt=new U,mt=new U,ht=new ld,gt=new rc(new U(0,1,0),-.3),_t={x:0,y:0,on:!1},vt=X.map(()=>0),yt=X.map(()=>!1);function V(e){let n=oe,r=n?1:e*.6,a=ae===`canoe`?Ev(P):pt.set(I.x,0,I.z).clone();ue&&(ue=!n&&v6(e),n?(_6(),gy(1)):gy(e*.8),X.forEach((e,t)=>{vt[t]=m_(h6(e.s)/11),Z.uTown.value[t]=vt[t]}),ue)||(ae===`wings`&&hy(a.x,a.z,3.2,r),x6(a.x,a.z,ae===`canoe`?P:null,fe,e*(.85+.3*Math.sin(N*1.15)**2),n,S),X.forEach((e,n)=>{vt[n]=m_(h6(e.s)/11),Z.uTown.value[n]=vt[n],vt[n]>.22&&!yt[n]&&(yt[n]=!0,t.onWake(n))}),_t.on&&!F&&(ht.setFromCamera(new H(_t.x/rt*2-1,1-_t.y/it*2),i),ht.ray.intersectPlane(gt,pt)&&pt.distanceTo(i.position)<60&&hy(pt.x,pt.z,3,r*2.4),_t.on=!1))}function bt(e){let t=0,n=0;(L.has(`a`)||L.has(`arrowleft`))&&t++,(L.has(`d`)||L.has(`arrowright`))&&t--,(L.has(`w`)||L.has(`arrowup`))&&n++,(L.has(`s`)||L.has(`arrowdown`))&&(n-=.6),he.on&&(t-=Math.sign(he.x)*m_(Math.abs(he.x)*1.6-.12),n+=he.y>.55?-.5:1),t&&!n&&(n=.45);let r=1-Math.exp(-e*2.2);I.v+=(n*8.5-I.v)*r,I.spin+=(t*1.05-I.spin)*r,I.yaw+=I.spin*e,I.x=Math.min(_v.X1-12,Math.max(_v.X0+12,I.x+Math.sin(I.yaw)*I.v*e)),I.z=Math.min(_v.Z1-12,Math.max(_v.Z0+12,I.z+Math.cos(I.yaw)*I.v*e)),z+=(Math.max(5,oy(I.x,I.z)+4)-z)*r}function xt(e){let n=oe||e===0,a=t=>n?1:1-Math.exp(-e*t);for(let e of Object.keys(p))p[e]+=(g[e]-p[e])*a(.9);p.storm>.5&&!oe?(_=Math.max(0,_-e*.9),Math.random()<e*.05&&(_=1)):_=0,x&&!oe&&(b=(b+e/w5*24)%24),!m&&!oe&&(h=(h+e/T5)%4);{let e=Z.uSeason.value,t=Math.floor(h),n=m?0:J(h%1,.7,1),r=a(1.1);for(let i=0;i<4;i++){let a=i===t?1-n:i===(t+1)%4?n:0;e.setComponent(i,e.getComponent(i)+(a-e.getComponent(i))*r)}}if(Z.uTime.value=N,!F||ae===`canoe`){let t=Cy(se),r=Math.abs(t-P),i=Math.min(...X.map(e=>Math.abs(e.s-P)));r>90?le=Math.max(le,r/4):r<2&&(le=24),ce+=(Math.sign(t-P)*Math.min(r*2.2,le*h_(.25,1,J(i,2,11)))-ce)*a(7),n||r<.002&&Math.abs(ce)<.01?(P=t,ce=0):P+=ce*e}ae===`wings`&&!F&&bt(e),V(e),l.tick(N,p.wind,b);let o=xe(),s=g_(J(ye,.08,.92)),v=o.turn-ve.turn;v=Math.atan2(Math.sin(v),Math.cos(v)),B=ye>=1?o:{...o,at:ve.at.clone().lerp(o.at,s),turn:ve.turn+v*s,tilt:h_(ve.tilt,o.tilt,s),size:h_(ve.size,o.size,s)},te.position.copy(B.at),ye<1&&(te.position.y+=Math.sin(Math.PI*s)*2),te.rotation.set(B.fold===`canoe`?0:B.tilt,B.turn+(ye<1&&(ae!==`wings`||F)?Math.PI*2*s:0),B.fold===`canoe`?B.tilt:ae===`wings`?-I.spin*.3:0,`YXZ`),te.scale.setScalar(B.size),j.pose(ve.fold,o.fold,ye,N);let w=ae===`wings`&&!F,T=w?g_(J(ye,.3,.75)):0,E=ne.root,ee=ge();if(ne.pose(N,1,.12+.1*Math.sin(N*.5),.3*T,N*2.6,.75*(1-T)),E.rotation.set(0,0,0,`YXZ`),w){E.position.copy(B.at).y+=Math.sin(Math.PI*s)*2*(ye<1)-.3*T,E.rotation.set(-I.spin*.3*T,B.turn-Math.PI/2,-.1*T);let e=pt.set(.02,.84,0).multiplyScalar(.566).applyEuler(E.rotation).add(E.position);te.position.lerp(e.sub(mt.set(0,0,.15).applyEuler(te.rotation)),T)}else if(ae===`wings`)E.rotation.y=I.yaw-Math.PI/2;else if(F||be===`canoe`&&ye<1){let e=X[F?.town??Math.max(0,de)],t=e.spot(-6.1,1.4);E.position.set(t.x,.1,t.z),E.rotation.y=e.yaw+(e.side>0?0:Math.PI)}else E.position.copy(ee.at).y+=.02,E.rotation.y=ee.turn-Math.PI/2;E.scale.multiplyScalar(.56);for(let[e,t]of ie.entries()){let n=J(vt[t.town],.6,.95),r=t.f.root;if(n<.02||t.path[0].distanceTo(Te)>36){r.visible=!1;continue}let i=0,a=.75,o=X[t.town].yaw-Math.PI/2-X[t.town].side*-.6,s=pt.copy(t.path[0]);if(t.long){let n=t.long*2+6,r=(N*.75+e*3)%n,c=r<t.long+3,l=Math.min(t.long,c?r:Math.max(0,n-3-r)),u=l,d=0;for(;d<t.legs.length-1&&u>t.legs[d];)u-=t.legs[d++];s.lerpVectors(t.path[d],t.path[d+1],u/t.legs[d]);let f=t.path[d+1].clone().sub(t.path[d]).multiplyScalar(c?1:-1);i=+(l>.02&&l<t.long-.02),a=i?0:.7,o=Math.atan2(-f.z,f.x)}t.f.pose(N+e*2,n,.1+.12*Math.sin(N*.6+e),i,N*7+e,a),r.position.copy(s),r.rotation.y=o,r.scale.multiplyScalar(t.size)}(e>0||oe)&&(ye=Math.min(1,ye+e/1.5));let O=C;if(C+=(+!!S-C)*a(S?.8:2),Math.abs(C-+!!S)<.002&&(C=+!!S),C!==O){let e=c.shadow.camera,t=h_(24,135,C);Object.assign(e,{left:-t,right:t,top:t,bottom:-t,far:h_(80,420,C)}),e.updateProjectionMatrix()}let re=a(S?.75:F?1.9:2.4);ct(n?9:re),we.lerp(Ee,re),Te.lerp(et,re),i.position.copy(we),i.lookAt(Te),lt(),A(),c.target.position.set(Te.x,0,Te.z),c.position.copy(k).multiplyScalar(h_(38,190,C)).add(c.target.position),u.dome.position.copy(we),u.u.uSoak.value=.2+.8*m_(h6(15)/12*.35+vt.reduce((e,t)=>e+t,0)*.5),d.set(Te,p.rain,p.snow,p.wind,D.t.copy(Z.uPencil.value).lerp(D.low,.25),m_(_y(Te.x,Te.z)*2+h6(P)/6)),y||f.draw(r,i);let M=-1;X.forEach((e,t)=>{(ae===`canoe`?Math.abs(P-e.s)<7:Math.hypot(I.x-e.centre.x,I.z-e.centre.z)<11)&&(M=t)}),M!==de&&(de=M,fe=-1,pe=0,t.onPlace(M)),M>=0&&fe<0&&(oe||(pe+=e)>=.45)&&(fe=M,t.onStay(),on()),t.onPins(l.living.map(e=>(pt.copy(e.at).setY(e.at.y+e.pin).project(i),{id:e.id,x:(pt.x+1)/2*rt,y:(1-pt.y)/2*it,show:Math.abs(pt.x)<1.05&&Math.abs(pt.y)<1&&!F&&!S&&e.town===M&&pt.z<1&&vt[e.town]>.4})))}let St=n.getContext(),Ct=St.getExtension(`EXT_disjoint_timer_query_webgl2`),wt={cpuMs:0,gpuMs:Ct?0:null},Tt=null;function Et(e){Ct&&Tt&&St.getQueryParameter(Tt,St.QUERY_RESULT_AVAILABLE)&&(St.getParameter(Ct.GPU_DISJOINT_EXT)||(wt.gpuMs+=St.getQueryParameter(Tt,St.QUERY_RESULT)/1e6*tn),St.deleteQuery(Tt),Tt=null,tn=0);let t=performance.now(),n=Ct&&!Tt;n&&(Tt=St.createQuery(),St.beginQuery(Ct.TIME_ELAPSED_EXT,Tt)),xt(e),n&&St.endQuery(Ct.TIME_ELAPSED_EXT),tn++,wt.cpuMs+=performance.now()-t}let W=0,en=0,tn=0,nn=!0,rn=0;function an(e){requestAnimationFrame(an);let t=e-W,n=Math.min(.06,t/1e3);if(W=e,!document.hidden){if(en+=n,oe){let e=ae===`wings`&&(he.on||L.size>0);(nn||e)&&(e&&bt(n),nn=!1,Et(0)),en=0}else(rn=t>40&&t<400?rn+1:Math.max(0,rn-.5))>45&&ut>.8&&!dt&&(ut=Math.max(.8,ut*.8),rn=-60,ft()),!(ue||ye<1||S&&C<1||ae===`wings`||Math.abs(Cy(se)-P)>.03||we.distanceTo(Ee)>.05)&&en<.031||(N+=en,Et(en),en=0)}}new ResizeObserver(ft).observe(e),ct(9),we.copy(Ee),Te.copy(et),ft(),requestAnimationFrame(e=>{W=e,an(e)});let on=()=>{nn=!0};return{living:l.living,work:wt,weather:p,scroll(e){se=e,on()},setMode(e){if(e===ae)return 0;if(e===`wings`){let e=Ev(P),t=ey(P);Object.assign(I,{x:e.x,z:e.z,yaw:Math.atan2(t.x,t.z),v:0,spin:0})}else P=Math.min(Cy(1),Math.max(15,function(e,t){let n=0;return Tv.forEach((r,i)=>{Math.hypot(r.x-e,r.z-t)<Math.hypot(Tv[n].x-e,Tv[n].z-t)&&(n=i)}),n/wv*Cv}(I.x,I.z))),se=wy(P),ce=0;return ae=e,Se(),on(),se},open(e){if((F=l.living.find(t=>t.id===e)??null)&&ae===`wings`){let e=X[F.town],t=e.spot(-1,5);I.x=t.x,I.z=t.z,I.yaw=e.yaw+Math.PI,I.v=0}Se(),on()},rise(e){S!==e&&(S=e,on())},restore(e,t){for(let t of e)g6(X[t].s),yt[t]=!0;se=t,P=Cy(t),ce=0,on()},peek(e){me=e,on()},steer(e,t=0,n=0){he.on=e,he.x=t,he.y=n,on()},key(e,t){t?L.add(e):L.delete(e),on()},brush(e,t){_t.x=e,_t.y=t,_t.on=!0,oe&&on()},setWeather(e){let t=e.kind===`rain`||e.kind===`drizzle`||e.kind===`storm`;g={cloud:e.cloud,rain:t?e.precip:0,snow:e.kind===`snow`?e.precip:0,fog:+(e.kind===`fog`),wind:Math.min(45,e.wind),storm:+(e.kind===`storm`)},v||(v=!0,Object.assign(p,g)),on()},setSeason(e){m=e,e&&(h=T2.indexOf(e)),on()},setHour(e,t){b=e,x=t,on()},setStill(e){oe=e,on()},pick(e,t){let n=``,r=1;for(let a of l.living){if(F||S||a.town!==de||vt[a.town]<.35)continue;pt.copy(a.at).setY(a.at.y+a.pin*.42);let o=it/2/Math.tan(i.fov*Math.PI/360)/pt.distanceTo(i.position);pt.project(i);let s=Math.hypot((pt.x+1)/2*rt-e,(1-pt.y)/2*it-t)/(o*a.pin*.5);s<r&&(r=s,n=a.id)}return n},chart(e){return w=e,S=!0,C=1,ft(),X.map(e=>(pt.copy(e.centre).project(i),[(pt.x+1)*50,(1-pt.y)*50].map(Math.round)))},wash(){ue=!0,yt.fill(!1),on()},rinse(){_6(),vt.fill(0),yt.fill(!1)},advance(e){y=dt=!0;for(let t=0;t<e;t+=.05)N+=.05,xt(.05);y=!1,xt(.001)},state:()=>({mode:ae,season:Z.uSeason.value.toArray().map(e=>+e.toFixed(2)),open:F?.id??null,place:de,s:P,k:ye,still:oe,hour:b,ratio:ut,length:Cv,awake:vt.map(e=>+e.toFixed(2)),calls:f.load.calls,triangles:f.load.triangles,painted:_y(Te.x,Te.z)})}}var r7=e=>document.querySelector(e),i7=document.documentElement,a7=matchMedia(`(prefers-reduced-motion: reduce)`),o7=[...document.querySelectorAll(`#pages article`)].map(e=>e.id),s7=[...document.querySelectorAll(`#places nav p`)].map(e=>e.textContent),c7=[...document.querySelectorAll(`#pages article[data-stands]`)].map(e=>({id:e.id,town:Number(e.dataset.town),stands:e.dataset.stands})),l7=new Map([...document.querySelectorAll(`#places a[href^="#"]`)].map(e=>[e.hash.slice(1),e.textContent]));(async function(){await C_,i7.classList.contains(`reader`)&&scrollY>innerHeight*.4&&(i7.classList.add(`ready`),await new Promise(e=>{r7(`#enter`).onclick=()=>e(),addEventListener(`scroll`,()=>{scrollY<40&&e()},{passive:!0})}),i7.classList.remove(`ready`),scrollTo({top:0,behavior:`instant`})),i7.classList.add(`live`,`opening`),getComputedStyle(r7(`#pages`)).visibility,i7.classList.remove(`opening`);let e,r=a7.matches,i=`canoe`,a=null,o=-1,s=!1,c=118,l=e=>{},u=e=>{},d=null,f=()=>{},p=null,m=new Map,h=r7(`#pins`),g=r7(`#place`),_=()=>{p&&d?.awake(p.awake(),X.length)};try{e=n7(r7(`#stage`),{still:r,arrivals:c7,onPins(e){let t=[];for(let n of[...e].sort((e,t)=>t.y-e.y)){let e=m.get(n.id);e||(e=document.createElement(`a`),e.href=`#`+n.id,e.className=`pin`,e.textContent=l7.get(n.id)??n.id,h.append(e),m.set(n.id,e)),e.classList.toggle(`on`,n.show);let r=e.offsetWidth/2+10;if(!n.show)continue;let i=Math.min(innerWidth-r,Math.max(r,n.x)),a=n.y;for(let e of t)Math.abs(e.x-i)<e.half+r-14&&Math.abs(e.y-a)<42&&(a=e.y-42);a=Math.max(c,a),t.push({x:i,y:a,half:r}),e.style.transform=`translate(-50%, -100%) translate(${Math.round(i)}px, ${Math.round(a)}px)`}},onPlace(e){o=e,e>=0&&(g.textContent=s7[e]),g.classList.toggle(`on`,e>=0),s=!1,e<0&&f()},onStay(){s=!0,f()},onWake(e){l(e),p?.wake(e),_()},onHour(e,t){d?.hour(e),i7.classList.toggle(`night`,t),u(t)}})}catch(e){console.warn(`The world could not be drawn`,e),i7.classList.remove(`live`,`js`);return}requestAnimationFrame(()=>requestAnimationFrame(()=>i7.classList.add(`drawn`))),Object.assign(window,{world:e,openMusic:v2});let v=()=>Math.max(1,document.body.scrollHeight-innerHeight),y=()=>scrollY/v(),b=matchMedia(`(max-width: 899.98px)`),x=-1,S=()=>b.matches&&i===`canoe`&&x>=0&&o!==x,C=()=>{x>=0&&Math.abs(y()-Ty(x))>.02&&(x=-1,f()),i7.classList.toggle(`moving`,y()>.015||i===`wings`),i===`canoe`&&(E(!1),e.scroll(y()),p?.at(y()))},w=e=>{scrollTo({top:e*v(),behavior:`instant`}),C()};addEventListener(`scroll`,C,{passive:!0});let T=()=>i7.classList.contains(`high`);function E(t){t!==T()&&(i7.classList.toggle(`high`,t),e.rise(t),r7(`#finish`).inert=!t,t?(i7.classList.remove(`peek`),r7(`#finish h2`).focus({preventScroll:!0})):setTimeout(f,r?0:450))}r7(`#finish`).inert=!0,p=l4(r7(`#trail`),s7,{go(e){location.hash&&M(),i===`wings`&&ie.click(),x=e,w(Ty(e)),f()},finish(){location.hash&&M(),E(!0)},write(){a=r7(`#trail .next`),history.pushState(null,``,`#contact`),re()}}),r7(`#land`).onclick=()=>{E(!1),r7(`#trail button`).focus({preventScroll:!0})};let D=p.recall();D&&(e.restore(D.awake,i===`canoe`&&!location.hash?D.at:0),!location.hash&&D.at>.015&&w(D.at));let ee=r7(`#pages`),O=r7(`#show`),k=()=>i7.classList.contains(`reading`),A=!1;try{A=sessionStorage.getItem(`notes`)===`hidden`}catch{}let te=e=>{for(let t of o7)r7(`#`+t).classList.toggle(`here`,t===e)};function j(){let t=o>=0&&s&&!S()&&!k()&&!T()&&i7.classList.contains(`moving`);i7.classList.toggle(`peek`,t&&!A),O.classList.toggle(`on`,t&&A),e.peek(t&&!A),c=118,t&&(te(X[o].id),r7(`#town`).textContent=s7[o],i7.classList.toggle(`east`,X[o].side<0),ee.scrollTop=0,!A&&innerWidth<900&&(c=ee.offsetTop+ee.offsetHeight+48))}f=j;let ne=e=>{A=e;try{sessionStorage.setItem(`notes`,e?`hidden`:`shown`)}catch{}j(),(e?O:r7(`#hide`)).focus({preventScroll:!0})};r7(`#hide`).onclick=()=>ne(!0),O.onclick=()=>ne(!1);function re(t=!0){let n=location.hash.slice(1),r=o7.includes(n)?n:``,o=i7.classList.contains(`reading`);if(i7.classList.toggle(`reading`,!!r),r){E(!1);let n=e.living.find(e=>e.id===r),a=X[n.town];if(i7.classList.remove(`peek`),O.classList.remove(`on`),te(r),r7(`#town`).textContent=s7[n.town],i7.classList.toggle(`east`,a.side<0),i===`canoe`&&w(Ty(n.town)),e.open(r),ee.scrollTop=0,t){let e=r7(`#${r} h2`);e.tabIndex=-1,e.focus({preventScroll:!0})}}else e.open(null),j(),o&&t&&(a?.isConnected&&a.offsetParent?a:r7(`#places summary`)).focus({preventScroll:!0})}let M=()=>{history.pushState(null,``,location.pathname+location.search),re()};document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);if(!t)return;let n=t.hash.slice(1);o7.includes(n)&&(e.preventDefault(),i7.classList.contains(`reading`)||(a=t.closest(`#places`)?r7(`#places summary`):t),r7(`#places`).open=!1,location.hash!==t.hash&&history.pushState(null,``,t.hash),re())}),r7(`#close`).onclick=M,addEventListener(`popstate`,()=>re()),addEventListener(`hashchange`,()=>re());let ie=r7(`#swap`);ie.onclick=()=>{location.hash&&M(),i=i===`canoe`?`wings`:`canoe`,i7.classList.toggle(`flying`,i===`wings`),ie.innerHTML=i===`wings`?t(`<i>Back to the </i>canoe`,`<i>Reprendre le </i>canoë`):t(`Fly<i> freely</i>`,`Voler<i> librement</i>`);let n=e.setMode(i);i===`canoe`?w(n):C()};let ae=e=>k()&&!e.target.closest?.(`#pages, details[open]`);addEventListener(`wheel`,e=>{ae(e)&&!e.ctrlKey&&(ee.scrollTop+=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?ee.clientHeight:1))},{passive:!0});let oe=0;addEventListener(`touchstart`,e=>{oe=e.touches[0].clientY},{passive:!0}),addEventListener(`touchmove`,e=>{let t=e.touches[0].clientY;ae(e)&&e.touches.length===1&&(ee.scrollTop+=oe-t),oe=t},{passive:!0}),addEventListener(`keydown`,e=>{if(!k()||document.activeElement!==document.body||e.ctrlKey||e.metaKey||e.altKey)return;let t=ee.clientHeight*.85,n={ArrowDown:48,ArrowUp:-48,PageDown:t,PageUp:-t," ":e.shiftKey?-t:t,Home:-1e6,End:1e6}[e.key];n&&(e.preventDefault(),ee.scrollTop+=n)});let N=r7(`#stage`),se=e=>[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1],P=!1,ce={x:0,y:0,t:0},le=t=>{let n=e.pick(t.clientX,t.clientY);n&&m.get(n)?.click()};N.addEventListener(`pointerdown`,t=>{ce={x:t.clientX,y:t.clientY,t:t.timeStamp},i===`wings`&&(P=!0,N.setPointerCapture(t.pointerId),e.steer(!0,...se(t)))}),N.addEventListener(`pointermove`,t=>{t.pointerType===`mouse`&&(e.brush(t.clientX,t.clientY),P||(N.style.cursor=e.pick(t.clientX,t.clientY)?`pointer`:``)),P&&e.steer(!0,...se(t))});for(let t of[`pointerup`,`pointercancel`])N.addEventListener(t,()=>{P=!1,e.steer(!1)});N.addEventListener(`click`,e=>{e.timeStamp-ce.t<350&&Math.hypot(e.clientX-ce.x,e.clientY-ce.y)<12&&le(e)});let ue=[`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`];addEventListener(`keydown`,t=>{if(t.key===`Escape`){r7(`#places`).open||r7(`#yours`).open||r7(`#cost`).open?document.querySelectorAll(`details[open]`).forEach(e=>e.removeAttribute(`open`)):T()?E(!1):location.hash&&M();return}if(i!==`wings`||k()||t.ctrlKey||t.metaKey||t.altKey||t.target.closest(`details > :not(summary)`))return;let n=t.key.toLowerCase();ue.includes(n)&&(t.preventDefault(),e.key(n,!0))}),addEventListener(`keyup`,t=>e.key(t.key.toLowerCase(),!1)),addEventListener(`blur`,()=>{ue.forEach(t=>e.key(t,!1)),e.steer(!1)}),document.addEventListener(`click`,e=>document.querySelectorAll(`details[open]`).forEach(t=>{t.contains(e.target)||(t.open=!1)})),d=r4(e,()=>{e.wash(),p?.clear(),_()}),_();let F=r7(`#music`),de=null,fe=null,pe=!1,me=()=>{pe&&de&&!document.hidden&&(fe.town(o),fe.air({night:i7.classList.contains(`night`),rain:e.weather.rain,wind:e.weather.wind}),fe.ahead(de.currentTime+1.6))};setInterval(me,400),l=()=>{pe&&fe?.call()},u=me;let I=()=>{F.title=F.ariaLabel=pe?t(`Pause music`,`Couper la musique`):t(`Play music`,`Jouer la musique`),F.classList.toggle(`off`,!pe)};I(),F.onclick=async()=>{pe=!pe,I(),pe?(de??=new AudioContext,fe??=v2(de),await de.resume(),fe.fade(1,1.2),me()):(fe.fade(0,.5),setTimeout(()=>{pe||de.suspend()},700))},document.addEventListener(`visibilitychange`,()=>{de&&pe&&(document.hidden?de.suspend():de.resume())});let he=fv(),L=r7(`#grams`),ge=r7(`#cost svg`),R=()=>{if(document.hidden)return;let r=he.read(),i=hv(e.work),a=[r.grams,i.grams].filter(e=>e!==null).reduce((e,t)=>e+t,0);L.textContent=n(dv(a)),ge.style.setProperty(`--g`,String(Math.min(1,a/.5))),r7(`#moved`).textContent=`${t(`Download:`,`Téléchargement :`)} ${n(r.figure)}. ${n(r.source)}`,r7(`#drawn`).textContent=`${t(`Drawing:`,`Dessin :`)} ${n(i.figure)}. ${n(i.source)}`};R(),setInterval(R,1e3);let _e=r7(`#still`),z=()=>{_e.title=_e.ariaLabel=r?t(`Play motion`,`Relancer le mouvement`):t(`Pause motion`,`Figer le mouvement`),_e.classList.toggle(`off`,r)};_e.onclick=()=>{r=!r,e.setStill(r),z()},z();let B={"#energy-tools":`#wattch`,"#mcq-scan":`#leastward`,"#about":`#contact`,"#workshop":`#notebook`};B[location.hash]&&history.replaceState(null,``,location.pathname+location.search+B[location.hash]);for(let e of document.querySelectorAll(`[data-tongue]`))e.addEventListener(`click`,()=>{e.hash=location.hash});C(),re(!1)})();